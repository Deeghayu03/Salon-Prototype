import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { MessageSquare } from "lucide-react";

const buttons = [
  {
    label: "WhatsApp",
    href: "#", // TODO: add real WhatsApp link, e.g. https://wa.me/94778901234
    icon: <FaWhatsapp size={22} />,
    bg: "bg-green-500 hover:bg-green-600",
    shadow: "shadow-green-200",
  },
  {
    label: "Instagram",
    href: "#", // TODO: add real Instagram profile URL
    icon: <FaInstagram size={22} />,
    bg: "bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 hover:from-purple-600 hover:via-pink-600 hover:to-orange-500",
    shadow: "shadow-pink-200",
  },
  {
    label: "Message",
    href: "#", // TODO: add real messaging link or mailto
    icon: <MessageSquare size={22} />,
    bg: "bg-blue-500 hover:bg-blue-600",
    shadow: "shadow-blue-200",
  },
];

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-5 z-50 flex flex-col gap-3">
      {buttons.map(({ label, href, icon, bg, shadow }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          className={`w-12 h-12 rounded-full ${bg} text-white flex items-center justify-center shadow-lg ${shadow} transition-transform duration-200 hover:scale-110 active:scale-95`}
        >
          {icon}
        </a>
      ))}
    </div>
  );
}
