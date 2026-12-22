import React, { useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  Download,
  Rocket,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  clearSavedLeads,
  getSavedLeads,
  PilotLead,
  submitPilotLead,
} from '../services/leadService';

interface PilotApplicationSectionProps {
  defaultAcademyName: string;
}

export const PilotApplicationSection: React.FC<PilotApplicationSectionProps> = ({
  defaultAcademyName,
}) => {
  const [academyName, setAcademyName] = useState('');
  const [directorName, setDirectorName] = useState('');
  const [phone, setPhone] = useState('');
  const [targetGrade, setTargetGrade] = useState('초·중등 통합');
  const [mainSubjects, setMainSubjects] = useState('영어·수학 중심 일일 학습지');
  const [studentCount, setStudentCount] = useState('10~30명 규모');
  const [memo, setMemo] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<PilotLead | null>(null);

  const [adminOpen, setAdminOpen] = useState(false);
  const [savedLeads, setSavedLeads] = useState<PilotLead[]>([]);

  const openAdminModal = () => {
    setSavedLeads(getSavedLeads());
    setAdminOpen(true);
  };

  const handleExportJson = () => {
    const data = JSON.stringify(savedLeads, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `studypulse_leads_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!academyName.trim() || !phone.trim()) return;
    setSubmitting(true);
    try {
      const saved = await submitPilotLead({
        academyName: academyName.trim(),
        directorName: directorName.trim() || '원장님',
        phone: phone.trim(),
        targetGrade,
        mainSubjects,
        studentCount,
        memo: memo.trim(),
      });
      setSubmittedLead(saved);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section
        id="pilot-apply"
        className="border-t border-slate-200/70 bg-gradient-to-b from-blue-50/70 to-white py-20 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {/* 좌측 파트너 혜택 안내 */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-1.5 text-xs font-extrabold text-white sm:text-sm">
                <Rocket className="h-3.5 w-3.5" />
                초기 창립 파트너 공부방 모집
              </span>
              <h2 className="mt-5 text-[24px]/[1.46] font-extrabold tracking-tight text-slate-900 sm:text-[32px]/[1.44]">
                부담 없이 우리 공부방 학생들과
                <br />
                <span className="text-blue-600">무료 파일럿으로 먼저 경험</span>해 보세요.
              </h2>
              <p className="mt-5 text-sm leading-[1.8] text-slate-600 sm:text-base sm:leading-[1.8]">
                복잡한 초기 세팅이나 약정 부담 없이, 실제 우리 공부방 진도와 학생들에게 얼마나 잘 맞는지 직접 확인하신 뒤 결정하실 수 있습니다.
              </p>

              <div className="mt-7 space-y-4">
                <div className="flex items-start gap-3.5 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">
                      1개월 무료 파일럿 체험 제공
                    </p>
                    <p className="mt-1 text-xs leading-[1.7] text-slate-600">
                      진도별 상·중·하 일일 학습지 배정부터 고양이 순공 타이머, 학부모 실시간 모니터링 웹까지 전 기능을 무료로 체험합니다.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">
                      우리 공부방 이름·로고 맞춤 세팅 무상 지원
                    </p>
                    <p className="mt-1 text-xs leading-[1.7] text-slate-600">
                      학부모님께 공유되는 대시보드와 리포트 상단에 원장님 공부방 전용 브랜드를 깔끔하게 입혀 드립니다.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">
                      동네 내 차별화 보호 &amp; 현장 맞춤 기능 반영
                    </p>
                    <p className="mt-1 text-xs leading-[1.7] text-slate-600">
                      창립 파트너 원장님께서 현장에서 요청하시는 과목·운영 편의 기능을 최우선으로 반영해 드립니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 우측 간편 신청 폼 */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-device sm:p-9">
                {submittedLead ? (
                  <div className="py-10 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                      <Sparkles className="h-8 w-8" />
                    </div>
                    <h3 className="mt-5 text-xl font-extrabold leading-[1.45] text-slate-900 sm:text-2xl">
                      [{submittedLead.academyName}] 무료 파일럿 상담 신청이 접수되었습니다!
                    </h3>
                    <p className="mt-3 text-sm leading-[1.75] text-slate-600">
                      남겨주신 연락처({submittedLead.phone})로 빠르게 연락드려 우리 공부방 맞춤 세팅과 데모 계정을 안내해 드리겠습니다.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedLead(null);
                        setAcademyName('');
                        setDirectorName('');
                        setPhone('');
                        setMemo('');
                      }}
                      className="mt-7 rounded-xl border border-slate-200 px-5 py-3 text-xs font-bold text-slate-600 hover:bg-slate-50"
                    >
                      추가 신청서 작성하기
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="border-b border-slate-100 pb-4">
                      <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                        무료 파일럿 체험 &amp; 도입 상담 신청
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        회원가입 없이 30초면 신청이 완료됩니다.
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-extrabold text-slate-700">
                          공부방 · 교습소 · 학원명 <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={academyName}
                          onChange={(e) => setAcademyName(e.target.value)}
                          placeholder={`예: ${defaultAcademyName || '한빛수학공부방'}`}
                          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-extrabold text-slate-700">
                          원장님 성함 (선택)
                        </label>
                        <input
                          type="text"
                          value={directorName}
                          onChange={(e) => setDirectorName(e.target.value)}
                          placeholder="예: 김원장"
                          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-extrabold text-slate-700">
                          연락받으실 휴대폰 번호 <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="예: 010-1234-5678"
                          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-extrabold text-slate-700">
                          현재 원생 규모
                        </label>
                        <select
                          value={studentCount}
                          onChange={(e) => setStudentCount(e.target.value)}
                          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
                        >
                          <option>10명 미만 (초기/소수정예)</option>
                          <option>10~30명 규모</option>
                          <option>30~60명 규모</option>
                          <option>60명 이상</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-extrabold text-slate-700">
                          주요 지도 학년
                        </label>
                        <select
                          value={targetGrade}
                          onChange={(e) => setTargetGrade(e.target.value)}
                          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
                        >
                          <option>초·중등 통합</option>
                          <option>초등 전문</option>
                          <option>중등 전문</option>
                          <option>중·고등 단과/자습</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-extrabold text-slate-700">
                          주요 관심 과목 / 기능
                        </label>
                        <select
                          value={mainSubjects}
                          onChange={(e) => setMainSubjects(e.target.value)}
                          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
                        >
                          <option>영어·수학 중심 일일 학습지</option>
                          <option>중등 전 과목 내신 &amp; 영단어</option>
                          <option>순공 타이머 &amp; 자습 습관 관리</option>
                          <option>학부모 모니터링 &amp; 전체 패키지</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700">
                        공부방 운영 중 가장 해결하고 싶은 고민 (선택)
                      </label>
                      <textarea
                        rows={3}
                        value={memo}
                        onChange={(e) => setMemo(e.target.value)}
                        placeholder="예: 중1~중3 수준별 매일 숙제 채점이 너무 벅찹니다 / 아이들 자습 시간 스마트폰 통제가 필요합니다"
                        className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm leading-[1.6] text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-4 text-base font-extrabold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700 disabled:opacity-60"
                    >
                      <ShieldCheck className="h-5 w-5" />
                      {submitting ? '접수 중...' : '우리 공부방 무료 파일럿 신청하기'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8 lg:px-12">
          <div>
            <p className="text-sm font-extrabold text-slate-800">
              스터디펄스 (StudyPulse) · 초·중등 공부방 맞춤형 데일리 완전학습 솔루션
            </p>
            <p className="mt-1 text-xs text-slate-500">
              진도별 상·중·하 일일 학습지 자동화 · 스마트폰 봉인 캐릭터 타이머 · 학부모 실시간 모니터링
            </p>
          </div>

          <button
            type="button"
            onClick={openAdminModal}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-50 hover:text-slate-800"
          >
            <ClipboardList className="h-3.5 w-3.5" />
            접수 내역 확인 (관리자 미리보기)
          </button>
        </div>
      </footer>

      {/* 로컬 신청 접수 확인 모달 */}
      {adminOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  파일럿 신청 접수 내역 ({savedLeads.length}건)
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  현재 브라우저 로컬 저장소 기준이며, 배포 시 환경변수(VITE_LEAD_WEBHOOK_URL) 또는 Firebase DB로 즉시 연동됩니다.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAdminOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-6">
              {savedLeads.length === 0 ? (
                <p className="py-10 text-center text-sm text-slate-500">
                  아직 접수된 테스트 신청 내역이 없습니다. 위 신청 폼에서 테스트 입력을 해보세요!
                </p>
              ) : (
                <div className="space-y-3">
                  {savedLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-extrabold text-slate-900">
                          {lead.academyName} ({lead.directorName})
                        </span>
                        <span className="text-slate-400">
                          {new Date(lead.createdAt).toLocaleString('ko-KR')}
                        </span>
                      </div>
                      <p className="mt-1 font-bold text-blue-700">연락처: {lead.phone}</p>
                      <p className="mt-0.5 text-slate-600">
                        대상: {lead.targetGrade} · 규모: {lead.studentCount} · 관심: {lead.mainSubjects}
                      </p>
                      {lead.memo && (
                        <p className="mt-1.5 rounded-lg bg-white p-2 text-slate-700">
                          고민 메모: {lead.memo}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {savedLeads.length > 0 && (
              <div className="flex items-center justify-end gap-2 border-t border-slate-200 bg-slate-50 px-6 py-3">
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-700"
                >
                  <Download className="h-3.5 w-3.5" />
                  JSON 다운로드
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearSavedLeads();
                    setSavedLeads([]);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3.5 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  테스트 내역 비우기
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
