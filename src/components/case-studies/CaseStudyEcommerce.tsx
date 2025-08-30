import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { ArrowLeft, ExternalLink, ShoppingCart, Users, TrendingUp } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { navigateTo } from "../Router";

export function CaseStudyEcommerce() {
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
      <section ref={heroRef} className="pt-24 pb-16 px-6 bg-gradient-to-br from-green-50 to-white">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <Badge className="mb-6" variant="secondary">E-commerce Design</Badge>
            <h1 className="text-display-md mb-6">E-commerce Platform Redesign</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Complete redesign of a multi-vendor e-commerce platform, focusing on improving conversion rates 
              and user experience, resulting in a 65% increase in user engagement and 40% boost in sales.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1694599048261-a1de00f0117e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx8fDE3NTU4NDExNjV8MA&ixlib=rb-4.1.0&q=80&w=1200"
              alt="E-commerce Platform"
              className="w-full h-96 object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Key Achievements */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Conversion Optimization",
                description: "Redesigned checkout flow increased conversion rates by 40%",
                icon: ShoppingCart
              },
              {
                title: "User Engagement", 
                description: "65% increase in user engagement through improved navigation",
                icon: Users
              },
              {
                title: "Sales Growth",
                description: "40% boost in overall sales within 3 months of launch",
                icon: TrendingUp
              }
            ].map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isHeroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
              >
                <achievement.icon className="w-12 h-12 text-green-600 mb-4" />
                <h3 className="text-heading-lg mb-4">{achievement.title}</h3>
                <p className="text-gray-600">{achievement.description}</p>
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
            <h2 className="text-display-sm mb-6">Project Impact</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { metric: "65%", label: "Increase in User Engagement" },
              { metric: "40%", label: "Boost in Overall Sales" },
              { metric: "8 months", label: "Project Duration" },
              { metric: "4.9/5", label: "User Satisfaction Rating" }
            ].map((result, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isResultsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-heading-xl text-green-600 mb-2">{result.metric}</div>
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