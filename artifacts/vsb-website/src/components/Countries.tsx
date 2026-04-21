import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function Countries() {
  const { t } = useLanguage();

  const countries = [
    {
      id: "japan",
      nameKey: "country.japan",
      descKey: "country.japan.desc",
      flagColor: "bg-white",
      flagSymbol: <div className="w-8 h-8 rounded-full bg-red-600"></div>,
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "saudi",
      nameKey: "country.saudi",
      descKey: "country.saudi.desc",
      flagColor: "bg-[#006C35]",
      flagSymbol: <div className="text-white font-serif text-sm">لا إله</div>,
      image: "https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "europe",
      nameKey: "country.europe",
      descKey: "country.europe.desc",
      flagColor: "bg-[#003399]",
      flagSymbol: <div className="text-[#FFCC00] text-xl">★</div>,
      image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "malaysia",
      nameKey: "country.malaysia",
      descKey: "country.malaysia.desc",
      flagColor: "bg-[#010066]",
      flagSymbol: <div className="w-6 h-6 rounded-full bg-[#FFCC00] relative"><div className="absolute right-0 top-0 bottom-0 w-4 bg-[#010066] rounded-full translate-x-1"></div></div>,
      image: "https://images.unsplash.com/photo-1596422846543-74c6fc0e24f8?auto=format&fit=crop&q=80&w=800",
    }
  ];

  return (
    <section id="countries" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            >
              {t("countries.title")}
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, width: 0 }}
              whileInView={{ opacity: 1, width: "60px" }}
              viewport={{ once: true }}
              className="h-1 bg-accent rounded-full"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {countries.map((country, index) => (
            <motion.div
              key={country.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden aspect-[4/5] shadow-md hover:shadow-xl transition-all duration-500 cursor-pointer"
            >
              <div className="absolute inset-0 bg-gray-900">
                <img 
                  src={country.image} 
                  alt={t(country.nameKey)}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className={`w-12 h-8 rounded mb-4 flex items-center justify-center border border-white/20 shadow-sm ${country.flagColor}`}>
                  {country.flagSymbol}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{t(country.nameKey)}</h3>
                <p className="text-white/80 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {t(country.descKey)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
