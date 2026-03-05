import { motion } from "framer-motion";

const CTASection = () => {
  return (
    <section id="register" className="py-28 relative overflow-hidden gradient-hero">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
            Join Us
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6">
            Ready to{" "}
            <span className="text-gradient-vibrant">build?</span>
          </h2>
          <p className="text-base text-muted-foreground mb-10 leading-relaxed font-light">
            Learn how real products get built — and meet the people who are actually building them.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="https://lu.ma"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-gradient text-sm font-semibold tracking-wide px-10 py-5 rounded-full shadow-lg transition-all inline-block"
            >
              RSVP — Free
            </motion.a>
          </div>

          <div className="mt-16 pt-12 border-t border-border/40">
            <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
              Event Details
            </div>
            <div className="flex flex-col sm:flex-row gap-6 justify-center text-sm text-foreground">
              <span>📍 ANTrepreneur Center</span>
              <span>🕕 Wed, March 5 · 6:00 PM</span>
              <span>🎟️ Free & Open to All</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
