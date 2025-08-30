import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { ArrowLeft, ExternalLink, Users, TrendingUp, Clock, Award } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { navigateTo } from "../Router";

export function CaseStudyRoyalEnfield() {
  const heroRef = useRef(null);
  const overviewRef = useRef(null);
  const challengeRef = useRef(null);
  const researchRef = useRef(null);
  const solutionRef = useRef(null);
  const resultsRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true, amount: 0.3 });
  const isOverviewInView = useInView(overviewRef, { once: true, amount: 0.3 });
  const isChallengeInView = useInView(challengeRef, { once: true, amount: 0.3 });
  const isResearchInView = useInView(researchRef, { once: true, amount: 0.3 });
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
      <section ref={heroRef} className="pt-24 pb-16 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <Badge className="mb-6" variant="secondary">Mobile App Design</Badge>
            <h1 className="text-display-md mb-6">Royal Enfield Mobile App</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Redesigning the complete mobile experience for Royal Enfield, focusing on improving user engagement 
              and streamlining the motorcycle customization journey.
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>6 months</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4" />
                <span>Team of 8</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-4 h-4" />
                <span>UX Lead</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTU5Mjk5NzgfMA&ixlib=rb-4.1.0&q=80&w=1200"
              alt="Royal Enfield App Design"
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Project Overview */}
      <section ref={overviewRef} className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isOverviewInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <h2 className="text-display-sm mb-6">Project Overview</h2>
              <div className="prose prose-lg text-gray-600 space-y-6">
                <p>
                  Royal Enfield needed a complete mobile experience overhaul to better serve their passionate 
                  motorcycle community. The existing app struggled with poor user engagement, complex navigation, 
                  and limited customization features.
                </p>
                <p>
                  As the lead UX designer, I spearheaded the research, design, and implementation of a new mobile 
                  experience that would not only improve usability but also strengthen the emotional connection 
                  between riders and the Royal Enfield brand.
                </p>
                <p>
                  The project involved extensive user research, competitive analysis, design system creation, 
                  prototyping, and close collaboration with development teams to ensure pixel-perfect implementation.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isOverviewInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-heading-lg mb-4">My Role</h3>
                <div className="space-y-2">
                  {["UX Research", "UI Design", "Design System", "Team Lead", "Prototyping"].map((role, index) => (
                    <Badge key={index} variant="outline" className="mr-2 mb-2">
                      {role}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-heading-lg mb-4">Timeline</h3>
                <p className="text-gray-600">January 2024 - June 2024</p>
              </div>

              <div>
                <h3 className="text-heading-lg mb-4">Tools Used</h3>
                <div className="space-y-2">
                  {["Figma", "Principle", "Miro", "Hotjar", "Maze"].map((tool, index) => (
                    <div key={index} className="text-gray-600">{tool}</div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Challenge */}
      <section ref={challengeRef} className="py-16 px-6 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isChallengeInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-display-sm mb-6">The Challenge</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Royal Enfield's existing mobile app had significant usability issues and low user engagement, 
              failing to capture the passion and community spirit of their motorcycle enthusiasts.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Low Engagement",
                description: "Only 23% monthly active users with average session time of 1.2 minutes",
                icon: TrendingUp
              },
              {
                title: "Complex Navigation", 
                description: "Users struggled to find key features with 67% task failure rate",
                icon: Users
              },
              {
                title: "Limited Customization",
                description: "Basic bike customization tools that didn't reflect brand heritage",
                icon: Award
              }
            ].map((challenge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isChallengeInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
              >
                <challenge.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-heading-lg mb-4">{challenge.title}</h3>
                <p className="text-gray-600">{challenge.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Research & Insights */}
      <section ref={researchRef} className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isResearchInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-display-sm mb-6">Research & Insights</h2>
            <p className="text-xl text-gray-600 max-w-4xl">
              I conducted extensive user research to understand the needs, behaviors, and pain points 
              of Royal Enfield's diverse user base.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isResearchInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-heading-lg mb-6">Research Methods</h3>
              <div className="space-y-6">
                <div className="border-l-4 border-primary pl-6">
                  <h4 className="font-medium mb-2">User Interviews</h4>
                  <p className="text-gray-600">Conducted 24 in-depth interviews with existing Royal Enfield owners and potential customers</p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h4 className="font-medium mb-2">Usability Testing</h4>
                  <p className="text-gray-600">Tested current app with 18 users to identify major pain points and usability issues</p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h4 className="font-medium mb-2">Competitive Analysis</h4>
                  <p className="text-gray-600">Analyzed 8 automotive and motorcycle apps to identify industry best practices</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isResearchInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-heading-lg mb-6">Key Insights</h3>
              <div className="space-y-4">
                {[
                  "Users want to feel part of the Royal Enfield community through the app",
                  "Customization is crucial - riders see their bikes as personal expression",
                  "Service booking and tracking is a primary use case",
                  "Visual storytelling resonates more than feature lists",
                  "Riders value authenticity and heritage over flashy design"
                ].map((insight, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isResearchInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0" />
                    <p className="text-gray-600">{insight}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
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
              A completely reimagined mobile experience that celebrates Royal Enfield's heritage while 
              providing modern, intuitive functionality for today's riders.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isSolutionInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-heading-lg mb-6">Design Principles</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium mb-2 text-primary">Heritage-First Design</h4>
                  <p className="text-gray-600">Every design decision respects and amplifies Royal Enfield's rich heritage and craftsmanship</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2 text-primary">Community-Centered</h4>
                  <p className="text-gray-600">Features that foster connection between riders and celebrate the Royal Enfield community</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2 text-primary">Intuitive Functionality</h4>
                  <p className="text-gray-600">Complex features made simple through thoughtful information architecture and interaction design</p>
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
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTU5Mjk5NzgfMA&ixlib=rb-4.1.0&q=80&w=600"
                alt="App Design Process"
                className="w-full h-80 object-cover"
              />
            </motion.div>
          </div>

          {/* Key Features */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Smart Customizer",
                description: "AR-powered bike customization with real-time pricing"
              },
              {
                title: "Community Hub", 
                description: "Connect with fellow riders, share rides and experiences"
              },
              {
                title: "Service Assistant",
                description: "Seamless booking, tracking, and maintenance reminders"
              },
              {
                title: "Heritage Stories",
                description: "Immersive storytelling celebrating Royal Enfield legacy"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isSolutionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
              >
                <h4 className="font-medium mb-3">{feature.title}</h4>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </motion.div>
            ))}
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
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              The redesigned app significantly improved user engagement and strengthened the 
              Royal Enfield community connection.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              { metric: "200%", label: "Increase in User Engagement" },
              { metric: "85%", label: "Improvement in Task Success Rate" },
              { metric: "4.8/5", label: "Average App Store Rating" },
              { metric: "150%", label: "Increase in Service Bookings" }
            ].map((result, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isResultsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-heading-xl text-primary mb-2">{result.metric}</div>
                <div className="text-gray-600">{result.label}</div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isResultsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl p-8 text-center"
          >
            <h3 className="text-heading-lg mb-4">Project Recognition</h3>
            <p className="text-gray-600 mb-6">
              The Royal Enfield app redesign was featured in several design publications and 
              won the UX Design Award for Automotive Excellence in 2024.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary">UX Design Award 2024</Badge>
              <Badge variant="secondary">Design Excellence</Badge>
              <Badge variant="secondary">User Choice Award</Badge>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="container mx-auto max-w-4xl text-center">
          <h3 className="text-heading-lg mb-6">Interested in Similar Work?</h3>
          <p className="text-gray-600 mb-8">
            Let's discuss how I can help transform your product's user experience.
          </p>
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