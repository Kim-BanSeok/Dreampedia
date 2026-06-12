import { LegalDocumentScreen } from "@/components/LegalDocumentScreen";
import {
  APP_LEGAL_NAME,
  APP_VERSION,
  LEGAL_EFFECTIVE_DATE,
  LEGAL_SECTIONS,
} from "@/constants/legal";

export default function LegalScreen() {
  return (
    <LegalDocumentScreen
      title="이용 안내 및 면책"
      subtitle={`${APP_LEGAL_NAME} · 버전 ${APP_VERSION} · 시행일 ${LEGAL_EFFECTIVE_DATE}`}
      sections={LEGAL_SECTIONS}
      footerNote="앱을 이용하면 본 안내에 동의한 것으로 간주됩니다."
    />
  );
}
