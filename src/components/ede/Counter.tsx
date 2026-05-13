import { useEffect, useRef, useState } from "react";
import { useInView, motion } from "framer-motion";

export function Counter({ value, prefix = "", suffix = "", duration = 2 }: { value: number; prefix?: string; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.floor(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setN(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  return <span ref={ref}>{prefix}{n.toLocaleString("fr-FR")}{suffix}</span>;
}

export function StatCard({ label, value, prefix, suffix, accent, idx }: { label: string; value: number; prefix?: string; suffix?: string; accent?: boolean; idx: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: idx * 0.05 }}
      className={`relative p-6 rounded-lg border border-border bg-white hover:shadow-soft transition group ${accent ? "lg:col-span-2 gradient-navy text-white border-transparent" : ""}`}
    >
      <div className={`text-3xl md:text-4xl font-black tracking-tighter ${accent ? "text-white" : "text-navy"}`}>
        <Counter value={value} prefix={prefix} suffix={suffix} />
      </div>
      <div className={`mt-2 text-xs uppercase tracking-wider ${accent ? "text-white/80" : "text-muted-foreground"}`}>{label}</div>
      <div className={`absolute top-4 right-4 w-1.5 h-1.5 rounded-full ${accent ? "bg-white/60" : "bg-forest"}`} />
    </motion.div>
  );
}
