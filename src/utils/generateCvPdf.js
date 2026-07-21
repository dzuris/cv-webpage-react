import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { languageData } from '../data/languages'

const FONT_NAME = 'NotoSans'
const FONT_FILE = 'NotoSans-Regular.ttf'
const FONT_URL = `${import.meta.env.BASE_URL}/fonts/${FONT_FILE}` // served from public/fonts
const PHOTO_URL = `${import.meta.env.BASE_URL}/me.jpeg`

async function ensureFont(doc) {
  // Check if font is already added
  if (doc.getFontList()?.[FONT_NAME]) return

  const res = await fetch(FONT_URL)
  if (!res.ok) throw new Error('Font not found at ' + FONT_URL)

  const blob = await res.blob()
  
  // Convert Blob directly to base64 safely without corrupting binary data
  const base64 = await new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onloadend = () => {
      // Remove the 'data:font/ttf;base64,' prefix
      const result = reader.result.split(',')[1] 
      resolve(result)
    }
    reader.onerror = reject
    reader.readAsDataURL(blob)
  })

  // Add font file to jsPDF Virtual File System
  doc.addFileToVFS(FONT_FILE, base64)
  
  // Register font: parameters are (filename, fontName, fontStyle, encoding)
  // Specifying 'Identity-H' or standard encoding ensures Unicode mapping works properly
  doc.addFont(FONT_FILE, FONT_NAME, 'normal')
}

async function addPhoto(doc) {
  const res = await fetch(PHOTO_URL)
  if (!res.ok) return

  const blob = await res.blob()

  // 1. Create an Image object and load the Blob
  const img = new Image()
  const objectUrl = URL.createObjectURL(blob)
  
  await new Promise((resolve, reject) => {
    img.onload = resolve
    img.onerror = reject
    img.src = objectUrl
  })

  // 2. Render onto a Canvas to strip EXIF orientation & normalize rotation
  const canvas = document.createElement('canvas')
  canvas.width = img.naturalWidth
  canvas.height = img.naturalHeight
  
  const ctx = canvas.getContext('2d')
  ctx.drawImage(img, 0, 0)
  
  // Clean up object URL memory
  URL.revokeObjectURL(objectUrl)

  // Export normalized image data from canvas
  const normalizedImageData = canvas.toDataURL('image/jpeg', 0.9)

  // 3. Preserve Aspect Ratio
  const maxDimension = 28 // target width/max constraint
  const aspectRatio = img.naturalWidth / img.naturalHeight

  let finalWidth, finalHeight
  if (aspectRatio >= 1) {
    // Landscape or Square
    finalWidth = maxDimension
    finalHeight = maxDimension / aspectRatio
  } else {
    // Portrait
    finalHeight = maxDimension
    finalWidth = maxDimension * aspectRatio
  }

  // Position calculation
  const pageWidth = doc.internal.pageSize.getWidth()
  const margin = 14
  const x = pageWidth - margin - finalWidth
  const y = 14

  doc.addImage(normalizedImageData, 'JPEG', x, y, finalWidth, finalHeight)
}

