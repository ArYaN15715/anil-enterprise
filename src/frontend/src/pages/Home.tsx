import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, MapPin, Star } from "lucide-react";
import { motion } from "motion/react";
import { PropertyCard } from "../components/PropertyCard";
import {
  SectionWrapper,
  staggerChildVariants,
} from "../components/SectionWrapper";
import { TrustBadge } from "../components/TrustBadge";
import { UrgencyText } from "../components/UrgencyText";
import { useFeaturedProperties } from "../hooks/useProperties";

const WHY_CHOOSE = [
  {
    icon: "🏆",
    title: "15+ Years Experience",
    desc: "Trusted by 2,000+ Vadodara families",
  },
  {
    icon: "✅",
    title: "100% Verified Properties",
    desc: "RERA approved & clear title guaranteed",
  },
  {
    icon: "💰",
    title: "Best Market Price",
    desc: "Transparent pricing, no hidden charges",
  },
  {
    icon: "⚡",
    title: "Fast Possession",
    desc: "Ready-to-move & pre-launch options",
  },
];

export default function Home() {
  const { data: featured = [] } = useFeaturedProperties();

  return (
    <>
      {/* Hero */}
      <section
        className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-primary"
        data-ocid="hero.section"
      >
        {/* Ken Burns BG */}
        <div
          className="absolute inset-0 bg-cover bg-center animate-ken-burns opacity-30"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-vadodara-skyline.dim_1400x800.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/70 to-primary/90" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/40 text-secondary text-xs font-body font-semibold tracking-wider uppercase mb-8"
            >
              <Star className="w-3.5 h-3.5 fill-current" />
              4.8★ Rated — Vadodara's #1 Trusted Property Partner
            </motion.div>

            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-primary-foreground leading-[1.1] tracking-tight mb-0">
              Find Your Dream
            </h1>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold leading-[1.1] tracking-tight mb-2">
              <span className="text-gold-gradient italic">Luxury Home</span>
            </h1>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-primary-foreground leading-[1.1] tracking-tight mb-6">
              in Vadodara.
            </h1>

            {/* Gold decorative divider */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="flex justify-center mb-6"
            >
              <span className="hero-divider-gold" aria-hidden="true" />
            </motion.div>

            <p className="font-body text-primary-foreground/75 text-base sm:text-lg tracking-wide mb-3 max-w-xl mx-auto leading-relaxed">
              Exquisite Properties by Anil Enterprise — Verified, RERA Approved
              &amp; Ready to Move.
            </p>

            <UrgencyText className="mb-8 justify-center flex" />

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/properties"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-secondary text-secondary-foreground font-bold text-base hover:opacity-90 transition-smooth shadow-elevated"
                data-ocid="hero.cta_button"
              >
                Explore Featured Listings
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="https://wa.me/919898XXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl border-2 border-primary-foreground/30 text-primary-foreground font-bold text-base hover:bg-primary-foreground/10 transition-smooth"
                data-ocid="hero.whatsapp_cta"
              >
                💬 WhatsApp Us Now
              </a>
            </div>

            <TrustBadge className="justify-center mt-8" />
          </motion.div>
        </div>

        {/* Location chip */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/20 border border-card/30 text-primary-foreground/80 text-xs font-body tracking-wide backdrop-blur-sm">
          <MapPin className="w-3.5 h-3.5 text-secondary" />
          Waghodia Road, Vadodara, Gujarat
        </div>
      </section>

      {/* Featured Properties */}
      <SectionWrapper className="py-16 bg-background" id="properties" stagger>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={staggerChildVariants}
            className="text-center mb-10"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-accent-gold">
              Featured Listings
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-3">
              Premium Properties in Vadodara
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Handpicked, RERA-approved properties with verified ownership and
              best market prices.
            </p>
          </motion.div>

          <motion.div
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="featured.properties_list"
          >
            {featured.slice(0, 6).map((p, i) => (
              <PropertyCard key={p.id.toString()} property={p} index={i} />
            ))}
          </motion.div>

          <motion.div
            variants={staggerChildVariants}
            className="text-center mt-10"
          >
            <Link
              to="/properties"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-smooth shadow-soft"
              data-ocid="featured.view_all_button"
            >
              View All Properties
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Why Choose Us */}
      <SectionWrapper className="py-16 bg-muted/30" stagger>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={staggerChildVariants}
            className="text-center mb-10"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-accent-gold">
              Why Anil Enterprise
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2">
              Your Trusted Partner for Property
            </h2>
          </motion.div>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            data-ocid="why_choose.list"
          >
            {WHY_CHOOSE.map((item, i) => (
              <motion.div
                key={item.title}
                variants={staggerChildVariants}
                className="glass-effect rounded-xl p-6 text-center shadow-soft"
                data-ocid={`why_choose.item.${i + 1}`}
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Testimonials */}
      <SectionWrapper className="py-16 bg-background" stagger>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={staggerChildVariants}
            className="text-center mb-10"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-accent-gold">
              Testimonials
            </span>
            <h2 className="font-display text-3xl font-bold text-foreground mt-2">
              What Our Clients Say
            </h2>
          </motion.div>
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-6"
            data-ocid="testimonials.list"
          >
            {[
              {
                name: "Rajesh Mehta",
                location: "Alkapuri, Vadodara",
                review:
                  "Anil bhai helped us find our dream bungalow in 2 weeks. Honest pricing and zero hassle paperwork. Highly recommended!",
                rating: 5,
              },
              {
                name: "Priya Sharma",
                location: "Karelibaug, Vadodara",
                review:
                  "Very professional service. They showed us RERA-approved flats only. Got possession on time as promised.",
                rating: 5,
              },
              {
                name: "Kiran Patel",
                location: "Waghodia Road, Vadodara",
                review:
                  "Best real estate experience in Vadodara. Transparent deals, no hidden costs. My entire family trusts Anil Enterprise.",
                rating: 5,
              },
            ].map((t, i) => (
              <motion.div
                key={t.name}
                variants={staggerChildVariants}
                className="glass-effect rounded-xl p-6 shadow-soft"
                data-ocid={`testimonial.item.${i + 1}`}
              >
                <div className="flex mb-3">
                  {["★", "★", "★", "★", "★"].slice(0, t.rating).map((s) => (
                    <Star
                      key={`${t.name}-${s}-star`}
                      className="w-4 h-4 fill-secondary text-secondary"
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  "{t.review}"
                </p>
                <div>
                  <div className="font-semibold text-foreground text-sm">
                    {t.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {t.location}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* CTA Banner */}
      <SectionWrapper className="py-16 bg-primary" id="contact-cta">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex justify-center mb-4">
            <CheckCircle2 className="w-10 h-10 text-secondary" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Find Your{" "}
            <span className="text-accent-gold">Perfect Home?</span>
          </h2>
          <p className="text-primary-foreground/80 mb-8 text-lg">
            Connect with our experts via WhatsApp for instant property guidance
            — no obligation, no spam.
          </p>
          <a
            href="https://wa.me/919898XXXXXX?text=Hi%20Anil%20Enterprise%2C%20I%20want%20to%20discuss%20properties%20in%20Vadodara."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-xl text-white font-bold text-lg shadow-elevated hover:opacity-90 transition-smooth"
            style={{ backgroundColor: "#25D366" }}
            data-ocid="cta.whatsapp_button"
          >
            💬 Chat on WhatsApp Now
          </a>
        </div>
      </SectionWrapper>
    </>
  );
}
