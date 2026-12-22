import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Touchpad,
  XCircle,
} from 'lucide-react';

interface SampleQuestion {
  id: string;
  subject: '수학' | '과학' | '영어' | '사회';
  levelBadge: string;
  studentStep: string;
  unitTitle: string;
  questionText: string;
  imageUrl?: string;
  imageAlt?: string;
  passageText?: string;
  vocabNotes?: string[];
  bogiItems?: string[];
  choices: string[];
  correctIndex: number;
  coreConcept: string;
  explanation: string;
  autoClinicNote: string;
}

const SAMPLE_QUESTIONS: SampleQuestion[] = [
  // 수학 (하 · 중 · 상 3단계 완비)
  {
    id: 'math-c',
    subject: '수학',
    levelBadge: '하 난이도',
    studentStep: 'Step C (기초 탄탄)',
    unitTitle: '중1 수학 · 자료의 정리와 원그래프 해석',
    questionText:
      '다음은 학교 학생 500명이 가고 싶은 나라를 조사하여 나타낸 원그래프입니다. 태국(24%)을 가고 싶은 학생 수는 일본을 가고 싶은 학생 수의 몇 배입니까?',
    imageUrl: './samples/math_pie_chart.jpg',
    imageAlt: '가고 싶은 나라별 학생 수의 비율 원그래프',
    choices: ['1.5배', '2배', '2.5배', '3배', '4배'],
    correctIndex: 1,
    coreConcept: '원그래프에서 전체 비율의 합은 항상 100%입니다.',
    explanation:
      '원그래프 전체 비율 100%에서 일본을 제외한 나머지 비율의 합은 33% + 25% + 24% + 6% = 88%입니다. 따라서 일본의 비율은 100% - 88% = 12%가 됩니다. 태국(24%)은 일본(12%)의 24 ÷ 12 = 2(배)입니다.',
    autoClinicNote:
      '오답 선택 시: 백분율 합계(100%)에서 나머지 항목의 비율을 먼저 구하는 기초 연습 3문항이 다음 날 학습지에 자동 편성됩니다.',
  },
  {
    id: 'math-b',
    subject: '수학',
    levelBadge: '중 난이도',
    studentStep: 'Step B (표준 진도)',
    unitTitle: '중1 수학 · 원과 부채꼴의 중심각과 넓이',
    questionText: '다음 그림의 원 O에서 부채꼴 AOE와 넓이가 같은 부채꼴을 고르시오.',
    imageUrl: './samples/math_sector_circle.jpg',
    imageAlt: '원 O의 중심각 분할 도형',
    choices: ['부채꼴 EOD', '부채꼴 DOC', '부채꼴 COB', '부채꼴 BOA', '부채꼴 AOC'],
    correctIndex: 1,
    coreConcept: '한 원에서 중심각의 크기가 같은 두 부채꼴의 넓이는 서로 같습니다.',
    explanation:
      '그림에서 부채꼴 AOE의 중심각의 크기는 80°입니다. 한 원에서 부채꼴의 넓이는 중심각의 크기에 정비례하므로, 중심각의 크기가 똑같이 80°인 ② 부채꼴 DOC가 부채꼴 AOE와 넓이가 같습니다. (참고: 80° + 60° + 80° + 90° + 50° = 360°)',
    autoClinicNote:
      '오답 선택 시: 중심각과 부채꼴 넓이·호의 길이 정비례 개념 확인 카드가 즉시 표시됩니다.',
  },
  {
    id: 'math-a',
    subject: '수학',
    levelBadge: '상 난이도',
    studentStep: 'Step A (내신 심화·함정)',
    unitTitle: '중1 수학 · 반원에서 호와 현의 성질 비교',
    questionText:
      '다음 그림의 반원 O에서 ∠AOB = 90°이고 ∠BOC = ∠COD일 때, 옳지 않은 것을 고르시오.',
    imageUrl: './samples/math_semicircle_chord.jpg',
    imageAlt: '반원 O에서의 호와 현 도형',
    choices: [
      '선분 AB = 2 × 선분 BC',
      '선분 BC = 선분 CD',
      '호 BC = 호 CD',
      '2 × 호 CD = 호 AB',
      '호 AB = 호 BD',
    ],
    correctIndex: 0,
    coreConcept: '호의 길이는 중심각에 정비례하지만, 현(선분)의 길이는 중심각에 정비례하지 않습니다!',
    explanation:
      '반원의 중심각 180°에서 ∠AOB = 90°이므로 나머지 ∠BOD = 90°이고, ∠BOC = ∠COD = 45°입니다. 따라서 중심각이 2배(90° = 2 × 45°)이므로 호의 길이는 2 × 호 CD = 호 AB가 성립하지만, 현(선분)의 길이는 중심각의 크기에 정비례하지 않으므로 ① ‘선분 AB = 2 × 선분 BC’는 옳지 않습니다.',
    autoClinicNote:
      '내신 최다 오답 유형! 틀린 학생에게는 3일 뒤·7일 뒤 망각 주기에 ‘호 vs 현 비례 판별’ 쌍둥이 문제가 자동 재출제됩니다.',
  },

  // 과학 (중 · 상)
  {
    id: 'sci-b',
    subject: '과학',
    levelBadge: '중 난이도',
    studentStep: 'Step B (표준 진도)',
    unitTitle: '중등 과학 · 태양·지구·달의 위치와 일식·월식',
    questionText:
      '태양, 지구, 달의 위치가 그림 (가), (나)와 같을 때 지구의 관측자가 볼 수 있는 현상으로 옳게 짝 지은 것은?',
    imageUrl: './samples/sci_eclipse_pair.jpg',
    imageAlt: '일식과 월식 천체 위치 비교 모식도',
    choices: [
      '(가) 개기일식 — (나) 개기월식',
      '(가) 개기월식 — (나) 개기일식',
      '(가) 개기일식 — (나) 부분월식',
      '(가) 개기월식 — (나) 부분일식',
      '(가) 부분일식 — (나) 부분월식',
    ],
    correctIndex: 0,
    coreConcept: '태양-달-지구 순서는 일식, 태양-지구-달 순서는 월식이 일어납니다.',
    explanation:
      '(가)는 태양-달-지구 순으로 일직선상에 놓여 있고 관측자가 달의 본그림자 안에 있으므로 태양이 완전히 가려지는 ‘개기일식’이 관측됩니다. (나)는 태양-지구-달 순으로 놓여 달 전체가 지구의 본그림자 속으로 완전히 들어갔으므로 밤 지역의 관측자에게 ‘개기월식’이 관측됩니다.',
    autoClinicNote:
      '오답 선택 시: 본그림자(개기)와 반그림자(부분) 위치 구분 도식 따라쓰기 복습이 자동 연결됩니다.',
  },
  {
    id: 'sci-a',
    subject: '과학',
    levelBadge: '상 난이도',
    studentStep: 'Step A (내신 심화)',
    unitTitle: '중등 과학 · 지구의 공전과 황도 12궁 별자리',
    questionText:
      '그림은 지구의 공전과 계절별 별자리 변화를 나타낸 것입니다. 12월 18일 밤 12시(자정)에 남쪽 하늘에서 황소자리를 관측했다면, 이때 태양 쪽에 있는 별자리는 무엇입니까?',
    imageUrl: './samples/sci_ecliptic_zodiac.jpg',
    imageAlt: '지구의 공전과 황도 12궁 별자리 입체 도식',
    choices: ['염소자리', '물병자리', '전갈자리', '궁수자리', '처녀자리'],
    correctIndex: 2,
    coreConcept: '한밤중(밤 12시) 남쪽 하늘 별자리와 태양 쪽 별자리는 태양을 사이에 두고 정반대(6개월 차이)에 위치합니다.',
    explanation:
      '밤 12시(자정) 남쪽 하늘에서 보이는 별자리는 지구에서 태양의 정반대 방향에 있는 별자리입니다. 황소자리(6월)가 자정 남쪽 하늘에서 관측되었다면 지구는 12월 위치에 있으며, 이때 지구에서 태양 너머 정반대편(12월 방향)에 위치한 별자리는 ③ 전갈자리입니다.',
    autoClinicNote:
      '천체 공간 지각이 약한 학생으로 분류되어 원장님 대시보드에 [시각 모형 코칭 추천] 알림이 표시됩니다.',
  },

  // 영어 (중 · 상)
  {
    id: 'eng-b',
    subject: '영어',
    levelBadge: '중 난이도',
    studentStep: 'Step B (표준 어법·회화)',
    unitTitle: '중1 영어 · 위치 전치사와 길 안내 의사소통',
    questionText:
      '다음 지도의 현재 위치(You are here)에서 출발하여 ‘Dream Library’로 가는 길을 가장 바르게 안내한 문장을 고르시오.',
    imageUrl: './samples/eng_town_map.jpg',
    imageAlt: 'Dream Library 길 찾기 지도 삽화',
    choices: [
      'Walk straight and turn left at the traffic light. It is next to the hospital.',
      'Walk straight and turn right at the traffic light. It is between the bank and the bakery.',
      'Walk straight and turn right at the traffic light. It is between the park and the cafe.',
      'Turn left at the traffic light. It is behind the park.',
      'It is across from the bank and next to the hospital.',
    ],
    correctIndex: 1,
    coreConcept: 'turn right at ~ (~에서 우회전하다) / between A and B (A와 B 사이에)',
    explanation:
      '지도 하단의 출발점(You are here)에서 곧장 직진(Walk straight)한 뒤 신호등에서 오른쪽으로 돌면(turn right at the traffic light), 오른쪽 블록의 은행(Bank)과 빵집(Bakery) 사이에 Dream Library가 위치해 있으므로 ②번이 정확합니다.',
    autoClinicNote:
      '오답 선택 시: 필수 위치 전치사구(between A and B / across from / next to) 영단어·구문 암기 세트가 자동 추가됩니다.',
  },
  {
    id: 'eng-a',
    subject: '영어',
    levelBadge: '상 난이도',
    studentStep: 'Step A (내신 독해 실전)',
    unitTitle: '중등 영어 · 교과서 핵심 독해 (Digital Footprints)',
    passageText:
      "Today, we all use the Internet and leave some marks on it. These marks are called digital footprints. Our browsing history, search history, emails, and tagged photos are some examples. Many digital footprints can put our personal information at risk. So, we should reduce them.\nFirst, regularly deleting old and unused accounts helps reduce your digital footprint. Second, set your social media profiles to private. Then, strangers cannot see your posts and personal details. Third, look for a lock icon near the website's address. It means the site is secure.",
    vocabNotes: [
      'digital footprint: 디지털 발자국(흔적)',
      'put ~ at risk: ~을 위험에 빠뜨리다',
      'unused: 사용하지 않는',
      'secure: 안전한',
    ],
    questionText: '윗글의 내용과 일치하지 않는 것을 고르시오.',
    choices: [
      '디지털 발자국은 인터넷을 사용하면서 남기는 흔적을 의미한다.',
      '디지털 발자국을 많이 남길수록 우리의 개인 정보를 더 안전하게 보호할 수 있다.',
      '정기적으로 사용하지 않는 오래된 계정을 삭제하면 디지털 발자국을 줄일 수 있다.',
      '소셜 미디어 프로필을 비공개로 설정하면 낯선 사람이 게시물을 볼 수 없다.',
      '웹사이트 주소 근처에 자물쇠 아이콘이 있다면 그 사이트는 안전하다는 뜻이다.',
    ],
    correctIndex: 1,
    coreConcept: '세부 내용 일치·불일치 파악 (본문 4~5번째 문장 대조)',
    explanation:
      '본문에서 “Many digital footprints can put our personal information at risk. So, we should reduce them.(많은 디지털 발자국은 우리의 개인 정보를 위험에 빠뜨릴 수 있으므로 줄여야 한다)”라고 명시하고 있습니다. 따라서 많이 남길수록 안전하다는 ②번은 글의 내용과 정반대입니다.',
    autoClinicNote:
      '독해 오답 발생 시: 지문 내 핵심 어휘(put ~ at risk, reduce, secure)가 학생 개인 오답 단어장에 즉시 등록됩니다.',
  },

  // 사회 (중 · 상)
  {
    id: 'soc-b',
    subject: '사회',
    levelBadge: '중 난이도',
    studentStep: 'Step B (표준 사례 분석)',
    unitTitle: '중등 사회 · 인권 보장과 헌법상 국민의 기본권',
    questionText:
      '다음 그림 (가), (나)에 나타난 생활 속 사례에서 보장된 국민의 기본권을 바르게 연결한 것은?',
    imageUrl: './samples/soc_fundamental_rights.jpg',
    imageAlt: '생활 속 기본권 보장 사례 (가), (나) 삽화',
    choices: [
      '(가) 평등권 — (나) 자유권',
      '(가) 청구권 — (나) 사회권',
      '(가) 참정권 — (나) 청구권',
      '(가) 청구권 — (나) 참정권',
      '(가) 참정권 — (나) 평등권',
    ],
    correctIndex: 1,
    coreConcept: '청구권(기본권 구제를 위한 수단적 권리) vs 사회권(인간다운 생활 보장 요구)',
    explanation:
      '(가) 피해를 입었을 때 국가 기관에 재판을 청구하여 권리를 구제받는 것은 다른 기본권을 지키기 위한 수단적 권리인 ‘청구권’에 해당합니다. (나) 혼자 거동이 어려운 노인이 국가로부터 기초 생활과 복지를 지원받아 인간다운 생활을 누리는 권리는 ‘사회권’에 해당합니다.',
    autoClinicNote:
      '오답 선택 시: 5대 기본권(자유권·평등권·참정권·사회권·청구권) 핵심 사례 구분 퀴즈가 주말 복습에 편성됩니다.',
  },
  {
    id: 'soc-a',
    subject: '사회',
    levelBadge: '상 난이도',
    studentStep: 'Step A (내신 빈출 합답형)',
    unitTitle: '중등 사회 · 좁은 의미의 정치와 넓은 의미의 정치',
    bogiItems: [
      'ㄱ. 국가의 정치권력을 획득하고 행사하는 활동이다.',
      'ㄴ. 아파트 주민 회의와 학급 자치 회의는 ‘좁은 의미의 정치’에 해당한다.',
      'ㄷ. 사회 구성원 간의 대립과 갈등을 조정하고 해결해 가는 과정이다.',
      'ㄹ. 대통령과 국회의원 같은 정치인들만 참여할 수 있는 활동이다.',
    ],
    questionText: '정치의 의미에 대한 옳은 설명만을 <보기>에서 있는 대로 고른 것은?',
    choices: ['ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄴ, ㄹ', 'ㄷ, ㄹ'],
    correctIndex: 1,
    coreConcept: '좁은 의미의 정치(국가 권력 관련) ⊂ 넓은 의미의 정치(모든 집단의 갈등 조정)',
    explanation:
      '정치는 국가 권력을 획득·유지·행사하는 활동(좁은 의미, ㄱ)뿐만 아니라 일상 공동체에서 이해관계를 조정하고 갈등을 해결하는 활동(넓은 의미, ㄷ)을 모두 포함합니다. ㄴ. 주민 회의와 학급 회의는 ‘넓은 의미의 정치’에 해당하며, ㄹ. 정치는 일반 시민 누구나 일상에서 참여하는 활동입니다.',
    autoClinicNote:
      '선지 함정(좁은 의미 vs 넓은 의미) 오답 시: 핵심 정의 따라쓰기 앱의 사회 개념 카드와 자동 연동됩니다.',
  },
];

