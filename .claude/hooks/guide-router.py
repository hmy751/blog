#!/usr/bin/env python3
"""진입 지침의 「여기서 쓰는 것」 표와 *.internal.md 경계에서 첫 접점 1회 상기를 하고, 격리된 에이전트의 금지 열람은 매번 막는 PreToolUse 훅."""

import glob
import hashlib
import json
import os
import re
import shlex
import sys
import tempfile
from pathlib import Path

PROJECT_DIR = Path(os.environ.get("CLAUDE_PROJECT_DIR") or os.getcwd()).resolve()
ENTRY_FILE = PROJECT_DIR / "CLAUDE.md"
# 이 저장소를 움직이는 지침이 아니라 만들어 내는 결과물이라, 이름이 *.internal.md여도 묻지 않을 경로 글롭
PRODUCT_GLOBS: list[str] = []
# 흐름을 열었거나 하위 세션이어도 처음 한 번은 반드시 묻는 닫힌 면과 그때 할 말
ALWAYS_ASK = {
    ".agents/skills/blog-eval/references/calibration-set.internal.md":
        "보정 답안지입니다. 평가지를 고치는 중이 아니라면 일반 평가 세션에서는 열람 금지입니다",
}
# 읽으면 판단이 오염되는 에이전트가 열 수 없는 경로와 까닭. 한 번 상기가 아니라 시도할 때마다 막는다
AGENT_BLOCKED_GLOBS = {
    "write-design-advisor": (
        ["context/**", ".agents/skills/**"],
        "설계 조언자는 블로그 규칙·평가지를 읽지 않고 넘겨받은 재료만으로 판단합니다",
    ),
    "write-first-reader": (
        ["context/**", "_threads/**", ".agents/skills/**"],
        "첫 독자는 지정된 원고 하나만 읽습니다",
    ),
}

NON_READ_CMDS = {
    "ls", "mv", "cp", "rm", "mkdir", "rmdir", "touch", "chmod", "chown", "ln",
    "stat", "file", "basename", "dirname", "realpath", "pwd", "echo", "printf",
    "test", "[", "true", "false", "which", "type",
}
NON_READ_GIT_SUBCMDS = {
    "status", "add", "rm", "mv", "commit", "branch", "checkout", "switch",
    "restore", "stash", "clean", "reset", "rev-parse", "ls-files", "log",
}
RECURSIVE_SEARCH_CMDS = {"rg", "ag", "ack"}
WRAPPER_CMDS = {"env", "command", "time", "nohup", "builtin"}
TABLE_HEAD = ["종류", "이름", "맡는 것", "언제"]
ENTRY_DOC_NAMES = ("INDEX.md", "SKILL.md", "README.md")


def state_file_for(session_id: str) -> Path:
    proj_hash = hashlib.sha256(str(PROJECT_DIR).encode("utf-8")).hexdigest()[:12]
    safe_sid = re.sub(r"[^a-zA-Z0-9_-]", "_", session_id or "default")[:64]
    return Path(tempfile.gettempdir()) / f"guide-router-{proj_hash}-{safe_sid}.json"


def load_state(path: Path) -> dict:
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        return {}


def save_state(path: Path, state: dict) -> bool:
    try:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(state, ensure_ascii=False, indent=2), encoding="utf-8")
        return True
    except OSError:
        return False


def strip_dot_slash(path: str) -> str:
    """앞의 './'만 뗀다. lstrip('./')는 '.claude/'의 점까지 떼므로 쓰지 않는다."""
    while path.startswith("./"):
        path = path[2:]
    return path


def glob_to_regex(pattern: str) -> re.Pattern:
    pattern = strip_dot_slash(pattern.strip())
    parts, i, n = [], 0, len(pattern)
    while i < n:
        if pattern[i : i + 3] == "**/":
            parts.append(r"(?:.*/)?")
            i += 3
        elif pattern[i : i + 2] == "**":
            parts.append(r".*")
            i += 2
        elif pattern[i] == "*":
            parts.append(r"[^/]*")
            i += 1
        elif pattern[i] == "?":
            parts.append(r"[^/]")
            i += 1
        else:
            parts.append(re.escape(pattern[i]))
            i += 1
    return re.compile("^" + "".join(parts) + "$")


