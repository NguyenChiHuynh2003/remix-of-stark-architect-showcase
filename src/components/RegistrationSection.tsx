import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Send, Phone, MessageCircle, Loader2, CheckCircle } from "lucide-react";
import { consultationsService } from "@/services/consultationsService";
import { coursesService } from "@/services/coursesService";
import { useRecaptcha } from "@/hooks/useRecaptcha";
import { z } from "zod";

// Validation schema
const consultationSchema = z.object({
  full_name: z.string().trim().min(1, "Vui lòng nhập họ tên").max(255, "Họ tên tối đa 255 ký tự"),
  phone: z.string().trim().regex(/^[0-9]{10,11}$/, "Số điện thoại phải có 10-11 số"),
  email: z.string().trim().email("Email không hợp lệ").max(255).optional().or(z.literal("")),
  message: z.string().trim().max(1000, "Ghi chú tối đa 1000 ký tự").optional(),
  course_id: z.number().optional(),
});

const RegistrationSection = () => {
  const { toast } = useToast();
  const { getRecaptchaToken, isReady: isRecaptchaReady } = useRecaptcha();
  const [formData, setFormData] = useState({
    full_name: "",
    phone: "",
    email: "",
    course_id: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSuccess, setIsSuccess] = useState(false);

  // Fetch courses từ API
  const { data: courses = [] } = useQuery({
    queryKey: ["courses", "featured"],
    queryFn: () => coursesService.getFeatured(),
  });

  // Mutation để gửi form
  const mutation = useMutation({
    mutationFn: (data: Parameters<typeof consultationsService.create>[0] & { recaptcha_token?: string }) => 
      consultationsService.create(data),
    onSuccess: () => {
      setIsSuccess(true);
      toast({
        title: "Đăng ký thành công!",
        description: "Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.",
      });
      // Reset form
      setFormData({
        full_name: "",
        phone: "",
        email: "",
        course_id: "",
        message: "",
      });
      setErrors({});
      // Reset success state sau 5 giây
      setTimeout(() => setIsSuccess(false), 5000);
    },
    onError: (error: Error) => {
      toast({
        title: "Đăng ký thất bại",
        description: error.message || "Vui lòng thử lại sau",
        variant: "destructive",
      });
    },
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error khi user nhập
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = async () => {
    // Validate form
    const dataToValidate = {
      full_name: formData.full_name,
      phone: formData.phone,
      email: formData.email || undefined,
      message: formData.message || undefined,
      course_id: formData.course_id ? parseInt(formData.course_id) : undefined,
    };

    const result = consultationSchema.safeParse(dataToValidate);

    if (!result.success) {
      const newErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as string;
        newErrors[field] = err.message;
      });
      setErrors(newErrors);
      return;
    }

    // Get reCAPTCHA token
    const recaptchaToken = await getRecaptchaToken('consultation_submit');

    // Gửi API với token
    mutation.mutate({
      full_name: formData.full_name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim() || undefined,
      message: formData.message.trim() || undefined,
      course_id: formData.course_id ? parseInt(formData.course_id) : undefined,
      recaptcha_token: recaptchaToken || undefined,
    });
  };

  const handleCall = () => {
    window.location.href = "tel:0908633990";
  };

  const handleZalo = () => {
    window.open("https://zalo.me/0908633990", "_blank");
  };

  return (
    <section id="register" className="py-12 sm:py-16 lg:py-20 bg-muted/30">
      <div className="container mx-auto px-3 sm:px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-accent text-accent-foreground rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
              Đăng ký tư vấn
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 px-2 lg:px-0">
              Bắt đầu hành trình <span className="text-gradient">chinh phục tiếng Anh</span>
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 px-2 lg:px-0">
              Để lại thông tin, English Station Long Thành sẽ liên hệ tư vấn miễn phí và sắp xếp lịch học phù hợp cho
              con bạn.
            </p>

            <div className="space-y-3 sm:space-y-4 max-w-md mx-auto lg:mx-0">
              <button
                onClick={handleCall}
                className="w-full flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-card rounded-xl shadow-card hover:shadow-float transition-all hover:-translate-y-1"
              >
                <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-4 sm:w-5 h-4 sm:h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-foreground text-sm sm:text-base">Hotline tư vấn</p>
                  <p className="text-muted-foreground text-xs sm:text-sm">090 863 39 90</p>
                </div>
              </button>
              <button
                onClick={handleZalo}
                className="w-full flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-card rounded-xl shadow-card hover:shadow-float transition-all hover:-translate-y-1"
              >
                <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-phone/10 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 sm:w-5 h-4 sm:h-5 text-phone" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-foreground text-sm sm:text-base">Tư vấn qua Zalo</p>
                  <p className="text-muted-foreground text-xs sm:text-sm">Phản hồi nhanh trong 5 phút</p>
                </div>
              </button>
            </div>
          </div>

          {/* Right Form */}
          <div className="bg-card p-5 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl shadow-float">
            {isSuccess ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-phone/10 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-phone" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Đăng ký thành công!</h3>
                <p className="text-muted-foreground mb-6">
                  Cảm ơn bạn đã quan tâm. Chúng tôi sẽ liên hệ trong thời gian sớm nhất.
                </p>
                <Button onClick={() => setIsSuccess(false)} variant="outline">
                  Đăng ký thêm
                </Button>
              </div>
            ) : (
              <>
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6">Thông tin đăng ký</h3>

                <div className="space-y-3 sm:space-y-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-foreground mb-1.5 sm:mb-2">
                      Họ và tên <span className="text-destructive">*</span>
                    </label>
                    <Input
                      placeholder="Nhập họ tên phụ huynh hoặc học viên"
                      value={formData.full_name}
                      onChange={(e) => handleChange("full_name", e.target.value)}
                      maxLength={255}
                      className={`text-sm sm:text-base ${errors.full_name ? "border-destructive" : ""}`}
                    />
                    {errors.full_name && <p className="text-destructive text-xs mt-1">{errors.full_name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-foreground mb-1.5 sm:mb-2">
                      Số điện thoại <span className="text-destructive">*</span>
                    </label>
                    <Input
                      type="tel"
                      placeholder="Nhập số điện thoại"
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value.replace(/\D/g, ""))}
                      maxLength={11}
                      className={`text-sm sm:text-base ${errors.phone ? "border-destructive" : ""}`}
                    />
                    {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-foreground mb-1.5 sm:mb-2">
                      Email
                    </label>
                    <Input
                      type="email"
                      placeholder="Nhập email (không bắt buộc)"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      maxLength={255}
                      className={`text-sm sm:text-base ${errors.email ? "border-destructive" : ""}`}
                    />
                    {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-foreground mb-1.5 sm:mb-2">
                      Khóa học quan tâm
                    </label>
                    <Select value={formData.course_id} onValueChange={(value) => handleChange("course_id", value)}>
                      <SelectTrigger className="text-sm sm:text-base">
                        <SelectValue placeholder="Chọn khóa học" />
                      </SelectTrigger>
                      <SelectContent>
                        {courses.map((course) => (
                          <SelectItem key={course.id} value={String(course.id)} className="text-sm sm:text-base">
                            {course.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-foreground mb-1.5 sm:mb-2">
                      Ghi chú thêm
                    </label>
                    <Textarea
                      placeholder="Thời gian học mong muốn, yêu cầu đặc biệt..."
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      maxLength={1000}
                      rows={3}
                      className={`text-sm sm:text-base ${errors.message ? "border-destructive" : ""}`}
                    />
                    {errors.message && <p className="text-destructive text-xs mt-1">{errors.message}</p>}
                  </div>

                  <div className="pt-3 sm:pt-4">
                    <Button
                      onClick={handleSubmit}
                      disabled={mutation.isPending}
                      className="w-full text-sm sm:text-base"
                      variant="hero"
                      size="lg"
                    >
                      {mutation.isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Đang gửi...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Đăng ký tư vấn miễn phí
                        </>
                      )}
                    </Button>
                  </div>

                  <Button
                    onClick={handleCall}
                    variant="ghost"
                    className="w-full text-muted-foreground hover:text-foreground text-xs sm:text-sm"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Hoặc gọi ngay: 090 863 39 90
                  </Button>

                  {/* reCAPTCHA notice */}
                  <p className="text-xs text-muted-foreground text-center pt-2">
                    Được bảo vệ bởi reCAPTCHA
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegistrationSection;
