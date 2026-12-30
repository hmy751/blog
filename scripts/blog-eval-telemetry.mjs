#!/usr/bin/env node
/**
 * Tier 0 정량 계기판 (Telemetry) — 합불 판정·점수 산출 없음.
 *
 * 원고의 거시적 호흡·구조·실물 비중·미해결 주석·참고용 화자 신호를 객관적 수치로 보여 준다.
 * 수치만으로 품질 합불을 판정하지 않으며, 추론 평가자(blog-eval)와 저자가 원문을 볼 지점을 찾는 참고 계기판으로만 쓴다.
 */

import fs from "node:fs"
import path from "node:path"

const root = process.cwd()

const REFERENCE_DISTRIBUTIONS = [
  {
    label: "장문 설명 호흡 경향 (참고)",
    summary: "문장 평균 60자 이상, 25자 이하 비율 낮음 — 문단 경계와 판단 착지 여부를 본문으로 확인",
  },
  {
    label: "단문·설명 교차 호흡 경향 (참고)",
    summary: "문장 평균 30~40자대, 25자 이하 비율 20% 이상 — 짧은 단정이 앞선 사건·근거로 받쳐지는지 본문으로 확인",
  },
  {
    label: "중문 평탄화 주의 신호 (참고)",
    summary: "표준편차 20자 미만, 25자 이하 비율 10% 미만, ### 부재가 겹칠 때 — 중간 길이 보고문이 균일하게 이어지는지 본문으로 확인",
  },
]

function printUsage() {
  console.log(`Usage: node scripts/blog-eval-telemetry.mjs <markdown-file> [--json]

Options:
  --json       계기판 결과를 JSON 형식으로 출력
  -h, --help   도움말 출력`)
}

function parseArgs(argv) {
  const options = {
    file: null,
    json: false,
    help: false,
  }

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === "-h" || arg === "--help") {
      options.help = true
      continue
    }
    if (arg === "--json") {
      options.json = true
      continue
    }
    if (arg.startsWith("-")) {
      throw new Error(`알 수 없는 옵션입니다: ${arg} — <markdown-file> [--json] 형식으로 실행하세요.`)
    }
    if (options.file !== null) {
      throw new Error(`파일 인자가 두 개 이상 지정되었습니다: ${arg}`)
    }
    options.file = arg
  }

  if (!options.help && !options.file) {
    throw new Error("측정할 마크다운 파일 경로를 지정하세요.")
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

function parseFenceToken(matchToken) {
  if (matchToken.startsWith("\\`")) {
    return { char: "`", len: matchToken.length / 2, escaped: true }
  }
  return { char: matchToken[0], len: matchToken.length, escaped: false }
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

function stripFrontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---(?:\n|$)/)
  if (!match) {
    return { title: null, body: text }
  }
  const fmRaw = match[1]
  const titleMatch = fmRaw.match(/^title:\s*(.+)$/m)
  const title = titleMatch
    ? titleMatch[1].trim().replace(/^['"]|['"]$/g, "")
    : null
  return {
    title,
    body: text.slice(match[0].length),
  }
}

function extractAndMaskFencedCode(body) {
  const lines = body.split("\n")
  let fence = null
  let codeBlockCount = 0
  const maskedLines = lines.map(line => {
    if (!fence) {
      const open = line.match(/^ {0,3}((?:\\`){3,}|`{3,}|~{3,})/)
      if (open) {
        fence = parseFenceToken(open[1])
        codeBlockCount++
        return " ".repeat(line.length)
      }
      return line
    }
    const close = line.match(/^ {0,3}((?:\\`){3,}|`{3,}|~{3,})\s*$/)
    if (close) {
      const token = parseFenceToken(close[1])
      if (token.char === fence.char && token.len >= fence.len) {
        fence = null
      }
    }
    return " ".repeat(line.length)
  })

  return {
    codeBlockCount,
    maskedBody: maskedLines.join("\n"),
  }
}

function countEditorialComments(maskedBody) {
  const maskedInline = maskedBody
    .split("\n")
    .map(line => maskInlineCode(line))
    .join("\n")

  let question = 0
  let material = 0
  const re = /<!--\s*(질문|자료)\s*:([\s\S]*?)-->/g
  let match
  while ((match = re.exec(maskedInline)) !== null) {
    if (match[1] === "질문") question++
    else material++
  }
  return {
    total: question + material,
    question,
    material,
  }
}

function stripHtmlComments(text) {
  return text.replace(/<!--[\s\S]*?-->/g, "")
}

function isTableSeparatorLine(line) {
  return /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line)
}

function detectTables(lines) {
  const tableLineMask = new Array(lines.length).fill(false)
  let tableCount = 0

  for (let i = 1; i < lines.length; i++) {
    if (isTableSeparatorLine(lines[i]) && lines[i - 1].includes("|") && !tableLineMask[i - 1]) {
      tableCount++
      tableLineMask[i - 1] = true
      tableLineMask[i] = true
      let j = i + 1
      while (j < lines.length && lines[j].trim() !== "" && lines[j].includes("|")) {
        tableLineMask[j] = true
        j++
      }
      i = j - 1
    }
  }

  return { tableCount, tableLineMask }
}

function countCalloutBlocks(lines) {
  let count = 0
  let inCallout = false
  for (const line of lines) {
    if (/^\s*>/.test(line)) {
      if (!inCallout) {
        count++
        inCallout = true
      }
    } else {
      inCallout = false
    }
  }
  return count
}

function countImages(textWithoutFencesAndComments) {
  const maskedInline = textWithoutFencesAndComments
    .split("\n")
    .map(line => maskInlineCode(line))
    .join("\n")

  const mdImages = (maskedInline.match(/!\[[^\]]*\]\([^)\n]+\)/g) || []).length
  const htmlImages = (maskedInline.match(/<img\b[^>]*>/gi) || []).length
  return mdImages + htmlImages
}

function analyzeHeadings(lines) {
  let h2 = 0
  let h3 = 0
  let h4Plus = 0
  let daEndingCount = 0

  for (const line of lines) {
    const match = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/)
    if (!match) continue
    const level = match[1].length
    const text = match[2].trim()

    if (level === 1) continue
    if (level === 2) h2++
    else if (level === 3) h3++
    else h4Plus++

    // 물음표(?로 끝나는 의문형 제목, 예: "...안 된다?")는 -다 종결에서 제외
    const cleanedHeading = text
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[`*_~]/g, "")
      .trim()
      .replace(/[.!…"”'’)\]]+$/g, "")
      .trim()
    if (cleanedHeading.endsWith("다")) {
      daEndingCount++
    }
  }

  const sectionHeadingTotal = h2 + h3 + h4Plus
  const daEndingRatio =
    sectionHeadingTotal > 0 ? (daEndingCount / sectionHeadingTotal) * 100 : 0

  return {
    h2,
    h3,
    h4Plus,
    sectionHeadingTotal,
    daEndingCount,
    daEndingRatio,
  }
}

function cleanInlineMarkdown(text) {
  return text
    .replace(/\\`/g, "`")
    .replace(/!\[[^\]]*\]\([^)\n]+\)/g, "")
    .replace(/<img\b[^>]*>/gi, "")
    .replace(/\[([^\]]+)\]\([^)\n]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/~~([^~]+)~~/g, "$1")
    .replace(/\s+/g, " ")
    .trim()
}

