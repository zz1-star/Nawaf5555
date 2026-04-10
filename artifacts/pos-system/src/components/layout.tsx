import { Link, useLocation } from "wouter";
import { LayoutGrid, PackageSearch, LogOut } from "lucide-react";
import { ReactNode } from "react";
import { useClerk, useUser } from "@clerk/react";
import { Button } from "@/components/ui/button";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const { signOut } = useClerk();
  const { user } = useUser();

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background">
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-card px-6 shadow-sm">
        <div className="flex items-center gap-2 font-bold text-primary text-xl">
          <LayoutGrid className="h-6 w-6" />
          <span>نظام المبيعات</span>
        </div>

        <nav className="flex items-center gap-6 mr-8">
          <Link
            href="/pos"
            className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary ${location === "/pos" ? "text-primary" : "text-muted-foreground"}`}
          >
            <LayoutGrid className="h-4 w-4" />
            نقاط البيع
          </Link>
          <Link
            href="/products"
            className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary ${location === "/products" ? "text-primary" : "text-muted-foreground"}`}
          >
            <PackageSearch className="h-4 w-4" />
            المنتجات
          </Link>
        </nav>

        {/* User Info & Sign Out */}
        <div style={{ marginRight: "auto", display: "flex", alignItems: "center", gap: 12 }}>
          {user && (
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {user.imageUrl && (
                <img
                  src={user.imageUrl}
                  alt={user.fullName ?? ""}
                  style={{ width: 34, height: 34, borderRadius: "50%", objectFit: "cover", border: "2px solid hsl(var(--primary) / 0.3)" }}
                />
              )}
              <span style={{ fontSize: 13, fontWeight: 600, color: "hsl(var(--foreground))" }}>
                {user.fullName || user.emailAddresses[0]?.emailAddress}
              </span>
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => signOut({ redirectUrl: "/" })}
            style={{ display: "flex", alignItems: "center", gap: 6, color: "hsl(var(--muted-foreground))", fontSize: 13 }}
          >
            <LogOut style={{ width: 15, height: 15 }} />
            خروج
          </Button>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {children}
      </main>
    </div>
  );
}
