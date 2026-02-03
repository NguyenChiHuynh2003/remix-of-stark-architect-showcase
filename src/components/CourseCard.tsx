import { Link } from "react-router-dom";
import { Clock, User, Users, Star } from "lucide-react";
import { Button } from "./ui/button";
import type { Course } from "@/types/api";

// Base URL cho storage images - thay đổi theo môi trường
const STORAGE_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace('/api', '') || 'http://localhost:8000';

interface CourseCardProps {
  course: Course;
}

const CourseCard = ({ course }: CourseCardProps) => {
  const levelColors: Record<string, string> = {
    "Cơ bản": "bg-phone/10 text-phone",
    "Trung cấp": "bg-secondary/10 text-secondary",
    "Nâng cao": "bg-primary/10 text-primary",
  };

  // Xử lý URL ảnh - Filament lưu với disk('public') và directory('courses')
  const getImageUrl = (image?: string) => {
    if (!image) return "/placeholder.svg";
    if (image.startsWith("http")) return image;
    // Laravel storage public disk: /storage/courses/filename.jpg
    return `${STORAGE_BASE_URL}/storage/${image}`;
  };

  // Format giá tiền
  const formatPrice = (price?: number) => {
    if (!price && price !== 0) return "Liên hệ";
    return new Intl.NumberFormat("vi-VN").format(price) + "đ";
  };

  return (
    <Link
      to={`/khoa-hoc/${course.slug}`}
      className="group flex flex-col h-full bg-card rounded-xl sm:rounded-2xl overflow-hidden shadow-card hover:shadow-float transition-all duration-300 hover:-translate-y-2 border border-border"
    >
      {/* Image */}
      <div className="relative h-36 sm:h-48 overflow-hidden">
        <img
          src={getImageUrl(course.image)}
          alt={course.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "/placeholder.svg";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
        
        {course.featured && (
          <div className="absolute top-3 sm:top-4 left-3 sm:left-4 px-2 sm:px-3 py-0.5 sm:py-1 gradient-warm rounded-full text-secondary-foreground text-xs sm:text-sm font-semibold">
            Nổi bật
          </div>
        )}

        {course.rating && (
          <div className="absolute top-3 sm:top-4 right-3 sm:right-4 flex items-center gap-1 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-card/90 backdrop-blur-sm rounded-lg">
            <Star className="w-3 sm:w-4 h-3 sm:h-4 text-secondary fill-secondary" />
            <span className="text-foreground font-semibold text-xs sm:text-sm">{course.rating}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 sm:p-6">
        <div className="flex items-center gap-2 mb-2 sm:mb-3">
          {course.level && (
            <span className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs sm:text-sm font-medium ${levelColors[course.level] || levelColors["Cơ bản"]}`}>
              {course.level}
            </span>
          )}
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-foreground mb-1.5 sm:mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {course.name}
        </h3>

        <p className="text-muted-foreground text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">
          {course.description}
        </p>

        {/* Stats */}
        <div className="flex items-center gap-2 sm:gap-4 mb-3 sm:mb-4 text-xs sm:text-sm text-muted-foreground flex-wrap">
          {course.duration && (
            <div className="flex items-center gap-1">
              <Clock className="w-3 sm:w-4 h-3 sm:h-4" />
              <span>{course.duration}</span>
            </div>
          )}
          {course.schedule && (
            <div className="flex items-center gap-1">
              <span>{course.schedule}</span>
            </div>
          )}
          {course.students_count !== undefined && (
            <div className="flex items-center gap-1">
              <Users className="w-3 sm:w-4 h-3 sm:h-4" />
              <span>{course.students_count} học viên</span>
            </div>
          )}
          {course.instructor && (
            <div className="flex items-center gap-1">
              <User className="w-3 sm:w-4 h-3 sm:h-4" />
              <span>{course.instructor.name}</span>
            </div>
          )}
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-border gap-2 mt-auto">
          <div className="min-w-0">
            <span className="text-lg sm:text-2xl font-bold text-foreground">
              {formatPrice(course.price)}
            </span>
          </div>
          <Button variant="default" size="sm" className="text-xs sm:text-sm shrink-0">
            Xem chi tiết
          </Button>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
