import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden gradient-hero pt-20">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="text-sm font-medium tracking-wide text-muted-foreground mb-6">
            Lovable × Sigma Eta Pi × AI@UCI
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] mb-6">
            Build it.
            <br />
            <span className="text-gradient-vibrant">Ship it.</span>
            <br />
            Scale it.
          </h1>

          <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed font-light">
            A high-signal startup workshop focused on turning ideas into real, launch-ready MVPs.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <motion.a
              href="#register"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-gradient text-sm font-semibold tracking-wide px-8 py-4 rounded-full transition-all shadow-lg"
            >
              RSVP — It's Free
            </motion.a>
            <motion.a
              href="#about"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="text-sm font-semibold tracking-wide px-8 py-4 rounded-full border border-border text-foreground hover:bg-secondary transition-colors"
            >
              Learn More
            </motion.a>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-sm text-muted-foreground">
            <span>📍 ANTrepreneur Center</span>
            <span className="hidden sm:block text-border">|</span>
            <span>🕕 Wed, March 5 · 6:00 PM</span>
            <span className="hidden sm:block text-border">|</span>
            <span>🎟️ Free & Open to All</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-8 bg-muted-foreground/40"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
