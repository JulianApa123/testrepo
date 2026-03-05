import { motion } from "framer-motion";

const audiences = [
  { emoji: "💡", label: "Validating your first startup idea" },
  { emoji: "🔨", label: "Building your MVP right now" },
  { emoji: "🚀", label: "Figuring out how to launch and scale" },
];

const WhoSection = () => {
  return (
    <section id="who" className="py-28 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
            Who It's For
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold">
            Whether <span className="text-gradient-vibrant">you're</span>
          </h2>
        </motion.div>

        <div className="max-w-2xl mx-auto space-y-5">
          {audiences.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.15 }}
              className="flex items-center gap-6 p-6 border border-border/60 bg-secondary/30 rounded-xl hover:border-accent/40 transition-colors group"
            >
              <span className="text-3xl">{item.emoji}</span>
              <span className="text-base md:text-lg text-foreground font-medium">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-sm text-muted-foreground mt-12 max-w-lg mx-auto leading-relaxed font-light"
        >
          This session will give you clarity, momentum, and people to build alongside.
        </motion.p>
      </div>
    </section>
  );
};

export default WhoSection;
