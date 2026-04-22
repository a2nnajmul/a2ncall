import { useState, useEffect } from "react";
import { Link } from "wouter";
import {
  useGetSiteContent,
  useUpdateSiteContent,
  getGetSiteContentQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Save, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { DEFAULT_TRANSLATIONS } from "@/context/LanguageContext";

type ContentMap = Record<string, { en: string; bn: string }>;

const SECTIONS = [
  {
    label: "Header & Navigation",
    keys: [
      { key: "nav.home", label: "Home" },
      { key: "nav.services", label: "Services" },
      { key: "nav.countries", label: "Countries" },
      { key: "nav.whyUs", label: "Why Us" },
      { key: "nav.success", label: "Success Stories" },
      { key: "nav.blog", label: "Blog" },
      { key: "nav.contact", label: "Contact" },
      { key: "btn.freeConsultation", label: "Free Consultation Button" },
    ],
  },
  {
    label: "Hero Section",
    keys: [
      { key: "hero.title", label: "Main Title", multiline: true },
      { key: "hero.subtitle", label: "Subtitle", multiline: true },
      { key: "hero.cta.primary", label: "Primary Button" },
      { key: "hero.cta.secondary", label: "Secondary Button" },
      { key: "hero.stat.1", label: "Stat 1 (Visas)" },
      { key: "hero.stat.2", label: "Stat 2 (Countries)" },
      { key: "hero.stat.3", label: "Stat 3 (Success Rate)" },
      { key: "hero.stat.4", label: "Stat 4 (Experience)" },
    ],
  },
  {
    label: "Services Section",
    keys: [
      { key: "services.title", label: "Section Title" },
      { key: "service.student.title", label: "Student Visa Title" },
      { key: "service.student.desc", label: "Student Visa Description", multiline: true },
      { key: "service.work.title", label: "Work Visa Title" },
      { key: "service.work.desc", label: "Work Visa Description", multiline: true },
      { key: "service.doc.title", label: "Document Prep Title" },
      { key: "service.doc.desc", label: "Document Prep Description", multiline: true },
      { key: "service.interview.title", label: "Interview Guidance Title" },
      { key: "service.interview.desc", label: "Interview Guidance Description", multiline: true },
      { key: "btn.learnMore", label: "Learn More Button" },
    ],
  },
  {
    label: "Countries Section",
    keys: [
      { key: "countries.title", label: "Section Title" },
      { key: "country.japan", label: "Japan Name" },
      { key: "country.japan.desc", label: "Japan Description" },
      { key: "country.saudi", label: "Saudi Arabia Name" },
      { key: "country.saudi.desc", label: "Saudi Arabia Description" },
      { key: "country.europe", label: "Europe Name" },
      { key: "country.europe.desc", label: "Europe Description" },
      { key: "country.malaysia", label: "Malaysia Name" },
      { key: "country.malaysia.desc", label: "Malaysia Description" },
    ],
  },
  {
    label: "Why Choose Us",
    keys: [
      { key: "whyus.title", label: "Section Title" },
      { key: "whyus.trusted.title", label: "Trusted Service Title" },
      { key: "whyus.trusted.desc", label: "Trusted Service Description", multiline: true },
      { key: "whyus.fast.title", label: "Fast Processing Title" },
      { key: "whyus.fast.desc", label: "Fast Processing Description", multiline: true },
      { key: "whyus.expert.title", label: "Expert Guidance Title" },
      { key: "whyus.expert.desc", label: "Expert Guidance Description", multiline: true },
      { key: "whyus.affordable.title", label: "Affordable Cost Title" },
      { key: "whyus.affordable.desc", label: "Affordable Cost Description", multiline: true },
    ],
  },
  {
    label: "Testimonials & Blog",
    keys: [
      { key: "testimonials.title", label: "Testimonials Section Title" },
      { key: "blog.title", label: "Blog Section Title" },
      { key: "blog.readMore", label: "Read More Button" },
    ],
  },
  {
    label: "Contact Section",
    keys: [
      { key: "contact.title", label: "Section Title" },
      { key: "contact.form.name", label: "Name Field Label" },
      { key: "contact.form.email", label: "Email Field Label" },
      { key: "contact.form.phone", label: "Phone Field Label" },
      { key: "contact.form.service", label: "Service Select Label" },
      { key: "contact.form.message", label: "Message Field Label" },
      { key: "contact.form.submit", label: "Submit Button" },
    ],
  },
];

export default function AdminContentPage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { data: apiContent, isLoading } = useGetSiteContent();
  const updateMutation = useUpdateSiteContent();

  const [localContent, setLocalContent] = useState<ContentMap>({});
  const [savedSections, setSavedSections] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (apiContent) {
      const merged: ContentMap = { ...DEFAULT_TRANSLATIONS };
      for (const [key, val] of Object.entries(apiContent)) {
        merged[key] = { en: val.en, bn: val.bn };
      }
      setLocalContent(merged);
    } else {
      setLocalContent({ ...DEFAULT_TRANSLATIONS });
    }
  }, [apiContent]);

  const handleChange = (key: string, lang: "en" | "bn", value: string) => {
    setLocalContent((prev) => ({
      ...prev,
      [key]: { ...prev[key], [lang]: value },
    }));
  };

  const handleSaveSection = (sectionLabel: string, sectionKeys: { key: string }[]) => {
    const updates = sectionKeys.map((item) => ({
      key: item.key,
      valueEn: localContent[item.key]?.en ?? DEFAULT_TRANSLATIONS[item.key]?.en ?? "",
      valueBn: localContent[item.key]?.bn ?? DEFAULT_TRANSLATIONS[item.key]?.bn ?? "",
    }));

    updateMutation.mutate({ data: { updates } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetSiteContentQueryKey() });
        setSavedSections((prev) => new Set([...prev, sectionLabel]));
        setTimeout(() => setSavedSections((prev) => { const s = new Set(prev); s.delete(sectionLabel); return s; }), 2000);
        toast({ title: `${sectionLabel} saved!` });
      },
      onError: () => {
        toast({ title: "Failed to save changes", variant: "destructive" });
      },
    });
  };

  const handleSaveAll = () => {
    const allKeys = SECTIONS.flatMap((s) => s.keys);
    const updates = allKeys.map((item) => ({
      key: item.key,
      valueEn: localContent[item.key]?.en ?? DEFAULT_TRANSLATIONS[item.key]?.en ?? "",
      valueBn: localContent[item.key]?.bn ?? DEFAULT_TRANSLATIONS[item.key]?.bn ?? "",
    }));

    updateMutation.mutate({ data: { updates } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetSiteContentQueryKey() });
        toast({ title: "All content saved successfully!" });
      },
      onError: () => {
        toast({ title: "Failed to save changes", variant: "destructive" });
      },
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading content...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <span className="text-white text-sm font-black">VSB</span>
          </div>
          <div>
            <h1 className="font-bold text-gray-900 text-lg leading-none">Site Content Editor</h1>
            <p className="text-xs text-gray-500">Edit all website text in English & Bangla</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back to Admin
            </Button>
          </Link>
          <Button
            className="bg-primary hover:bg-primary/90"
            size="sm"
            onClick={handleSaveAll}
            disabled={updateMutation.isPending}
            data-testid="button-save-all"
          >
            <Save className="w-4 h-4 mr-2" />
            {updateMutation.isPending ? "Saving..." : "Save All"}
          </Button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
        <div className="bg-blue-50 border border-blue-200 rounded-xl px-5 py-4 text-sm text-blue-800">
          Edit the English and Bangla text for each section below. Changes are saved to the database and take effect immediately on the website.
        </div>

        {SECTIONS.map((section) => (
          <div key={section.label} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
              <h2 className="font-semibold text-gray-900">{section.label}</h2>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleSaveSection(section.label, section.keys)}
                disabled={updateMutation.isPending}
                data-testid={`button-save-section-${section.label.replace(/\s+/g, "-").toLowerCase()}`}
              >
                {savedSections.has(section.label) ? (
                  <>
                    <Check className="w-4 h-4 mr-1 text-green-600" />
                    Saved
                  </>
                ) : (
                  <>
                    <Save className="w-3 h-3 mr-1" />
                    Save Section
                  </>
                )}
              </Button>
            </div>

            <div className="divide-y divide-gray-50">
              {section.keys.map((item) => (
                <div key={item.key} className="px-6 py-5">
                  <p className="text-sm font-medium text-gray-700 mb-3">{item.label}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label className="text-xs text-gray-500 uppercase tracking-wide">English</Label>
                      {item.multiline ? (
                        <Textarea
                          value={localContent[item.key]?.en ?? ""}
                          onChange={(e) => handleChange(item.key, "en", e.target.value)}
                          rows={3}
                          className="text-sm"
                          data-testid={`input-en-${item.key}`}
                        />
                      ) : (
                        <Input
                          value={localContent[item.key]?.en ?? ""}
                          onChange={(e) => handleChange(item.key, "en", e.target.value)}
                          className="text-sm"
                          data-testid={`input-en-${item.key}`}
                        />
                      )}
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs text-gray-500 uppercase tracking-wide">Bangla</Label>
                      {item.multiline ? (
                        <Textarea
                          value={localContent[item.key]?.bn ?? ""}
                          onChange={(e) => handleChange(item.key, "bn", e.target.value)}
                          rows={3}
                          className="text-sm"
                          data-testid={`input-bn-${item.key}`}
                        />
                      ) : (
                        <Input
                          value={localContent[item.key]?.bn ?? ""}
                          onChange={(e) => handleChange(item.key, "bn", e.target.value)}
                          className="text-sm"
                          data-testid={`input-bn-${item.key}`}
                        />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="flex justify-end pb-8">
          <Button
            className="bg-primary hover:bg-primary/90 px-8"
            onClick={handleSaveAll}
            disabled={updateMutation.isPending}
          >
            <Save className="w-4 h-4 mr-2" />
            {updateMutation.isPending ? "Saving..." : "Save All Changes"}
          </Button>
        </div>
      </div>
    </div>
  );
}
