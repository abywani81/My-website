import { Badge } from "./ui/badge";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const journeyData = [
  {
    period: "2019 Dec - 2022 Jul",
    role: "Freelance UI/UX Designer",
    company: "Independent",
    description: "Started my design journey as a freelancer, working with various clients on web and mobile design projects. Gained experience in user research, wireframing, and visual design.",
    duration: "2.5 years"
  },
  {
    period: "2021 Oct - 2022 Jul",
    role: "UI/UX Designer",
    company: "NOQOD",
    description: "Joined NOQOD as a product designer while continuing freelance work. Focused on fintech solutions, payment interfaces, and complex data visualizations for financial platforms.",
    duration: "9 months"
  },
  {
    period: "2022 Aug - 2024 Nov",
    role: "Design Lead",
    company: "Product Company",
    description: "Led a team of 4 designers, established design systems, and oversaw multiple product lines. Managed the complete design process from user research to developer handoff.",
    duration: "2 years 3 months"
  },
  {
    period: "2024 Nov - Present",
    role: "Freelance Designer",
    company: "Independent",
    description: "Returned to freelancing with extensive leadership experience. Now working with select clients on strategic design projects and mentoring junior designers.",
    duration: "3 months"
  }
];

export function Journey() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-24 px-6 bg-muted/30">
      <div className="container mx-auto max-w-5xl">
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
            My UI/UX Journey
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            From freelance beginnings to design leadership and back to strategic consulting
          </motion.p>
        </motion.div>
        
        <div className="relative">
          {/* Animated timeline line */}
          <motion.div 
            className="absolute left-8 top-0 bottom-0 w-0.5 bg-border"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            style={{ transformOrigin: "top" }}
          />
          
          <div className="space-y-16">
            {journeyData.map((item, index) => (
              <motion.div 
                key={index} 
                className="relative flex items-start space-x-8"
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                transition={{ duration: 0.8, delay: 0.7 + index * 0.2 }}
              >
                {/* Animated timeline dot */}
                <motion.div 
                  className="relative z-10 w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.2 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <span className="text-primary-foreground font-bold">{index + 1}</span>
                </motion.div>
                
                <motion.div 
                  className="flex-1 pb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 1 + index * 0.2 }}
                >
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <Badge variant="outline" className="text-sm">{item.period}</Badge>
                    <Badge className="text-sm">{item.duration}</Badge>
                  </div>
                  <h3 className="text-heading-lg mb-2">{item.role}</h3>
                  <p className="text-lg text-muted-foreground mb-4">{item.company}</p>
                  <p className="text-base leading-relaxed text-muted-foreground">{item.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}