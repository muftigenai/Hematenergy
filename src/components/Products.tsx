import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Product = {
  id: string;
  nama: string;
  deskripsi: string;
  harga: number;
  gambar_url: string;
};

export const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase.from("produk").select("*");
      if (error) {
        console.error("Error fetching products:", error);
      } else {
        setProducts(data);
      }
    };
    fetchProducts();
  }, []);

  return (
    <section id="produk" className="py-20 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Produk Hemat Energi</h2>
          <p className="mt-4 text-lg text-gray-600">Teknologi hijau untuk rumah Anda.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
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
          ))}
        </div>
      </div>
    </section>
  );
};