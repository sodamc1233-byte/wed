import { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  FileText,
  Folder,
  FolderOpen,
} from 'lucide-react';
import {
  ACADEMIC_SOURCES_14,
  COLLAB_7_DAY_PLAN,
  COLLAB_TOOLS_MATRIX,
  ETHICS_CHALLENGES,
  ETHICS_PRINCIPLES,
  EXPLORER_STEPS,
  INFOGRAPHIC_FEEDBACK_LOG,
  INFOGRAPHIC_KPIS,
  INFOGRAPHIC_PALETTE,
  INFOGRAPHIC_THEME_STATS,
  PROMPT_COMPARISON_TABLE,
  PROMPT_SCENARIOS,
  REAL_FOLDER_TREE,
} from '../data/portfolioSeed';
import type { FolderNode, TaskId } from '../types/portfolio';
import { filterAcademicSources } from '../utils/portfolioLogic';

export function TaskInteractiveLab({ taskId }: { taskId: TaskId }) {
  switch (taskId) {
    case 'task-1':
      return <Task1ExplorerLab />;
    case 'task-2':
      return <Task2SourcesLab />;
    case 'task-3':
      return <Task3PromptLab />;
    case 'task-4':
      return <Task4CollabLab />;
    case 'task-5':
      return <Task5InfographicLab />;
    case 'task-6':
      return <Task6EthicsLab />;
  }
}

/* ---------------- TASK 1: Real D:\Thuchanh_ThaiPhamAnhKhoa + 12 Steps ---------------- */

