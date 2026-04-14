import { FaWhatsapp } from "react-icons/fa";
import { useTranslation } from "../../hooks/use-translation";

export default function WhatsAppButton() {
  const { t } = useTranslation();

  return (
    <a
      href="https://wa.me/923001234567"
      target="_blank"
      rel="noreferrer"
      data-ocid="whatsapp-btn"
      aria-label={t("whatsapp_chat")}
      className="fixed bottom-6 end-6 z-50 w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-smooth hover:scale-110 active:scale-95"
    >
      <FaWhatsapp className="w-7 h-7" />
    </a>
  );
}
