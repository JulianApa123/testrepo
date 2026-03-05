import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="about" className="py-28 relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
              About the Workshop
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">
              From zero →{" "}
              <span className="text-gradient-vibrant">product</span> → traction
            </h2>
            <div className="space-y-5 text-muted-foreground text-base leading-relaxed font-light">
              <p>
                We'll break down how to think about MVPs the right way — what
                to build first, what to ignore, and how to design for scale
                without overengineering.
              </p>
              <p>
                Expect practical frameworks, real examples, and a room full of
                ambitious students and early-stage builders who are actively
                working on products.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-secondary/50 border border-border rounded-2xl p-8">
              <div className="text-xs font-semibold uppercase tracking-widest text-accent mb-5">
                Post-Workshop
              </div>
              <h3 className="text-2xl font-bold mb-4">Open Networking</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 font-light">
                Stick around after for open networking with founders, engineers,
                designers, and operators across UCI's startup ecosystem. Meet
                the people who are actually building.
              </p>
              <div className="flex items-center gap-4 text-sm">
                <span className="text-muted-foreground">After workshop</span>
                <span className="text-border">|</span>
                <span className="text-gradient-vibrant font-semibold">All Welcome</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-3 gap-8 mt-24 pt-16 border-t border-border"
        >
          {[
            { name: "Lovable", desc: "AI-Powered Development" },
            { name: "Sigma Eta Pi", desc: "Entrepreneurship Fraternity" },
            { name: "AI @ UCI", desc: "Artificial Intelligence Club" },
          ].map((org, i) => (
            <div key={i} className="text-center">
              <div className="text-xl md:text-2xl font-bold text-foreground mb-2">
                {org.name}
              </div>
              <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {org.desc}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
