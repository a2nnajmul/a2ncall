import React from "react";
import { motion } from "framer-motion";
import { Shield, Zap, Users2, Tag } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function WhyChooseUs() {
  const { t } = useLanguage();

  const features = [
    {
      id: "trusted",
      icon: <Shield className="w-6 h-6 text-primary" />,
      titleKey: "whyus.trusted.title",
      descKey: "whyus.trusted.desc",
    },
    {
      id: "fast",
      icon: <Zap className="w-6 h-6 text-accent" />,
      titleKey: "whyus.fast.title",
      descKey: "whyus.fast.desc",
    },
    {
      id: "expert",
      icon: <Users2 className="w-6 h-6 text-blue-500" />,
      titleKey: "whyus.expert.title",
      descKey: "whyus.expert.desc",
    },
    {
      id: "affordable",
      icon: <Tag className="w-6 h-6 text-purple-500" />,
      titleKey: "whyus.affordable.title",
      descKey: "whyus.affordable.desc",
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-1/2">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold mb-6 leading-tight"
            >
              {t("whyus.title")}
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-primary-foreground/80 text-lg mb-8 max-w-xl"
            >
              We understand that moving abroad is a life-changing decision. Our team is dedicated to making this process as smooth and transparent as possible for every applicant.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=1200" 
                alt="Consultation meeting" 
                className="rounded-2xl shadow-2xl border border-white/10"
              />
            </motion.div>
          </div>

          <div className="w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/15 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-4 shadow-sm">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{t(feature.titleKey)}</h3>
                <p className="text-primary-foreground/70">{t(feature.descKey)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
