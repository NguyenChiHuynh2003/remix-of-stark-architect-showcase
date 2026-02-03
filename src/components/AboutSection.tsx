import { CheckCircle, Target, Heart, Zap } from "lucide-react";
import aboutTeacherImg from "@/assets/about-teacher.jpg";

const AboutSection = () => {
  const features = [
    {
      icon: Target,
      title: "Chương trình học bài bản",
      description: "Phù hợp từng lứa tuổi, từ thiếu nhi đến người lớn.",
    },
    {
      icon: Heart,
      title: "Giáo viên tận tâm",
      description: "Theo sát học viên, hỗ trợ tận tình trong suốt quá trình học.",
    },
    {
      icon: Zap,
      title: "Lộ trình rõ ràng",
      description: "Giúp học sinh cải thiện nhanh, nhận học viên mất gốc.",
    },
  ];

  const achievements = [
    "Nhận học viên mất gốc, học lại từ đầu",
    "Cơ sở vật chất hiện đại, máy lạnh",
    "Máy chiếu, bàn ghế mới 100%",
    "Phòng học siêu rộng, thoáng mát",
  ];

  return (
    <section id="about" className="py-12 sm:py-16 lg:py-20 bg-muted/30">
      <div className="container mx-auto px-3 sm:px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1 lg:-ml-[calc((100vw-100%)/2)]">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-float">
              <img
                src={aboutTeacherImg}
                alt="Giáo viên English Station Long Thành"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>

            {/* Floating stats */}
            <div className="absolute -bottom-4 sm:-bottom-6 right-2 sm:right-4 md:right-6 bg-card p-3 sm:p-4 lg:p-6 rounded-xl sm:rounded-2xl shadow-float max-w-[200px] sm:max-w-xs">
              <div className="flex items-center gap-2 sm:gap-4">
                <div className="w-10 sm:w-12 lg:w-14 h-10 sm:h-12 lg:h-14 rounded-lg sm:rounded-xl gradient-hero flex items-center justify-center shrink-0">
                  <span className="text-lg sm:text-xl lg:text-2xl font-bold text-primary-foreground">5+</span>
                </div>
                <div>
                  <p className="text-foreground font-bold text-sm sm:text-base lg:text-lg">Năm kinh nghiệm</p>
                  <p className="text-muted-foreground text-xs sm:text-sm">Đào tạo tiếng Anh</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 text-center lg:text-left">
            <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-accent text-accent-foreground rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
              Về chúng tôi
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6 px-2 lg:px-0">
              Ưu điểm khi học tại <span className="text-gradient">English Station Long Thành</span>
            </h2>

            <p className="text-muted-foreground text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 px-2 lg:px-0">
              English Station Long Thành cam kết mang đến chương trình học chất lượng, giúp học viên tự tin sử dụng
              tiếng Anh trong giao tiếp và đạt điểm cao trong các kỳ thi.
            </p>

            {/* Features */}
            <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8 max-w-md mx-auto lg:mx-0">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-3 sm:gap-4 text-left">
                  <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <feature.icon className="w-5 sm:w-6 h-5 sm:h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-foreground font-semibold text-sm sm:text-base mb-0.5 sm:mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-xs sm:text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 max-w-md mx-auto lg:mx-0">
              {achievements.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-left">
                  <CheckCircle className="w-4 sm:w-5 h-4 sm:h-5 text-phone shrink-0" />
                  <span className="text-foreground text-xs sm:text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
