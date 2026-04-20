import { c as createLucideIcon, j as jsxRuntimeExports, m as motion, M as MapPin, P as Phone, S as SiWhatsapp } from "./index-7PVDqxCv.js";
import { S as SectionWrapper, s as staggerChildVariants } from "./SectionWrapper-eeHnW-Wt.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode);
const WHATSAPP_NUMBER = "919898XXXXXX";
function Contact() {
  const whatsappMsg = encodeURIComponent(
    "Hi Anil Enterprise, I need help finding a property in Vadodara. Please guide me."
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background", "data-ocid": "contact.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-primary py-16 px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-4xl sm:text-5xl font-bold text-primary-foreground mb-3", children: [
            "Contact ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent-gold", children: "Us" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-lg max-w-lg mx-auto", children: "Reach us via WhatsApp or call — we typically respond within 5 minutes." })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionWrapper, { className: "py-16", stagger: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: staggerChildVariants, className: "space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: "Get in Touch" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Whether you're buying, selling, or just exploring — our experts are ready to help you make the right decision." }),
        [
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-5 h-5 text-accent-gold" }),
            label: "Office",
            value: "Waghodia Road, Vadodara, Gujarat 390019"
          },
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-5 h-5 text-accent-gold" }),
            label: "Phone",
            value: "+91 98XXXXXXXX",
            href: "tel:+919898XXXXXX"
          },
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5 text-accent-gold" }),
            label: "Hours",
            value: "Mon–Sat: 9:00 AM – 7:00 PM"
          }
        ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex gap-4 items-start glass-effect rounded-xl p-4 shadow-subtle",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 mt-0.5", children: item.icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-bold text-muted-foreground uppercase tracking-wider mb-0.5", children: item.label }),
                item.href ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: item.href,
                    className: "text-foreground font-medium hover:text-accent-gold transition-colors",
                    "data-ocid": "contact.phone_link",
                    children: item.value
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground font-medium", children: item.value })
              ] })
            ]
          },
          item.label
        ))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          variants: staggerChildVariants,
          className: "glass-effect rounded-2xl p-8 shadow-elevated flex flex-col items-center justify-center text-center space-y-6",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-16 h-16 rounded-full flex items-center justify-center",
                style: { backgroundColor: "#25D366" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SiWhatsapp, { className: "w-8 h-8 text-white" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "Chat on WhatsApp" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Send us your requirements — location, budget, BHK — and we'll share matching properties instantly." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "w-full flex items-center justify-center gap-2 py-4 rounded-xl text-white font-bold text-lg hover:opacity-90 transition-smooth shadow-elevated",
                style: { backgroundColor: "#25D366" },
                "data-ocid": "contact.whatsapp_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SiWhatsapp, { className: "w-6 h-6" }),
                  "Start WhatsApp Chat"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "🔒 Your details are never shared with third parties" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full pt-2 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "tel:+919898XXXXXX",
                className: "w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:opacity-90 transition-smooth",
                "data-ocid": "contact.call_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-5 h-5" }),
                  "Call Now"
                ]
              }
            ) })
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionWrapper, { className: "pb-16 bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "rounded-2xl overflow-hidden shadow-elevated border border-border h-64 flex items-center justify-center bg-muted",
        "data-ocid": "contact.map",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-10 h-10 text-accent-gold mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-semibold text-foreground", children: "Anil Enterprise" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: "Waghodia Road, Vadodara, Gujarat" })
        ] })
      }
    ) }) })
  ] });
}
export {
  Contact as default
};
