import { useState, useMemo } from "react";
import { Layout } from "@/components/layout";
import { useProducts, Product } from "@/hooks/use-products";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Plus, Minus, Trash2, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { useUser } from "@clerk/react";

export default function POSPage() {
  const { user, isLoaded } = useUser();
  const userId = user?.id ?? "guest";
  const { products } = useProducts(userId);
  const { cart, addToCart, updateQuantity, removeFromCart, clearCart, cartTotal } = useCart(userId);

  const [selectedCategory, setSelectedCategory] = useState<string>("الكل");

  const categories = useMemo(() => {
    const cats = new Set(products.map(p => p.category));
    return ["الكل", ...Array.from(cats)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "الكل") return products;
    return products.filter(p => p.category === selectedCategory);
  }, [products, selectedCategory]);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    clearCart();
    toast.success("تم إتمام الطلب بنجاح");
  };

  if (!isLoaded) {
    return (
      <Layout>
        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center" }}>
          <div style={{ color: "hsl(var(--muted-foreground))", fontSize: 16 }}>جارٍ التحميل...</div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div style={{ display: "flex", width: "100%", height: "calc(100vh - 4rem)", overflow: "hidden" }}>

        {/* Products Area */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, background: "hsl(var(--secondary) / 0.3)" }}>

          {/* Category Filters */}
          <div style={{ padding: "12px 16px", borderBottom: "1px solid hsl(var(--border))", background: "hsl(var(--card))", overflowX: "auto", whiteSpace: "nowrap" }}>
            <div style={{ display: "inline-flex", gap: 8 }}>
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  style={{
                    padding: "6px 20px",
                    borderRadius: 9999,
                    border: selectedCategory === category ? "none" : "1px solid hsl(var(--border))",
                    background: selectedCategory === category ? "hsl(var(--primary))" : "transparent",
                    color: selectedCategory === category ? "hsl(var(--primary-foreground))" : "hsl(var(--foreground))",
                    fontWeight: 500,
                    cursor: "pointer",
                    fontSize: 14,
                    transition: "all 0.15s",
                    whiteSpace: "nowrap",
                    fontFamily: "inherit",
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div style={{ flex: 1, overflowY: "auto", padding: 16 }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
              gap: 16,
              paddingBottom: 32
            }}>
              {filteredProducts.map(product => (
                <div
                  key={product.id}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    textAlign: "right",
                    borderRadius: 14,
                    border: "1px solid hsl(var(--border))",
                    background: "hsl(var(--card))",
                    overflow: "hidden",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                    transition: "box-shadow 0.15s, border-color 0.15s, transform 0.1s",
                    cursor: "pointer",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 16px rgba(0,0,0,0.1)";
                    (e.currentTarget as HTMLDivElement).style.borderColor = "hsl(var(--primary) / 0.4)";
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 1px 3px rgba(0,0,0,0.06)";
                    (e.currentTarget as HTMLDivElement).style.borderColor = "hsl(var(--border))";
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  }}
                  onClick={() => addToCart(product)}
                >
                  {/* Product Image */}
                  <div style={{
                    width: "100%",
                    aspectRatio: "1 / 1",
                    background: "hsl(var(--primary) / 0.06)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "hsl(var(--primary) / 0.3)",
                    fontSize: 13,
                    flexShrink: 0,
                  }}>
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        draggable={false}
                      />
                    ) : (
                      <span>صورة</span>
                    )}
                  </div>

                  {/* Product Info */}
                  <div style={{ padding: "10px 10px 0" }}>
                    <div style={{
                      fontWeight: 600,
                      fontSize: 13,
                      lineHeight: 1.4,
                      color: "hsl(var(--foreground))",
                      overflow: "hidden",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      minHeight: 36,
                    }}>
                      {product.name}
                    </div>
                    <div style={{
                      fontWeight: 700,
                      fontSize: 14,
                      color: "hsl(var(--primary))",
                      marginTop: 4,
                    }}>
                      {formatPrice(product.price)}
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={e => { e.stopPropagation(); addToCart(product); toast.success(`تم إضافة ${product.name}`); }}
                    style={{
                      margin: "8px 10px 10px",
                      padding: "7px 0",
                      borderRadius: 9,
                      border: "none",
                      background: "hsl(var(--primary))",
                      color: "white",
                      fontWeight: 700,
                      fontSize: 13,
                      cursor: "pointer",
                      fontFamily: "inherit",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 5,
                      transition: "opacity 0.15s",
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.opacity = "0.88"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.opacity = "1"; }}
                  >
                    <Plus style={{ width: 15, height: 15 }} />
                    إضافة للسلة
                  </button>
                </div>
              ))}

              {filteredProducts.length === 0 && (
                <div style={{
                  gridColumn: "1 / -1",
                  padding: "48px 0",
                  textAlign: "center",
                  color: "hsl(var(--muted-foreground))",
                }}>
                  لا توجد منتجات في هذا القسم
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Cart Sidebar */}
        <div style={{
          width: 360,
          flexShrink: 0,
          borderRight: "1px solid hsl(var(--border))",
          background: "hsl(var(--card))",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          boxShadow: "-4px 0 24px -12px rgba(0,0,0,0.1)",
          zIndex: 10,
        }}>
          {/* Cart Header */}
          <div style={{
            padding: "14px 16px",
            borderBottom: "1px solid hsl(var(--border))",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "hsl(var(--muted) / 0.3)",
          }}>
            <h2 style={{ fontWeight: 700, fontSize: 18, margin: 0 }}>الطلب الحالي</h2>
            <Badge variant="secondary" style={{ fontFamily: "monospace", fontSize: 13 }}>
              {cart.reduce((sum, item) => sum + item.quantity, 0)} صنف
            </Badge>
          </div>

          {/* Cart Items */}
          <div style={{ flex: 1, overflowY: "auto", padding: 12 }}>
            {cart.length === 0 ? (
              <div style={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                color: "hsl(var(--muted-foreground))",
                gap: 12,
                padding: "48px 0",
              }}>
                <div style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  border: "2px dashed hsl(var(--border))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <ShoppingCart style={{ width: 28, height: 28, opacity: 0.4 }} />
                </div>
                <p style={{ margin: 0, fontSize: 14 }}>الطلب فارغ حالياً</p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {cart.map(item => (
                  <div
                    key={item.product.id}
                    style={{
                      display: "flex",
                      gap: 12,
                      background: "hsl(var(--background))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: 10,
                      padding: 10,
                    }}
                  >
                    {/* Item Image */}
                    <div style={{
                      width: 56,
                      height: 56,
                      borderRadius: 8,
                      overflow: "hidden",
                      background: "hsl(var(--primary) / 0.08)",
                      flexShrink: 0,
                    }}>
                      {item.product.image ? (
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      ) : (
                        <div style={{ width: "100%", height: "100%", background: "hsl(var(--primary) / 0.1)" }} />
                      )}
                    </div>

                    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", minWidth: 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                        <h4 style={{ fontWeight: 600, fontSize: 13, margin: 0, lineHeight: 1.4 }}>{item.product.name}</h4>
                        <span style={{ fontWeight: 700, fontSize: 13, flexShrink: 0, color: "hsl(var(--foreground))" }}>
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 8 }}>
                        {/* Quantity Controls */}
                        <div style={{
                          display: "flex",
                          alignItems: "center",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: 8,
                          overflow: "hidden",
                        }}>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            style={{
                              width: 30,
                              height: 30,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              background: "hsl(var(--muted) / 0.5)",
                              border: "none",
                              cursor: "pointer",
                              fontFamily: "inherit",
                            }}
                          >
                            <Minus style={{ width: 12, height: 12 }} />
                          </button>
                          <span style={{
                            width: 32,
                            height: 30,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: "monospace",
                            fontSize: 14,
                            fontWeight: 600,
                          }}>
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            style={{
                              width: 30,
                              height: 30,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              background: "hsl(var(--muted) / 0.5)",
                              border: "none",
                              cursor: "pointer",
                              color: "hsl(var(--primary))",
                              fontFamily: "inherit",
                            }}
                          >
                            <Plus style={{ width: 12, height: 12 }} />
                          </button>
                        </div>

                        {/* Delete Button */}
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          style={{
                            width: 30,
                            height: 30,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            border: "none",
                            background: "transparent",
                            cursor: "pointer",
                            color: "hsl(var(--destructive))",
                            borderRadius: 6,
                            fontFamily: "inherit",
                          }}
                        >
                          <Trash2 style={{ width: 14, height: 14 }} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart Footer */}
          <div style={{
            padding: 16,
            borderTop: "1px solid hsl(var(--border))",
            background: "hsl(var(--card))",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontWeight: 700, fontSize: 16 }}>الإجمالي</span>
              <span style={{ fontWeight: 800, fontSize: 24, color: "hsl(var(--primary))" }}>
                {formatPrice(cartTotal)}
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <Button
                variant="outline"
                onClick={clearCart}
                disabled={cart.length === 0}
                style={{ color: "hsl(var(--destructive))", borderColor: "hsl(var(--destructive) / 0.3)" }}
              >
                مسح الكل
              </Button>
              <Button
                onClick={handleCheckout}
                disabled={cart.length === 0}
                style={{ fontWeight: 700, fontSize: 15 }}
              >
                إتمام الطلب
              </Button>
            </div>
          </div>
        </div>

      </div>
    </Layout>
  );
}
