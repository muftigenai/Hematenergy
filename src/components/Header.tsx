import { Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Header = () => {
  const menuItems = ["Beranda", "Edukasi", "Produk", "Tentang", "Kontak"];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Leaf className="h-8 w-8 text-[#2E7D32]" />
            <span className="ml-2 text-xl font-bold text-gray-800">EcoPower</span>
          </div>
          <nav className="hidden md:flex md:space-x-8">
            {menuItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-600 hover:text-[#2E7D32] transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
          <Button className="hidden md:inline-flex bg-[#2E7D32] hover:bg-[#256528]">
            Mulai Hemat Sekarang
          </Button>
        </div>
      </div>
    </header>
  );
};