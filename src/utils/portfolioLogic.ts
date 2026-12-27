import type {
  AcademicSourceRow,
  RubricCriterion,
  TaskData,
} from '../types/portfolio';

export function calculateTotalMaxPoints(criteria: RubricCriterion[]): number {
  return criteria.reduce((sum, c) => sum + c.maxPoints, 0);
}

export function countTasksWithPdf(tasks: TaskData[]): number {
  return tasks.filter((task) => Boolean(task.pdfDocument)).length;
}

export function filterTasksByPdfStatus(
  tasks: TaskData[],
  filter: 'all' | 'with-pdf' | 'missing-pdf'
): TaskData[] {
  if (filter === 'all') return tasks;
  return tasks.filter((task) =>
    filter === 'with-pdf'
      ? Boolean(task.pdfDocument)
      : !task.pdfDocument
  );
}

export function filterAcademicSources(
  rows: AcademicSourceRow[],
  tier: 'all' | 'very-high' | 'high',
  sortBy: 'total' | 'cn' | 'pp' = 'total'
): AcademicSourceRow[] {
  const filtered = rows.filter((row) => {
    if (tier === 'very-high') return row.total >= 22;
    if (tier === 'high') return row.total >= 18 && row.total <= 21;
    return true;
  });

  return [...filtered].sort((a, b) => {
    if (b[sortBy] !== a[sortBy]) return b[sortBy] - a[sortBy];
    return b.total - a.total;
  });
}
