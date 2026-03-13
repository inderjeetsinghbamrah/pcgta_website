import { useState, useEffect } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { useNavigate } from "react-router-dom";
import {
  LogOut, FileText, Image as ImageIcon, Newspaper, Settings,
  Menu, X, Home, Plus, Trash2, Moon, Sun, Upload
} from "lucide-react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const sidebarItems = [
  { icon: Newspaper, label: "Posts & News", id: "posts" },
  { icon: ImageIcon, label: "Gallery", id: "gallery" },
  { icon: FileText, label: "Documents", id: "documents" },
  { icon: Settings, label: "Settings", id: "settings" },
];

const AdminDashboard = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("posts");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSignOut = () => {
    logout();
    toast.success("Signed out successfully");
    navigate("/");
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-card border-r border-border transform transition-transform lg:translate-x-0 lg:static ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-5 border-b border-border flex items-center justify-between">
          <div>
            <h2 className="font-heading font-bold text-foreground text-lg">GPTGA Admin</h2>
            <p className="text-xs text-muted-foreground mt-1 truncate max-w-[120px]">{user?.email}</p>
          </div>
          {mounted && (
            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </Button>
          )}
        </div>
        <nav className="p-3 space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                activeTab === item.id
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-border space-y-1">
          <Link
            to="/"
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            <Home size={18} />
            View Site
          </Link>
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-foreground/20 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="bg-card border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-20">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-foreground">
            <Menu size={20} />
          </button>
          <h1 className="font-heading font-semibold text-foreground capitalize">{activeTab.replace("-", " ")}</h1>
        </header>

        <main className="p-4 md:p-6 lg:p-8 flex-1 overflow-auto">
          {activeTab === "posts" && <PostsPanel />}
          {activeTab === "gallery" && <GalleryPanel />}
          {activeTab === "documents" && <DocumentsPanel />}
          {activeTab === "settings" && <SettingsPanel />}
        </main>
      </div>
    </div>
  );
};

const PostsPanel = () => {
  const [posts, setPosts] = useState([
    { id: 1, title: "Annual General Meeting 2026", category: "Meeting", date: "2026-03-05" },
    { id: 2, title: "Pay Revision Committee Recommendations", category: "Advocacy", date: "2026-02-20" },
  ]);

  const handleDelete = (id: number) => {
    setPosts(posts.filter(p => p.id !== id));
    toast.success("Post deleted");
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-heading font-bold text-foreground">Manage Posts & News</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus size={16} /> New Post
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Post</DialogTitle>
              <DialogDescription>Add a new announcement or news item to the website.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" placeholder="Enter post title" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="category">Category</Label>
                <Input id="category" placeholder="e.g. Meeting, Advocacy, Event" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="excerpt">Excerpt</Label>
                <Textarea id="excerpt" placeholder="Short description for the preview" />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={() => toast.success("Post created (simulated)")}>Create Post</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {posts.map((post) => (
          <Card key={post.id}>
            <CardHeader className="p-4 flex-row items-center justify-between space-y-0">
              <div>
                <CardTitle className="text-lg">{post.title}</CardTitle>
                <CardDescription>{post.category} • {post.date}</CardDescription>
              </div>
              <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(post.id)}>
                <Trash2 size={18} />
              </Button>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
};

const GalleryPanel = () => {
  const [images, setImages] = useState([
    { id: 1, label: "Annual Conference 2025", url: "" },
    { id: 2, label: "Workshop Session", url: "" },
  ]);

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-heading font-bold text-foreground">Manage Gallery</h2>
        <Button className="gap-2">
          <Upload size={16} /> Upload Photos
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((img) => (
          <Card key={img.id} className="overflow-hidden">
            <div className="aspect-video bg-muted flex items-center justify-center border-b">
              <ImageIcon className="text-muted-foreground/40" size={32} />
            </div>
            <CardContent className="p-3 flex items-center justify-between">
              <span className="text-sm font-medium truncate">{img.label}</span>
              <Button variant="ghost" size="icon" className="text-destructive h-8 w-8">
                <Trash2 size={16} />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

const DocumentsPanel = () => {
  const [docs, setDocs] = useState([
    { id: 1, title: "Association Constitution", type: "PDF" },
    { id: 2, title: "Annual Report 2025-26", type: "PDF" },
  ]);

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-heading font-bold text-foreground">Manage Documents</h2>
        <Button className="gap-2">
          <Plus size={16} /> Upload Document
        </Button>
      </div>

      <div className="grid gap-4">
        {docs.map((doc) => (
          <Card key={doc.id}>
            <CardHeader className="p-4 flex-row items-center justify-between space-y-0">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/5 rounded">
                  <FileText className="text-primary" size={20} />
                </div>
                <div>
                  <CardTitle className="text-base">{doc.title}</CardTitle>
                  <CardDescription>{doc.type}</CardDescription>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="text-destructive">
                <Trash2 size={18} />
              </Button>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
};

const SettingsPanel = () => (
  <div className="max-w-2xl space-y-6">
    <h2 className="text-2xl font-heading font-bold text-foreground">Settings</h2>
    <Card>
      <CardHeader>
        <CardTitle>Association Information</CardTitle>
        <CardDescription>Update the association details shown on the website.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-2">
          <Label htmlFor="assoc-name">Association Name</Label>
          <Input id="assoc-name" defaultValue="Government Polytechnic Teachers Gazetted Association, Punjab" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="contact-email">Contact Email</Label>
          <Input id="contact-email" type="email" defaultValue="info@gptga-punjab.org" />
        </div>
        <Button onClick={() => toast.success("Settings saved")}>Save Changes</Button>
      </CardContent>
    </Card>
  </div>
);

export default AdminDashboard;
