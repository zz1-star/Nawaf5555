import { useLocalStorage } from './use-local-storage';

export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
};

const DEFAULT_PRODUCTS: Product[] = [
  { id: '1', name: 'برجر كلاسيك', price: 25, category: 'برجر', image: '' },
  { id: '2', name: 'برجر دجاج', price: 22, category: 'برجر', image: '' },
  { id: '3', name: 'بطاطس مقلية', price: 10, category: 'بطاطس', image: '' },
  { id: '4', name: 'كولا', price: 5, category: 'مشروبات', image: '' },
  { id: '5', name: 'ايس كريم', price: 12, category: 'حلويات', image: '' },
];

export function useProducts(userId: string) {
  const storageKey = `pos-products-${userId}`;
  const [products, setProducts] = useLocalStorage<Product[]>(storageKey, DEFAULT_PRODUCTS);

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct = { ...product, id: crypto.randomUUID() };
    setProducts((prev) => [...prev, newProduct]);
  };

  const updateProduct = (id: string, data: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...data } : p))
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return { products, addProduct, updateProduct, deleteProduct };
}
