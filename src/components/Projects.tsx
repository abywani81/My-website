import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { navigateTo } from "./Router";

const projects = [
  {
    id: 1,
    title: "Royal Enfield Mobile App",
    subtitle: "Motorcycle Customization Experience",
    description: "Redesigned the complete mobile experience for Royal Enfield, focusing on improving user engagement and streamlining the motorcycle customization journey. Led user research, created comprehensive design systems, and collaborated closely with development teams to deliver a seamless user experience.",
    timeline: "6 months (Jan 2024 - Jun 2024)",
    roles: ["UX Research", "UI Design", "Design System", "Team Lead"],
    imageUrl: "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTU5Mjk5NzgfMA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Mobile App Design"
  },
  {
    id: 2,
    title: "NOQOD Payment Dashboard",
    subtitle: "Fintech Analytics Platform", 
    description: "Designed a comprehensive analytics dashboard for NOQOD's fintech platform. Created intuitive data visualizations and streamlined complex financial workflows to improve user productivity by 40%. Focused on making complex financial data accessible and actionable.",
    timeline: "4 months (Mar 2023 - Jun 2023)",
    roles: ["Product Design", "Data Visualization", "User Testing"],
    imageUrl: "https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx8fDE3NTU5MDQ0Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Dashboard Design"
  },
  {
    id: 3,
    title: "E-commerce Platform Redesign",
    subtitle: "Multi-vendor Marketplace",
    description: "Complete redesign of a multi-vendor e-commerce platform, focusing on improving conversion rates and user experience. Implemented design thinking methodology from research to final implementation, resulting in a 65% increase in user engagement and 40% boost in sales.",
    timeline: "8 months (Sep 2023 - Apr 2024)",
    roles: ["UX Strategy", "UI Design", "Prototyping", "A/B Testing"],
    imageUrl: "https://images.unsplash.com/photo-1694599048261-a1de00f0117e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx8fDE3NTU4NDExNjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "E-commerce Design"
  },
  {
    id: 4,
    title: "FinTech Mobile Banking App",
    subtitle: "Secure Financial Management",
    description: "Designed a secure and user-friendly mobile banking application with advanced financial management features. Focused on accessibility and trust-building through thoughtful design decisions, implementing zero-trust security principles while maintaining intuitive user flows.",
    timeline: "5 months (Feb 2024 - Jun 2024)",
    roles: ["Mobile Design", "UX Research", "Accessibility", "Design Lead"],
    imageUrl: "https://images.unsplash.com/photo-1668091818168-61a18ea51275?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTU5Mjk5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Mobile Banking"
  }
];

