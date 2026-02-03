import { Phone } from "lucide-react";
import zaloIcon from "@/assets/zalo-icon.png";
import messengerIcon from "@/assets/messenger-icon.jpg";

const FloatingContacts = () => {
  const contacts = [
    {
      name: "Messenger",
      icon: <img src={messengerIcon} alt="Messenger" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full" />,
      href: "https://www.facebook.com/share/1AFUhzXqUu/?mibextid=wwXIfr",
      bgColor: "bg-transparent hover:bg-transparent",
      isImage: true,
    },
    {
      name: "Zalo",
      icon: <img src={zaloIcon} alt="Zalo" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full" />,
      href: "https://zalo.me/yourphone",
      bgColor: "bg-transparent hover:bg-transparent",
      isImage: true,
    },
    {
      name: "Điện thoại",
      icon: <Phone className="w-6 h-6" />,
      href: "tel:+84908633990",
      bgColor: "bg-phone hover:bg-phone/90",
    },
  ];

  return (
    <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50 flex flex-col gap-2 sm:gap-3">
      {contacts.map((contact, index) => (
        <a
          key={contact.name}
          href={contact.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`
            ${contact.bgColor}
            ${contact.isImage ? 'w-11 sm:w-14 h-11 sm:h-14' : 'w-11 sm:w-14 h-11 sm:h-14'} rounded-full flex items-center justify-center
            text-white ${contact.isImage ? '' : 'shadow-float'}
            transition-all duration-300
            hover:scale-110 hover:-translate-y-1
            animate-fade-in
            group relative
            overflow-hidden
          `}
          style={{ animationDelay: `${index * 100}ms` }}
          aria-label={contact.name}
        >
          {contact.isImage ? (
            contact.icon
          ) : (
            <span className="[&>svg]:w-5 [&>svg]:h-5 sm:[&>svg]:w-6 sm:[&>svg]:h-6">
              {contact.icon}
            </span>
          )}
          <span className="absolute right-full mr-2 sm:mr-3 px-2 sm:px-3 py-1 sm:py-1.5 bg-card text-foreground text-xs sm:text-sm font-medium rounded-lg shadow-card opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden sm:block">
            {contact.name}
          </span>
        </a>
      ))}
    </div>
  );
};

export default FloatingContacts;
