import { Link, useLocation } from "wouter";
import { LayoutGrid, PackageSearch } from "lucide-react";
import { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background">
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-card px-6 shadow-sm">
        <div className="flex items-center gap-2 font-bold text-primary text-xl">
          <LayoutGrid className="h-6 w-6" />
          <span>نظام المبيعات</span>
        </div>
        
        <nav className="flex items-center gap-6 mr-8">
          <Link 
            href="/" 
            className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary ${location === "/" ? "text-primary" : "text-muted-foreground"}`}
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
      </header>

      <main className="flex-1 flex overflow-hidden">
        {children}
      </main>
    </div>
  );
}