def match_any(rel: str, globs: list[str]) -> bool:
    """'!'로 시작하는 글롭은 뺄 경로다."""
    rel = strip_dot_slash(rel)
    if any(glob_to_regex(g[1:]).match(rel) for g in globs if g.startswith("!")):
        return False
    return any(glob_to_regex(g).match(rel) for g in globs if not g.startswith("!"))


def norm_agent(name: str) -> str:
    return re.sub(r"[-_]+", "-", name.strip().lstrip("@")).lower()


def rel_to_project(file_path: str, base_dir: Path = PROJECT_DIR) -> str:
    if not file_path:
        return ""
    p = Path(os.path.expanduser(file_path))
    try:
        # 스킬 폴더가 심볼릭 링크로 이어져 있어도 한 파일은 원본 한 경로로 본다
        return (base_dir / p).resolve().relative_to(PROJECT_DIR).as_posix()
    except ValueError:
        return p.as_posix()


def link_target(cell: str) -> str:
    """칸 안의 첫 마크다운 링크 경로. 없으면 빈 문자열."""
    m = re.search(r"\]\(([^)]+)\)", cell)
    return m.group(1) if m else ""


def extract_scope(path: str) -> str:
    """표에 적힌 경로를 프로젝트 기준 입구 경로로 바꾼다. 폴더면 그 안의 입구 문서를 찾는다."""
    s = strip_dot_slash(path.strip().split("#", 1)[0])
    if not s:
        return ""
    p = PROJECT_DIR / s
    if p.exists():
        s = rel_to_project(s)
    if p.is_dir():
        folder = s.rstrip("/") + "/"
        for entry in ENTRY_DOC_NAMES:
            if (p / entry).is_file():
                return folder + entry
        return folder
    return s


def in_scope(rel: str, scope: str) -> bool:
    rel = strip_dot_slash(rel)
    if scope.endswith("/"):
        return rel.startswith(scope)
    return rel == scope


def parse_table(entry_md: Path) -> list[dict]:
    """「여기서 쓰는 것」 표를 읽는다. 이름이 @로 시작하면 에이전트 줄이고, 「언제」 칸의 백틱은 고칠 때 알릴 경로다."""
    if not entry_md.exists():
        return []
    rows, in_table = [], False
    for raw in entry_md.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line.startswith("|"):
            if in_table:
                break
            continue
        cells = [c.strip() for c in line.strip("|").split("|")]
        if cells == TABLE_HEAD:
            in_table = True
            continue
        if not in_table or len(cells) < 4 or all(set(c) <= {"-", ":"} for c in cells):
            continue
        _, name, holds, when = cells[:4]
        label = re.sub(r"\]\([^)]*\)", "", name).strip("[]` ")
        agent = label[1:] if label.startswith("@") else ""
        rows.append({
            "globs": [g.strip() for g in re.findall(r"`([^`]+)`", when)],
            "scope": extract_scope(link_target(holds if agent else name)),
            "holds": re.sub(r"\s*\(?\[[^\]]*\]\([^)]*\)\)?", "", holds),
            "agent": agent,
        })
    return rows


def open_guides_in(scope: str) -> list[str]:
    if not scope:
        return []
    target = PROJECT_DIR / scope.rstrip("/")
    if target.is_file():
        return [target.relative_to(PROJECT_DIR).as_posix()]
    if not target.is_dir():
        return []
    return [
        p.relative_to(PROJECT_DIR).as_posix()
        for p in sorted(target.glob("*.md"))
        if not p.name.endswith(".internal.md")
    ]


def is_owner_match(agent_type: str, owners: list[str]) -> bool:
    if not agent_type:
        return False
    nt = norm_agent(agent_type)
    return any(o and norm_agent(o) == nt for o in owners)


