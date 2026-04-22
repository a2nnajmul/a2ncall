import { useState } from "react";
import { Link } from "wouter";
import { useListBlogPosts, useDeleteBlogPost, useUpdateBlogPost, getListBlogPostsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Pencil, Trash2, Plus, Eye, EyeOff, LogOut, FileText, CheckCircle, Clock, LayoutPanelLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";

const ADMIN_PASSWORD = "vsb2025admin";

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [pwError, setPwError] = useState(false);

  const queryClient = useQueryClient();
  const { data: posts, isLoading } = useListBlogPosts({}, { query: { enabled: authed } });
  const deleteMutation = useDeleteBlogPost();
  const updateMutation = useUpdateBlogPost();

  const handleLogin = () => {
    if (pw === ADMIN_PASSWORD) {
      setAuthed(true);
      setPwError(false);
    } else {
      setPwError(true);
    }
  };

  const handleDelete = (id: number) => {
    deleteMutation.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListBlogPostsQueryKey() });
      }
    });
  };

  const handleTogglePublish = (id: number, currentPublished: boolean) => {
    updateMutation.mutate({ id, data: { published: !currentPublished } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListBlogPostsQueryKey() });
      }
    });
  };

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-white">
        <div className="bg-white rounded-2xl shadow-xl p-10 w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl font-black">VSB</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
            <p className="text-gray-500 text-sm mt-1">Enter password to continue</p>
          </div>
          <div className="space-y-4">
            <Input
              type="password"
              placeholder="Admin Password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              className={pwError ? "border-red-500" : ""}
              data-testid="input-admin-password"
            />
            {pwError && (
              <p className="text-red-500 text-sm" data-testid="text-password-error">Incorrect password. Please try again.</p>
            )}
            <Button className="w-full bg-primary hover:bg-primary/90" onClick={handleLogin} data-testid="button-admin-login">
              Login
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const published = posts?.filter(p => p.published) ?? [];
  const drafts = posts?.filter(p => !p.published) ?? [];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <span className="text-white text-sm font-black">VSB</span>
          </div>
          <div>
            <h1 className="font-bold text-gray-900 text-lg leading-none">Admin Panel</h1>
            <p className="text-xs text-gray-500">Blog Management</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/content">
            <Button variant="outline" size="sm" data-testid="button-manage-content">
              <LayoutPanelLeft className="w-4 h-4 mr-1" />
              Edit Content
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" size="sm" data-testid="button-view-site">View Site</Button>
          </Link>
          <Button variant="ghost" size="sm" onClick={() => setAuthed(false)} data-testid="button-logout">
            <LogOut className="w-4 h-4 mr-1" />
            Logout
          </Button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{posts?.length ?? 0}</p>
              <p className="text-sm text-gray-500">Total Posts</p>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{published.length}</p>
              <p className="text-sm text-gray-500">Published</p>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{drafts.length}</p>
              <p className="text-sm text-gray-500">Drafts</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900 text-lg">Blog Posts</h2>
            <Link href="/admin/blog/new">
              <Button className="bg-primary hover:bg-primary/90" size="sm" data-testid="button-new-post">
                <Plus className="w-4 h-4 mr-2" />
                New Post
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="p-8 text-center text-gray-500">Loading posts...</div>
          ) : posts?.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-gray-500 mb-4">No blog posts yet.</p>
              <Link href="/admin/blog/new">
                <Button className="bg-primary hover:bg-primary/90" data-testid="button-create-first">Create First Post</Button>
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {posts?.map((post) => (
                <div key={post.id} className="px-6 py-4 flex items-center gap-4 hover:bg-gray-50 transition-colors" data-testid={`row-post-${post.id}`}>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">{post.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-400">
                        {new Date(post.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                      </span>
                      <span className="text-gray-300">·</span>
                      <span className="text-xs text-gray-400 capitalize">{post.category.replace("-", " ")}</span>
                    </div>
                  </div>
                  <Badge
                    className={post.published
                      ? "bg-green-100 text-green-700 hover:bg-green-100"
                      : "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
                    }
                    data-testid={`badge-status-${post.id}`}
                  >
                    {post.published ? "Published" : "Draft"}
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleTogglePublish(post.id, post.published)}
                      title={post.published ? "Unpublish" : "Publish"}
                      disabled={updateMutation.isPending}
                      data-testid={`button-toggle-publish-${post.id}`}
                    >
                      {post.published ? <EyeOff className="w-4 h-4 text-gray-500" /> : <Eye className="w-4 h-4 text-gray-500" />}
                    </Button>
                    <Link href={`/admin/blog/${post.id}/edit`}>
                      <Button variant="ghost" size="icon" title="Edit" data-testid={`button-edit-${post.id}`}>
                        <Pencil className="w-4 h-4 text-gray-500" />
                      </Button>
                    </Link>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon" title="Delete" data-testid={`button-delete-${post.id}`}>
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Post?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will permanently delete "{post.title}". This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            className="bg-red-600 hover:bg-red-700"
                            onClick={() => handleDelete(post.id)}
                            data-testid={`button-confirm-delete-${post.id}`}
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
