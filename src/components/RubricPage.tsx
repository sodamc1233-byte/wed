import { ArrowRight } from 'lucide-react';
import type {
  PageView,
  RubricCriterion,
  TaskData,
  TaskId,
} from '../types/portfolio';

interface RubricPageProps {
  criteria: RubricCriterion[];
  tasks: TaskData[];
  onNavigate: (view: PageView) => void;
  onOpenTask: (taskId: TaskId) => void;
}

export function RubricPage({
  criteria,
  tasks,
  onNavigate,
  onOpenTask,
}: RubricPageProps) {
  const totalMaxPoints = criteria.reduce((sum, c) => sum + c.maxPoints, 0);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 border-b border-[#DAE0E2] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs text-[#505B61]">Khung chấm điểm chính thức</p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#14191C]">
            Rubric đánh giá Digital Portfolio
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#505B61]">
            Bảng tham chiếu chính thức gồm 8 tiêu chí chấm điểm từ Mức 1 đến Mức
            4 cho thiết kế Portfolio, 6 bài tập thực hành và phần tổng kết.
          </p>
        </div>

        <div className="flex items-baseline gap-6 rounded-xl border border-[#DAE0E2] bg-white px-6 py-4 self-start lg:self-auto shrink-0">
          <div>
            <p className="text-xs text-[#505B61]">Tổng số tiêu chí</p>
            <p className="mt-1 flex items-baseline gap-1.5 text-[#14191C] whitespace-nowrap">
              <span className="font-mono text-2xl font-semibold tabular-nums">
                {criteria.length}
              </span>
              <span className="text-sm font-medium text-[#505B61]">tiêu chí</span>
            </p>
          </div>
          <div className="border-l border-[#ECEFF0] pl-6">
            <p className="text-xs text-[#505B61]">Thang điểm tối đa</p>
            <p className="mt-1 flex items-baseline gap-1.5 text-[#1E40AF] whitespace-nowrap">
              <span className="font-mono text-2xl font-semibold tabular-nums">
                {totalMaxPoints}
              </span>
              <span className="text-sm font-medium">điểm</span>
            </p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#DAE0E2] bg-white">
        <table className="w-full min-w-[960px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#DAE0E2] bg-[#F6F8F7] text-xs text-[#505B61]">
              <th className="px-4 py-3.5 font-medium w-10">STT</th>
              <th className="px-4 py-3.5 font-medium w-52">Tiêu chí</th>
              <th className="px-3 py-3.5 font-medium text-center w-20">Điểm</th>
              <th className="px-3 py-3.5 font-medium">Mức 1</th>
              <th className="px-3 py-3.5 font-medium">Mức 2</th>
              <th className="px-3 py-3.5 font-medium">Mức 3</th>
              <th className="px-3 py-3.5 font-medium">Mức 4</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECEFF0]">
            {criteria.map((c) => {
              const linkedTask = c.linkedTaskId
                ? tasks.find((t) => t.id === c.linkedTaskId)
                : undefined;
              return (
                <tr key={c.id} className="align-top">
                  <td className="px-4 py-4 font-mono text-xs text-[#6C777E] tabular-nums">
                    {c.id}
                  </td>
                  <td className="px-4 py-4">
                    <p className="font-medium text-[#14191C]">{c.name}</p>
                    <div className="mt-2 flex flex-col gap-1 text-xs text-[#505B61]">
                      {linkedTask && (
                        <span>
                          {linkedTask.pdfDocument
                            ? `Đã gắn PDF (${linkedTask.pdfDocument.sizeLabel})`
                            : 'Chưa đính kèm PDF'}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          c.linkedTaskId
                            ? onOpenTask(c.linkedTaskId)
                            : onNavigate(c.linkedView)
                        }
                        className="inline-flex items-center gap-1 self-start font-medium text-[#1E40AF] hover:underline cursor-pointer"
                      >
                        <span>Mở mục này</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                  <td className="px-3 py-4 text-center font-mono text-sm font-medium text-[#14191C] tabular-nums">
                    {c.maxPoints}
                  </td>
                  {([1, 2, 3, 4] as const).map((lvl) => (
                    <td
                      key={lvl}
                      className="px-3 py-4 text-xs leading-relaxed text-[#505B61]"
                    >
                      <span className="mb-1 block text-[11px] font-semibold text-[#14191C] tabular-nums">
                        Mức {lvl}
                      </span>
                      <span>{c.levels[lvl]}</span>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
