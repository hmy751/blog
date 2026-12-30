import fs from "node:fs"
import path from "node:path"

const root = process.cwd()
const sitePublicDir = path.join(root, "site", "public")

const REPO_SCAN_DIRS = [
  path.join("content", "posts"),
  path.join("content", "drafts"),
  "_threads",
  "context",
  "guides",
  ".agents",
]

const REPO_SCAN_FILES = [
  "CLAUDE.md",
  "README.md",
  path.join("site", "CLAUDE.md"),
  path.join("site", "docs", "platform-boundary.md"),
]

const CONTENT_DIRS = [
  path.join("content", "posts"),
  path.join("content", "drafts"),
]

const IGNORED_DIRS = new Set(["_archive", "node_modules", ".cache", ".git"])
const VALID_MODES = new Set(["repo", "draft", "publish"])

const ANCHOR_STOPWORDS = new Set([
  "앵커",
  "도입",
  "결말",
  "본문",
  "장면",
  "문장",
  "보호",
  "원문",
  "사용",
  "배치",
  "위치",
  "유지",
  "참고",
  "핵심",
  "어구",
  "저자",
  "초고",
  "설계",
  "에서",
  "으로",
  "한다",
  "있다",
  "없다",
  "그리고",
  "하지만",
])

function printUsage() {
  console.log(`Usage: node scripts/blog-prepublish-check.mjs [options]

Options:
  --mode=<repo|draft|publish>  검사 모드 (기본값: publish)
  --file <path>                원고 검사를 지정한 파일 1개로 제한
  --design <path>              (--mode=draft) 설계 문서의 [앵커-N] 핵심 어구 보존 점검
  -h, --help                   도움말 출력`)
}

function parseArgs(argv) {
  const options = {
    mode: "publish",
    file: null,
    design: null,
    help: false,
  }

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === "-h" || arg === "--help") {
      options.help = true
      continue
    }
    if (arg.startsWith("--mode=")) {
      options.mode = arg.slice("--mode=".length)
      continue
    }
    if (arg === "--mode") {
      options.mode = argv[++i] ?? ""
      continue
    }
    if (arg.startsWith("--file=")) {
      options.file = arg.slice("--file=".length)
      continue
    }
    if (arg === "--file") {
      options.file = argv[++i] ?? ""
      continue
    }
    if (arg.startsWith("--design=")) {
      options.design = arg.slice("--design=".length)
      continue
    }
    if (arg === "--design") {
      options.design = argv[++i] ?? ""
      continue
    }
    throw new Error(`알 수 없는 옵션입니다: ${arg} — --mode, --file, --design, --help 중 하나를 사용하세요.`)
  }

  if (!VALID_MODES.has(options.mode)) {
    throw new Error(
      `지원하지 않는 --mode 값입니다: "${options.mode}" — --mode=repo, --mode=draft, --mode=publish 중 하나를 지정하세요.`
    )
  }
  if (options.file === "") {
    throw new Error(`--file 뒤에 파일 경로가 비어 있습니다 — 검사할 마크다운 파일 경로를 지정하세요.`)
  }
  if (options.design === "") {
    throw new Error(`--design 뒤에 파일 경로가 비어 있습니다 — 설계 문서 경로를 지정하세요.`)
  }

  return options
}

function normalizeNewlines(text) {
  return text.replace(/\r\n/g, "\n")
}

function relPath(filePath) {
  const relative = path.relative(root, filePath)
  if (!relative || relative.startsWith("..")) {
    return filePath
  }
  return relative.split(path.sep).join("/")
}

function formatIssue(file, line, problem, remediation) {
  const loc = `${file}:${line || 1}`
  return remediation ? `${loc} — ${problem} — ${remediation}` : `${loc} — ${problem}`
}

function walk(dir, { includeReadme = false } = {}) {
  if (!fs.existsSync(dir)) return []
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  const results = []
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (IGNORED_DIRS.has(entry.name)) continue
      results.push(...walk(path.join(dir, entry.name), { includeReadme }))
      continue
    }
    if (!entry.isFile() || !entry.name.endsWith(".md")) continue
    if (!includeReadme && entry.name === "README.md") continue
    results.push(path.join(dir, entry.name))
  }
  return results.sort()
}

function collectFiles(relDirs, options) {
  const seen = new Set()
  const files = []
  for (const relDir of relDirs) {
    const absDir = path.join(root, relDir)
    for (const filePath of walk(absDir, options)) {
      if (!seen.has(filePath)) {
        seen.add(filePath)
        files.push(filePath)
      }
    }
  }
  return files.sort()
}

