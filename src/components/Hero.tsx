import { Button } from "@/components/ui/button";

export const Hero = () => {
  return (
    <section id="beranda" className="bg-white py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
          Wujudkan Gaya Hidup Hemat Energi & Ramah Lingkungan
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
          Bergabunglah dengan gerakan hijau untuk masa depan bumi yang lebih baik. Mulai dari langkah kecil, ciptakan dampak besar.
        </p>
        <div className="mt-8">
          <Button size="lg" className="bg-[#2E7D32] hover:bg-[#256528]">
            Pelajari Lebih Lanjut
          </Button>
        </div>
      </div>
    </section>
  );
};