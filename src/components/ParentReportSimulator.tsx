import React, { useState } from 'react';
import {
  BarChart3,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

interface ParentReportSimulatorProps {
  academyName: string;
  onAcademyNameChange: (name: string) => void;
  parentCheerMessage: string;
  onSendCheerMessage: (msg: string) => void;
}

const PRESET_NAMES = ['한빛수학영어공부방', '푸른솔교습소', '더오름스터디학원'];

interface DaySnapshot {
  dateLabel: string;
  shortLabel: string;
  isToday?: boolean;
  minjunMinutes: number;
  seoyeonMinutes: number;
  blocksDone: string;
  accuracy: string;
  checkedCount: number;
  vocabWords: number;
  vocabKnownPct: number;
  vocabMinutes: number;
  tasks: Array<{
    subject: string;
    detail: string;
    status: '완료' | '진행 중';
  }>;
  activities: Array<{
    title: string;
    meta: string;
    badge: '맞음' | '틀림' | '알고 있음' | '모름';
    isCorrect: boolean;
  }>;
}

// haru-master 학부모 모니터링 대시보드(dashboard.html)의 실제 데이터 구조를 그대로 반영한 7일 샘플 데이터
const WEEKLY_SNAPSHOTS: DaySnapshot[] = [
  {
    dateLabel: '12월 16일 (수)',
    shortLabel: '12/16',
    minjunMinutes: 64,
    seoyeonMinutes: 78,
    blocksDone: '3 / 4',
    accuracy: '84%',
    checkedCount: 22,
    vocabWords: 25,
    vocabKnownPct: 88,
    vocabMinutes: 15,
    tasks: [
      { subject: '수학 · 원그래프 비율 해석 (Step C)', detail: '25분 목표 · 22분 학습 · 10/10문항 기록', status: '완료' },
      { subject: '과학 · 입자의 운동 (확산과 증발)', detail: '20분 목표 · 19분 학습 · 7/7문항 기록', status: '완료' },
      { subject: '영어 단어 학습 (Day 10)', detail: '15분 학습 · 25단어 학습 · 정답률 88%', status: '완료' },
      { subject: '사회 · 정치의 의미와 역할', detail: '20분 목표 · 8분 학습 · 5/10문항 기록', status: '진행 중' },
    ],
    activities: [
      { title: '영어 단어 · detect (감지하다, 탐지하다)', meta: '영어 단어 · 오후 6:35', badge: '알고 있음', isCorrect: true },
      { title: '수학 · 원그래프 학생 수 비율 #01 · 선택 ②', meta: '수학 · 오후 6:12', badge: '맞음', isCorrect: true },
      { title: '과학 · 진공 속 확산 속도 비교 #03 · 선택 ④', meta: '과학 · 오후 5:48', badge: '틀림', isCorrect: false },
    ],
  },
  {
    dateLabel: '12월 17일 (목)',
    shortLabel: '12/17',
    minjunMinutes: 75,
    seoyeonMinutes: 82,
    blocksDone: '4 / 4',
    accuracy: '86%',
    checkedCount: 28,
    vocabWords: 30,
    vocabKnownPct: 90,
    vocabMinutes: 17,
    tasks: [
      { subject: '수학 · 부채꼴 중심각과 호의 길이', detail: '25분 목표 · 24분 학습 · 10/10문항 기록', status: '완료' },
      { subject: '과학 · 기체의 압력과 보일 법칙', detail: '20분 목표 · 18분 학습 · 8/8문항 기록', status: '완료' },
      { subject: '사회 · 민주주의의 이념과 원리', detail: '20분 목표 · 16분 학습 · 10/10문항 기록', status: '완료' },
      { subject: '영어 단어 학습 (Day 11)', detail: '17분 학습 · 30단어 학습 · 정답률 90%', status: '완료' },
    ],
    activities: [
      { title: '영어 단어 · remain (남아 있다)', meta: '영어 단어 · 오후 7:02', badge: '알고 있음', isCorrect: true },
      { title: '사회 · 다수결의 원칙과 소수 의견 존중 #04 · 선택 ③', meta: '사회 · 오후 6:40', badge: '맞음', isCorrect: true },
      { title: '수학 · 중심각 비례 넓이 계산 #06 · 선택 ②', meta: '수학 · 오후 6:15', badge: '맞음', isCorrect: true },
    ],
  },
  {
    dateLabel: '12월 18일 (금)',
    shortLabel: '12/18',
    minjunMinutes: 82,
    seoyeonMinutes: 88,
    blocksDone: '4 / 4',
    accuracy: '88%',
    checkedCount: 30,
    vocabWords: 30,
    vocabKnownPct: 93,
    vocabMinutes: 16,
    tasks: [
      { subject: '수학 · 부채꼴의 호와 현 성질 비교', detail: '25분 목표 · 26분 학습 · 10/10문항 기록', status: '완료' },
      { subject: '과학 · 지구의 자전과 일주 운동', detail: '20분 목표 · 20분 학습 · 10/10문항 기록', status: '완료' },
      { subject: '영어 · 의문사 의문문 어법 완성', detail: '20분 목표 · 20분 학습 · 10/10문항 기록', status: '완료' },
      { subject: '영어 단어 학습 (Day 12)', detail: '16분 학습 · 30단어 학습 · 정답률 93%', status: '완료' },
    ],
    activities: [
      { title: '영어 단어 · unanswered (풀리지 않은)', meta: '영어 단어 · 오후 6:51', badge: '모름', isCorrect: false },
      { title: '영어 · Wow! 신호 주제 추론 #01 · 선택 ⑤', meta: '영어 · 오후 6:30', badge: '맞음', isCorrect: true },
      { title: '과학 · 북극성 주변 별의 일주 운동 #01 · 선택 ③', meta: '과학 · 오후 6:04', badge: '맞음', isCorrect: true },
    ],
  },
  {
    dateLabel: '12월 19일 (토)',
    shortLabel: '12/19',
    minjunMinutes: 58,
    seoyeonMinutes: 70,
    blocksDone: '3 / 3',
    accuracy: '90%',
    checkedCount: 20,
    vocabWords: 25,
    vocabKnownPct: 92,
    vocabMinutes: 14,
    tasks: [
      { subject: '주말 오답 복습 · 수학·과학 3일 주기 재출제', detail: '25분 목표 · 24분 학습 · 10/10문항 기록', status: '완료' },
      { subject: '영어 · 교과서 핵심 문장 따라쓰기', detail: '20분 목표 · 20분 학습 · 10/10문항 기록', status: '완료' },
      { subject: '영어 단어 주간 누적 복습', detail: '14분 학습 · 25단어 학습 · 정답률 92%', status: '완료' },
    ],
    activities: [
      { title: '주말 오답 복습 · 진공 속 확산 속도 재도전 · 선택 ①', meta: '과학 복습 · 오후 2:40', badge: '맞음', isCorrect: true },
      { title: '영어 단어 · outer space (우주)', meta: '영어 단어 · 오후 2:15', badge: '알고 있음', isCorrect: true },
    ],
  },
  {
    dateLabel: '12월 20일 (일)',
    shortLabel: '12/20',
    minjunMinutes: 45,
    seoyeonMinutes: 60,
    blocksDone: '2 / 2',
    accuracy: '93%',
    checkedCount: 15,
    vocabWords: 20,
    vocabKnownPct: 95,
    vocabMinutes: 12,
    tasks: [
      { subject: '일요 가벼운 루틴 · 필수 영단어 복습', detail: '12분 학습 · 20단어 학습 · 정답률 95%', status: '완료' },
      { subject: '수학 · 주간 핵심 공식 점검 15문항', detail: '30분 목표 · 33분 학습 · 15/15문항 기록', status: '완료' },
    ],
    activities: [
      { title: '수학 · 중심각과 호의 정비례 응용 #12 · 선택 ④', meta: '수학 · 오후 4:18', badge: '맞음', isCorrect: true },
      { title: '영어 단어 · radio telescope (전파 망원경)', meta: '영어 단어 · 오후 3:50', badge: '알고 있음', isCorrect: true },
    ],
  },
  {
    dateLabel: '12월 21일 (월)',
    shortLabel: '12/21',
    minjunMinutes: 79,
    seoyeonMinutes: 85,
    blocksDone: '4 / 4',
    accuracy: '87%',
    checkedCount: 30,
    vocabWords: 30,
    vocabKnownPct: 90,
    vocabMinutes: 17,
    tasks: [
      { subject: '수학 · 다면체와 회전체 개념 (Step B)', detail: '25분 목표 · 23분 학습 · 10/10문항 기록', status: '완료' },
      { subject: '과학 · 지구의 공전과 황도 12궁 별자리', detail: '20분 목표 · 21분 학습 · 10/10문항 기록', status: '완료' },
      { subject: '사회 · 헌법과 국민의 기본권', detail: '20분 목표 · 18분 학습 · 10/10문항 기록', status: '완료' },
      { subject: '영어 단어 학습 (Day 13)', detail: '17분 학습 · 30단어 학습 · 정답률 90%', status: '완료' },
    ],
    activities: [
      { title: '과학 · 12월 자정 남쪽 하늘 별자리 추론 #10 · 선택 ③', meta: '과학 · 오후 6:48', badge: '맞음', isCorrect: true },
      { title: '영어 단어 · digital footprint (디지털 발자국)', meta: '영어 단어 · 오후 6:22', badge: '알고 있음', isCorrect: true },
      { title: '사회 · 청구권과 사회권 사례 연결 #07 · 선택 ②', meta: '사회 · 오후 5:59', badge: '맞음', isCorrect: true },
    ],
  },
  {
    dateLabel: '12월 22일 (화 · 오늘)',
    shortLabel: '12/22',
    isToday: true,
    minjunMinutes: 86,
    seoyeonMinutes: 90,
    blocksDone: '4 / 4',
    accuracy: '89%',
    checkedCount: 28,
    vocabWords: 32,
    vocabKnownPct: 91,
    vocabMinutes: 18,
    tasks: [
      { subject: '수학 · 원과 부채꼴 넓이 & 현의 성질 (Step B)', detail: '25분 목표 · 24분 학습 · 10/10문항 기록', status: '완료' },
      { subject: '과학 · 개기일식과 개기월식 관측 비교 (Step B)', detail: '20분 목표 · 22분 학습 · 8/8문항 기록', status: '완료' },
      { subject: '사회 · 인권 보장과 기본권 사례 (Step B)', detail: '20분 목표 · 22분 학습 · 10/10문항 기록', status: '완료' },
      { subject: '영어 단어 학습 (Day 14)', detail: '18분 학습 · 32단어 학습 · 정답률 91%', status: '완료' },
    ],
    activities: [
      { title: '영어 단어 · put ~ at risk (위험에 빠뜨리다)', meta: '영어 단어 · 오후 6:42', badge: '알고 있음', isCorrect: true },
      { title: '영어 단어 · unused (사용하지 않는)', meta: '영어 단어 · 오후 6:39', badge: '모름', isCorrect: false },
      { title: '수학 · 부채꼴 AOE와 넓이가 같은 부채꼴 #02 · 선택 ②', meta: '수학 · 오후 6:28', badge: '맞음', isCorrect: true },
      { title: '수학 · 반원 호와 현의 비례 함정 #03 · 선택 ② (3일 뒤 자동 재출제)', meta: '수학 · 오후 6:21', badge: '틀림', isCorrect: false },
      { title: '과학 · 개기일식과 개기월식 천체 모식도 #01 · 선택 ①', meta: '과학 · 오후 5:54', badge: '맞음', isCorrect: true },
    ],
  },
];

export const ParentReportSimulator: React.FC<ParentReportSimulatorProps> = ({
  academyName,
  onAcademyNameChange,
  parentCheerMessage,
  onSendCheerMessage,
}) => {
  const [viewMode, setViewMode] = useState<'live-dashboard' | 'weekly-report'>('live-dashboard');
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(6); // 오늘 (12/22)
  const [activeSibling, setActiveSibling] = useState<'minjun' | 'seoyeon'>('minjun');
  const [draftCheer, setDraftCheer] = useState(parentCheerMessage);
  const [cheerSentToast, setCheerSentToast] = useState(false);

  const displayAcademy = academyName.trim() || '우리공부방';
  const dayData = WEEKLY_SNAPSHOTS[selectedDayIdx];
  const currentStudentMinutes =
    activeSibling === 'minjun' ? dayData.minjunMinutes : dayData.seoyeonMinutes;
  const goalMinutes = 90;
  const progressPct = Math.min(100, Math.round((currentStudentMinutes / goalMinutes) * 100));

  const handleCheerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftCheer.trim()) return;
    onSendCheerMessage(draftCheer.trim());
    setCheerSentToast(true);
    setTimeout(() => setCheerSentToast(false), 3500);
  };

  return (
    <section
      id="sim-parent"
      className="border-t border-slate-200/70 bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-1.5 text-xs font-extrabold text-white sm:text-sm">
            <MessageCircle className="h-3.5 w-3.5" />
            라이브 체험 3 · 실제 운영 중인 학부모 모니터링 웹 샘플
          </span>
          <h2 className="mt-5 text-[24px]/[1.46] font-extrabold tracking-tight text-slate-900 sm:text-[32px]/[1.44] lg:text-[38px]/[1.42]">
            오늘 몇 분 집중했고 어떤 문제·단어를 틀렸는지,
            <br />
            <span className="text-emerald-600">학부모 전용 모니터링 대시보드</span>로 한눈에 공유됩니다.
          </h2>
          <p className="mt-5 text-sm leading-[1.8] text-slate-600 sm:text-base sm:leading-[1.8]">
            실제 운영 중인 <strong>하루마스터 학부모 대시보드</strong> 구조를 그대로 공부방에 제공합니다. 최근 7일 막대그래프의 날짜를 직접 터치해 일별 기록 변화를 확인해 보세요!
          </p>
        </div>

        <div className="mt-12 grid items-start gap-10 sm:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* 좌측: 공부방 이름 실시간 각인 & 응원 편지 전송 */}
          <div className="space-y-6 lg:col-span-4">
            {/* 화이트라벨 이름 입력 카드 */}
            <div className="rounded-3xl border-2 border-emerald-500/30 bg-emerald-50/50 p-6 shadow-sm sm:p-7">
              <div className="flex items-center gap-2 text-emerald-800">
                <Building2 className="h-5 w-5" />
                <span className="text-sm font-extrabold">
                  우리 공부방 이름 실시간 각인 테스트
                </span>
              </div>
              <p className="mt-2 text-xs leading-[1.7] text-slate-600">
                원장님의 공부방·학원 이름을 입력하시면 오른쪽 학부모 모니터링 웹 상단 브랜드가 즉시 바뀝니다.
              </p>

              <input
                type="text"
                value={academyName}
                onChange={(e) => onAcademyNameChange(e.target.value)}
                placeholder="예: 한빛수학영어공부방"
                maxLength={24}
                className="mt-3.5 w-full rounded-xl border border-emerald-300 bg-white px-4 py-3 text-base font-extrabold text-slate-900 shadow-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />

              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-semibold text-slate-500">예시 클릭:</span>
                {PRESET_NAMES.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => onAcademyNameChange(preset)}
                    className="rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-emerald-800 shadow-sm hover:bg-emerald-100"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* 학부모 모니터링 핵심 강점 안내 */}
            <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 sm:p-7">
              <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
                Parent Dashboard Highlights
              </span>
              <h3 className="mt-2 text-base font-extrabold leading-[1.45] text-slate-900">
                학부모님이 가장 신뢰하는 4가지 실시간 지표
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-xs font-medium leading-[1.65] text-slate-600 sm:text-sm">
                <li>• <strong>4대 요약 카드</strong>: 순수 공부시간 · 완료 블록 · 정답률 · 영단어 암기량</li>
                <li>• <strong>시험 D-Day &amp; 다자녀 지원</strong>: 형제·자매가 함께 다녀도 탭 하나로 한눈에 비교</li>
                <li>• <strong>최근 7일 학습 추이 차트</strong>: 날짜별 막대를 눌러 과거 기록 즉시 조회</li>
                <li>• <strong>문항·영단어 상세 로그</strong>: 방금 맞힌 단어와 틀린 문항까지 투명하게 공개</li>
              </ul>
            </div>

            {/* 학부모 → 고양이 타이머 응원 편지 보내기 체험 */}
            <div className="rounded-3xl border border-pink-200 bg-gradient-to-br from-pink-50/80 to-white p-6 shadow-sm sm:p-7">
              <div className="flex items-center gap-2 text-pink-700">
                <Heart className="h-5 w-5 fill-pink-500 text-pink-500" />
                <span className="text-sm font-extrabold">
                  감시 웹이 아닌 ‘따뜻한 응원 창구’ 체험
                </span>
              </div>
              <p className="mt-2 text-xs leading-[1.7] text-slate-600">
                모니터링 화면에서 응원 한마디를 보내두면,{' '}
                <strong>위쪽 고양이 타이머가 30분을 돌파하는 순간</strong> 말풍선 편지로 배달됩니다!
              </p>

              <form onSubmit={handleCheerSubmit} className="mt-3.5 space-y-2.5">
                <input
                  type="text"
                  value={draftCheer}
                  onChange={(e) => setDraftCheer(e.target.value)}
                  maxLength={50}
                  placeholder="아이에게 보낼 응원 한마디 입력"
                  className="w-full rounded-xl border border-pink-200 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-800 focus:border-pink-500 focus:outline-none sm:text-sm"
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-pink-600 px-4 py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-pink-700 sm:text-sm"
                >
                  <Send className="h-4 w-4" />
                  타이머 고양이에게 응원 편지 보내기
                </button>
              </form>

              {cheerSentToast && (
                <p className="mt-3 rounded-xl bg-pink-100 px-3.5 py-2.5 text-xs font-extrabold leading-[1.55] text-pink-800">
                  💌 전송 완료! 위쪽 [고양이 타이머] 30분 돌파 화면 말풍선에 지금 입력하신 편지가 반영되었습니다!
                </p>
              )}
            </div>
          </div>

          {/* 우측: 하루마스터 기반 실시간 학부모 모니터링 대시보드 & 주간 처방 리포트 */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#f6f7fb] shadow-device">
              {/* 상단 뷰 모드 전환 바 */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3.5 sm:px-6">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700">
                  <ShieldCheck className="h-4 w-4" />
                  앱 설치·로그인 없이 학부모 전용 시크릿 링크 접속
                </span>
                <div className="flex rounded-xl bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('live-dashboard')}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-extrabold transition ${
                      viewMode === 'live-dashboard'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    📊 실시간 모니터링 대시보드
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('weekly-report')}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-extrabold transition ${
                      viewMode === 'weekly-report'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    📩 금요일 주간 처방 리포트
                  </button>
                </div>
              </div>

              {viewMode === 'live-dashboard' ? (
                /* 탭 1: haru-master 학부모 실시간 모니터링 대시보드 샘플 */
                <div className="p-5 sm:p-7">
                  {/* 대시보드 헤더 & 날짜 네비게이터 */}
                  <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-indigo-600">
                        PARENT LIVE DASHBOARD
                      </span>
                      <h3 className="mt-1 text-lg font-extrabold text-slate-900 sm:text-xl">
                        [{displayAcademy}] 학부모 모니터링
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-slate-500">
                        조회 기준일: {dayData.dateLabel}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
                        <button
                          type="button"
                          onClick={() => setSelectedDayIdx(Math.max(0, selectedDayIdx - 1))}
                          disabled={selectedDayIdx === 0}
                          className="rounded-lg p-1.5 text-slate-600 hover:bg-white disabled:opacity-30"
                          aria-label="이전 날짜"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <span className="inline-flex items-center gap-1.5 px-2.5 text-xs font-extrabold text-slate-800">
                          <Calendar className="h-3.5 w-3.5 text-indigo-600" />
                          {dayData.shortLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedDayIdx(
                              Math.min(WEEKLY_SNAPSHOTS.length - 1, selectedDayIdx + 1),
                            )
                          }
                          disabled={selectedDayIdx === WEEKLY_SNAPSHOTS.length - 1}
                          className="rounded-lg p-1.5 text-slate-600 hover:bg-white disabled:opacity-30"
                          aria-label="다음 날짜"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedDayIdx(6)}
                          className="rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-extrabold text-white"
                        >
                          오늘
                        </button>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-extrabold text-emerald-700">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                        실시간 동기화됨
                      </span>
                    </div>
                  </div>

                  {/* 1. 상단 4대 요약 카드 (haru-master family-summary-4) */}
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <div className="rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/90 to-white p-4 shadow-sm">
                      <span className="text-[11px] font-extrabold text-indigo-600">
                        순수 학습 시간
                      </span>
                      <strong className="mt-1 block text-2xl font-extrabold tracking-tight text-indigo-900">
                        {currentStudentMinutes}분
                      </strong>
                      <span className="mt-0.5 block text-[11px] font-medium text-slate-500">
                        스마트폰 봉인 인증
                      </span>
                    </div>

                    <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm">
                      <span className="text-[11px] font-extrabold text-slate-500">
                        학습 블록 완료
                      </span>
                      <strong className="mt-1 block text-2xl font-extrabold tracking-tight text-slate-900">
                        {dayData.blocksDone}
                      </strong>
                      <span className="mt-0.5 block text-[11px] font-medium text-slate-500">
                        오늘 계획된 항목
                      </span>
                    </div>

                    <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm">
                      <span className="text-[11px] font-extrabold text-slate-500">기록 정답률</span>
                      <strong className="mt-1 block text-2xl font-extrabold tracking-tight text-emerald-600">
                        {dayData.accuracy}
                      </strong>
                      <span className="mt-0.5 block text-[11px] font-medium text-slate-500">
                        {dayData.checkedCount}건 실시간 채점
                      </span>
                    </div>

                    <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm">
                      <span className="text-[11px] font-extrabold text-slate-500">
                        영어 단어 학습
                      </span>
                      <strong className="mt-1 block text-2xl font-extrabold tracking-tight text-slate-900">
                        {dayData.vocabWords}단어
                      </strong>
                      <span className="mt-0.5 block text-[11px] font-medium text-slate-500">
                        알고 있음 {dayData.vocabKnownPct}% · {dayData.vocabMinutes}분
                      </span>
                    </div>
                  </div>

                  {/* 2. 학생 카드 (다자녀 전환 탭 + 시험 D-Day + 목표 프로그레스 + 과목별 블록) */}
                  <div className="mt-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveSibling('minjun')}
                          className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition ${
                            activeSibling === 'minjun'
                              ? 'border-orange-300 bg-orange-50 text-orange-900'
                              : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
                          }`}
                        >
                          <span className="h-2.5 w-2.5 rounded-full bg-orange-400" />
                          김민준 (중1)
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveSibling('seoyeon')}
                          className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition ${
                            activeSibling === 'seoyeon'
                              ? 'border-indigo-300 bg-indigo-50 text-indigo-900'
                              : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
                          }`}
                        >
                          <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
                          김서연 (중3 · 남매 전환)
                        </button>
                      </div>

                      <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-extrabold text-indigo-700">
                        {activeSibling === 'minjun'
                          ? '중1 기말고사 D-12'
                          : '고교 진단평가 D-19'}
                      </span>
                    </div>

                    {/* 목표 학습 시간 프로그레스 바 */}
                    <div className="mt-4">
                      <div className="mb-1.5 flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-700">
                          일일 목표 {goalMinutes}분 · 현재{' '}
                          <strong className="text-indigo-600">{currentStudentMinutes}분</strong> 학습 ({progressPct}%)
                        </span>
                        <span className="font-semibold text-slate-500">
                          영단어 {dayData.vocabWords}개 완료
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            activeSibling === 'minjun'
                              ? 'bg-gradient-to-r from-orange-400 to-amber-500'
                              : 'bg-gradient-to-r from-indigo-500 to-violet-600'
                          }`}
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>

                    {/* 과목별 학습 블록 완료 현황 */}
                    <div className="mt-4 divide-y divide-slate-100">
                      {dayData.tasks.map((task) => (
                        <div
                          key={task.subject}
                          className="flex items-center justify-between gap-3 py-2.5"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-xs font-extrabold text-slate-800 sm:text-sm">
                              {task.subject}
                            </p>
                            <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                              {task.detail}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
                              task.status === '완료'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-amber-50 text-amber-700'
                            }`}
                          >
                            {task.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3. 7-DAY TREND (날짜 클릭 가능한 최근 7일 학습 시간 막대그래프) */}
                  <div className="mt-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600">
                          7-DAY TREND · 막대를 터치해 날짜별 기록 조회
                        </span>
                        <h4 className="text-sm font-extrabold text-slate-900">
                          최근 7일 순수 학습 시간 추이
                        </h4>
                      </div>
                      <div className="flex items-center gap-3 text-xs font-bold text-slate-600">
                        <span className="inline-flex items-center gap-1.5">
                          <i className="inline-block h-2.5 w-2.5 rounded-full bg-orange-400" />
                          민준
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <i className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-500" />
                          서연
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-7 gap-2">
                      {WEEKLY_SNAPSHOTS.map((snap, idx) => {
                        const isSelected = idx === selectedDayIdx;
                        const h1 = Math.min(100, Math.round((snap.minjunMinutes / 90) * 100));
                        const h2 = Math.min(100, Math.round((snap.seoyeonMinutes / 90) * 100));
                        return (
                          <button
                            key={snap.shortLabel}
                            type="button"
                            onClick={() => setSelectedDayIdx(idx)}
                            className={`flex flex-col items-center rounded-xl border p-2 transition ${
                              isSelected
                                ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-600/15'
                                : 'border-slate-100 bg-slate-50/60 hover:border-indigo-200 hover:bg-white'
                            }`}
                          >
                            <div className="flex h-20 w-full items-end justify-center gap-1">
                              <span
                                className="w-2.5 rounded-t-md bg-orange-400 transition-all"
                                style={{ height: `${h1}%` }}
                                title={`민준 ${snap.minjunMinutes}분`}
                              />
                              <span
                                className="w-2.5 rounded-t-md bg-indigo-500 transition-all"
                                style={{ height: `${h2}%` }}
                                title={`서연 ${snap.seoyeonMinutes}분`}
                              />
                            </div>
                            <span
                              className={`mt-2 text-[11px] font-extrabold ${
                                isSelected ? 'text-indigo-700' : 'text-slate-500'
                              }`}
                            >
                              {snap.shortLabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 4. DAILY ACTIVITY (선택한 날짜의 실시간 문항 · 영단어 풀이 로그) */}
                  <div className="mt-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600">
                          DAILY ACTIVITY
                        </span>
                        <h4 className="text-sm font-extrabold text-slate-900">
                          {dayData.shortLabel} 실시간 풀이 · 영단어 채점 기록
                        </h4>
                      </div>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-600">
                        최근 {dayData.activities.length}건 요약
                      </span>
                    </div>

                    <div className="mt-3 divide-y divide-slate-100">
                      {dayData.activities.map((act, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between gap-3 py-2.5 text-xs"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-bold text-slate-800">{act.title}</p>
                            <p className="mt-0.5 text-[11px] text-slate-400">{act.meta}</p>
                          </div>
                          <span
                            className={`shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-extrabold ${
                              act.isCorrect
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-rose-50 text-rose-600'
                            }`}
                          >
                            {act.badge}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                /* 탭 2: 금요일 발송용 주간 종합 처방 리포트 */
                <div>
                  <div className="bg-gradient-to-r from-emerald-700 to-teal-700 px-6 py-5 text-white">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-extrabold">
                        WEEKLY PRESCRIPTION REPORT
                      </span>
                      <span className="text-xs text-emerald-100">12월 3주차 · 김민준 학생</span>
                    </div>
                    <h3 className="mt-2 text-lg font-extrabold sm:text-xl">
                      [{displayAcademy}] 주간 학습 진단 &amp; 다음 주 처방표
                    </h3>
                    <p className="mt-1 text-xs text-emerald-100">
                      한 주간의 순공 습관 변화와 취약 단원 보충 계획을 안내해 드립니다.
                    </p>
                  </div>

                  <div className="space-y-4 p-6">
                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-emerald-700">
                          01 · 스마트폰 봉인 순공 태도 (칭찬 지표)
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-700">
                          <TrendingUp className="h-3.5 w-3.5" />
                          지난주 대비 +45분 증가!
                        </span>
                      </div>
                      <div className="mt-3.5 grid grid-cols-3 gap-3 text-center">
                        <div className="rounded-xl bg-slate-50 p-3">
                          <span className="block text-[11px] text-slate-500">주간 순공 합계</span>
                          <span className="mt-0.5 block text-base font-extrabold text-slate-900">
                            8시간 09분
                          </span>
                        </div>
                        <div className="rounded-xl bg-slate-50 p-3">
                          <span className="block text-[11px] text-slate-500">주간 평균 정답률</span>
                          <span className="mt-0.5 block text-base font-extrabold text-blue-600">
                            88%
                          </span>
                        </div>
                        <div className="rounded-xl bg-slate-50 p-3">
                          <span className="block text-[11px] text-slate-500">누적 암기 영단어</span>
                          <span className="mt-0.5 block text-base font-extrabold text-emerald-600">
                            192단어
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-5">
                      <span className="text-xs font-extrabold text-blue-700">
                        02 · 단원별 성취도 &amp; 발견된 취약 구멍
                      </span>
                      <div className="mt-3 space-y-2.5 text-xs sm:text-sm">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-700">
                            과학 · 일식과 월식 천체 위치 판별
                          </span>
                          <span className="font-extrabold text-emerald-600">
                            정답률 94% (매우 우수)
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-700">
                            수학 · 부채꼴 중심각과 넓이 계산
                          </span>
                          <span className="font-extrabold text-blue-600">정답률 90% (안정)</span>
                        </div>
                        <div className="flex items-center justify-between rounded-xl bg-rose-50 px-3 py-2">
                          <span className="font-extrabold text-rose-700">
                            🚨 수학 · 반원에서 호와 현의 비례 관계
                          </span>
                          <span className="font-extrabold text-rose-600">
                            오개념 발견 (집중 보완)
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-5">
                      <span className="text-xs font-extrabold text-blue-800">
                        03 · [{displayAcademy}] 다음 주 맞춤 처방
                      </span>
                      <p className="mt-2 text-xs font-bold leading-[1.7] text-slate-800 sm:text-sm">
                        호의 길이와 달리 현의 길이는 중심각에 정비례하지 않는다는 개념을 확실히 잡기 위해 다음 주 화·금 일일 학습지에{' '}
                        <strong className="text-blue-700">
                          호·현 비교 유사 유형 6문항을 자동 재출제 예약
                        </strong>
                        했으며, 원장님 1:1 개념 확인을 진행합니다.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-5">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-800">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>04 · 주말 가정 내 칭찬 가이드</span>
                      </div>
                      <p className="mt-1.5 text-xs font-medium leading-[1.7] text-amber-950 sm:text-sm">
                        “집에 오면 점수 이야기보다 <strong>‘이번 주 7일 내내 하루도 안 빼먹고 영단어와 일일 학습지를 완주했다며? 정말 기특하네!’</strong> 하고 꼭 칭찬해 주세요.”
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* 하단 자연 바이럴 문구 */}
              <div className="flex items-center justify-between border-t border-slate-200 bg-white px-6 py-3 text-[11px] font-semibold text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <BarChart3 className="h-3.5 w-3.5 text-indigo-500" />
                  하루마스터 학부모 모니터링 엔진 탑재
                </span>
                <span>
                  Powered by <strong className="text-slate-600">StudyPulse</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
