import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Education } from "@/components/Education";
import { Products } from "@/components/Products";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Education />
        <Products />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;