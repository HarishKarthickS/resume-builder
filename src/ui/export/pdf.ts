import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'
import { fileStem, type Resume } from '../../domain/resume.ts'

export async function exportResumePdf(
  page: HTMLElement,
  resume: Resume,
): Promise<void> {
  const frame = page.parentElement
  const previousTransform = frame?.style.transform ?? ''
  const previousHeight = frame?.style.height ?? ''
  if (frame) {
    frame.style.transform = 'none'
    frame.style.height = 'auto'
  }

  try {
    await document.fonts.ready
    const canvas = await html2canvas(page, {
      scale: 2,
      backgroundColor: '#ffffff',
      useCORS: true,
    })
    const image = canvas.toDataURL('image/png')
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    })
    const width = pdf.internal.pageSize.getWidth()
    const height = pdf.internal.pageSize.getHeight()
    pdf.addImage(image, 'PNG', 0, 0, width, height)
    pdf.save(`${fileStem(resume.identity.name)}.pdf`)
  } finally {
    if (frame) {
      frame.style.transform = previousTransform
      frame.style.height = previousHeight
    }
  }
}
