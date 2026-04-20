import { motion } from "motion/react";
import { SiWhatsapp } from "react-icons/si";

const WHATSAPP_NUMBER = "919898XXXXXX";
const WHATSAPP_MSG = encodeURIComponent(
  "Hi Anil Enterprise, I'm looking for a property in Vadodara. Can you help me?",
);

export function FloatingWhatsApp() {
  return (
    <div
      className="fixed bottom-6 right-6 z-50 hidden md:flex"
      data-ocid="floating.whatsapp"
    >
      {/* Pulse rings */}
      <span
        className="absolute inset-0 rounded-full animate-ping opacity-30"
        style={{ backgroundColor: "#25D366" }}
      />
      <motion.a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
        target="_blank"
        rel="noopener noreferrer"
        animate={{ opacity: [0.85, 1, 0.85] }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-14 h-14 rounded-full flex items-center justify-center text-white shadow-elevated"
        style={{ backgroundColor: "#25D366" }}
        aria-label="Chat on WhatsApp"
        data-ocid="floating.whatsapp_button"
      >
        <SiWhatsapp className="w-7 h-7" />
      </motion.a>
    </div>
  );
}
