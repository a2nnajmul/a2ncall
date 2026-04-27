import { Router } from "express";
import { db } from "@workspace/db";
import { siteContentTable } from "@workspace/db";
import { UpdateSiteContentBody, UpdateSiteContentResponse, GetSiteContentResponse } from "@workspace/api-zod";

const router = Router();

const DEFAULT_CONTENT: Record<string, { en: string; bn: string }> = {
  "nav.home": { en: "Home", bn: "হোম" },
  "nav.services": { en: "Services", bn: "সেবাসমূহ" },
  "nav.countries": { en: "Countries", bn: "দেশসমূহ" },
  "nav.whyUs": { en: "Why Us", bn: "কেন আমরা" },
  "nav.success": { en: "Success Stories", bn: "সাফল্যের গল্প" },
  "nav.blog": { en: "Blog", bn: "ব্লগ" },
  "nav.contact": { en: "Contact", bn: "যোগাযোগ" },
  "btn.freeConsultation": { en: "Free Consultation", bn: "ফ্রি পরামর্শ" },
  "hero.title": { en: "Your Trusted Visa Support Partner in Bangladesh", bn: "বাংলাদেশের বিশ্বস্ত ভিসা সহায়তা অংশীদার" },
  "hero.subtitle": { en: "Study Abroad & Work Visa Guidance সহজভাবে", bn: "বিদেশে পড়াশোনা এবং কাজের ভিসা গাইডেন্স সহজভাবে" },
  "hero.cta.primary": { en: "Get Free Consultation", bn: "ফ্রি পরামর্শ নিন" },
  "hero.cta.secondary": { en: "Learn More", bn: "আরও জানুন" },
  "hero.stat.1": { en: "500+ Visas Approved", bn: "৫০০+ ভিসা অনুমোদিত" },
  "hero.stat.2": { en: "10+ Countries", bn: "১০+ দেশ" },
  "hero.stat.3": { en: "98% Success Rate", bn: "৯৮% সাফল্যের হার" },
  "hero.stat.4": { en: "5+ Years Experience", bn: "৫+ বছরের অভিজ্ঞতা" },
  "services.title": { en: "Our Services", bn: "আমাদের সেবাসমূহ" },
  "service.student.title": { en: "Student Visa Support", bn: "স্টুডেন্ট ভিসা সাপোর্ট" },
  "service.student.desc": { en: "Complete guidance for university admission and student visa processing.", bn: "বিশ্ববিদ্যালয়ে ভর্তি এবং স্টুডেন্ট ভিসা প্রসেসিং এর জন্য সম্পূর্ণ গাইডেন্স।" },
  "service.work.title": { en: "Work Visa Processing", bn: "ওয়ার্ক ভিসা প্রসেসিং" },
  "service.work.desc": { en: "End-to-end support for work permits and employment visas globally.", bn: "ওয়ার্ক পারমিট এবং এমপ্লয়মেন্ট ভিসার জন্য সম্পূর্ণ সাপোর্ট।" },
  "service.doc.title": { en: "Document Preparation", bn: "ডকুমেন্ট প্রস্তুতি" },
  "service.doc.desc": { en: "Assistance with all required paperwork, translations, and attestations.", bn: "প্রয়োজনীয় কাগজপত্র, অনুবাদ এবং সত্যায়নে সহায়তা।" },
  "service.interview.title": { en: "Interview Guidance", bn: "ইন্টারভিউ গাইডেন্স" },
  "service.interview.desc": { en: "Mock interviews and preparation tips to ensure your success.", bn: "সফলতা নিশ্চিত করতে মক ইন্টারভিউ এবং প্রস্তুতির টিপস।" },
  "btn.learnMore": { en: "Learn More", bn: "আরও জানুন" },
  "countries.title": { en: "Countries We Serve", bn: "যেসব দেশে সেবা দিই" },
  "country.japan": { en: "Japan", bn: "জাপান" },
  "country.japan.desc": { en: "Work & Student Visa", bn: "ওয়ার্ক এবং স্টুডেন্ট ভিসা" },
  "country.saudi": { en: "Saudi Arabia", bn: "সৌদি আরব" },
  "country.saudi.desc": { en: "Work Visa", bn: "ওয়ার্ক ভিসা" },
  "country.europe": { en: "Europe", bn: "ইউরোপ" },
  "country.europe.desc": { en: "Student & Schengen Visa", bn: "স্টুডেন্ট এবং শেনজেন ভিসা" },
  "country.malaysia": { en: "Malaysia", bn: "মালয়েশিয়া" },
  "country.malaysia.desc": { en: "Work & Student Visa", bn: "ওয়ার্ক এবং স্টুডেন্ট ভিসা" },
  "whyus.title": { en: "Why Choose VSB?", bn: "কেন VSB বেছে নেবেন?" },
  "whyus.trusted.title": { en: "Trusted Service", bn: "বিশ্বস্ত সেবা" },
  "whyus.trusted.desc": { en: "Reliable and transparent process with zero hidden fees.", bn: "কোনো লুকানো চার্জ ছাড়াই নির্ভরযোগ্য এবং স্বচ্ছ প্রক্রিয়া।" },
  "whyus.fast.title": { en: "Fast Processing", bn: "দ্রুত প্রসেসিং" },
  "whyus.fast.desc": { en: "Quick document processing to meet your deadlines.", bn: "আপনার সময়সীমা পূরণে দ্রুত ডকুমেন্ট প্রসেসিং।" },
  "whyus.expert.title": { en: "Expert Guidance", bn: "বিশেষজ্ঞ গাইডেন্স" },
  "whyus.expert.desc": { en: "Experienced consultants to guide you every step.", bn: "প্রতিটি ধাপে গাইড করার জন্য অভিজ্ঞ পরামর্শদাতা।" },
  "whyus.affordable.title": { en: "Affordable Cost", bn: "সাশ্রয়ী খরচ" },
  "whyus.affordable.desc": { en: "Best value services tailored for Bangladeshi citizens.", bn: "বাংলাদেশিদের জন্য তৈরি সেরা মূল্যের সেবাসমূহ।" },
  "testimonials.title": { en: "Success Stories", bn: "সাফল্যের গল্প" },
  "blog.title": { en: "Latest Updates & Tips", bn: "সর্বশেষ আপডেট ও টিপস" },
  "blog.readMore": { en: "Read More", bn: "আরও পড়ুন" },
  "contact.title": { en: "Get in Touch", bn: "যোগাযোগ করুন" },
  "contact.form.name": { en: "Full Name", bn: "সম্পূর্ণ নাম" },
  "contact.form.email": { en: "Email Address", bn: "ইমেইল ঠিকানা" },
  "contact.form.phone": { en: "Phone Number", bn: "ফোন নম্বর" },
  "contact.form.service": { en: "Select Service", bn: "সেবা নির্বাচন করুন" },
  "contact.form.message": { en: "Your Message", bn: "আপনার বার্তা" },
  "contact.form.submit": { en: "Send Message", bn: "বার্তা পাঠান" },
  "site.logo.url": { en: "", bn: "" },
  "site.logo.name": { en: "VSB", bn: "VSB" },
  "site.logo.tagline": { en: "Visa Support Bangladesh", bn: "ভিসা সাপোর্ট বাংলাদেশ" },
  "site.hero.bgImage": { en: "", bn: "" },
  "contact.info.whatsapp": { en: "+880 1700-000000", bn: "+880 1700-000000" },
  "contact.info.whatsapp.link": { en: "8801700000000", bn: "8801700000000" },
  "contact.info.phone": { en: "+880 2-0000000", bn: "+880 2-0000000" },
  "contact.info.email": { en: "info@visasupportbd.com", bn: "info@visasupportbd.com" },
  "contact.info.address": { en: "Gulshan-1, Dhaka, Bangladesh", bn: "গুলশান-১, ঢাকা, বাংলাদেশ" },
  "contact.info.facebook": { en: "https://facebook.com/vsb.bangladesh", bn: "https://facebook.com/vsb.bangladesh" },
  "contact.info.facebook.label": { en: "facebook.com/vsb.bangladesh", bn: "facebook.com/vsb.bangladesh" },
  "autoads.enabled": { en: "false", bn: "false" },
  "autoads.title": { en: "", bn: "" },
  "autoads.description": { en: "", bn: "" },
  "autoads.link": { en: "", bn: "" },
  "autoads.linkText": { en: "Learn More", bn: "আরও জানুন" },
  "autoads.imageUrl": { en: "", bn: "" },
};

async function getMergedContent(): Promise<Record<string, { en: string; bn: string }>> {
  const rows = await db.select().from(siteContentTable);
  const dbMap: Record<string, { en: string; bn: string }> = {};
  for (const row of rows) {
    dbMap[row.key] = { en: row.valueEn, bn: row.valueBn };
  }
  return { ...DEFAULT_CONTENT, ...dbMap };
}

router.get("/site-content", async (_req, res): Promise<void> => {
  const result = await getMergedContent();
  res.json(GetSiteContentResponse.parse(result));
});

router.patch("/site-content", async (req, res): Promise<void> => {
  const parsed = UpdateSiteContentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  for (const item of parsed.data.updates) {
    await db
      .insert(siteContentTable)
      .values({ key: item.key, valueEn: item.valueEn, valueBn: item.valueBn, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: siteContentTable.key,
        set: { valueEn: item.valueEn, valueBn: item.valueBn, updatedAt: new Date() },
      });
  }

  const result = await getMergedContent();
  res.json(UpdateSiteContentResponse.parse(result));
});

export default router;
