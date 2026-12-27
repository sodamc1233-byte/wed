import { ArrowRight, Download, Eye } from 'lucide-react';
import { INFOGRAPHIC_THEME_STATS } from '../data/portfolioSeed';
import type {
  BundledPdfDocument,
  CareerDirectionItem,
  PageView,
  StudentProfile,
  TaskData,
  TaskId,
} from '../types/portfolio';
import { countTasksWithPdf } from '../utils/portfolioLogic';
import {
  getSafeDownloadFileName,
  getSafeLocalAssetUrl,
} from '../utils/security';

interface HomePageProps {
  profile: StudentProfile;
  tasks: TaskData[];
  careerDirections: CareerDirectionItem[];
  onNavigate: (view: PageView) => void;
  onOpenTask: (taskId: TaskId) => void;
  onPreviewPdf: (doc: BundledPdfDocument) => void;
}

export function HomePage({
  profile,
  tasks,
  careerDirections,
  onNavigate,
  onOpenTask,
  onPreviewPdf,
}: HomePageProps) {
  const pdfCount = countTasksWithPdf(tasks);

  return (
    <div className="space-y-16 lg:space-y-24 pb-20">
      {/* Split-Screen Editorial Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm text-[#505B61]">{profile.courseName}</p>
              <p className="mt-0.5 text-xs text-[#6C777E]">{profile.semester}</p>

              <h1 className="mt-5 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-[#14191C]">
                Hồ sơ năng lực số &amp; ứng dụng trí tuệ nhân tạo
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#505B61]">
                Dự án cá nhân của{' '}
                <span className="font-semibold text-[#14191C]">
                  {profile.fullName}
                </span>{' '}
                (MSSV{' '}
                <span className="font-mono text-[15px] text-[#14191C] tabular-nums">
                  {profile.studentId}
                </span>
                , {profile.cohort}, ngành {profile.major}). Tổng hợp 6 bài tập
                theo đúng danh mục dự án kèm 5 báo cáo PDF đã hoàn thiện, khung
                Rubric và định hướng học tập, nghề nghiệp tương lai.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 pt-6 border-t border-[#DAE0E2]">
              <button
                type="button"
                onClick={() => onNavigate('tasks')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#173493] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Mở Trang Dự án</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('rubric')}
                className="inline-flex items-center gap-2 rounded-lg border border-[#DAE0E2] bg-white px-5 py-2.5 text-sm font-medium text-[#14191C] transition-colors hover:border-[#1E40AF]/40 hover:bg-[#ECEFF0] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Xem khung Rubric</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-96 lg:h-full lg:min-h-[380px] overflow-hidden rounded-2xl bg-[#DCE2E5]">
              <img
                src={profile.heroImageUrl}
                alt="Địa tầng núi đá vôi phía Bắc Việt Nam tượng trưng cho ngành Địa Chất Học"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10161B]/80 via-[#10161B]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-xs font-medium text-white/80">
                  {profile.school}
                </p>
                <p className="mt-1 font-display text-xl font-medium">
                  {profile.fullName}
                  <span className="mx-2 text-white/50" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-sans text-base font-normal text-white/90">
                    {profile.cohort} {profile.major}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3-column Summary Strip */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#DAE0E2] bg-[#DAE0E2] sm:grid-cols-3">
          <div className="bg-white p-5">
            <p className="text-xs text-[#505B61]">Danh mục bài tập</p>
            <p className="mt-2 flex items-baseline gap-1.5 text-[#14191C]">
              <span className="font-mono text-2xl font-medium tabular-nums">
                {tasks.length}
              </span>
              <span className="text-sm font-medium text-[#505B61]">bài</span>
            </p>
            <p className="mt-1 text-xs text-[#6C777E]">Theo đúng Trang Dự án</p>
          </div>
          <div className="bg-white p-5">
            <p className="text-xs text-[#505B61]">Tệp PDF đính kèm</p>
            <p className="mt-2 font-mono text-2xl font-medium text-[#14191C] tabular-nums">
              {pdfCount} / {tasks.length}
            </p>
            <p className="mt-1 text-xs text-[#6C777E]">Bài 1–5 có sẵn PDF gốc</p>
          </div>
          <div className="bg-white p-5">
            <p className="text-xs text-[#505B61]">Mục tiêu GPA</p>
            <p className="mt-2 font-mono text-2xl font-medium text-[#1E40AF] tabular-nums">
              3.2 – 4.0
            </p>
            <p className="mt-1 text-xs text-[#6C777E]">
              Tốt – Xuất sắc · {profile.cohort} {profile.major}
            </p>
          </div>
        </div>
      </section>

      {/* Balanced 3x2 Showcase matching the 6 assignments from screenshot */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#DAE0E2] pb-5">
          <div>
            <p className="text-xs text-[#505B61]">Trang Dự án</p>
            <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#14191C]">
              Tập hợp 6 bài tập đã trình bày
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('tasks')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E40AF] hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            <span>Xem danh sách &amp; lọc PDF</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tasks.map((task) => {
            const pdf = task.pdfDocument;
            return (
              <article
                key={task.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DAE0E2] bg-white transition-colors hover:border-[#1E40AF]/45"
              >
                {task.id === 'task-4' ? (
                  <div
                    aria-hidden="true"
                    className="flex h-48 flex-col justify-between border-b border-[#ECEFF0] bg-[#F1F4F6] p-5"
                  >
                    <div className="flex items-center justify-between text-[11px] font-medium text-[#505B61]">
                      <span>Nhóm 13 QHT10</span>
                      <span className="font-mono tabular-nums">4 công cụ</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {['Trello', 'Google Docs', 'Google Drive', 'Chat / Teams'].map(
                        (tool) => (
                          <div
                            key={tool}
                            className="rounded-lg border border-[#DAE0E2] bg-white px-3 py-2 text-[11px] font-medium text-[#14191C]"
                          >
                            {tool}
                          </div>
                        )
                      )}
                    </div>
                    <p className="text-[11px] text-[#6C777E]">
                      Đề tài: Đá biến chất · Kế hoạch 7 ngày
                    </p>
                  </div>
                ) : task.id === 'task-5' ? (
                  <div
                    aria-hidden="true"
                    className="flex h-48 flex-col justify-between border-b border-[#ECEFF0] bg-[#FAF8F5] p-5"
                  >
                    <div className="flex items-center justify-between text-[11px] font-medium text-[#18181B]">
                      <span>Điện ảnh &amp; Đời sống Xã hội</span>
                      <span className="font-mono text-[#E11D48] tabular-nums">
                        2025
                      </span>
                    </div>
                    <div className="space-y-2">
                      {INFOGRAPHIC_THEME_STATS.slice(0, 4).map((stat, idx) => (
                        <div key={stat.label} className="flex items-center gap-2">
                          <div className="h-2.5 flex-1 rounded-sm bg-[#E7E2DA] overflow-hidden">
                            <div
                              className={`h-full rounded-sm ${
                                idx === 0
                                  ? 'bg-[#E11D48]'
                                  : idx === 1
                                  ? 'bg-[#18181B]'
                                  : 'bg-[#0F766E]'
                              }`}
                              style={{ width: `${stat.percent}%` }}
                            />
                          </div>
                          <span className="w-8 text-right font-mono text-[10px] text-[#505B61] tabular-nums">
                            {stat.percent}%
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="text-[11px] text-[#505B61]">
                      74% giới trẻ · 4.700 tỷ · 62% thay đổi nhận thức
                    </p>
                  </div>
                ) : task.id === 'task-6' ? (
                  <div
                    aria-hidden="true"
                    className="flex h-48 flex-col justify-between border-b border-[#ECEFF0] bg-[#172026] p-5 text-white"
                  >
                    <p className="text-[11px] text-white/65">
                      Cam kết liêm chính học thuật
                    </p>
                    <div className="grid grid-cols-7 gap-1.5 items-end py-2">
                      {['01', '02', '03', '04', '05', '06', '07'].map((num, idx) => (
                        <div key={num} className="flex flex-col items-center gap-1.5">
                          <div
                            className={`w-full rounded-sm ${
                              idx === 0 || idx === 2 || idx === 6
                                ? 'bg-[#60A5FA]'
                                : 'bg-white/25'
                            }`}
                            style={{ height: `${28 + ((idx * 13) % 34)}px` }}
                          />
                          <span className="font-mono text-[10px] text-white/70 tabular-nums">
                            {num}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="text-[11px] text-white/80">
                      7 nguyên tắc đạo đức &amp; an toàn số
                    </p>
                  </div>
                ) : (
                  <div className="relative h-48 overflow-hidden border-b border-[#ECEFF0] bg-[#ECEFF0]">
                    <img
                      src={task.heroImage}
                      alt={task.heroAlt}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                        task.heroImagePosition ?? 'object-center'
                      }`}
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs text-[#505B61] tabular-nums">
                      {task.assignmentCode}
                      <span className="mx-2 text-[#B0B9BE]" aria-hidden="true">
                        ·
                      </span>
                      {pdf ? `PDF (${pdf.sizeLabel})` : 'Chưa đính kèm PDF'}
                    </p>

                    <h3 className="mt-2 font-display text-xl font-semibold text-[#14191C]">
                      {task.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#505B61]">
                      {task.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#ECEFF0] pt-4">
                    <button
                      type="button"
                      onClick={() => onOpenTask(task.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E40AF] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Xem chi tiết</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {pdf ? (
                      <div className="flex items-center gap-3 shrink-0">
                        <button
                          type="button"
                          onClick={() => onPreviewPdf(pdf)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#505B61] hover:text-[#14191C] whitespace-nowrap cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Xem PDF</span>
                        </button>
                        <a
                          href={getSafeLocalAssetUrl(pdf.url) || undefined}
                          download={getSafeDownloadFileName(pdf.fileName)}
                          rel="noopener noreferrer"
                          aria-label={`Tải PDF ${task.title}`}
                          className="text-[#505B61] hover:text-[#14191C]"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    ) : (
                      <span className="text-xs text-[#6C777E]">Chưa có tệp</span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Academic & Future Career Direction Section */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 border-b border-[#DAE0E2] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs text-[#505B61]">Định hướng tương lai</p>
            <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#14191C]">
              Lộ trình học tập &amp; nghề nghiệp
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-[#1E40AF] hover:underline whitespace-nowrap shrink-0 cursor-pointer sm:self-auto"
          >
            <span>Xem hồ sơ &amp; định hướng</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#DAE0E2] bg-[#DAE0E2] md:grid-cols-2">
          {careerDirections.map((item, idx) => (
            <div key={item.number} className="flex flex-col justify-between bg-white p-7">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs text-[#505B61]">{item.phase}</p>
                  <span className="font-mono text-xs text-[#6C777E] tabular-nums">
                    {item.number}
                  </span>
                </div>
                <h3
                  className={`mt-2 font-display text-xl font-semibold ${
                    idx === 0 ? 'text-[#1E40AF]' : 'text-[#14191C]'
                  }`}
                >
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#505B61]">
                  {item.description}
                </p>
              </div>
              <p className="mt-5 border-t border-[#ECEFF0] pt-3.5 font-mono text-xs text-[#14191C] tabular-nums">
                {item.highlight}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Quiet Editorial Closing Band linking to Rubric & Reflection */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-t border-[#DAE0E2] pt-12 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-[#DAE0E2] bg-white p-8">
            <div>
              <p className="text-xs text-[#505B61]">Khung tham chiếu</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#14191C]">
                Khung Rubric 8 tiêu chí
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#505B61]">
                Đối chiếu chi tiết yêu cầu từ Mức 1 đến Mức 4 cho thiết kế cấu
                trúc, 6 bài tập trong dự án và phần tổng kết (thang điểm 10).
              </p>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onNavigate('rubric')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E40AF] hover:underline cursor-pointer"
              >
                <span>Xem bảng Rubric</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#DAE0E2] bg-white p-8">
            <div>
              <p className="text-xs text-[#505B61]">Nhìn lại hành trình</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#14191C]">
                Tổng kết &amp; đánh giá bản thân
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#505B61]">
                Phân tích những kiến thức đạt được, thách thức thực tế và định
                hướng ứng dụng kỹ năng số vào chuyên ngành Địa Chất Học.
              </p>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onNavigate('reflection')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E40AF] hover:underline cursor-pointer"
              >
                <span>Đọc trang tổng kết</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
