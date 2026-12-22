import React, { useState } from 'react';
import { Activity, Menu, X, Sparkles } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: '왜 필요한가', href: '#problem' },
    { label: '4단계 학습과학', href: '#theory' },
    { label: '1초 숙제배정', href: '#sim-teacher' },
    { label: '과목별 예제 풀기', href: '#sample-quiz' },
    { label: '고양이 타이머', href: '#sim-timer' },
    { label: '학부모 모니터링', href: '#sim-parent' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <a href="#" className="flex items-center gap-3">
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
            <p className="mt-0.5 text-[11px] font-medium text-slate-500">
              초·중등 공부방 맞춤 학습 &amp; 순공 관리
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 xl:flex">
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
            href="#sample-quiz"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700"
          >
            실제 문제 체험
          </a>
          <a
            href="#pilot-apply"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700"
          >
            <Sparkles className="h-4 w-4" />
            무료 파일럿 신청
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-lg p-2.5 text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="메뉴 열기"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-5 pb-6 pt-4 lg:hidden">
          <div className="flex flex-col space-y-2.5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {item.label}
              </a>
            ))}
            <div className="grid grid-cols-2 gap-3 pt-3">
              <a
                href="#sample-quiz"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-slate-200 py-3 text-center text-sm font-bold text-slate-700"
              >
                실제 문제 체험
              </a>
              <a
                href="#pilot-apply"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-blue-600 py-3 text-center text-sm font-bold text-white"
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