function Task1ExplorerLab() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    'drive-d': true,
    'root-prac': true,
    'subfolder-tailieu': true,
  });
  const [selectedNode, setSelectedNode] = useState<FolderNode>(
    REAL_FOLDER_TREE[0].children![0]
  );

  const toggle = (id: string) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  const renderNode = (node: FolderNode, depth: number) => {
    const isFolder = node.type === 'folder';
    const isOpen = Boolean(expanded[node.id]);
    const isSelected = selectedNode.id === node.id;

    return (
      <div key={node.id}>
        <button
          type="button"
          onClick={() => {
            setSelectedNode(node);
            if (isFolder && node.children?.length) toggle(node.id);
          }}
          style={{ paddingLeft: `${depth * 20 + 12}px` }}
          className={`flex w-full items-center gap-2 rounded-lg py-2 pr-3 text-left text-xs font-mono transition-colors cursor-pointer ${
            isSelected
              ? 'bg-[#EBF0FC] text-[#1E40AF] font-medium'
              : 'text-[#14191C] hover:bg-[#ECEFF0]'
          }`}
        >
          {isFolder && node.children?.length ? (
            isOpen ? (
              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#6C777E]" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#6C777E]" />
            )
          ) : (
            <span className="w-3.5 shrink-0" />
          )}

          {isFolder ? (
            isOpen ? (
              <FolderOpen className="h-4 w-4 shrink-0 text-[#1E40AF]" />
            ) : (
              <Folder className="h-4 w-4 shrink-0 text-[#505B61]" />
            )
          ) : (
            <FileText className="h-4 w-4 shrink-0 text-[#6C777E]" />
          )}

          <span className="truncate">{node.name}</span>
        </button>

        {isFolder && isOpen && node.children && (
          <div>{node.children.map((child) => renderNode(child, depth + 1))}</div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-[#DAE0E2] bg-white p-6 sm:p-8">
        <div className="border-b border-[#ECEFF0] pb-4">
          <p className="text-xs text-[#505B61]">Cấu trúc đã thực hành trong PDF</p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-[#14191C]">
            Cây thư mục D:\Thuchanh_ThaiPhamAnhKhoa
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[#DAE0E2] bg-[#F6F8F7] p-3 lg:col-span-7 overflow-x-auto">
            {REAL_FOLDER_TREE.map((node) => renderNode(node, 0))}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#DAE0E2] bg-white p-5 lg:col-span-5">
            <div>
              <p className="text-xs text-[#505B61]">
                {selectedNode.type === 'folder' ? 'Thư mục đang chọn' : 'Tệp đang chọn'}
              </p>
              <p className="mt-2 break-all font-mono text-sm font-medium text-[#14191C]">
                {selectedNode.name}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#505B61]">
                {selectedNode.description}
              </p>
            </div>
            <p className="mt-6 border-t border-[#ECEFF0] pt-4 text-xs text-[#6C777E]">
              Ngày thực hiện ghi nhận trên ảnh chụp Windows File Explorer: 16/10/2026.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#DAE0E2] bg-white p-6 sm:p-8">
        <p className="text-xs text-[#505B61]">Tóm tắt quy trình thực hành</p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-[#14191C]">
          12 bước thao tác File Explorer đã hoàn thành
        </h2>

        <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EXPLORER_STEPS.map((item) => (
            <li
              key={item.step}
              className="rounded-xl border border-[#DAE0E2] bg-[#F6F8F7] p-4"
            >
              <p className="font-mono text-xs text-[#1E40AF] tabular-nums">
                Bước {String(item.step).padStart(2, '0')} · {item.action}
              </p>
              <h3 className="mt-1.5 text-sm font-semibold text-[#14191C]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#505B61]">
                {item.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

/* ---------------- TASK 2: Real 14 Academic Sources Table ---------------- */

function Task2SourcesLab() {
  const [tier, setTier] = useState<'all' | 'very-high' | 'high'>('all');
  const [sortBy, setSortBy] = useState<'total' | 'cn' | 'pp'>('total');

  const rows = filterAcademicSources(ACADEMIC_SOURCES_14, tier, sortBy);

  return (
    <section className="rounded-2xl border border-[#DAE0E2] bg-white p-6 sm:p-8">
      <div className="flex flex-col gap-4 border-b border-[#ECEFF0] pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs text-[#505B61]">
            Chủ đề: Trượt lở đất ở Việt Nam (GIS · Viễn thám · AHP · FR · Học máy)
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-[#14191C]">
            Bảng xếp hạng độ tin cậy 14 nguồn học thuật
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label="Lọc mức độ tin cậy"
            className="inline-flex items-center gap-1 rounded-lg bg-[#ECEFF0] p-1"
          >
            {(
              [
                { id: 'all', label: 'Tất cả (14)' },
                { id: 'very-high', label: 'Rất cao (22–25)' },
                { id: 'high', label: 'Cao (18–21)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={tier === tab.id}
                onClick={() => setTier(tab.id)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                  tier === tab.id
                    ? 'bg-white text-[#14191C] shadow-sm'
                    : 'text-[#505B61] hover:text-[#14191C]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <label className="sr-only" htmlFor="source-sort-select">
            Sắp xếp nguồn
          </label>
          <select
            id="source-sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'total' | 'cn' | 'pp')}
            className="rounded-lg border border-[#DAE0E2] bg-[#F6F8F7] px-3 py-1.5 text-xs font-medium text-[#14191C]"
          >
            <option value="total">Sắp xếp: Tổng điểm /25</option>
            <option value="cn">Sắp xếp: Tính cập nhật (CN)</option>
            <option value="pp">Sắp xếp: Phương pháp (PP)</option>
          </select>
        </div>
      </div>

      <p className="mt-4 text-xs text-[#505B61]">
        Thang chấm 1–5 cho từng tiêu chí: TG (Tác giả/Đơn vị) · XB (Cơ quan xuất
        bản) · PP (Minh bạch phương pháp) · KT (Kiểm chứng/Trích dẫn) · CN (Tính
        cập nhật). Danh mục đầy đủ chuẩn Harvard có trong tệp PDF đính kèm.
      </p>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#DAE0E2] bg-[#F6F8F7] text-[#505B61]">
              <th className="px-3 py-3 font-medium">Nguồn / loại</th>
              <th className="px-2 py-3 font-medium text-center">TG</th>
              <th className="px-2 py-3 font-medium text-center">XB</th>
              <th className="px-2 py-3 font-medium text-center">PP</th>
              <th className="px-2 py-3 font-medium text-center">KT</th>
              <th className="px-2 py-3 font-medium text-center">CN</th>
              <th className="px-3 py-3 font-medium text-center">Tổng</th>
              <th className="px-3 py-3 font-medium">Nhận định chính</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECEFF0]">
            {rows.map((r) => (
              <tr key={r.id} className="align-top hover:bg-[#FAFBFA]">
                <td className="px-3 py-3">
                  <p className="font-medium text-[#14191C]">{r.source}</p>
                  <p className="text-[11px] text-[#6C777E]">{r.type}</p>
                </td>
                <td className="px-2 py-3 text-center font-mono tabular-nums text-[#505B61]">{r.tg}</td>
                <td className="px-2 py-3 text-center font-mono tabular-nums text-[#505B61]">{r.xb}</td>
                <td className="px-2 py-3 text-center font-mono tabular-nums text-[#505B61]">{r.pp}</td>
                <td className="px-2 py-3 text-center font-mono tabular-nums text-[#505B61]">{r.kt}</td>
                <td className="px-2 py-3 text-center font-mono tabular-nums text-[#505B61]">{r.cn}</td>
                <td
                  className={`px-3 py-3 text-center font-mono font-semibold tabular-nums ${
                    r.total >= 22 ? 'text-[#1E40AF]' : 'text-[#14191C]'
                  }`}
                >
                  {r.total}
                </td>
                <td className="px-3 py-3 leading-relaxed text-[#505B61]">
                  {r.assessment}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* ---------------- TASK 3: Real 3 Prompt Scenarios & Comparison ---------------- */

function Task3PromptLab() {
  const [scenarioId, setScenarioId] = useState<'blockchain' | 'philosophy' | 'cnn'>(
    'blockchain'
  );
  const scenario =
    PROMPT_SCENARIOS.find((s) => s.id === scenarioId) ?? PROMPT_SCENARIOS[0];

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-[#DAE0E2] bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-4 border-b border-[#ECEFF0] pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs text-[#505B61]">Lớp QHT10/N34 · 27/10/2026</p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#14191C]">
              3 tác vụ Prompt Engineering trong báo cáo
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Chọn tác vụ Prompt"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#ECEFF0] p-1 self-start lg:self-auto"
          >
            {PROMPT_SCENARIOS.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={s.id === scenarioId}
                onClick={() => setScenarioId(s.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                  s.id === scenarioId
                    ? 'bg-white text-[#14191C] shadow-sm'
                    : 'text-[#505B61] hover:text-[#14191C]'
                }`}
              >
                {s.tabLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 space-y-5">
          <div>
            <h3 className="font-display text-xl font-semibold text-[#14191C]">
              {scenario.title}
            </h3>
            <p className="mt-1 text-sm text-[#505B61]">{scenario.description}</p>
          </div>

          <div
            className={`grid grid-cols-1 gap-4 ${
              scenario.versions.length === 3 ? 'lg:grid-cols-3' : ''
            }`}
          >
            {scenario.versions.map((v, idx) => (
              <div
                key={v.level}
                className={`flex flex-col rounded-xl border p-5 ${
                  idx === scenario.versions.length - 1
                    ? 'border-[#1E40AF]/45 bg-[#EBF0FC]/40'
                    : 'border-[#DAE0E2] bg-[#F6F8F7]'
                }`}
              >
                <p className="text-xs font-semibold text-[#1E40AF]">{v.level}</p>
                <p className="mt-1 text-xs text-[#505B61]">{v.subtitle}</p>
                <pre className="mt-4 flex-1 whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-[#14191C]">
                  {v.promptText}
                </pre>
                <p className="mt-4 border-t border-[#DAE0E2] pt-2.5 text-[11px] text-[#505B61]">
                  Kỹ thuật: {v.keyTechnique}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#DAE0E2] bg-white p-6 sm:p-8">
        <p className="text-xs text-[#505B61]">Kết quả thử nghiệm thực tế</p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-[#14191C]">
          Bảng so sánh hiệu quả 3 mức Prompt trên ChatGPT
        </h2>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#DAE0E2] bg-[#F6F8F7] text-[#505B61]">
                <th className="px-4 py-3 font-medium">Tiêu chí</th>
                <th className="px-4 py-3 font-medium">Prompt Cơ bản</th>
                <th className="px-4 py-3 font-medium">Prompt Cải tiến</th>
                <th className="px-4 py-3 font-medium text-[#1E40AF]">Prompt Nâng cao</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEFF0]">
              {PROMPT_COMPARISON_TABLE.map((row) => (
                <tr key={row.criterion} className="align-top">
                  <td className="px-4 py-3.5 font-medium text-[#14191C]">
                    {row.criterion}
                  </td>
                  <td className="px-4 py-3.5 leading-relaxed text-[#505B61]">
                    {row.basic}
                  </td>
                  <td className="px-4 py-3.5 leading-relaxed text-[#505B61]">
                    {row.structured}
                  </td>
                  <td className="px-4 py-3.5 leading-relaxed text-[#14191C]">
                    {row.advanced}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

/* ---------------- TASK 4: Nhóm 13 QHT10 — Đá biến chất ---------------- */

function Task4CollabLab() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-[#DAE0E2] bg-white p-6 sm:p-8">
        <div className="border-b border-[#ECEFF0] pb-4">
          <p className="text-xs text-[#505B61]">
            Nhóm 13 QHT10 · Đề tài: Đá biến chất
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-[#14191C]">
            4 công cụ hợp tác trực tuyến được lựa chọn
          </h2>
          <p className="mt-2 text-sm text-[#505B61]">
            Vai trò cá nhân: Thái Phạm Anh Khoa phụ trách nghiên cứu và biên
            soạn phần đặc điểm cấu tạo, kiến trúc và thành phần khoáng vật của
            đá biến chất.
          </p>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#DAE0E2] bg-[#F6F8F7] text-[#505B61]">
                <th className="px-4 py-3 font-medium">Nhóm chức năng</th>
                <th className="px-4 py-3 font-medium">Công cụ</th>
                <th className="px-4 py-3 font-medium">Cách sử dụng</th>
                <th className="px-4 py-3 font-medium">Minh chứng cần lưu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEFF0]">
              {COLLAB_TOOLS_MATRIX.map((row) => (
                <tr key={row.tool} className="align-top">
                  <td className="px-4 py-3.5 text-[#505B61]">{row.group}</td>
                  <td className="px-4 py-3.5 font-semibold text-[#1E40AF]">
                    {row.tool}
                  </td>
                  <td className="px-4 py-3.5 leading-relaxed text-[#14191C]">
                    {row.usage}
                  </td>
                  <td className="px-4 py-3.5 leading-relaxed text-[#505B61]">
                    {row.evidence}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl border border-[#DAE0E2] bg-white p-6 sm:p-8">
        <p className="text-xs text-[#505B61]">Tiến độ triển khai dự án</p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-[#14191C]">
          Kế hoạch cá nhân 1 tuần (7 ngày)
        </h2>

        <ol className="mt-6 divide-y divide-[#ECEFF0] rounded-xl border border-[#DAE0E2]">
          {COLLAB_7_DAY_PLAN.map((item) => (
            <li
              key={item.day}
              className="grid grid-cols-1 gap-2 px-5 py-3.5 text-sm sm:grid-cols-12 sm:items-center"
            >
              <span className="font-mono text-xs font-medium text-[#1E40AF] sm:col-span-2">
                {item.day}
              </span>
              <span className="text-[#14191C] sm:col-span-7">{item.activity}</span>
              <span className="text-xs text-[#505B61] sm:col-span-3 sm:text-right">
                {item.tool}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

/* ---------------- TASK 5: Infographic Điện ảnh & Xã hội ---------------- */

function Task5InfographicLab() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-[#DAE0E2] bg-[#FAF8F5] p-6 sm:p-8">
        <div className="border-b border-[#E5DFD6] pb-5">
          <p className="text-xs text-[#505B61]">
            Canva 200 DPI · Lưới 12 cột · Tỷ lệ khổ dọc 1:1.414 · 26/11/2026
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#18181B]">
            Sức mạnh của Điện ảnh trong Đời sống Xã hội &amp; Nhận thức Giới trẻ
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {INFOGRAPHIC_KPIS.map((kpi) => (
            <div
              key={kpi.value}
              className="rounded-xl border border-[#E5DFD6] bg-white p-5"
            >
              <p className="font-mono text-3xl font-semibold text-[#E11D48] tabular-nums">
                {kpi.value}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#18181B]">
                {kpi.label}
              </p>
              <p className="mt-2 text-[11px] text-[#6C777E]">{kpi.source}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h3 className="text-sm font-semibold text-[#18181B]">
              5 nhóm đề tài xã hội được khán giả trẻ quan tâm (Q&amp;Me 2025)
            </h3>
            <div className="space-y-3.5">
              {INFOGRAPHIC_THEME_STATS.map((item, idx) => (
                <div key={item.label} className="space-y-1">
                  <div className="flex items-center justify-between gap-4 text-xs">
                    <span className="text-[#18181B]">{item.label}</span>
                    <span className="font-mono font-semibold text-[#18181B] tabular-nums">
                      {item.percent}%
                    </span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-sm bg-[#E7E2DA]">
                    <div
                      className={`h-full rounded-sm ${
                        idx === 0
                          ? 'bg-[#E11D48]'
                          : idx === 1
                          ? 'bg-[#18181B]'
                          : 'bg-[#0F766E]'
                      }`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <h3 className="text-sm font-semibold text-[#18181B]">
              Hệ màu nhận diện của ấn phẩm
            </h3>
            <div className="space-y-2.5">
              {INFOGRAPHIC_PALETTE.map((swatch) => (
                <div
                  key={swatch.hex}
                  className="flex items-center gap-3 rounded-lg border border-[#E5DFD6] bg-white p-3"
                >
                  <span
                    className="h-9 w-9 shrink-0 rounded-md border border-black/10"
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#18181B]">
                      {swatch.name}
                      <span className="ml-2 font-mono text-[11px] text-[#6C777E]">
                        {swatch.hex}
                      </span>
                    </p>
                    <p className="text-[11px] text-[#505B61]">{swatch.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#DAE0E2] bg-white p-6 sm:p-8">
        <p className="text-xs text-[#505B61]">Kiểm thử cùng 6 người đọc</p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-[#14191C]">
          Nhật ký phản hồi &amp; chỉnh sửa từ v1.0 lên v2.0
        </h2>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#DAE0E2] bg-[#F6F8F7] text-[#505B61]">
                <th className="px-4 py-3 font-medium">Người đánh giá</th>
                <th className="px-4 py-3 font-medium">Điểm tích cực</th>
                <th className="px-4 py-3 font-medium">Hạn chế phát hiện</th>
                <th className="px-4 py-3 font-medium text-[#1E40AF]">Điều chỉnh (v2.0)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEFF0]">
              {INFOGRAPHIC_FEEDBACK_LOG.map((row) => (
                <tr key={row.reviewer} className="align-top">
                  <td className="px-4 py-3.5 font-medium text-[#14191C]">
                    {row.reviewer}
                  </td>
                  <td className="px-4 py-3.5 leading-relaxed text-[#505B61]">
                    {row.positive}
                  </td>
                  <td className="px-4 py-3.5 leading-relaxed text-[#505B61]">
                    {row.issue}
                  </td>
                  <td className="px-4 py-3.5 leading-relaxed text-[#14191C]">
                    {row.revision}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

/* ---------------- TASK 6: 7 Ethical Principles & Solutions ---------------- */

function Task6EthicsLab() {
  const [openChallengeId, setOpenChallengeId] = useState<string>(
    ETHICS_CHALLENGES[0].id
  );

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-[#DAE0E2] bg-white p-6 sm:p-8">
        <p className="text-xs text-[#505B61]">Cam kết liêm chính cá nhân</p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-[#14191C]">
          Bộ 7 nguyên tắc sử dụng AI có trách nhiệm
        </h2>

        <ol className="mt-6 divide-y divide-[#ECEFF0]">
          {ETHICS_PRINCIPLES.map((p) => (
            <li key={p.number} className="grid grid-cols-1 gap-2 py-5 md:grid-cols-12">
              <div className="font-mono text-xs text-[#1E40AF] tabular-nums md:col-span-1">
                0{p.number}
              </div>
              <div className="space-y-1.5 md:col-span-6">
                <h3 className="text-base font-semibold text-[#14191C]">
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#505B61]">
                  {p.statement}
                </p>
              </div>
              <div className="md:col-span-5 md:pl-6">
                <p className="text-xs leading-relaxed text-[#505B61]">
                  <span className="font-medium text-[#14191C]">
                    Áp dụng trong học tập:{' '}
                  </span>
                  {p.geologyContext}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-2xl border border-[#DAE0E2] bg-white p-6 sm:p-8">
        <p className="text-xs text-[#505B61]">Tư duy phản biện &amp; giải pháp</p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-[#14191C]">
          Thách thức đạo đức AI &amp; đối sách thực tế
        </h2>

        <div className="mt-6 divide-y divide-[#DAE0E2] rounded-xl border border-[#DAE0E2]">
          {ETHICS_CHALLENGES.map((ch) => {
            const isOpen = openChallengeId === ch.id;
            return (
              <div key={ch.id}>
                <button
                  type="button"
                  onClick={() => setOpenChallengeId(isOpen ? '' : ch.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F6F8F7] cursor-pointer"
                >
                  <span className="text-sm font-medium text-[#14191C]">
                    {ch.issue}
                  </span>
                  {isOpen ? (
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#505B61]" />
                  ) : (
                    <ChevronRight className="h-4 w-4 shrink-0 text-[#505B61]" />
                  )}
                </button>
                {isOpen && (
                  <div className="space-y-2 border-t border-[#ECEFF0] bg-[#F6F8F7] px-5 py-4 text-xs leading-relaxed">
                    <p className="text-[#505B61]">
                      <span className="font-medium text-[#14191C]">
                        Liên kết chính sách:{' '}
                      </span>
                      {ch.policyLink}
                    </p>
                    <p className="text-[#14191C]">
                      <span className="font-medium text-[#1E40AF]">
                        Giải pháp đề xuất:{' '}
                      </span>
                      {ch.solution}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
