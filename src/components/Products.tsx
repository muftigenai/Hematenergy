import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

type Product = {
  id: string;
  nama: string;
  deskripsi: string;
  harga: number;
  gambar_url: string;
};

export const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      const { data, error } = await supabase.from("produk").select("*");
      if (error) {
        console.error("Error fetching products:", error);
        setError("Gagal memuat produk. Silakan coba lagi nanti.");
      } else {
        setProducts(data);
      }
      setLoading(false);
    };
    fetchProducts();
  }, []);

  const renderSkeletons = () => (
    Array.from({ length: 3 }).map((_, index) => (
      <Card key={index} className="overflow-hidden">
        <Skeleton className="w-full h-48" />
        <CardHeader>
          <Skeleton className="h-6 w-3/4" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-8 w-1/2 mt-4" />
        </CardContent>
        <CardFooter>
          <Skeleton className="h-10 w-full" />
        </CardFooter>
      </Card>
    ))
  );

  return (
    <section id="produk" className="py-20 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Produk Hemat Energi</h2>
          <p className="mt-4 text-lg text-gray-600">Teknologi hijau untuk rumah Anda.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            renderSkeletons()
          ) : error ? (
            <p className="text-red-500 col-span-3 text-center">{error}</p>
          ) : products.length === 0 ? (
            <p className="text-gray-600 col-span-3 text-center">Saat ini belum ada produk yang tersedia.</p>
          ) : (
            products.map((product) => (
              <Card key={product.id} className="overflow-hidden">
                <img src={product.gambar_url} alt={product.nama} className="w-full h-48 object-cover" />
                <CardHeader>
                  <CardTitle>{product.nama}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{product.deskripsi}</p>
                  <p className="mt-4 text-xl font-bold text-gray-800">
                    Rp {product.harga.toLocaleString("id-ID")}
                  </p>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-[#2E7D32] hover:bg-[#256528]">Beli Sekarang</Button>
                </CardFooter>
              </Card>
            ))
          )}
        </div>
      </div>
    </section>
  );
};