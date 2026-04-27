import React from "react";
import { useParams } from "wouter";
import { useLanguage } from "@/context/LanguageContext";
import { useGetBlogPost, useGetRelatedBlogPosts, useGetSiteContent, getGetBlogPostQueryKey } from "@workspace/api-client-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { Calendar, User, ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function BlogPostPage() {
  const { id } = useParams<{ id: string }>();
  const postId = Number(id);
  const { lang } = useLanguage();

  const { data: post, isLoading } = useGetBlogPost(postId, { 
    query: { enabled: !!postId, queryKey: getGetBlogPostQueryKey(postId) } 
  });
  
  const { data: relatedPosts } = useGetRelatedBlogPosts(postId, {
    query: { enabled: !!postId && !!post }
  });

  const { data: siteContent } = useGetSiteContent();

  const autoAdsEnabled = siteContent?.["autoads.enabled"]?.en === "true";
  const autoAd = autoAdsEnabled ? {
    title: (lang === "bn" ? siteContent?.["autoads.title"]?.bn : siteContent?.["autoads.title"]?.en) || "",
    description: (lang === "bn" ? siteContent?.["autoads.description"]?.bn : siteContent?.["autoads.description"]?.en) || "",
    link: siteContent?.["autoads.link"]?.en || "",
    linkText: (lang === "bn" ? siteContent?.["autoads.linkText"]?.bn : siteContent?.["autoads.linkText"]?.en) || (lang === "bn" ? "আরও জানুন" : "Learn More"),
    imageUrl: siteContent?.["autoads.imageUrl"]?.en || "",
  } : null;

  const showPostAd = !!post?.adEnabled;
  const showAutoAd = !showPostAd && !!autoAd && (!!autoAd.title || !!autoAd.description);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <div className="bg-primary/90 text-white">
        <Header />
      </div>
      
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <Link href="/blog" className="inline-flex items-center text-primary hover:text-primary/80 mb-8 font-medium transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            {lang === "bn" ? "ব্লগে ফিরে যান" : "Back to Blog"}
          </Link>

          {isLoading || !post ? (
            <div className="space-y-6">
              <Skeleton className="h-10 w-32 rounded-full" />
              <Skeleton className="h-12 md:h-16 w-full" />
              <Skeleton className="h-12 md:h-16 w-3/4" />
              <div className="flex gap-4 py-4">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-6 w-32" />
              </div>
              <Skeleton className="w-full h-[400px] rounded-2xl" />
              <div className="space-y-4 pt-8">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </div>
          ) : (
            <article>
              <div className="mb-8">
                <div className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold capitalize mb-6">
                  {post.category.replace('-', ' ')}
                </div>
                
                <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  {lang === "bn" && post.titleBn ? post.titleBn : post.title}
                </h1>
                
                <div className="flex flex-wrap items-center gap-6 text-gray-500 border-y border-gray-100 py-4">
                  <div className="flex items-center">
                    <User className="w-5 h-5 mr-2 text-primary" />
                    <span className="font-medium text-gray-700">{post.author}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2 text-primary" />
                    <span>{new Date(post.publishedAt || post.createdAt).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US", { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                </div>
              </div>

              {post.imageUrl && (
                <div className="mb-12 rounded-2xl overflow-hidden shadow-lg">
                  <img 
                    src={post.imageUrl} 
                    alt={post.title} 
                    className="w-full h-auto max-h-[500px] object-cover"
                  />
                </div>
              )}

              {(showPostAd || showAutoAd) && (() => {
                const adTitle = showPostAd ? post.adTitle : autoAd?.title;
                const adDescription = showPostAd ? post.adDescription : autoAd?.description;
                const adLink = showPostAd ? post.adLink : autoAd?.link;
                const adLinkText = showPostAd
                  ? (post.adLinkText || (lang === "bn" ? "আরও জানুন" : "Learn More"))
                  : autoAd?.linkText;
                const adImageUrl = showPostAd ? post.adImageUrl : autoAd?.imageUrl;

                return (
                  <div className="mb-12 rounded-2xl overflow-hidden border-2 border-primary/20 bg-gradient-to-r from-primary/5 via-white to-red-50 shadow-sm" data-testid="ad-banner">
                    <div className="flex flex-col md:flex-row">
                      {adImageUrl && (
                        <div className="md:w-48 flex-shrink-0">
                          <img
                            src={adImageUrl}
                            alt={adTitle || "Advertisement"}
                            className="w-full h-48 md:h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="flex flex-col justify-center p-6 flex-grow gap-3">
                        <span className="text-xs font-bold uppercase tracking-widest text-primary/60 bg-primary/10 px-2 py-0.5 rounded-full self-start">
                          {lang === "bn" ? "বিজ্ঞাপন" : "Sponsored"}
                        </span>
                        {adTitle && (
                          <h3 className="text-xl font-bold text-gray-900 leading-tight">
                            {adTitle}
                          </h3>
                        )}
                        {adDescription && (
                          <p className="text-gray-600 text-sm leading-relaxed">
                            {adDescription}
                          </p>
                        )}
                        {adLink && (
                          <a
                            href={adLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 self-start bg-primary hover:bg-primary/90 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm"
                            data-testid="ad-cta-link"
                          >
                            {adLinkText}
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}

              <div 
                className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-primary hover:prose-a:text-primary/80 prose-img:rounded-xl"
                dangerouslySetInnerHTML={{ 
                  __html: (lang === "bn" && post.contentBn) ? post.contentBn : post.content 
                }}
              />
            </article>
          )}

          {!isLoading && relatedPosts && relatedPosts.length > 0 && (
            <div className="mt-20 pt-12 border-t border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">
                {lang === "bn" ? "সম্পর্কিত পোস্ট" : "Related Posts"}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedPosts.map((relatedPost) => (
                  <Link key={relatedPost.id} href={`/blog/${relatedPost.id}`} className="group block">
                    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                      <div className="aspect-[16/9] overflow-hidden">
                        <img 
                          src={relatedPost.imageUrl || "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&q=80&w=800"} 
                          alt={relatedPost.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                      </div>
                      <div className="p-5">
                        <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">
                          {relatedPost.category.replace('-', ' ')}
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                          {lang === "bn" && relatedPost.titleBn ? relatedPost.titleBn : relatedPost.title}
                        </h3>
                        <div className="flex items-center text-primary text-sm font-medium">
                          {lang === "bn" ? "পড়ুন" : "Read"} <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