def path_owners(rel: str, rows: list[dict]) -> list[str]:
    """「언제」 칸의 백틱 경로로 이 파일을 전담하는 에이전트 이름들."""
    return [r["agent"] for r in rows if r["agent"] and match_any(rel, r["globs"])]


def closed_side(rel: str, rows: list[dict]) -> tuple[bool, str, list[str]]:
    """닫힌 면의 (에이전트 것인가, 맡은 쪽 이름, 대신 읽을 열린 면). 표에 없어도 파일 이름과 자리로 안다."""
    path = Path(rel)
    name = path.name[: -len(".internal.md")]
    if path.parent.name == "agents" and path.parent.parent.name == ".agents":
        contract = path.with_name(f"{name}.md")
        if (PROJECT_DIR / contract).is_file():
            return True, name, [contract.as_posix()]
        docs = [r["scope"] for r in rows if r["scope"] and is_owner_match(name, [r["agent"]])]
        return True, name, list(dict.fromkeys(docs))
    candidates = (
        path.with_name(f"{name}.md"),
        path.parent / "INDEX.md",
        path.parent / "README.md",
        *(p / "SKILL.md" for p in path.parents),
    )
    for candidate in candidates:
        if (PROJECT_DIR / candidate).is_file():
            return False, name, [candidate.as_posix()]
    return False, name, []


def flow_of(is_agent: bool, docs: list[str]) -> str:
    """이름이 같은 열린 문서가 없어 열린 면이 SKILL.md인 닫힌 면은 흐름을 맡은 쪽의 글이다. 그 스킬 폴더 이름을 돌려준다."""
    if is_agent or not docs or Path(docs[0]).name != "SKILL.md":
        return ""
    return Path(docs[0]).parent.name


def mark_flow_open(name: str, sess: dict, actor: str) -> bool:
    key = f"{actor}:{name}"
    if not name or key in sess["opened_flows"]:
        return False
    sess["opened_flows"].append(key)
    return True


def mark_guide_read(rel: str, rows: list[dict], sess: dict, actor: str, has_agent_id: bool) -> bool:
    """관할 지침 열람을 기록한다. 하위 세션은 입구 폴더 안의 세부 문서를 읽었으면 상위 입구 재열람을 면제한다."""
    changed = Path(rel).name == "SKILL.md" and mark_flow_open(Path(rel).parent.name, sess, actor)
    for r in rows:
        scope = r["scope"]
        if not scope:
            continue
        scope_path = Path(scope)
        parent = scope_path.parent.as_posix()
        parent_scope = "" if parent in ("", ".") else parent.rstrip("/") + "/"
        handed = (
            has_agent_id
            and scope_path.name in ENTRY_DOC_NAMES
            and bool(parent_scope)
            and in_scope(rel, parent_scope)
        )
        if in_scope(rel, scope) or handed:
            key = f"{actor}:{scope}"
            if key not in sess["read_guides"]:
                sess["read_guides"].append(key)
                changed = True
    return changed


def resolve_existing_md(cand: str, cwd: Path) -> str:
    """후보 문자열이 프로젝트 안의 실제 존재하는 .md 파일이면 프로젝트 기준 상대 경로를 돌려준다."""
    cand = cand.strip().lstrip("<(").rstrip(");,")
    if not cand or "*" in cand or "?" in cand:
        return ""
    for base in (cwd, PROJECT_DIR):
        try:
            p = (base / os.path.expanduser(cand)).resolve()
            if p.is_file() and p.name.endswith(".md"):
                return p.relative_to(PROJECT_DIR).as_posix()
        except (OSError, ValueError):
            continue
    return ""


