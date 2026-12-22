import React, { useState } from 'react';
import { Activity, Menu, X, Sparkles } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: '왜 필요한가', href: '#problem' },
    { label: '4단계 학습과학', href: '#theory' },
    { label: '1초 숙제배정 체험', href: '#sim-teacher' },
    { label: '30분 고양이 타이머', href: '#sim-timer' },
    { label: '학부모 리포트 체험', href: '#sim-parent' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-md shadow-blue-600/20">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-extrabold tracking-tight text-slate-900">
                스터디펄스
              </span>
              <span className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[11px] font-bold text-blue-700">
                StudyPulse
              </span>
            </div>
            <p className="text-[11px] font-medium text-slate-500">
              초·중등 공부방 맞춤 학습 &amp; 순공 관리
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-600 transition-colors hover:text-blue-600"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#sim-teacher"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700"
          >
            라이브 데모 체험
          </a>
          <a
            href="#pilot-apply"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700"
          >
            <Sparkles className="h-4 w-4" />
            무료 파일럿 신청
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="메뉴 열기"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col space-y-2.5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {item.label}
              </a>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <a
                href="#sim-teacher"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-slate-200 py-2.5 text-center text-sm font-bold text-slate-700"
              >
                라이브 데모
              </a>
              <a
                href="#pilot-apply"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-blue-600 py-2.5 text-center text-sm font-bold text-white"
              >
                무료 체험 신청
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
