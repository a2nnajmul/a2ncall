import { useState, useEffect } from "react";
import { Link } from "wouter";
import {
  useGetSiteContent,
  useUpdateSiteContent,
  getGetSiteContentQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Save, Check, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { DEFAULT_TRANSLATIONS } from "@/context/LanguageContext";

type ContentMap = Record<string, { en: string; bn: string }>;

const SINGLE_VALUE_SECTIONS = [
  {
    label: "Logo & Branding",
    description: "Upload a logo image URL, or leave blank to use the default text logo.",
    keys: [
      { key: "site.logo.url", label: "Logo Image URL", placeholder: "https://example.com/logo.png", hint: "Paste a direct image URL. Leave blank to use text logo." },
      { key: "site.logo.name", label: "Company Short Name", placeholder: "VSB" },
      { key: "site.logo.tagline", label: "Company Tagline", placeholder: "Visa Support Bangladesh" },
    ],
  },
  {
    label: "Hero Banner Image",
    description: "Change the background image shown in the hero section.",
    keys: [
      { key: "site.hero.bgImage", label: "Banner Image URL", placeholder: "https://images.unsplash.com/...", hint: "Paste a direct image URL. Leave blank to use the default." },
    ],
  },
  {
    label: "Contact Information",
    description: "These details appear in the Contact section of the website.",
    keys: [
      { key: "contact.info.whatsapp", label: "WhatsApp Display Number", placeholder: "+880 1700-000000" },
      { key: "contact.info.whatsapp.link", label: "WhatsApp Link Number (digits only)", placeholder: "8801700000000", hint: "Used for wa.me/... link. Digits only, no + or spaces." },
      { key: "contact.info.phone", label: "Phone Number", placeholder: "+880 2-0000000" },
      { key: "contact.info.email", label: "Email Address", placeholder: "info@visasupportbd.com" },
      { key: "contact.info.address", label: "Office Address", placeholder: "Gulshan-1, Dhaka, Bangladesh" },
      { key: "contact.info.facebook", label: "Facebook Page URL", placeholder: "https://facebook.com/vsb.bangladesh" },
      { key: "contact.info.facebook.label", label: "Facebook Display Label", placeholder: "facebook.com/vsb.bangladesh" },
    ],
  },
];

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

  const handleChangeSingle = (key: string, value: string) => {
    setLocalContent((prev) => ({
      ...prev,
      [key]: { en: value, bn: value },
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

  const AUTO_ADS_KEYS = [
    "autoads.enabled",
    "autoads.title",
    "autoads.description",
    "autoads.link",
    "autoads.linkText",
    "autoads.imageUrl",
  ];

  const autoAdsEnabled = localContent["autoads.enabled"]?.en === "true";

  const handleAutoAdsToggle = (val: boolean) => {
    setLocalContent((prev) => ({
      ...prev,
      "autoads.enabled": { en: val ? "true" : "false", bn: val ? "true" : "false" },
    }));
  };

  const handleSaveAutoAds = () => {
    const updates = AUTO_ADS_KEYS.map((key) => ({
      key,
      valueEn: localContent[key]?.en ?? "",
      valueBn: localContent[key]?.bn ?? "",
    }));
    updateMutation.mutate({ data: { updates } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetSiteContentQueryKey() });
        setSavedSections((prev) => new Set([...prev, "Auto Ads"]));
        setTimeout(() => setSavedSections((prev) => { const s = new Set(prev); s.delete("Auto Ads"); return s; }), 2000);
        toast({ title: "Auto Ads settings saved!" });
      },
      onError: () => {
        toast({ title: "Failed to save Auto Ads", variant: "destructive" });
      },
    });
  };

  const handleSaveAll = () => {
    const allKeys = [
      ...SINGLE_VALUE_SECTIONS.flatMap((s) => s.keys),
      ...AUTO_ADS_KEYS.map((k) => ({ key: k })),
      ...SECTIONS.flatMap((s) => s.keys),
    ];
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
            <p className="text-xs text-gray-500">Logo, banner, contact info & all text</p>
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
          Changes are saved to the database and take effect immediately on the website.
        </div>

        {SINGLE_VALUE_SECTIONS.map((section) => (
          <div key={section.label} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
              <div>
                <h2 className="font-semibold text-gray-900">{section.label}</h2>
                {section.description && (
                  <p className="text-xs text-gray-500 mt-0.5">{section.description}</p>
                )}
              </div>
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
                  <div className="space-y-1 max-w-xl">
                    <Label className="text-sm font-medium text-gray-700">{item.label}</Label>
                    {"hint" in item && item.hint && (
                      <p className="text-xs text-gray-400 mb-1">{item.hint}</p>
                    )}
                    <Input
                      value={localContent[item.key]?.en ?? ""}
                      onChange={(e) => handleChangeSingle(item.key, e.target.value)}
                      placeholder={"placeholder" in item ? item.placeholder : ""}
                      className="text-sm"
                      data-testid={`input-single-${item.key}`}
                    />
                    {"key" in item && item.key === "site.logo.url" && localContent[item.key]?.en && (
                      <div className="mt-2 p-3 bg-gray-50 rounded-lg border border-gray-200 inline-block">
                        <p className="text-xs text-gray-500 mb-1">Preview:</p>
                        <img
                          src={localContent[item.key].en}
                          alt="Logo preview"
                          className="h-10 w-auto object-contain"
                          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                        />
                      </div>
                    )}
                    {"key" in item && item.key === "site.hero.bgImage" && localContent[item.key]?.en && (
                      <div className="mt-2 rounded-lg overflow-hidden border border-gray-200 max-w-xs">
                        <img
                          src={localContent[item.key].en}
                          alt="Banner preview"
                          className="w-full h-24 object-cover"
                          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
            <div className="flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-primary" />
              <div>
                <h2 className="font-semibold text-gray-900">Auto Ads (Global)</h2>
                <p className="text-xs text-gray-500 mt-0.5">When enabled, this ad automatically appears on every blog post.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                size="sm"
                variant="outline"
                onClick={handleSaveAutoAds}
                disabled={updateMutation.isPending}
                data-testid="button-save-section-auto-ads"
              >
                {savedSections.has("Auto Ads") ? (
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
          </div>

          <div className="px-6 py-5 space-y-6">
            <div className="flex items-center gap-4 p-4 rounded-lg border border-gray-100 bg-gray-50">
              <Switch
                checked={autoAdsEnabled}
                onCheckedChange={handleAutoAdsToggle}
                data-testid="switch-autoads-enabled"
              />
              <div>
                <p className="font-medium text-gray-900 text-sm">
                  {autoAdsEnabled ? "Auto Ads Enabled" : "Auto Ads Disabled"}
                </p>
                <p className="text-xs text-gray-500">
                  {autoAdsEnabled
                    ? "A promotional ad banner is showing on all blog posts."
                    : "No global ad is shown. You can still set ads per blog post."}
                </p>
              </div>
            </div>

            {autoAdsEnabled && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-700 mb-2">Ad Title</p>
                    <div className="space-y-1">
                      <Label className="text-xs text-gray-500 uppercase tracking-wide">English</Label>
                      <Input
                        value={localContent["autoads.title"]?.en ?? ""}
                        onChange={(e) => handleChange("autoads.title", "en", e.target.value)}
                        placeholder="e.g. Special Visa Offer"
                        className="text-sm"
                        data-testid="input-en-autoads.title"
                      />
                    </div>
                    <div className="space-y-1 mt-2">
                      <Label className="text-xs text-gray-500 uppercase tracking-wide">Bangla</Label>
                      <Input
                        value={localContent["autoads.title"]?.bn ?? ""}
                        onChange={(e) => handleChange("autoads.title", "bn", e.target.value)}
                        placeholder="যেমন: বিশেষ ভিসা অফার"
                        className="text-sm"
                        data-testid="input-bn-autoads.title"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-700 mb-2">Button Text</p>
                    <div className="space-y-1">
                      <Label className="text-xs text-gray-500 uppercase tracking-wide">English</Label>
                      <Input
                        value={localContent["autoads.linkText"]?.en ?? ""}
                        onChange={(e) => handleChange("autoads.linkText", "en", e.target.value)}
                        placeholder="e.g. Apply Now"
                        className="text-sm"
                        data-testid="input-en-autoads.linkText"
                      />
                    </div>
                    <div className="space-y-1 mt-2">
                      <Label className="text-xs text-gray-500 uppercase tracking-wide">Bangla</Label>
                      <Input
                        value={localContent["autoads.linkText"]?.bn ?? ""}
                        onChange={(e) => handleChange("autoads.linkText", "bn", e.target.value)}
                        placeholder="যেমন: এখনই আবেদন করুন"
                        className="text-sm"
                        data-testid="input-bn-autoads.linkText"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-700 mb-2">Ad Description</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label className="text-xs text-gray-500 uppercase tracking-wide">English</Label>
                      <Textarea
                        value={localContent["autoads.description"]?.en ?? ""}
                        onChange={(e) => handleChange("autoads.description", "en", e.target.value)}
                        placeholder="Short promotional message in English..."
                        rows={3}
                        className="text-sm"
                        data-testid="input-en-autoads.description"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs text-gray-500 uppercase tracking-wide">Bangla</Label>
                      <Textarea
                        value={localContent["autoads.description"]?.bn ?? ""}
                        onChange={(e) => handleChange("autoads.description", "bn", e.target.value)}
                        placeholder="বাংলায় প্রচারমূলক বার্তা..."
                        rows={3}
                        className="text-sm"
                        data-testid="input-bn-autoads.description"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <Label className="text-sm font-medium text-gray-700">Link URL</Label>
                    <Input
                      value={localContent["autoads.link"]?.en ?? ""}
                      onChange={(e) => handleChangeSingle("autoads.link", e.target.value)}
                      placeholder="https://..."
                      className="text-sm"
                      data-testid="input-single-autoads.link"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-sm font-medium text-gray-700">Ad Image URL (optional)</Label>
                    <Input
                      value={localContent["autoads.imageUrl"]?.en ?? ""}
                      onChange={(e) => handleChangeSingle("autoads.imageUrl", e.target.value)}
                      placeholder="https://..."
                      className="text-sm"
                      data-testid="input-single-autoads.imageUrl"
                    />
                  </div>
                </div>

                {localContent["autoads.imageUrl"]?.en && (
                  <div className="rounded-lg overflow-hidden border border-gray-200 max-w-sm">
                    <img
                      src={localContent["autoads.imageUrl"].en}
                      alt="Ad image preview"
                      className="w-full h-32 object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                    />
                    <p className="text-xs text-gray-400 px-3 py-2">Ad image preview</p>
                  </div>
                )}
              </div>
            )}
          </div>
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
