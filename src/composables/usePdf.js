export function usePdf() {
  function downloadPdf() {
    window.print()
  }

  return { downloadPdf }
}
