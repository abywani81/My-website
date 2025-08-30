import { Lightbulb, Users, Palette, Code, TestTube } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const processSteps = [
  {
    icon: Users,
    title: "Empathize",
    description: "Understanding user needs through research, interviews, and observation to build empathy with the target audience."
  },
  {
    icon: Lightbulb,
    title: "Define",
    description: "Synthesizing observations to define core problems and create point-of-view statements that guide the design process."
  },
  {
    icon: Palette,
    title: "Ideate",
    description: "Generating creative solutions through brainstorming, sketching, and exploring various design alternatives."
  },
  {
    icon: Code,
    title: "Prototype",
    description: "Building interactive prototypes to test ideas quickly and iterate on design solutions before development."
  },
  {
    icon: TestTube,
    title: "Test",
    description: "Validating designs with real users, gathering feedback, and refining solutions based on testing insights."
  }
];

export function DesignProcess() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-24 px-6">
      <div className="container mx-auto max-w-7xl">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-display-sm mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            My Design Process
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            I follow a human-centered design thinking approach that ensures every solution is grounded in user needs and validated through testing.
          </motion.p>
        </motion.div>
        
        <div className="grid md:grid-cols-5 gap-12">
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div 
                key={index} 
                className="text-center"
                initial={{ opacity: 0, y: 50, scale: 0.8 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.8 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="relative mb-8">
                  <motion.div 
                    className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6"
                    whileHover={{ 
                      scale: 1.1,
                      backgroundColor: "var(--primary)",
                      transition: { duration: 0.2 }
                    }}
                  >
                    <motion.div
                      whileHover={{ color: "var(--primary-foreground)" }}
                      transition={{ duration: 0.2 }}
                    >
                      <Icon className="w-10 h-10 text-primary" />
                    </motion.div>
                  </motion.div>
                  {index < processSteps.length - 1 && (
                    <motion.div 
                      className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-border -translate-y-0.5"
                      initial={{ scaleX: 0 }}
                      animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                      transition={{ duration: 0.8, delay: 1 + index * 0.1 }}
                      style={{ transformOrigin: "left" }}
                    />
                  )}
                </div>
                <motion.h3 
                  className="text-heading-lg mb-4"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                >
                  {step.title}
                </motion.h3>
                <motion.p 
                  className="text-base text-muted-foreground leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.4, delay: 1 + index * 0.1 }}
                >
                  {step.description}
                </motion.p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}