import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  BedDouble,
  CheckCircle2,
  MapPin,
  Maximize2,
  Phone,
} from "lucide-react";
import { motion } from "motion/react";
import { SiWhatsapp } from "react-icons/si";
import { UrgencyText } from "../components/UrgencyText";
import { Skeleton } from "../components/ui/skeleton";
import { usePropertyById } from "../hooks/useProperties";

const WHATSAPP_NUMBER = "919898XXXXXX";

export default function PropertyDetail() {
  const { id } = useParams({ from: "/properties/$id" });
  const { data: property, isLoading } = usePropertyById(
    id ? BigInt(id) : undefined,
  );

  if (isLoading) {
    return (
      <div
        className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-6"
        data-ocid="property_detail.loading_state"
      >
        <Skeleton className="h-72 w-full rounded-xl" />
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-4 w-1/3" />
      </div>
    );
  }

  if (!property) {
    return (
      <div
        className="max-w-5xl mx-auto px-4 sm:px-6 py-20 text-center"
        data-ocid="property_detail.error_state"
      >
        <div className="text-5xl mb-4">🏚️</div>
        <h2 className="font-display text-2xl font-bold text-foreground mb-2">
          Property Not Found
        </h2>
        <p className="text-muted-foreground mb-6">
          This listing may have been sold or removed.
        </p>
        <Link
          to="/properties"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-smooth"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Listings
        </Link>
      </div>
    );
  }

  const whatsappMsg = encodeURIComponent(
    `Hi Anil Enterprise, I'm interested in "${property.title}" at ${property.priceDisplay}. Please share more details.`,
  );

  return (
    <div className="bg-background" data-ocid="property_detail.page">
      {/* Back */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6">
        <Link
          to="/properties"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          data-ocid="property_detail.back_link"
        >
          <ArrowLeft className="w-4 h-4" />
          All Properties
        </Link>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 grid md:grid-cols-3 gap-8">
        {/* Left: Images + Details */}
        <div className="md:col-span-2 space-y-6">
          {/* Hero image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative rounded-2xl overflow-hidden aspect-video bg-muted"
          >
            <img
              src={property.heroImage}
              alt={property.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "/assets/images/placeholder.svg";
              }}
            />
            {property.tags.map((tag) => (
              <span
                key={tag}
                className="absolute top-4 left-4 bg-secondary text-secondary-foreground text-xs font-bold px-2.5 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* Info */}
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">
              {property.title}
            </h1>
            <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-4">
              <MapPin className="w-4 h-4 text-accent-gold" />
              {property.location}
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
              {property.bhk !== "NA" && (
                <span className="flex items-center gap-1.5">
                  <BedDouble className="w-4 h-4" /> {property.bhk}
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <Maximize2 className="w-4 h-4" /> {property.sqft.toString()}{" "}
                sq.ft
              </span>
              <span className="bg-muted px-3 py-1 rounded-full">
                {property.propertyType}
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              {property.description}
            </p>
          </div>

          {/* Amenities */}
          {property.amenities.length > 0 && (
            <div>
              <h2 className="font-display font-semibold text-foreground mb-3">
                Amenities
              </h2>
              <div className="flex flex-wrap gap-2">
                {property.amenities.map((a) => (
                  <span
                    key={a}
                    className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full bg-muted text-muted-foreground border border-border"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent-gold" />
                    {a}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Sticky CTA */}
        <div className="md:col-span-1">
          <div className="sticky top-24 glass-effect rounded-2xl p-6 shadow-elevated space-y-4">
            <div>
              <div className="text-3xl font-display font-bold text-accent-gold">
                {property.priceDisplay}
              </div>
              <div className="text-sm text-muted-foreground">
                EMI ~₹{(Number(property.emiPerMonth) / 1000).toFixed(1)}K/month
              </div>
            </div>

            <UrgencyText />

            {property.unitsLeft <= 3n && (
              <div className="flex items-center gap-2 text-sm font-semibold text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                ⚡ सिर्फ {property.unitsLeft.toString()} यूनिट बची हैं
              </div>
            )}

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white font-bold text-base hover:opacity-90 transition-smooth"
              style={{ backgroundColor: "#25D366" }}
              data-ocid="property_detail.whatsapp_button"
            >
              <SiWhatsapp className="w-5 h-5" />
              WhatsApp for Details
            </a>

            <a
              href="tel:+919898XXXXXX"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-base hover:opacity-90 transition-smooth"
              data-ocid="property_detail.call_button"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>

            <p className="text-xs text-muted-foreground text-center">
              Free consultation — no obligation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
