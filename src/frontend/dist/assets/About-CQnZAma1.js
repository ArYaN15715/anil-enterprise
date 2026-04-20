import { c as createLucideIcon, j as jsxRuntimeExports, m as motion, M as MapPin, L as Link } from "./index-7PVDqxCv.js";
import { S as SectionWrapper, s as staggerChildVariants } from "./SectionWrapper-eeHnW-Wt.js";
import { T as TrustBadge, A as Award } from "./TrustBadge-BShJMC1F.js";
import { C as CircleCheck } from "./circle-check-CiRvIszh.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode);
const MILESTONES = [
  { year: "2009", event: "Anil Enterprise founded on Waghodia Road, Vadodara" },
  { year: "2014", event: "Crossed 500+ happy families" },
  { year: "2018", event: "RERA-certified agency — 100% compliant listings" },
  { year: "2022", event: "4.8★ rating on Google with 200+ reviews" },
  { year: "2024", event: "2,000+ verified property deals closed" }
];
function About() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background", "data-ocid": "about.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-primary py-16 px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-4xl sm:text-5xl font-bold text-primary-foreground mb-4", children: [
            "About ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent-gold", children: "Anil Enterprise" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 max-w-xl mx-auto text-lg", children: "Vadodara's most trusted property partner — honest deals, verified properties, since 2009." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TrustBadge, { className: "justify-center mt-6" })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionWrapper, { className: "py-16 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold uppercase tracking-widest text-accent-gold", children: "Our Story" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-foreground mt-2 mb-4", children: "15 Years of Honest Property Deals" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-4", children: "Founded in 2009 by Anil Patel on Waghodia Road, Anil Enterprise was built on a single promise — transparent, honest property transactions with zero hidden surprises." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed", children: "Today we are Vadodara's go-to real estate agency for bungalows, apartments, plots and commercial properties — with over 2,000 families served and a 4.8★ Google rating." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-effect rounded-2xl p-6 shadow-elevated space-y-4", children: [
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-5 h-5 text-accent-gold" }),
          label: "Families Served",
          value: "2,000+"
        },
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-5 h-5 text-accent-gold" }),
          label: "Years of Experience",
          value: "15+"
        },
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5 text-accent-gold" }),
          label: "Verified Properties",
          value: "500+"
        },
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-5 h-5 text-accent-gold" }),
          label: "Locations Covered",
          value: "Vadodara-wide"
        }
      ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        stat.icon,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-bold text-foreground text-lg", children: stat.value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: stat.label })
        ] })
      ] }, stat.label)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionWrapper, { className: "py-16 bg-muted/30", stagger: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          variants: staggerChildVariants,
          className: "text-center mb-10",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-foreground", children: "Our Journey" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6 relative before:absolute before:left-[1.25rem] before:top-0 before:h-full before:w-0.5 before:bg-border", children: MILESTONES.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          variants: staggerChildVariants,
          className: "flex gap-6 pl-12 relative",
          "data-ocid": `about.milestone.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-0 top-0.5 w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-xs font-bold flex-shrink-0", children: m.year.slice(2) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-effect rounded-xl px-4 py-3 shadow-subtle flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-bold text-accent-gold mb-1", children: m.year }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-foreground", children: m.event })
            ] })
          ]
        },
        m.year
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionWrapper, { className: "py-16 bg-primary text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-primary-foreground mb-4", children: "Ready to Work With Us?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 mb-8", children: "Browse our verified listings or contact us directly — we respond within minutes." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/properties",
            className: "inline-flex items-center justify-center px-8 py-3 rounded-xl bg-secondary text-secondary-foreground font-bold hover:opacity-90 transition-smooth",
            "data-ocid": "about.view_properties_button",
            children: "Browse Properties"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/contact",
            className: "inline-flex items-center justify-center px-8 py-3 rounded-xl border-2 border-primary-foreground/30 text-primary-foreground font-bold hover:bg-primary-foreground/10 transition-smooth",
            "data-ocid": "about.contact_button",
            children: "Contact Us"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  About as default
};
