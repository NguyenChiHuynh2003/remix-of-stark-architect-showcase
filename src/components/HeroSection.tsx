import { ArrowRight, BookOpen, Star, Users, Award } from "lucide-react";
import { Button } from "./ui/button";
import happyStudentImg from "@/assets/happy-student.jpg";

const HeroSection = () => {
  const stats = [
    { icon: Users, value: "1,000+", label: "Học viên" },
    { icon: Star, value: "4.9/5", label: "Đánh giá" },
    { icon: Award, value: "10+", label: "Giáo viên" },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center gradient-hero overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-[400px] sm:w-[600px] lg:w-[800px] h-[400px] sm:h-[600px] lg:h-[800px] rounded-full bg-primary-foreground/5 blur-3xl" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[300px] sm:w-[450px] lg:w-[600px] h-[300px] sm:h-[450px] lg:h-[600px] rounded-full bg-primary-foreground/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 pt-20 sm:pt-24 md:pt-0 pb-8 sm:pb-0 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-primary-foreground/10 rounded-full mb-4 sm:mb-6 animate-fade-up">
              <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-secondary animate-pulse-soft" />
              <span className="text-primary-foreground/90 text-xs sm:text-sm font-medium">Khóa học mới đang mở</span>
            </div>

            {/* Slogan nổi bật */}
            <div className="mb-3 sm:mb-4 animate-fade-up" style={{ animationDelay: "50ms" }}>
              <span className="inline-block px-4 sm:px-6 py-1.5 sm:py-2 bg-secondary/20 border-2 border-secondary rounded-full">
                <span className="text-secondary font-bold text-base sm:text-lg md:text-xl italic tracking-wide">
                  "Real Quality"
                </span>
              </span>
            </div>

            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-4 sm:mb-6 animate-fade-up"
              style={{ animationDelay: "100ms" }}
            >
              Chinh phục
              <br />
              <span className="text-secondary">Tiếng Anh</span>
              <br />
              cùng English Station
            </h1>

            <p
              className="text-base sm:text-lg md:text-xl text-primary-foreground/80 mb-6 sm:mb-8 max-w-lg mx-auto lg:mx-0 animate-fade-up px-2 sm:px-0"
              style={{ animationDelay: "200ms" }}
            >
              Phương pháp học hiệu quả, giáo viên tận tâm, lộ trình cá nhân hóa giúp bạn tự tin giao tiếp tiếng Anh chỉ
              trong 3 tháng.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start mb-8 sm:mb-12 animate-fade-up px-2 sm:px-0"
              style={{ animationDelay: "300ms" }}
            >
              <Button
                variant="warm"
                size="lg"
                className="hover:scale-105 transition-transform shadow-float animate-pulse-soft text-sm sm:text-base w-full sm:w-auto"
                asChild
              >
                <a href="#register">
                  Bắt đầu học ngay
                  <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
                </a>
              </Button>
              <Button variant="heroOutline" size="lg" className="text-sm sm:text-base w-full sm:w-auto" asChild>
                <a href="#courses">
                  <BookOpen className="w-4 sm:w-5 h-4 sm:h-5" />
                  Xem các khóa học đang tuyển
                </a>
              </Button>
            </div>

            {/* Stats */}
            <div
              className="flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-8 animate-fade-up"
              style={{ animationDelay: "400ms" }}
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center min-w-[70px] sm:min-w-0">
                  <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-1">
                    <stat.icon className="w-4 sm:w-5 h-4 sm:h-5 text-secondary" />
                    <span className="text-xl sm:text-2xl font-bold text-primary-foreground">{stat.value}</span>
                  </div>
                  <span className="text-primary-foreground/70 text-xs sm:text-sm">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative hidden lg:block animate-fade-up" style={{ animationDelay: "300ms" }}>
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 rounded-3xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 overflow-hidden">
                <img
                  src={happyStudentImg}
                  alt="Học viên English Station"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating cards */}
              <div className="absolute -left-12 top-1/4 bg-card p-4 rounded-xl shadow-float animate-bounce-soft">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                    <Star className="w-5 h-5 text-secondary fill-secondary" />
                  </div>
                  <div>
                    <p className="text-foreground font-semibold">4.9/5</p>
                    <p className="text-muted-foreground text-sm">2,000+ đánh giá</p>
                  </div>
                </div>
              </div>

              <div
                className="absolute -right-4 bottom-1/4 bg-card p-4 rounded-xl shadow-float animate-bounce-soft"
                style={{ animationDelay: "500ms" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-phone/10 flex items-center justify-center">
                    <Award className="w-5 h-5 text-phone" />
                  </div>
                  <div>
                    <p className="text-foreground font-semibold">Chứng chỉ</p>
                    <p className="text-muted-foreground text-sm">Quốc tế</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-auto fill-background">
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
