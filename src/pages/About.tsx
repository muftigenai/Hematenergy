import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Lightbulb, Sun, Leaf, Target } from "lucide-react";

const About = () => {
  return (
    <div className="bg-white">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 text-center mb-12">
            Tentang EcoPower
          </h1>

          <section className="mb-12">
            <div className="flex items-center mb-4">
              <Lightbulb className="h-8 w-8 text-[#2E7D32] mr-4" />
              <h2 className="text-3xl font-bold text-gray-800">Siapa Kami</h2>
            </div>
            <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
              <p>
                EcoPower adalah perusahaan yang berkomitmen untuk menghadirkan solusi ramah lingkungan melalui inovasi di bidang efisiensi energi dan teknologi hijau.
              </p>
              <p>
                Kami percaya bahwa masa depan yang berkelanjutan dimulai dari langkah kecil: menghemat energi, menggunakan teknologi cerdas, dan memanfaatkan sumber daya alam secara bijak.
              </p>
              <p>
                Sejak berdiri, EcoPower telah menjadi mitra bagi masyarakat dan bisnis yang ingin bertransformasi menuju gaya hidup hemat energi — dari penerangan rumah tangga, sistem smart home, hingga penggunaan energi terbarukan seperti panel surya dan turbin angin.
              </p>
            </div>
          </section>

          <section className="mb-12">
             <div className="flex items-center mb-4">
              <Sun className="h-8 w-8 text-[#2E7D32] mr-4" />
              <h2 className="text-3xl font-bold text-gray-800">Visi</h2>
            </div>
            <p className="text-lg text-gray-600 leading-relaxed bg-gray-50 p-6 rounded-lg border border-gray-200">
              Menjadi pelopor dalam inovasi teknologi hijau di Indonesia dengan menghadirkan solusi energi efisien yang mudah diakses oleh semua kalangan.
            </p>
          </section>

          <section>
             <div className="flex items-center mb-4">
              <Target className="h-8 w-8 text-[#2E7D32] mr-4" />
              <h2 className="text-3xl font-bold text-gray-800">Misi</h2>
            </div>
            <ul className="list-none space-y-4 text-lg text-gray-600 leading-relaxed">
              <li className="flex items-start">
                <Leaf className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <span>Mengedukasi masyarakat tentang pentingnya penghematan energi dan dampaknya terhadap lingkungan.</span>
              </li>
              <li className="flex items-start">
                <Leaf className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <span>Mengembangkan produk dan layanan berbasis teknologi hijau yang efisien, aman, dan ekonomis.</span>
              </li>
              <li className="flex items-start">
                <Leaf className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <span>Mendorong penggunaan energi terbarukan seperti matahari dan angin sebagai sumber daya utama masa depan.</span>
              </li>
              <li className="flex items-start">
                <Leaf className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                <span>Berkolaborasi dengan pemerintah, sekolah, dan komunitas hijau untuk membangun kesadaran lingkungan bersama.</span>
              </li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;