import React from "react";
import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useListBlogPosts } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";

export default function Blog() {
  const { t, lang } = useLanguage();
  const { data: posts, isLoading } = useListBlogPosts({ published: "true", limit: "3" });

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
          {isLoading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="bg-card border border-border rounded-2xl overflow-hidden flex flex-col h-[400px]">
                <Skeleton className="h-48 w-full" />
                <div className="p-6 flex flex-col flex-grow">
                  <Skeleton className="h-4 w-24 mb-3" />
                  <Skeleton className="h-6 w-full mb-2" />
                  <Skeleton className="h-6 w-2/3 mb-4" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-1/2 mb-6" />
                  <Skeleton className="h-4 w-24 mt-auto" />
                </div>
              </div>
            ))
          ) : (
            posts?.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                <Link href={`/blog/${post.id}`} className="flex flex-col flex-grow h-full">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={post.imageUrl || "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&q=80&w=800"} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold rounded-full text-primary capitalize">
                      {post.category.replace('-', ' ')}
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center text-muted-foreground text-sm mb-3">
                      <Calendar className="w-4 h-4 mr-2" />
                      {new Date(post.publishedAt || post.createdAt).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US", { year: 'numeric', month: 'short', day: 'numeric' })}
                    </div>
                    
                    <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                      {lang === "bn" && post.titleBn ? post.titleBn : post.title}
                    </h3>
                    
                    <p className="text-muted-foreground mb-6 line-clamp-3 flex-grow">
                      {lang === "bn" && post.excerptBn ? post.excerptBn : post.excerpt}
                    </p>
                    
                    <div className="flex items-center text-primary font-medium group-hover:text-accent transition-colors mt-auto w-fit" data-testid={`btn-readmore-${post.id}`}>
                      {t("blog.readMore")}
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))
          )}
        </div>
        
        <div className="mt-12 text-center">
          <Link href="/blog" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-primary bg-primary/10 hover:bg-primary/20 transition-colors" data-testid="link-view-all-posts">
            {lang === "bn" ? "সব পোস্ট দেখুন" : "View All Posts"}
            <ArrowRight className="ml-2 -mr-1 h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