function lineNumberAt(text, index) {
  let line = 1
  for (let i = 0; i < index && i < text.length; i++) {
    if (text.charCodeAt(i) === 10) line++
  }
  return line
}

function getInlineCodeRanges(line) {
  const ranges = []
  let i = 0
  while (i < line.length) {
    if (line[i] !== "`") {
      i++
      continue
    }
    let tickCount = 0
    const start = i
    while (i < line.length && line[i] === "`") {
      tickCount++
      i++
    }
    const closer = "`".repeat(tickCount)
    let closeIdx = line.indexOf(closer, i)
    while (closeIdx !== -1) {
      const beforeOk = closeIdx === 0 || line[closeIdx - 1] !== "`"
      const afterOk =
        closeIdx + tickCount >= line.length || line[closeIdx + tickCount] !== "`"
      if (beforeOk && afterOk) break
      closeIdx = line.indexOf(closer, closeIdx + 1)
    }
    if (closeIdx !== -1) {
      ranges.push([start, closeIdx + tickCount])
      i = closeIdx + tickCount
    }
  }
  return ranges
}

function isInsideRanges(index, ranges) {
  for (const [start, end] of ranges) {
    if (index >= start && index < end) return true
  }
  return false
}

function maskInlineCode(line) {
  const ranges = getInlineCodeRanges(line)
  if (ranges.length === 0) return line
  let out = ""
  let cursor = 0
  for (const [start, end] of ranges) {
    out += line.slice(cursor, start) + " ".repeat(end - start)
    cursor = end
  }
  out += line.slice(cursor)
  return out
}

function extractFencedBlocks(text) {
  const lines = text.split("\n")
  const blocks = []
  let fence = null
  let current = null

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (!fence) {
      const open = line.match(/^ {0,3}(`{3,}|~{3,})/)
      if (open) {
        fence = { char: open[1][0], len: open[1].length }
        current = { startLine: i + 1, endLine: i + 1, lines: [] }
      }
      continue
    }
    const close = line.match(/^ {0,3}(`{3,}|~{3,})\s*$/)
    if (close && close[1][0] === fence.char && close[1].length >= fence.len) {
      current.endLine = i + 1
      blocks.push(current)
      fence = null
      current = null
      continue
    }
    current.lines.push({ lineNumber: i + 1, text: line })
  }

  if (current) {
    current.endLine = lines.length
    blocks.push(current)
  }
  return blocks
}

function maskFencedCode(text) {
  const lines = text.split("\n")
  let fence = null
  return lines
    .map(line => {
      if (!fence) {
        const open = line.match(/^ {0,3}(`{3,}|~{3,})/)
        if (open) {
          fence = { char: open[1][0], len: open[1].length }
          return " ".repeat(line.length)
        }
        return line
      }
      const close = line.match(/^ {0,3}(`{3,}|~{3,})\s*$/)
      if (close && close[1][0] === fence.char && close[1].length >= fence.len) {
        fence = null
      }
      return " ".repeat(line.length)
    })
    .join("\n")
}

function maskFencedAndInlineCode(text) {
  return maskFencedCode(text)
    .split("\n")
    .map(line => maskInlineCode(line))
    .join("\n")
}

function parseFrontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---(?:\n|$)/)
  if (!match) return null
  return {
    raw: match[1],
    lines: match[1].split("\n"),
    startLine: 2,
  }
}

function findFrontmatterField(fm, key) {
  if (!fm) return null
  const re = new RegExp(`^${key}:(.*)$`)
  for (let i = 0; i < fm.lines.length; i++) {
    const match = fm.lines[i].match(re)
    if (match) {
      return {
        index: i,
        line: fm.startLine + i,
        rawValue: match[1],
      }
    }
  }
  return null
}

