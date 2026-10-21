import jsPDF from 'jspdf'
import { languageData, levelToPercent } from '../data/languages'
import {
  contact,
  educationKeys,
  experienceKeys,
  getExperienceBullets,
  projects,
  skillCategories
} from '../data/cv'
import photoUrl from '../assets/images/me.avif'

const FONT_NAME = 'NotoSans'
const FONT_FILE = 'NotoSans-Regular.ttf'
// Served from public/fonts; subset to Latin, Latin Extended and Cyrillic (see docs/performance.md)
const FONT_URL = `${import.meta.env.BASE_URL}fonts/${FONT_FILE}`

// Same palette as the website
const COLORS = {
  primary: [44, 62, 80],
  accent: [52, 152, 219],
  accentLight: [133, 193, 233],
  text: [51, 51, 51],
  muted: [127, 140, 141],
  track: [236, 240, 241],
  white: [255, 255, 255]
}

// A4 in millimetres
const PAGE = { width: 210, height: 297, margin: 16 }
const HEADER_HEIGHT = 44
const PHOTO_SIZE = 30
const CONTENT_WIDTH = PAGE.width - 2 * PAGE.margin
const FOOTER_SPACE = 12

const lineHeight = (fontSize) => fontSize * 0.3528 * 1.35
const stripMarkdown = (text) => text.replace(/\*\*/g, '')
const stripProtocol = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

async function ensureFont(doc) {
  if (doc.getFontList()?.[FONT_NAME]) return

  const res = await fetch(FONT_URL)
  if (!res.ok) throw new Error('Font not found at ' + FONT_URL)

  const blob = await res.blob()

  // Convert Blob to base64 without corrupting binary data
  const base64 = await new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onloadend = () => resolve(reader.result.split(',')[1])
    reader.onerror = reject
    reader.readAsDataURL(blob)
  })

  doc.addFileToVFS(FONT_FILE, base64)
  doc.addFont(FONT_FILE, FONT_NAME, 'normal')
}

// jsPDF can't embed AVIF, so the browser decodes it and a canvas renders a round
// JPEG on the header colour (JPEG has no transparency, the band colour stands in for it)
async function loadHeaderPhoto() {
  const img = new Image()
  try {
    await new Promise((resolve, reject) => {
      img.onload = resolve
      img.onerror = reject
      img.src = photoUrl
    })
  } catch {
    return null
  }

  const side = Math.min(img.naturalWidth, img.naturalHeight)
  const border = side * 0.04
  const canvas = document.createElement('canvas')
  canvas.width = side
  canvas.height = side
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = `rgb(${COLORS.primary.join(',')})`
  ctx.fillRect(0, 0, side, side)

  ctx.save()
  ctx.beginPath()
  ctx.arc(side / 2, side / 2, side / 2 - border, 0, Math.PI * 2)
  ctx.clip()
  ctx.drawImage(
    img,
    (img.naturalWidth - side) / 2,
    (img.naturalHeight - side) / 2,
    side,
    side,
    0,
    0,
    side,
    side
  )
  ctx.restore()

  ctx.lineWidth = border
  ctx.strokeStyle = '#fff'
  ctx.beginPath()
  ctx.arc(side / 2, side / 2, side / 2 - border / 2, 0, Math.PI * 2)
  ctx.stroke()

  return canvas.toDataURL('image/jpeg', 0.92)
}

