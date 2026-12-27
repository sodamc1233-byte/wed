import type { ReflectionSections, StudentProfile } from '../types/portfolio';

interface ReflectionPageProps {
  profile: StudentProfile;
  sections: ReflectionSections;
}

const SECTION_META: Array<{
  key: keyof ReflectionSections;
  index: string;
  title: string;
  subtitle: string;
}> = [
  {
    key: 'learned',
    index: '01',
    title: 'Kiến thức và kỹ năng đã học được',
    subtitle: 'Từ quản lý dữ liệu số đến tìm kiếm học thuật và kỹ thuật Prompt',
  },
  {
    key: 'challenges',
    index: '02',
    title: 'Thách thức gặp phải & bài học kinh nghiệm',
    subtitle: 'Kiểm chứng nguồn số liệu và truyền tải thông tin cô đọng, chính xác',
  },
  {
    key: 'growth',
    index: '03',
    title: 'Sự trưởng thành của bản thân qua học kỳ',
    subtitle: 'Thay đổi trong tư duy làm việc có hệ thống và liêm chính học thuật',
  },
  {
    key: 'futureApplication',
    index: '04',
    title: 'Kế hoạch áp dụng trong ngành Địa Chất Học',
    subtitle: 'Kết nối năng lực số với thực địa, GIS, thạch học và nghiên cứu khoa học',
  },
];

export function ReflectionPage({ profile, sections }: ReflectionPageProps) {
  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <header className="border-b border-[#DAE0E2] pb-8">
        <p className="text-xs text-[#505B61]">
          Tiêu chí Rubric số 8 · 1 điểm tối đa
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#14191C]">
          Tổng kết &amp; đánh giá bản thân
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#505B61]">
          Nhìn lại toàn bộ quá trình thực hiện các bài tập trong học phần{' '}
          {profile.courseName} ({profile.semester}) của {profile.fullName} —{' '}
          {profile.cohort} {profile.major}.
        </p>
      </header>

      <div className="divide-y divide-[#DAE0E2] rounded-2xl border border-[#DAE0E2] bg-white">
        {SECTION_META.map((item) => (
          <section key={item.key} className="p-6 sm:p-8">
            <p className="font-mono text-xs text-[#1E40AF] tabular-nums">
              Phần {item.index}
              <span className="mx-2 text-[#B0B9BE]" aria-hidden="true">
                ·
              </span>
              <span className="font-sans text-[#505B61]">{item.subtitle}</span>
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#14191C]">
              {item.title}
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#374147]">
              {sections[item.key]}
            </p>
          </section>
        ))}
      </div>

      <section className="rounded-2xl border border-[#DAE0E2] bg-white p-8">
        <p className="text-xs text-[#505B61]">Cam kết học thuật</p>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#374147]">
          Toàn bộ báo cáo PDF đính kèm (Bài 1–5) phản ánh trung thực quá trình
          học tập của {profile.fullName} (MSSV{' '}
          <span className="font-mono tabular-nums">{profile.studentId}</span>,{' '}
          {profile.cohort} {profile.major}). Các nguồn tài liệu học thuật và số
          liệu thống kê đều được kiểm chứng và trích dẫn đầy đủ theo đúng quy
          định liêm chính học thuật.
        </p>
      </section>
    </div>
  );
}
