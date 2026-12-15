import { assetPath } from '../utils/assetPath'

// To update the résumé, replace public/resume/jothi-prakash-cv.pdf with the
// new PDF (keep the same file name), then update `pageCount` if it changed.

export const resume = {
  url: assetPath('resume/jothi-prakash-cv.pdf'),
  // File name the visitor's browser saves the download as.
  downloadName: 'Jothi-Prakash-CV.pdf',
  pageCount: 2,
}
