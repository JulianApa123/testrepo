import { motion } from "framer-motion";

const Header = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/70 backdrop-blur-xl border-b border-border/50"
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <span className="text-sm font-bold tracking-tight">
          Build<span className="text-gradient-vibrant">MVP</span>
        </span>

        <nav className="hidden md:flex items-center gap-8">
          {["About", "Timeline", "Who It's For"].map((item) => (
            <a
              key={item}
              href={`#${item === "Who It's For" ? "who" : item.toLowerCase()}`}
              className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        <a
          href="#register"
          className="btn-gradient text-xs font-semibold px-5 py-2 rounded-full transition-all"
        >
          RSVP Free
        </a>
      </div>
    </motion.header>
  );
};

export default Header;
