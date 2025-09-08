import {
  FaFacebookF,
  FaTwitter,
  FaRedditAlien,
  FaLinkedinIn,
  FaPinterestP,
  FaWhatsapp,
  FaTelegramPlane,
} from "react-icons/fa";
import { SiThreads } from "react-icons/si";

const SocialShare = () => {
  const url = "https://www.truthordrink.pro/";
  const title = "Play Truth or Drink online with friends! 🍻";
  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
    reddit: `https://www.reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    pinterest: `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&description=${encodeURIComponent(title)}`,
    whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(title)}%20${encodeURIComponent(url)}`,
    threads: `https://www.threads.net/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
    telegram: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  };

  const icons = [
    { icon: <FaFacebookF />, link: shareLinks.facebook, color: "bg-blue-600" },
    { icon: <FaTwitter />, link: shareLinks.twitter, color: "bg-sky-400" },
    { icon: <FaRedditAlien />, link: shareLinks.reddit, color: "bg-orange-500" },
    { icon: <FaLinkedinIn />, link: shareLinks.linkedin, color: "bg-sky-700" },
    { icon: <FaPinterestP />, link: shareLinks.pinterest, color: "bg-red-600" },
    { icon: <FaWhatsapp />, link: shareLinks.whatsapp, color: "bg-green-500" },
    { icon: <SiThreads />, link: shareLinks.threads, color: "bg-black" },
    { icon: <FaTelegramPlane />, link: shareLinks.telegram, color: "bg-sky-500" },
  ];

  return (
    <>
      {/* Desktop (left vertical bar) */}
      <div
        className="
          fixed left-0 top-1/2 -translate-y-1/2 flex flex-col z-50
          hidden md:flex
        "
      >
        {icons.map((item, idx) => (
          <a
            key={idx}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`${item.color} text-white p-3 flex items-center justify-center hover:opacity-80 transition`}
          >
            {item.icon}
          </a>
        ))}
      </div>

      {/* Mobile (bottom horizontal bar) */}
      <div
        className="
          fixed bottom-0 left-0 right-0 flex z-50
          md:hidden
        "
      >
        {icons.map((item, idx) => (
          <a
            key={idx}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`${item.color} flex-1 text-white p-3 flex items-center justify-center hover:opacity-80 transition`}
          >
            {item.icon}
          </a>
        ))}
      </div>
    </>
  );
};

export default SocialShare;
