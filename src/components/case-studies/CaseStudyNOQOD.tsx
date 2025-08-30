import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { ArrowLeft, ExternalLink, BarChart3, Database, Shield } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { navigateTo } from "../Router";

export function CaseStudyNOQOD() {
  const heroRef = useRef(null);
  const challengeRef = useRef(null);
  const solutionRef = useRef(null);
  const resultsRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true, amount: 0.3 });
  const isChallengeInView = useInView(challengeRef, { once: true, amount: 0.3 });
  const isSolutionInView = useInView(solutionRef, { once: true, amount: 0.3 });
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
      <section ref={heroRef} className="pt-24 pb-16 px-6 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <Badge className="mb-6" variant="secondary">Dashboard Design</Badge>
            <h1 className="text-display-md mb-6">NOQOD Payment Dashboard</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Designed a comprehensive analytics dashboard for NOQOD's fintech platform, creating intuitive data 
              visualizations and streamlined workflows that improved user productivity by 40%.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx8fDE3NTU5MDQ0Mjl8MA&ixlib=rb-4.1.0&q=80&w=1200"
              alt="NOQOD Dashboard"
              className="w-full h-96 object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Challenge */}
      <section ref={challengeRef} className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isChallengeInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-display-sm mb-6">The Challenge</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              NOQOD's existing dashboard was overwhelmed with data but lacked clear insights, making it difficult 
              for users to make informed financial decisions quickly.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Information Overload",
                description: "Users struggled to find relevant data among hundreds of metrics and charts",
                icon: BarChart3
              },
              {
                title: "Poor Data Hierarchy", 
                description: "Critical financial information was buried deep in complex navigation structures",
                icon: Database
              },
              {
                title: "Security Concerns",
                description: "Sensitive financial data needed secure yet accessible presentation methods",
                icon: Shield
              }
            ].map((challenge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isChallengeInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
              >
                <challenge.icon className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-heading-lg mb-4">{challenge.title}</h3>
                <p className="text-gray-600">{challenge.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution */}
      <section ref={solutionRef} className="py-16 px-6 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isSolutionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-display-sm mb-6">The Solution</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              A redesigned dashboard with intelligent data prioritization, customizable views, and intuitive 
              visualizations that make complex financial data actionable.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isSolutionInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-heading-lg mb-6">Key Improvements</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium mb-2 text-blue-600">Smart Data Prioritization</h4>
                  <p className="text-gray-600">AI-driven insights surface the most relevant information based on user behavior and business context</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2 text-blue-600">Customizable Widgets</h4>
                  <p className="text-gray-600">Users can personalize their dashboard with drag-and-drop widgets and saved layouts</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2 text-blue-600">Real-time Collaboration</h4>
                  <p className="text-gray-600">Team features for sharing insights, annotations, and collaborative decision-making</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isSolutionInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-2xl overflow-hidden shadow-lg"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTU5Mjk5NzgfMA&ixlib=rb-4.1.0&q=80&w=600"
                alt="Dashboard Design Process"
                className="w-full h-80 object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section ref={resultsRef} className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isResultsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-display-sm mb-6">Impact & Results</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { metric: "40%", label: "Increase in User Productivity" },
              { metric: "60%", label: "Reduction in Task Completion Time" },
              { metric: "92%", label: "User Satisfaction Score" },
              { metric: "35%", label: "Decrease in Support Tickets" }
            ].map((result, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isResultsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-heading-xl text-blue-600 mb-2">{result.metric}</div>
                <div className="text-gray-600">{result.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 px-6 bg-gray-50">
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