function splitSentences(paragraph) {
  const cleaned = cleanInlineMarkdown(paragraph)
  if (!cleaned) return []

  const sentences = []
  let start = 0
  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i]
    if (ch !== "." && ch !== "!" && ch !== "?") continue

    const next = cleaned[i + 1] || ""
    // 소수(0.207), 버전(v1.0), 파일명(recordMachine.ts), 말줄임표(...)는 문장 경계에서 제외
    if (ch === "." && (/[0-9A-Za-z]/.test(next) || next === ".")) {
      continue
    }

    let end = i + 1
    while (end < cleaned.length && /["”’')\]]/.test(cleaned[end])) {
      end++
    }

    if (end === cleaned.length || /\s/.test(cleaned[end])) {
      const sentence = cleaned.slice(start, end).trim()
      if (sentence) sentences.push(sentence)
      start = end
      i = end - 1
    }
  }

  const tail = cleaned.slice(start).trim()
  if (tail) sentences.push(tail)
  return sentences
}

const FIRST_PERSON_RE =
  /(?<![가-힣])(?:저희(?:[가-힣]{0,2})?|제가|저는|저도|저를|저의|저에게|저한테|저와|저랑|저만|저(?![가-힣]))/

function analyzeProseAndVoice(lines, tableLineMask) {
  const paragraphs = []
  const proseSourceLines = []
  let current = []

  const flush = () => {
    if (current.length > 0) {
      const joined = current.join(" ").trim()
      if (joined) paragraphs.push(joined)
      current = []
    }
  }

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim()
    if (!trimmed || tableLineMask[i]) {
      flush()
      continue
    }
    if (
      /^#{1,6}\s+/.test(trimmed) ||
      /^>/.test(trimmed) ||
      /^!\[[^\]]*\]\([^)\n]+\)$/.test(trimmed) ||
      /^<img\b[^>]*>$/i.test(trimmed) ||
      /^(?:[-*_]\s*){3,}$/.test(trimmed) ||
      /^(?:Caption:|표:)\s*/.test(trimmed) ||
      /^\[[^\]]+\]:\s+\S+/.test(trimmed)
    ) {
      flush()
      continue
    }
    if (/^(?:[-*+]|\d+\.)\s+/.test(trimmed)) {
      flush()
      // 목록 줄은 순수 산문 문장 길이 통계에서는 제외하되, 화자 신호(1인칭 줄) 확인에는 포함하지 않거나 분리
      continue
    }
    current.push(trimmed)
    proseSourceLines.push(trimmed)
  }
  flush()

  const cleanedParagraphs = paragraphs.map(cleanInlineMarkdown).filter(Boolean)
  const fullProse = cleanedParagraphs.join("\n")
  const charsWithSpaces = cleanedParagraphs.reduce((acc, p) => acc + p.length, 0)
  const charsWithoutSpaces = cleanedParagraphs.reduce(
    (acc, p) => acc + p.replace(/\s+/g, "").length,
    0
  )

  const sentences = cleanedParagraphs.flatMap(splitSentences)
  const sentenceCount = sentences.length
  const lengths = sentences.map(s => s.length)

  const mean =
    sentenceCount > 0
      ? lengths.reduce((sum, len) => sum + len, 0) / sentenceCount
      : 0
  const variance =
    sentenceCount > 0
      ? lengths.reduce((sum, len) => sum + (len - mean) ** 2, 0) / sentenceCount
      : 0
  const stdDev = Math.sqrt(variance)

  const shortCount = lengths.filter(len => len <= 25).length
  const longCount = lengths.filter(len => len >= 90).length
  const shortRatio = sentenceCount > 0 ? (shortCount / sentenceCount) * 100 : 0
  const longRatio = sentenceCount > 0 ? (longCount / sentenceCount) * 100 : 0

  const paragraphCount = cleanedParagraphs.length
  const avgSentencesPerParagraph =
    paragraphCount > 0 ? sentenceCount / paragraphCount : 0

  // 1인칭 출현 줄 수: 코드 펜스·HTML 주석·표·제목·인용 제외한 본문 줄(목록 포함) 기준
  let firstPersonLineCount = 0
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim()
    if (
      !trimmed ||
      tableLineMask[i] ||
      /^#{1,6}\s+/.test(trimmed) ||
      /^>/.test(trimmed) ||
      /^!\[[^\]]*\]\([^)\n]+\)$/.test(trimmed) ||
      /^(?:[-*_]\s*){3,}$/.test(trimmed) ||
      /^\[[^\]]+\]:\s+\S+/.test(trimmed)
    ) {
      continue
    }
    const checkLine = maskInlineCode(trimmed.replace(/\\`/g, "`"))
    if (FIRST_PERSON_RE.test(checkLine)) {
      firstPersonLineCount++
    }
  }

  // 물음표(?) 문장 수: 순수 산문 문장 중 물음표로 끝나는 문장
  const questionSentenceCount = sentences.filter(s =>
    /\?["”’')\]]*$/.test(s)
  ).length

  return {
    prose: {
      charsWithSpaces,
      charsWithoutSpaces,
      sentenceCount,
      sentenceLengthMean: round1(mean),
      sentenceLengthStdDev: round1(stdDev),
      shortSentenceCount: shortCount,
      shortSentenceRatioPct: round1(shortRatio),
      longSentenceCount: longCount,
      longSentenceRatioPct: round1(longRatio),
      paragraphCount,
      avgSentencesPerParagraph: round2(avgSentencesPerParagraph),
    },
    voiceSignals: {
      firstPersonLineCount,
      questionSentenceCount,
    },
    _fullProseLength: fullProse.length,
  }
}

function round1(num) {
  return Math.round(num * 10) / 10
}

function round2(num) {
  return Math.round(num * 100) / 100
}

function formatNum(num) {
  return num.toLocaleString("en-US")
}

function analyzeFile(filePath) {
  const raw = normalizeNewlines(fs.readFileSync(filePath, "utf8"))
  const { title, body } = stripFrontmatter(raw)
  const { codeBlockCount, maskedBody } = extractAndMaskFencedCode(body)
  const unresolvedComments = countEditorialComments(maskedBody)
  const withoutComments = stripHtmlComments(maskedBody)
  const lines = withoutComments.split("\n")

  const { tableCount, tableLineMask } = detectTables(lines)
  const calloutCount = countCalloutBlocks(lines)
  const imageCount = countImages(withoutComments)
  const headings = analyzeHeadings(lines)
  const { prose, voiceSignals } = analyzeProseAndVoice(lines, tableLineMask)

  return {
    file: relPath(filePath),
    title,
    tier: "Tier 0 Telemetry (합불 판정 없음)",
    prose,
    headings: {
      h2: headings.h2,
      h3: headings.h3,
      h4Plus: headings.h4Plus,
      sectionHeadingTotal: headings.sectionHeadingTotal,
      daEndingCount: headings.daEndingCount,
      daEndingRatioPct: round1(headings.daEndingRatio),
    },
    structure: {
      codeBlocks: codeBlockCount,
      images: imageCount,
      tables: tableCount,
      callouts: calloutCount,
    },
    unresolvedComments,
    voiceSignals: {
      note: "참고용 화자 신호 (합불 기준 금지)",
      firstPersonLineCount: voiceSignals.firstPersonLineCount,
      questionSentenceCount: voiceSignals.questionSentenceCount,
    },
    referenceDistributions: REFERENCE_DISTRIBUTIONS,
  }
}

function renderTextReport(result) {
  const { prose, headings, structure, unresolvedComments, voiceSignals } = result
  const lines = []

  lines.push(`=== Blog Eval Telemetry (Tier 0 — 합불 판정 없음) ===`)
  lines.push(`대상: ${result.file}${result.title ? ` (${result.title})` : ""}`)
  lines.push("")

  lines.push("[순수 산문 호흡] (frontmatter·코드 펜스·표·HTML 주석·이미지·제목·목록·인용 제외)")
  lines.push(
    `  총 글자 수       : 공백 포함 ${formatNum(prose.charsWithSpaces)}자 / 공백 제외 ${formatNum(prose.charsWithoutSpaces)}자`
  )
  lines.push(`  문장 수          : ${formatNum(prose.sentenceCount)}문장`)
  lines.push(
    `  문장 길이        : 평균 ${prose.sentenceLengthMean.toFixed(1)}자 / 표준편차 ${prose.sentenceLengthStdDev.toFixed(1)}자 (호흡 진폭)`
  )
  lines.push(
    `  짧은/긴 문장 비율: 25자 이하 ${prose.shortSentenceRatioPct.toFixed(1)}% (${prose.shortSentenceCount}문장) / 90자 이상 ${prose.longSentenceRatioPct.toFixed(1)}% (${prose.longSentenceCount}문장)`
  )
  lines.push(
    `  문단 밀도        : ${formatNum(prose.paragraphCount)}문단 (문단당 평균 ${prose.avgSentencesPerParagraph.toFixed(2)}문장)`
  )
  lines.push("")

  lines.push("[제목 계층]")
  const h4Note = headings.h4Plus > 0 ? `, ####+ ${headings.h4Plus}개` : ""
  lines.push(`  소제목 수        : ## ${headings.h2}개, ### ${headings.h3}개${h4Note}`)
  lines.push(
    `  -다 종결 제목    : ${headings.daEndingCount}/${headings.sectionHeadingTotal}개 (${headings.daEndingRatioPct.toFixed(1)}%)`
  )
  lines.push("")

  lines.push("[실물 대 요약 구조]")
  lines.push(
    `  코드 블록 ${structure.codeBlocks}개 | 이미지 ${structure.images}개 | Markdown 표 ${structure.tables}개 | callout(>) ${structure.callouts}개`
  )
  lines.push("")

  lines.push("[미해결 주석]")
  lines.push(
    `  총 ${unresolvedComments.total}건 (<!-- 질문: --> ${unresolvedComments.question}건, <!-- 자료: --> ${unresolvedComments.material}건)`
  )
  lines.push("")

  lines.push("[참고용 화자 신호 — 합불 기준 금지]")
  lines.push(
    `  1인칭(저/제가/저는/저희) 출현 줄 수: ${voiceSignals.firstPersonLineCount}줄 | 물음표(?) 산문 문장 수: ${voiceSignals.questionSentenceCount}문장`
  )
  lines.push("")

  lines.push("※ 참고용 기존 발행 글 분포 (합불 기준 아님)")
  for (const ref of result.referenceDistributions) {
    lines.push(`  - ${ref.label}: ${ref.summary}`)
  }
  lines.push(
    "  ※ 수치만으로 품질을 판정하지 않습니다. 성숙기 기준 글끼리도 호흡과 1인칭 빈도가 크게 다르므로, 원문을 다시 읽을 단서로만 쓰세요."
  )

  return lines.join("\n")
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

  const targetFile = path.resolve(root, options.file)
  if (!fs.existsSync(targetFile) || !fs.statSync(targetFile).isFile()) {
    console.error(`ERROR ${options.file} — 파일이 존재하지 않습니다.`)
    process.exit(1)
  }

  const result = analyzeFile(targetFile)
  if (options.json) {
    console.log(JSON.stringify(result, null, 2))
  } else {
    console.log(renderTextReport(result))
  }
}

main()
