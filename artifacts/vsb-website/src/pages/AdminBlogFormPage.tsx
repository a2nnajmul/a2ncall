import { useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  useCreateBlogPost,
  useGetBlogPost,
  useUpdateBlogPost,
  getListBlogPostsQueryKey,
  getGetBlogPostQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Save, Megaphone } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  titleBn: z.string().optional(),
  slug: z.string().min(1, "Slug is required"),
  excerpt: z.string().min(1, "Excerpt is required"),
  excerptBn: z.string().optional(),
  content: z.string().min(1, "Content is required"),
  contentBn: z.string().optional(),
  category: z.string().min(1, "Category is required"),
  imageUrl: z.string().optional(),
  author: z.string().min(1, "Author is required"),
  published: z.boolean(),
  adEnabled: z.boolean(),
  adTitle: z.string().optional(),
  adDescription: z.string().optional(),
  adLink: z.string().optional(),
  adLinkText: z.string().optional(),
  adImageUrl: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export default function AdminBlogFormPage() {
  const { id } = useParams<{ id?: string }>();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const isEdit = !!id;
  const postId = id ? Number(id) : undefined;

  const { data: existing } = useGetBlogPost(postId!, {
    query: { enabled: isEdit && !!postId, queryKey: getGetBlogPostQueryKey(postId!) },
  });

  const createMutation = useCreateBlogPost();
  const updateMutation = useUpdateBlogPost();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      titleBn: "",
      slug: "",
      excerpt: "",
      excerptBn: "",
      content: "",
      contentBn: "",
      category: "general",
      imageUrl: "",
      author: "VSB Team",
      published: false,
      adEnabled: false,
      adTitle: "",
      adDescription: "",
      adLink: "",
      adLinkText: "",
      adImageUrl: "",
    },
  });

  useEffect(() => {
    if (existing) {
      reset({
        title: existing.title,
        titleBn: existing.titleBn ?? "",
        slug: existing.slug,
        excerpt: existing.excerpt,
        excerptBn: existing.excerptBn ?? "",
        content: existing.content,
        contentBn: existing.contentBn ?? "",
        category: existing.category,
        imageUrl: existing.imageUrl ?? "",
        author: existing.author,
        published: existing.published,
        adEnabled: existing.adEnabled ?? false,
        adTitle: existing.adTitle ?? "",
        adDescription: existing.adDescription ?? "",
        adLink: existing.adLink ?? "",
        adLinkText: existing.adLinkText ?? "",
        adImageUrl: existing.adImageUrl ?? "",
      });
    }
  }, [existing, reset]);

  const titleValue = watch("title");
  const adEnabled = watch("adEnabled");

  useEffect(() => {
    if (!isEdit && titleValue) {
      setValue("slug", slugify(titleValue));
    }
  }, [titleValue, isEdit, setValue]);

  const onSubmit = async (values: FormValues) => {
    const data = {
      title: values.title,
      titleBn: values.titleBn || null,
      slug: values.slug,
      excerpt: values.excerpt,
      excerptBn: values.excerptBn || null,
      content: values.content,
      contentBn: values.contentBn || null,
      category: values.category,
      imageUrl: values.imageUrl || null,
      author: values.author,
      published: values.published,
      adEnabled: values.adEnabled,
      adTitle: values.adTitle || null,
      adDescription: values.adDescription || null,
      adLink: values.adLink || null,
      adLinkText: values.adLinkText || null,
      adImageUrl: values.adImageUrl || null,
    };

    if (isEdit && postId) {
      updateMutation.mutate({ id: postId, data }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListBlogPostsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetBlogPostQueryKey(postId) });
          toast({ title: "Post updated successfully!" });
          setLocation("/admin");
        },
        onError: () => {
          toast({ title: "Failed to update post", variant: "destructive" });
        },
      });
    } else {
      createMutation.mutate({ data }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListBlogPostsQueryKey() });
          toast({ title: "Post created successfully!" });
          setLocation("/admin");
        },
        onError: () => {
          toast({ title: "Failed to create post", variant: "destructive" });
        },
      });
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending || isSubmitting;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <span className="text-white text-sm font-black">VSB</span>
          </div>
          <div>
            <h1 className="font-bold text-gray-900 text-lg leading-none">
              {isEdit ? "Edit Post" : "New Post"}
            </h1>
            <p className="text-xs text-gray-500">Blog Management</p>
          </div>
        </div>
        <Link href="/admin">
          <Button variant="outline" size="sm" data-testid="button-back-admin">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Admin
          </Button>
        </Link>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
            <h2 className="font-semibold text-gray-900 text-lg border-b border-gray-100 pb-4">Basic Info</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="title">Title (English) *</Label>
                <Input id="title" {...register("title")} placeholder="Post title in English" data-testid="input-title" />
                {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="titleBn">Title (Bangla)</Label>
                <Input id="titleBn" {...register("titleBn")} placeholder="পোস্টের শিরোনাম বাংলায়" data-testid="input-title-bn" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="slug">Slug *</Label>
                <Input id="slug" {...register("slug")} placeholder="post-url-slug" data-testid="input-slug" />
                {errors.slug && <p className="text-red-500 text-sm">{errors.slug.message}</p>}
              </div>
              <div className="space-y-2">
                <Label>Category *</Label>
                <Select onValueChange={(v) => setValue("category", v)} defaultValue={watch("category")}>
                  <SelectTrigger data-testid="select-category">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student-visa">Student Visa</SelectItem>
                    <SelectItem value="work-visa">Work Visa</SelectItem>
                    <SelectItem value="tips">Tips & Guides</SelectItem>
                    <SelectItem value="general">General</SelectItem>
                  </SelectContent>
                </Select>
                {errors.category && <p className="text-red-500 text-sm">{errors.category.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="author">Author *</Label>
                <Input id="author" {...register("author")} placeholder="Author name" data-testid="input-author" />
                {errors.author && <p className="text-red-500 text-sm">{errors.author.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="imageUrl">Image URL</Label>
                <Input id="imageUrl" {...register("imageUrl")} placeholder="https://..." data-testid="input-image-url" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
            <h2 className="font-semibold text-gray-900 text-lg border-b border-gray-100 pb-4">Excerpt</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="excerpt">Excerpt (English) *</Label>
                <Textarea id="excerpt" {...register("excerpt")} rows={4} placeholder="Short summary in English..." data-testid="textarea-excerpt" />
                {errors.excerpt && <p className="text-red-500 text-sm">{errors.excerpt.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="excerptBn">Excerpt (Bangla)</Label>
                <Textarea id="excerptBn" {...register("excerptBn")} rows={4} placeholder="সংক্ষিপ্ত বিবরণ বাংলায়..." data-testid="textarea-excerpt-bn" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
            <h2 className="font-semibold text-gray-900 text-lg border-b border-gray-100 pb-4">Content (HTML)</h2>
            <div className="space-y-2">
              <Label htmlFor="content">Content (English) *</Label>
              <Textarea id="content" {...register("content")} rows={12} placeholder="<h2>Heading</h2><p>Your post content in HTML...</p>" className="font-mono text-sm" data-testid="textarea-content" />
              {errors.content && <p className="text-red-500 text-sm">{errors.content.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="contentBn">Content (Bangla)</Label>
              <Textarea id="contentBn" {...register("contentBn")} rows={12} placeholder="<h2>শিরোনাম</h2><p>বাংলায় পোস্টের বিষয়বস্তু...</p>" className="font-mono text-sm" data-testid="textarea-content-bn" />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div className="flex items-center gap-3">
                <Megaphone className="w-5 h-5 text-primary" />
                <h2 className="font-semibold text-gray-900 text-lg">Promotional Ad</h2>
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  checked={adEnabled}
                  onCheckedChange={(v) => setValue("adEnabled", v)}
                  data-testid="switch-ad-enabled"
                />
                <span className="text-sm font-medium text-gray-700">
                  {adEnabled ? "Ad Enabled" : "Ad Disabled"}
                </span>
              </div>
            </div>

            {adEnabled && (
              <div className="space-y-5">
                <p className="text-sm text-gray-500">
                  This ad banner will appear inside the blog post after the hero image, visible to all readers.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="adTitle">Ad Title</Label>
                    <Input id="adTitle" {...register("adTitle")} placeholder="e.g. Special Visa Offer" data-testid="input-ad-title" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="adLinkText">Button Text</Label>
                    <Input id="adLinkText" {...register("adLinkText")} placeholder="e.g. Apply Now" data-testid="input-ad-link-text" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="adDescription">Ad Description</Label>
                  <Textarea id="adDescription" {...register("adDescription")} rows={3} placeholder="Short promotional text..." data-testid="textarea-ad-description" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="adLink">Link URL</Label>
                    <Input id="adLink" {...register("adLink")} placeholder="https://..." data-testid="input-ad-link" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="adImageUrl">Ad Image URL</Label>
                    <Input id="adImageUrl" {...register("adImageUrl")} placeholder="https://... (optional)" data-testid="input-ad-image-url" />
                  </div>
                </div>

                {watch("adImageUrl") && (
                  <div className="rounded-lg overflow-hidden border border-gray-200 max-w-sm">
                    <img src={watch("adImageUrl")} alt="Ad preview" className="w-full h-32 object-cover" />
                    <p className="text-xs text-gray-400 px-3 py-2">Ad image preview</p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Switch
                checked={watch("published")}
                onCheckedChange={(v) => setValue("published", v)}
                data-testid="switch-published"
              />
              <div>
                <p className="font-medium text-gray-900">
                  {watch("published") ? "Published" : "Draft"}
                </p>
                <p className="text-sm text-gray-500">
                  {watch("published") ? "Visible on the website" : "Not visible to visitors"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/admin">
                <Button type="button" variant="outline" data-testid="button-cancel">Cancel</Button>
              </Link>
              <Button type="submit" className="bg-primary hover:bg-primary/90" disabled={isPending} data-testid="button-submit">
                <Save className="w-4 h-4 mr-2" />
                {isPending ? "Saving..." : isEdit ? "Update Post" : "Create Post"}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
