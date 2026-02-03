import { useParams, Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Clock, Users, User, Star, CheckCircle, BookOpen, GraduationCap, Calendar } from "lucide-react";
import { coursesService } from "@/services/coursesService";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const STORAGE_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace('/api', '') || 'http://localhost:8000';

const getImageUrl = (image?: string) => {
  if (!image) return "/placeholder.svg";
  if (image.startsWith("http")) return image;
  return `${STORAGE_BASE_URL}/storage/${image}`;
};

const formatPrice = (price?: number) => {
  if (!price && price !== 0) return "Liên hệ";
  return new Intl.NumberFormat("vi-VN").format(price) + "đ";
};

const CourseDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const { data: course, isLoading, error } = useQuery({
    queryKey: ["course", slug],
    queryFn: () => coursesService.getBySlug(slug!),
    enabled: !!slug,
  });

  const handleRegister = () => {
    navigate("/#register");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <Skeleton className="h-8 w-32 mb-6" />
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="h-64 w-full rounded-2xl" />
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-24 w-full" />
            </div>
            <div><Skeleton className="h-96 w-full rounded-2xl" /></div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="min-h-screen bg-background text-center py-20">
        <h1 className="text-2xl font-bold mb-4">Không tìm thấy khóa học</h1>
        <Button asChild><Link to="/">Về trang chủ</Link></Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* CSS khôi phục định dạng HTML */}
      <style>{`
        .rich-text-content strong { font-weight: 700 !important; color: inherit; }
        .rich-text-content p { margin-bottom: 1rem; line-height: 1.6; }
        .rich-text-content ul { list-style-type: disc; margin-left: 1.5rem; margin-bottom: 1rem; }
        .rich-text-content ol { list-style-type: decimal; margin-left: 1.5rem; margin-bottom: 1rem; }
        .rich-text-content li { margin-bottom: 0.5rem; }
        .rich-text-content h1, .rich-text-content h2, .rich-text-content h3 { font-weight: bold; margin: 1.5rem 0 1rem 0; }
        .rich-text-content h2 { font-size: 1.5rem; }
      `}</style>
      
      <main>
        <section className="relative bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-8 lg:py-12">
          <div className="container mx-auto px-4">
            <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6">
              <ArrowLeft className="w-4 h-4" /> Quay lại
            </Link>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                {/* Banner Image */}
                <div className="relative rounded-2xl overflow-hidden aspect-video shadow-xl">
                  <img
                    src={getImageUrl(course.image)}
                    alt={course.name}
                    className="w-full h-full object-cover"
                  />
                  {course.featured && (
                    <div className="absolute top-4 left-4 px-4 py-1.5 bg-yellow-400 text-black rounded-full text-sm font-bold shadow-lg">
                      Khóa học nổi bật
                    </div>
                  )}
                </div>

                {/* Title and Short Description */}
                <div>
                  <div className="flex gap-2 mb-4">
                    {course.level && (
                      <span className="px-3 py-1 bg-primary/10 text-primary rounded-md text-sm font-medium">
                        {course.level}
                      </span>
                    )}
                  </div>
                  <h1 className="text-3xl lg:text-4xl font-extrabold mb-4">{course.name}</h1>
                  <p className="text-lg text-muted-foreground leading-relaxed">{course.description}</p>
                </div>

                {/* Main Content (Đã sửa render thẻ HTML) */}
                {course.full_description && (
                  <div className="border-t pt-8">
                    <h2 className="text-2xl font-bold mb-4">Chi tiết khóa học</h2>
                    <div 
                      className="rich-text-content text-foreground/90 whitespace-pre-wrap"
                      dangerouslySetInnerHTML={{ __html: course.full_description }} 
                    />
                  </div>
                )}

                {/* Features Section */}
                {course.features && course.features.length > 0 && (
                  <div className="bg-card border rounded-2xl p-6 lg:p-8">
                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                      <GraduationCap className="text-primary" /> Bạn sẽ nhận được
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {course.features.map((feature: any) => (
                        <div key={feature.id} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                          <span>{feature.content}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Curriculum Section */}
                {course.curriculums && course.curriculums.length > 0 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                      <BookOpen className="text-primary" /> Chương trình học
                    </h2>
                    <Accordion type="single" collapsible className="w-full space-y-4">
                      {course.curriculums.map((chapter: any, index: number) => (
                        <AccordionItem key={chapter.id} value={`chapter-${chapter.id}`} className="border rounded-xl px-4 bg-card">
                          <AccordionTrigger className="hover:no-underline">
                            <div className="flex items-center gap-4 text-left">
                              <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">
                                {index + 1}
                              </span>
                              <div>
                                <div className="font-bold text-lg">{chapter.title}</div>
                                {chapter.description && <div className="text-sm text-muted-foreground font-normal">{chapter.description}</div>}
                              </div>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent className="pt-2 pb-4 border-t">
                            <ul className="space-y-3 ml-12">
                              {chapter.items?.map((item: any, itemIdx: number) => (
                                <li key={item.id} className="flex items-center gap-3 text-muted-foreground">
                                  <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                                  {item.content}
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 bg-card border rounded-2xl p-6 shadow-xl">
                  <div className="mb-6">
                    <div className="text-3xl font-black text-primary mb-1">{formatPrice(course.price)}</div>
                    {course.max_students && (
                      <div className="text-sm text-muted-foreground flex items-center gap-1">
                        <Users className="w-4 h-4" /> Tối đa {course.max_students} học viên
                      </div>
                    )}
                  </div>

                  <Button size="lg" className="w-full text-lg font-bold py-6" onClick={handleRegister}>
                    ĐĂNG KÝ NGAY
                  </Button>

                  <div className="mt-8 space-y-4 border-t pt-6">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground flex items-center gap-2"><Clock className="w-4 h-4"/> Thời lượng</span>
                      <span className="font-semibold">{course.duration || "N/A"}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground flex items-center gap-2"><Calendar className="w-4 h-4"/> Lịch học</span>
                      <span className="font-semibold">{course.schedule || "N/A"}</span>
                    </div>
                    {course.instructor && (
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground flex items-center gap-2"><User className="w-4 h-4"/> Giảng viên</span>
                        <span className="font-semibold">{course.instructor.name}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CourseDetail;