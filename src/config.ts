// Update SITE_URL and the Sitemap URL in public/robots.txt together when the real domain is known.
export const SITE_URL = "https://shanthiniketan-school.vercel.app";

export const SCHOOL_NAME = "Shanthiniketan Public School";
export const SCHOOL_TAGLINE = "Learning Today, Leading Tomorrow!";
export const SCHOOL_ADDRESS =
  "Anjuricamp, Near Sriram Nagar, Gangavathi Taluk, Koppal District, Karnataka, India - 583282";

export const SCHOOL_ESTABLISHED = "2011-12";
export const SCHOOL_STUDENTS_COUNT = 450;
export const SCHOOL_CLASSES = "Nursery to Class 10";
export const SCHOOL_BOARD =
  "Karnataka State Board (follows CBSE and ICSE curriculum textbooks)";
export const SCHOOL_MEDIUM = "English";
export const SCHOOL_UDISE_CODE = "29070211212";
export const SCHOOL_TIMINGS = "Monday to Saturday, 9:00 AM to 5:00 PM";

export const OFFICE_PHONE = "8073371992";
export const PRINCIPAL_WHATSAPP = "8971752707";
export const PRINCIPAL_WHATSAPP_URL = "https://wa.me/918971752707";

export const INSTAGRAM_URL = "https://www.instagram.com/shanthinikethanlearn";
export const SCHOOLCHIMES_APP_URL =
  "https://play.google.com/store/apps/details?id=com.vs.schoolmessenger";

export const MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3845.975397687634!2d76.52890707364071!3d15.431879156187618!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb78186a5e0e155%3A0x319619ff38d54ff4!2sShantiniketan%20public%20school!5e0!3m2!1sen!2sin!4v1796636261210!5m2!1sen!2sin";
export const MAPS_SHARE_URL = "https://share.google/ZFuqXEUUeF0RIHeWd";

export const SCHOOL_INFO = {
  en: {
    name: SCHOOL_NAME,
    tagline: SCHOOL_TAGLINE,
    address: SCHOOL_ADDRESS,
    timings: SCHOOL_TIMINGS,
  },
  kn: {
    name: "ಶಾಂತಿನಿಕೇತನ ಪಬ್ಲಿಕ್ ಸ್ಕೂಲ್",
    tagline: "ಇಂದು ಕಲಿಯೋಣ, ನಾಳೆ ಮುನ್ನಡೆಸೋಣ!",
    address:
      "ಅಂಜೂರಿಕ್ಯಾಂಪ್, ಶ್ರೀರಾಮನಗರದ ಹತ್ತಿರ, ಗಂಗಾವತಿ ತಾಲ್ಲೂಕು, ಕೊಪ್ಪಳ ಜಿಲ್ಲೆ, ಕರ್ನಾಟಕ - 583282",
    timings: "ಸೋಮವಾರದಿಂದ ಶನಿವಾರ, ಬೆಳಿಗ್ಗೆ 9:00 ರಿಂದ ಸಂಜೆ 5:00",
  },
} as const;
