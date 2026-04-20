import { Clock, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { SiWhatsapp } from "react-icons/si";
import {
  SectionWrapper,
  staggerChildVariants,
} from "../components/SectionWrapper";

const WHATSAPP_NUMBER = "919898XXXXXX";

export default function Contact() {
  const whatsappMsg = encodeURIComponent(
    "Hi Anil Enterprise, I need help finding a property in Vadodara. Please guide me.",
  );

  return (
    <div className="bg-background" data-ocid="contact.page">
      {/* Header */}
      <div className="bg-primary py-16 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-primary-foreground mb-3">
            Contact <span className="text-accent-gold">Us</span>
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-lg mx-auto">
            Reach us via WhatsApp or call — we typically respond within 5
            minutes.
          </p>
        </motion.div>
      </div>

      <SectionWrapper className="py-16" stagger>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-10">
          {/* Contact info */}
          <motion.div variants={staggerChildVariants} className="space-y-6">
            <h2 className="font-display text-2xl font-bold text-foreground">
              Get in Touch
            </h2>
            <p className="text-muted-foreground">
              Whether you're buying, selling, or just exploring — our experts
              are ready to help you make the right decision.
            </p>

            {[
              {
                icon: <MapPin className="w-5 h-5 text-accent-gold" />,
                label: "Office",
                value: "Waghodia Road, Vadodara, Gujarat 390019",
              },
              {
                icon: <Phone className="w-5 h-5 text-accent-gold" />,
                label: "Phone",
                value: "+91 98XXXXXXXX",
                href: "tel:+919898XXXXXX",
              },
              {
                icon: <Clock className="w-5 h-5 text-accent-gold" />,
                label: "Hours",
                value: "Mon–Sat: 9:00 AM – 7:00 PM",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex gap-4 items-start glass-effect rounded-xl p-4 shadow-subtle"
              >
                <div className="flex-shrink-0 mt-0.5">{item.icon}</div>
                <div>
                  <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-0.5">
                    {item.label}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-foreground font-medium hover:text-accent-gold transition-colors"
                      data-ocid="contact.phone_link"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <div className="text-foreground font-medium">
                      {item.value}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          {/* CTA card */}
          <motion.div
            variants={staggerChildVariants}
            className="glass-effect rounded-2xl p-8 shadow-elevated flex flex-col items-center justify-center text-center space-y-6"
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "#25D366" }}
            >
              <SiWhatsapp className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                Chat on WhatsApp
              </h3>
              <p className="text-muted-foreground text-sm">
                Send us your requirements — location, budget, BHK — and we'll
                share matching properties instantly.
              </p>
            </div>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-white font-bold text-lg hover:opacity-90 transition-smooth shadow-elevated"
              style={{ backgroundColor: "#25D366" }}
              data-ocid="contact.whatsapp_button"
            >
              <SiWhatsapp className="w-6 h-6" />
              Start WhatsApp Chat
            </a>
            <p className="text-xs text-muted-foreground">
              🔒 Your details are never shared with third parties
            </p>

            <div className="w-full pt-2 border-t border-border">
              <a
                href="tel:+919898XXXXXX"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:opacity-90 transition-smooth"
                data-ocid="contact.call_button"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Map placeholder */}
      <SectionWrapper className="pb-16 bg-muted/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div
            className="rounded-2xl overflow-hidden shadow-elevated border border-border h-64 flex items-center justify-center bg-muted"
            data-ocid="contact.map"
          >
            <div className="text-center">
              <MapPin className="w-10 h-10 text-accent-gold mx-auto mb-3" />
              <div className="font-display font-semibold text-foreground">
                Anil Enterprise
              </div>
              <div className="text-sm text-muted-foreground">
                Waghodia Road, Vadodara, Gujarat
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
