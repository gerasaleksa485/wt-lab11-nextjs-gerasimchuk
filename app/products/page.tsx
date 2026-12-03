import ProductCard from "../components/ProductCard";
import Link from "next/link";



type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  isAvailable: boolean;
};

async function getProducts(): Promise<Product[]> {
  const response = await fetch("http://localhost:3000/api/products", {
    cache: "no-store"
  });
  return response.json();
}

export default async function Products() {
  const products = await getProducts();

  return (
    <main className="max-w-5xl mx-auto p-8 mt-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Каталог товаров</h1>
        <Link href="/" className="text-blue-600 hover:underline">← На главную</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard 
            key={product.id} 
            name={product.name} 
            price={product.price}
            category={product.category}
            description={product.description}
            isAvailable={product.isAvailable}
          />
        ))}
      </div>
    </main>
  );
}