import { useState, useMemo } from "react";
import { Layout } from "@/components/layout";
import { useProducts, Product } from "@/hooks/use-products";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Plus, Minus, Trash2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

export default function POSPage() {
  const { products } = useProducts();
  const { cart, addToCart, updateQuantity, removeFromCart, clearCart, cartTotal } = useCart();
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
    toast.success("تم إتمام الطلب بنجاح", {
      icon: <CheckCircle2 className="h-5 w-5 text-green-500" />
    });
  };

  return (
    <Layout>
      <div className="flex w-full h-[calc(100vh-4rem)]">
        {/* Products Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-secondary/30">
          <div className="p-4 border-b bg-card">
            <ScrollArea className="w-full whitespace-nowrap" type="scroll">
              <div className="flex w-max space-x-2 space-x-reverse p-1">
                {categories.map(category => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    className="rounded-full px-6"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </ScrollArea>
          </div>

          <ScrollArea className="flex-1 p-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 pb-8">
              {filteredProducts.map(product => (
                <button
                  key={product.id}
                  onClick={() => addToCart(product)}
                  className="flex flex-col text-right group relative overflow-hidden rounded-xl border bg-card p-3 shadow-sm transition-all hover:shadow-md hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <div className="aspect-square w-full rounded-lg overflow-hidden mb-3 bg-muted">
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                    ) : (
                      <div className="w-full h-full bg-primary/10 flex items-center justify-center text-primary/40">
                        صورة
                      </div>
                    )}
                  </div>
                  <div className="font-semibold text-sm line-clamp-2 leading-tight mb-1">
                    {product.name}
                  </div>
                  <div className="mt-auto flex items-center justify-between w-full">
                    <span className="font-bold text-primary">{formatPrice(product.price)}</span>
                  </div>
                </button>
              ))}
              {filteredProducts.length === 0 && (
                <div className="col-span-full py-12 text-center text-muted-foreground flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                    <span className="text-2xl">🍽️</span>
                  </div>
                  <p>لا توجد منتجات في هذا القسم</p>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>

        {/* Cart Sidebar */}
        <div className="w-[380px] shrink-0 border-r bg-card flex flex-col h-full shadow-[-4px_0_24px_-12px_rgba(0,0,0,0.1)] z-10">
          <div className="p-4 border-b flex items-center justify-between bg-muted/30">
            <h2 className="font-bold text-lg">الطلب الحالي</h2>
            <Badge variant="secondary" className="font-mono text-sm px-2">
              {cart.length} أصناف
            </Badge>
          </div>

          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-muted-foreground py-12 space-y-4">
                  <div className="w-20 h-20 rounded-full border-2 border-dashed flex items-center justify-center text-muted/50">
                    <Trash2 className="w-8 h-8" />
                  </div>
                  <p>الطلب فارغ حالياً</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.product.id} className="flex gap-3 bg-background border rounded-lg p-3 shadow-sm relative group">
                    <div className="w-16 h-16 rounded-md overflow-hidden bg-muted shrink-0">
                      {item.product.image ? (
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-primary/10" />
                      )}
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="font-semibold text-sm line-clamp-2">{item.product.name}</h4>
                        <span className="font-bold text-sm shrink-0">{formatPrice(item.product.price * item.quantity)}</span>
                      </div>
                      
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border rounded-md overflow-hidden shadow-sm">
                          <button 
                            className="w-8 h-8 flex items-center justify-center bg-muted/50 hover:bg-muted transition-colors"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 h-8 flex items-center justify-center font-mono text-sm font-medium bg-background">
                            {item.quantity}
                          </span>
                          <button 
                            className="w-8 h-8 flex items-center justify-center bg-muted/50 hover:bg-muted transition-colors text-primary"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        
                        <button 
                          className="w-8 h-8 flex items-center justify-center text-destructive hover:bg-destructive/10 rounded-md transition-colors opacity-0 group-hover:opacity-100"
                          onClick={() => removeFromCart(item.product.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>

          <div className="p-4 border-t bg-card mt-auto space-y-4">
            <div className="flex justify-between items-center text-lg font-bold">
              <span>الإجمالي</span>
              <span className="text-2xl text-primary">{formatPrice(cartTotal)}</span>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <Button 
                variant="outline" 
                className="w-full text-destructive border-destructive/20 hover:bg-destructive/10 hover:text-destructive"
                onClick={clearCart}
                disabled={cart.length === 0}
              >
                مسح الكل
              </Button>
              <Button 
                className="w-full text-base font-bold h-auto py-3 shadow-md hover:shadow-lg"
                onClick={handleCheckout}
                disabled={cart.length === 0}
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
