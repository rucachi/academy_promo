import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TheoryFrameworkSection } from './components/TheoryFrameworkSection';
import { TeacherAssignSimulator } from './components/TeacherAssignSimulator';
import { SubjectSampleQuizSection } from './components/SubjectSampleQuizSection';
import { CatTimerSimulator } from './components/CatTimerSimulator';
import { ParentReportSimulator } from './components/ParentReportSimulator';
import { MarketingBenefitSection } from './components/MarketingBenefitSection';
import { PilotApplicationSection } from './components/PilotApplicationSection';

export function App() {
  const [academyName, setAcademyName] = useState('한빛수학영어공부방');
  const [parentCheerMessage, setParentCheerMessage] = useState(
    '우리 아들 오늘도 화이팅! 집중 다 끝나고 맛있는 간식 먹자 💛',
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main>
        <HeroSection />
        <TheoryFrameworkSection />
        <TeacherAssignSimulator />
        <SubjectSampleQuizSection />
        <CatTimerSimulator
          parentCheerMessage={parentCheerMessage}
          academyName={academyName}
        />
        <ParentReportSimulator
          academyName={academyName}
          onAcademyNameChange={setAcademyName}
          parentCheerMessage={parentCheerMessage}
          onSendCheerMessage={setParentCheerMessage}
        />
        <MarketingBenefitSection academyName={academyName} />
        <PilotApplicationSection defaultAcademyName={academyName} />
      </main>
    </div>
  );
}

export default App;
