'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  ArrowRight, 
  Menu, 
  X, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  CheckCircle2, 
  Truck, 
  Gps, 
  Route, 
  Headphones, 
  ImageOff,
  Star,
  Quote,
  Send,
  Zap
} from 'lucide-react';

// --- Types ---
interface Product {
  name: string;
  description: string;
  price: string;
  image_url: string;
}

interface Feature {
  title: string;
  description: string;
  icon: string;
}

interface Testimonial {
  name: string;
  text: string;
  role: string;
}

// --- Components ---

const SafeImage = ({ src, alt, fill, width, height, className, priority }: any) => {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-secondary ${className}`}>
        <ImageOff size={32} className="text-white/20" />
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={!fill ? width : undefined}
      height={!fill ? height : undefined}
      className={className}
      priority={priority}
      onError={() => setError(true)}
    />
  );
};

const useScrollReveal = () => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, isVisible };
};

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const brand = {
    name: "Oya Logistics",
    tagline: "Accelerating Port Harcourt, Connecting Nigeria.",
    description: "Oya Logistics is a cutting-edge, tech-driven delivery and logistics company specializing in fast, reliable shipment solutions across Port Harcourt and the wider Nigerian network."
  };

  const images = {
    hero: "https://picsum.photos/seed/logistics0/1920/1080",
    about: "https://picsum.photos/seed/logistics1/800/600",
    products: [
      "https://picsum.photos/seed/logistics2/800/600",
      "https://picsum.photos/seed/logistics3/800/600",
      "https://picsum.photos/seed/logistics4/800/600"
    ]
  };

  const products: Product[] = [
    { name: "Standard City Drop", description: "Same-day local delivery within Port Harcourt metro area. Trackable via app.", price: "₦1,800", image_url: images.products[0] },
    { name: "Express Intercity", description: "Next-day delivery to major South-South cities (e.g., Calabar, Warri).", price: "₦4,500", image_url: images.products[1] },
    { name: "Nationwide Cargo", description: "Overnight and 48-hour delivery for medium to large parcels across Nigeria.", price: "₦12,000", image_url: images.products[2] }
  ];

  const features: Feature[] = [
    { title: "Real-Time Tracking", description: "Monitor your package's exact location from pickup to delivery via our live map interface.", icon: "gps" },
    { title: "AI Route Optimization", description: "Our proprietary algorithm minimizes transit time and fuel consumption, ensuring the fastest route.", icon: "route" },
    { title: "24/7 Support", description: "Dedicated customer support available around the clock via chat, phone, and app.", icon: "support" }
  ];

  const testimonials: Testimonial[] = [
    { name: "Chidi M.", text: "Oya Logistics cut our dispatch time by 40%. The app integration is flawless.", role: "CEO, TechSolutions Ltd." },
    { name: "Aisha B.", text: "The real-time tracking is a game-changer for our inventory management. Highly recommend the Express service.", role: "Small Business Owner" }
  ];

  const stats = [
    { number: "99.8%", label: "On-Time Delivery", icon: CheckCircle2 },
    { number: "500+", label: "Daily Shipments", icon: Truck },
    { number: "30+", label: "Service Hubs", icon: MapPin }
  ];

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Pricing", href: "#products" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" }
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'gps': return <Zap className="text-accent" />;
      case 'route': return <Route className="text-accent" />;
      case 'support': return <Headphones className="text-accent" />;
      default: return <Zap className="text-accent" />;
    }
  };

  return (
    <div className="relative">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#home" className="font-heading text-2xl font-black text-white tracking-tighter">
            OYA<span className="text-accent"> LOGISTICS</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="text-sm font-medium hover:text-accent transition-colors">
                {link.name}
              </a>
            ))}
            <a href="#contact" className="bg-accent text-black px-6 py-2.5 rounded-full font-bold text-sm hover:scale-105 transition-all">
              GET A QUOTE
            </a>
          </div>

          <button className="md:hidden text-white" onClick={() => setMenuOpen(true)}>
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-[60] transition-opacity duration-300 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
        <div className={`absolute right-0 top-0 h-full w-[80%] max-w-sm bg-primary p-8 transition-transform duration-500 ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex justify-between items-center mb-12">
            <span className="font-heading font-black text-xl">OYA</span>
            <button onClick={() => setMenuOpen(false)}><X size={32} /></button>
          </div>
          <div className="flex flex-col gap-6">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} onClick={() => setMenuOpen(false)} className="text-2xl font-heading font-bold hover:text-accent">
                {link.name}
              </a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)} className="mt-4 bg-accent text-black p-4 rounded-xl font-bold text-center">
              GET A QUOTE
            </a>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen grid md:grid-cols-2 items-center bg-primary overflow-hidden">
        <div className="px-6 md:px-16 pt-32 pb-20 z-10">
          <h1 className="font-heading text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter animate-slideUp">
            DELIVERY, <br />
            <span className="text-accent">REDEFINED.</span>
          </h1>
          <p className="text-white/60 mt-8 text-xl max-w-lg leading-relaxed animate-fadeIn delay-300">
            {brand.tagline} Built for the modern Nigerian pace. Track, dispatch, and receive with unparalleled tech-driven speed.
          </p>
          <div className="flex flex-wrap gap-4 mt-10 animate-fadeIn delay-500">
            <a href="#products" className="bg-accent text-black px-10 py-4 rounded-full font-black text-lg hover:brightness-110 hover:scale-105 transition-all flex items-center gap-3">
              START SHIPPING <ArrowRight size={20} />
            </a>
            <a href="#about" className="border-2 border-white/20 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all">
              LEARN MORE
            </a>
          </div>
        </div>
        <div className="relative h-full min-h-[500px] md:min-h-screen">
          <SafeImage 
            src={images.hero} 
            alt="Logistics background" 
            fill 
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/40 to-transparent" />
          <div className="absolute bottom-10 right-10 bg-secondary/80 backdrop-blur-xl p-6 rounded-2xl border border-white/10 max-w-xs hidden lg:block">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-xs font-bold tracking-widest text-accent uppercase">Live Hub PH</span>
            </div>
            <p className="text-sm text-white/80">Proprietary AI routing active. Average delivery time: 142 mins.</p>
          </div>
        </div>
      </section>

      {/* Stats Divider */}
      <div className="bg-accent py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <stat.icon size={32} className="text-black mb-3" />
              <span className="text-5xl font-black text-black leading-none">{stat.number}</span>
              <span className="text-black/70 font-bold uppercase tracking-widest text-xs mt-2">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 bg-secondary/30 relative">
        <div className="absolute inset-0 bg-grid-white opacity-20" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="font-heading text-4xl md:text-6xl font-black mb-6">WHY CHOOSE OYA?</h2>
            <p className="text-white/50 text-xl max-w-2xl mx-auto">Technology that drives speed and reliability across every kilometer.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="bg-secondary p-10 rounded-3xl border border-white/5 hover:border-accent/30 transition-all group">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-8 group-hover:bg-accent transition-colors duration-500">
                  {React.cloneElement(getIcon(feature.icon), { className: 'group-hover:text-black' })}
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-white/60 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 px-6 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="max-w-2xl">
              <h2 className="font-heading text-4xl md:text-6xl font-black">TRANSPARENT TIERS</h2>
              <p className="text-white/50 text-xl mt-4">Select the perfect speed and service for your shipment needs.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product, i) => (
              <div key={i} className="group relative overflow-hidden rounded-3xl bg-secondary border border-white/10 hover:scale-[1.02] transition-all duration-500">
                <div className="relative h-64 w-full overflow-hidden">
                  <SafeImage src={product.image_url} alt={product.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <span className="bg-accent text-black px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                      {product.price}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3">{product.name}</h3>
                  <p className="text-white/60 mb-8 min-h-[60px]">{product.description}</p>
                  <a href="#contact" className="flex items-center justify-between w-full py-4 border-t border-white/10 group-hover:text-accent transition-colors">
                    <span className="font-bold">Book Dispatch</span>
                    <ArrowRight size={20} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-secondary/20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className="relative">
             <div className="aspect-[4/5] relative rounded-3xl overflow-hidden">
                <SafeImage src={images.about} alt="Logistics warehouse" fill className="object-cover" />
             </div>
             <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
          </div>
          <div>
            <h2 className="font-heading text-4xl md:text-6xl font-black mb-8 leading-tight">
              A SEAMLESS <span className="text-accent italic">NIGERIA</span>
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Founded on the principle that logistics shouldn't be a bottleneck, Oya Logistics merges global standards with local expertise. We are not just moving goods; we are powering commerce across the region.
            </p>
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center mt-1">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                </div>
                <p className="text-white/80 font-medium">Proprietary routing software for 35% faster delivery.</p>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center mt-1">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                </div>
                <p className="text-white/80 font-medium">Real-time API access for large enterprise merchants.</p>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center mt-1">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                </div>
                <p className="text-white/80 font-medium">Fully insured transit for maximum peace of mind.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-primary overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-4xl md:text-6xl font-black text-center mb-20 uppercase">Trusted in Port Harcourt</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-secondary p-12 rounded-[40px] relative">
                <Quote className="absolute top-10 right-10 text-accent/10" size={80} />
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} fill="#39FF14" className="text-accent" />)}
                </div>
                <p className="text-2xl font-medium leading-relaxed mb-8 relative z-10">"{t.text}"</p>
                <div>
                  <h4 className="font-bold text-lg">{t.name}</h4>
                  <p className="text-accent text-sm font-bold uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-primary relative">
        <div className="max-w-7xl mx-auto">
          <div className="bg-accent rounded-[3rem] overflow-hidden flex flex-col lg:flex-row">
            <div className="p-10 md:p-16 lg:w-1/2">
              <h2 className="font-heading text-4xl md:text-6xl font-black text-black leading-none mb-8">GET SHIPPING TODAY</h2>
              <p className="text-black/70 text-xl font-medium mb-12">
                Need a custom quote for bulk cargo? Our team is standing by to optimize your supply chain.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-black flex items-center justify-center">
                    <Phone className="text-accent" />
                  </div>
                  <div>
                    <p className="text-black/50 text-xs font-black uppercase tracking-tighter">Phone & WhatsApp</p>
                    <p className="text-black font-bold text-xl">+234 810 000 0000</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-black flex items-center justify-center">
                    <Mail className="text-accent" />
                  </div>
                  <div>
                    <p className="text-black/50 text-xs font-black uppercase tracking-tighter">Email Support</p>
                    <p className="text-black font-bold text-xl">support@oyalogistics.ng</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-black flex items-center justify-center">
                    <MapPin className="text-accent" />
                  </div>
                  <div>
                    <p className="text-black/50 text-xs font-black uppercase tracking-tighter">PH Operations Hub</p>
                    <p className="text-black font-bold text-xl">14 Eagle Street, PH</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-black p-10 md:p-16 lg:w-1/2">
              {!formSubmitted ? (
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setFormSubmitted(true); }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-white/40">Full Name</label>
                      <input type="text" required className="w-full bg-secondary border border-white/10 rounded-xl p-4 focus:border-accent outline-none transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-white/40">Phone Number</label>
                      <input type="tel" required className="w-full bg-secondary border border-white/10 rounded-xl p-4 focus:border-accent outline-none transition-colors" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-white/40">Shipment Type</label>
                    <select className="w-full bg-secondary border border-white/10 rounded-xl p-4 focus:border-accent outline-none transition-colors">
                      <option>Standard City Drop</option>
                      <option>Express Intercity</option>
                      <option>Nationwide Cargo</option>
                      <option>Enterprise / Bulk</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-white/40">Message</label>
                    <textarea rows={4} className="w-full bg-secondary border border-white/10 rounded-xl p-4 focus:border-accent outline-none transition-colors" />
                  </div>
                  <button type="submit" className="w-full bg-accent text-black p-5 rounded-xl font-black text-lg hover:brightness-110 flex items-center justify-center gap-3">
                    SEND REQUEST <Send size={20} />
                  </button>
                </form>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center animate-scaleIn">
                  <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 size={48} className="text-black" />
                  </div>
                  <h3 className="text-3xl font-black mb-4">REQUEST SENT</h3>
                  <p className="text-white/60">An Oya logistics specialist will call you within 15 minutes.</p>
                  <button onClick={() => setFormSubmitted(false)} className="mt-8 text-accent font-bold underline">Send another request</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Ticker */}
      <div className="py-6 bg-accent overflow-hidden">
        <div className="flex gap-12 whitespace-nowrap animate-marquee">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 text-black font-black text-2xl uppercase italic">
              <span>Fastest Port Harcourt Network</span>
              <span>•</span>
              <span>Proprietary AI Routing</span>
              <span>•</span>
              <span>Sharp Delivery</span>
              <span>•</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-primary pt-24 pb-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2">
              <a href="#home" className="font-heading text-3xl font-black tracking-tighter mb-6 inline-block">
                OYA<span className="text-accent"> LOGISTICS</span>
              </a>
              <p className="text-white/40 max-w-sm text-lg leading-relaxed">
                Transforming the logistics landscape in Nigeria through innovation, transparency, and relentless speed.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-accent">Navigation</h4>
              <ul className="space-y-4">
                {navLinks.map(link => (
                  <li key={link.name}>
                    <a href={link.href} className="text-white/60 hover:text-white transition-colors">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-accent">Connect</h4>
              <div className="flex gap-4 mb-6">
                <a href="https://instagram.com/oyalogistics" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-accent hover:text-black transition-all">
                  <Instagram size={20} />
                </a>
                <a href="https://wa.me/2348100000000" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-accent hover:text-black transition-all">
                  <Phone size={20} />
                </a>
              </div>
              <p className="text-white/40 text-sm">support@oyalogistics.ng</p>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/20 text-sm">
              &copy; {new Date().getFullYear()} Oya Logistics. All rights reserved.
            </p>
            <div className="flex gap-8 text-white/20 text-xs font-bold uppercase tracking-widest">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}