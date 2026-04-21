import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Briefcase, FileCheck, Mic, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Services() {
  const { t } = useLanguage();

  const services = [
    {
      id: "student",
      icon: <GraduationCap className="w-8 h-8" />,
      titleKey: "service.student.title",
      descKey: "service.student.desc",
      color: "bg-blue-50 text-blue-600",
    },
    {
      id: "work",
      icon: <Briefcase className="w-8 h-8" />,
      titleKey: "service.work.title",
      descKey: "service.work.desc",
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      id: "document",
      icon: <FileCheck className="w-8 h-8" />,
      titleKey: "service.doc.title",
      descKey: "service.doc.desc",
      color: "bg-amber-50 text-amber-600",
    },
    {
      id: "interview",
      icon: <Mic className="w-8 h-8" />,
      titleKey: "service.interview.title",
      descKey: "service.interview.desc",
      color: "bg-purple-50 text-purple-600",
    },
  ];

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
          >
            {t("services.title")}
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "60px" }}
            viewport={{ once: true }}
            className="h-1 bg-accent mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300 group hover:-translate-y-1"
            >
              <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 ${service.color} group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                {t(service.titleKey)}
              </h3>
              <p className="text-muted-foreground mb-6 line-clamp-3">
                {t(service.descKey)}
              </p>
              <button 
                onClick={scrollToContact}
                className="flex items-center text-primary font-medium hover:text-accent transition-colors group/btn"
                data-testid={`btn-service-${service.id}`}
              >
                {t("btn.learnMore")}
                <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
