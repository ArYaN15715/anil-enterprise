import { c as createLucideIcon, j as jsxRuntimeExports, m as motion, L as Link, M as MapPin } from "./index-7PVDqxCv.js";
import { P as PropertyCard } from "./PropertyCard-B_ZKLCfg.js";
import { S as SectionWrapper, s as staggerChildVariants } from "./SectionWrapper-eeHnW-Wt.js";
import { S as Star, T as TrustBadge } from "./TrustBadge-BShJMC1F.js";
import { u as useFeaturedProperties, U as UrgencyText } from "./useProperties-wfmRKtY0.js";
import { C as CircleCheck } from "./circle-check-CiRvIszh.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode);
const WHY_CHOOSE = [
  {
    icon: "🏆",
    title: "15+ Years Experience",
    desc: "Trusted by 2,000+ Vadodara families"
  },
  {
    icon: "✅",
    title: "100% Verified Properties",
    desc: "RERA approved & clear title guaranteed"
  },
  {
    icon: "💰",
    title: "Best Market Price",
    desc: "Transparent pricing, no hidden charges"
  },
  {
    icon: "⚡",
    title: "Fast Possession",
    desc: "Ready-to-move & pre-launch options"
  }
];
function Home() {
  const { data: featured = [] } = useFeaturedProperties();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-primary",
        "data-ocid": "hero.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 bg-cover bg-center animate-ken-burns opacity-30",
              style: {
                backgroundImage: "url('/assets/generated/hero-vadodara-skyline.dim_1400x800.jpg')"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/70 to-primary/90" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, scale: 0.95 },
                    animate: { opacity: 1, scale: 1 },
                    transition: { duration: 0.5, delay: 0.1 },
                    className: "inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/40 text-secondary text-xs font-body font-semibold tracking-wider uppercase mb-8",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 fill-current" }),
                      "4.8★ Rated — Vadodara's #1 Trusted Property Partner"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl sm:text-6xl md:text-7xl font-bold text-primary-foreground leading-[1.1] tracking-tight mb-0", children: "Find Your Dream" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl sm:text-6xl md:text-7xl font-extrabold leading-[1.1] tracking-tight mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold-gradient italic", children: "Luxury Home" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl sm:text-6xl md:text-7xl font-bold text-primary-foreground leading-[1.1] tracking-tight mb-6", children: "in Vadodara." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { scaleX: 0, opacity: 0 },
                    animate: { scaleX: 1, opacity: 1 },
                    transition: { duration: 0.6, delay: 0.4, ease: [0.4, 0, 0.2, 1] },
                    className: "flex justify-center mb-6",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hero-divider-gold", "aria-hidden": "true" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-primary-foreground/75 text-base sm:text-lg tracking-wide mb-3 max-w-xl mx-auto leading-relaxed", children: "Exquisite Properties by Anil Enterprise — Verified, RERA Approved & Ready to Move." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(UrgencyText, { className: "mb-8 justify-center flex" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Link,
                    {
                      to: "/properties",
                      className: "inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-secondary text-secondary-foreground font-bold text-base hover:opacity-90 transition-smooth shadow-elevated",
                      "data-ocid": "hero.cta_button",
                      children: [
                        "Explore Featured Listings",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-5 h-5" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "https://wa.me/919898XXXXXX",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl border-2 border-primary-foreground/30 text-primary-foreground font-bold text-base hover:bg-primary-foreground/10 transition-smooth",
                      "data-ocid": "hero.whatsapp_cta",
                      children: "💬 WhatsApp Us Now"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TrustBadge, { className: "justify-center mt-8" })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/20 border border-card/30 text-primary-foreground/80 text-xs font-body tracking-wide backdrop-blur-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5 text-secondary" }),
            "Waghodia Road, Vadodara, Gujarat"
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionWrapper, { className: "py-16 bg-background", id: "properties", stagger: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          variants: staggerChildVariants,
          className: "text-center mb-10",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold uppercase tracking-widest text-accent-gold", children: "Featured Listings" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-3", children: "Premium Properties in Vadodara" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto", children: "Handpicked, RERA-approved properties with verified ownership and best market prices." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          variants: {
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } }
          },
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
          "data-ocid": "featured.properties_list",
          children: featured.slice(0, 6).map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(PropertyCard, { property: p, index: i }, p.id.toString()))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          variants: staggerChildVariants,
          className: "text-center mt-10",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/properties",
              className: "inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-smooth shadow-soft",
              "data-ocid": "featured.view_all_button",
              children: [
                "View All Properties",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
              ]
            }
          )
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionWrapper, { className: "py-16 bg-muted/30", stagger: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          variants: staggerChildVariants,
          className: "text-center mb-10",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold uppercase tracking-widest text-accent-gold", children: "Why Anil Enterprise" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl sm:text-4xl font-bold text-foreground mt-2", children: "Your Trusted Partner for Property" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",
          "data-ocid": "why_choose.list",
          children: WHY_CHOOSE.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              variants: staggerChildVariants,
              className: "glass-effect rounded-xl p-6 text-center shadow-soft",
              "data-ocid": `why_choose.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl mb-3", children: item.icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-2", children: item.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: item.desc })
              ]
            },
            item.title
          ))
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionWrapper, { className: "py-16 bg-background", stagger: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          variants: staggerChildVariants,
          className: "text-center mb-10",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold uppercase tracking-widest text-accent-gold", children: "Testimonials" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-foreground mt-2", children: "What Our Clients Say" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-3 gap-6",
          "data-ocid": "testimonials.list",
          children: [
            {
              name: "Rajesh Mehta",
              location: "Alkapuri, Vadodara",
              review: "Anil bhai helped us find our dream bungalow in 2 weeks. Honest pricing and zero hassle paperwork. Highly recommended!",
              rating: 5
            },
            {
              name: "Priya Sharma",
              location: "Karelibaug, Vadodara",
              review: "Very professional service. They showed us RERA-approved flats only. Got possession on time as promised.",
              rating: 5
            },
            {
              name: "Kiran Patel",
              location: "Waghodia Road, Vadodara",
              review: "Best real estate experience in Vadodara. Transparent deals, no hidden costs. My entire family trusts Anil Enterprise.",
              rating: 5
            }
          ].map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              variants: staggerChildVariants,
              className: "glass-effect rounded-xl p-6 shadow-soft",
              "data-ocid": `testimonial.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex mb-3", children: ["★", "★", "★", "★", "★"].slice(0, t.rating).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Star,
                  {
                    className: "w-4 h-4 fill-secondary text-secondary"
                  },
                  `${t.name}-${s}-star`
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground leading-relaxed mb-4", children: [
                  '"',
                  t.review,
                  '"'
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-foreground text-sm", children: t.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t.location })
                ] })
              ]
            },
            t.name
          ))
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionWrapper, { className: "py-16 bg-primary", id: "contact-cta", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-10 h-10 text-secondary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-4", children: [
        "Ready to Find Your",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent-gold", children: "Perfect Home?" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 mb-8 text-lg", children: "Connect with our experts via WhatsApp for instant property guidance — no obligation, no spam." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "https://wa.me/919898XXXXXX?text=Hi%20Anil%20Enterprise%2C%20I%20want%20to%20discuss%20properties%20in%20Vadodara.",
          target: "_blank",
          rel: "noopener noreferrer",
          className: "inline-flex items-center gap-2 px-10 py-4 rounded-xl text-white font-bold text-lg shadow-elevated hover:opacity-90 transition-smooth",
          style: { backgroundColor: "#25D366" },
          "data-ocid": "cta.whatsapp_button",
          children: "💬 Chat on WhatsApp Now"
        }
      )
    ] }) })
  ] });
}
export {
  Home as default
};
