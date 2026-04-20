import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const URGENCY_STRINGS = [
  "🔥 12 लोग अभी देख रहे हैं",
  "⏰ सिर्फ 2 यूनिट बची हैं",
  "✅ Verified Property",
  "🏆 RERA Approved",
  "📞 तुरंत संपर्क करें",
];

interface UrgencyTextProps {
  className?: string;
  strings?: string[];
}

export function UrgencyText({
  className = "",
  strings = URGENCY_STRINGS,
}: UrgencyTextProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % strings.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [strings.length]);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      data-ocid="urgency.text"
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="block text-sm font-semibold text-accent-gold"
        >
          {strings[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
