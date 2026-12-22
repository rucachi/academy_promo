import React from 'react';
import { Award, FileText, Megaphone, TrendingUp } from 'lucide-react';

interface MarketingBenefitSectionProps {
  academyName: string;
}

export const MarketingBenefitSection: React.FC<MarketingBenefitSectionProps> = ({
  academyName,
}) => {
  const displayAcademy = academyName.trim() || '우리공부방';

  return (
    <section className="border-t border-slate-200/70 bg-slate-900 py-16 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3.5 py-1 text-xs font-extrabold text-amber-300">
            <Megaphone className="h-3.5 w-3.5" />
            도입 즉시 학원 홍보 무기가 됩니다
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
            대형 프랜차이즈 가맹비 없이도
            <br />
            <span className="text-amber-300">‘데이터로 관리하는 프리미엄 공부방’</span> 브랜드를 갖게 됩니다.
          </h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            솔루션만 드리지 않습니다. 원장님이 동네 학부모님께 바로 자랑하실 수 있는 홍보 키트까지 함께 지원합니다.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-800/60 p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/20 text-amber-300">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-extrabold">
              출입문·상담실 부착용 인증 포스터 제공
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              <strong className="text-white">
                “[{displayAcademy}]은 스마트폰 봉인 순공 측정 및 상·중·하 맞춤 학습 데이터 관리 교육원입니다”
              </strong>{' '}
              인증 배너·포스터 템플릿을 무상 제공합니다.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-800/60 p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-400/20 text-blue-300">
              <TrendingUp className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-extrabold">
              신규 학부모 상담 등록률 대폭 상승
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              상담 오신 어머님께 말로만 “꼼꼼히 봐드립니다” 하는 대신, 실제 발송되는 주간 취약점 처방 리포트 샘플을 보여드리면 그 자리에서 등록이 결정됩니다.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-800/60 p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/20 text-emerald-300">
              <FileText className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-extrabold">
              블로그·맘카페 홍보 안내문 템플릿 지원
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              원장님이 학원 블로그나 학부모 공지방에 그대로 복사해 올리실 수 있는 ‘스마트 데일리 학습 시스템 도입 안내문’과 카드뉴스 양식을 함께 드립니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
