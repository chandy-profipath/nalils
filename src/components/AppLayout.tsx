import React, { useState, useEffect } from 'react';
import TeamPage from './TeamPage';

// Image URLs
const heroImages = [
  'https://d64gsuwffb70l.cloudfront.net/6949a4892c18f97ce0a67da3_1766434012386_9c8af4c7.png',
  'https://d64gsuwffb70l.cloudfront.net/6949a4892c18f97ce0a67da3_1766434008464_333d2c7d.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6949a4892c18f97ce0a67da3_1766434009976_3bc05109.jpg',
];

const awardImages = [
  'data:image/jpeg;base64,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',
  'https://d64gsuwffb70l.cloudfront.net/6949a4892c18f97ce0a67da3_1766434031659_2a2f49ed.png',
  'https://d64gsuwffb70l.cloudfront.net/6949a4892c18f97ce0a67da3_1766434033490_af18618c.png',
  'https://d64gsuwffb70l.cloudfront.net/6949a4892c18f97ce0a67da3_1766434029921_918d63a8.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6949a4892c18f97ce0a67da3_1766434036443_3322be8f.png',
  'https://d64gsuwffb70l.cloudfront.net/6949a4892c18f97ce0a67da3_1766434031943_6694d31b.jpg',
];

const educationImages = [
  'https://d64gsuwffb70l.cloudfront.net/6949a4892c18f97ce0a67da3_1766434057919_a81c6628.png',
  'https://d64gsuwffb70l.cloudfront.net/6949a4892c18f97ce0a67da3_1766434051942_092ed632.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6949a4892c18f97ce0a67da3_1766434053855_84d8f220.jpg',
];

const industrialImages = [
  'https://d64gsuwffb70l.cloudfront.net/6949a4892c18f97ce0a67da3_1766434087465_9e0f38fa.png',
  'https://d64gsuwffb70l.cloudfront.net/6949a4892c18f97ce0a67da3_1766434074973_a1482e95.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6949a4892c18f97ce0a67da3_1766434080376_f0712793.png',
];

const aiImages = [
  'https://d64gsuwffb70l.cloudfront.net/6949a4892c18f97ce0a67da3_1766434109941_dba78848.png',
  'https://d64gsuwffb70l.cloudfront.net/6949a4892c18f97ce0a67da3_1766434104906_0cc9e504.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6949a4892c18f97ce0a67da3_1766434111357_f26b7f70.png',
];

const clientLogos = [
  'data:image/jpeg;base64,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',
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAcCAMAAABIzV/hAAAAVFBMVEVHcEzdDxXgDxjkERjADBKiBg3hEBjhERjhERjhERfPDxXeEBbeEBbhEBjcEBbhERfhDhbaDhXVDxTpExrZDxXjDxbeEBbeEBjkERjhERjCDRPeERiGojSOAAAAHHRSTlMAJVhQECm7/9+RQjqb0UgyBXBj/KsdKuyIfxdftPMaeAAAAJVJREFUeAHdy4VhACEMAMDgTj4v6P5z1p3vAO2hMfgfGOdcPG25VJQ2LyxbSs74EFNG3G5K5PdEXMEqHuZ8Og4WF9tKooISFlRbrw3ujJ7scV+C7RLWwy+Gupt4Ph/B696AI0OOAUOWGULOOWSGuTA/4aTmNI+6C0qjkztdJ9pdmx2wlIKjeDYwyEs+Rey6GBY54C97BA+yCDLcwXYHAAAAAElFTkSuQmCC',
  'https://d64gsuwffb70l.cloudfront.net/6949a4892c18f97ce0a67da3_1766434132370_45e0700a.jpg',
  'https://d64gsuwffb70l.cloudfront.net/6949a4892c18f97ce0a67da3_1766434132629_3503a818.jpg',
];

// Software data
const educationSoftware = [
  { id: 1, name: 'EduLearn Pro', description: 'Comprehensive learning management system for schools and universities', client: 'Oxford Academy', image: educationImages[0], link: '#' },
  { id: 2, name: 'StudentTrack', description: 'Real-time student performance analytics and reporting platform', client: 'Cambridge Schools', image: educationImages[1], link: '#' },
  { id: 3, name: 'VirtualClass', description: 'Interactive virtual classroom with AI-powered engagement tools', client: 'Global Education Inc', image: educationImages[2], link: '#' },
];

