import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, m as motion } from "./index-7PVDqxCv.js";
import { P as PropertyCard } from "./PropertyCard-B_ZKLCfg.js";
import { S as SectionWrapper, s as staggerChildVariants } from "./SectionWrapper-eeHnW-Wt.js";
import { a as useProperties } from "./useProperties-wfmRKtY0.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
const TYPES = [
  "All",
  "Apartment",
  "Bungalow",
  "Flat",
  "Plot",
  "Row House",
  "Penthouse"
];
const BUDGET_RANGES = [
  { label: "All", min: 0, max: Number.MAX_SAFE_INTEGER },
  { label: "Under ₹1 Cr", min: 0, max: 1e7 },
  { label: "₹1–2 Cr", min: 1e7, max: 2e7 },
  { label: "₹2–4 Cr", min: 2e7, max: 4e7 },
  { label: "Above ₹4 Cr", min: 4e7, max: Number.MAX_SAFE_INTEGER }
];
function Properties() {
  const { data: properties = [] } = useProperties();
  const [search, setSearch] = reactExports.useState("");
  const [activeType, setActiveType] = reactExports.useState("All");
  const [budgetIdx, setBudgetIdx] = reactExports.useState(0);
  const budget = BUDGET_RANGES[budgetIdx];
  const filtered = properties.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase());
    const matchesType = activeType === "All" || p.propertyType === activeType;
    const priceNum = Number(p.price);
    const matchesBudget = priceNum >= budget.min && priceNum <= budget.max;
    return matchesSearch && matchesType && matchesBudget;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", "data-ocid": "properties.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-primary py-12 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-2", children: "All Properties" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-primary-foreground/70", children: [
        properties.length,
        " verified listings in Vadodara"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-16 z-30 bg-card border-b border-border shadow-subtle px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "text",
            placeholder: "Search by name or location...",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "w-full pl-9 pr-4 py-2.5 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
            "data-ocid": "properties.search_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "w-4 h-4 text-muted-foreground flex-shrink-0" }),
        TYPES.map((type) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setActiveType(type),
            className: `flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-smooth ${activeType === type ? "bg-primary text-primary-foreground border-primary" : "bg-background text-muted-foreground border-border hover:border-primary/40"}`,
            "data-ocid": `properties.type_filter.${type.toLowerCase().replace(/\s/g, "_")}`,
            children: type
          },
          type
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-px h-4 bg-border flex-shrink-0" }),
        BUDGET_RANGES.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setBudgetIdx(i),
            className: `flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-smooth ${budgetIdx === i ? "bg-secondary text-secondary-foreground border-secondary" : "bg-background text-muted-foreground border-border hover:border-secondary/40"}`,
            "data-ocid": `properties.budget_filter.${i}`,
            children: b.label
          },
          b.label
        ))
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionWrapper, { className: "py-10", stagger: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        variants: staggerChildVariants,
        className: "text-center py-20",
        "data-ocid": "properties.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-4", children: "🏠" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold text-foreground mb-2", children: "No properties found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Try adjusting your search or filters." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        variants: {
          hidden: {},
          visible: { transition: { staggerChildren: 0.07 } }
        },
        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6",
        "data-ocid": "properties.list",
        children: filtered.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(PropertyCard, { property: p, index: i }, p.id.toString()))
      }
    ) }) })
  ] });
}
export {
  Properties as default
};
