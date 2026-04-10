import { useState, useMemo } from "react";
import { Layout } from "@/components/layout";
import { useProducts, Product } from "@/hooks/use-products";
import { formatPrice } from "@/lib/format";
import { useUser } from "@clerk/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Search, ImagePlus } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";

const productSchema = z.object({
  name: z.string().min(2, "الاسم مطلوب (على الأقل حرفين)"),
  price: z.coerce.number().min(0.1, "السعر يجب أن يكون أكبر من 0"),
  category: z.string().min(2, "القسم مطلوب"),
  image: z.string().optional(),
});

type ProductFormValues = z.infer<typeof productSchema>;

export default function ProductsPage() {
  const { user } = useUser();
  const userId = user?.id ?? "guest";
  const { products, addProduct, updateProduct, deleteProduct } = useProducts(userId);
  const [search, setSearch] = useState("");
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<string | null>(null);

  const { register, handleSubmit, reset, control, setValue, watch, formState: { errors } } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: { name: "", price: 0, category: "", image: "" }
  });

  const imageValue = watch("image");

  const filteredProducts = useMemo(() => {
    if (!search) return products;
    return products.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase()) || 
      p.category.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const openAddForm = () => {
    setEditingProduct(null);
    reset({ name: "", price: 0, category: "", image: "" });
    setIsFormOpen(true);
  };

  const openEditForm = (product: Product) => {
    setEditingProduct(product);
    reset({ 
      name: product.name, 
      price: product.price, 
      category: product.category, 
      image: product.image 
    });
    setIsFormOpen(true);
  };

  const confirmDelete = (id: string) => {
    setProductToDelete(id);
    setIsDeleteAlertOpen(true);
  };

  const handleDelete = () => {
    if (productToDelete) {
      deleteProduct(productToDelete);
      toast.success("تم حذف المنتج بنجاح");
      setIsDeleteAlertOpen(false);
      setProductToDelete(null);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setValue("image", reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const onSubmit = (data: ProductFormValues) => {
    const productData = { ...data, image: data.image ?? "" };
    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
      toast.success("تم تحديث المنتج بنجاح");
    } else {
      addProduct(productData);
      toast.success("تم إضافة المنتج بنجاح");
    }
    setIsFormOpen(false);
  };

  return (
    <Layout>
      <div className="flex-1 p-8 overflow-y-auto w-full max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">المنتجات</h1>
            <p className="text-muted-foreground mt-1">إدارة قائمة المنتجات والأقسام</p>
          </div>
          
          <Button onClick={openAddForm} className="gap-2 shadow-sm">
            <Plus className="w-4 h-4" />
            إضافة منتج
          </Button>
        </div>

        <div className="bg-card border rounded-xl shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 border-b flex items-center gap-4 bg-muted/30">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="ابحث عن منتج..." 
                className="pr-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">الصورة</TableHead>
                <TableHead>اسم المنتج</TableHead>
                <TableHead>القسم</TableHead>
                <TableHead>السعر</TableHead>
                <TableHead className="text-left">الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                    لا توجد منتجات مطابقة للبحث
                  </TableCell>
                </TableRow>
              ) : (
                filteredProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div className="w-12 h-12 rounded-md bg-muted overflow-hidden border">
                        {product.image ? (
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-primary/20">
                            <ImagePlus className="w-4 h-4" />
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
                        {product.category}
                      </span>
                    </TableCell>
                    <TableCell className="font-bold text-primary">{formatPrice(product.price)}</TableCell>
                    <TableCell className="text-left">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => openEditForm(product)} className="h-8 w-8">
                          <Edit className="w-4 h-4 text-muted-foreground" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => confirmDelete(product.id)} className="h-8 w-8 hover:text-destructive hover:bg-destructive/10">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Product Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{editingProduct ? "تعديل المنتج" : "إضافة منتج جديد"}</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 py-4">
            <div className="flex flex-col items-center gap-4 mb-2">
              <div className="w-32 h-32 rounded-xl bg-muted border-2 border-dashed overflow-hidden flex items-center justify-center relative group">
                {imageValue ? (
                  <img src={imageValue} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center text-muted-foreground flex flex-col items-center">
                    <ImagePlus className="w-8 h-8 mb-2 opacity-50" />
                    <span className="text-xs">إضافة صورة</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                  <span className="text-white text-xs font-medium">تغيير الصورة</span>
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="absolute inset-0 opacity-0 cursor-pointer" 
                    onChange={handleImageUpload}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">اسم المنتج</Label>
              <Input id="name" {...register("name")} placeholder="مثال: برجر كلاسيك" />
              {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">السعر (ر.س)</Label>
                <Input id="price" type="number" step="0.01" {...register("price")} placeholder="0.00" />
                {errors.price && <p className="text-xs text-destructive">{errors.price.message}</p>}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="category">القسم</Label>
                <Input id="category" {...register("category")} placeholder="مثال: برجر, مشروبات..." />
                {errors.category && <p className="text-xs text-destructive">{errors.category.message}</p>}
              </div>
            </div>

            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={() => setIsFormOpen(false)}>
                إلغاء
              </Button>
              <Button type="submit">
                {editingProduct ? "حفظ التعديلات" : "إضافة المنتج"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Alert */}
      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>هل أنت متأكد من الحذف؟</AlertDialogTitle>
            <AlertDialogDescription>
              لا يمكن التراجع عن هذا الإجراء، وسيتم إزالة المنتج نهائياً من النظام.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>إلغاء</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              حذف
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Layout>
  );
}
