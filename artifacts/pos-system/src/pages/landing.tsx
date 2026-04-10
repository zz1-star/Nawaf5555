import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { LayoutGrid, ShoppingCart, Package, Users } from "lucide-react";

export default function LandingPage() {
  const [, setLocation] = useLocation();

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "hsl(var(--background))",
      padding: 24,
      gap: 40,
    }}>
      {/* Logo & Title */}
      <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        <div style={{
          width: 80,
          height: 80,
          borderRadius: 20,
          background: "hsl(var(--primary))",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 24px hsl(var(--primary) / 0.3)",
        }}>
          <LayoutGrid style={{ width: 40, height: 40, color: "white" }} />
        </div>
        <div>
          <h1 style={{ fontSize: 36, fontWeight: 800, margin: 0, color: "hsl(var(--foreground))" }}>
            نظام المبيعات
          </h1>
          <p style={{ fontSize: 16, color: "hsl(var(--muted-foreground))", margin: "8px 0 0" }}>
            نظام نقطة البيع الاحترافي — منتجاتك، بياناتك الخاصة
          </p>
        </div>
      </div>

      {/* Features */}
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center", maxWidth: 600 }}>
        {[
          { icon: ShoppingCart, title: "واجهة كاشير سريعة", desc: "أضف منتجات للسلة بنقرة واحدة" },
          { icon: Package, title: "إدارة المنتجات", desc: "أضف وعدّل وحذف منتجاتك بسهولة" },
          { icon: Users, title: "حساب خاص لكل مستخدم", desc: "كل مستخدم له منتجاته المستقلة" },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} style={{
            background: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: 14,
            padding: "20px 24px",
            width: 170,
            display: "flex",
            flexDirection: "column",
            gap: 10,
            boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
          }}>
            <div style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "hsl(var(--primary) / 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <Icon style={{ width: 22, height: 22, color: "hsl(var(--primary))" }} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{title}</div>
              <div style={{ fontSize: 12, color: "hsl(var(--muted-foreground))", marginTop: 4, lineHeight: 1.5 }}>{desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Buttons */}
      <div style={{ display: "flex", gap: 12 }}>
        <Button
          onClick={() => setLocation("/sign-in")}
          style={{ fontSize: 16, padding: "12px 32px", fontWeight: 700 }}
        >
          تسجيل الدخول
        </Button>
        <Button
          variant="outline"
          onClick={() => setLocation("/sign-up")}
          style={{ fontSize: 16, padding: "12px 32px" }}
        >
          إنشاء حساب
        </Button>
      </div>
    </div>
  );
}
