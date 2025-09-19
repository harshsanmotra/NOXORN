import Navigation from './components/Navigation';
import Footer from './components/Footer';
import LogoIcon from './components/LogoIcon';
import LogoText from './components/LogoText';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 md:pt-28 min-h-[calc(100vh-3.5rem)] flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            {/* Hero Logo */}
            <div className="mb-8 sm:mb-10 flex justify-center items-center space-x-2 sm:space-x-3 animate-fade-in">
              <LogoIcon size="md" />
              <LogoText size="md" />
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black leading-tight mb-4 sm:mb-6 text-white animate-slide-up">
              Robotic
              <br />
              <span className="text-gradient">Automation</span>
              <br />
              Solutions
            </h1>
            
            <p className="text-lg sm:text-xl text-neutral-300 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed animate-slide-up">
              Transform your facility operations with cutting-edge robotic solutions and real-time inventory management
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-12 sm:mb-16 animate-slide-up">
              <Link href="#contact" className="btn btn-primary text-base sm:text-lg px-6 sm:px-8 py-3 w-full sm:w-auto">
                Get Started
              </Link>
              <Link href="#solutions" className="btn btn-secondary text-base sm:text-lg px-6 sm:px-8 py-3 w-full sm:w-auto">
                Learn More
              </Link>
            </div>

            {/* Feature Tags */}
            <div className="flex flex-wrap justify-center gap-4 text-sm animate-slide-up">
              <span className="px-4 py-2 bg-neutral-800 text-neutral-300 rounded-full border border-neutral-700">
                Floor Care Automation
              </span>
              <span className="px-4 py-2 bg-neutral-800 text-neutral-300 rounded-full border border-neutral-700">
                Inventory Visibility
              </span>
              <span className="px-4 py-2 bg-neutral-800 text-neutral-300 rounded-full border border-neutral-700">
                AI-Powered Systems
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="solutions" className="py-20 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-white">
              Why Choose NOXORN?
            </h2>
            <p className="text-xl text-neutral-300 max-w-2xl mx-auto">
              Proven solutions that deliver measurable results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Advanced Robotics",
                description: "State-of-the-art robotic systems with AI-powered navigation and precision control",
                icon: "🤖"
              },
              {
                title: "Real-time Analytics",
                description: "Comprehensive data insights and performance monitoring for optimal operations",
                icon: "📊"
              },
              {
                title: "Scalable Solutions",
                description: "Flexible systems that grow with your business needs and operational requirements",
                icon: "⚡"
              }
            ].map((feature, index) => (
              <div key={index} className="card text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
                <p className="text-neutral-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-4 text-white">About NOXORN</h2>
            <p className="text-neutral-300">We build dependable automation that’s simple to operate and delivers clear ROI.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-neutral-900 via-black to-neutral-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">
            Ready to Transform Your Facility?
          </h2>
          <p className="text-xl text-neutral-300 mb-8">
            Join leading organizations using NOXORN solutions to revolutionize their operations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="#contact" className="btn btn-primary">
              Contact Us
            </Link>
            <Link href="#solutions" className="btn btn-secondary">
              View Solutions
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}