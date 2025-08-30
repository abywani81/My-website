import { Badge } from "./ui/badge";
import { Star } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Founder & CEO",
    company: "TechFlow",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b040?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTU5Mjk5NzgfMA&ixlib=rb-4.1.0&q=80&w=400",
    testimonial: "Alex transformed our entire user experience. The research-driven approach and attention to detail resulted in a 200% increase in user engagement. Best design investment we've made.",
    rating: 5,
    project: "SaaS Platform Redesign"
  },
  {
    id: 2,
    name: "Marcus Rodriguez",
    role: "Product Manager",
    company: "InnovateLabs",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTU5Mjk5NzgfMA&ixlib=rb-4.1.0&q=80&w=400",
    testimonial: "Working with Alex was incredible. The design system they created became the foundation for our entire product suite. Their leadership skills are unmatched.",
    rating: 5,
    project: "Design System Creation"
  },
  {
    id: 3,
    name: "Emily Foster",
    role: "Head of Digital",
    company: "RetailNext",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTU5Mjk5NzgfMA&ixlib=rb-4.1.0&q=80&w=400",
    testimonial: "Alex's user-centered approach delivered exceptional results. Our conversion rate improved by 150% after the redesign. They truly understand both user needs and business goals.",
    rating: 5,
    project: "E-commerce Platform"
  },
  {
    id: 4,
    name: "David Park",
    role: "CTO",
    company: "FinanceHub",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTU5Mjk5NzgfMA&ixlib=rb-4.1.0&q=80&w=400",
    testimonial: "The mobile banking app Alex designed exceeded all expectations. Users love the intuitive interface, and we've seen a 95% user satisfaction rate. Outstanding work.",
    rating: 5,
    project: "Mobile Banking App"
  },
  {
    id: 5,
    name: "Lisa Thompson",
    role: "VP of Product",
    company: "CloudTech",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTU5Mjk5NzgfMA&ixlib=rb-4.1.0&q=80&w=400",
    testimonial: "Alex's strategic thinking and design expertise helped us pivot our entire product direction. The new dashboard design is both beautiful and highly functional.",
    rating: 5,
    project: "Dashboard Analytics"
  },
  {
    id: 6,
    name: "James Wilson",
    role: "Founder",
    company: "StartupX",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTU5Mjk5NzgfMA&ixlib=rb-4.1.0&q=80&w=400",
    testimonial: "From concept to completion, Alex guided us through every step. Their ability to translate complex ideas into simple, elegant designs is remarkable. Highly recommended.",
    rating: 5,
    project: "MVP Design & Strategy"
  }
];

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0], index: number }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={cardRef}
      className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 border border-gray-100 group"
      initial={{ opacity: 0, y: 50, rotateY: -10 }}
      animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : { opacity: 0, y: 50, rotateY: -10 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      whileHover={{ 
        y: -10, 
        scale: 1.02,
        rotateY: 2,
        transition: { duration: 0.3 }
      }}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Rating */}
      <motion.div 
        className="flex items-center space-x-1 mb-6"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
      >
        {[...Array(testimonial.rating)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 + 0.4 + i * 0.1 }}
          >
            <Star className="w-5 h-5 text-yellow-400 fill-current" />
          </motion.div>
        ))}
      </motion.div>

      {/* Testimonial Text */}
      <motion.blockquote 
        className="text-lg text-gray-700 mb-8 leading-relaxed italic relative"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
      >
        <span className="text-6xl text-primary/20 absolute -top-4 -left-2 leading-none">"</span>
        {testimonial.testimonial}
        <span className="text-6xl text-primary/20 absolute -bottom-8 -right-2 leading-none">"</span>
      </motion.blockquote>

      {/* Client Info */}
      <motion.div 
        className="flex items-center space-x-4"
        initial={{ opacity: 0, x: -20 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
        transition={{ duration: 0.6, delay: index * 0.1 + 0.6 }}
      >
        <motion.div 
          className="relative"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.2 }}
        >
          <img
            src={testimonial.image}
            alt={testimonial.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
          />
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
        </motion.div>
        <div className="flex-1">
          <h4 className="text-heading-lg text-gray-900 mb-1">{testimonial.name}</h4>
          <p className="text-sm text-gray-600 mb-2">{testimonial.role}</p>
          <p className="text-sm font-medium text-primary">{testimonial.company}</p>
        </div>
      </motion.div>

      {/* Project Badge */}
      <motion.div 
        className="mt-6 pt-6 border-t border-gray-100"
        initial={{ opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.4, delay: index * 0.1 + 0.8 }}
      >
        <Badge variant="secondary" className="text-xs">
          {testimonial.project}
        </Badge>
      </motion.div>

      {/* Hover effect overlay */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </motion.div>
  );
}

export function Testimonials() {
  const ref = useRef(null);
  const statsRef = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const isStatsInView = useInView(statsRef, { once: true, amount: 0.5 });

  const stats = [
    { number: "50+", label: "Happy Clients" },
    { number: "200%", label: "Average ROI Increase" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "5⭐", label: "Average Rating" }
  ];

  return (
    <section ref={ref} className="py-24 px-6 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <motion.div 
        className="absolute top-1/4 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-10 w-96 h-96 bg-primary/3 rounded-full blur-3xl"
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Section Header */}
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
            What Clients Say
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Don't just take my word for it. Here's what founders, product managers, and team leads 
            have to say about working with me on their design challenges.
          </motion.p>
        </motion.div>

        {/* Stats */}
        <motion.div 
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isStatsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isStatsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-heading-xl text-primary mb-2">{stat.number}</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard 
              key={testimonial.id} 
              testimonial={testimonial} 
              index={index} 
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <motion.p 
            className="text-lg text-muted-foreground mb-8"
            whileHover={{ scale: 1.02 }}
          >
            Ready to join these satisfied clients?
          </motion.p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Badge 
              variant="outline" 
              className="text-sm px-6 py-2 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Let's discuss your project
            </Badge>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}