export async function generateCvPdf(t) {
  const doc = new jsPDF()
  await ensureFont(doc)
  await addPhoto(doc)

  doc.setFont(FONT_NAME, 'normal')
  const marginX = 14
  let cursorY = 16
  const sectionGap = 8

  const addSectionTitle = (title) => {
    doc.setFontSize(14)
    doc.text(title, marginX, cursorY)
    cursorY += 6
  }

  const addKeyValueTable = (rows) => {
    autoTable(doc, {
      startY: cursorY,
      body: rows,
      theme: 'plain',
      styles: { fontSize: 11, font: FONT_NAME, cellPadding: 2, lineColor: [220, 220, 220], lineWidth: 0.1 },
      columnStyles: { 0: { fontStyle: 'bold' } }
    })
    cursorY = doc.lastAutoTable.finalY + sectionGap
  }

  const addTable = ({ head, body }) => {
    autoTable(doc, {
      startY: cursorY,
      head,
      body,
      styles: { fontSize: 11, font: FONT_NAME, cellPadding: 2 },
      headStyles: { fillColor: [240, 240, 240], textColor: 30, fontStyle: 'bold', font: FONT_NAME },
      columnStyles: { 0: { cellWidth: 'auto' } },
      theme: 'grid'
    })
    cursorY = doc.lastAutoTable.finalY + sectionGap
  }

  // Header
  doc.setFontSize(18)
  doc.text(t('basicInfo.nameWithDegree', { defaultValue: t('basicInfo.shortName') }), marginX, cursorY)
  cursorY += 8
  doc.setFontSize(12)
  doc.text(t('basicInfo.role'), marginX, cursorY)
  cursorY += 6
  doc.text(t('about.tagline'), marginX, cursorY)
  cursorY += sectionGap

  // Basic info
  addSectionTitle(t('cv.fields.basicInfo'))
  addKeyValueTable([
    [t('about.locationLabel'), t('basicInfo.location')],
    [t('about.emailLabel'), t('basicInfo.email')],
    [t('about.roleLabel'), t('basicInfo.role')]
  ])

  // Education
  const education = [
    {
      faculty: t('education.eduBrnoMasters.faculty'),
      school: t('education.eduBrnoMasters.school'),
      location: t('education.eduBrnoMasters.location'),
      duration: t('education.eduBrnoMasters.duration')
    },
    {
      faculty: t('education.eduPalermo.faculty'),
      school: t('education.eduPalermo.school'),
      location: t('education.eduPalermo.location'),
      duration: t('education.eduPalermo.duration')
    },
    {
      faculty: t('education.eduNicosia.faculty'),
      school: t('education.eduNicosia.school'),
      location: t('education.eduNicosia.location'),
      duration: t('education.eduNicosia.duration')
    },
    {
      faculty: t('education.eduBrnoBachelor.faculty'),
      school: t('education.eduBrnoBachelor.school'),
      location: t('education.eduBrnoBachelor.location'),
      duration: t('education.eduBrnoBachelor.duration')
    },
    {
      faculty: t('education.eduHlinska.faculty'),
      school: t('education.eduHlinska.school'),
      location: t('education.eduHlinska.location'),
      duration: t('education.eduHlinska.duration')
    }
  ]

  addSectionTitle(t('education.title'))
  addTable({
    head: [[t('cv.fields.school'), t('cv.fields.location'), t('cv.fields.duration')]],
    body: education.map((edu) => [
      `${edu.faculty} — ${edu.school}`,
      edu.location,
      edu.duration
    ])
  })

  // Experience
  const experiences = [
    {
      position: t('experience.job4.position'),
      description: t('experience.job4.description'),
      company: t('experience.job4.company'),
      duration: t('experience.job4.duration'),
      location: t('experience.job4.location')
    },
    {
      position: t('experience.job3.position'),
      description: t('experience.job3.description'),
      company: t('experience.job3.company'),
      duration: t('experience.job3.duration'),
      location: t('experience.job3.location')
    },
    {
      position: t('experience.job2.position'),
      description: t('experience.job2.description'),
      company: t('experience.job2.company'),
      duration: t('experience.job2.duration'),
      location: t('experience.job2.location')
    },
    {
      position: t('experience.job1.position'),
      description: t('experience.job1.description'),
      company: t('experience.job1.company'),
      duration: t('experience.job1.duration'),
      location: t('experience.job1.location')
    }
  ]

  addSectionTitle(t('experience.title'))
  addTable({
    head: [[t('cv.fields.roleCompany'), t('cv.fields.location'), t('cv.fields.duration')]],
    body: experiences.map((exp) => [
      `${exp.position} — ${exp.company}\n\n- ${exp.description}`,
      exp.location,
      exp.duration
    ])
  })

  // Projects
  const projects = [
    {
      name: t('projects.project1.name'),
      description: t('projects.project1.description'),
      technologies: ['.NET MAUI', 'SQL']
    },
    {
      name: t('projects.project2.name'),
      description: t('projects.project2.description'),
      technologies: ['HTML/CSS', 'JavaScript']
    },
    {
      name: t('projects.project3.name'),
      description: t('projects.project3.description'),
      technologies: ['React', 'MongoDB', 'JavaScript']
    },
    {
      name: t('projects.project4.name'),
      description: t('projects.project4.description'),
      technologies: ['Python', 'TensorFlow', 'Random Forest', 'Gradient Boosting Regressor']
    }
  ]

  addSectionTitle(t('projects.title'))
  addTable({
    head: [[t('cv.fields.project'), t('cv.fields.technologies')]],
    body: projects.map((project) => [
      `${project.name} — ${project.description}`,
      project.technologies.join(', ')
    ])
  })

  // Contact
  addSectionTitle(t('contact.title'))
  addKeyValueTable([
    [t("contact.webpage"), 'https://dzuris.github.io/cv-webpage-react/'],
    [t('contact.email'), 'adamdzurilla19@gmail.com'],
    [t('contact.linkedin'), 'linkedin.com/in/adam-dzurilla-0953a5238'],
    [t('contact.github'), 'github.com/dzuris']
  ])

  // Languages
  addSectionTitle(t('languages.title'))
  addTable({
    head: [[t('cv.fields.language'), t('cv.fields.level')]],
    body: languageData.map((lang) => [lang.label, lang.level])
  })

  doc.save('adam-dzurilla-cv.pdf')
}