function cleanScalar(value) {
  return value.trim().replace(/^['"]|['"]$/g, "")
}

function stripYamlInlineComment(value) {
  let quote = null
  for (let i = 0; i < value.length; i++) {
    const ch = value[i]
    if (quote) {
      if (ch === quote && value[i - 1] !== "\\") quote = null
      continue
    }
    if (ch === "'" || ch === '"') {
      quote = ch
      continue
    }
    if (ch === "#" && (i === 0 || /\s/.test(value[i - 1]))) {
      return value.slice(0, i).trim()
    }
  }
  return value.trim()
}

function validateTags(fm) {
  const field = findFrontmatterField(fm, "tags")
  if (!field) {
    return {
      ok: false,
      line: fm ? fm.startLine : 1,
      problem: "frontmatter에 tags 필드가 없습니다",
    }
  }

  const inlinePart = stripYamlInlineComment(field.rawValue)

  // Case 1: Inline flow array, e.g. tags: [AI, Blog] or multiline flow array
  if (inlinePart.startsWith("[")) {
    let combined = inlinePart
    let idx = field.index
    while (!combined.includes("]") && idx + 1 < fm.lines.length) {
      idx++
      combined += " " + stripYamlInlineComment(fm.lines[idx])
    }
    const closePos = combined.lastIndexOf("]")
    if (closePos === -1) {
      return {
        ok: false,
        line: field.line,
        problem: "frontmatter의 tags 인라인 배열이 닫히지 않았습니다",
      }
    }
    const inner = combined.slice(1, closePos).trim()
    const items = inner
      .split(",")
      .map(item => cleanScalar(item))
      .filter(item => item.length > 0)

    if (items.length === 0) {
      return {
        ok: false,
        line: field.line,
        problem: "frontmatter의 tags 인라인 배열이 비어 있습니다(tags: [])",
      }
    }
    return { ok: true, line: field.line }
  }

  // Case 2: Block YAML list under empty `tags:`
  if (inlinePart === "") {
    let itemCount = 0
    for (let i = field.index + 1; i < fm.lines.length; i++) {
      const line = fm.lines[i]
      if (/^\s*(?:#.*)?$/.test(line)) continue
      if (/^[A-Za-z0-9_-]+\s*:/.test(line)) break
      const itemMatch = line.match(/^\s*-\s*(.*)$/)
      if (itemMatch) {
        const cleaned = cleanScalar(stripYamlInlineComment(itemMatch[1]))
        if (cleaned.length > 0) itemCount++
      } else {
        break
      }
    }
    if (itemCount === 0) {
      return {
        ok: false,
        line: field.line,
        problem: "frontmatter의 tags 목록이 비어 있습니다",
      }
    }
    return { ok: true, line: field.line }
  }

  return {
    ok: false,
    line: field.line,
    problem: `frontmatter의 tags 형식이 올바르지 않습니다(tags:${field.rawValue})`,
  }
}

function isPlaceholderSegment(segment) {
  if (!segment) return true
  const trimmed = segment.replace(/\/+$/, "")
  if (!trimmed) return true
  if (/^\.+$/.test(trimmed) || trimmed === "…") return true
  if (/^\*+$/.test(trimmed)) return true
  if (/^<[^<>]+>$/.test(trimmed) || /^\{[^{}]+\}$/.test(trimmed)) return true
  if (/^(?:username|user|yourname|your-user|me)$/i.test(trimmed)) return true
  return false
}

function isPolicyPlaceholderExample(matched, kind, inInlineCode) {
  if (!inInlineCode) return false
  if (kind === "users-path") {
    const rest = matched.slice("/Users/".length)
    const firstSeg = rest.split("/")[0]
    return isPlaceholderSegment(firstSeg)
  }
  if (kind === "desktop-path") {
    const rest = matched.slice("~/Desktop/".length)
    const firstSeg = rest.split("/")[0]
    return isPlaceholderSegment(firstSeg)
  }
  if (kind === "pilab-mission-path") {
    const rest = matched.slice("pilab/missions/".length)
    const firstSeg = rest.split("/")[0]
    return isPlaceholderSegment(firstSeg)
  }
  if (kind === "session-log") {
    return /(?:\*|<[^<>]+>|\.{3}|…)/.test(matched)
  }
  return false
}

const HARD_PATTERNS = [
  {
    kind: "claude-footer",
    regex: /Generated with Claude/gi,
    label: "Claude 생성 서명",
    remediation: "AI 생성 서명(Generated with Claude)을 삭제하세요.",
  },
  {
    kind: "claude-coauthor",
    regex: /Co-authored-by:\s*Claude/gi,
    label: "Claude Co-authored-by 서명",
    remediation: "AI Co-authored-by 서명을 삭제하세요.",
  },
  {
    kind: "users-path",
    regex: /\/Users\/[^\s)`'"<>]+/g,
    label: "로컬 절대 경로(/Users/...)",
    remediation:
      "로컬 절대 경로를 삭제하고 저장소 상대 경로 또는 일반화된 설명으로 바꾸세요.",
  },
  {
    kind: "desktop-path",
    regex: /~\/Desktop\/[^\s)`'"<>]+/g,
    label: "로컬 홈 경로(~/Desktop/...)",
    remediation:
      "로컬 Desktop 경로를 삭제하고 저장소 상대 경로 또는 일반화된 설명으로 바꾸세요.",
  },
  {
    kind: "devhub-path",
    regex: /Desktop\/10_work\/dev-hub[^\s)`'"<>]*/g,
    label: "dev-hub 내부 경로",
    remediation:
      "비공개 dev-hub 로컬 경로를 삭제하고 공개 가능한 출처 설명으로 바꾸세요.",
  },
  {
    kind: "pilab-mission-path",
    regex: /pilab\/missions\/[^\s)`'"<>]*/g,
    label: "PI Lab 미션 내부 경로",
    remediation:
      "비공개 미션 경로를 삭제하고 공개 가능한 일반화된 이름으로 바꾸세요.",
  },
  {
    kind: "session-log",
    regex:
      /(?:(?:~\/|\/|\.\.?\/|\.(?:claude|codex|gemini|t3)\/|(?:[A-Za-z0-9._-]+\/)*(?:sessions?|logs?|transcripts?|conversations?|projects?)\/)[^\s`'"()<>]*\.jsonl\b|\b(?:rollout-[A-Za-z0-9._-]+|transcript(?:_full)?|session[-_][A-Za-z0-9._-]+|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.jsonl\b)/gi,
    label: "세션 로그(.jsonl) 참조",
    remediation:
      "로컬 세션 로그 파일 경로나 파일명을 삭제하고 필요한 근거만 공개 가능한 문장으로 옮기세요.",
  },
]

function checkHardPatterns(filePath, text, errors) {
  const file = relPath(filePath)
  const lines = text.split("\n")

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const inlineRanges = getInlineCodeRanges(line)

    for (const rule of HARD_PATTERNS) {
      rule.regex.lastIndex = 0
      let match
      while ((match = rule.regex.exec(line)) !== null) {
        const matched = match[0]
        const inInlineCode = isInsideRanges(match.index, inlineRanges)
        if (isPolicyPlaceholderExample(matched, rule.kind, inInlineCode)) {
          continue
        }
        errors.push(
          formatIssue(
            file,
            i + 1,
            `공개 저장소 금지 패턴(${rule.label}: ${matched})이 포함되어 있습니다`,
            rule.remediation
          )
        )
      }
    }
  }
}

function isExternalOrIgnoredTarget(target) {
  if (!target) return true
  if (target.startsWith("#")) return true
  if (/^(?:https?:\/\/|mailto:|t3-thread:\/\/|tel:|data:|javascript:|file:\/\/|conversation:\/\/)/i.test(target)) {
    return true
  }
  return false
}

function extractLinkTarget(rawInsideParens) {
  const trimmed = rawInsideParens.trim()
  if (!trimmed) return ""
  if (trimmed.startsWith("<")) {
    const end = trimmed.indexOf(">")
    return end !== -1 ? trimmed.slice(1, end).trim() : trimmed.slice(1).trim()
  }
  return trimmed.split(/\s+/)[0]
}

function isContentFile(filePath) {
  const rel = relPath(filePath)
  return (
    rel.startsWith("content/posts/") ||
    rel.startsWith("content/drafts/")
  )
}

function checkRelativeLinksAndImages(filePath, text, errors, { treatRootImagesAsSitePublic = false } = {}) {
  const file = relPath(filePath)
  const maskedText = maskFencedCode(text)
  const lines = maskedText.split("\n")
  const dir = path.dirname(filePath)
  const useSitePublicForImages = treatRootImagesAsSitePublic || isContentFile(filePath)

  const linkRegex = /(!?)\[([^\]]*)\]\(([^)\n]+)\)/g

  for (let i = 0; i < lines.length; i++) {
    const line = maskInlineCode(lines[i])
    linkRegex.lastIndex = 0
    let match
    while ((match = linkRegex.exec(line)) !== null) {
      const isImage = match[1] === "!"
      const rawTarget = extractLinkTarget(match[3])
      if (isExternalOrIgnoredTarget(rawTarget)) continue

      const withoutFragment = rawTarget.split("#")[0].split("?")[0]
      if (!withoutFragment) continue

      let decodedTarget = withoutFragment
      try {
        decodedTarget = decodeURIComponent(withoutFragment)
      } catch {
        // Keep raw target if percent-encoding is malformed
      }

      let resolved
      let checkedHint
      if (decodedTarget.startsWith("/")) {
        if (isImage && (useSitePublicForImages || decodedTarget.startsWith("/images/"))) {
          resolved = path.join(sitePublicDir, decodedTarget.slice(1))
          checkedHint = `site/public${decodedTarget}`
        } else {
          resolved = path.join(root, decodedTarget.slice(1))
          checkedHint = decodedTarget.slice(1)
        }
      } else {
        resolved = path.resolve(dir, decodedTarget)
        checkedHint = relPath(resolved)
      }

      if (!fs.existsSync(resolved)) {
        const kindLabel = isImage ? "이미지" : "상대 링크"
        const remediation = isImage && decodedTarget.startsWith("/")
          ? `이미지 파일(${checkedHint})을 추가하거나 이미지 경로를 올바르게 수정하세요.`
          : `대상 경로(${checkedHint})가 존재하는지 확인하고 링크를 수정하거나 누락된 파일을 복구하세요.`
        errors.push(
          formatIssue(
            file,
            i + 1,
            `깨진 ${kindLabel} 경로(${rawTarget})가 발견되었습니다`,
            remediation
          )
        )
      }
    }
  }
}

const BOX_DRAWING_RE = /[\u2500-\u257F]/
const HANGUL_RE = /[가-힣]/
const PURE_LEFT_TREE_PREFIX_RE = /^\s*(?:│\s*)*(?:[├└]─+)?/

function hasAlignmentBreakingKoreanBoxDrawing(block) {
  const fullText = block.lines.map(l => l.text).join("\n")
  if (!HANGUL_RE.test(fullText) || !BOX_DRAWING_RE.test(fullText)) {
    return null
  }
  for (const entry of block.lines) {
    const remainder = entry.text.replace(PURE_LEFT_TREE_PREFIX_RE, "")
    if (BOX_DRAWING_RE.test(remainder)) {
      return entry.lineNumber
    }
  }
  return null
}

function checkKoreanBoxDrawing(filePath, text, errors) {
  const file = relPath(filePath)
  const blocks = extractFencedBlocks(text)
  for (const block of blocks) {
    const offendingLine = hasAlignmentBreakingKoreanBoxDrawing(block)
    if (offendingLine !== null) {
      errors.push(
        formatIssue(
          file,
          offendingLine,
          "코드 펜스 안에 한글과 box-drawing 도식이 함께 사용되었습니다",
          "배포 사이트 폰트에서 한글 폭이 라틴 문자의 1.437배라 정렬이 깨집니다. Markdown 표, callout, 리스트 또는 이미지 도식으로 바꾸세요."
        )
      )
    }
  }
}

function findEditorialComments(text) {
  const masked = maskFencedAndInlineCode(text)
  const results = []
  const re = /<!--\s*(질문|자료)\s*:([\s\S]*?)-->/g
  let match
  while ((match = re.exec(masked)) !== null) {
    const line = lineNumberAt(masked, match.index)
    const rawBody = text
      .slice(match.index, match.index + match[0].length)
      .replace(/^<!--\s*(?:질문|자료)\s*:/, "")
      .replace(/-->$/, "")
      .replace(/\s+/g, " ")
      .trim()
    const preview = rawBody.length > 80 ? `${rawBody.slice(0, 77)}...` : rawBody
    results.push({
      type: match[1],
      line,
      preview,
    })
  }
  return results
}

function checkDraftFile(filePath, text, { errors, warnings, infos, designPath }) {
  const file = relPath(filePath)
  const fm = parseFrontmatter(text)

  if (fm) {
    const platformField = findFrontmatterField(fm, "platform")
    if (platformField && cleanScalar(stripYamlInlineComment(platformField.rawValue)) !== "Blog") {
      errors.push(
        formatIssue(
          file,
          platformField.line,
          `frontmatter의 platform이 Blog가 아닙니다(${platformField.rawValue.trim()})`,
          "platform: Blog로 수정하세요."
        )
      )
    }
    const dateField = findFrontmatterField(fm, "date")
    if (dateField && /^TBD$/i.test(cleanScalar(stripYamlInlineComment(dateField.rawValue)))) {
      warnings.push(
        formatIssue(
          file,
          dateField.line,
          "초고의 date가 아직 TBD입니다",
          "발행 단계에서 실제 YYYY-MM-DD 날짜로 확정하세요."
        )
      )
    }
  }

  const comments = findEditorialComments(text)
  if (comments.length > 0) {
    let qCount = 0
    let mCount = 0
    for (const item of comments) {
      if (item.type === "질문") qCount++
      else mCount++
      infos.push(
        formatIssue(
          file,
          item.line,
          `미해결 <!-- ${item.type}: --> 주석: ${item.preview || "(내용 없음)"}`
        )
      )
    }
    infos.push(
      `${file} — 미해결 주석 요약: 총 ${comments.length}건 (질문 ${qCount}건, 자료 ${mCount}건) — 발행 전 모두 해결하고 제거하세요.`
    )
  }

  if (designPath) {
    checkDesignAnchors(filePath, text, designPath, { warnings, infos })
  }
}

function normalizeForMatch(str) {
  return str
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, " ")
    .trim()
}

function extractAnchorTargets(restOfLine) {
  const quoted = []
  const quoteRegexes = [/"([^"]{2,})"/g, /“([^”]{2,})”/g, /'([^']{2,})'/g, /‘([^’]{2,})’/g]
  for (const re of quoteRegexes) {
    let m
    while ((m = re.exec(restOfLine)) !== null) {
      const normalized = normalizeForMatch(m[1])
      if (normalized && !quoted.includes(normalized)) {
        quoted.push(normalized)
      }
    }
  }
  if (quoted.length > 0) {
    return { kind: "quoted", targets: quoted }
  }

  const cleaned = restOfLine
    .replace(/[`*_~|]/g, " ")
    .replace(/[—–\-:()\[\],.?!]/g, " ")
  const keywords = cleaned
    .split(/\s+/)
    .map(token => token.trim())
    .filter(token => token.length >= 2 && !ANCHOR_STOPWORDS.has(token))

  return { kind: "keywords", targets: [...new Set(keywords)] }
}

function checkDesignAnchors(draftFilePath, draftText, designFilePath, { warnings, infos }) {
  const draftFile = relPath(draftFilePath)
  const designFile = relPath(designFilePath)
  const designText = normalizeNewlines(fs.readFileSync(designFilePath, "utf8"))
  const maskedDesign = maskFencedCode(designText)
  const designLines = maskedDesign.split("\n")
  const normalizedDraft = normalizeForMatch(draftText)

  let anchorCount = 0
  const anchorRe = /\[(앵커-\d+)\]/

  for (let i = 0; i < designLines.length; i++) {
    const line = designLines[i]
    const match = line.match(anchorRe)
    if (!match) continue
    anchorCount++
    const anchorTag = `[${match[1]}]`
    const afterTag = line.slice(match.index + match[0].length).replace(/^[\s*:\-|]+/, "")
    const { kind, targets } = extractAnchorTargets(afterTag)
    if (targets.length === 0) continue

    const found = targets.some(target => normalizedDraft.includes(target))
    if (!found) {
      const sample =
        kind === "quoted"
          ? targets.map(t => `"${t}"`).join(", ")
          : targets.slice(0, 5).join(", ")
      warnings.push(
        formatIssue(
          draftFile,
          1,
          `설계 문서(${designFile}:${i + 1})의 ${anchorTag} 핵심 어구(${sample})가 초고에서 발견되지 않았습니다`,
          "저자의 보호 문장이나 핵심 장면이 의도치 않게 빠지지 않았는지 확인하세요."
        )
      )
    }
  }

  if (anchorCount === 0) {
    infos.push(`${designFile} — [앵커-N] 항목이 없어 앵커 보존 점검을 건너뛰었습니다.`)
  }
}

function checkPublishFile(filePath, text, { errors, warnings }) {
  const file = relPath(filePath)
  const fm = parseFrontmatter(text)
  const masked = maskFencedAndInlineCode(text)

  if (!fm) {
    errors.push(
      formatIssue(
        file,
        1,
        "frontmatter가 없습니다",
        "파일 맨 위에 ---로 감싼 YAML frontmatter(title, date, author, readTime, platform: Blog, tags)를 추가하세요."
      )
    )
  } else {
    const requiredScalars = [
      ["title", "글 제목(title: \"...\")을 frontmatter에 추가하세요."],
      ["author", "작성자(author: \"myeongyeon ham\")를 frontmatter에 추가하세요."],
      ["readTime", "예상 읽기 시간(readTime: \"10 min read\")을 frontmatter에 추가하세요."],
    ]
    for (const [key, remediation] of requiredScalars) {
      const field = findFrontmatterField(fm, key)
      if (!field || cleanScalar(stripYamlInlineComment(field.rawValue)) === "") {
        errors.push(
          formatIssue(
            file,
            field ? field.line : fm.startLine,
            `frontmatter에 필수 필드 ${key}가 비어 있거나 없습니다`,
            remediation
          )
        )
      }
    }

    const dateField = findFrontmatterField(fm, "date")
    let parsedDate = null
    if (!dateField || cleanScalar(stripYamlInlineComment(dateField.rawValue)) === "") {
      errors.push(
        formatIssue(
          file,
          dateField ? dateField.line : fm.startLine,
          "frontmatter에 필수 필드 date가 없습니다",
          "발행일(date: YYYY-MM-DD)을 추가하세요."
        )
      )
    } else {
      const dateVal = cleanScalar(stripYamlInlineComment(dateField.rawValue))
      if (/^TBD$/i.test(dateVal)) {
        errors.push(
          formatIssue(
            file,
            dateField.line,
            "frontmatter의 date가 TBD로 남아 있습니다",
            "발행 전 실제 날짜(YYYY-MM-DD)로 확정하고 파일명 날짜도 맞추세요."
          )
        )
      } else {
        const m = dateVal.match(/^(\d{4}-\d{2}-\d{2})$/)
        if (!m) {
          errors.push(
            formatIssue(
              file,
              dateField.line,
              `frontmatter의 date 형식이 올바르지 않습니다(${dateVal})`,
              "date를 YYYY-MM-DD 형식으로 수정하세요."
            )
          )
        } else {
          parsedDate = m[1]
        }
      }
    }

    const basename = path.basename(filePath)
    if (!/^\d{4}-\d{2}-\d{2}-.+\.md$/.test(basename)) {
      errors.push(
        formatIssue(
          file,
          1,
          `발행 파일명(${basename})이 YYYY-MM-DD-slug.md 형식이 아닙니다`,
          "파일 이름을 YYYY-MM-DD-slug.md 형식으로 변경하세요."
        )
      )
    } else if (parsedDate && !basename.startsWith(`${parsedDate}-`)) {
      errors.push(
        formatIssue(
          file,
          dateField ? dateField.line : 1,
          `파일명 날짜(${basename.slice(0, 10)})와 frontmatter date(${parsedDate})가 다릅니다`,
          "파일명 앞의 날짜와 frontmatter date를 같은 날짜로 맞추세요."
        )
      )
    }

    const platformField = findFrontmatterField(fm, "platform")
    if (!platformField || cleanScalar(stripYamlInlineComment(platformField.rawValue)) === "") {
      errors.push(
        formatIssue(
          file,
          platformField ? platformField.line : fm.startLine,
          "frontmatter에 필수 필드 platform이 없습니다",
          "platform: Blog를 추가하세요."
        )
      )
    } else if (cleanScalar(stripYamlInlineComment(platformField.rawValue)) !== "Blog") {
      errors.push(
        formatIssue(
          file,
          platformField.line,
          `frontmatter의 platform이 Blog가 아닙니다(${platformField.rawValue.trim()})`,
          "platform: Blog로 수정하세요."
        )
      )
    }

    const tagsResult = validateTags(fm)
    if (!tagsResult.ok) {
      errors.push(
        formatIssue(
          file,
          tagsResult.line,
          tagsResult.problem,
          "YAML 블록 리스트(tags:\\n  - 태그) 또는 비어 있지 않은 인라인 배열(tags: [AI, Blog])로 작성하세요."
        )
      )
    }

    const statusField = findFrontmatterField(fm, "status")
    if (
      statusField &&
      /^(draft|blog-ready)$/i.test(cleanScalar(stripYamlInlineComment(statusField.rawValue)))
    ) {
      warnings.push(
        formatIssue(
          file,
          statusField.line,
          `frontmatter의 status(${statusField.rawValue.trim()})가 작업 중 메타데이터로 남아 있습니다`,
          "발행 원고에서 불필요한 status 필드를 제거하세요."
        )
      )
    }
  }

  for (const comment of findEditorialComments(text)) {
    const remediation =
      comment.type === "질문"
        ? "저자 확인을 마친 뒤 내용을 본문에 반영하고 <!-- 질문: ... --> 주석을 제거하세요."
        : "필요한 자료·화면을 추가하거나 정리한 뒤 <!-- 자료: ... --> 주석을 제거하세요."
    errors.push(
      formatIssue(
        file,
        comment.line,
        `발행 원고에 미해결 <!-- ${comment.type}: ... --> 주석이 남아 있습니다`,
        remediation
      )
    )
  }

  const smRe = /supporting-material candidate/gi
  let smMatch
  while ((smMatch = smRe.exec(masked)) !== null) {
    errors.push(
      formatIssue(
        file,
        lineNumberAt(masked, smMatch.index),
        "편집 단계의 supporting-material candidate 표시가 남아 있습니다",
        "자료를 반영하거나 슬롯을 정리한 뒤 해당 주석을 제거하세요."
      )
    )
  }
}

function main() {
  let options
  try {
    options = parseArgs(process.argv.slice(2))
  } catch (err) {
    console.error(`ERROR cli — ${err.message}`)
    process.exit(1)
  }

  if (options.help) {
    printUsage()
    process.exit(0)
  }

  const errors = []
  const warnings = []
  const infos = []

  let targetFile = null
  if (options.file) {
    targetFile = path.resolve(root, options.file)
    if (!fs.existsSync(targetFile) || !fs.statSync(targetFile).isFile()) {
      console.error(
        `ERROR ${options.file}:1 — --file 대상 파일이 존재하지 않습니다 — 올바른 마크다운 파일 경로를 지정하세요.`
      )
      process.exit(1)
    }
  }

  let designFile = null
  if (options.design) {
    designFile = path.resolve(root, options.design)
    if (!fs.existsSync(designFile) || !fs.statSync(designFile).isFile()) {
      console.error(
        `ERROR ${options.design}:1 — --design 대상 파일이 존재하지 않습니다 — 올바른 설계 문서 경로를 지정하세요.`
      )
      process.exit(1)
    }
    if (options.mode !== "draft") {
      infos.push(
        `--design 옵션은 --mode=draft에서만 앵커 보존 점검에 사용됩니다 (현재 모드: ${options.mode}).`
      )
    }
  }

  const fileTextCache = new Map()
  function readMarkdown(filePath) {
    if (!fileTextCache.has(filePath)) {
      fileTextCache.set(filePath, normalizeNewlines(fs.readFileSync(filePath, "utf8")))
    }
    return fileTextCache.get(filePath)
  }

  // 1. Public repo-wide scan (hard patterns + relative links/images)
  const repoScanFiles = targetFile
    ? [targetFile]
    : [
        ...collectFiles(REPO_SCAN_DIRS, { includeReadme: true }),
        ...REPO_SCAN_FILES.map(file => path.join(root, file)).filter(file => fs.existsSync(file)),
      ]

  for (const filePath of repoScanFiles) {
    const text = readMarkdown(filePath)
    checkHardPatterns(filePath, text, errors)
    checkRelativeLinksAndImages(filePath, text, errors, {
      treatRootImagesAsSitePublic: Boolean(targetFile && options.mode !== "repo"),
    })
  }

  // 2. Korean box-drawing check (draft & publish modes, content/ scope or --file)
  if (options.mode === "draft" || options.mode === "publish") {
    const boxCheckFiles = targetFile
      ? [targetFile]
      : collectFiles(CONTENT_DIRS, { includeReadme: false })

    for (const filePath of boxCheckFiles) {
      checkKoreanBoxDrawing(filePath, readMarkdown(filePath), errors)
    }
  }

  // 3. Mode-specific manuscript checks
  if (options.mode === "draft") {
    const draftFiles = targetFile
      ? [targetFile]
      : walk(path.join(root, "content", "drafts"), { includeReadme: false })

    for (const filePath of draftFiles) {
      checkDraftFile(filePath, readMarkdown(filePath), {
        errors,
        warnings,
        infos,
        designPath: designFile,
      })
    }
  } else if (options.mode === "publish") {
    const publishFiles = targetFile
      ? [targetFile]
      : walk(path.join(root, "content", "posts"), { includeReadme: false })

    for (const filePath of publishFiles) {
      checkPublishFile(filePath, readMarkdown(filePath), { errors, warnings })
    }

    if (!targetFile) {
      const draftFiles = walk(path.join(root, "content", "drafts"), { includeReadme: false })
      for (const filePath of draftFiles) {
        checkDraftFile(filePath, readMarkdown(filePath), {
          errors,
          warnings,
          infos,
          designPath: null,
        })
      }
    }
  }

  for (const info of infos) {
    console.log(`INFO ${info}`)
  }
  for (const warning of warnings) {
    console.warn(`WARN ${warning}`)
  }
  if (errors.length > 0) {
    for (const error of errors) {
      console.error(`ERROR ${error}`)
    }
    console.error(`prepublish check failed (mode=${options.mode}, errors=${errors.length})`)
    process.exit(1)
  }

  console.log(`prepublish check passed (mode=${options.mode})`)
}

main()
