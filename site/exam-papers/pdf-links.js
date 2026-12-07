(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.EPExamPdf = api;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';

  function asset(paper) {
    const pdf = paper?.mathsOnlyPdf;
    const match = /^\.\/pdfs\/tn-g(10|12)-(20\d{2})-(mar|may|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)-supp)-maths\.pdf$/.exec(pdf?.path || '');
    if (!match || Number(match[1]) !== paper.grade || Number(match[2]) !== paper.year ||
        match[3] !== paper.session?.code?.toLowerCase() ||
        paper.id !== `tn-dge-g${match[1]}-${match[2]}-${match[3]}-maths` ||
        !Number.isInteger(pdf.pageCount) || pdf.pageCount < 1 ||
        pdf.pageCount !== paper.pageRange.count ||
        pdf.pageCount !== paper.pageRange.end - paper.pageRange.start + 1 ||
        pdf.unmodifiedOriginalPages !== true) {
      throw new Error('Mathematics PDF unavailable: ' + (paper?.id || 'unknown paper'));
    }
    return pdf;
  }

  function pageNumber(paper, originalPage) {
    const pdf = asset(paper);
    if (originalPage == null) return 1;
    const page = Number(originalPage) - paper.pageRange.start + 1;
    if (!Number.isInteger(page) || page < 1 || page > pdf.pageCount) {
      throw new RangeError('Question is outside the Mathematics PDF: ' + paper.id);
    }
    return page;
  }

  function href(paper, originalPage) {
    const pdf = asset(paper);
    return pdf.path + (originalPage == null ? '' : '#page=' + pageNumber(paper, originalPage));
  }

  return Object.freeze({
    href,
    pageNumber,
    pages: paper => asset(paper).pageCount,
    filename: paper => asset(paper).path.split('/').pop(),
  });
});
