import React from "react";
import { Globe, Facebook, MessageSquare, Youtube } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-2">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 mb-4 group text-white"
              data-testid="link-footer-logo"
            >
              <div className="bg-primary text-white p-2 rounded-lg group-hover:bg-primary/90 transition-colors">
                <Globe className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold">VSB</span>
            </button>
            <p className="text-gray-400 max-w-sm mb-6">
              Your Trusted Visa Support Partner in Bangladesh. We provide expert guidance for student and work visas to help you achieve your dreams abroad.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary text-white transition-colors" data-testid="link-social-facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#25D366] text-white transition-colors" data-testid="link-social-whatsapp">
                <MessageSquare className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#FF0000] text-white transition-colors" data-testid="link-social-youtube">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <button onClick={() => scrollToSection("hero")} className="hover:text-primary transition-colors text-sm" data-testid="link-footer-home">
                  {t("nav.home")}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("services")} className="hover:text-primary transition-colors text-sm" data-testid="link-footer-services">
                  {t("nav.services")}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("countries")} className="hover:text-primary transition-colors text-sm" data-testid="link-footer-countries">
                  {t("nav.countries")}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("why-us")} className="hover:text-primary transition-colors text-sm" data-testid="link-footer-whyus">
                  {t("nav.whyUs")}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Resources</h4>
            <ul className="space-y-3">
              <li>
                <button onClick={() => scrollToSection("testimonials")} className="hover:text-primary transition-colors text-sm" data-testid="link-footer-success">
                  {t("nav.success")}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("blog")} className="hover:text-primary transition-colors text-sm" data-testid="link-footer-blog">
                  {t("nav.blog")}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("contact")} className="hover:text-primary transition-colors text-sm" data-testid="link-footer-contact">
                  {t("nav.contact")}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© 2025 Visa Support Bangladesh. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
