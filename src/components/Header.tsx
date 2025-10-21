import { Link, useLocation } from "react-router-dom";
import { Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Header = () => {
  const location = useLocation();
  const menuItems = ["Beranda", "Edukasi", "Produk", "Tentang", "Kontak"];
  const isHomePage = location.pathname === '/';

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <Leaf className="h-8 w-8 text-[#2E7D32]" />
              <span className="ml-2 text-xl font-bold text-gray-800">EcoPower</span>
            </Link>
          </div>
          <nav className="hidden md:flex md:space-x-8">
            {menuItems.map((item) => {
              const itemNameLower = item.toLowerCase();
              
              if (itemNameLower === 'tentang') {
                return (
                  <Link
                    key={item}
                    to="/tentang"
                    className="text-gray-600 hover:text-[#2E7D32] transition-colors"
                  >
                    {item}
                  </Link>
                );
              }

              if (itemNameLower === 'beranda') {
                // If on homepage, scroll to top. Otherwise, go to homepage.
                const href = isHomePage ? "#" : "/";
                return (
                  <a
                    key={item}
                    href={href}
                    onClick={(e) => {
                      if (isHomePage) {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className="text-gray-600 hover:text-[#2E7D32] transition-colors"
                  >
                    {item}
                  </a>
                );
              }

              return (
                <a
                  key={item}
                  href={isHomePage ? `#${itemNameLower}` : `/#${itemNameLower}`}
                  className="text-gray-600 hover:text-[#2E7D32] transition-colors"
                >
                  {item}
                </a>
              );
            })}
          </nav>
          <Button className="hidden md:inline-flex bg-[#2E7D32] hover:bg-[#256528]">
            Mulai Hemat Sekarang
          </Button>
        </div>
      </div>
    </header>
  );
};