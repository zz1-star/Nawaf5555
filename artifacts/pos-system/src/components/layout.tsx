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
  const { signOut, openSignIn } = useClerk();
  const { user, isSignedIn } = useUser();

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background">
      <header style={{
        position: "sticky",
        top: 0,
        zIndex: 30,
        display: "flex",
        height: 56,
        alignItems: "center",
        gap: 16,
        borderBottom: "1px solid hsl(var(--border))",
        background: "hsl(var(--card))",
        padding: "0 20px",
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, color: "hsl(var(--primary))", fontSize: 17, flexShrink: 0 }}>
          <LayoutGrid style={{ width: 20, height: 20 }} />
          نظام المبيعات
        </div>

        {/* Nav */}
        <nav style={{ display: "flex", alignItems: "center", gap: 4, marginRight: 8 }}>
          <Link
            href="/pos"
            style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "5px 14px", borderRadius: 8, fontSize: 13, fontWeight: 600,
              textDecoration: "none", transition: "all 0.15s",
              background: location === "/pos" ? "hsl(var(--primary) / 0.1)" : "transparent",
              color: location === "/pos" ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))",
            }}
          >
            <LayoutGrid style={{ width: 15, height: 15 }} />
            نقاط البيع
          </Link>
          <Link
            href="/products"
            style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "5px 14px", borderRadius: 8, fontSize: 13, fontWeight: 600,
              textDecoration: "none", transition: "all 0.15s",
              background: location === "/products" ? "hsl(var(--primary) / 0.1)" : "transparent",
              color: location === "/products" ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))",
            }}
          >
            <PackageSearch style={{ width: 15, height: 15 }} />
            المنتجات
          </Link>
        </nav>

        {/* Right side: user or sign-in */}
        <div style={{ marginRight: "auto", display: "flex", alignItems: "center", gap: 8 }}>
          {isSignedIn && user ? (
            <>
              <img
                src={user.imageUrl}
                alt={user.fullName ?? ""}
                style={{ width: 30, height: 30, borderRadius: "50%", objectFit: "cover", border: "2px solid hsl(var(--primary) / 0.25)" }}
              />
              <span style={{ fontSize: 13, fontWeight: 600, color: "hsl(var(--foreground))", maxWidth: 140, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {user.fullName || user.emailAddresses[0]?.emailAddress}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => signOut({ redirectUrl: "/pos" })}
                style={{ display: "flex", alignItems: "center", gap: 5, color: "hsl(var(--muted-foreground))", fontSize: 12, padding: "4px 10px", height: 30 }}
              >
                <LogOut style={{ width: 13, height: 13 }} />
                خروج
              </Button>
            </>
          ) : (
            <button
              onClick={() => openSignIn({})}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "5px 14px",
                borderRadius: 8,
                border: "1px solid hsl(var(--border))",
                background: "hsl(var(--background))",
                cursor: "pointer",
                fontSize: 12,
                fontWeight: 600,
                color: "hsl(var(--foreground))",
                fontFamily: "inherit",
                transition: "all 0.15s",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(var(--primary) / 0.5)";
                (e.currentTarget as HTMLButtonElement).style.background = "hsl(var(--primary) / 0.05)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(var(--border))";
                (e.currentTarget as HTMLButtonElement).style.background = "hsl(var(--background))";
              }}
            >
              {/* Google Icon */}
              <svg width="14" height="14" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              تسجيل الدخول
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {children}
      </main>
    </div>
  );
}
