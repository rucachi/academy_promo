export interface PilotLead {
  id: string;
  academyName: string;
  directorName: string;
  phone: string;
  targetGrade: string;
  mainSubjects: string;
  studentCount: string;
  memo: string;
  createdAt: string;
}

const STORAGE_KEY = 'studypulse_pilot_leads_v1';

export function getSavedLeads(): PilotLead[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function submitPilotLead(
  input: Omit<PilotLead, 'id' | 'createdAt'>,
): Promise<PilotLead> {
  const newLead: PilotLead = {
    ...input,
    id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
  };

  // 1. 로컬 저장소 저장 (데모 및 로컬 서버 운영 시 즉시 확인 가능)
  const existing = getSavedLeads();
  localStorage.setItem(STORAGE_KEY, JSON.stringify([newLead, ...existing]));

  // 2. 배포 환경 웹훅/API 연동 (환경변수 VITE_LEAD_WEBHOOK_URL 설정 시 자동 전송)
  const webhookUrl = import.meta.env.VITE_LEAD_WEBHOOK_URL as string | undefined;
  if (webhookUrl && webhookUrl.trim().length > 0) {
    try {
      await fetch(webhookUrl.trim(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLead),
      });
    } catch (err) {
      console.warn('Webhook 전송 실패 (로컬 백업 완료):', err);
    }
  }

  return newLead;
}

export function clearSavedLeads(): void {
  localStorage.removeItem(STORAGE_KEY);
}
