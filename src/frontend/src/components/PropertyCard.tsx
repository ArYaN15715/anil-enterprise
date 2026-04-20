import { Link } from "@tanstack/react-router";
import { BedDouble, MapPin, Maximize2, Phone } from "lucide-react";
import { motion } from "motion/react";
import type { Property } from "../types/property";
import { UrgencyText } from "./UrgencyText";

const WHATSAPP_NUMBER = "919898XXXXXX";

const TAG_STYLES: Record<string, string> = {
  "Hot Deal": "bg-red-500 text-white",
  "New Launch": "bg-green-600 text-white",
  "Ready to Move": "bg-blue-600 text-white",
  Verified: "bg-primary text-primary-foreground",
  "RERA Approved": "bg-primary text-primary-foreground",
  Exclusive: "bg-purple-600 text-white",
  "Ultra Luxury": "bg-amber-600 text-white",
};

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  const primaryTag = property.tags[0];
  const tagStyle = TAG_STYLES[primaryTag] ?? "bg-muted text-foreground";

  const whatsappMsg = encodeURIComponent(
    `Hi Anil Enterprise, I'm interested in "${property.title}" at ${property.priceDisplay}. Please share more details.`,
  );

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 28 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, delay: index * 0.08 },
        },
      }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group rounded-xl overflow-hidden bg-card shadow-soft border border-border hover:shadow-elevated transition-shadow duration-300"
      data-ocid={`property.item.${index + 1}`}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={property.heroImage}
          alt={property.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "/assets/images/placeholder.svg";
          }}
        />
        {/* Tag */}
        <span
          className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full shadow-sm ${tagStyle}`}
        >
          {primaryTag}
        </span>
        {/* Viewing count */}
        {property.viewingCount > 5n && (
          <span className="absolute top-3 right-3 text-xs font-semibold bg-black/60 text-white px-2 py-0.5 rounded-full backdrop-blur-sm">
            👁 {property.viewingCount.toString()} देख रहे हैं
          </span>
        )}
        {/* Units left badge */}
        {property.unitsLeft <= 3n && (
          <span className="absolute bottom-3 left-3 text-xs font-bold bg-red-500/90 text-white px-2 py-0.5 rounded-full backdrop-blur-sm">
            ⚡ सिर्फ {property.unitsLeft.toString()} बाकी!
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-display font-semibold text-foreground text-base leading-snug line-clamp-2 group-hover:text-accent-gold transition-colors duration-200">
            {property.title}
          </h3>
          <div className="flex items-center gap-1 mt-1 text-muted-foreground text-xs">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">{property.location}</span>
          </div>
        </div>

        {/* Price */}
        <div>
          <div className="text-xl font-bold text-accent-gold font-display">
            {property.priceDisplay}
          </div>
          <div className="text-xs text-muted-foreground">
            EMI ~₹{(Number(property.emiPerMonth) / 1000).toFixed(1)}K/mo
          </div>
        </div>

        {/* Details row */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          {property.bhk !== "NA" && (
            <span className="flex items-center gap-1">
              <BedDouble className="w-3.5 h-3.5" />
              {property.bhk}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Maximize2 className="w-3.5 h-3.5" />
            {property.sqft.toString()} sq.ft
          </span>
          <span className="bg-muted text-muted-foreground px-2 py-0.5 rounded text-xs">
            {property.propertyType}
          </span>
        </div>

        <UrgencyText className="h-5" />

        {/* Actions */}
        <div className="flex gap-2 pt-1">
          <Link
            to="/properties/$id"
            params={{ id: property.id.toString() }}
            className="flex-1 text-center text-sm font-semibold py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-smooth"
            data-ocid={`property.view_button.${index + 1}`}
          >
            View Details
          </Link>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 rounded-lg border border-green-500 text-green-600 text-sm font-semibold hover:bg-green-50 transition-smooth flex items-center gap-1"
            data-ocid={`property.whatsapp_button.${index + 1}`}
          >
            <Phone className="w-3.5 h-3.5" />
            WhatsApp
          </a>
        </div>
      </div>
    </motion.div>
  );
}
