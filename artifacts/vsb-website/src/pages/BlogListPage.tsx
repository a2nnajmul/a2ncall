import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import { useListBlogPosts } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Calendar, ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export default function BlogListPage() {
  const { lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  
  const { data: posts, isLoading } = useListBlogPosts({ 
    published: "true",
    ...(activeCategory !== "all" ? { category: activeCategory } : {})
  });

  const categories = [
    { id: "all", label: lang === "bn" ? "সব" : "All" },
    { id: "student-visa", label: lang === "bn" ? "স্টুডেন্ট ভিসা" : "Student Visa" },
    { id: "work-visa", label: lang === "bn" ? "ওয়ার্ক ভিসা" : "Work Visa" },
    { id: "tips", label: lang === "bn" ? "টিপস" : "Tips" },
    { id: "general", label: lang === "bn" ? "সাধারণ" : "General" }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="bg-primary/90 text-white">
        <Header />
      </div>
      
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {lang === "bn" ? "ব্লগ ও আপডেট" : "Blog & Updates"}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {lang === "bn" 
                ? "ভিসা প্রসেসিং, বিদেশে পড়াশোনা এবং কাজের সুযোগ সম্পর্কে সর্বশেষ তথ্য এবং টিপস জানুন।" 
                : "Discover the latest insights, tips, and updates about visa processing, studying abroad, and working overseas."}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat.id
                    ? "bg-primary text-white"
                    : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
                data-testid={`filter-${cat.id}`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isLoading ? (
              Array.from({ length: 6 }).map((_, index) => (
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
            ) : posts?.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <p className="text-xl text-gray-500">
                  {lang === "bn" ? "কোনো পোস্ট পাওয়া যায়নি।" : "No posts found."}
                </p>
              </div>
            ) : (
              posts?.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  <Link href={`/blog/${post.id}`} className="flex flex-col flex-grow h-full">
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={post.imageUrl || "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&q=80&w=800"} 
                        alt={post.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold rounded-full text-primary capitalize shadow-sm">
                        {post.category.replace('-', ' ')}
                      </div>
                    </div>
                    
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center justify-between text-muted-foreground text-sm mb-3">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2" />
                          {new Date(post.publishedAt || post.createdAt).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US", { year: 'numeric', month: 'short', day: 'numeric' })}
                        </div>
                        <span className="font-medium text-gray-500">{post.author}</span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                        {lang === "bn" && post.titleBn ? post.titleBn : post.title}
                      </h3>
                      
                      <p className="text-muted-foreground mb-6 line-clamp-3 flex-grow">
                        {lang === "bn" && post.excerptBn ? post.excerptBn : post.excerpt}
                      </p>
                      
                      <div className="flex items-center text-primary font-medium group-hover:text-accent transition-colors mt-auto w-fit" data-testid={`btn-readmore-${post.id}`}>
                        {lang === "bn" ? "আরও পড়ুন" : "Read More"}
                        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
