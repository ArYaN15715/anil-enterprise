import { Phone } from "lucide-react";
import { motion } from "motion/react";
import { SiWhatsapp } from "react-icons/si";

const PHONE_NUMBER = "+919898XXXXXX";
const WHATSAPP_NUMBER = "919898XXXXXX";
const WHATSAPP_MSG = encodeURIComponent(
  "Hi Anil Enterprise, I'm looking for a property in Vadodara. Can you help me?",
);

export function MobileBottomBar() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden h-14 shadow-elevated"
      data-ocid="mobile.bottom_bar"
    >
      {/* Call */}
      <a
        href={`tel:${PHONE_NUMBER}`}
        className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground font-bold text-sm active:opacity-90"
        data-ocid="mobile.call_button"
      >
        <Phone className="w-5 h-5" />
        <span>📞 Call Now</span>
      </a>

      {/* Divider */}
      <div className="w-px bg-white/30" />

      {/* WhatsApp */}
      <motion.a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
        target="_blank"
        rel="noopener noreferrer"
        animate={{
          boxShadow: [
            "0 0 0 0 rgba(37,211,102,0)",
            "0 0 0 8px rgba(37,211,102,0.3)",
            "0 0 0 0 rgba(37,211,102,0)",
          ],
        }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="flex-1 flex items-center justify-center gap-2 text-white font-bold text-sm active:opacity-90"
        style={{ backgroundColor: "#25D366" }}
        data-ocid="mobile.whatsapp_button"
      >
        <SiWhatsapp className="w-5 h-5" />
        <span>💬 WhatsApp</span>
      </motion.a>
    </div>
  );
}