export async function generateCvPdf(t) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  await ensureFont(doc)
  const photo = await loadHeaderPhoto()

  doc.setFont(FONT_NAME, 'normal')
  const { margin } = PAGE
  const right = margin + CONTENT_WIDTH
  let y = 0

  const setColor = (color) => doc.setTextColor(...color)

  const ensureSpace = (height) => {
    if (y + height > PAGE.height - FOOTER_SPACE) {
      doc.addPage()
      y = margin
    }
  }

  const write = (text, { size = 9.5, color = COLORS.text, x = margin, width = CONTENT_WIDTH, gap = 0 } = {}) => {
    doc.setFontSize(size)
    setColor(color)
    const lh = lineHeight(size)
    for (const line of doc.splitTextToSize(text, width)) {
      ensureSpace(lh)
      doc.text(line, x, y, { baseline: 'top' })
      y += lh
    }
    y += gap
  }

  const link = (text, url, x, size) => {
    doc.text(text, x, y, { baseline: 'top' })
    doc.link(x, y, doc.getTextWidth(text), lineHeight(size), { url })
  }

  const sectionTitle = (title) => {
    ensureSpace(22) // keep the title with at least the start of its first entry
    y += 3
    doc.setFontSize(11.5)
    setColor(COLORS.accent)
    doc.setCharSpace(0.4)
    doc.text(title.toUpperCase(), margin, y, { baseline: 'top' })
    doc.setCharSpace(0)
    y += lineHeight(11.5) + 0.5
    doc.setDrawColor(...COLORS.accent)
    doc.setLineWidth(0.4)
    doc.line(margin, y, right, y)
    y += 4
  }

  // Title (left) and date (right), a coloured subtitle, then optional body, bullets and link
  const entry = ({ title, subtitle, date, body, bullets = [], url }) => {
    doc.setFontSize(9)
    const dateWidth = date ? doc.getTextWidth(date) + 4 : 0
    doc.setFontSize(11)
    const titleLines = doc.splitTextToSize(title, CONTENT_WIDTH - dateWidth)
    ensureSpace(titleLines.length * lineHeight(11) + lineHeight(9.5) + 2)

    if (date) {
      doc.setFontSize(9)
      setColor(COLORS.muted)
      doc.text(date, right, y + 0.6, { baseline: 'top', align: 'right' })
    }
    write(title, { size: 11, color: COLORS.primary, width: CONTENT_WIDTH - dateWidth })
    if (subtitle) write(subtitle, { size: 9.5, color: COLORS.accent, gap: 1 })
    if (body) write(body, { gap: 0.5 })

    for (const bullet of bullets) {
      const lh = lineHeight(9.5)
      ensureSpace(lh)
      doc.setFillColor(...COLORS.accent)
      doc.circle(margin + 1.2, y + lh * 0.42, 0.55, 'F')
      write(stripMarkdown(bullet), { x: margin + 4, width: CONTENT_WIDTH - 4 })
    }

    if (url) {
      ensureSpace(lineHeight(8.5))
      doc.setFontSize(8.5)
      setColor(COLORS.accent)
      link(stripProtocol(url), url, margin, 8.5)
      y += lineHeight(8.5)
    }
    y += 3.5
  }

  // Header band
  doc.setFillColor(...COLORS.primary)
  doc.rect(0, 0, PAGE.width, HEADER_HEIGHT, 'F')
  doc.setFillColor(...COLORS.accent)
  doc.rect(0, HEADER_HEIGHT, PAGE.width, 1.2, 'F')
  if (photo) {
    doc.addImage(photo, 'JPEG', right - PHOTO_SIZE, (HEADER_HEIGHT - PHOTO_SIZE) / 2, PHOTO_SIZE, PHOTO_SIZE)
  }
  const headerTextWidth = CONTENT_WIDTH - PHOTO_SIZE - 6
  y = 11
  write(t('basicInfo.nameWithDegree'), { size: 24, color: COLORS.white, width: headerTextWidth })
  write(t('basicInfo.role'), { size: 13, color: COLORS.accentLight, width: headerTextWidth, gap: 1 })
  write(t('about.tagline'), { size: 10, color: COLORS.track, width: headerTextWidth })

  // Contact strip, wrapping onto a new line when it runs out of width
  y = HEADER_HEIGHT + 6
  const contactItems = [
    { text: t('basicInfo.location') },
    { text: contact.email, url: `mailto:${contact.email}` },
    { text: stripProtocol(contact.linkedin), url: contact.linkedin },
    { text: stripProtocol(contact.github), url: contact.github },
    { text: stripProtocol(contact.webpage), url: contact.webpage }
  ]
  const separator = '  ·  '
  doc.setFontSize(9)
  let x = margin
  contactItems.forEach((item, i) => {
    const width = doc.getTextWidth(item.text)
    if (i > 0) {
      const separatorWidth = doc.getTextWidth(separator)
      if (x + separatorWidth + width > right) {
        x = margin
        y += lineHeight(9)
      } else {
        setColor(COLORS.muted)
        doc.text(separator, x, y, { baseline: 'top' })
        x += separatorWidth
      }
    }
    setColor(item.url ? COLORS.accent : COLORS.text)
    if (item.url) link(item.text, item.url, x, 9)
    else doc.text(item.text, x, y, { baseline: 'top' })
    x += width
  })
  y += lineHeight(9) + 3

  sectionTitle(t('experience.title'))
  for (const key of experienceKeys) {
    entry({
      title: t(`experience.${key}.position`),
      subtitle: `${t(`experience.${key}.company`)} · ${t(`experience.${key}.location`)}`,
      date: t(`experience.${key}.duration`),
      bullets: getExperienceBullets(t, key)
    })
  }

  sectionTitle(t('education.title'))
  for (const key of educationKeys) {
    entry({
      title: t(`education.${key}.faculty`),
      subtitle: `${t(`education.${key}.school`)} · ${t(`education.${key}.location`)}`,
      date: t(`education.${key}.duration`)
    })
  }

  sectionTitle(t('projects.title'))
  for (const project of projects) {
    entry({
      title: t(`projects.${project.key}.name`),
      subtitle: project.technologies.join(' · '),
      body: t(`projects.${project.key}.description`),
      url: project.link
    })
  }

  sectionTitle(t('skills.title'))
  const labelWidth = 34
  for (const category of skillCategories) {
    doc.setFontSize(9.5)
    const lines = doc.splitTextToSize(category.skills.join(' · '), CONTENT_WIDTH - labelWidth)
    const lh = lineHeight(9.5)
    ensureSpace(lh * lines.length)
    setColor(COLORS.primary)
    doc.text(t(`skills.${category.key}`), margin, y, { baseline: 'top' })
    setColor(COLORS.text)
    lines.forEach((line, i) => doc.text(line, margin + labelWidth, y + i * lh, { baseline: 'top' }))
    y += lh * lines.length + 1.5
  }
  y += 2

  // Languages as a three-column grid of level bars, mirroring the website cards
  sectionTitle(t('languages.title'))
  const columns = 3
  const columnWidth = CONTENT_WIDTH / columns
  const barWidth = columnWidth - 6
  const rowHeight = 11
  languageData.forEach((lang, i) => {
    const column = i % columns
    if (column === 0) {
      if (i > 0) y += rowHeight
      ensureSpace(rowHeight)
    }
    const colX = margin + column * columnWidth

    doc.setFontSize(10)
    setColor(COLORS.primary)
    doc.text(lang.label, colX, y, { baseline: 'top' })
    doc.setFontSize(8.5)
    setColor(COLORS.muted)
    doc.text(lang.level, colX + barWidth, y + 0.5, { baseline: 'top', align: 'right' })

    const barY = y + 5.6
    doc.setFillColor(...COLORS.track)
    doc.roundedRect(colX, barY, barWidth, 1.6, 0.8, 0.8, 'F')
    doc.setFillColor(...COLORS.accent)
    doc.roundedRect(colX, barY, (barWidth * levelToPercent(lang.level)) / 100, 1.6, 0.8, 0.8, 'F')
  })

  // Footer on every page
  const pageCount = doc.getNumberOfPages()
  for (let page = 1; page <= pageCount; page++) {
    doc.setPage(page)
    const footerY = PAGE.height - 8
    doc.setDrawColor(...COLORS.track)
    doc.setLineWidth(0.3)
    doc.line(margin, footerY - 3, right, footerY - 3)
    doc.setFontSize(8)
    setColor(COLORS.muted)
    doc.text(t('basicInfo.nameWithDegree'), margin, footerY, { baseline: 'top' })
    doc.text(`${page} / ${pageCount}`, right, footerY, { baseline: 'top', align: 'right' })
  }

  doc.save('adam-dzurilla-cv.pdf')
}
