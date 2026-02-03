import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import classroomImg from "@/assets/classroom.jpg";
import teachingClassImg from "@/assets/teaching-class.jpg";
import teacherBooksImg from "@/assets/teacher-books.jpg";

const FacilitiesSection = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const facilities = [
    {
      image: classroomImg,
      title: "Phòng học rộng rãi",
      description: "Không gian học tập thoáng mát, đầy đủ ánh sáng",
    },
    {
      image: teachingClassImg,
      title: "Giáo viên tận tâm",
      description: "Theo sát học viên trong từng buổi học",
    },
    {
      image: teacherBooksImg,
      title: "Giáo trình Cambridge",
      description: "Sách giáo khoa chuẩn quốc tế",
    },
  ];

  const handlePrev = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? facilities.length - 1 : selectedImage - 1);
    }
  };

  const handleNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === facilities.length - 1 ? 0 : selectedImage + 1);
    }
  };

  return (
    <section id="facilities" className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-3 sm:px-4">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-accent text-accent-foreground rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
            Cơ sở vật chất
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4 px-2">
            Không gian học tập <span className="text-gradient">hiện đại</span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-2">
            English Station Long Thành trang bị đầy đủ máy lạnh, máy chiếu, bàn ghế mới 100%, phòng học siêu rộng thoáng
            mát để học viên có trải nghiệm học tập tốt nhất.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
          {facilities.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl sm:rounded-2xl shadow-card cursor-pointer transition-all duration-300 hover:shadow-float hover:-translate-y-1"
              onClick={() => setSelectedImage(index)}
            >
              <div className="aspect-[3/2] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-3 lg:p-4 text-primary-foreground">
                  <h3 className="font-bold text-xs sm:text-sm lg:text-lg mb-0.5 sm:mb-1">{item.title}</h3>
                  <p className="text-xs sm:text-sm opacity-90 hidden sm:block">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Dialog */}
        <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-4xl p-0 bg-transparent border-none shadow-none">
            <div className="relative">
              {/* Close button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-primary transition-colors z-10"
              >
                <X className="w-8 h-8" />
              </button>

              {/* Image */}
              {selectedImage !== null && (
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src={facilities[selectedImage].image}
                    alt={facilities[selectedImage].title}
                    className="w-full h-auto max-h-[80vh] object-contain"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-foreground/90 to-transparent">
                    <h3 className="font-bold text-xl text-primary-foreground mb-1">
                      {facilities[selectedImage].title}
                    </h3>
                    <p className="text-primary-foreground/80">{facilities[selectedImage].description}</p>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/80 hover:bg-background flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-6 h-6 text-foreground" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/80 hover:bg-background flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-6 h-6 text-foreground" />
              </button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default FacilitiesSection;
