import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";

export function CtaBand() {
  return (
    <section className="py-16 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl gradient-navy px-8 py-14 text-white md:px-16"
        >
          <h2 className="max-w-xl text-3xl font-black tracking-tight">Un projet, une ambition territoriale ?</h2>
          <p className="mt-4 max-w-lg text-white/85">
            Contactez nos équipes à Dakar ou dans nos filiales au Burkina Faso, au Niger et en Côte d'Ivoire.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex rounded-md bg-white px-8 py-3.5 text-sm font-bold text-navy hover:bg-white/90 transition"
          >
            Nous contacter
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