const SUBJECT_TABS: Array<{ id: '수학' | '과학' | '영어' | '사회'; label: string; sub: string }> = [
  { id: '수학', label: '📐 수학', sub: '하·중·상 3단계' },
  { id: '과학', label: '🔬 과학', sub: '실험·천체 도식' },
  { id: '영어', label: '🔤 영어', sub: '회화 삽화·독해' },
  { id: '사회', label: '🌍 사회', sub: '사례 삽화·보기형' },
];

const CHOICE_CIRCLES = ['①', '②', '③', '④', '⑤'];

export const SubjectSampleQuizSection: React.FC = () => {
  const [activeSubject, setActiveSubject] = useState<'수학' | '과학' | '영어' | '사회'>('수학');
  const subjectQuestions = SAMPLE_QUESTIONS.filter((q) => q.subject === activeSubject);

  const [questionIdxInSubject, setQuestionIdxInSubject] = useState<number>(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);

  const currentQuestion = subjectQuestions[questionIdxInSubject] || subjectQuestions[0];
  const isAnswered = selectedChoice !== null;
  const isCorrect = selectedChoice === currentQuestion.correctIndex;

  const handleSubjectChange = (subj: '수학' | '과학' | '영어' | '사회') => {
    setActiveSubject(subj);
    setQuestionIdxInSubject(0);
    setSelectedChoice(null);
  };

  const handleQuestionTabChange = (idx: number) => {
    setQuestionIdxInSubject(idx);
    setSelectedChoice(null);
  };

  const handleNextQuestion = () => {
    if (questionIdxInSubject + 1 < subjectQuestions.length) {
      setQuestionIdxInSubject(questionIdxInSubject + 1);
      setSelectedChoice(null);
    } else {
      const currSubjIdx = SUBJECT_TABS.findIndex((t) => t.id === activeSubject);
      const nextSubj = SUBJECT_TABS[(currSubjIdx + 1) % SUBJECT_TABS.length].id;
      handleSubjectChange(nextSubj);
    }
  };

  return (
    <section
      id="sample-quiz"
      className="border-t border-slate-200/70 bg-slate-50 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        {/* 섹션 타이틀 */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-1.5 text-xs font-extrabold text-white sm:text-sm">
            <Touchpad className="h-4 w-4" />
            실제 학습 콘텐츠 체험 · 과목별 검증 문항
          </span>
          <h2 className="mt-5 text-[24px]/[1.46] font-extrabold tracking-tight text-slate-900 sm:text-[32px]/[1.44] lg:text-[38px]/[1.42]">
            아이들이 매일 푸는 <span className="text-indigo-600">실제 과목별 학습지</span>,
            <br />
            손가락으로 보기를 터치해 직접 풀어보세요!
          </h2>
          <p className="mt-5 text-sm leading-[1.8] text-slate-600 sm:text-base sm:leading-[1.8]">
            선명한 교과 도형·삽화와 함께 보기를 터치하는 순간 <strong>자동 채점 · 친절한 해설 · 오답 자동 처방</strong>이 즉시 작동합니다. 스마트폰과 태블릿 모두에서 깨짐 없이 선명하게 제공됩니다.
          </p>
        </div>

        {/* 1. 과목 선택 탭 (모바일 엄지 터치 최적화) */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-4 sm:gap-4">
          {SUBJECT_TABS.map((tab) => {
            const active = tab.id === activeSubject;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSubjectChange(tab.id)}
                className={`flex flex-col items-center justify-center rounded-2xl border px-4 py-4 text-center transition-all ${
                  active
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40'
                }`}
              >
                <span className="text-base font-extrabold sm:text-lg">{tab.label}</span>
                <span
                  className={`mt-1 text-xs font-semibold ${
                    active ? 'text-indigo-100' : 'text-slate-500'
                  }`}
                >
                  {tab.sub}
                </span>
              </button>
            );
          })}
        </div>

        {/* 2. 문제 카드 본체 */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-device sm:mt-8">
          {/* 상단 난이도(상·중·하) 서브 탭 바 */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-900 px-5 py-4 text-white sm:px-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-bold text-slate-400">난이도별 예제 선택:</span>
              {subjectQuestions.map((q, idx) => {
                const isCurr = idx === questionIdxInSubject;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => handleQuestionTabChange(idx)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition sm:text-sm ${
                      isCurr
                        ? 'bg-amber-400 text-slate-950 shadow-sm'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {q.levelBadge} · {q.studentStep}
                  </button>
                );
              })}
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-indigo-300">
              <BookOpen className="h-3.5 w-3.5" />
              {currentQuestion.unitTitle}
            </span>
          </div>

          {/* 문제 + 그림/지문 + 터치 선택지 영역 */}
          <div className="p-6 sm:p-9 lg:p-10">
            <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
              {/* 좌측: 문제 발문 및 선명한 교과 도형·삽화·지문 */}
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-extrabold text-indigo-700">
                    원장님 배정: {currentQuestion.levelBadge}
                  </span>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">
                    학생 화면 표시: {currentQuestion.studentStep}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-extrabold leading-[1.6] text-slate-900 sm:text-xl sm:leading-[1.6]">
                  Q. {currentQuestion.questionText}
                </h3>

                {/* 그림 이미지가 있는 문항 */}
                {currentQuestion.imageUrl && (
                  <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6">
                    <img
                      src={currentQuestion.imageUrl}
                      alt={currentQuestion.imageAlt || currentQuestion.unitTitle}
                      className="max-h-[270px] w-auto max-w-full object-contain"
                      loading="eager"
                    />
                  </div>
                )}

                {/* 영어 독해 지문이 있는 문항 */}
                {currentQuestion.passageText && (
                  <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/90 p-5 sm:p-6">
                    <span className="inline-block rounded bg-indigo-100 px-2 py-0.5 text-[11px] font-extrabold text-indigo-800">
                      READING PASSAGE
                    </span>
                    <div className="mt-3 space-y-3 text-sm font-medium leading-[1.8] text-slate-800 sm:text-[15px]">
                      {currentQuestion.passageText.split('\n').map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                    {currentQuestion.vocabNotes && (
                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-200/80 pt-3.5">
                        {currentQuestion.vocabNotes.map((v) => (
                          <span
                            key={v}
                            className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 shadow-sm"
                          >
                            {v}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* <보기> 박스가 있는 문항 */}
                {currentQuestion.bogiItems && (
                  <div className="mt-6 rounded-2xl border border-slate-300 bg-slate-50/80 p-5 sm:p-6">
                    <span className="inline-block rounded-md bg-slate-800 px-2.5 py-0.5 text-xs font-extrabold text-white">
                      &lt;보 기&gt;
                    </span>
                    <ul className="mt-3.5 space-y-2.5 text-sm font-semibold leading-[1.7] text-slate-800 sm:text-[15px]">
                      {currentQuestion.bogiItems.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* 우측: 손가락 터치형 5지선다 & 즉시 정답·해설 카드 */}
              <div className="lg:col-span-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-500 sm:text-sm">
                    <HelpCircle className="h-4 w-4 text-indigo-500" />
                    정답이라고 생각하는 보기를 터치해 보세요!
                  </span>
                  {isAnswered && (
                    <button
                      type="button"
                      onClick={() => setSelectedChoice(null)}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600 hover:bg-slate-200"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      다시 풀기
                    </button>
                  )}
                </div>

                {/* 5지선다 터치 버튼 */}
                <div className="space-y-3">
                  {currentQuestion.choices.map((choiceText, idx) => {
                    const isThisSelected = selectedChoice === idx;
                    const isThisCorrect = idx === currentQuestion.correctIndex;

                    let cardClass =
                      'border-slate-200 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/40 active:scale-[0.99]';
                    let badgeClass = 'bg-slate-100 text-slate-700';

                    if (isAnswered) {
                      if (isThisCorrect) {
                        cardClass =
                          'border-emerald-500 bg-emerald-50/90 text-emerald-950 ring-2 ring-emerald-500/20';
                        badgeClass = 'bg-emerald-600 text-white';
                      } else if (isThisSelected && !isThisCorrect) {
                        cardClass =
                          'border-rose-400 bg-rose-50/90 text-rose-950 ring-2 ring-rose-500/15';
                        badgeClass = 'bg-rose-600 text-white';
                      } else {
                        cardClass = 'border-slate-200/70 bg-slate-50/60 text-slate-400';
                        badgeClass = 'bg-slate-100 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedChoice(idx)}
                        className={`flex min-h-[56px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all sm:px-5 ${cardClass}`}
                      >
                        <div className="flex items-center gap-3.5">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold transition ${badgeClass}`}
                          >
                            {CHOICE_CIRCLES[idx]}
                          </span>
                          <span className="text-sm font-bold leading-[1.55] sm:text-[15px]">
                            {choiceText}
                          </span>
                        </div>

                        {isAnswered && isThisCorrect && (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-extrabold text-white">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            정답
                          </span>
                        )}
                        {isAnswered && isThisSelected && !isThisCorrect && (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-rose-600 px-2.5 py-1 text-[11px] font-extrabold text-white">
                            <XCircle className="h-3.5 w-3.5" />
                            선택한 보기
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* 보기 선택 시 즉시 펼쳐지는 정답·해설·자동 처방 패널 */}
                {isAnswered ? (
                  <div
                    className={`mt-6 rounded-2xl border p-5 transition-all sm:p-6 ${
                      isCorrect
                        ? 'border-emerald-200 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/40'
                        : 'border-indigo-200 bg-gradient-to-br from-rose-50/60 via-white to-indigo-50/40'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-3.5">
                      <div className="flex items-center gap-2">
                        {isCorrect ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        ) : (
                          <Lightbulb className="h-5 w-5 text-amber-500" />
                        )}
                        <span
                          className={`text-base font-extrabold ${
                            isCorrect ? 'text-emerald-800' : 'text-slate-900'
                          }`}
                        >
                          {isCorrect
                            ? `정답입니다! (${CHOICE_CIRCLES[currentQuestion.correctIndex]}번)`
                            : `아쉽네요! 정답은 ${CHOICE_CIRCLES[currentQuestion.correctIndex]}번입니다.`}
                        </span>
                      </div>
                      <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-extrabold text-indigo-800">
                        원장님 채점 시간 0초
                      </span>
                    </div>

                    <div className="mt-4 space-y-3.5 text-sm leading-[1.75] text-slate-700">
                      <div className="rounded-xl bg-amber-50/90 px-3.5 py-2.5 text-xs font-extrabold text-amber-950 sm:text-sm">
                        📌 핵심 개념: {currentQuestion.coreConcept}
                      </div>

                      <p className="font-medium text-slate-700">
                        <strong className="text-slate-900">[상세 해설]</strong>{' '}
                        {currentQuestion.explanation}
                      </p>

                      <div className="rounded-xl border border-indigo-100 bg-indigo-50/70 p-3.5 text-xs leading-[1.65] text-indigo-950">
                        <strong className="inline-flex items-center gap-1 text-indigo-700">
                          <Sparkles className="h-3.5 w-3.5" />
                          스터디펄스 자동 오답 클리닉 연동:
                        </strong>
                        <p className="mt-1 font-semibold">{currentQuestion.autoClinicNote}</p>
                      </div>
                    </div>

                    <div className="mt-5 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-slate-800 sm:text-sm"
                      >
                        다음 예제 문제 풀어보기
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-4 text-center text-xs font-semibold leading-[1.6] text-slate-500 sm:text-sm">
                    👆 위 ①~⑤ 보기 중 하나를 손가락(또는 마우스)으로 터치하시면 즉시 채점 결과와 상세 해설이 열립니다.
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
