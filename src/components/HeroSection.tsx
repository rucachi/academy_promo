import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  Lock,
  MessageSquareHeart,
  PlayCircle,
  Sparkles,
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-slate-50 pb-16 pt-12 sm:pb-24 sm:pt-16">
      {/* 배경 장식 블러 */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[780px] -translate-x-1/2 rounded-full bg-blue-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* 좌측 핵심 설득 카피 */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-bold text-blue-700 sm:text-sm">
              <Sparkles className="h-4 w-4 text-blue-600" />
              <span>초·중등 공부방·교습소 원장님을 위한 맞춤 학습 자동화</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-[1.25] tracking-tight text-slate-900 sm:text-4xl lg:text-[44px]">
              수업만 하기도 바쁜 원장님,
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                진도별 상·중·하 매일 숙제와 채점
              </span>
              은
              <br />
              이제 시스템에 맡기세요.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              미리 완비된 <strong>수준별(상·중·하) 일일 학습지</strong>를 클릭 한 번으로 배정하고{' '}
              <strong className="text-slate-900">원장님은 결과와 취약점만 확인</strong>하세요.
              채점 결과는 학부모님께 실시간 공유되며, 다른 앱을 켜면 멈추는{' '}
              <strong className="text-blue-700">스마트폰 봉인 + 캐릭터 응원 타이머 앱</strong>까지
              세트로 제공해 옆 공부방과 확실히 차별화됩니다.
            </p>

            {/* 핵심 가치 3줄 체크 */}
            <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 shadow-sm">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                <span className="text-xs font-bold text-slate-800 sm:text-sm">
                  상·중·하 숙제 1초 배정
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 shadow-sm">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span className="text-xs font-bold text-slate-800 sm:text-sm">
                  스마트폰 봉인 순공 인증
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 shadow-sm">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-500" />
                <span className="text-xs font-bold text-slate-800 sm:text-sm">
                  학부모 카톡 리포트 공유
                </span>
              </div>
            </div>

            {/* CTA 버튼 */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#sim-teacher"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-4 text-base font-extrabold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                <PlayCircle className="h-5 w-5" />
                직접 눌러보는 3대 화면 체험하기
              </a>
              <a
                href="#pilot-apply"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-6 py-4 text-base font-bold text-slate-800 transition hover:border-blue-300 hover:bg-blue-50/40"
              >
                우리 공부방 무료 파일럿 신청
                <ArrowRight className="h-4 w-4 text-slate-500" />
              </a>
            </div>
          </div>

          {/* 우측 3주체 연결 한눈에 보기 비주얼 카드 */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-slate-200/90 bg-white p-5 shadow-device sm:p-6">
              <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3.5">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600">
                    All-In-One Ecosystem
                  </span>
                  <h2 className="text-base font-extrabold text-slate-900 sm:text-lg">
                    원장님 · 학생 · 학부모 실시간 연결 구조
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                  자동 동기화
                </span>
              </div>

              <div className="space-y-3.5">
                {/* 1. 메인 무기: 원장님 */}
                <div className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50/90 to-indigo-50/60 p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
                      <Layers className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-blue-700">
                          MAIN · 원장님 관리 웹
                        </span>
                        <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-blue-700 shadow-sm">
                          출제·채점 노동 0분
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-extrabold text-slate-900">
                        진도별 [상·중·하] 일일 학습지 1초 배정
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">
                        학생마다 수준에 맞는 숙제를 즉시 보내고 자동 채점 결과·취약점만 확인
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. 차별화 보너스 무기: 학생 */}
                <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-r from-amber-50/90 to-orange-50/50 p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white shadow-sm">
                      <Lock className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-amber-800">
                          BONUS · 학생 몰입·체화 앱
                        </span>
                        <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-amber-700 shadow-sm">
                          무상 세트 제공
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-extrabold text-slate-900">
                        스마트폰 봉인 + 30분 기상 고양이 타이머
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">
                        다른 앱 켜면 즉시 정지! 30분마다 깨어나 응원하고 밥·간식으로 동기부여 (+따라쓰기 암기 앱)
                      </p>
                    </div>
                  </div>
                </div>

                {/* 3. 퇴원 방지 무기: 학부모 */}
                <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-r from-emerald-50/80 to-teal-50/50 p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
                      <MessageSquareHeart className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-emerald-800">
                          TRUST · 학부모 안심 리포트 웹
                        </span>
                        <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-emerald-700 shadow-sm">
                          앱 설치·로그인 불필요
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-extrabold text-slate-900">
                        우리 공부방 이름이 찍힌 학습·순공 리포트
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">
                        숙제 점수 + 취약 단원 처방 + 순공 시간 카톡 링크 공유 및 아이에게 응원 편지 전송
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-slate-900 px-4 py-3 text-center text-xs font-semibold text-slate-200">
                💡 영업 브리핑 팁: 아래로 스크롤하시면 <span className="text-amber-300">교육학적 이론 근거</span>와{' '}
                <span className="text-blue-300">실제 작동 화면</span>을 바로 시연하실 수 있습니다.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
