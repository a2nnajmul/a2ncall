import React, { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { lang, toggleLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = [
    { id: "hero", label: t("nav.home") },
    { id: "services", label: t("nav.services") },
    { id: "countries", label: t("nav.countries") },
    { id: "why-us", label: t("nav.whyUs") },
    { id: "testimonials", label: t("nav.success") },
    { id: "blog", label: t("nav.blog") },
    { id: "contact", label: t("nav.contact") },
  ];

  const logoUrl = t("site.logo.url");
  const logoName = t("site.logo.name");
  const logoTagline = t("site.logo.tagline");

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-2 group"
            data-testid="link-logo"
          >
            {logoUrl ? (
              <img
                src={logoUrl}
                alt={logoName}
                className="h-10 w-auto object-contain"
              />
            ) : (
              <>
                <div className="bg-primary text-white p-2 rounded-lg group-hover:bg-primary/90 transition-colors">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <span className={`text-xl font-bold ${isScrolled ? "text-gray-900" : "text-white"}`}>
                    {logoName}
                  </span>
                  <span className={`hidden md:block text-xs font-medium ${isScrolled ? "text-gray-500" : "text-white/80"}`}>
                    {logoTagline}
                  </span>
                </div>
              </>
            )}
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`text-sm font-medium hover:text-primary transition-colors ${
                  isScrolled ? "text-gray-600" : "text-white/90"
                }`}
                data-testid={`link-${link.id}`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={toggleLang}
              className={`text-sm font-medium px-3 py-1.5 rounded-full transition-colors ${
                isScrolled ? "bg-gray-100 hover:bg-gray-200 text-gray-800" : "bg-white/10 hover:bg-white/20 text-white"
              }`}
              data-testid="btn-lang-toggle"
            >
              {lang === "en" ? "বাংলা" : "EN"}
            </button>
            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-accent hover:bg-accent/90 text-white rounded-full px-6"
              data-testid="btn-nav-cta"
            >
              {t("btn.freeConsultation")}
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={`lg:hidden p-2 rounded-md ${isScrolled ? "text-gray-900" : "text-white"}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="btn-mobile-menu"
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-lg py-4 px-4 flex flex-col gap-4">
          <div className="flex justify-between items-center pb-4 border-b border-gray-100">
            <span className="text-sm font-medium text-gray-500">Language</span>
            <button
              onClick={toggleLang}
              className="text-sm font-medium px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-full"
              data-testid="btn-lang-toggle-mobile"
            >
              {lang === "en" ? "Switch to বাংলা" : "Switch to English"}
            </button>
          </div>
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="text-left text-base font-medium text-gray-800 hover:text-primary py-2"
              data-testid={`link-mobile-${link.id}`}
            >
              {link.label}
            </button>
          ))}
          <Button
            onClick={() => scrollToSection("contact")}
            className="bg-accent hover:bg-accent/90 text-white w-full mt-2"
            data-testid="btn-nav-cta-mobile"
          >
            {t("btn.freeConsultation")}
          </Button>
        </div>
      )}
    </header>
  );
}
