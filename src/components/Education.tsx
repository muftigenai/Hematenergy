import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Sun, Cpu, Icon as LucideIcon } from "lucide-react";

const icons: { [key: string]: typeof LucideIcon } = {
  Lightbulb,
  Sun,
  Cpu,
};

type EducationItem = {
  id: string;
  judul: string;
  isi: string;
  icon_name: string;
};

export const Education = () => {
  const [educationData, setEducationData] = useState<EducationItem[]>([]);

  useEffect(() => {
    const fetchEducation = async () => {
      const { data, error } = await supabase.from("edukasi").select("*");
      if (error) {
        console.error("Error fetching education data:", error);
      } else {
        setEducationData(data);
      }
    };
    fetchEducation();
  }, []);

  return (
    <section id="edukasi" className="py-20 sm:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Edukasi Energi</h2>
          <p className="mt-4 text-lg text-gray-600">Tips sederhana untuk memulai gaya hidup hemat energi.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {educationData.map((item) => {
            const Icon = icons[item.icon_name] || Lightbulb;
            return (
              <Card key={item.id} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto bg-[#A5D6A7] rounded-full p-4 w-fit">
                    <Icon className="h-8 w-8 text-[#2E7D32]" />
                  </div>
                  <CardTitle className="mt-4">{item.judul}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{item.isi}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};