def bash_read_segments(command: str):
    """Bash 명령을 조각으로 나눠 (그때의 폴더, 명령 이름, 토큰들)을 돌려준다. 내용을 읽지 않는 명령은 뺀다."""
    cwd = PROJECT_DIR
    for seg in re.split(r"(?:\n|&&|\|\||[;|])", command or ""):
        seg = seg.strip()
        if not seg:
            continue
        try:
            tokens = shlex.split(seg, posix=True)
        except ValueError:
            tokens = re.findall(r"""[^\s"'`<>]+""", seg)
        idx = 0
        while idx < len(tokens) and (
            re.match(r"^[A-Za-z_][A-Za-z0-9_]*=", tokens[idx])
            or Path(tokens[idx].lstrip("(")).name in WRAPPER_CMDS
        ):
            idx += 1
        if idx >= len(tokens):
            continue
        cmd = Path(tokens[idx].lstrip("(")).name
        args = tokens[idx + 1 :]
        if cmd == "cd":
            if args:
                try:
                    next_dir = (cwd / os.path.expanduser(args[0].rstrip(")"))).resolve()
                    if next_dir.is_dir():
                        cwd = next_dir
                except OSError:
                    pass
            continue
        if cmd in NON_READ_CMDS:
            continue
        if cmd == "git":
            sub = next((a for a in args if not a.startswith("-")), "")
            if sub in NON_READ_GIT_SUBCMDS:
                continue
        yield cwd, cmd, tokens[idx:]


def token_candidates(tok: str, cmd: str, cwd: Path) -> list[str]:
    """토큰 하나가 가리킬 수 있는 경로들. 'HEAD:경로'의 뒷부분과 셸이 펼칠 와일드카드를 함께 본다."""
    cands = [tok]
    if ":" in tok and not tok.startswith(("http://", "https://")):
        cands.append(tok.split(":", 1)[1])
    if cmd != "find" and re.search(r"[*?\[]", tok):
        cands.extend(sorted(glob.glob(str(cwd / os.path.expanduser(tok.strip("<()"))))))
    return cands


def extract_bash_md_paths(command: str) -> list[str]:
    """Bash 명령에서 실제로 내용을 읽는 프로젝트 내 .md 파일 경로들을 순서대로 뽑는다."""
    found: list[str] = []
    for cwd, cmd, tokens in bash_read_segments(command):
        for tok in tokens:
            rels = [resolve_existing_md(c, cwd) for c in token_candidates(tok, cmd, cwd)]
            if not any(rels):
                rels = [
                    resolve_existing_md(c, cwd)
                    for c in re.findall(r"[A-Za-z0-9_./-]+\.md", tok)
                ]
            for rel in rels:
                if rel and rel not in found:
                    found.append(rel)
    return found


def blocked_bash_path(command: str, globs: list[str]) -> str:
    """Bash 명령이 막힌 경로를 읽으면 그 경로를, 아니면 빈 문자열을 돌려준다. 폴더째 읽기와 재귀 검색도 본다."""
    for rel in extract_bash_md_paths(command):
        if match_any(rel, globs):
            return rel
    roots = [g.split("*", 1)[0] for g in globs]
    for cwd, cmd, tokens in bash_read_segments(command):
        recursive = cmd in RECURSIVE_SEARCH_CMDS or (
            cmd == "grep" and any(re.match(r"^(-[A-Za-z]*[rR]|--(dereference-)?recursive)", t) for t in tokens[1:])
        )
        targets = []
        for cand in (c for tok in tokens[1:] for c in token_candidates(tok, cmd, cwd)):
            try:
                rel = rel_to_project(cand.strip("<();,"), cwd)
                if rel and match_any(rel + "/", globs):
                    return rel
                if rel and (PROJECT_DIR / rel).exists():
                    targets.append(rel)
            except OSError:
                continue
        if recursive:
            for rel in targets or [rel_to_project(".", cwd)]:
                base = "" if rel == "." else rel.rstrip("/") + "/"
                hit = next((r for r in roots if r.startswith(base)), "")
                if hit:
                    return hit
    return ""


