import { useQuery } from "@tanstack/react-query";
import CourseCard from "./CourseCard";
import { coursesService } from "@/services/coursesService";
import { Skeleton } from "./ui/skeleton";

const CoursesSection = () => {
  const { data: courses, isLoading, error } = useQuery({
    queryKey: ["courses", "featured"],
    queryFn: () => coursesService.getFeatured(),
  });

  return (
    <section id="courses" className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-3 sm:px-4">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-accent text-accent-foreground rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
            Khóa học
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4 px-2">
            Các lớp <span className="text-gradient">đang tuyển sinh</span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-2">
            English Station Long Thành cung cấp các khóa học đa dạng từ thiếu nhi đến luyện thi chứng chỉ quốc tế. Đội
            ngũ giáo viên tận tâm sẽ đồng hành cùng bạn.
          </p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-card rounded-xl sm:rounded-2xl overflow-hidden border border-border">
                <Skeleton className="h-36 sm:h-48 w-full" />
                <div className="p-4 sm:p-6 space-y-3">
                  <Skeleton className="h-6 w-20" />
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <div className="flex justify-between pt-3">
                    <Skeleton className="h-8 w-24" />
                    <Skeleton className="h-8 w-20" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-12">
            <p className="text-destructive mb-4">Không thể tải danh sách khóa học</p>
            <p className="text-muted-foreground text-sm">Vui lòng kiểm tra kết nối và thử lại</p>
          </div>
        )}

        {/* Course Grid */}
        {courses && courses.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 items-stretch">
            {courses.map((course, index) => (
              <div key={course.id} className="animate-fade-up h-full" style={{ animationDelay: `${index * 100}ms` }}>
                <CourseCard course={course} />
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {courses && courses.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Chưa có khóa học nào</p>
          </div>
        )}

        {/* View All Button */}
        <div className="text-center mt-8 sm:mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:underline text-sm sm:text-base"
          >
            Xem tất cả khóa học
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
