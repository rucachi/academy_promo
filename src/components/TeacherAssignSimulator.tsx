import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  Send,
  Sparkles,
  TrendingUp,
  UserCheck,
  Zap,
} from 'lucide-react';

type LevelType = '상' | '중' | '하';

interface StudentRow {
  id: string;
  name: string;
  grade: string;
  level: LevelType;
  score: number;
  pureMinutes: number;
  weakPoint: string;
  status: 'clear' | 'upgrade' | 'help';
  remedialSent?: boolean;
}

const UNITS = [
  {
    id: 'math-m1',
    subject: '중1 수학',
    title: '원과 부채꼴의 중심각과 넓이',
    counts: { 상: '호·현 심화 12문항', 중: '핵심 유형 15문항', 하: '중심각 기초 15문항' },
  },
  {
    id: 'sci-m1',
    subject: '중등 과학',
    title: '태양계와 일식·월식 · 별자리',
    counts: { 상: '황도12궁 추론 12문항', 중: '천체 도식 15문항', 하: '기초 개념 15문항' },
  },
  {
    id: 'eng-m1',
    subject: '중등 영어',
    title: '필수 영단어 Day 14 & 교과 독해',
    counts: { 상: '독해·불일치 15문항', 중: '어법·회화 20문항', 하: '필수 어휘 20문항' },
  },
];

const INITIAL_STUDENTS: StudentRow[] = [
  {
    id: 's1',
    name: '김민준',
    grade: '중1',
    level: '중',
    score: 90,
    pureMinutes: 48,
    weakPoint: '반원에서 현의 길이 비례 오개념 1문항 오답 (3일 뒤 자동 재출제 예약)',
    status: 'clear',
  },
  {
    id: 's2',
    name: '이서연',
    grade: '중1',
    level: '상',
    score: 96,
    pureMinutes: 52,
    weakPoint: '취약 유형 없음 · 3일 연속 95점 이상 (최상위 심화 유지)',
    status: 'upgrade',
  },
  {
    id: 's3',
    name: '박지호',
    grade: '중1',
    level: '하',
    score: 45,
    pureMinutes: 34,
    weakPoint: '중심각 합계(360°) 계산 실수 반복 감지 🚨 (원장님 1:1 코칭 및 기초 보충 필요)',
    status: 'help',
  },
  {
    id: 's4',
    name: '최하은',
    grade: '중1',
    level: '중',
    score: 85,
    pureMinutes: 41,
    weakPoint: '부채꼴 호의 길이 비례식 2문항 오답 (7일 주기 복습 편성)',
    status: 'clear',
  },
];

const studentStepLabel = (level: LevelType) => {
  if (level === '상') return 'Step A (도전)';
  if (level === '중') return 'Step B (표준)';
  return 'Step C (탄탄)';
};

