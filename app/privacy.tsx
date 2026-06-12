import { LegalDocumentScreen } from "@/components/LegalDocumentScreen";
import {
  APP_LEGAL_NAME,
  APP_VERSION,
  LEGAL_EFFECTIVE_DATE,
  PRIVACY_SECTIONS,
} from "@/constants/legal";

export default function PrivacyScreen() {
  return (
    <LegalDocumentScreen
      title="개인정보처리방침"
      subtitle={`${APP_LEGAL_NAME} · 버전 ${APP_VERSION} · 시행일 ${LEGAL_EFFECTIVE_DATE}`}
      sections={PRIVACY_SECTIONS}
      footerNote="본 방침은 앱 내 및 웹에서 동일하게 적용됩니다."
    />
  );
}
