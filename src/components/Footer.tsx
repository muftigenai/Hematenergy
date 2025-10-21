import { Leaf, Twitter, Facebook, Instagram } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center">
              <Leaf className="h-8 w-8 text-[#A5D6A7]" />
              <span className="ml-2 text-xl font-bold">EcoPower</span>
            </div>
            <p className="mt-4 text-gray-400">Mewujudkan gaya hidup hemat energi untuk masa depan yang lebih baik.</p>
          </div>
          <div>
            <h3 className="font-bold tracking-wider uppercase">Navigasi</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#beranda" className="hover:text-[#A5D6A7]">Beranda</a></li>
              <li><a href="#edukasi" className="hover:text-[#A5D6A7]">Edukasi</a></li>
              <li><a href="#produk" className="hover:text-[#A5D6A7]">Produk</a></li>
              <li><a href="#kontak" className="hover:text-[#A5D6A7]">Kontak</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold tracking-wider uppercase">Sosial Media</h3>
            <div className="flex mt-4 space-x-4">
              <a href="#" className="text-gray-400 hover:text-white"><Twitter /></a>
              <a href="#" className="text-gray-400 hover:text-white"><Facebook /></a>
              <a href="#" className="text-gray-400 hover:text-white"><Instagram /></a>
            </div>
          </div>
          <div>
            <h3 className="font-bold tracking-wider uppercase">Newsletter</h3>
            <p className="mt-4 text-gray-400">Dapatkan tips hemat energi langsung ke email Anda.</p>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} EcoPower. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};