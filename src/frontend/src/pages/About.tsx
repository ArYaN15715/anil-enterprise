import { Link } from "@tanstack/react-router";
import { Award, CheckCircle2, MapPin, Users } from "lucide-react";
import { motion } from "motion/react";
import {
  SectionWrapper,
  staggerChildVariants,
} from "../components/SectionWrapper";
import { TrustBadge } from "../components/TrustBadge";

const MILESTONES = [
  { year: "2009", event: "Anil Enterprise founded on Waghodia Road, Vadodara" },
  { year: "2014", event: "Crossed 500+ happy families" },
  { year: "2018", event: "RERA-certified agency — 100% compliant listings" },
  { year: "2022", event: "4.8★ rating on Google with 200+ reviews" },
  { year: "2024", event: "2,000+ verified property deals closed" },
];

export default function About() {
  return (
    <div className="bg-background" data-ocid="about.page">
      {/* Header */}
      <div className="bg-primary py-16 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-primary-foreground mb-4">
            About <span className="text-accent-gold">Anil Enterprise</span>
          </h1>
          <p className="text-primary-foreground/80 max-w-xl mx-auto text-lg">
            Vadodara's most trusted property partner — honest deals, verified
            properties, since 2009.
          </p>
          <TrustBadge className="justify-center mt-6" />
        </motion.div>
      </div>

      {/* Story */}
      <SectionWrapper className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-accent-gold">
              Our Story
            </span>
            <h2 className="font-display text-3xl font-bold text-foreground mt-2 mb-4">
              15 Years of Honest Property Deals
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Founded in 2009 by Anil Patel on Waghodia Road, Anil Enterprise
              was built on a single promise — transparent, honest property
              transactions with zero hidden surprises.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Today we are Vadodara's go-to real estate agency for bungalows,
              apartments, plots and commercial properties — with over 2,000
              families served and a 4.8★ Google rating.
            </p>
          </div>
          <div className="glass-effect rounded-2xl p-6 shadow-elevated space-y-4">
            {[
              {
                icon: <Users className="w-5 h-5 text-accent-gold" />,
                label: "Families Served",
                value: "2,000+",
              },
              {
                icon: <Award className="w-5 h-5 text-accent-gold" />,
                label: "Years of Experience",
                value: "15+",
              },
              {
                icon: <CheckCircle2 className="w-5 h-5 text-accent-gold" />,
                label: "Verified Properties",
                value: "500+",
              },
              {
                icon: <MapPin className="w-5 h-5 text-accent-gold" />,
                label: "Locations Covered",
                value: "Vadodara-wide",
              },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                {stat.icon}
                <div>
                  <div className="font-display font-bold text-foreground text-lg">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Timeline */}
      <SectionWrapper className="py-16 bg-muted/30" stagger>
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={staggerChildVariants}
            className="text-center mb-10"
          >
            <h2 className="font-display text-3xl font-bold text-foreground">
              Our Journey
            </h2>
          </motion.div>
          <div className="space-y-6 relative before:absolute before:left-[1.25rem] before:top-0 before:h-full before:w-0.5 before:bg-border">
            {MILESTONES.map((m, i) => (
              <motion.div
                key={m.year}
                variants={staggerChildVariants}
                className="flex gap-6 pl-12 relative"
                data-ocid={`about.milestone.${i + 1}`}
              >
                <div className="absolute left-0 top-0.5 w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {m.year.slice(2)}
                </div>
                <div className="glass-effect rounded-xl px-4 py-3 shadow-subtle flex-1">
                  <div className="text-xs font-bold text-accent-gold mb-1">
                    {m.year}
                  </div>
                  <div className="text-sm text-foreground">{m.event}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper className="py-16 bg-primary text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-3xl font-bold text-primary-foreground mb-4">
            Ready to Work With Us?
          </h2>
          <p className="text-primary-foreground/80 mb-8">
            Browse our verified listings or contact us directly — we respond
            within minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/properties"
              className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-secondary text-secondary-foreground font-bold hover:opacity-90 transition-smooth"
              data-ocid="about.view_properties_button"
            >
              Browse Properties
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-3 rounded-xl border-2 border-primary-foreground/30 text-primary-foreground font-bold hover:bg-primary-foreground/10 transition-smooth"
              data-ocid="about.contact_button"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
