/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, Calendar, MapPin, Phone, Clock, ChevronRight, 
  Star, CheckCircle2, Shield, Heart, User, Send, X, Menu, 
  SlidersHorizontal, Award, Coffee, Flame, Droplets, Smile, ArrowRight, MessageCircle, ChevronDown, Code, ExternalLink, Mail
} from 'lucide-react';

// ==========================================
// CREATOR & BADGE THEME CONSTANTS (Lines 16-27)
// ==========================================
const CREATOR_INFO = {
  name: "Fortune Allwell",
  email: "fortuneallwell2020@gmail.com",
  portfolio: "https://Flameweave.vercel.app",
  businessName: "Dr Spa Beauty and Wellness"
};

const BADGE_COLORS = {
  BADGE_DARK: "#1A2E26",     // Site's darkest brand color (footer / dark section bg)
  BADGE_LIGHT: "#FAF9F5",    // Site's lightest cream/text color
  BADGE_ACCENT: "#D4AF37",   // Site's main button / highlight gold color
  BADGE_ON_ACCENT: "#1A2E26" // Dark text for high contrast on gold accent
};

function BuiltByBadge() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isLocationOnScreen, setIsLocationOnScreen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Fade in 3 seconds after page load
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Hide badge while location/contact section is on screen
  useEffect(() => {
    const locationEl = document.getElementById('location');
    if (!locationEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsLocationOnScreen(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(locationEl);
    return () => observer.disconnect();
  }, []);

  // Close on outside click or Escape key
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (cardRef.current && !cardRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (!isVisible || isLocationOnScreen) return null;

  const mailtoHref = `mailto:${CREATOR_INFO.email}?subject=${encodeURIComponent(`Website inquiry (from ${CREATOR_INFO.businessName})`)}&body=${encodeURIComponent(`Hello ${CREATOR_INFO.name},\n\nI saw your work on ${CREATOR_INFO.businessName} and would like to discuss a website for my business...`)}`;

  return (
    <div 
      ref={cardRef}
      style={{
        position: 'fixed',
        bottom: '12px',
        left: '12px',
        zIndex: 9999,
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Built by Fortune Allwell - Click to view portfolio and contact"
          style={{
            backgroundColor: `${BADGE_COLORS.BADGE_DARK}D9`, // ~85% opacity
            color: BADGE_COLORS.BADGE_LIGHT,
            fontSize: '12px',
            padding: '7px 12px',
            borderRadius: '9999px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            border: `1px solid ${BADGE_COLORS.BADGE_LIGHT}33`,
            backdropFilter: 'blur(4px)',
            cursor: 'pointer',
            transition: 'transform 0.2s ease, background-color 0.2s ease'
          }}
          className="hover:scale-105"
        >
          <Code size={14} style={{ color: BADGE_COLORS.BADGE_ACCENT }} />
          <span className="hidden min-[340px]:inline font-medium">Built by {CREATOR_INFO.name}</span>
          <span className="min-[340px]:hidden font-medium">Built by</span>
        </button>
      ) : (
        <div
          style={{
            backgroundColor: BADGE_COLORS.BADGE_DARK,
            color: BADGE_COLORS.BADGE_LIGHT,
            width: '215px',
            borderRadius: '12px',
            padding: '12px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
            border: `1px solid ${BADGE_COLORS.BADGE_LIGHT}33`,
            animation: 'fadeInSlideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          {/* Top Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
            <span style={{ fontSize: '13px', fontWeight: 600, lineHeight: 1.3, color: BADGE_COLORS.BADGE_LIGHT }}>
              Want a website like this for your business?
            </span>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close card"
              style={{
                background: 'none',
                border: 'none',
                color: BADGE_COLORS.BADGE_LIGHT,
                opacity: 0.7,
                cursor: 'pointer',
                padding: '2px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              className="hover:opacity-100 transition-opacity"
            >
              <X size={14} />
            </button>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <a
              href={mailtoHref}
              style={{
                backgroundColor: BADGE_COLORS.BADGE_ACCENT,
                color: BADGE_COLORS.BADGE_ON_ACCENT,
                fontSize: '12px',
                fontWeight: 600,
                textAlign: 'center',
                padding: '8px',
                borderRadius: '8px',
                textDecoration: 'none',
                display: 'block',
                transition: 'opacity 0.2s ease'
              }}
              className="hover:opacity-90"
            >
              Email me
            </a>
            <a
              href={CREATOR_INFO.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                backgroundColor: 'transparent',
                color: BADGE_COLORS.BADGE_LIGHT,
                fontSize: '12px',
                fontWeight: 500,
                textAlign: 'center',
                padding: '8px',
                borderRadius: '8px',
                textDecoration: 'none',
                display: 'block',
                border: `1px solid ${BADGE_COLORS.BADGE_LIGHT}66`,
                transition: 'background-color 0.2s ease'
              }}
              className="hover:bg-white/10"
            >
              View my work
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<any>(null);

  // Track window scroll for sticky navbar dark theme transition
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Booking Form State
  const [bookingStep, setBookingStep] = useState(1);
  const [bookingForm, setBookingForm] = useState({
    serviceId: '',
    date: '',
    time: '10:00 AM',
    name: '',
    phone: '',
    email: '',
    notes: '',
  });
  const [confirmedBooking, setConfirmedBooking] = useState<any>(null);
  const [isSubmittingBooking, setIsSubmittingBooking] = useState(false);

  const services = [
    {
      id: 'swedish',
      name: 'Swedish Aromatherapy Massage',
      category: 'massages',
      duration: '60 mins',
      price: '₦35,000',
      image: '/src/assets/images/nigeria_spa_massage_1796412798349.jpg',
      description: 'Gentle, flowing rhythmic strokes with custom essential oils to dissolve stress, improve circulation, and calm your nervous system.'
    },
    {
      id: 'deeptissue',
      name: 'Deep Tissue Sports Recovery',
      category: 'massages',
      duration: '75 mins',
      price: '₦45,000',
      image: '/src/assets/images/nigeria_deep_tissue_1796419002870.jpg',
      description: 'Targeted pressure therapy focusing on deeper layers of muscle tissue to release chronic tension and athletic fatigue.'
    },
    {
      id: 'hotstone',
      name: 'Signature Hot Stone Therapy',
      category: 'massages',
      duration: '90 mins',
      price: '₦55,000',
      image: '/src/assets/images/nigeria_hot_stone_1796419001942.jpg',
      description: 'Smooth, heated basalt stones placed on key energy points combined with warm oils for profound muscle relaxation.'
    },
    {
      id: 'pedicure',
      name: 'Deluxe Pedicure & Foot Reflexology',
      category: 'rituals',
      duration: '50 mins',
      price: '₦25,000',
      image: '/public/assets/aistudio/image_ff116268.png',
      description: 'Plush armchair relaxation against our signature Dr. Spa botanical wall with soothing foot soak, exfoliating scrub, and nail therapy.'
    },
    {
      id: 'privatetherapy',
      name: 'Private Suite Chromotherapy Retreat',
      category: 'massages',
      duration: '60 mins',
      price: '₦40,000',
      image: '/public/assets/aistudio/image_59405e6a.png',
      description: 'Immersive therapeutic bodywork in our private suite featuring calming mood lighting and revitalizing muscle therapy.'
    },
    {
      id: 'facial',
      name: 'Botanical Radiance Facial',
      category: 'facials',
      duration: '60 mins',
      price: '₦38,000',
      image: '/src/assets/images/nigeria_spa_facial_1796412798764.jpg',
      description: 'Deep cleansing, gentle botanical exfoliation, vitamin-infused serum infusion, and a restorative mask for luminous skin.'
    },
    {
      id: 'scrub',
      name: 'Moroccan Hammam & Body Scrub',
      category: 'rituals',
      duration: '75 mins',
      price: '₦65,000',
      image: '/src/assets/images/nigeria_spa_hero_1796412910807.jpg',
      description: 'Traditional black soap cleanse, kessa mitt exfoliation, and nourishing rhassoul clay wrap to renew skin texture.'
    },
    {
      id: 'sauna',
      name: 'Executive Sauna & Steam Bath',
      category: 'rituals',
      duration: '45 mins',
      price: '₦22,000',
      image: '/src/assets/images/nigeria_spa_sauna_1796412911649.jpg',
      description: 'Detoxifying cedarwood sauna and eucalyptus steam sessions to purge impurities and invigorate circulation.'
    },
    {
      id: 'couples',
      name: 'Couples Ultimate Serenity Retreat',
      category: 'packages',
      duration: '120 mins',
      price: '₦95,000',
      image: '/src/assets/images/nigeria_spa_interior_1796412911310.jpg',
      description: 'Side-by-side aromatherapy massages, organic facial refresh, private herbal bath, and complimentary wellness teas.'
    }
  ];

  const faqs = [
    {
      question: "Where is Dr Spa Beauty and Wellness located?",
      answer: "We are centrally located at 32 First Avenue, Ibara, Abeokuta 111102, Ogun State, Nigeria. Our serene sanctuary offers a peaceful retreat right in the heart of Ibara."
    },
    {
      question: "What are your opening hours?",
      answer: "We are open Monday through Sunday from 9:00 AM to 9:00 PM, including weekends and public holidays, to accommodate your relaxation schedule."
    },
    {
      question: "Do I need to book in advance or can I walk in?",
      answer: "While walk-ins are warmly welcomed, we strongly recommend booking in advance via our online reservation system or via WhatsApp to secure your preferred time slot and therapist."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept bank transfers, POS card payments, and cash payments securely at our Ibara sanctuary reception."
    },
    {
      question: "Are your skincare and massage products natural?",
      answer: "Yes! All our botanical facials, body scrubs, and aromatherapy essential oils are 100% natural, organic, and chosen specifically to nourish sensitive and radiant skin."
    },
    {
      question: "Do you offer couples packages or gift vouchers?",
      answer: "Yes, our Couples Ultimate Serenity Retreat is one of our most popular packages. We also provide customized spa gift vouchers for birthdays, anniversaries, and special milestones."
    }
  ];

  const filteredServices = activeCategory === 'all' 
    ? services 
    : services.filter(s => s.category === activeCategory);

  const handleOpenBooking = (service?: any) => {
    if (service) {
      setSelectedServiceForBooking(service);
      setBookingForm(prev => ({ ...prev, serviceId: service.id }));
    } else if (services.length > 0) {
      setSelectedServiceForBooking(services[0]);
      setBookingForm(prev => ({ ...prev, serviceId: services[0].id }));
    }
    setBookingStep(1);
    setConfirmedBooking(null);
    setBookingModalOpen(true);
  };

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingBooking(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingForm)
      });
      const data = await res.json();
      if (data.success) {
        setConfirmedBooking(data.booking);
        setBookingStep(4);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmittingBooking(false);
    }
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#FAF9F5] text-[#2C2A29] font-sans selection:bg-[#D4AF37]/20">
      
      {/* TOP ANNOUNCEMENT BAR */}
      <div className="relative z-40 bg-[#1A2E26] text-[#FAF9F5]/80 text-[9px] sm:text-[10px] tracking-[0.13em] uppercase min-h-[34px] sm:min-h-[38px] px-4 sm:px-6 lg:px-12 flex items-center justify-between sm:justify-start gap-3 w-full max-w-full border-b border-white/10">
        <span className="hidden sm:inline">32 First Avenue, Ibara, Abeokuta</span>
        <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#D4AF37]" aria-hidden="true" />
        <span className="truncate font-medium">Open Daily: 9:00 AM – 9:00 PM</span>
        <a 
          href="tel:+2348030003777" 
          className="ml-auto inline-flex items-center gap-1.5 text-[#D4AF37] hover:text-[#FAF9F5] font-bold transition-colors shrink-0 whitespace-nowrap"
        >
          <Phone className="w-3 h-3" /> Call Us <span aria-hidden="true">↗</span>
        </a>
      </div>

      {/* SITE HEADER - TRANSPARENT OVER HERO, STICKY DARK THEME ON SCROLL */}
      <header className={`${
        isScrolled 
          ? 'fixed top-0 left-0 right-0 bg-[#1A2E26]/95 backdrop-blur-md shadow-[0_8px_28px_rgba(0,0,0,0.22)] border-b border-white/10 text-[#FAF9F5]' 
          : mobileMenuOpen
            ? 'fixed top-[34px] sm:top-[38px] left-0 right-0 bg-[#1A2E26] border-b border-white/10 text-[#FAF9F5]'
            : 'absolute top-[34px] sm:top-[38px] left-0 right-0 bg-transparent text-[#FAF9F5]'
      } z-40 transition-all duration-300 px-4 sm:px-6 lg:px-12 w-full max-w-full`}>
        <div className={`max-w-7xl mx-auto flex items-center justify-between gap-4 transition-all duration-300 ${
          isScrolled ? 'min-h-[64px] sm:min-h-[72px]' : 'min-h-[74px] sm:min-h-[88px]'
        }`}>
          {/* BRAND LOCKUP */}
          <a href="#" className="inline-flex items-center gap-2.5 group whitespace-nowrap shrink-0">
            <span className="grid place-items-center w-[35px] h-[35px] sm:w-[39px] sm:h-[39px] rounded-full border border-current font-serif text-[17px] sm:text-[19px] leading-none transition-colors group-hover:border-[#D4AF37] group-hover:text-[#D4AF37]">
              Dr
            </span>
            <span className="grid gap-0 leading-none">
              <strong className="font-serif text-[21px] sm:text-[24px] font-normal tracking-[-0.03em] leading-none">
                Dr Spa
              </strong>
              <small className="mt-1 text-[7px] sm:text-[8px] font-extrabold tracking-[0.22em] uppercase opacity-75">
                Beauty & Wellness
              </small>
            </span>
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-[26px] ml-auto mr-6">
            {[
              { label: 'Treatments', href: '#services' },
              { label: 'Packages', href: '#packages' },
              { label: 'FAQ', href: '#faq' },
              { label: 'About Us', href: '#about' },
              { label: 'Location', href: '#location' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-2 text-[11px] font-bold tracking-[0.08em] uppercase opacity-80 hover:opacity-100 transition-opacity whitespace-nowrap shrink-0 group"
              >
                {item.label}
                <span className="absolute left-0 right-0 bottom-0.5 h-[1px] bg-current scale-x-0 group-hover:scale-x-100 origin-right group-hover:origin-left transition-transform duration-300" />
              </a>
            ))}
          </nav>

          {/* DESKTOP CTA BUTTON */}
          <div className="hidden lg:flex items-center shrink-0">
            <button 
              onClick={() => handleOpenBooking()}
              className={`inline-flex items-center justify-center gap-3 min-h-[42px] px-5 rounded-[2px] text-[10px] font-extrabold uppercase tracking-[0.12em] transition-all whitespace-nowrap shrink-0 ${
                isScrolled 
                  ? 'bg-[#D4AF37] text-[#1A2E26] hover:bg-[#E5C158]' 
                  : 'bg-[#FAF9F5] text-[#1A2E26] hover:bg-[#D4AF37]'
              }`}
            >
              <span>Book a treatment</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>

          {/* MOBILE EDITORIAL MENU TOGGLE ("MENU" + 2 HAIRLINES) */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden inline-flex items-center gap-2.5 py-2 text-current bg-transparent border-0 cursor-pointer text-[10px] font-extrabold tracking-[0.12em] uppercase shrink-0 focus:outline-none"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle Menu"
          >
            <span>{mobileMenuOpen ? 'Close' : 'Menu'}</span>
            <span className="relative flex flex-col justify-center items-center w-[22px] h-[14px]" aria-hidden="true">
              <span className={`block w-[22px] h-[1px] bg-current transition-transform duration-200 ${mobileMenuOpen ? 'rotate-45 translate-y-[0.5px]' : '-translate-y-[3px]'}`} />
              <span className={`block w-[22px] h-[1px] bg-current transition-transform duration-200 ${mobileMenuOpen ? '-rotate-45 -translate-y-[0.5px]' : 'translate-y-[3px]'}`} />
            </span>
          </button>
        </div>

        {/* COMPACT MOBILE DROPDOWN MENU */}
        {mobileMenuOpen && (
          <>
            <div 
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden fixed inset-0 top-[108px] z-30 bg-black/45 backdrop-blur-[2px] transition-opacity"
            />
            
            <div className="lg:hidden absolute top-full left-0 right-0 z-40 bg-[#1A2E26] border-t border-white/10 border-b border-[#254136] text-[#FAF9F5] shadow-2xl py-3 px-4 sm:px-6 animate-fade-in-up">
              <div className="grid grid-cols-2 gap-x-4 text-xs sm:text-sm">
                <a 
                  href="#services" 
                  onClick={() => setMobileMenuOpen(false)} 
                  className="py-2.5 border-b border-white/10 font-serif text-base tracking-[-0.02em] hover:text-[#D4AF37] transition-colors flex items-center justify-between"
                >
                  <span>Treatments</span>
                  <span className="text-[11px] opacity-60">↗</span>
                </a>
                <a 
                  href="#packages" 
                  onClick={() => setMobileMenuOpen(false)} 
                  className="py-2.5 border-b border-white/10 font-serif text-base tracking-[-0.02em] hover:text-[#D4AF37] transition-colors flex items-center justify-between"
                >
                  <span>Packages</span>
                  <span className="text-[11px] opacity-60">↗</span>
                </a>
                <a 
                  href="#faq" 
                  onClick={() => setMobileMenuOpen(false)} 
                  className="py-2.5 border-b border-white/10 font-serif text-base tracking-[-0.02em] hover:text-[#D4AF37] transition-colors flex items-center justify-between"
                >
                  <span>FAQ</span>
                  <span className="text-[11px] opacity-60">↗</span>
                </a>
                <a 
                  href="#about" 
                  onClick={() => setMobileMenuOpen(false)} 
                  className="py-2.5 border-b border-white/10 font-serif text-base tracking-[-0.02em] hover:text-[#D4AF37] transition-colors flex items-center justify-between"
                >
                  <span>About Us</span>
                  <span className="text-[11px] opacity-60">↗</span>
                </a>
                <a 
                  href="#location" 
                  onClick={() => setMobileMenuOpen(false)} 
                  className="col-span-2 py-2.5 border-b border-white/10 font-serif text-base tracking-[-0.02em] hover:text-[#D4AF37] transition-colors flex items-center justify-between"
                >
                  <span>Location & Hours</span>
                  <span className="text-[11px] opacity-60">↗</span>
                </a>
              </div>

              <div className="pt-3">
                <button 
                  onClick={() => { setMobileMenuOpen(false); handleOpenBooking(); }}
                  className="w-full min-h-[42px] bg-[#D4AF37] text-[#1A2E26] hover:bg-[#E5C158] rounded-[2px] text-[10px] uppercase tracking-[0.12em] font-extrabold transition-all shadow-sm flex items-center justify-center gap-2"
                >
                  <span>Book a treatment</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>
          </>
        )}
      </header>

      {/* HERO SECTION - EAGER LOADED IMAGE */}
      <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden animate-fade-in-up">
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/images/nigeria_spa_hero_1796412910807.jpg" 
            alt="Dr Spa Sanctuary" 
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover object-center scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A2E26]/90 via-[#1A2E26]/70 to-black/50" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 pt-32 pb-20 sm:pt-36 sm:pb-24 text-center text-[#FAF9F5]">
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/20 border border-[#D4AF37]/40 px-4 py-1.5 rounded-full text-xs uppercase tracking-widest text-[#D4AF37] mb-6 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5" /> Abeokuta’s Premier Luxury Sanctuary
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight mb-6 leading-tight break-words max-w-full text-balance">
            Sanctuary of Pure Serenity & Rejuvenation
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-[#E6E2D6] max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Immerse your senses in bespoke therapeutic massages, revitalizing botanical facials, and holistic wellness rituals at 32 First Avenue, Ibara.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => handleOpenBooking()}
              className="w-full sm:w-auto px-8 py-4 bg-[#D4AF37] text-[#1A2E26] rounded-full font-semibold text-sm uppercase tracking-wider hover:bg-[#E5C158] transition-all shadow-lg flex items-center justify-center gap-2"
            >
              Book Your Experience <ArrowRight className="w-4 h-4" />
            </button>
            <a 
              href="#faq"
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 text-[#FAF9F5] rounded-full font-semibold text-sm uppercase tracking-wider backdrop-blur-md transition-all flex items-center justify-center gap-2"
            >
              Frequently Asked Questions
            </a>
          </div>
        </div>
      </section>

      {/* QUICK HIGHLIGHTS STRIP */}
      <section className="bg-[#1A2E26] text-[#FAF9F5] py-8 px-4 sm:px-6 border-t border-[#254136] animate-fade-in-up w-full max-w-full">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif font-semibold text-base">Prime Location</h4>
              <p className="text-xs text-[#C5C0B3]">32 First Avenue, Ibara, Abeokuta</p>
            </div>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif font-semibold text-base">Open Daily</h4>
              <p className="text-xs text-[#C5C0B3]">9:00 AM – 9:00 PM</p>
            </div>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif font-semibold text-base">Expert Therapists</h4>
              <p className="text-xs text-[#C5C0B3]">Certified Holistic Specialists</p>
            </div>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif font-semibold text-base">Organic Botanicals</h4>
              <p className="text-xs text-[#C5C0B3]">Premium Natural Ingredients</p>
            </div>
          </div>
        </div>
      </section>

      {/* TREATMENTS & SERVICES MENU */}
      <section id="services" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto animate-fade-in-up w-full max-w-full">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs uppercase tracking-widest text-[#8C7A5B] font-semibold block mb-3">Our Menu of Bliss</span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif font-bold text-[#1A2E26] mb-4">Therapeutic Treatments & Rituals</h2>
          <p className="text-[#554F47] text-sm md:text-base">Designed to restore harmony to your mind, body, and spirit in our tranquil Ibara oasis.</p>
          
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mt-8 p-1.5 bg-[#EFECE6] rounded-2xl sm:rounded-full w-full max-w-2xl mx-auto">
            <button 
              onClick={() => setActiveCategory('all')} 
              className={`px-3.5 sm:px-5 py-2 text-xs font-medium rounded-full transition-all shrink-0 ${activeCategory === 'all' ? 'bg-[#1A2E26] text-[#FAF9F5] shadow-sm' : 'text-[#554F47] hover:text-[#1A2E26]'}`}
            >
              All Treatments
            </button>
            <button 
              onClick={() => setActiveCategory('massages')} 
              className={`px-3.5 sm:px-5 py-2 text-xs font-medium rounded-full transition-all shrink-0 ${activeCategory === 'massages' ? 'bg-[#1A2E26] text-[#FAF9F5] shadow-sm' : 'text-[#554F47] hover:text-[#1A2E26]'}`}
            >
              Massages
            </button>
            <button 
              onClick={() => setActiveCategory('facials')} 
              className={`px-3.5 sm:px-5 py-2 text-xs font-medium rounded-full transition-all shrink-0 ${activeCategory === 'facials' ? 'bg-[#1A2E26] text-[#FAF9F5] shadow-sm' : 'text-[#554F47] hover:text-[#1A2E26]'}`}
            >
              Facials
            </button>
            <button 
              onClick={() => setActiveCategory('rituals')} 
              className={`px-3.5 sm:px-5 py-2 text-xs font-medium rounded-full transition-all shrink-0 ${activeCategory === 'rituals' ? 'bg-[#1A2E26] text-[#FAF9F5] shadow-sm' : 'text-[#554F47] hover:text-[#1A2E26]'}`}
            >
              Body Rituals & Sauna
            </button>
            <button 
              onClick={() => setActiveCategory('packages')} 
              className={`px-3.5 sm:px-5 py-2 text-xs font-medium rounded-full transition-all shrink-0 ${activeCategory === 'packages' ? 'bg-[#1A2E26] text-[#FAF9F5] shadow-sm' : 'text-[#554F47] hover:text-[#1A2E26]'}`}
            >
              Packages
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map(service => (
            <div key={service.id} className="bg-white rounded-2xl overflow-hidden border border-[#E6E2D6] hover-scale-card flex flex-col group">
              <div className="relative h-60 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.name} 
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-[#1A2E26]/90 backdrop-blur-md text-[#FAF9F5] px-3 py-1 rounded-full text-xs font-semibold">
                  {service.duration}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-serif font-bold text-xl text-[#1A2E26]">{service.name}</h3>
                  </div>
                  <p className="text-sm text-[#554F47] mb-6 leading-relaxed">{service.description}</p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-[#F0ECE1]">
                  <span className="font-serif font-bold text-lg text-[#1A2E26]">{service.price}</span>
                  <button 
                    onClick={() => handleOpenBooking(service)}
                    className="px-4 py-2 bg-[#1A2E26] text-[#FAF9F5] text-xs uppercase tracking-wider font-semibold rounded-full hover:bg-[#254136] transition-colors"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12 bg-[#F4F1EA] border-y border-[#E6E2D6] animate-fade-in-up w-full max-w-full">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <span className="text-xs uppercase tracking-widest text-[#8C7A5B] font-semibold block mb-3">Got Questions?</span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif font-bold text-[#1A2E26] mb-4">Frequently Asked Questions</h2>
            <p className="text-[#554F47] text-sm md:text-base">Everything you need to know about visiting Dr Spa Beauty and Wellness in Ibara, Abeokuta.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div 
                  key={index}
                  className="bg-white rounded-2xl border border-[#E6E2D6] overflow-hidden transition-all shadow-sm hover-scale-card"
                >
                  <button 
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 font-serif font-semibold text-base sm:text-lg text-[#1A2E26] hover:bg-[#FAF9F5] transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-5 h-5 text-[#8C7A5B] transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm text-[#554F47] leading-relaxed border-t border-[#F0ECE1] pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT US & GALLERY SECTION */}
      <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto animate-fade-in-up w-full max-w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#8C7A5B] font-semibold block mb-3">Our Philosophy</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#1A2E26] mb-6">A Haven of Tranquility in Ibara, Abeokuta</h2>
            <p className="text-[#554F47] text-base leading-relaxed mb-6">
              Founded on the principles of holistic well-being and clinical relaxation, **Dr Spa Beauty and Wellness** is Abeokuta's premier luxury retreat. Located at 32 First Avenue, Ibara, we offer a peaceful escape from the bustling city rhythm.
            </p>
            <p className="text-[#554F47] text-base leading-relaxed mb-8">
              Every detail—from our calming herbal aromas and ambient lighting to our certified massage therapists and organic skincare botanicals—is meticulously crafted to restore your inner balance and revitalize your skin.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#E6E2D6]">
              <div>
                <h4 className="font-serif font-bold text-3xl text-[#1A2E26] mb-1">100%</h4>
                <p className="text-xs text-[#766E65]">Organic Botanical Products</p>
              </div>
              <div>
                <h4 className="font-serif font-bold text-3xl text-[#1A2E26] mb-1">15+</h4>
                <p className="text-xs text-[#766E65]">Specialized Wellness Rituals</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative group overflow-hidden rounded-2xl shadow-lg">
              <img 
                src="/public/assets/aistudio/image_ff116268.png" 
                alt="Dr Spa Neon Wall & Pedicure Lounge" 
                loading="lazy"
                className="rounded-2xl object-cover h-56 w-full hover-scale-card"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-2 left-2 right-2 bg-[#1A2E26]/85 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-[11px] font-medium text-center">
                Pedicure Lounge & Neon Wall
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-2xl shadow-lg">
              <img 
                src="/public/assets/aistudio/image_59405e6a.png" 
                alt="Private Chromotherapy Treatment Room" 
                loading="lazy"
                className="rounded-2xl object-cover h-56 w-full hover-scale-card"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-2 left-2 right-2 bg-[#1A2E26]/85 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-[11px] font-medium text-center">
                Private Mood Therapy Suite
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-2xl shadow-lg">
              <img 
                src="/public/assets/aistudio/image_e163f9c6.png" 
                alt="Dr Spa Beauty & Hair Styling Studio" 
                loading="lazy"
                className="rounded-2xl object-cover h-56 w-full hover-scale-card"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-2 left-2 right-2 bg-[#1A2E26]/85 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-[11px] font-medium text-center">
                Beauty & Styling Studio
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-2xl shadow-lg">
              <img 
                src="/src/assets/images/nigeria_spa_interior_1796412911310.jpg" 
                alt="Reception & Relaxation Sanctuary" 
                loading="lazy"
                className="rounded-2xl object-cover h-56 w-full hover-scale-card"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-2 left-2 right-2 bg-[#1A2E26]/85 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-[11px] font-medium text-center">
                Sanctuary Reception
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 sm:py-20 bg-[#F4F1EA] px-4 sm:px-6 lg:px-12 border-y border-[#E6E2D6] animate-fade-in-up w-full max-w-full">
        <div className="max-w-6xl mx-auto text-center">
          <span className="text-xs uppercase tracking-widest text-[#8C7A5B] font-semibold block mb-3">Client Experiences</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#1A2E26] mb-8 sm:mb-12">Words from Our Valued Guests</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-[#E6E2D6] text-left flex flex-col justify-between hover-scale-card">
              <div>
                <div className="flex items-center gap-1 text-[#D4AF37] mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-sm text-[#554F47] italic mb-6 leading-relaxed">
                  "Dr Spa in Ibara is an absolute gem in Abeokuta! The hot stone massage completely melted away weeks of back stiffness. The therapists are exceptionally professional."
                </p>
              </div>
              <div>
                <h5 className="font-serif font-bold text-sm text-[#1A2E26]">Dr. Folashade Adeleke</h5>
                <p className="text-[11px] text-[#766E65]">Abeokuta Resident</p>
              </div>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-[#E6E2D6] text-left flex flex-col justify-between hover-scale-card">
              <div>
                <div className="flex items-center gap-1 text-[#D4AF37] mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-sm text-[#554F47] italic mb-6 leading-relaxed">
                  "The couples retreat package was breathtaking. Impeccable ambiance, soothing music, and wonderful hospitality. Will definitely be returning every month!"
                </p>
              </div>
              <div>
                <h5 className="font-serif font-bold text-sm text-[#1A2E26]">Mr. & Mrs. Babatunde</h5>
                <p className="text-[11px] text-[#766E65]">Ogun State</p>
              </div>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-[#E6E2D6] text-left flex flex-col justify-between hover-scale-card">
              <div>
                <div className="flex items-center gap-1 text-[#D4AF37] mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-sm text-[#554F47] italic mb-6 leading-relaxed">
                  "Their Botanical Radiance Facial left my skin glowing for weeks. The best spa experience you can find in Abeokuta without question."
                </p>
              </div>
              <div>
                <h5 className="font-serif font-bold text-sm text-[#1A2E26]">Kehinde Ogunbiyi</h5>
                <p className="text-[11px] text-[#766E65]">Lagos / Abeokuta</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION & CONTACT SECTION */}
      <section id="location" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto animate-fade-in-up w-full max-w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#8C7A5B] font-semibold block mb-3">Visit Our Sanctuary</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#1A2E26] mb-6">Location & Hours</h2>
            <div className="space-y-6 text-sm text-[#554F47] mb-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#1A2E26] text-[#D4AF37] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-base text-[#1A2E26] mb-1">Address</h4>
                  <p>32 First Avenue, Ibara, Abeokuta 111102, Ogun State, Nigeria</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#1A2E26] text-[#D4AF37] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-base text-[#1A2E26] mb-1">Opening Hours</h4>
                  <p>Monday – Sunday: 9:00 AM – 9:00 PM</p>
                  <p className="text-xs text-[#766E65] mt-0.5">Appointments and walk-ins warmly welcomed</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#1A2E26] text-[#D4AF37] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-base text-[#1A2E26] mb-1">Direct Contact</h4>
                  <p>Phone: +234 803 000 3777</p>
                  <p>Email: concierge@drspabeauty.com</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => handleOpenBooking()}
              className="w-full sm:w-auto px-8 py-4 bg-[#1A2E26] text-[#FAF9F5] rounded-full font-semibold text-sm uppercase tracking-wider hover:bg-[#254136] transition-all shadow-md"
            >
              Reserve Your Treatment
            </button>
          </div>

          <div className="bg-[#EFECE6] p-4 rounded-3xl border border-[#E6E2D6] h-[450px] flex flex-col items-center justify-center relative overflow-hidden text-center hover-scale-card w-full max-w-full">
            <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url('/public/assets/aistudio/image_ff116268.png')` }} />
            <div className="relative z-10 bg-white/90 backdrop-blur-md p-6 sm:p-8 rounded-2xl max-w-md w-full shadow-lg border border-[#E6E2D6]">
              <MapPin className="w-12 h-12 text-[#1A2E26] mx-auto mb-4" />
              <h3 className="font-serif font-bold text-xl text-[#1A2E26] mb-2">Dr Spa Beauty and Wellness</h3>
              <p className="text-xs text-[#554F47] mb-4">32 First Avenue, Ibara, Abeokuta 111102, Ogun State</p>
              <a 
                href="https://www.google.com/maps/place/Dr+Spa+Beauty+and+Wellness,+32+First+Avenue,+Ibara,+Abeokuta+111102,+Ogun+State/@7.1301558,3.337633,17z/data=!4m9!1m2!2m1!1sspa+in+abeokuta!3m5!1s0x103a4d801919754d:0x2fa73c66a3a28f6b!8m2!3d7.1301558!4d3.337633!16s%2Fg%2F11fm_c633t?utm_campaign=ml-ardi&g_ep=Eg1tbF8yMDI2MTIwMV8wIOC7DCoASAJQAQ%3D%3D" 
                target="_blank" 
                rel="noreferrer"
                className="inline-block px-6 py-2.5 bg-[#1A2E26] text-[#FAF9F5] text-xs uppercase tracking-wider font-semibold rounded-full hover:bg-[#254136] transition-colors"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1A2E26] text-[#FAF9F5] py-12 sm:py-16 px-4 sm:px-6 lg:px-12 border-t border-[#254136] w-full max-w-full">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 sm:gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#D4AF37] text-[#1A2E26] flex items-center justify-center font-serif font-bold text-lg">
                Dr
              </div>
              <span className="font-serif text-lg font-bold tracking-tight">Dr Spa</span>
            </div>
            <p className="text-xs text-[#C5C0B3] leading-relaxed">
              Abeokuta's ultimate luxury retreat for therapeutic massages, advanced facials, and holistic wellness rituals.
            </p>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-sm mb-4 text-[#D4AF37]">Quick Links</h4>
            <ul className="space-y-2.5 text-xs text-[#C5C0B3]">
              <li><a href="#services" className="hover:text-white transition-colors">Treatments & Menu</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">Our Philosophy</a></li>
              <li><a href="#location" className="hover:text-white transition-colors">Location & Hours</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-sm mb-4 text-[#D4AF37]">Treatments</h4>
            <ul className="space-y-2.5 text-xs text-[#C5C0B3]">
              <li><a href="#services" className="hover:text-white transition-colors">Swedish Aromatherapy</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Deep Tissue Sports</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Hot Stone Therapy</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Botanical Radiance Facial</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-sm mb-4 text-[#D4AF37]">Contact & Visit</h4>
            <p className="text-xs text-[#C5C0B3] mb-2">32 First Avenue, Ibara, Abeokuta 111102, Ogun State</p>
            <p className="text-xs text-[#C5C0B3] mb-2">Phone: +234 803 000 3777</p>
            <p className="text-xs text-[#C5C0B3]">Email: concierge@drspabeauty.com</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-[#254136] text-center text-xs text-[#C5C0B3]">
          <p>© {new Date().getFullYear()} Dr Spa Beauty and Wellness. All rights reserved. Located in Ibara, Abeokuta.</p>
        </div>
      </footer>

      {/* BOOKING MODAL */}
      {bookingModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-5 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto animate-fade-in-up">
            <button 
              onClick={() => setBookingModalOpen(false)}
              className="absolute top-4 sm:top-6 right-4 sm:right-6 text-slate-400 hover:text-slate-600 p-2"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <span className="text-xs uppercase tracking-widest text-[#8C7A5B] font-semibold block mb-1">Reservation</span>
              <h3 className="font-serif font-bold text-2xl text-[#1A2E26]">Book Your Appointment</h3>
              <p className="text-xs text-[#766E65]">Dr Spa Beauty and Wellness, Ibara, Abeokuta</p>
            </div>

            {bookingStep === 1 && (
              <form onSubmit={(e) => { e.preventDefault(); setBookingStep(2); }} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#554F47] mb-1">Select Treatment</label>
                  <select 
                    value={bookingForm.serviceId}
                    onChange={(e) => setBookingForm({...bookingForm, serviceId: e.target.value})}
                    className="w-full bg-[#FAF9F5] border border-[#E6E2D6] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1A2E26]"
                  >
                    {services.map(s => (
                      <option key={s.id} value={s.id}>{s.name} ({s.duration} - {s.price})</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#554F47] mb-1">Preferred Date</label>
                    <input 
                      type="date" 
                      required
                      value={bookingForm.date}
                      onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})}
                      className="w-full bg-[#FAF9F5] border border-[#E6E2D6] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1A2E26]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#554F47] mb-1">Preferred Time</label>
                    <select 
                      value={bookingForm.time}
                      onChange={(e) => setBookingForm({...bookingForm, time: e.target.value})}
                      className="w-full bg-[#FAF9F5] border border-[#E6E2D6] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1A2E26]"
                    >
                      <option value="09:00 AM">09:00 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="01:00 PM">01:00 PM</option>
                      <option value="03:00 PM">03:00 PM</option>
                      <option value="05:00 PM">05:00 PM</option>
                      <option value="07:00 PM">07:00 PM</option>
                    </select>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-[#1A2E26] text-[#FAF9F5] rounded-full text-xs uppercase tracking-wider font-semibold hover:bg-[#254136] mt-4"
                >
                  Continue to Guest Details
                </button>
              </form>
            )}

            {bookingStep === 2 && (
              <form onSubmit={handleConfirmBooking} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#554F47] mb-1">Full Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Enter your full name"
                    value={bookingForm.name}
                    onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})}
                    className="w-full bg-[#FAF9F5] border border-[#E6E2D6] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1A2E26]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#554F47] mb-1">Phone Number (WhatsApp / Mobile)</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="+234 803 000 0000"
                    value={bookingForm.phone}
                    onChange={(e) => setBookingForm({...bookingForm, phone: e.target.value})}
                    className="w-full bg-[#FAF9F5] border border-[#E6E2D6] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1A2E26]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#554F47] mb-1">Email Address</label>
                  <input 
                    type="email" 
                    required
                    placeholder="your@email.com"
                    value={bookingForm.email}
                    onChange={(e) => setBookingForm({...bookingForm, email: e.target.value})}
                    className="w-full bg-[#FAF9F5] border border-[#E6E2D6] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1A2E26]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#554F47] mb-1">Special Requests or Preferences (Optional)</label>
                  <textarea 
                    rows={2}
                    placeholder="e.g. Preferred therapist gender, pressure preference..."
                    value={bookingForm.notes}
                    onChange={(e) => setBookingForm({...bookingForm, notes: e.target.value})}
                    className="w-full bg-[#FAF9F5] border border-[#E6E2D6] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1A2E26]"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button 
                    type="button"
                    onClick={() => setBookingStep(1)}
                    className="w-1/3 py-4 bg-[#EFECE6] text-[#1A2E26] rounded-full text-xs uppercase tracking-wider font-semibold"
                  >
                    Back
                  </button>
                  <button 
                    type="submit"
                    disabled={isSubmittingBooking}
                    className="w-2/3 py-4 bg-[#1A2E26] text-[#FAF9F5] rounded-full text-xs uppercase tracking-wider font-semibold hover:bg-[#254136]"
                  >
                    {isSubmittingBooking ? 'Confirming...' : 'Confirm Reservation'}
                  </button>
                </div>
              </form>
            )}

            {bookingStep === 4 && confirmedBooking && (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#1A2E26] text-[#D4AF37] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="font-serif font-bold text-2xl text-[#1A2E26]">Reservation Confirmed!</h4>
                <p className="text-xs text-[#554F47]">
                  Thank you, {confirmedBooking.name}. Your appointment at Dr Spa (32 First Avenue, Ibara, Abeokuta) has been successfully reserved.
                </p>
                <div className="bg-[#FAF9F5] p-4 rounded-2xl border border-[#E6E2D6] text-left text-xs space-y-2">
                  <div className="flex justify-between"><span className="text-[#766E65]">Reference:</span> <span className="font-mono font-bold text-[#1A2E26]">{confirmedBooking.id}</span></div>
                  <div className="flex justify-between"><span className="text-[#766E65]">Date & Time:</span> <span className="font-semibold text-[#1A2E26]">{confirmedBooking.date} at {confirmedBooking.time}</span></div>
                  <div className="flex justify-between"><span className="text-[#766E65]">Location:</span> <span className="font-semibold text-[#1A2E26]">32 First Ave, Ibara, Abeokuta</span></div>
                </div>
                <div className="flex flex-col gap-2 pt-2">
                  <a 
                    href={`https://wa.me/2348030003777?text=Hello%20Dr%20Spa,%20I%20have%20made%20a%20reservation.%0D%0AReference:%20${confirmedBooking.id}%0D%0AName:%20${confirmedBooking.name}%0D%0APhone:%20${confirmedBooking.phone}%0D%0ADate:%20${confirmedBooking.date}%20at%20${confirmedBooking.time}%0D%0ANotes:%20${confirmedBooking.notes || 'None'}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-4 bg-[#25D366] text-white rounded-full text-xs uppercase tracking-wider font-semibold text-center hover:opacity-95 transition-all flex items-center justify-center gap-2 shadow-md"
                  >
                    <MessageCircle className="w-5 h-5" /> Send Booking to WhatsApp Concierge Now
                  </a>
                  <button 
                    onClick={() => setBookingModalOpen(false)}
                    className="w-full py-3 bg-[#1A2E26] text-[#FAF9F5] rounded-full text-xs uppercase tracking-wider font-semibold mt-1"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FLOATING BUILT BY BADGE */}
      <BuiltByBadge />

    </div>
  );
}
