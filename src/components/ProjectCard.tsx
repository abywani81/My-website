import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowUpRight } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

interface ProjectCardProps {
  title: string;
  description: string;
  timeline: string;
  roles: string[];
  imageUrl: string;
  onViewCaseStudy: () => void;
  index: number;
}

export function ProjectCard({ 
  title, 
  description, 
  timeline, 
  roles, 
  imageUrl, 
  onViewCaseStudy,
  index 
}: ProjectCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const isEven = index % 2 === 0;

  return (
    <motion.div 
      ref={ref}
      className="grid lg:grid-cols-2 gap-8 items-center py-16"
      initial={{ opacity: 0, y: 100 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <motion.div 
        className={`${isEven ? 'order-2 lg:order-1' : 'order-2 lg:order-2'}`}
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -50 : 50 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <motion.h3 
          className="text-2xl md:text-3xl mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {title}
        </motion.h3>
        <motion.p 
          className="text-muted-foreground mb-6 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {description}
        </motion.p>
        
        <motion.div 
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <div className="mb-4">
            <span className="text-sm text-muted-foreground">Timeline:</span>
            <p className="text-sm">{timeline}</p>
          </div>
          <div>
            <span className="text-sm text-muted-foreground">My Roles:</span>
            <div className="flex flex-wrap gap-2 mt-2">
              {roles.map((role, roleIndex) => (
                <motion.div
                  key={roleIndex}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, delay: 0.8 + roleIndex * 0.1 }}
                >
                  <Badge variant="secondary">{role}</Badge>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <Button 
            onClick={onViewCaseStudy} 
            className="flex items-center space-x-2 group"
          >
            <span>View Case Study</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Button>
        </motion.div>
      </motion.div>
      
      <motion.div 
        className={`${isEven ? 'order-1 lg:order-2' : 'order-1 lg:order-1'}`}
        initial={{ opacity: 0, x: isEven ? 50 : -50, scale: 0.9 }}
        animate={isInView ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: isEven ? 50 : -50, scale: 0.9 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <motion.div 
          className="relative rounded-2xl overflow-hidden shadow-2xl group"
          whileHover={{ scale: 1.02, rotateY: 2 }}
          transition={{ duration: 0.3 }}
        >
          <ImageWithFallback
            src={imageUrl}
            alt={title}
            className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}