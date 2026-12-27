import {
  ArrowLeft,
  ArrowRight,
  Download,
  Eye,
  FileText,
} from 'lucide-react';
import type {
  BundledPdfDocument,
  TaskData,
  TaskId,
} from '../types/portfolio';
import { TaskInteractiveLab } from './TaskInteractiveLabs';
import {
  getSafeDownloadFileName,
  getSafeLocalAssetUrl,
} from '../utils/security';

interface TaskDetailPageProps {
  task: TaskData;
  prevTask: TaskData | null;
  nextTask: TaskData | null;
  onBack: () => void;
  onOpenTask: (taskId: TaskId) => void;
  onPreviewPdf: (doc: BundledPdfDocument) => void;
}

export function TaskDetailPage({
  task,
  prevTask,
  nextTask,
  onBack,
  onOpenTask,
  onPreviewPdf,
}: TaskDetailPageProps) {
  const pdf = task.pdfDocument;

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#505B61] hover:text-[#14191C] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Quay lại Trang Dự án</span>
        </button>

        <p className="text-xs text-[#505B61] tabular-nums">
          {task.assignmentCode}
          <span className="mx-2 text-[#B0B9BE]" aria-hidden="true">
            ·
          </span>
          Tối đa {task.maxPoints} điểm
        </p>
      </div>

      {/* Header Split */}
      <header className="grid grid-cols-1 items-stretch gap-8 rounded-2xl border border-[#DAE0E2] bg-white p-6 sm:p-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between space-y-5 lg:col-span-7">
          <div>
            <p className="font-mono text-xs text-[#1E40AF]">
              {task.code}
              <span className="mx-2 text-[#B0B9BE]" aria-hidden="true">
                ·
              </span>
              Tiêu chí Rubric số {task.rubricCriterionId}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#14191C]">
              {task.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#505B61]">
              {task.objective}
            </p>
          </div>

          <div className="border-t border-[#ECEFF0] pt-4">
            <p className="text-xs font-medium text-[#14191C]">
              Điểm nổi bật trong quá trình thực hiện
            </p>
            <ul className="mt-2 grid grid-cols-1 gap-1.5 text-xs text-[#505B61] sm:grid-cols-2">
              {task.keyMethods.map((method) => (
                <li key={method}>· {method}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-56 overflow-hidden rounded-xl bg-[#ECEFF0] lg:h-full lg:min-h-[240px]">
            <img
              src={task.heroImage}
              alt={task.heroAlt}
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover ${
                task.heroImagePosition ?? 'object-center'
              }`}
            />
          </div>
        </div>
      </header>

      {/* Bundled PDF Document Card (Zero auto-download, zero blank iframe!) */}
      <section
        aria-labelledby="task-pdf-heading"
        className="rounded-2xl border border-[#DAE0E2] bg-white p-6 sm:p-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#DAE0E2] bg-[#F6F8F7]">
              <FileText
                className={`h-5 w-5 ${pdf ? 'text-[#1E40AF]' : 'text-[#6C777E]'}`}
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0 space-y-1">
              <p className="text-xs text-[#505B61]">Sản phẩm báo cáo cuối cùng</p>
              <h2
                id="task-pdf-heading"
                className="font-display text-xl font-semibold text-[#14191C]"
              >
                {pdf ? pdf.title : 'Chưa đính kèm tệp PDF'}
              </h2>
              {pdf ? (
                <>
                  <p className="truncate font-mono text-xs text-[#1E40AF]">
                    {pdf.fileName}
                  </p>
                  <p className="text-xs text-[#505B61] tabular-nums">
                    {pdf.pageCount} trang
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    {pdf.sizeLabel}
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    {pdf.submittedDate}
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    {pdf.note}
                  </p>
                </>
              ) : (
                <p className="text-xs text-[#505B61]">
                  Bài tập này hiện trình bày nội dung trực tiếp bên dưới và chưa
                  có tệp PDF gốc kèm theo.
                </p>
              )}
            </div>
          </div>

          {pdf && (
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onPreviewPdf(pdf)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DAE0E2] bg-white px-4 py-2 text-xs font-medium text-[#14191C] hover:bg-[#ECEFF0] cursor-pointer whitespace-nowrap"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Xem trước PDF</span>
              </button>
              <a
                href={getSafeLocalAssetUrl(pdf.url) || undefined}
                download={getSafeDownloadFileName(pdf.fileName)}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E40AF] px-4 py-2 text-xs font-medium text-white hover:bg-[#173493] whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tải xuống PDF</span>
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Authentic Report Showcase Module */}
      <TaskInteractiveLab taskId={task.id} />

      {/* Summary Analysis */}
      <section className="rounded-2xl border border-[#DAE0E2] bg-white p-6 sm:p-8">
        <p className="text-xs text-[#505B61]">Tóm tắt quá trình thực hiện</p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-[#14191C]">
          Nhận xét &amp; bài học rút ra
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#374147]">
          {task.processNotes}
        </p>
      </section>

      {/* Sequential Navigation */}
      <nav
        aria-label="Điều hướng giữa các bài tập"
        className="flex flex-col gap-4 border-t border-[#DAE0E2] pt-8 sm:flex-row sm:items-center sm:justify-between"
      >
        {prevTask ? (
          <button
            type="button"
            onClick={() => onOpenTask(prevTask.id)}
            className="inline-flex items-center gap-2 text-left text-sm font-medium text-[#505B61] hover:text-[#14191C] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              0{prevTask.number}. {prevTask.title}
            </span>
          </button>
        ) : (
          <span />
        )}

        {nextTask ? (
          <button
            type="button"
            onClick={() => onOpenTask(nextTask.id)}
            className="inline-flex items-center gap-2 self-end sm:self-auto text-right text-sm font-medium text-[#1E40AF] hover:underline cursor-pointer"
          >
            <span>
              0{nextTask.number}. {nextTask.title}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 self-end sm:self-auto text-sm font-medium text-[#1E40AF] hover:underline cursor-pointer"
          >
            <span>Quay lại Trang Dự án</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        )}
      </nav>
    </div>
  );
}