function ProjectContainer({ project, index }: { project: typeof projects[0], index: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Enhanced Parallax transforms with different speeds and effects
  const imageY = useTransform(scrollYProgress, [0, 1], ["30%", "-30%"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1, 1.3]);
  const imageRotate = useTransform(scrollYProgress, [0, 1], [0, 5]);
  
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const contentScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);
  const contentRotateY = useTransform(scrollYProgress, [0, 1], [0, -2]);
  
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.4, 0.2, 0.2, 0.5]);
  const gradientOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 0.6, 0.9]);
  
  // Layer-based parallax for different content elements
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const subtitleY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const descriptionY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const badgeY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const buttonY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  
  // 3D perspective effects
  const perspectiveScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 1]);
  const skewY = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  const handleViewCaseStudy = () => {
    navigateTo('case-study', project.id.toString());
  };

  return (
    <div 
      ref={containerRef}
      className="min-h-screen relative overflow-hidden projects-dark parallax-container"
      style={{ perspective: "1000px" }}
    >
      {/* Enhanced Background Image with Multi-layer Parallax */}
      <motion.div
        ref={imageRef}
        className="absolute inset-0 parallax-element"
        style={{ 
          y: imageY, 
          scale: imageScale,
          rotateZ: imageRotate,
          transformStyle: "preserve-3d"
        }}
      >
        <motion.div 
          className="absolute inset-0 w-full h-full"
          style={{ scale: perspectiveScale }}
        >
          <ImageWithFallback
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        {/* Dynamic overlay with parallax */}
        <motion.div 
          className="absolute inset-0 bg-black"
          style={{ opacity: overlayOpacity }}
        />
        
        {/* Additional gradient layer with independent movement */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-black/60 via-transparent to-black/40"
          style={{ 
            opacity: gradientOpacity,
            y: useTransform(scrollYProgress, [0, 1], ["0%", "10%"])
          }}
        />
      </motion.div>

      {/* Enhanced Gradient Overlay with Parallax */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent"
        style={{ 
          y: useTransform(scrollYProgress, [0, 1], ["0%", "5%"]),
          opacity: useTransform(scrollYProgress, [0, 1], [0.9, 0.7])
        }}
      />
      
      {/* Enhanced Content with Multi-layer Parallax */}
      <motion.div 
        ref={contentRef}
        className="relative z-10 min-h-screen flex items-center"
        style={{ 
          y: contentY,
          scale: contentScale,
          rotateY: contentRotateY,
          skewY: skewY,
          transformStyle: "preserve-3d"
        }}
      >
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              className="text-white"
              initial={{ opacity: 0, x: -100 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              {/* Project Number with Enhanced Parallax */}
              <motion.div
                className="mb-6"
                style={{ 
                  y: badgeY,
                  scale: useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.1, 1])
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <motion.span 
                  className="text-6xl font-bold text-white/20"
                  style={{
                    rotateX: useTransform(scrollYProgress, [0, 1], [0, 10])
                  }}
                >
                  {String(index + 1).padStart(2, '0')}
                </motion.span>
              </motion.div>

              {/* Category Badge with Parallax */}
              <motion.div
                className="mb-6"
                style={{ 
                  y: badgeY,
                  rotateZ: useTransform(scrollYProgress, [0, 1], [0, -2])
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <Badge 
                  variant="outline" 
                  className="text-white border-white/30 bg-white/10 backdrop-blur-sm text-sm uppercase tracking-wide"
                >
                  {project.category}
                </Badge>
              </motion.div>

              {/* Title with Enhanced Parallax */}
              <motion.h2 
                className="text-display-sm mb-4 text-white"
                style={{ 
                  y: titleY,
                  rotateX: useTransform(scrollYProgress, [0, 1], [0, 5])
                }}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                {project.title}
              </motion.h2>

              {/* Subtitle with Parallax */}
              <motion.h3 
                className="text-xl text-white/80 mb-8"
                style={{ 
                  y: subtitleY,
                  scale: useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.02, 1])
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                {project.subtitle}
              </motion.h3>

              {/* Description with Enhanced Parallax */}
              <motion.p 
                className="text-lg text-white/70 mb-10 leading-relaxed max-w-2xl"
                style={{ 
                  y: descriptionY,
                  opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [1, 0.9, 0.9, 0.8])
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                {project.description}
              </motion.p>
              
              {/* Project Details with Staggered Parallax */}
              <motion.div 
                className="mb-10"
                style={{ 
                  y: useTransform(scrollYProgress, [0, 1], ["0%", "28%"]),
                  rotateY: useTransform(scrollYProgress, [0, 1], [0, 3])
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.9 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <motion.div
                    style={{ 
                      y: useTransform(scrollYProgress, [0, 1], ["0%", "15%"])
                    }}
                  >
                    <h4 className="text-sm font-medium text-white/60 mb-3 uppercase tracking-wide">Timeline</h4>
                    <p className="text-white/90">{project.timeline}</p>
                  </motion.div>
                  <motion.div
                    style={{ 
                      y: useTransform(scrollYProgress, [0, 1], ["0%", "20%"])
                    }}
                  >
                    <h4 className="text-sm font-medium text-white/60 mb-3 uppercase tracking-wide">My Roles</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.roles.map((role, roleIndex) => (
                        <motion.div
                          key={roleIndex}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.4, delay: 1 + roleIndex * 0.1 }}
                          style={{
                            y: useTransform(scrollYProgress, [0, 1], ["0%", `${25 + roleIndex * 5}%`])
                          }}
                        >
                          <Badge 
                            variant="secondary" 
                            className="bg-white/20 text-white border-white/30 text-xs"
                          >
                            {role}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
              
              {/* CTA Button with Enhanced Parallax */}
              <motion.div
                style={{ 
                  y: buttonY,
                  scale: useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 0.95]),
                  rotateZ: useTransform(scrollYProgress, [0, 1], [0, 3])
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 1.1 }}
              >
                <Button 
                  onClick={handleViewCaseStudy} 
                  size="lg"
                  className="bg-white text-black hover:bg-white/90 flex items-center space-x-3 group text-lg px-8 py-6 font-medium"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Button>
              </motion.div>
            </motion.div>

            {/* Right side with Enhanced Typography Parallax */}
            <motion.div
              className="hidden lg:block"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              style={{
                y: useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]),
                rotateY: useTransform(scrollYProgress, [0, 1], [0, -5]),
                scale: useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.1, 1])
              }}
            >
              <div className="text-right">
                <motion.div 
                  className="text-9xl font-bold text-white/5 leading-none"
                  style={{
                    y: useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]),
                    rotateZ: useTransform(scrollYProgress, [0, 1], [0, -10])
                  }}
                >
                  {project.title.split(' ')[0]}
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Floating Elements for Added Depth */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-32 h-32 bg-white/5 rounded-full blur-2xl"
        style={{
          y: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]),
          x: useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]),
          scale: useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.5, 0.5])
        }}
      />
      <motion.div
        className="absolute bottom-1/3 left-1/3 w-24 h-24 bg-white/3 rounded-full blur-3xl"
        style={{
          y: useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]),
          x: useTransform(scrollYProgress, [0, 1], ["0%", "60%"]),
          scale: useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 1.5])
        }}
      />
    </div>
  );
}

export function Projects() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, amount: 0.5 });
  const footerRef = useRef(null);
  const isFooterInView = useInView(footerRef, { once: true, amount: 0.5 });

  return (
    <div>
      {/* Section Header */}
      <section ref={headerRef} className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h2 
            className="text-display-md mb-8 text-black"
            initial={{ opacity: 0, y: 50 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
          >
            My Projects
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Here are some of the key projects I've worked on, from initial research to final developer handoff. 
            Each project showcases different aspects of my design process and problem-solving approach.
          </motion.p>
        </div>
      </section>

      {/* Project Containers */}
      {projects.map((project, index) => (
        <ProjectContainer key={project.id} project={project} index={index} />
      ))}

      {/* Tools and View All Projects */}
      <section ref={footerRef} className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div 
            className="mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={isFooterInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-heading-lg mb-8 text-black">Tools I Use</h3>
            <div className="flex flex-wrap justify-center gap-8 text-gray-600">
              {["Adobe Creative Suite", "Figma", "Sketch", "Principle", "Framer", "Miro", "Notion"].map((tool, index) => (
                <motion.div
                  key={tool}
                  className="text-lg hover:text-black transition-colors cursor-default"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isFooterInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {tool}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isFooterInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button 
              size="lg" 
              variant="outline"
              className="flex items-center space-x-2 mx-auto group text-lg px-8 py-6 border-2 border-black text-black hover:bg-black hover:text-white"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}