const industrialSoftware = [
  { id: 1, name: 'FactoryOS', description: 'Complete factory floor management and automation system', client: 'Linar Logistics', image: industrialImages[0], link: '#' },
  { id: 2, name: 'SupplyChain Pro', description: 'End-to-end supply chain visibility and optimization', client: 'UK Manufacturing Ltd', image: industrialImages[1], link: '#' },
  { id: 3, name: 'QualityGuard', description: 'AI-powered quality control and defect detection system', client: 'Precision Industries', image: industrialImages[2], link: '#' },
];

const aiSoftware = [
  { id: 1, name: 'Hurudza AI', description: 'Intelligent famers virtual assistant with natural language processing', client: 'Hurudza', image: aiImages[0], link: 'https://hurudzaii.vercel.app/' },
  { id: 2, name: 'PredictAI', description: 'Predictive analytics engine for business intelligence', client: 'Finance Plus', image: aiImages[1], link: '#' },
  { id: 3, name: 'VisionAI', description: 'Computer vision solution for automated inspection', client: 'AutoMakers Inc', image: aiImages[2], link: '#' },
];

const awards = [
  { id: 1, name: 'ZITF 2024 YOUNG INNOVATORS FORUM 2ND PLACE', org: 'Tech Excellence Awards', image: awardImages[0] },
  { id: 3, name: 'AI Excellence Award', org: 'Global AI Summit', image: awardImages[2] },
  { id: 4, name: 'Education Tech Leader', org: 'EdTech Awards', image: awardImages[3] },
  { id: 5, name: 'Industry 4.0 Pioneer', org: 'Manufacturing Awards', image: awardImages[4] },
];

