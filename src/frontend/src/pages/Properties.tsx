import { Search, SlidersHorizontal } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { PropertyCard } from "../components/PropertyCard";
import {
  SectionWrapper,
  staggerChildVariants,
} from "../components/SectionWrapper";
import { useProperties } from "../hooks/useProperties";

const TYPES = [
  "All",
  "Apartment",
  "Bungalow",
  "Flat",
  "Plot",
  "Row House",
  "Penthouse",
];
const BUDGET_RANGES = [
  { label: "All", min: 0, max: Number.MAX_SAFE_INTEGER },
  { label: "Under ₹1 Cr", min: 0, max: 10000000 },
  { label: "₹1–2 Cr", min: 10000000, max: 20000000 },
  { label: "₹2–4 Cr", min: 20000000, max: 40000000 },
  { label: "Above ₹4 Cr", min: 40000000, max: Number.MAX_SAFE_INTEGER },
];

export default function Properties() {
  const { data: properties = [] } = useProperties();
  const [search, setSearch] = useState("");
  const [activeType, setActiveType] = useState("All");
  const [budgetIdx, setBudgetIdx] = useState(0);

  const budget = BUDGET_RANGES[budgetIdx];
  const filtered = properties.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase());
    const matchesType = activeType === "All" || p.propertyType === activeType;
    const priceNum = Number(p.price);
    const matchesBudget = priceNum >= budget.min && priceNum <= budget.max;
    return matchesSearch && matchesType && matchesBudget;
  });

  return (
    <div className="bg-background min-h-screen" data-ocid="properties.page">
      {/* Page Header */}
      <div className="bg-primary py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-2">
            All Properties
          </h1>
          <p className="text-primary-foreground/70">
            {properties.length} verified listings in Vadodara
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-16 z-30 bg-card border-b border-border shadow-subtle px-4 py-3">
        <div className="max-w-7xl mx-auto space-y-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              data-ocid="properties.search_input"
            />
          </div>

          {/* Type filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
            <SlidersHorizontal className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            {TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setActiveType(type)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-smooth ${
                  activeType === type
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-muted-foreground border-border hover:border-primary/40"
                }`}
                data-ocid={`properties.type_filter.${type.toLowerCase().replace(/\s/g, "_")}`}
              >
                {type}
              </button>
            ))}
            <span className="w-px h-4 bg-border flex-shrink-0" />
            {BUDGET_RANGES.map((b, i) => (
              <button
                key={b.label}
                type="button"
                onClick={() => setBudgetIdx(i)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-smooth ${
                  budgetIdx === i
                    ? "bg-secondary text-secondary-foreground border-secondary"
                    : "bg-background text-muted-foreground border-border hover:border-secondary/40"
                }`}
                data-ocid={`properties.budget_filter.${i}`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <SectionWrapper className="py-10" stagger>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {filtered.length === 0 ? (
            <motion.div
              variants={staggerChildVariants}
              className="text-center py-20"
              data-ocid="properties.empty_state"
            >
              <div className="text-4xl mb-4">🏠</div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                No properties found
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filters.
              </p>
            </motion.div>
          ) : (
            <motion.div
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.07 } },
              }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              data-ocid="properties.list"
            >
              {filtered.map((p, i) => (
                <PropertyCard key={p.id.toString()} property={p} index={i} />
              ))}
            </motion.div>
          )}
        </div>
      </SectionWrapper>
    </div>
  );
}
