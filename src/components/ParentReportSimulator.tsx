import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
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

export const ParentReportSimulator: React.FC<ParentReportSimulatorProps> = ({
  academyName,
  onAcademyNameChange,
  parentCheerMessage,
  onSendCheerMessage,
}) => {
  const [reportType, setReportType] = useState<'weekly' | 'daily'>('weekly');
  const [draftCheer, setDraftCheer] = useState(parentCheerMessage);
  const [cheerSentToast, setCheerSentToast] = useState(false);

  const displayAcademy = academyName.trim() || '우리공부방';

  const handleCheerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftCheer.trim()) return;
    onSendCheerMessage(draftCheer.trim());
    setCheerSentToast(true);
    setTimeout(() => setCheerSentToast(false), 3500);
  };

  return (
    <section id="sim-parent" className="border-t border-slate-200/70 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-1 text-xs font-extrabold text-white">
            <MessageCircle className="h-3.5 w-3.5" />
            라이브 체험 3 · 퇴원 방지 &amp; 맘카페 입소문 무기
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            원장님 공부방 이름을 입력해 보세요!
            <br />
            <span className="text-emerald-600">앱 설치 없이 카카오톡 링크 하나로</span> 열립니다.
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            단순 점수 통보가 아니라 <strong>[순공 시간 + 발견한 약점 + 공부방의 해결 처방 + 가정 칭찬 팁]</strong>이 세트로 전달되어 학부모님의 신뢰가 폭발합니다.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          {/* 좌측: 원장님 공부방 이름 실시간 각인 입력 & 응원 편지 연동 */}
          <div className="space-y-6 lg:col-span-5">
            {/* 화이트라벨 이름 입력 카드 */}
            <div className="rounded-3xl border-2 border-emerald-500/30 bg-emerald-50/50 p-6 shadow-sm">
              <div className="flex items-center gap-2 text-emerald-800">
                <Building2 className="h-5 w-5" />
                <span className="text-sm font-extrabold">
                  실시간 우리 공부방 전용 리포트 미리보기
                </span>
              </div>
              <p className="mt-1.5 text-xs text-slate-600">
                아래 칸에 원장님의 공부방·학원 이름을 입력하시면 오른쪽 학부모님 스마트폰 화면에 즉시 반영됩니다.
              </p>

              <input
                type="text"
                value={academyName}
                onChange={(e) => onAcademyNameChange(e.target.value)}
                placeholder="예: 한빛수학영어공부방"
                maxLength={24}
                className="mt-3 w-full rounded-xl border border-emerald-300 bg-white px-4 py-3 text-base font-extrabold text-slate-900 shadow-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />

              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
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

            {/* 학부모 → 고양이 타이머 응원 편지 보내기 체험 */}
            <div className="rounded-3xl border border-pink-200 bg-gradient-to-br from-pink-50/80 to-white p-6 shadow-sm">
              <div className="flex items-center gap-2 text-pink-700">
                <Heart className="h-5 w-5 fill-pink-500 text-pink-500" />
                <span className="text-sm font-extrabold">
                  감시 웹이 아닌 ‘따뜻한 응원 창구’ 체험
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                학부모님이 리포트 화면에서 응원 한마디를 보내두면, 공부 중 알림으로 방해하지 않고{' '}
                <strong>위쪽 고양이 타이머가 30분을 돌파하는 순간</strong> 말풍선 편지로 배달됩니다!
              </p>

              <form onSubmit={handleCheerSubmit} className="mt-3 space-y-2.5">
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
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-pink-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-pink-700 sm:text-sm"
                >
                  <Send className="h-4 w-4" />
                  타이머 고양이에게 응원 편지 보내기
                </button>
              </form>

              {cheerSentToast && (
                <p className="mt-2.5 rounded-xl bg-pink-100 px-3 py-2 text-xs font-extrabold text-pink-800">
                  💌 전송 완료! 위쪽 [라이브 체험 2] 고양이 타이머의 30분 돌파 화면에 지금 입력하신 편지가 반영되었습니다!
                </p>
              )}
            </div>
          </div>

          {/* 우측: 학부모 모바일 카톡 리포트 목업 */}
          <div className="lg:col-span-7">
            <div className="mx-auto max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-device">
              {/* 상단 주기 전환 탭 */}
              <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700">
                  <ShieldCheck className="h-4 w-4" />
                  카톡 시크릿 링크 (앱 설치·로그인 불필요)
                </span>
                <div className="flex rounded-xl bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => setReportType('weekly')}
                    className={`rounded-lg px-3 py-1 text-xs font-extrabold transition ${
                      reportType === 'weekly'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    금요일 주간 종합 리포트
                  </button>
                  <button
                    type="button"
                    onClick={() => setReportType('daily')}
                    className={`rounded-lg px-3 py-1 text-xs font-extrabold transition ${
                      reportType === 'daily'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    매일 하원 3줄 알림
                  </button>
                </div>
              </div>

              {/* 학원 브랜드 헤더 (화이트라벨) */}
              <div className="bg-gradient-to-r from-emerald-700 to-teal-700 px-6 py-5 text-white">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-extrabold">
                    PREMIUM STUDY REPORT
                  </span>
                  <span className="text-xs text-emerald-100">12월 3주차 · 김민준 학생</span>
                </div>
                <h3 className="mt-2 text-lg font-extrabold sm:text-xl">
                  [{displayAcademy}] 맞춤 학습·순공 분석표
                </h3>
                <p className="mt-0.5 text-xs text-emerald-100">
                  스마트폰 봉인 순공 데이터와 수준별 일일 학습 성취도를 전해드립니다.
                </p>
              </div>

              {reportType === 'weekly' ? (
                <div className="space-y-4 p-5">
                  {/* 1단: 칭찬·성실 지표 */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-emerald-700">
                        01 · 스마트폰 봉인 순공 태도 (칭찬 지표)
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-extrabold text-emerald-700">
                        <TrendingUp className="h-3.5 w-3.5" />
                        지난주 대비 +45분 증가!
                      </span>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-xl bg-slate-50 p-2.5">
                        <span className="block text-[11px] text-slate-500">주간 순공 합계</span>
                        <span className="text-base font-extrabold text-slate-900">6시간 25분</span>
                      </div>
                      <div className="rounded-xl bg-slate-50 p-2.5">
                        <span className="block text-[11px] text-slate-500">평균 연속 몰입</span>
                        <span className="text-base font-extrabold text-blue-600">38분</span>
                      </div>
                      <div className="rounded-xl bg-slate-50 p-2.5">
                        <span className="block text-[11px] text-slate-500">일일 숙제 완주</span>
                        <span className="text-base font-extrabold text-emerald-600">5일 / 5일</span>
                      </div>
                    </div>
                  </div>

                  {/* 2단: 강점 및 취약점 레이더 */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <span className="text-xs font-extrabold text-blue-700">
                      02 · 단원별 성취도 &amp; 발견된 취약 구멍
                    </span>
                    <div className="mt-2.5 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-700">필수 영단어 암기 &amp; 본문 따라쓰기</span>
                        <span className="font-extrabold text-emerald-600">정답률 94% (매우 우수)</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-700">일차방정식 기본 연산·풀이</span>
                        <span className="font-extrabold text-blue-600">정답률 92% (안정)</span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg bg-rose-50 px-2.5 py-1.5">
                        <span className="font-extrabold text-rose-700">
                          🚨 일차방정식 활용 (거리·속력·시간)
                        </span>
                        <span className="font-extrabold text-rose-600">정답률 40% (보완 필요)</span>
                      </div>
                    </div>
                  </div>

                  {/* 3단: 공부방의 해결 처방전 */}
                  <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4">
                    <span className="text-xs font-extrabold text-blue-800">
                      03 · [{displayAcademy}] 다음 주 맞춤 처방
                    </span>
                    <p className="mt-1.5 text-xs font-bold leading-relaxed text-slate-800">
                      식 세우기에서 막히는 거리·속력 유형을 잡기 위해 다음 주 월~수 일일 학습지에{' '}
                      <strong className="text-blue-700">활용 기초 단계 문제 10문항을 자동 추가 편성</strong>했으며, 수요일 수업 시간에 원장님이 1:1로 다시 짚어줄 예정입니다.
                    </p>
                  </div>

                  {/* 4단: 가정 내 칭찬 한 마디 */}
                  <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-800">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>04 · 주말 가정 내 칭찬 가이드</span>
                    </div>
                    <p className="mt-1 text-xs font-medium leading-relaxed text-amber-950">
                      “집에 오면 점수 이야기보다 <strong>‘이번 주에 스마트폰 한 번도 안 보고 집중한 시간이 45분이나 늘었다며? 정말 대단하네!’</strong> 하고 꼭 칭찬해 주세요.”
                    </p>
                  </div>
                </div>
              ) : (
                /* 매일 하원 시 3줄 안심 요약 알림 */
                <div className="p-6">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <span className="inline-block rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-extrabold text-amber-900">
                      매일 하원 안심 알림톡 요약
                    </span>
                    <h4 className="mt-2 text-base font-extrabold text-slate-900">
                      [{displayAcademy}] 오늘 김민준 학생 학습 완료 안내
                    </h4>
                    <ul className="mt-4 space-y-3 text-xs font-bold text-slate-700 sm:text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>스마트폰 무사용 순공 타이머: <strong>48분 집중 달성!</strong> (고양이 밥 1개 획득)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                        <span>오늘의 맞춤 수학 일일 학습지(Step B): <strong>90점 통과 완료</strong></span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                        <span>틀린 활용 1문항은 <strong>3일 뒤 복습 학습지에 자동 예약</strong> 후 기분 좋게 하원합니다.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}

              {/* 하단 자연 바이럴 문구 */}
              <div className="border-t border-slate-200 bg-white px-5 py-2.5 text-center text-[11px] font-semibold text-slate-400">
                Powered by <strong className="text-slate-600">StudyPulse</strong> 스마트 완전학습 관리 시스템
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