const AppLayout: React.FC = () => {
  const [currentHeroImage, setCurrentHeroImage] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState<{ [key: string]: boolean }>({});
  const [currentPage, setCurrentPage] = useState<'home' | 'team'>('home');

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      const sections = ['home', 'education', 'industrial', 'ai', 'awards', 'clients', 'contact'];
      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.75) {
            setIsVisible((prev) => ({ ...prev, [section]: true }));
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'team') {
      setCurrentPage('team');
      window.scrollTo(0, 0);
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsMenuOpen(false);
    }
  };

  const SoftwareCard = ({ software, delay }: { software: typeof educationSoftware[0]; delay: number }) => (
    <div
      className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-cyan-500/20"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={software.image}
          alt={software.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">{software.name}</h3>
        <p className="text-slate-400 text-sm mb-4">{software.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-cyan-400 font-medium">Client: {software.client}</span>
          <a
            href={software.link}
            className="flex items-center gap-2 text-sm text-white hover:text-cyan-400 transition-colors"
          >
            View Project
            <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );

  // Show Team Page
  if (currentPage === 'team') {
    return <TeamPage onBack={() => { setCurrentPage('home'); window.scrollTo(0, 0); }} />;
  }

  return (
    <div className="min-h-screen bg-[#0A1128] text-white overflow-x-hidden">
      {/* Custom CSS for animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(0, 217, 255, 0.3); }
          50% { box-shadow: 0 0 40px rgba(0, 217, 255, 0.6); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
        .animate-slide-up { animation: slide-up 0.8s ease-out forwards; }
        .animate-fade-in { animation: fade-in 1s ease-out forwards; }
        .gradient-animate {
          background-size: 200% 200%;
          animation: gradient-shift 8s ease infinite;
        }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrollY > 50 ? 'bg-slate-900/95 backdrop-blur-xl shadow-2xl' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center font-bold text-xl animate-pulse-glow">
                NI
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Nalils Innovations
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {['Home', 'Education', 'Industrial', 'AI', 'Awards', 'Team', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-all duration-300 hover:text-cyan-400 ${
                    activeSection === item.toLowerCase() ? 'text-cyan-400' : 'text-slate-300'
                  }`}
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => scrollToSection('contact')}
                className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 hover:scale-105"
              >
                Start Project
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-96' : 'max-h-0'}`}>
          <div className="px-4 py-4 bg-slate-900/95 backdrop-blur-xl border-t border-slate-800">
            {['Home', 'Education', 'Industrial', 'AI', 'Awards', 'Team', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="block w-full text-left py-3 text-slate-300 hover:text-cyan-400 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        {heroImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentHeroImage ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={img}
              alt=""
              className="w-full h-full object-cover"
              style={{ transform: `scale(${1 + scrollY * 0.0005})` }}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1128]/80 via-[#0A1128]/60 to-[#0A1128]" />

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 rounded-full bg-cyan-500/20 blur-xl animate-float" />
        <div className="absolute bottom-1/4 right-10 w-32 h-32 rounded-full bg-blue-500/20 blur-xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 rounded-full bg-purple-500/20 blur-xl animate-float" style={{ animationDelay: '4s' }} />

        {/* Hero Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          <div className="animate-slide-up">
            <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-400 text-sm font-medium mb-6 border border-cyan-500/30">
              Transforming Industries Through Innovation
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent gradient-animate">
                Intelligent Software
              </span>
              <br />
              <span className="text-white">Solutions</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10">
              We craft cutting-edge education, industrial, and AI-powered software that drives digital transformation for businesses worldwide.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => scrollToSection('education')}
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-lg font-semibold hover:shadow-2xl hover:shadow-cyan-500/40 transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                Explore Our Work
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 border-2 border-slate-500 rounded-full text-lg font-semibold hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300"
              >
                Get In Touch
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            {[
              { value: '50+', label: 'Projects Delivered' },
              { value: '30+', label: 'Happy Clients' },
              { value: '6', label: 'Industry Awards' },
              { value: '10+', label: 'Years Experience' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-slate-400 mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Education Software Section */}
      <section id="education" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1128] via-slate-900/50 to-[#0A1128]" />
        <div className={`max-w-7xl mx-auto px-4 relative z-10 transition-all duration-1000 ${isVisible.education ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-green-500/20 text-green-400 text-sm font-medium mb-4 border border-green-500/30">
              Education Technology
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                Education Software
              </span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Revolutionizing learning experiences with intelligent platforms that engage students and empower educators.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {educationSoftware.map((software, index) => (
              <SoftwareCard key={software.id} software={software} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* Industrial Software Section */}
      <section id="industrial" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-900/10 via-transparent to-orange-900/10" />
        <div className={`max-w-7xl mx-auto px-4 relative z-10 transition-all duration-1000 ${isVisible.industrial ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-orange-500/20 text-orange-400 text-sm font-medium mb-4 border border-orange-500/30">
              Industrial Solutions
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
                Industrial Software
              </span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Powering Industry 4.0 with smart automation, real-time analytics, and seamless integration solutions.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industrialSoftware.map((software, index) => (
              <SoftwareCard key={software.id} software={software} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* AI Software Section */}
      <section id="ai" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-transparent to-purple-900/10" />
        <div className={`max-w-7xl mx-auto px-4 relative z-10 transition-all duration-1000 ${isVisible.ai ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-purple-500/20 text-purple-400 text-sm font-medium mb-4 border border-purple-500/30">
              Artificial Intelligence
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                AI-Powered Software
              </span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Harnessing the power of machine learning and neural networks to create intelligent solutions that learn and adapt.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {aiSoftware.map((software, index) => (
              <SoftwareCard key={software.id} software={software} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section id="awards" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1128] via-yellow-900/5 to-[#0A1128]" />
        <div className={`max-w-7xl mx-auto px-4 relative z-10 transition-all duration-1000 ${isVisible.awards ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-yellow-500/20 text-yellow-400 text-sm font-medium mb-4 border border-yellow-500/30">
              Recognition & Excellence
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">
                Awards & Achievements
              </span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Our commitment to excellence has been recognized by leading industry organizations worldwide.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {awards.map((award, index) => (
              <div
                key={award.id}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-yellow-500/20 hover:border-yellow-500/50 transition-all duration-500 hover:scale-105"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={award.image}
                    alt={award.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-yellow-500/20 to-transparent" />
                </div>
                <div className="p-5 text-center">
                  <h3 className="text-lg font-bold text-yellow-400 mb-1">{award.name}</h3>
                  <p className="text-slate-400 text-sm">{award.org}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Team CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/20 via-purple-900/20 to-cyan-900/20" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-3xl p-12 border border-slate-700/50">
            <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-400 text-sm font-medium mb-4 border border-cyan-500/30">
              The People Behind Innovation
            </span>
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Meet Our Team
              </span>
            </h2>
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
              Get to know the talented individuals who make Nalils Innovations a leader in software development.
            </p>
            <button
              onClick={() => scrollToSection('team')}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-lg font-semibold hover:shadow-2xl hover:shadow-cyan-500/40 transition-all duration-300 hover:scale-105 flex items-center gap-2 mx-auto"
            >
              View Our Team
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section id="clients" className="py-24 relative">
        <div className={`max-w-7xl mx-auto px-4 transition-all duration-1000 ${isVisible.clients ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-400 text-sm font-medium mb-4 border border-cyan-500/30">
              Trusted Partners
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Companies We've Worked With
              </span>
            </h2>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8">
            {clientLogos.map((logo, index) => (
              <div
                key={index}
                className="flex items-center justify-center p-6 rounded-xl bg-slate-800/30 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:scale-105"
              >
                <img src={logo} alt={`Client ${index + 1}`} className="w-16 h-16 object-contain filter grayscale hover:grayscale-0 transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1128] via-cyan-900/10 to-[#0A1128]" />
        <div className={`max-w-7xl mx-auto px-4 relative z-10 transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-400 text-sm font-medium mb-4 border border-cyan-500/30">
              Get In Touch
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Contact Us
              </span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Ready to transform your business with innovative software solutions? Let's start a conversation.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50">
              <h3 className="text-2xl font-bold text-white mb-6">Send Us a Message</h3>
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Thank you for your message! We will get back to you soon.'); }}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Name</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-600 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all outline-none text-white"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-600 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all outline-none text-white"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Subject</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-600 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all outline-none text-white"
                    placeholder="How can we help?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                  <textarea
                    rows={5}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-600 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all outline-none text-white resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl text-lg font-semibold hover:shadow-2xl hover:shadow-cyan-500/40 transition-all duration-300 hover:scale-[1.02]"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              {/* Address */}
              <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Office Address</h4>
                    <p className="text-slate-400">
                      28 Perth Road<br />
                      High Wycombe<br />
                      Buckinghamshire
                    </p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Email Us</h4>
                    <div className="space-y-1">
                      <a href="mailto:Info@linarlogistic.co.uk" className="block text-slate-400 hover:text-cyan-400 transition-colors">Info@linarlogistic.co.uk</a>
                      <a href="mailto:chandiwanablessing@outlook.com" className="block text-slate-400 hover:text-cyan-400 transition-colors">chandiwanablessing@outlook.com</a>
                      <a href="mailto:narboth@linarlogistics.co.uk" className="block text-slate-400 hover:text-cyan-400 transition-colors">narboth@linarlogistics.co.uk</a>
                      <a href="mailto:farai@linarlogistics.co.uk" className="block text-slate-400 hover:text-cyan-400 transition-colors">farai@linarlogistics.co.uk</a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Call Us</h4>
                    <div className="space-y-1">
                      <a href="tel:+447737115471" className="block text-slate-400 hover:text-cyan-400 transition-colors">+44 7737 115471</a>
                      <a href="tel:+447345994556" className="block text-slate-400 hover:text-cyan-400 transition-colors">+44 7345 994556</a>
                      <a href="tel:+263781678806" className="block text-slate-400 hover:text-cyan-400 transition-colors">+263 781 678806</a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
                <h4 className="text-lg font-semibold text-white mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  <a
                    href="https://facebook.com/nalilsinnovations"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center hover:bg-blue-600 transition-all duration-300 hover:scale-110"
                  >
                    <svg className="w-6 h-6 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                  <a
                    href="https://instagram.com/nalilsinnovations"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-pink-600/20 flex items-center justify-center hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:scale-110"
                  >
                    <svg className="w-6 h-6 text-pink-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                  <a
                    href="https://tiktok.com/@nalilsinnovations"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-slate-600/20 flex items-center justify-center hover:bg-slate-800 transition-all duration-300 hover:scale-110"
                  >
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-slate-900/50 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Company Info */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center font-bold text-xl">
                  NI
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Nalils Innovations
                </span>
              </div>
              <p className="text-slate-400 mb-6 max-w-md">
                Transforming industries through intelligent software solutions. We specialize in education technology, industrial automation, and AI-powered applications.
              </p>
              <div className="flex gap-4">
                <a href="https://facebook.com/nalilsinnovations" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a href="https://instagram.com/nalilsinnovations" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-600 transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a href="https://tiktok.com/@nalilsinnovations" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {['Home', 'Education Software', 'Industrial Software', 'AI Solutions', 'Awards', 'Team', 'Contact'].map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => scrollToSection(link.toLowerCase().split(' ')[0])}
                      className="text-slate-400 hover:text-cyan-400 transition-colors"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-6">Contact</h4>
              <ul className="space-y-3 text-slate-400">
                <li>28 Perth Road</li>
                <li>High Wycombe, Buckinghamshire</li>
                <li className="pt-2">
                  <a href="mailto:Info@linarlogistic.co.uk" className="hover:text-cyan-400 transition-colors">
                    Info@linarlogistic.co.uk
                  </a>
                </li>
                <li>
                  <a href="tel:+447737115471" className="hover:text-cyan-400 transition-colors">
                    +44 7737 115471
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">
              © 2024 Nalils Innovations. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-slate-500">
              <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AppLayout;