def check_closed_access(
    rels: list[str],
    rows: list[dict],
    sess: dict,
    spath: Path,
    actor: str,
    agent_type: str,
    has_agent_id: bool,
    retry_hint: str,
) -> bool:
    """닫힌 면 첫 접근이면 상태를 기록하고 deny한 뒤 True를 돌려준다."""
    notices = []
    new_keys = []
    new_flows = []
    warnings = []
    opening = {Path(r).parent.name for r in rels if Path(r).name == "SKILL.md"}
    for rel in rels:
        if not rel.endswith(".internal.md") or match_any(rel, PRODUCT_GLOBS):
            continue
        is_agent, name, docs = closed_side(rel, rows)
        owners = path_owners(rel, rows)
        if is_agent:
            assigned = is_owner_match(agent_type, [name, *owners])
            hand_off = f"@{name}에게"
        elif owners and not rel.startswith(".agents/skills/"):
            assigned = is_owner_match(agent_type, owners)
            hand_off = " / ".join(f"@{o}" for o in owners) + "에게"
        else:
            # 스킬 안의 닫힌 면은 흐름이 띄운 하위 세션도 맡은 쪽이다
            assigned = has_agent_id or is_owner_match(agent_type, owners)
            hand_off = "맡을 세션에"
        flow = flow_of(is_agent, docs)
        if rel in ALWAYS_ASK:
            assigned, flow = False, ""
        if flow and (flow in opening or f"{actor}:{flow}" in sess["opened_flows"]):
            continue
        key = f"{actor}:{rel}"
        if not assigned and key not in sess["confirmed_internal"]:
            new_keys.append(key)
            new_flows.append(flow)
            open_docs = ", ".join(docs) or "이 일을 맡기는 계약이 있는 문서"
            notices.append(f"'{rel}' (열린 면: {open_docs}, 위임: {hand_off})")
            if rel in ALWAYS_ASK:
                warnings.append(ALWAYS_ASK[rel] + ". ")
    if not new_keys:
        return False
    sess["confirmed_internal"].extend(new_keys)
    for flow in new_flows:
        mark_flow_open(flow, sess, actor)
    if not save_state(spath, sess):
        return False  # 상태 저장 실패 시 영구 차단 방지 (Fail-Open)
    deny(
        f"[guide-router] {', '.join(notices)} — 맡은 쪽만 읽는 닫힌 면입니다. "
        + "".join(warnings)
        + "이 일을 직접 수행하거나 지침을 고치고·검토하는 중입니까? "
        f"맞으면 {retry_hint}. 아니면 열린 면까지만 읽고 멈추거나 담당에게 넘기세요."
    )
    return True


def check_agent_isolation(tool_name: str, tool_input: dict, agent_type: str) -> bool:
    """읽으면 안 되는 자료를 여는 격리된 에이전트를 매번 deny하고 True를 돌려준다."""
    globs, why = AGENT_BLOCKED_GLOBS.get(norm_agent(agent_type), ([], ""))
    if not globs:
        return False
    if tool_name == "Bash":
        hit = blocked_bash_path(tool_input.get("command") or "", globs)
    elif tool_name == "Read":
        rel = rel_to_project(tool_input.get("file_path") or tool_input.get("path") or "")
        hit = rel if rel and match_any(rel + "/", globs) else ""
    else:
        return False
    if not hit:
        return False
    deny(f"[guide-router] '{hit}' 열람 금지 — {why}. 다시 시도해도 막힙니다. 이 자료 없이 판단하고, 부족한 것은 보고에 적으세요.")
    return True


def deny(reason: str) -> None:
    print(json.dumps({
        "hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",
            "permissionDecisionReason": reason,
        }
    }, ensure_ascii=False))


