import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SafeImage } from './SafeImage';

export default function Footer() {
  const location = useLocation();
  const isHomeRoute = location.pathname === '/';

  const basename = import.meta.env.BASE_URL ? import.meta.env.BASE_URL.replace(/\/$/, '') : '';

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    if (isHomeRoute) {
      e.preventDefault();
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.history.replaceState(null, '', `${basename}/`);
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', `${basename}/#${sectionId}`);
      }
    }
  };

  return (
    <footer className="site-footer bg-transparent relative z-10 border-t border-border-subtle w-full py-16 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="site-footer-main flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          <div className="max-w-xs flex justify-center md:justify-start">
            <a href={`${basename}/`} onClick={(e) => scrollToSection(e, 'home')} className="site-footer-brand">
              <SafeImage 
                src="/images/rhumb-labs-wordmark-2026.png"
                alt="Rhumb Labs" 
              />
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-24 w-full md:w-auto">
            <div>
              <span className="text-[11px] font-semibold text-text-primary uppercase tracking-widest block mb-4">Company</span>
              <ul className="space-y-3">
                <li><Link to="/about" className="text-text-secondary hover:text-text-primary transition-colors text-[13px]">About Us</Link></li>
                <li><Link to="/contact" className="text-text-secondary hover:text-text-primary transition-colors text-[13px]">Contact</Link></li>
              </ul>
            </div>
            <div>
              <span className="text-[11px] font-semibold text-text-primary uppercase tracking-widest block mb-4">Products</span>
              <ul className="space-y-3">
                <li><Link to="/rhumbnav" className="text-text-secondary hover:text-text-primary transition-colors text-[13px]">RhumbNav</Link></li>
                <li><Link to="/pogo" className="text-text-secondary hover:text-text-primary transition-colors text-[13px]">Pogo</Link></li>
                <li><Link to="/aris" className="text-text-secondary hover:text-text-primary transition-colors text-[13px]">Aris</Link></li>
                <li><Link to="/quadron" className="text-text-secondary hover:text-text-primary transition-colors text-[13px]">Quadron</Link></li>
                <li><Link to="/capta" className="text-text-secondary hover:text-text-primary transition-colors text-[13px]">Capta</Link></li>
                <li><Link to="/rhumbid" className="text-text-secondary hover:text-text-primary transition-colors text-[13px]">Rhumb ID</Link></li>
              </ul>
            </div>
            <div className="col-span-1 sm:col-span-2 lg:col-span-1">
              <span className="text-[11px] font-semibold text-text-primary uppercase tracking-widest block mb-4">Legal & Privacy</span>
              <ul className="space-y-3">
                <li><Link to="/legal" className="text-text-secondary hover:text-text-primary transition-colors text-[13px]">Legal Center</Link></li>
                <li><Link to="/delete-account" className="text-text-secondary hover:text-text-primary transition-colors text-[13px]">Data Deletion</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="site-footer-details flex flex-col md:flex-row items-center justify-between border-t border-card-border pt-8 gap-6 md:gap-4">
          <span className="text-text-secondary text-[13px]">© {new Date().getFullYear()} Rhumb Labs. All rights reserved.</span>
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 text-text-secondary text-[13px]">
            <Link to="/legal/company-legal" className="hover:text-text-primary transition-colors">Company Legal</Link>
            <span className="text-text-secondary/50 hidden md:inline">·</span>
            <Link to="/legal/company-privacy" className="hover:text-text-primary transition-colors">Company Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
