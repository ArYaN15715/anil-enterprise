import { Award, ShieldCheck, Star } from "lucide-react";
import { motion } from "motion/react";

interface BadgeItem {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const BADGES: BadgeItem[] = [
  {
    icon: <Star className="w-3.5 h-3.5 fill-current" />,
    label: "Google Rating",
    value: "4.8★",
  },
  {
    icon: <ShieldCheck className="w-3.5 h-3.5" />,
    label: "Verified",
    value: "100% Verified",
  },
  {
    icon: <Award className="w-3.5 h-3.5" />,
    label: "Experience",
    value: "15+ Years",
  },
];

interface TrustBadgeProps {
  className?: string;
  compact?: boolean;
}

export function TrustBadge({
  className = "",
  compact = false,
}: TrustBadgeProps) {
  return (
    <div
      className={`flex flex-wrap gap-2 ${className}`}
      data-ocid="trust.badges"
    >
      {BADGES.map((badge, i) => (
        <motion.div
          key={badge.label}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1, duration: 0.4 }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold glass-effect shadow-subtle"
          style={{
            borderColor: "oklch(var(--secondary) / 0.4)",
            color: "oklch(var(--secondary))",
          }}
        >
          <span className="text-accent-gold">{badge.icon}</span>
          {!compact && (
            <span className="text-muted-foreground text-xs">
              {badge.label}:
            </span>
          )}
          <span>{badge.value}</span>
        </motion.div>
      ))}
    </div>
  );
}
