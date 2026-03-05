import { motion } from "framer-motion";

const timeline = [
  { time: "6:00 PM", event: "Doors Open", description: "Check in, grab a seat, and meet fellow builders" },
  { time: "6:15 PM", event: "Workshop Kicks Off", description: "Intro to building MVPs — what to build first, what to skip" },
  { time: "6:45 PM", event: "Live Build with Lovable", description: "Watch a real product go from idea to working MVP" },
  { time: "7:15 PM", event: "Frameworks & Tactics", description: "Practical strategies for launch, traction, and iteration" },
  { time: "7:45 PM", event: "Q&A + Discussion", description: "Open floor for questions with builders and founders" },
  { time: "8:00 PM", event: "Open Networking", description: "Connect with founders, engineers, designers & operators" },
];

const TimelineSection = () => {
  return (
    <section id="timeline" className="py-28 gradient-blob relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
            Event Schedule
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold">
            The <span className="text-gradient-vibrant">Timeline</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex gap-6 md:gap-12 py-6 border-b border-border/60 group"
            >
              <div className="text-xl md:text-2xl font-bold text-muted-foreground group-hover:text-gradient-vibrant transition-colors w-28 shrink-0">
                {item.time}
              </div>
              <div className="flex-1">
                <h3 className="text-lg md:text-xl font-semibold mb-1">
                  {item.event}
                </h3>
                <p className="text-sm text-muted-foreground font-light">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
