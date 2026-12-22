import React, { useState } from 'react';
import {
  AlertCircle,
  BookOpenCheck,
  Brain,
  Clock,
  Quote,
  Repeat,
  Smartphone,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';

interface TheoryStage {
  step: string;
  badge: string;
  title: string;
  theoryName: string;
  summary: string;
  problemSolved: string;
  solutionTool: string;
  parentPitch: string;
  accentColor: string;
  bgLight: string;
  borderLight: string;
}

const THEORY_STAGES: TheoryStage[] = [
  {
    step: '01',
    badge: '메인 영업 무기 · 수준별 맞춤',
    title: '맞춤 배정 & 매일 루틴',
    theoryName: '비고츠키 근접발달영역(ZPD) & 뇌과학 분산 학습(Spacing Effect)',
    summary:
      '학생은 너무 쉬우면 지루해하고 너무 어려우면 찍고 포기합니다. 내 실력보다 딱 반 발짝 위의 문제를 주말 몰아치기가 아닌 매일 15~20분씩 분산해 풀 때 장기기억 정착률이 3배 이상 높아집니다.',
    problemSolved:
      '바쁜 원장님이 20~30명 학생의 진도와 수준(상·중·하)에 맞춰 매일 다른 숙제를 고르고 채점하는 물리적 불가능을 해결합니다.',
    solutionTool: '진도별 [상·중·하] 사전 구축 일일 학습지 + 원장님 1초 배정 대시보드',
    parentPitch:
      '“어머님, 저희 공부방은 모든 아이에게 똑같은 숙제를 내주지 않습니다. 아이 수준에 딱 맞는 상·중·하 일일 학습지가 매일 배정되어 포기하지 않고 공부 습관을 잡습니다.”',
    accentColor: 'text-blue-600',
    bgLight: 'bg-blue-50',
    borderLight: 'border-blue-200',
  },
  {
    step: '02',
    badge: '차별화 스페셜 앱 1 · 집중 지속',
    title: '스마트폰 봉인 & 30분 고비 돌파',
    theoryName: '주의 잔여물(Attention Residue) 차단 & 스키너의 즉각적 강화 이론',
    summary:
      'UC 어바인 뇌과학 연구에 따르면 공부 중 스마트폰을 단 30초만 확인해도 원래의 깊은 집중 상태로 돌아오는 데 평균 20분이 걸립니다. 또한 초·중등 뇌는 먼 미래 성적보다 30분 단위의 즉각적 응원·보상에 반응합니다.',
    problemSolved:
      '숙제한다며 방에 들어가 스마트폰을 만지는 가정 내 실랑이와, 자습 시간 몰래 폰을 보는 공부방 통제 스트레스를 동시에 없앱니다.',
    solutionTool: '다른 앱 실행 시 즉시 멈추는 순공 타이머 + 30분 기상 고양이 스터디 메이트 앱',
    parentPitch:
      '“저희 타이머에 찍힌 50분은 그냥 앉아 있던 시간이 아닙니다. 카톡이나 유튜브를 켜면 즉시 멈추기 때문에 스마트폰을 단 1초도 안 만진 100% 진짜 공부 시간입니다.”',
    accentColor: 'text-amber-600',
    bgLight: 'bg-amber-50',
    borderLight: 'border-amber-200',
  },
  {
    step: '03',
    badge: '차별화 스페셜 앱 2 · 완전 체화',
    title: '인출 따라쓰기 & 망각주기 복습',
    theoryName: '메타인지 인출 효과(Retrieval Practice) & 에빙하우스 망각곡선',
    summary:
      '시험을 망치는 가장 큰 원인은 눈으로 읽어 익숙한 것을 아는 것으로 착각하는 메타인지 오류입니다. 직접 손으로 따라 쓰며 머릿속에서 꺼내 보고, 잊힐 무렵인 3일·7일 주기로 틀린 문제를 다시 풀어야 완전한 내 실력이 됩니다.',
    problemSolved:
      '영단어와 교과 개념을 눈으로만 대충 외우고 서술형에서 틀리는 습관, 틀린 문제를 또 틀리는 악순환을 끊어냅니다.',
    solutionTool: '영어 본문·핵심개념 따라쓰기 암기 앱 + 3일·7일 오답 자동 재출제 루프',
    parentPitch:
      '“틀린 문제를 그냥 넘기지 않고 망각곡선 주기인 3일 뒤, 7일 뒤에 시스템이 자동으로 다시 꺼내서 100점 맞을 때까지 잡아줍니다.”',
    accentColor: 'text-indigo-600',
    bgLight: 'bg-indigo-50',
    borderLight: 'border-indigo-200',
  },
  {
    step: '04',
    badge: '퇴원 방지 & 입소문 무기',
    title: '과정 진단 & 학부모 실시간 모니터링',
    theoryName: '블룸(Bloom)의 형성평가 피드백 루프 & 교육 3주체 연대',
    summary:
      '시험이 끝난 뒤 성적표로 혼내는 총괄평가는 늦습니다. 매일의 학습 과정에서 어느 유형이 약한지 즉시 발견해 메워주는 형성적 피드백과 교사·학부모의 투명한 데이터 공유가 맞물릴 때 성적과 재원 기간이 함께 올라갑니다.',
    problemSolved:
      '아이가 공부방에서 무엇을 했는지 몰라 불안해하는 학부모에게 원장님이 일일이 긴 상담 카톡을 쓰지 않아도 실시간 대시보드와 주간 처방 리포트로 압도적인 신뢰를 전달합니다.',
    solutionTool: '하루마스터 학부모 실시간 모니터링 대시보드 + 주간 카톡 처방 리포트',
    parentPitch:
      '“어머님 스마트폰에서 언제든 오늘 아이의 순공 시간, 과목별 완료 블록, 방금 푼 문제와 외운 영단어 정답률까지 실시간으로 확인하실 수 있습니다.”',
    accentColor: 'text-emerald-600',
    bgLight: 'bg-emerald-50',
    borderLight: 'border-emerald-200',
  },
];

export const TheoryFrameworkSection: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const activeStage = THEORY_STAGES[selectedIdx];

  return (
    <>
      {/* 파트 A: 원장님 3대 현실 고충 & 학습 피라미드의 역설 */}
      <section
        id="problem"
        className="border-t border-slate-200/70 bg-white py-20 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-rose-50 px-4 py-1.5 text-xs font-extrabold text-rose-600 sm:text-sm">
              공부방 현장의 진짜 고민
            </span>
            <h2 className="mt-5 text-[24px]/[1.46] font-extrabold tracking-tight text-slate-900 sm:text-[32px]/[1.44] lg:text-[38px]/[1.42]">
              원장님의 수업은 이미 훌륭합니다.
              <br />
              문제는 <span className="text-blue-600">‘수업 밖 50분’과 ‘혼자 감당하는 숙제 노동’</span>입니다.
            </h2>
            <p className="mt-5 text-sm leading-[1.8] text-slate-600 sm:text-base sm:leading-[1.8]">
              1인 공부방·교습소 원장님들이 매일 겪는 3가지 물리적 한계를 시스템으로 해결합니다.
            </p>
          </div>

          {/* 3대 고충 카드 */}
          <div className="mt-12 grid gap-6 sm:mt-14 md:grid-cols-3 lg:gap-8">
            <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-7 transition hover:border-blue-200 hover:bg-white hover:shadow-soft">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-extrabold leading-[1.45] text-slate-900">
                “학생마다 다른 숙제·채점, 퇴근이 없습니다”
              </h3>
              <p className="mt-3 text-sm leading-[1.75] text-slate-600">
                학년도 다르고 같은 학년 안에서도 상·중·하 수준이 전부 다른데, 매일 아이별 맞춤 문제를 뽑아주고 채점하느라 정작 수업 에너지가 고갈됩니다.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-7 transition hover:border-blue-200 hover:bg-white hover:shadow-soft">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                <Smartphone className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-extrabold leading-[1.45] text-slate-900">
                “한 명 봐줄 때 나머지 애들 자습 통제가 안 됩니다”
              </h3>
              <p className="mt-3 text-sm leading-[1.75] text-slate-600">
                원장님이 한 아이에게 개념을 설명하는 15분 동안, 자습석 아이들은 스마트폰을 만지거나 모르는 문제에서 멍하니 시간을 흘려보냅니다.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-7 transition hover:border-blue-200 hover:bg-white hover:shadow-soft">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
                <AlertCircle className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-extrabold leading-[1.45] text-slate-900">
                “열심히 가르쳐도 눈에 안 보이면 불안해합니다”
              </h3>
              <p className="mt-3 text-sm leading-[1.75] text-slate-600">
                학부모님은 아이가 오늘 얼마나 집중했는지, 어디가 부족한지 눈으로 확인하지 못하면 불안해하며 대형 프랜차이즈 학원과 비교합니다.
              </p>
            </div>
          </div>

          {/* 학습 피라미드 시각 근거 박스 */}
          <div className="mt-14 rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 p-7 text-white shadow-xl sm:mt-16 sm:p-10 lg:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3.5 py-1 text-xs font-bold text-blue-300">
                  <TrendingUp className="h-3.5 w-3.5" />
                  교육학 학습 피라미드(Learning Pyramid) 근거
                </span>
                <h3 className="mt-4 text-xl font-extrabold leading-[1.5] sm:text-2xl sm:leading-[1.48]">
                  듣기만 하는 수업의 기억 잔존율은 10%,
                  <br />
                  <span className="text-amber-300">성적은 ‘매일 스스로 푸는 시간’에 결정</span>됩니다.
                </h3>
                <p className="mt-4 text-sm leading-[1.8] text-slate-300">
                  수업 직후 내 수준에 맞는 문제를 매일 풀고(분산 학습), 직접 따라 쓰며 머릿속에서 꺼내 보는(인출 학습) 과정이 자동화되어야 원장님의 명강의가 실제 성적 향상으로 직결됩니다.
                </p>
              </div>

              <div className="space-y-4 lg:col-span-7">
                <div>
                  <div className="mb-1.5 flex justify-between text-xs font-semibold text-slate-400">
                    <span>수동적 강의 듣기 (일반 학원 수업만 들을 때)</span>
                    <span>기억 잔존율 10%</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-[12%] rounded-full bg-slate-500" />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between text-xs font-semibold text-slate-400">
                    <span>눈으로만 개념·단어 읽기 (메타인지 착각 구간)</span>
                    <span>기억 잔존율 20%</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-[22%] rounded-full bg-slate-400" />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between text-xs font-bold text-blue-300">
                    <span>✨ 스터디펄스: 진도별 [상·중·하] 매일 분산 학습지 풀이</span>
                    <span>기억 잔존율 65%+</span>
                  </div>
                  <div className="h-3.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between text-xs font-extrabold text-amber-300">
                    <span>🏆 스터디펄스: 스마트폰 봉인 몰입 + 직접 따라쓰기 인출 &amp; 3·7일 오답 복습</span>
                    <span>완전 체화율 90%</span>
                  </div>
                  <div className="h-4 w-full overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-[90%] rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-emerald-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 파트 B: 4단계 완전학습 사이클 (이론적 프레임워크) */}
      <section
        id="theory"
        className="border-t border-slate-200/70 bg-slate-50 py-20 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-blue-100 px-4 py-1.5 text-xs font-extrabold text-blue-700 sm:text-sm">
              검증된 교육학·뇌과학 설계
            </span>
            <h2 className="mt-5 text-[24px]/[1.46] font-extrabold tracking-tight text-slate-900 sm:text-[32px]/[1.44] lg:text-[38px]/[1.42]">
              단순한 앱 모음이 아닙니다.
              <br />
              성적이 오를 수밖에 없는 <span className="text-blue-600">『4단계 완전학습 사이클』</span>
            </h2>
            <p className="mt-5 text-sm leading-[1.8] text-slate-600 sm:text-base sm:leading-[1.8]">
              각 단계를 클릭해 보세요. 원장님이 신규 학부모 상담 시 그대로 활용하실 수 있는 교육 철학 무기가 됩니다.
            </p>
          </div>

          {/* 4단계 선택 탭 카드 */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {THEORY_STAGES.map((stage, idx) => {
              const isSelected = idx === selectedIdx;
              const IconComponent =
                idx === 0 ? Target : idx === 1 ? Brain : idx === 2 ? Repeat : Users;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`group flex flex-col rounded-2xl border p-6 text-left transition-all ${
                    isSelected
                      ? 'border-blue-600 bg-white shadow-lg ring-2 ring-blue-600/15'
                      : 'border-slate-200 bg-white/80 hover:border-blue-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-extrabold ${
                        isSelected ? 'text-blue-600' : 'text-slate-400'
                      }`}
                    >
                      STEP {stage.step}
                    </span>
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                        isSelected
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600'
                      }`}
                    >
                      <IconComponent className="h-4 w-4" />
                    </div>
                  </div>
                  <span className="mt-3.5 text-[11px] font-bold text-slate-500">{stage.badge}</span>
                  <h3 className="mt-1.5 text-base font-extrabold leading-[1.4] text-slate-900">
                    {stage.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-[1.6] text-slate-500">
                    {stage.theoryName}
                  </p>
                </button>
              );
            })}
          </div>

          {/* 선택된 단계 상세 브리핑 패널 */}
          <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-7 shadow-soft sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-3.5 py-1 text-xs font-extrabold ${activeStage.bgLight} ${activeStage.accentColor}`}
                  >
                    STEP {activeStage.step} · {activeStage.badge}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-extrabold leading-[1.4] text-slate-900 sm:text-2xl">
                  {activeStage.title}
                </h3>
                <p className={`mt-2 text-sm font-bold ${activeStage.accentColor}`}>
                  이론적 배경: {activeStage.theoryName}
                </p>

                <p className="mt-4 text-sm leading-[1.8] text-slate-700 sm:text-base sm:leading-[1.8]">
                  {activeStage.summary}
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                    <span className="text-xs font-extrabold text-slate-500">
                      해결하는 공부방 현장 문제
                    </span>
                    <p className="mt-2 text-xs font-medium leading-[1.7] text-slate-700 sm:text-sm">
                      {activeStage.problemSolved}
                    </p>
                  </div>
                  <div
                    className={`rounded-2xl border p-5 ${activeStage.borderLight} ${activeStage.bgLight}`}
                  >
                    <span className={`text-xs font-extrabold ${activeStage.accentColor}`}>
                      스터디펄스 제공 솔루션
                    </span>
                    <p className="mt-2 flex items-start gap-2 text-xs font-extrabold leading-[1.7] text-slate-900 sm:text-sm">
                      <BookOpenCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                      <span>{activeStage.solutionTool}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* 우측 학부모 상담 활용 멘트 박스 */}
              <div className="flex flex-col justify-between rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/80 via-indigo-50/50 to-white p-6 sm:p-7 lg:col-span-5">
                <div>
                  <div className="flex items-center gap-2 text-blue-700">
                    <Quote className="h-5 w-5" />
                    <span className="text-xs font-extrabold uppercase tracking-wider">
                      신규 학부모 상담 시 원장님 활용 화법
                    </span>
                  </div>
                  <p className="mt-4 text-sm font-bold leading-[1.8] text-slate-800 sm:text-base sm:leading-[1.8]">
                    {activeStage.parentPitch}
                  </p>
                </div>

                <div className="mt-6 rounded-xl bg-white/95 p-4 text-xs leading-[1.7] text-slate-600 shadow-sm">
                  <strong className="text-slate-900">💡 영업 포인트:</strong> 도입 즉시 이 4단계 학습 과학 설명표를{' '}
                  <strong className="text-blue-700">우리 공부방 상담 브로슈어</strong>로 활용하실 수 있어 학부모 등록률이 크게 높아집니다.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
