import { Mail, Phone, MapPin, Facebook, Youtube, Instagram } from "lucide-react";
import logo from "@/assets/logo.jpg";

const Footer = () => {
  const quickLinks = [
    { label: "Khóa học", href: "#courses" },
    { label: "Về chúng tôi", href: "#about" },
    { label: "Blog", href: "#" },
    { label: "Liên hệ", href: "#contact" },
  ];

  const courses = [
    { label: "Giao tiếp cơ bản", href: "#" },
    { label: "IELTS", href: "#" },
    { label: "TOEIC", href: "#" },
    { label: "Tiếng Anh trẻ em", href: "#" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "https://www.facebook.com/share/1CRCZgqTA1/?mibextid=wwXIfr", label: "Facebook" },
    { icon: Youtube, href: "#", label: "Youtube" },
    { icon: Instagram, href: "#", label: "Instagram" },
  ];

  return (
    <footer id="contact" className="bg-foreground text-background">
      <div className="container mx-auto px-3 sm:px-4 py-10 sm:py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-2 lg:col-span-1 text-center md:text-left">
            <a href="#home" className="inline-flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <img src={logo} alt="English Station Long Thành Logo" className="w-10 sm:w-12 h-10 sm:h-12 rounded-full" />
              <span className="text-lg sm:text-xl font-bold">English Station Long Thành</span>
            </a>
            <p className="text-background/70 mb-2 font-semibold italic text-sm sm:text-base">"Real Quality"</p>
            <p className="text-background/70 mb-4 sm:mb-6 text-xs sm:text-sm max-w-xs mx-auto md:mx-0">
              Đồng hành cùng bạn trên hành trình chinh phục tiếng Anh. Học mọi lúc, mọi nơi.
            </p>
            <div className="flex gap-2 sm:gap-3 justify-center md:justify-start">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 sm:w-10 h-9 sm:h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 sm:w-5 h-4 sm:h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Liên kết nhanh</h4>
            <ul className="space-y-2 sm:space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors text-xs sm:text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div className="text-center md:text-left">
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Khóa học</h4>
            <ul className="space-y-2 sm:space-y-3">
              {courses.map((course, index) => (
                <li key={index}>
                  <a
                    href={course.href}
                    className="text-background/70 hover:text-background transition-colors text-xs sm:text-sm"
                  >
                    {course.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-2 lg:col-span-1 text-center md:text-left">
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Liên hệ</h4>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-2 sm:gap-3 justify-center md:justify-start">
                <MapPin className="w-4 sm:w-5 h-4 sm:h-5 shrink-0 mt-0.5 text-primary" />
                <span className="text-background/70 text-xs sm:text-sm text-left">
                  Hẻm 330 tổ 18 ấp Văn Hải, Xã Long Thành, Tỉnh Đồng Nai, Việt Nam
                </span>
              </li>
              <li className="flex items-center gap-2 sm:gap-3 justify-center md:justify-start">
                <Phone className="w-4 sm:w-5 h-4 sm:h-5 shrink-0 text-primary" />
                <a
                  href="tel:090 863 3990"
                  className="text-background/70 hover:text-background transition-colors text-xs sm:text-sm"
                >
                  090 863 3990
                </a>
              </li>
              <li className="flex items-center gap-2 sm:gap-3 justify-center md:justify-start">
                <Mail className="w-4 sm:w-5 h-4 sm:h-5 shrink-0 text-primary" />
                <a
                  href="mailto:anhngustation@gmail.com"
                  className="text-background/70 hover:text-background transition-colors text-xs sm:text-sm break-all"
                >
                  anhngustation@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/10 mt-8 sm:mt-12 pt-6 sm:pt-8 text-center text-background/50 text-xs sm:text-sm">
          <p>© 2026 English Station Long Thành. </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
