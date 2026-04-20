import { j as jsxRuntimeExports, m as motion, M as MapPin, L as Link, P as Phone } from "./index-7PVDqxCv.js";
import { B as BedDouble, M as Maximize2, U as UrgencyText } from "./useProperties-wfmRKtY0.js";
const WHATSAPP_NUMBER = "919898XXXXXX";
const TAG_STYLES = {
  "Hot Deal": "bg-red-500 text-white",
  "New Launch": "bg-green-600 text-white",
  "Ready to Move": "bg-blue-600 text-white",
  Verified: "bg-primary text-primary-foreground",
  "RERA Approved": "bg-primary text-primary-foreground",
  Exclusive: "bg-purple-600 text-white",
  "Ultra Luxury": "bg-amber-600 text-white"
};
function PropertyCard({ property, index = 0 }) {
  const primaryTag = property.tags[0];
  const tagStyle = TAG_STYLES[primaryTag] ?? "bg-muted text-foreground";
  const whatsappMsg = encodeURIComponent(
    `Hi Anil Enterprise, I'm interested in "${property.title}" at ${property.priceDisplay}. Please share more details.`
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      variants: {
        hidden: { opacity: 0, y: 28 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, delay: index * 0.08 }
        }
      },
      whileHover: { y: -4, transition: { duration: 0.2 } },
      className: "group rounded-xl overflow-hidden bg-card shadow-soft border border-border hover:shadow-elevated transition-shadow duration-300",
      "data-ocid": `property.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden aspect-[4/3]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: property.heroImage,
              alt: property.title,
              loading: "lazy",
              className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105",
              onError: (e) => {
                e.target.src = "/assets/images/placeholder.svg";
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full shadow-sm ${tagStyle}`,
              children: primaryTag
            }
          ),
          property.viewingCount > 5n && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute top-3 right-3 text-xs font-semibold bg-black/60 text-white px-2 py-0.5 rounded-full backdrop-blur-sm", children: [
            "👁 ",
            property.viewingCount.toString(),
            " देख रहे हैं"
          ] }),
          property.unitsLeft <= 3n && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute bottom-3 left-3 text-xs font-bold bg-red-500/90 text-white px-2 py-0.5 rounded-full backdrop-blur-sm", children: [
            "⚡ सिर्फ ",
            property.unitsLeft.toString(),
            " बाकी!"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base leading-snug line-clamp-2 group-hover:text-accent-gold transition-colors duration-200", children: property.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-1 text-muted-foreground text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5 flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: property.location })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xl font-bold text-accent-gold font-display", children: property.priceDisplay }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
              "EMI ~₹",
              (Number(property.emiPerMonth) / 1e3).toFixed(1),
              "K/mo"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs text-muted-foreground", children: [
            property.bhk !== "NA" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BedDouble, { className: "w-3.5 h-3.5" }),
              property.bhk
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Maximize2, { className: "w-3.5 h-3.5" }),
              property.sqft.toString(),
              " sq.ft"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-muted text-muted-foreground px-2 py-0.5 rounded text-xs", children: property.propertyType })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(UrgencyText, { className: "h-5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/properties/$id",
                params: { id: property.id.toString() },
                className: "flex-1 text-center text-sm font-semibold py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-smooth",
                "data-ocid": `property.view_button.${index + 1}`,
                children: "View Details"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "px-3 py-2 rounded-lg border border-green-500 text-green-600 text-sm font-semibold hover:bg-green-50 transition-smooth flex items-center gap-1",
                "data-ocid": `property.whatsapp_button.${index + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-3.5 h-3.5" }),
                  "WhatsApp"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  PropertyCard as P
};
