import { Button } from "./ui/button";
import { Play, X } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState, useEffect } from "react";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVideoFullscreen, setIsVideoFullscreen] = useState(false);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const videoScale = useTransform(scrollYProgress, [0, 0.3], [1, 2]);
  const videoY = useTransform(scrollYProgress, [0, 0.3], ["0%", "-20%"]);

  const handleVideoClick = () => {
    setIsVideoFullscreen(true);
  };

  const handleCloseFullscreen = () => {
    setIsVideoFullscreen(false);
  };

  useEffect(() => {
    if (isVideoFullscreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isVideoFullscreen]);

  return (
    <>
      <section ref={containerRef} className="relative min-h-screen pt-24 pb-16 px-6 overflow-hidden">
        <div className="container mx-auto max-w-7xl">
          <motion.div 
            className="text-center mb-16"
            style={{ y, opacity }}
          >
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <h1 className="text-display-xl mb-8">
                Hi, I'm{" "}
                <span className="text-primary">Abid Wani</span>
              </h1>
            </motion.div>
            
            <motion.h2 
              className="text-heading-lg text-muted-foreground mb-12 max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Senior UI/UX Designer & Design Lead crafting intuitive digital experiences
            </motion.h2>

            {/* Video integrated into layout */}
            <motion.div 
              className="relative max-w-3xl mx-auto mb-12"
              style={{ scale: videoScale, y: videoY }}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              <motion.div 
                className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl overflow-hidden aspect-video cursor-pointer group shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                onClick={handleVideoClick}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="bg-primary/90 backdrop-blur-sm rounded-full w-20 h-20 flex items-center justify-center shadow-xl"
                    whileHover={{ scale: 1.1, backgroundColor: "var(--primary)" }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Play className="w-8 h-8 text-primary-foreground ml-1" />
                  </motion.div>
                </div>
                
                <div className="absolute bottom-6 left-6 text-sm text-gray-600 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full">
                  Introduction Video - 2:30
                </div>
                
                <motion.div 
                  className="absolute inset-0 bg-primary/5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
                />
              </motion.div>
            </motion.div>

            <motion.p 
              className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              With 5+ years of experience leading design teams and projects from research to developer handoff, 
              I bridge the gap between user needs and business goals.
            </motion.p>
          </motion.div>
        </div>

        {/* Background elements */}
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
      </section>

      {/* Fullscreen Video Modal */}
      {isVideoFullscreen && (
        <motion.div
          className="video-fullscreen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <button
            onClick={handleCloseFullscreen}
            className="absolute top-6 right-6 z-50 bg-white/10 backdrop-blur-sm rounded-full w-12 h-12 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="video-container">
            <div className="w-full max-w-6xl aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center">
              <div className="text-center text-white">
                <Play className="w-24 h-24 mx-auto mb-6 opacity-80" />
                <p className="text-xl">Video Player Placeholder</p>
                <p className="text-sm opacity-70 mt-2">Alex Smith - Introduction Video</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}