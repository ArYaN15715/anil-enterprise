import { v as resolveElements, r as reactExports, j as jsxRuntimeExports, m as motion } from "./index-7PVDqxCv.js";
const thresholds = {
  some: 0,
  all: 1
};
function inView(elementOrSelector, onStart, { root, margin: rootMargin, amount = "some" } = {}) {
  const elements = resolveElements(elementOrSelector);
  const activeIntersections = /* @__PURE__ */ new WeakMap();
  const onIntersectionChange = (entries) => {
    entries.forEach((entry) => {
      const onEnd = activeIntersections.get(entry.target);
      if (entry.isIntersecting === Boolean(onEnd))
        return;
      if (entry.isIntersecting) {
        const newOnEnd = onStart(entry.target, entry);
        if (typeof newOnEnd === "function") {
          activeIntersections.set(entry.target, newOnEnd);
        } else {
          observer.unobserve(entry.target);
        }
      } else if (typeof onEnd === "function") {
        onEnd(entry);
        activeIntersections.delete(entry.target);
      }
    });
  };
  const observer = new IntersectionObserver(onIntersectionChange, {
    root,
    rootMargin,
    threshold: typeof amount === "number" ? amount : thresholds[amount]
  });
  elements.forEach((element) => observer.observe(element));
  return () => observer.disconnect();
}
function useInView(ref, { root, margin, amount, once = false, initial = false } = {}) {
  const [isInView, setInView] = reactExports.useState(initial);
  reactExports.useEffect(() => {
    if (!ref.current || once && isInView)
      return;
    const onEnter = () => {
      setInView(true);
      return once ? void 0 : () => setInView(false);
    };
    const options = {
      root: root && root.current || void 0,
      margin,
      amount
    };
    return inView(ref.current, onEnter, options);
  }, [root, ref, margin, once, amount]);
  return isInView;
}
function SectionWrapper({
  children,
  className = "",
  stagger = false,
  delay = 0,
  id
}) {
  const ref = reactExports.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  if (stagger) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { ref, id, className, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: "hidden",
        animate: isInView ? "visible" : "hidden",
        variants: {
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.1, delayChildren: delay }
          }
        },
        children
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.section,
    {
      ref,
      id,
      className,
      initial: { opacity: 0, y: 24 },
      animate: isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
      transition: { duration: 0.55, delay, ease: "easeOut" },
      children
    }
  );
}
const staggerChildVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};
export {
  SectionWrapper as S,
  staggerChildVariants as s
};
