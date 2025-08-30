import React from 'react';

// Simple icon components to avoid external dependencies
const ChevronRightIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

const SparklesIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3l3.5 3.5L5 10M19 3l-3.5 3.5L19 10M12 21V3M3 12h18" />
  </svg>
);

const CodeIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  </svg>
);

const BoltIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

const ShieldIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const StarIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero text-white">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        
        {/* Navigation */}
        <nav className="relative z-10 px-6 py-6">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <span className="text-2xl font-bold">Claudable</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="hover:text-indigo-300 transition-colors">Features</a>
              <a href="#testimonials" className="hover:text-indigo-300 transition-colors">Testimonials</a>
              <a href="#pricing" className="hover:text-indigo-300 transition-colors">Pricing</a>
              <button className="px-6 py-2 rounded-full bg-white text-slate-900 hover:bg-gray-100 transition-all transform hover:scale-105 font-medium">
                Get Started
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 px-6 py-20 md:py-32">
          <div className="max-w-7xl mx-auto text-center">
            {/* Announcement Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8 animate-fadeInUp">
              <SparklesIcon />
              <span className="ml-2 text-sm font-medium">Introducing Claudable v2.0</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-hero mb-6 animate-fadeInUp delay-100">
              The Future of{' '}
              <span className="gradient-text">AI-Powered</span>{' '}
              Coding
            </h1>
            
            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-indigo-100 mb-10 max-w-4xl mx-auto leading-relaxed animate-fadeInUp delay-200">
              Experience intelligent code assistance that understands your context, 
              accelerates development, and delivers solutions tailored for modern developers.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fadeInUp delay-300">
              <button className="btn-primary px-8 py-4 rounded-xl text-white font-semibold text-lg flex items-center group">
                Start Coding for Free
                <ChevronRightIcon />
              </button>
              <button className="px-8 py-4 rounded-xl border-2 border-white/30 text-white hover:bg-white/10 transition-all font-semibold text-lg">
                Watch Demo
              </button>
            </div>

            {/* Hero Visual - Floating Cards */}
            <div className="relative max-w-5xl mx-auto animate-fadeIn delay-500">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="glass rounded-2xl p-6 animate-float">
                  <CodeIcon />
                  <h3 className="text-lg font-semibold mt-3 mb-2">Smart Code Generation</h3>
                  <p className="text-indigo-200 text-sm">AI-powered code suggestions and auto-completion</p>
                </div>
                <div className="glass rounded-2xl p-6 animate-float delay-200" style={{animationDelay: '1s'}}>
                  <BoltIcon />
                  <h3 className="text-lg font-semibold mt-3 mb-2">Lightning Fast</h3>
                  <p className="text-indigo-200 text-sm">Instant responses and real-time collaboration</p>
                </div>
                <div className="glass rounded-2xl p-6 animate-float delay-300" style={{animationDelay: '2s'}}>
                  <ShieldIcon />
                  <h3 className="text-lg font-semibold mt-3 mb-2">Enterprise Ready</h3>
                  <p className="text-indigo-200 text-sm">Secure, scalable, and compliant solutions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-section mb-6 text-foreground animate-fadeInUp">
              Why Developers Choose{' '}
              <span className="gradient-text">Claudable</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fadeInUp delay-100">
              Built for the modern development workflow with cutting-edge AI technology
              and intuitive design that scales with your team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <CodeIcon />,
                title: "Intelligent Code Assistance",
                description: "Advanced AI that understands your codebase context and provides relevant suggestions, bug fixes, and optimizations in real-time."
              },
              {
                icon: <BoltIcon />,
                title: "Lightning Performance",
                description: "Optimized for speed with instant responses, minimal latency, and seamless integration into your existing development environment."
              },
              {
                icon: <ShieldIcon />,
                title: "Enterprise Security",
                description: "Bank-level encryption, SOC 2 compliance, and on-premise deployment options to keep your code secure and private."
              },
              {
                icon: <SparklesIcon />,
                title: "Multi-Language Support",
                description: "Works with 40+ programming languages including Python, JavaScript, TypeScript, Go, Rust, and many more."
              },
              {
                icon: <CodeIcon />,
                title: "Team Collaboration",
                description: "Share insights, code snippets, and AI-generated solutions across your development team with built-in collaboration tools."
              },
              {
                icon: <BoltIcon />,
                title: "Continuous Learning",
                description: "AI model that learns from your coding patterns and team preferences to provide increasingly personalized assistance."
              }
            ].map((feature, index) => (
              <div key={index} className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-scaleIn delay-${(index + 1) * 100}`}>
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center text-white mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-section mb-6 text-foreground animate-fadeInUp">
              Trusted by{' '}
              <span className="gradient-text">10,000+</span>{' '}
              Developers
            </h2>
            <p className="text-xl text-muted-foreground animate-fadeInUp delay-100">
              From startups to Fortune 500 companies
            </p>
          </div>

          {/* Company Logos */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center mb-20 opacity-60">
            {['TechCorp', 'StartupXYZ', 'DevStudio', 'CodeLabs', 'InnovateCo', 'BuildRight'].map((company, index) => (
              <div key={index} className={`text-2xl font-bold text-muted-foreground animate-fadeIn delay-${index * 100}`}>
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 px-6 gradient-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-section mb-6 text-foreground animate-fadeInUp">
              What Developers Are Saying
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Chen",
                role: "Senior Software Engineer",
                company: "TechCorp",
                content: "Claudable has revolutionized my development workflow. The AI suggestions are incredibly accurate and have reduced my debugging time by 70%.",
                rating: 5
              },
              {
                name: "Marcus Rodriguez",
                role: "Full Stack Developer",
                company: "StartupXYZ",
                content: "The code generation capabilities are mind-blowing. It's like having a senior developer pair programming with you 24/7.",
                rating: 5
              },
              {
                name: "Elena Kowalski",
                role: "DevOps Engineer",
                company: "CloudScale",
                content: "The security features and enterprise-grade performance make Claudable perfect for our compliance requirements.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className={`bg-white rounded-2xl p-8 shadow-lg animate-slideInLeft delay-${index * 100}`}>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic leading-relaxed">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-lg mr-4">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role} at {testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-section mb-6 text-foreground animate-fadeInUp">
              Simple, Transparent{' '}
              <span className="gradient-text">Pricing</span>
            </h2>
            <p className="text-xl text-muted-foreground animate-fadeInUp delay-100">
              Choose the plan that fits your development needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Free",
                price: "$0",
                period: "forever",
                description: "Perfect for individual developers",
                features: [
                  "Up to 100 AI suggestions/month",
                  "Basic code completion",
                  "Community support",
                  "Single workspace"
                ],
                popular: false
              },
              {
                name: "Pro",
                price: "$29",
                period: "per month",
                description: "For professional developers",
                features: [
                  "Unlimited AI suggestions",
                  "Advanced code generation",
                  "Priority support",
                  "Multiple workspaces",
                  "Team collaboration",
                  "Custom integrations"
                ],
                popular: true
              },
              {
                name: "Enterprise",
                price: "Custom",
                period: "contact us",
                description: "For teams and organizations",
                features: [
                  "Everything in Pro",
                  "On-premise deployment",
                  "SSO integration",
                  "Advanced analytics",
                  "Dedicated support",
                  "Custom AI training"
                ],
                popular: false
              }
            ].map((plan, index) => (
              <div key={index} className={`relative bg-white rounded-2xl p-8 border-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-scaleIn delay-${index * 100} ${plan.popular ? 'border-brand-primary shadow-brand' : 'border-border shadow-lg'}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="gradient-primary px-4 py-2 rounded-full text-white text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground mb-4">{plan.description}</p>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-muted-foreground">/{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <CheckIcon />
                      <span className="ml-3 text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3 rounded-xl font-semibold transition-all ${plan.popular ? 'btn-primary text-white' : 'border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white'}`}>
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 px-6 gradient-hero text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-section mb-6 animate-fadeInUp">
            Ready to Transform Your{' '}
            <span className="gradient-text">Development Workflow?</span>
          </h2>
          <p className="text-xl text-indigo-100 mb-10 leading-relaxed animate-fadeInUp delay-100">
            Join thousands of developers who have already discovered the power of AI-assisted coding.
            Start your free trial today and experience the future of development.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fadeInUp delay-200">
            <button className="btn-primary px-8 py-4 rounded-xl text-white font-semibold text-lg flex items-center group">
              Start Your Free Trial
              <ChevronRightIcon />
            </button>
            <button className="px-8 py-4 rounded-xl border-2 border-white/30 text-white hover:bg-white/10 transition-all font-semibold text-lg">
              Schedule Demo
            </button>
          </div>

          <p className="text-sm text-indigo-200 mt-6 animate-fadeInUp delay-300">
            No credit card required • 14-day free trial • Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                  <span className="text-white font-bold text-lg">C</span>
                </div>
                <span className="text-2xl font-bold">Claudable</span>
              </div>
              <p className="text-gray-400 mb-4">
                The future of AI-powered coding assistance, designed for modern developers.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Claudable. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}