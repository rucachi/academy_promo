import React, { useState } from 'react';
import {
  CheckCircle2,
  Flame,
  Gift,
  Heart,
  Lock,
  PauseCircle,
  PenTool,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';

interface CatTimerSimulatorProps {
  parentCheerMessage: string;
  academyName: string;
}

type TimerStage = '0m' | '30m' | '60m' | 'distracted';
type SkinMode = 'character' | 'minimal';

const TRACE_SAMPLES = [
  {
    subject: '중2 영어 교과서 핵심 구문',
    prompt: '연습만이 완벽을 만든다는 것을 기억해라.',
    target: 'Remember that practice makes perfect.',
    keywords: ['Remember that', 'practice', 'makes perfect'],
  },
  {
    subject: '중1 과학 핵심 개념 서술형',
    prompt: '상태 변화가 일어날 때 물질의 성질과 질량은 변하지 않는다.',
    target: '상태 변화 시 분자의 배열만 달라지므로 물질의 고유한 성질과 질량은 일정하게 유지된다.',
    keywords: ['분자의 배열', '고유한 성질', '질량은 일정'],
  },
];

export const CatTimerSimulator: React.FC<CatTimerSimulatorProps> = ({
  parentCheerMessage,
  academyName,
}) => {
  const [stage, setStage] = useState<TimerStage>('30m');
  const [skin, setSkin] = useState<SkinMode>('character');
  const [traceIdx, setTraceIdx] = useState(0);
  const [traceRevealed, setTraceRevealed] = useState(false);

  const timeDisplay =
    stage === '0m'
      ? '00:18:42'
      : stage === '30m'
        ? '00:30:00'
        : stage === '60m'
          ? '01:00:15'
          : '00:24:19';

  const riceCount = stage === '0m' ? 0 : stage === '30m' ? 1 : stage === '60m' ? 2 : 0;
  const snackCount = stage === '60m' ? 1 : 0;

  return (
    <section
      id="sim-timer"
      className="border-t border-slate-200/70 bg-gradient-to-b from-amber-50/50 via-slate-50 to-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-3.5 py-1 text-xs font-extrabold text-white">
            <Sparkles className="h-3.5 w-3.5" />
            라이브 체험 2 · 끼워 드리는 차별화 스페셜 앱
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            다른 앱을 켜면 즉시 멈추는 <span className="text-amber-600">스마트폰 봉인 타이머</span>,
            <br />
            30분 고비마다 잠자던 고양이가 깨어나 응원합니다!
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            초·중등 아이들이 제일 몸을 비비 꼬는 <strong>마의 25~30분 고비 구간</strong>을 귀여운 스터디 메이트와 밥·간식 보상으로 즐겁게 넘기게 해줍니다.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          {/* 좌측: 스마트폰 타이머 시뮬레이터 */}
          <div className="flex flex-col items-center lg:col-span-6">
            {/* 시간 단계 시뮬레이션 컨트롤 버튼 */}
            <div className="mb-4 w-full max-w-md rounded-2xl border border-amber-200 bg-white p-3 shadow-sm">
              <p className="mb-2 text-center text-xs font-extrabold text-slate-600">
                👇 아래 시간대 버튼을 눌러 화면 변화를 직접 테스트해 보세요
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <button
                  type="button"
                  onClick={() => setStage('0m')}
                  className={`rounded-xl px-2.5 py-2 text-xs font-extrabold transition ${
                    stage === '0m'
                      ? 'bg-slate-900 text-white shadow'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  0~25분
                  <span className="block text-[10px] font-medium opacity-80">쿨쿨 수면</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStage('30m')}
                  className={`rounded-xl px-2.5 py-2 text-xs font-extrabold transition ${
                    stage === '30m'
                      ? 'bg-amber-500 text-white shadow'
                      : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                  }`}
                >
                  30분 돌파!
                  <span className="block text-[10px] font-medium opacity-90">기상 &amp; 응원</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStage('60m')}
                  className={`rounded-xl px-2.5 py-2 text-xs font-extrabold transition ${
                    stage === '60m'
                      ? 'bg-blue-600 text-white shadow'
                      : 'bg-blue-50 text-blue-800 hover:bg-blue-100'
                  }`}
                >
                  60분 돌파!
                  <span className="block text-[10px] font-medium opacity-90">함께 열공</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStage('distracted')}
                  className={`rounded-xl px-2.5 py-2 text-xs font-extrabold transition ${
                    stage === 'distracted'
                      ? 'bg-rose-600 text-white shadow'
                      : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                  }`}
                >
                  카톡·유튜브
                  <span className="block text-[10px] font-medium opacity-90">즉시 정지!</span>
                </button>
              </div>
            </div>

            {/* 스마트폰 프레임 목업 */}
            <div className="w-full max-w-[360px] rounded-[42px] border-[8px] border-slate-900 bg-slate-900 p-2 shadow-device">
              <div
                className={`overflow-hidden rounded-[32px] p-5 transition-colors duration-300 ${
                  skin === 'minimal'
                    ? 'bg-slate-950 text-white'
                    : stage === 'distracted'
                      ? 'bg-rose-50 text-slate-900'
                      : 'bg-gradient-to-b from-amber-50/90 via-white to-orange-50/40 text-slate-900'
                }`}
              >
                {/* 상단 상태바 & 테마 전환 */}
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
                      stage === 'distracted'
                        ? 'bg-rose-600 text-white'
                        : skin === 'minimal'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {stage === 'distracted' ? (
                      <>
                        <PauseCircle className="h-3.5 w-3.5" />
                        이탈 감지 · 측정 정지됨
                      </>
                    ) : (
                      <>
                        <Lock className="h-3 w-3" />
                        스마트폰 봉인 중
                      </>
                    )}
                  </span>

                  <button
                    type="button"
                    onClick={() => setSkin(skin === 'character' ? 'minimal' : 'character')}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                      skin === 'minimal'
                        ? 'bg-slate-800 text-amber-300 hover:bg-slate-700'
                        : 'bg-slate-200/80 text-slate-700 hover:bg-slate-300'
                    }`}
                  >
                    {skin === 'character' ? '🔥 고학년 심플모드 보기' : '🐱 캐릭터 모드 보기'}
                  </button>
                </div>

                {/* 공부방 이름 표시 */}
                <p
                  className={`mt-3 text-center text-[11px] font-bold ${
                    skin === 'minimal' ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  {academyName} · 김민준 학생
                </p>

                {/* 타이머 시간 */}
                <div className="mt-1 text-center">
                  <div
                    className={`font-mono text-4xl font-extrabold tracking-tight ${
                      stage === 'distracted'
                        ? 'text-rose-600'
                        : skin === 'minimal'
                          ? 'text-white'
                          : 'text-slate-900'
                    }`}
                  >
                    {timeDisplay}
                  </div>
                  <p
                    className={`mt-0.5 text-xs font-semibold ${
                      stage === 'distracted'
                        ? 'text-rose-600'
                        : skin === 'minimal'
                          ? 'text-slate-400'
                          : 'text-slate-500'
                    }`}
                  >
                    {stage === '0m' && '조용히 집중하는 중... (조작 잠금)'}
                    {stage === '30m' && '🎉 마의 30분 고비 돌파 성공!'}
                    {stage === '60m' && '🏆 1시간 연속 몰입 달성!'}
                    {stage === 'distracted' && '다른 앱 실행으로 시간이 멈췄어요'}
                  </p>
                </div>

                {/* 캐릭터 또는 심플 그래픽 영역 */}
                {skin === 'character' ? (
                  <div className="mt-4 flex flex-col items-center">
                    {/* 말풍선 */}
                    <div
                      className={`relative mb-3 w-full rounded-2xl px-3.5 py-2.5 text-center text-xs font-extrabold shadow-sm ${
                        stage === 'distracted'
                          ? 'border border-rose-200 bg-white text-rose-700'
                          : stage === '0m'
                            ? 'border border-slate-200 bg-white/90 text-slate-500'
                            : 'border border-amber-300 bg-amber-100/90 text-amber-950'
                      }`}
                    >
                      {stage === '0m' && '쿨쿨... 30분이 되면 치즈냥이가 깨어나요! zzZ'}
                      {stage === '30m' && '“오, 벌써 30분 돌파! 슬슬 발동 걸리는데? 화이팅! 🐾”'}
                      {stage === '60m' && '“1시간 집중 실화야?! 오늘 완전 집중왕 모드네! ✨”'}
                      {stage === 'distracted' &&
                        '“앗! 카톡·유튜브로 나가면 시간 측정이 멈추고 간식도 못 받아요 😿”'}
                    </div>

                    {/* 커스텀 고양이 일러스트 SVG */}
                    <div className="relative flex h-40 w-44 items-center justify-center">
                      {/* 따뜻한 방석 */}
                      <div className="absolute bottom-2 h-10 w-40 rounded-full bg-amber-200/70" />

                      {stage === '0m' && (
                        /* 잠자는 고양이 SVG */
                        <svg viewBox="0 0 160 130" className="h-36 w-40 animate-breathe">
                          <ellipse cx="82" cy="92" rx="46" ry="26" fill="#FDBA74" />
                          <circle cx="56" cy="82" r="24" fill="#FB923C" />
                          <polygon points="38,66 44,46 58,62" fill="#FB923C" />
                          <polygon points="58,60 72,46 75,66" fill="#FB923C" />
                          {/* 감은 눈 */}
                          <path
                            d="M44 82 Q49 87 54 82"
                            stroke="#431407"
                            strokeWidth="3"
                            fill="none"
                            strokeLinecap="round"
                          />
                          <path
                            d="M60 82 Q65 87 70 82"
                            stroke="#431407"
                            strokeWidth="3"
                            fill="none"
                            strokeLinecap="round"
                          />
                          <circle cx="42" cy="87" r="3.5" fill="#FCA5A5" opacity="0.7" />
                          <circle cx="72" cy="87" r="3.5" fill="#FCA5A5" opacity="0.7" />
                          <text x="98" y="52" fontSize="14" fontWeight="bold" fill="#94A3B8">
                            z
                          </text>
                          <text x="110" y="40" fontSize="17" fontWeight="bold" fill="#64748B">
                            Z
                          </text>
                        </svg>
                      )}

                      {stage === '30m' && (
                        /* 30분 기상 응원 고양이 SVG */
                        <svg viewBox="0 0 160 140" className="h-36 w-40 animate-float-slow">
                          {/* 몸통 */}
                          <ellipse cx="80" cy="102" rx="34" ry="26" fill="#FDBA74" />
                          {/* 만세 팔 */}
                          <ellipse
                            cx="46"
                            cy="82"
                            rx="9"
                            ry="16"
                            transform="rotate(-28 46 82)"
                            fill="#FB923C"
                          />
                          <ellipse
                            cx="114"
                            cy="82"
                            rx="9"
                            ry="16"
                            transform="rotate(28 114 82)"
                            fill="#FB923C"
                          />
                          {/* 얼굴 */}
                          <circle cx="80" cy="64" r="27" fill="#FB923C" />
                          <polygon points="56,47 61,25 75,42" fill="#FB923C" />
                          <polygon points="85,42 99,25 104,47" fill="#FB923C" />
                          {/* 반짝이는 눈 */}
                          <circle cx="70" cy="63" r="4.5" fill="#1E293B" />
                          <circle cx="90" cy="63" r="4.5" fill="#1E293B" />
                          <circle cx="68.5" cy="61.5" r="1.6" fill="#FFFFFF" />
                          <circle cx="88.5" cy="61.5" r="1.6" fill="#FFFFFF" />
                          {/* 웃는 입 */}
                          <path
                            d="M74 72 Q80 78 86 72"
                            stroke="#431407"
                            strokeWidth="2.8"
                            fill="none"
                            strokeLinecap="round"
                          />
                          <circle cx="62" cy="70" r="4" fill="#FCA5A5" opacity="0.8" />
                          <circle cx="98" cy="70" r="4" fill="#FCA5A5" opacity="0.8" />
                        </svg>
                      )}

                      {stage === '60m' && (
                        /* 60분 안경 쓰고 열공하는 고양이 SVG */
                        <svg viewBox="0 0 160 140" className="h-36 w-40 animate-float-slow">
                          <ellipse cx="80" cy="100" rx="35" ry="25" fill="#FDBA74" />
                          <circle cx="80" cy="62" r="27" fill="#FB923C" />
                          <polygon points="56,45 61,24 75,40" fill="#FB923C" />
                          <polygon points="85,40 99,24 104,45" fill="#FB923C" />
                          {/* 왕관 포인트 */}
                          <polygon points="70,34 75,22 80,30 85,22 90,34" fill="#FACC15" />
                          {/* 눈 & 동그란 안경 */}
                          <circle cx="69" cy="62" r="4" fill="#1E293B" />
                          <circle cx="91" cy="62" r="4" fill="#1E293B" />
                          <circle
                            cx="69"
                            cy="62"
                            r="9"
                            fill="none"
                            stroke="#1E3A8A"
                            strokeWidth="2.5"
                          />
                          <circle
                            cx="91"
                            cy="62"
                            r="9"
                            fill="none"
                            stroke="#1E3A8A"
                            strokeWidth="2.5"
                          />
                          <line
                            x1="78"
                            y1="62"
                            x2="82"
                            y2="62"
                            stroke="#1E3A8A"
                            strokeWidth="2.5"
                          />
                          {/* 펼쳐진 미니 책 */}
                          <rect x="52" y="102" width="56" height="22" rx="4" fill="#2563EB" />
                          <rect x="55" y="104" width="24" height="17" rx="2" fill="#FFFFFF" />
                          <rect x="81" y="104" width="24" height="17" rx="2" fill="#EFF6FF" />
                        </svg>
                      )}

                      {stage === 'distracted' && (
                        /* 앱 이탈 경고 고양이 */
                        <svg viewBox="0 0 160 135" className="h-36 w-40">
                          <ellipse cx="80" cy="100" rx="34" ry="24" fill="#CBD5E1" />
                          <circle cx="80" cy="65" r="26" fill="#94A3B8" />
                          <polygon points="57,48 62,28 75,44" fill="#94A3B8" />
                          <polygon points="85,44 98,28 103,48" fill="#94A3B8" />
                          <path
                            d="M65 63 L73 67 M73 63 L65 67"
                            stroke="#1E293B"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                          <path
                            d="M87 63 L95 67 M95 63 L87 67"
                            stroke="#1E293B"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                          <path
                            d="M74 78 Q80 72 86 78"
                            stroke="#1E293B"
                            strokeWidth="2.5"
                            fill="none"
                            strokeLinecap="round"
                          />
                        </svg>
                      )}
                    </div>
                  </div>
                ) : (
                  /* 중3·고학년용 심플 다크 집중 스킨 */
                  <div className="my-6 flex flex-col items-center rounded-2xl border border-slate-800 bg-slate-900/90 p-5">
                    <Flame className="h-10 w-10 text-amber-400" />
                    <p className="mt-2 text-sm font-extrabold text-white">
                      DEEP FOCUS · LEVEL 7
                    </p>
                    <p className="mt-1 text-center text-xs text-slate-400">
                      사춘기 중3·고학년 남학생도 거부감 없이 쓰는 세련된 다크 집중 테마로 즉시 전환 가능
                    </p>
                  </div>
                )}

                {/* 30분 돌파 시 엄마/원장님 비밀 응원 편지 도착 */}
                {(stage === '30m' || stage === '60m') && (
                  <div
                    className={`mt-2 rounded-2xl border p-3 ${
                      skin === 'minimal'
                        ? 'border-amber-500/30 bg-slate-900 text-amber-100'
                        : 'border-pink-200 bg-pink-50/90 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-pink-600">
                      <Heart className="h-3.5 w-3.5 fill-pink-500 text-pink-500" />
                      <span>30분 돌파 보상! 도착한 응원 편지</span>
                    </div>
                    <p className="mt-1 text-xs font-bold leading-snug">“{parentCheerMessage}”</p>
                  </div>
                )}

                {/* 하단 밥·간식 보상 연동 바 */}
                <div
                  className={`mt-3 grid grid-cols-2 gap-2 rounded-2xl p-2.5 text-xs ${
                    skin === 'minimal' ? 'bg-slate-900' : 'bg-slate-100/90'
                  }`}
                >
                  <div className="rounded-xl bg-white/90 px-2.5 py-2 text-slate-800">
                    <span className="block text-[10px] font-bold text-slate-500">
                      순공 시간 달성 보상
                    </span>
                    <span className="font-extrabold text-amber-700">🍚 기본 밥 +{riceCount}개</span>
                  </div>
                  <div className="rounded-xl bg-white/90 px-2.5 py-2 text-slate-800">
                    <span className="block text-[10px] font-bold text-slate-500">
                      일일 숙제 80점+ 보상
                    </span>
                    <span className="font-extrabold text-blue-700">
                      🐟 특별 간식 +{snackCount}개
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 우측: 설계 철학 & 보너스 앱 2 (따라쓰기 인출 앱) */}
          <div className="space-y-6 lg:col-span-6">
            {/* 왜 학부모·원장님이 열광하는가 3가지 */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
              <h3 className="text-lg font-extrabold text-slate-900">
                “게임하느라 공부에 방해되지 않을까요?” → 걱정 제로 설계!
              </h3>
              <div className="mt-4 space-y-3.5">
                <div className="flex items-start gap-3">
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">
                      공부 중에는 터치 조작 완전 잠금 &amp; 무음 연출
                    </p>
                    <p className="text-xs leading-relaxed text-slate-600">
                      집중 시간 동안에는 조용한 모션과 응원 말풍선만 표시되며, 획득한 밥·간식은 목표 달성 후 쉬는 시간에만 줄 수 있습니다.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Gift className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">
                      타이머만 켜놓고 멍때리는 꼼수 차단 (숙제 연동 보상)
                    </p>
                    <p className="text-xs leading-relaxed text-slate-600">
                      시간만 채워서는 기본 밥만 얻고, <strong>원장님이 내준 일일 맞춤 학습지를 80점 이상 통과해야 특별 간식과 진화 아이템</strong>을 얻도록 묶어 두었습니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 보너스 앱 2: 핵심개념·영어 본문 따라쓰기 앱 미니 프리뷰 */}
            <div className="rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/90 via-white to-blue-50/50 p-6 shadow-soft">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 text-xs font-extrabold text-white">
                  <PenTool className="h-3.5 w-3.5" />
                  무상 세트 앱 2 · 메타인지 따라쓰기 암기 앱
                </span>
                <div className="flex gap-1.5">
                  {TRACE_SAMPLES.map((sample, idx) => (
                    <button
                      key={sample.subject}
                      type="button"
                      onClick={() => {
                        setTraceIdx(idx);
                        setTraceRevealed(false);
                      }}
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                        traceIdx === idx
                          ? 'bg-indigo-100 text-indigo-800'
                          : 'bg-white text-slate-500 hover:bg-slate-100'
                      }`}
                    >
                      {idx === 0 ? '영어 본문' : '과학 서술형'}
                    </button>
                  ))}
                </div>
              </div>

              <h3 className="mt-3 text-lg font-extrabold text-slate-900">
                눈으로만 대충 읽는 가짜 암기 끝! ‘내신 핵심개념 따라쓰기’
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                고난도 자격증 서술형 암기에서 검증된 따라쓰기 엔진을 초·중등 내신용으로 탑재했습니다. 직접 손으로 따라 쓰고 빈칸을 인출해야 통과됩니다.
              </p>

              <div className="mt-4 rounded-2xl border border-indigo-100 bg-white p-4">
                <span className="text-[11px] font-extrabold text-indigo-600">
                  {TRACE_SAMPLES[traceIdx].subject}
                </span>
                <p className="mt-1 text-xs font-semibold text-slate-500">
                  뜻/핵심: {TRACE_SAMPLES[traceIdx].prompt}
                </p>

                <div className="mt-3 rounded-xl border border-dashed border-indigo-300 bg-indigo-50/40 p-3">
                  {traceRevealed ? (
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-extrabold text-indigo-900">
                        {TRACE_SAMPLES[traceIdx].target}
                      </p>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-extrabold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        100% 인출 완료
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-bold text-slate-400">
                        핵심 키워드 ({TRACE_SAMPLES[traceIdx].keywords.join(' · ')}) 빈칸 따라쓰기 대기 중...
                      </p>
                      <button
                        type="button"
                        onClick={() => setTraceRevealed(true)}
                        className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-extrabold text-white hover:bg-indigo-700"
                      >
                        따라쓰기 인출 시연 클릭
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
