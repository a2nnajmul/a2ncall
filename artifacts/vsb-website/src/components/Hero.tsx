import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Globe2, Users, FileCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t, lang } = useLanguage();

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };
  
  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  const isBn = lang === "bn";

  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden bg-primary">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] rounded-full bg-primary-foreground/5 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] rounded-full bg-accent/10 blur-3xl pointer-events-none"></div>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay"
          style={{ backgroundImage: `url('${t("site.hero.bgImage") || "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80"}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/90 to-primary/80"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex justify-center"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/90 text-sm font-medium backdrop-blur-sm border border-white/20">
              <Globe2 className="w-4 h-4" />
              {isBn ? "আপনার স্বপ্নের দেশে পৌঁছানোর সহজ পথ" : "The easy way to reach your dream country"}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight ${isBn ? "font-serif" : "tracking-tight"}`}
          >
            {t("hero.title")}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-2xl text-white/80 mb-10 max-w-2xl mx-auto font-light"
          >
            {t("hero.subtitle")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white rounded-full px-8 py-6 text-lg h-auto w-full sm:w-auto font-semibold shadow-lg shadow-accent/20"
              onClick={scrollToContact}
              data-testid="btn-hero-cta"
            >
              {t("hero.cta.primary")}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="bg-transparent border-white/30 text-white hover:bg-white hover:text-primary rounded-full px-8 py-6 text-lg h-auto w-full sm:w-auto font-semibold backdrop-blur-sm transition-all"
              onClick={scrollToServices}
              data-testid="btn-hero-secondary"
            >
              {t("hero.cta.secondary")}
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Stats Strip */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-md border-t border-white/20"
      >
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x divide-white/10">
            <div className="flex flex-col items-center justify-center space-y-1">
              <FileCheck className="w-6 h-6 text-accent mb-2" />
              <p className="text-white font-medium text-sm md:text-base">{t("hero.stat.1")}</p>
            </div>
            <div className="flex flex-col items-center justify-center space-y-1">
              <Globe2 className="w-6 h-6 text-accent mb-2" />
              <p className="text-white font-medium text-sm md:text-base">{t("hero.stat.2")}</p>
            </div>
            <div className="flex flex-col items-center justify-center space-y-1">
              <CheckCircle2 className="w-6 h-6 text-accent mb-2" />
              <p className="text-white font-medium text-sm md:text-base">{t("hero.stat.3")}</p>
            </div>
            <div className="flex flex-col items-center justify-center space-y-1">
              <Users className="w-6 h-6 text-accent mb-2" />
              <p className="text-white font-medium text-sm md:text-base">{t("hero.stat.4")}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
