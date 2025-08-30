import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { ArrowLeft, ExternalLink, Smartphone, Shield, Star } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { navigateTo } from "../Router";

export function CaseStudyFintech() {
  const heroRef = useRef(null);
  const resultsRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true, amount: 0.3 });
  const isResultsInView = useInView(resultsRef, { once: true, amount: 0.3 });

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={() => navigateTo('home')}
            className="flex items-center space-x-2 hover:bg-gray-100"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Button>
          <div className="text-sm text-gray-600">Case Study</div>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="pt-24 pb-16 px-6 bg-gradient-to-br from-purple-50 to-white">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <Badge className="mb-6" variant="secondary">Mobile Banking</Badge>
            <h1 className="text-display-md mb-6">FinTech Mobile Banking App</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Designed a secure and user-friendly mobile banking application with advanced financial management 
              features, implementing zero-trust security principles while maintaining intuitive user flows.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1668091818168-61a18ea51275?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTU5Mjk5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1200"
              alt="Mobile Banking App"
              className="w-full h-96 object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Secure Design",
                description: "Zero-trust security principles with biometric authentication",
                icon: Shield
              },
              {
                title: "Mobile-First", 
                description: "Optimized for mobile with intuitive gesture-based navigation",
                icon: Smartphone
              },
              {
                title: "User Satisfaction",
                description: "95% user satisfaction rate with excellent App Store reviews",
                icon: Star
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isHeroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
              >
                <feature.icon className="w-12 h-12 text-purple-600 mb-4" />
                <h3 className="text-heading-lg mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section ref={resultsRef} className="py-16 px-6 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isResultsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-display-sm mb-6">Project Success</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { metric: "95%", label: "User Satisfaction Rate" },
              { metric: "5 months", label: "Development Timeline" },
              { metric: "4.8/5", label: "App Store Rating" },
              { metric: "Zero", label: "Security Breaches" }
            ].map((result, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isResultsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-heading-xl text-purple-600 mb-2">{result.metric}</div>
                <div className="text-gray-600">{result.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              onClick={() => navigateTo('home')}
              className="flex items-center space-x-2"
            >
              <span>View More Projects</span>
              <ExternalLink className="w-4 h-4" />
            </Button>
            <Button variant="outline">Get in Touch</Button>
          </div>
        </div>
      </section>
    </div>
  );
}