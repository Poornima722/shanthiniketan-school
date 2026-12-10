export type GalleryCategory =
  | "campus"
  | "events"
  | "achievements"
  | "activities"
  | "staff";

export interface GalleryItem {
  file: string;
  category: GalleryCategory;
  caption: {
    en: string;
    kn: string;
  };
}

export const galleryItems: GalleryItem[] = [
  {
    file: "drone-view",
    category: "campus",
    caption: {
      en: "Aerial view of the campus",
      kn: "ಶಾಲಾ ಆವರಣದ ವೈಮಾನಿಕ ನೋಟ",
    },
  },
  {
    file: "campus",
    category: "campus",
    caption: {
      en: "School building",
      kn: "ಶಾಲಾ ಕಟ್ಟಡ",
    },
  },
  {
    file: "classroom",
    category: "campus",
    caption: {
      en: "Classroom",
      kn: "ತರಗತಿ ಕೊಠಡಿ",
    },
  },
  {
    file: "playground",
    category: "campus",
    caption: {
      en: "Playground",
      kn: "ಆಟದ ಮೈದಾನ",
    },
  },
  {
    file: "rajyotsava",
    category: "events",
    caption: {
      en: "Karnataka Rajyotsava celebration",
      kn: "ಕರ್ನಾಟಕ ರಾಜ್ಯೋತ್ಸವ ಆಚರಣೆ",
    },
  },
  {
    file: "childrens-day",
    category: "events",
    caption: {
      en: "Children's Day celebration",
      kn: "ಮಕ್ಕಳ ದಿನಾಚರಣೆ",
    },
  },
  {
    file: "pratibha-karanji",
    category: "events",
    caption: {
      en: "Cluster-level Prathibha Karanji",
      kn: "ಕ್ಲಸ್ಟರ್ ಮಟ್ಟದ ಪ್ರತಿಭಾ ಕಾರಂಜಿ",
    },
  },
  {
    file: "janmashtami",
    category: "events",
    caption: {
      en: "Krishna Janmashtami celebration",
      kn: "ಕೃಷ್ಣ ಜನ್ಮಾಷ್ಟಮಿ ಆಚರಣೆ",
    },
  },
  {
    file: "dance-1",
    category: "events",
    caption: {
      en: "Cultural dance performance",
      kn: "ಸಾಂಸ್ಕೃತಿಕ ನೃತ್ಯ ಪ್ರದರ್ಶನ",
    },
  },
  {
    file: "dance-2",
    category: "events",
    caption: {
      en: "Students performing a group dance",
      kn: "ವಿದ್ಯಾರ್ಥಿಗಳ ಗುಂಪು ನೃತ್ಯ",
    },
  },
  {
    file: "group-photo",
    category: "events",
    caption: {
      en: "Best wishes to our SSLC students",
      kn: "ನಮ್ಮ ಎಸ್.ಎಸ್.ಎಲ್.ಸಿ. ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಶುಭಾಶಯಗಳು",
    },
  },
  {
    file: "topper",
    category: "achievements",
    caption: {
      en: "Poorvik S, school topper, SSLC 2025-26 (96.8%)",
      kn: "ಪೂರ್ವಿಕ್ ಎಸ್., ಶಾಲಾ ಟಾಪರ್, ಎಸ್.ಎಸ್.ಎಲ್.ಸಿ. 2025-26 (ಶೇ. 96.8)",
    },
  },
  {
    file: "sslc-results",
    category: "achievements",
    caption: {
      en: "100% SSLC result, 2025-26",
      kn: "100% ಎಸ್.ಎಸ್.ಎಲ್.ಸಿ. ಫಲಿತಾಂಶ 2025-26",
    },
  },
  {
    file: "sslc-banner",
    category: "achievements",
    caption: {
      en: "SSLC 2025-26 result highlights",
      kn: "ಎಸ್.ಎಸ್.ಎಲ್.ಸಿ. 2025-26 ಫಲಿತಾಂಶ ವಿಶೇಷ",
    },
  },
  {
    file: "prize-1",
    category: "achievements",
    caption: {
      en: "Prize distribution",
      kn: "ಬಹುಮಾನ ವಿತರಣೆ",
    },
  },
  {
    file: "assembly-drill",
    category: "activities",
    caption: {
      en: "Morning assembly and drill",
      kn: "ಬೆಳಗಿನ ಪ್ರಾರ್ಥನೆ ಮತ್ತು ಕವಾಯತು",
    },
  },
  {
    file: "activity-1",
    category: "activities",
    caption: {
      en: "Students and teachers together",
      kn: "ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಶಿಕ್ಷಕರು ಒಟ್ಟಾಗಿ",
    },
  },
  {
    file: "activity-2",
    category: "activities",
    caption: {
      en: "Students with a flower rangoli",
      kn: "ಹೂವಿನ ರಂಗೋಲಿಯೊಂದಿಗೆ ವಿದ್ಯಾರ್ಥಿಗಳು",
    },
  },
  {
    file: "activity-3",
    category: "activities",
    caption: {
      en: "School activity",
      kn: "ಶಾಲಾ ಚಟುವಟಿಕೆ",
    },
  },
  {
    file: "activity-4",
    category: "activities",
    caption: {
      en: "Mind game activity in class",
      kn: "ತರಗತಿಯಲ್ಲಿ ಮೈಂಡ್ ಗೇಮ್ ಚಟುವಟಿಕೆ",
    },
  },
  {
    file: "activity-5",
    category: "activities",
    caption: {
      en: "Outdoor activity time",
      kn: "ಹೊರಾಂಗಣ ಚಟುವಟಿಕೆ",
    },
  },
  {
    file: "activity-6",
    category: "activities",
    caption: {
      en: "Student participation",
      kn: "ವಿದ್ಯಾರ್ಥಿಯ ಭಾಗವಹಿಸುವಿಕೆ",
    },
  },
  {
    file: "activity-7",
    category: "activities",
    caption: {
      en: "School programme",
      kn: "ಶಾಲಾ ಕಾರ್ಯಕ್ರಮ",
    },
  },
  {
    file: "staffs",
    category: "staff",
    caption: {
      en: "Teachers and staff of Shanthiniketan Public School",
      kn: "ಶಾಂತಿನಿಕೇತನ ಪಬ್ಲಿಕ್ ಸ್ಕೂಲ್‌ನ ಶಿಕ್ಷಕರು ಮತ್ತು ಸಿಬ್ಬಂದಿ",
    },
  },
  {
    file: "guest-1",
    category: "staff",
    caption: {
      en: "Guests at a school event",
      kn: "ಶಾಲಾ ಕಾರ್ಯಕ್ರಮದಲ್ಲಿ ಅತಿಥಿಗಳು",
    },
  },
  {
    file: "guest-2",
    category: "staff",
    caption: {
      en: "Guests and staff at a school event",
      kn: "ಶಾಲಾ ಕಾರ್ಯಕ್ರಮದಲ್ಲಿ ಅತಿಥಿಗಳು ಮತ್ತು ಸಿಬ್ಬಂದಿ",
    },
  },
];