export const TeacherAssignSimulator: React.FC = () => {
  const [selectedUnitIdx, setSelectedUnitIdx] = useState(0);
  const [students, setStudents] = useState<StudentRow[]>(INITIAL_STUDENTS);
  const [assigned, setAssigned] = useState(false);

  const currentUnit = UNITS[selectedUnitIdx];

  const handleLevelChange = (studentId: string, newLevel: LevelType) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, level: newLevel } : s)),
    );
  };

  const handlePrescribeRemedial = (studentId: string) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, remedialSent: true } : s)),
    );
  };

  const handleReset = () => {
    setAssigned(false);
    setStudents((prev) => prev.map((s) => ({ ...s, remedialSent: false })));
  };

  return (
    <section
      id="sim-teacher"
      className="border-t border-slate-200/70 bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* 섹션 헤더 */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-1.5 text-xs font-extrabold text-white sm:text-sm">
            <Zap className="h-3.5 w-3.5" />
            라이브 체험 1 · 메인 영업 포인트
          </span>
          <h2 className="mt-5 text-[24px]/[1.46] font-extrabold tracking-tight text-slate-900 sm:text-[32px]/[1.44] lg:text-[38px]/[1.42]">
            진도별 <span className="text-blue-600">[상·중·하] 매일 학습지</span>가 이미 준비되어 있습니다.
            <br />
            원장님은 1초 배정하고 ‘결과만’ 확인하세요.
          </h2>
          <p className="mt-5 text-sm leading-[1.8] text-slate-600 sm:text-base sm:leading-[1.8]">
            아래 화면에서 단원과 학생별 난이도(상·중·하)를 직접 눌러보고 <strong>[일일 학습지 1초 배정]</strong> 버튼을 클릭해 보세요.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-8 sm:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* 좌측 핵심 포인트 가이드 */}
          <div className="space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6">
              <span className="text-xs font-extrabold text-blue-700">핵심 차별점 01</span>
              <h3 className="mt-2 text-base font-extrabold leading-[1.45] text-slate-900">
                아이 자존심을 지키는 ‘학년·수준 숨김 표기’
              </h3>
              <p className="mt-2 text-xs leading-[1.75] text-slate-600 sm:text-sm">
                원장님 화면에서는 직관적으로 <strong>상·중·하</strong>로 관리하지만, 학생 화면에는{' '}
                <strong className="text-blue-700">Step A / B / C</strong>로 표시되어 기초가 부족한 아이도 부끄러움 없이 자기 수준부터 채웁니다.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6">
              <span className="text-xs font-extrabold text-slate-500">핵심 차별점 02</span>
              <h3 className="mt-2 text-base font-extrabold leading-[1.45] text-slate-900">
                자습실 신호등 관제 &amp; 자동 채점 요약
              </h3>
              <p className="mt-2 text-xs leading-[1.75] text-slate-600 sm:text-sm">
                제출 즉시 자동 채점되어 누가 순조로운지, <strong>누가 어느 개념에서 막혀 원장님 도움이 필요한지(🚨)</strong>만 콕 집어 알려줍니다.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-6">
              <span className="text-xs font-extrabold text-emerald-700">핵심 차별점 03</span>
              <h3 className="mt-2 text-base font-extrabold leading-[1.45] text-slate-900">
                틀린 문제는 3일·7일 뒤 자동 재출제
              </h3>
              <p className="mt-2 text-xs leading-[1.75] text-slate-600 sm:text-sm">
                원장님이 따로 오답 노트를 만들어주지 않아도, 틀린 유형은 망각 주기에 맞춰 다음 데일리 학습지에 자동으로 다시 섞여 나갑니다.
              </p>
            </div>
          </div>

          {/* 우측 인터랙티브 원장님 태블릿 목업 */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-3xl border-2 border-slate-800 bg-slate-900 shadow-device">
              {/* 브라우저/태블릿 상단 바 */}
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-5 py-3.5 text-white">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500" />
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500" />
                  <span className="ml-2 text-xs font-bold text-slate-300">
                    StudyPulse 원장님 전용 관리 웹 (체험 모드)
                  </span>
                </div>
                {assigned && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-200 hover:bg-slate-700"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    배정 전으로 다시 체험
                  </button>
                )}
              </div>

              <div className="bg-slate-50 p-5 sm:p-7">
                {/* 1. 진도 단원 선택 */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                      1단계 · 오늘의 진도 단원 선택 (사전 구축 DB)
                    </label>
                    <span className="text-xs font-semibold text-blue-600">
                      매일 15~20분 분량 자동 구성
                    </span>
                  </div>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {UNITS.map((unit, idx) => (
                      <button
                        key={unit.id}
                        type="button"
                        onClick={() => {
                          setSelectedUnitIdx(idx);
                          setAssigned(false);
                        }}
                        className={`rounded-xl border p-3.5 text-left transition ${
                          selectedUnitIdx === idx
                            ? 'border-blue-600 bg-blue-50/90 ring-2 ring-blue-600/15'
                            : 'border-slate-200 bg-white hover:border-blue-300'
                        }`}
                      >
                        <span className="inline-block rounded bg-blue-600/10 px-2 py-0.5 text-[11px] font-extrabold text-blue-700">
                          {unit.subject}
                        </span>
                        <p className="mt-1.5 text-xs font-extrabold leading-[1.45] text-slate-900 sm:text-sm">
                          {unit.title}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. 학생별 수준 확인 및 배정 / 또는 결과 확인 화면 */}
                {!assigned ? (
                  <div className="mt-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        2단계 · 학생별 맞춤 난이도 확인 (클릭하여 변경 가능)
                      </span>
                      <span className="text-xs text-slate-500">
                        상({currentUnit.counts.상}) · 중({currentUnit.counts.중}) · 하({currentUnit.counts.하})
                      </span>
                    </div>

                    <div className="mt-3.5 space-y-3">
                      {students.map((student) => (
                        <div
                          key={student.id}
                          className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 sm:flex-row sm:items-center sm:px-5"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-xs font-extrabold text-slate-700">
                              {student.name.slice(0, 1)}
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-sm font-extrabold text-slate-900">
                                  {student.name}
                                </span>
                                <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-slate-600">
                                  {student.grade}
                                </span>
                              </div>
                              <p className="mt-0.5 text-xs text-slate-500">
                                학생 화면 표시:{' '}
                                <strong className="text-blue-600">
                                  {studentStepLabel(student.level)}
                                </strong>{' '}
                                · {currentUnit.counts[student.level]}
                              </p>
                            </div>
                          </div>

                          {/* 상중하 선택 버튼 */}
                          <div className="flex items-center gap-1.5">
                            {(['상', '중', '하'] as LevelType[]).map((lvl) => (
                              <button
                                key={lvl}
                                type="button"
                                onClick={() => handleLevelChange(student.id, lvl)}
                                className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                                  student.level === lvl
                                    ? lvl === '상'
                                      ? 'bg-indigo-600 text-white shadow-sm'
                                      : lvl === '중'
                                        ? 'bg-blue-600 text-white shadow-sm'
                                        : 'bg-teal-600 text-white shadow-sm'
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                              >
                                {lvl} 난이도
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setAssigned(true)}
                      className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 text-base font-extrabold text-white shadow-lg shadow-blue-600/25 transition hover:from-blue-700 hover:to-indigo-700"
                    >
                      <Send className="h-5 w-5" />
                      오늘의 [상·중·하] 맞춤 일일 학습지 1초 배정하기 (클릭!)
                    </button>
                  </div>
                ) : (
                  /* 배정 후: 자동 채점 및 결과 확인 모드 */
                  <div className="mt-7">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        <span className="text-sm font-extrabold text-emerald-900">
                          4명 전원 수준별 배정 &amp; 자동 채점 완료! (학부모 대시보드 실시간 동기화됨)
                        </span>
                      </div>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                        원장님 채점 소요 시간: 0초
                      </span>
                    </div>

                    <div className="space-y-3.5">
                      {students.map((student) => (
                        <div
                          key={student.id}
                          className={`rounded-2xl border bg-white p-4 transition sm:p-5 ${
                            student.status === 'help'
                              ? 'border-rose-300 ring-2 ring-rose-500/10'
                              : 'border-slate-200'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <span className="text-sm font-extrabold text-slate-900">
                                {student.name}
                              </span>
                              <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-bold text-blue-700">
                                {student.level} ({studentStepLabel(student.level)})
                              </span>
                              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                                🔒 순공 {student.pureMinutes}분
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              {student.status === 'upgrade' && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-extrabold text-indigo-700">
                                  <TrendingUp className="h-3.5 w-3.5" />
                                  우수 · 상위 단계 유지
                                </span>
                              )}
                              {student.status === 'clear' && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-700">
                                  <UserCheck className="h-3.5 w-3.5" />
                                  통과 완료
                                </span>
                              )}
                              {student.status === 'help' && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-xs font-extrabold text-rose-600">
                                  <AlertTriangle className="h-3.5 w-3.5" />
                                  원장님 핀셋 코칭 필요
                                </span>
                              )}
                              <span
                                className={`text-base font-extrabold ${
                                  student.score >= 80 ? 'text-blue-600' : 'text-rose-600'
                                }`}
                              >
                                {student.score}점
                              </span>
                            </div>
                          </div>

                          <div className="mt-3 flex flex-col justify-between gap-2.5 border-t border-slate-100 pt-3 sm:flex-row sm:items-center">
                            <p className="text-xs font-medium leading-[1.6] text-slate-600">
                              <strong className="text-slate-800">자동 취약점 분석:</strong>{' '}
                              {student.weakPoint}
                            </p>

                            {student.status === 'help' && (
                              <div>
                                {student.remedialSent ? (
                                  <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-100 px-3 py-1.5 text-xs font-extrabold text-emerald-800">
                                    <Sparkles className="h-3.5 w-3.5" />
                                    기초 보충 5문항 처방 &amp; 학부모 안내 완료!
                                  </span>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => handlePrescribeRemedial(student.id)}
                                    className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-rose-700"
                                  >
                                    + 중심각 기초 보충 5문항 원클릭 처방
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
