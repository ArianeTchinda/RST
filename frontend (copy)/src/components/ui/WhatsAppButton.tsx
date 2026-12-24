import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const whatsappNumber = "237699743283"; // Update if there's a specific WhatsApp number
  const message = encodeURIComponent("Bonjour REA Système Technology, je souhaiterais obtenir plus d'informations sur vos services.");

  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-elevated transition-transform hover:scale-110 hover:shadow-2xl"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
