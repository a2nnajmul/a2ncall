import React from "react";
import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Blog() {
  const { t } = useLanguage();

  const posts = [
    {
      id: 1,
      title: "Japan Work Visa 2025 Update: New Requirements for Skilled Workers",
      date: "Oct 15, 2024",
      category: "News",
      excerpt: "Japan has announced new updates to its Specified Skilled Worker visa categories. Here's what applicants from Bangladesh need to know...",
      image: "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      title: "Top 5 Tips to Pass Your Student Visa Interview in Europe",
      date: "Sep 28, 2024",
      category: "Tips",
      excerpt: "Preparing for a Schengen student visa interview can be stressful. Follow these proven strategies to boost your confidence and success rate.",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 3,
      title: "Saudi Arabia Iqama Process Explained Step by Step",
      date: "Sep 10, 2024",
      category: "Guide",
      excerpt: "A complete guide to understanding the Saudi work permit (Iqama) processing time, medical requirements, and documentation.",
      image: "https://images.unsplash.com/photo-1542038383-7d526ea7be9d?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="blog" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            >
              {t("blog.title")}
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, width: 0 }}
              whileInView={{ opacity: 1, width: "60px" }}
              viewport={{ once: true }}
              className="h-1 bg-accent rounded-full"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold rounded-full text-primary">
                  {post.category}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center text-muted-foreground text-sm mb-3">
                  <Calendar className="w-4 h-4 mr-2" />
                  {post.date}
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 line-clamp-3 flex-grow">
                  {post.excerpt}
                </p>
                
                <button className="flex items-center text-primary font-medium group-hover:text-accent transition-colors mt-auto w-fit" data-testid={`btn-readmore-${post.id}`}>
                  {t("blog.readMore")}
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
