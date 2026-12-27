import { useState } from 'react';
import { ArrowRight, Download, Eye, FileText } from 'lucide-react';
import type { BundledPdfDocument, TaskData, TaskId } from '../types/portfolio';
import { countTasksWithPdf, filterTasksByPdfStatus } from '../utils/portfolioLogic';
import {
  getSafeDownloadFileName,
  getSafeLocalAssetUrl,
} from '../utils/security';

interface TasksHubPageProps {
  tasks: TaskData[];
  onOpenTask: (taskId: TaskId) => void;
  onPreviewPdf: (doc: BundledPdfDocument) => void;
}

type FilterMode = 'all' | 'with-pdf' | 'missing-pdf';

export function TasksHubPage({
  tasks,
  onOpenTask,
  onPreviewPdf,
}: TasksHubPageProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const visibleTasks = filterTasksByPdfStatus(tasks, filter);
  const countWithPdf = countTasksWithPdf(tasks);
  const countMissingPdf = tasks.length - countWithPdf;

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 border-b border-[#DAE0E2] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs text-[#505B61]">Trang Dự án</p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#14191C]">
            Danh sách các bài tập đã hoàn thành
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#505B61]">
            Mỗi bài tập trình bày rõ mục tiêu, tóm tắt quá trình thực hiện và
            đính kèm sản phẩm cuối cùng dưới dạng tệp PDF gốc có thể xem trực
            tiếp hoặc tải xuống.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Lọc theo trạng thái tệp PDF"
          className="inline-flex items-center gap-1 rounded-lg bg-[#ECEFF0] p-1 self-start lg:self-auto"
        >
          {(
            [
              { id: 'all', label: `Tất cả (${tasks.length})` },
              { id: 'with-pdf', label: `Có PDF (${countWithPdf})` },
              { id: 'missing-pdf', label: `Chưa có (${countMissingPdf})` },
            ] as Array<{ id: FilterMode; label: string }>
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === tab.id
                  ? 'bg-white text-[#14191C] shadow-sm'
                  : 'text-[#505B61] hover:text-[#14191C]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-[#DAE0E2] rounded-2xl border border-[#DAE0E2] bg-white">
        {visibleTasks.map((task) => {
          const pdf = task.pdfDocument;
          return (
            <article
              key={task.id}
              className="grid grid-cols-1 gap-6 p-6 transition-colors hover:bg-[#FAFBFA] md:grid-cols-12 md:items-center"
            >
              <div className="space-y-2 md:col-span-8">
                <p className="text-xs text-[#505B61] tabular-nums">
                  {task.assignmentCode}
                  <span className="mx-2 text-[#B0B9BE]" aria-hidden="true">
                    ·
                  </span>
                  {task.maxPoints} điểm tối đa
                  <span className="mx-2 text-[#B0B9BE]" aria-hidden="true">
                    ·
                  </span>
                  {pdf
                    ? `${pdf.pageCount} trang · ${pdf.sizeLabel} · ${pdf.submittedDate}`
                    : 'Chưa đính kèm PDF'}
                </p>

                <h2 className="font-display text-2xl font-semibold text-[#14191C]">
                  {task.title}
                </h2>

                <p className="text-sm leading-relaxed text-[#505B61]">
                  {task.subtitle}
                </p>

                {pdf && (
                  <p className="inline-flex items-center gap-1.5 pt-1 font-mono text-xs text-[#1E40AF] break-all">
                    <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{pdf.fileName}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-2.5 md:col-span-4 md:justify-end">
                <button
                  type="button"
                  onClick={() => onOpenTask(task.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E40AF] px-4 py-2 text-sm font-medium text-white hover:bg-[#173493] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Xem chi tiết</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                {pdf && (
                  <>
                    <button
                      type="button"
                      onClick={() => onPreviewPdf(pdf)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#DAE0E2] bg-white px-3.5 py-2 text-xs font-medium text-[#14191C] hover:bg-[#ECEFF0] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Xem PDF</span>
                    </button>

                    <a
                      href={getSafeLocalAssetUrl(pdf.url) || undefined}
                      download={getSafeDownloadFileName(pdf.fileName)}
                      rel="noopener noreferrer"
                      aria-label={`Tải PDF ${task.title}`}
                      className="inline-flex items-center justify-center rounded-lg border border-[#DAE0E2] bg-white px-3 py-2 text-xs font-medium text-[#14191C] hover:bg-[#ECEFF0]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
