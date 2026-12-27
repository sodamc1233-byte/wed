import type { CareerDirectionItem, StudentProfile } from '../types/portfolio';
import { getSafeMailtoHref } from '../utils/security';

interface AboutPageProps {
  profile: StudentProfile;
  bio: string;
  learningGoals: string[];
  careerDirections: CareerDirectionItem[];
}

export function AboutPage({
  profile,
  bio,
  learningGoals,
  careerDirections,
}: AboutPageProps) {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="overflow-hidden rounded-2xl border border-[#DAE0E2] bg-white">
            <div className="aspect-[3/4] overflow-hidden border-b border-[#ECEFF0] bg-white">
              <img
                src={profile.portraitUrl}
                alt={`Chân dung sinh viên ${profile.fullName}`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="space-y-3 p-6">
              <div>
                <h1 className="font-display text-2xl font-semibold text-[#14191C]">
                  {profile.fullName}
                </h1>
                <p className="mt-1 text-sm text-[#505B61]">
                  {profile.cohort}
                  <span className="mx-2 text-[#B0B9BE]" aria-hidden="true">
                    ·
                  </span>
                  {profile.major}
                </p>
              </div>

              <dl className="space-y-2 border-t border-[#ECEFF0] pt-4 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#505B61]">Mã sinh viên</dt>
                  <dd className="font-mono font-medium text-[#14191C] tabular-nums">
                    {profile.studentId}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#505B61]">Khóa</dt>
                  <dd className="font-medium text-[#14191C]">{profile.cohort}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#505B61]">Chuyên ngành</dt>
                  <dd className="font-medium text-[#14191C]">{profile.major}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#505B61]">Mục tiêu GPA</dt>
                  <dd className="font-mono text-xs font-medium text-[#1E40AF] tabular-nums">
                    3.2 – 4.0
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#505B61]">Email</dt>
                  <dd className="font-mono text-xs text-[#1E40AF]">
                    <a
                      href={getSafeMailtoHref(profile.email)}
                      className="hover:underline break-all"
                    >
                      {profile.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <div className="space-y-10 lg:col-span-8">
          <section className="rounded-2xl border border-[#DAE0E2] bg-white p-8">
            <p className="text-xs text-[#505B61]">Giới thiệu bản thân</p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#14191C]">
              Hồ sơ học tập &amp; thông tin học phần
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#374147]">
              {bio}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#ECEFF0] pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xs text-[#505B61]">Học phần</p>
                <p className="mt-1 text-sm font-medium text-[#14191C]">
                  {profile.courseName}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#505B61]">Thời gian</p>
                <p className="mt-1 text-sm font-medium text-[#14191C]">
                  {profile.semester}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#505B61]">Mục tiêu GPA</p>
                <p className="mt-1 font-mono text-sm font-medium text-[#1E40AF] tabular-nums whitespace-nowrap">
                  3.2 – 4.0
                </p>
                <p className="mt-0.5 text-xs text-[#6C777E]">Tốt – Xuất sắc</p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-[#DAE0E2] bg-white p-8">
            <div className="flex flex-col gap-2 border-b border-[#ECEFF0] pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs text-[#505B61]">Định hướng</p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#14191C]">
                  Định hướng nghề nghiệp tương lai
                </h2>
              </div>
              <p className="font-mono text-sm font-medium text-[#1E40AF] tabular-nums">
                GPA mục tiêu: 3.2 – 4.0
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {careerDirections.map((item, idx) => (
                <div
                  key={item.number}
                  className="flex flex-col justify-between rounded-xl border border-[#DAE0E2] bg-[#F6F8F7] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs text-[#505B61]">{item.phase}</span>
                      <span className="font-mono text-xs text-[#6C777E] tabular-nums">
                        {item.number}
                      </span>
                    </div>
                    <h3
                      className={`mt-2 font-display text-lg font-semibold ${
                        idx === 0 ? 'text-[#1E40AF]' : 'text-[#14191C]'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#505B61]">
                      {item.description}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-[#DAE0E2] pt-3 font-mono text-xs text-[#14191C] tabular-nums">
                    {item.highlight}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[#DAE0E2] bg-white p-8">
            <p className="text-xs text-[#505B61]">Mục tiêu học kỳ</p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#14191C]">
              Năng lực số hướng tới trong ngành Địa Chất
            </h2>

            <ol className="mt-6 divide-y divide-[#ECEFF0]">
              {learningGoals.map((goal, idx) => (
                <li key={goal} className="flex items-start gap-4 py-4">
                  <span className="font-mono text-xs text-[#6C777E] tabular-nums pt-0.5">
                    0{idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-[#14191C]">
                    {goal}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
