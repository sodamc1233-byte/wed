import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateTotalMaxPoints,
  countTasksWithPdf,
  filterAcademicSources,
  filterTasksByPdfStatus,
} from './portfolioLogic';
import type {
  AcademicSourceRow,
  RubricCriterion,
  TaskData,
} from '../types/portfolio';

test('calculateTotalMaxPoints sums official rubric points accurately', () => {
  const criteria: RubricCriterion[] = [
    { id: 1, name: 'Thiết kế', maxPoints: 3, linkedView: 'home', levels: { 1: '', 2: '', 3: '', 4: '' } },
    { id: 2, name: 'Bài 1', maxPoints: 1, linkedView: 'task-detail', linkedTaskId: 'task-1', levels: { 1: '', 2: '', 3: '', 4: '' } },
    { id: 8, name: 'Tổng kết', maxPoints: 1, linkedView: 'reflection', levels: { 1: '', 2: '', 3: '', 4: '' } },
  ];
  assert.equal(calculateTotalMaxPoints(criteria), 5);
  assert.equal(calculateTotalMaxPoints([]), 0);
});

test('countTasksWithPdf and filterTasksByPdfStatus reflect attached PDFs accurately', () => {
  const stub = [
    { id: 'task-1', pdfDocument: { id: 'p1' } } as TaskData,
    { id: 'task-2', pdfDocument: { id: 'p2' } } as TaskData,
    { id: 'task-6' } as TaskData,
  ];
  assert.equal(countTasksWithPdf(stub), 2);
  assert.equal(filterTasksByPdfStatus(stub, 'all').length, 3);
  assert.equal(filterTasksByPdfStatus(stub, 'with-pdf').length, 2);
  assert.deepEqual(
    filterTasksByPdfStatus(stub, 'missing-pdf').map((t) => t.id),
    ['task-6']
  );
});

test('filterAcademicSources filters by reliability tier and sorts descending', () => {
  const rows: AcademicSourceRow[] = [
    { id: 1, source: 'A', type: '', tg: 4, xb: 4, pp: 4, kt: 4, cn: 4, total: 20, assessment: '' },
    { id: 2, source: 'B', type: '', tg: 5, xb: 5, pp: 5, kt: 5, cn: 4, total: 24, assessment: '' },
    { id: 3, source: 'C', type: '', tg: 5, xb: 4, pp: 4, kt: 5, cn: 5, total: 23, assessment: '' },
  ];

  const veryHigh = filterAcademicSources(rows, 'very-high', 'total');
  assert.deepEqual(veryHigh.map((r) => r.source), ['B', 'C']);

  const high = filterAcademicSources(rows, 'high', 'total');
  assert.deepEqual(high.map((r) => r.source), ['A']);

  const byCurrency = filterAcademicSources(rows, 'all', 'cn');
  assert.equal(byCurrency[0].source, 'C');
});
