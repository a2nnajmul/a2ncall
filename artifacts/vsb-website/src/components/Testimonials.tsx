import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Testimonials() {
  const { t } = useLanguage();

  const testimonials = [
    {
      id: 1,
      name: "Mohammad Rahim",
      country: "Japan Work Visa",
      quote: "VSB helped me every step of the way. The process was so transparent, and I got my visa within 3 months! Highly recommended for anyone looking to go to Japan.",
      initials: "MR",
      color: "bg-blue-100 text-blue-700"
    },
    {
      id: 2,
      name: "Sadia Rahman",
      country: "Europe Student Visa",
      quote: "I was confused about the university application process. VSB not only helped me with admission but also prepared me for the embassy interview. Thank you!",
      initials: "SR",
      color: "bg-emerald-100 text-emerald-700"
    },
    {
      id: 3,
      name: "Tariqul Islam",
      country: "Saudi Arabia Work Visa",
      quote: "Very professional agency. They didn't ask for any hidden charges and kept me updated throughout the whole processing time.",
      initials: "TI",
      color: "bg-amber-100 text-amber-700"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-muted/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
          >
            {t("testimonials.title")}
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "60px" }}
            viewport={{ once: true }}
            className="h-1 bg-accent mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card border border-border rounded-2xl p-8 relative shadow-sm hover:shadow-md transition-shadow"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-muted-foreground/20" />
              
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg ${item.color}`}>
                  {item.initials}
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{item.name}</h4>
                  <p className="text-sm text-primary font-medium">{item.country}</p>
                </div>
              </div>
              
              <p className="text-muted-foreground italic leading-relaxed">
                "{item.quote}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