def main() -> None:
    data = json.loads(sys.stdin.buffer.read().decode("utf-8"))
    if data.get("hook_event_name") != "PreToolUse":
        return

    tool_name = data.get("tool_name") or ""
    tool_input = data.get("tool_input") or {}
    session_id = data.get("session_id") or "default"
    has_agent_id = bool(data.get("agent_id"))
    actor = data.get("agent_id") or "main"
    agent_type = data.get("agent_type") or ""
    if check_agent_isolation(tool_name, tool_input, agent_type):
        return
    spath = state_file_for(session_id)
    sess = load_state(spath)
    sess.setdefault("confirmed_internal", [])
    sess.setdefault("read_guides", [])
    sess.setdefault("opened_flows", [])
    sess.setdefault("deferred_writes", [])
    rows = parse_table(ENTRY_FILE)

    # 스킬을 부르면 그 흐름을 맡은 것으로 본다 (이름의 "플러그인:" 같은 앞부분은 뗀다)
    if tool_name == "Skill":
        name = str(tool_input.get("skill") or "").strip().lstrip("/").split(":")[-1]
        if mark_flow_open(name, sess, actor):
            save_state(spath, sess)
        return

    # 조건 1a: Bash 명령으로 닫힌 면 열람 확인 및 열린 지침 열람 인정
    if tool_name == "Bash":
        md_paths = extract_bash_md_paths(tool_input.get("command") or "")
        if not md_paths:
            return
        if check_closed_access(
            md_paths, rows, sess, spath, actor, agent_type, has_agent_id,
            "같은 명령을 한 번 더 실행하세요",
        ):
            return
        changed = False
        for rel in md_paths:
            if not rel.endswith(".internal.md"):
                changed = mark_guide_read(rel, rows, sess, actor, has_agent_id) or changed
        if changed:
            save_state(spath, sess)
        return

    rel = rel_to_project(tool_input.get("file_path") or tool_input.get("path") or "")
    if not rel:
        return

    # 조건 1b: Read로 *.internal.md 첫 열람 1회 질문 및 열린 지침 열람 인정
    if tool_name == "Read":
        if rel.endswith(".internal.md"):
            check_closed_access(
                [rel], rows, sess, spath, actor, agent_type, has_agent_id,
                "한 번 더 Read하세요",
            )
            return
        if mark_guide_read(rel, rows, sess, actor, has_agent_id):
            save_state(spath, sess)
        return

    # 조건 2: 표에 적힌 백틱 경로 첫 Write/Edit 1회 상기 (다중 행 일괄 안내)
    if tool_name in ("Write", "Edit"):
        owner_notices = []
        guide_paths = []
        pending_keys = []

        for r in rows:
            if not match_any(rel, r["globs"]):
                continue
            if r["agent"]:
                if is_owner_match(agent_type, [r["agent"]]):
                    continue
                key = f"{actor}:owner:{r['agent']}"
                if key not in sess["deferred_writes"]:
                    pending_keys.append(key)
                    owner_notices.append(f"@{r['agent']} 담당({r['holds']})")
            elif r["scope"]:
                key = f"{actor}:{r['scope']}"
                scope_path = Path(r["scope"])
                called = scope_path.name == "SKILL.md" and f"{actor}:{scope_path.parent.name}" in sess["opened_flows"]
                if not called and key not in sess["read_guides"] and key not in sess["deferred_writes"]:
                    pending_keys.append(key)
                    guide_paths.extend(open_guides_in(r["scope"]) or [r["scope"]])

        if pending_keys:
            sess["deferred_writes"].extend(pending_keys)
            if not save_state(spath, sess):
                return  # Fail-Open
            msgs = []
            if owner_notices:
                if agent_type:
                    msgs.append(
                        f"담당 확인 필요: {'; '.join(owner_notices)} (맡은 범위를 넘으면 호출자에게 돌려주세요)"
                    )
                else:
                    msgs.append(f"위임 확인 필요: {'; '.join(owner_notices)}")
            if guide_paths:
                unique_guides = list(dict.fromkeys(guide_paths))
                msgs.append(f"먼저 관할 지침({', '.join(unique_guides)})을 확인하세요")
            deny(
                f"[guide-router] '{rel}' {tool_name} 전 1회 상기 — "
                + " / ".join(msgs)
                + f". 확인했거나 직접 진행할 예외라면 한 번 더 {tool_name}하세요."
            )


if __name__ == "__main__":
    try:
        main()
    except Exception:
        pass
    sys.exit(0)
