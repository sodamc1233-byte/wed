import { useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { ASSETS } from '../data/portfolioSeed';
import type { PageView } from '../types/portfolio';
import { getSafeLocalAssetUrl } from '../utils/security';

interface TopNavProps {
  activeView: PageView;
  onNavigate: (view: PageView) => void;
}

const NAV_ITEMS: Array<{ id: PageView; label: string }> = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'about', label: 'Giới thiệu' },
  { id: 'tasks', label: 'Dự án' },
  { id: 'rubric', label: 'Rubric' },
  { id: 'reflection', label: 'Tổng kết' },
];

export function TopNav({ activeView, onNavigate }: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const logoSrc = getSafeLocalAssetUrl(ASSETS.logoHus);

  const isNavActive = (id: PageView) =>
    activeView === id || (id === 'tasks' && activeView === 'task-detail');

  const handleNav = (id: PageView) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DAE0E2] bg-[#F6F8F7]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#trang-chu"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          aria-label="Về trang chủ — Trường Đại học Khoa học Tự nhiên (HUS)"
          className="inline-flex h-12 items-center shrink-0 rounded-md bg-white px-1 py-0.5 ring-1 ring-[#DAE0E2]/80 transition-opacity hover:opacity-90"
        >
          {logoSrc && (
            <img
              src={logoSrc}
              alt="Logo Trường Đại học Khoa học Tự nhiên — ĐHQGHN"
              referrerPolicy="no-referrer"
              className="h-10 w-auto object-contain"
            />
          )}
        </a>

        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.id);
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.id);
                }}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#14191C]'
                    : 'text-[#505B61] hover:text-[#14191C]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#1E40AF]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('tasks')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#173493] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Trang Dự án</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#DAE0E2] bg-white text-[#14191C] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Điều hướng di động"
          className="border-t border-[#DAE0E2] bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#EBF0FC] text-[#1E40AF]'
                      : 'text-[#14191C] hover:bg-[#ECEFF0]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="text-xs font-normal">Đang xem</span>}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
