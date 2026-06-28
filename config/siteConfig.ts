import {
  Award,
  BriefcaseBusiness,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Gift,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Salad,
  Sparkles,
  Utensils,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type IconItem = {
  title: string;
  description?: string;
  icon: LucideIcon;
};

export type MenuCategory = {
  title: string;
  image: string;
  tags: string[];
};

export type GalleryImage = {
  title: string;
  category: "Events" | "Corporate" | "Food" | "Desserts" | "Beverages";
  image: string;
};

export const siteConfig = {
  brandName: "CSC Catering Services",
  shortName: "CSC",
  phoneNumber: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsappNumber: "91XXXXXXXXXX",
  whatsappMessage: "Hi CSC Catering Services, I would like to enquire about catering for an event.",
  email: "hello@csccateringservices.com",
  location: "Bengaluru, Karnataka, India",
  businessHours: "Mon - Sun: 8:00 AM - 10:00 PM",
  heroImage: "/assets/csc-hero-buffet.png",
  socialLinks: {
    facebook: "#",
    instagram: "#",
    youtube: "#",
    whatsapp: "#",
  },
  navItems: [
    ["Home", "home"],
    ["About Us", "about"],
    ["Services", "services"],
    ["Menus", "menus"],
    ["Gallery", "gallery"],
    ["Testimonials", "testimonials"],
    ["FAQ", "faq"],
    ["Contact", "contact"],
  ] as const,
  heroBadges: ["Hygienic Preparation", "Custom Menus", "On-Time Service", "Veg & Non-Veg Options"],
  heroStats: [
    { value: "500", label: "Events Served", icon: Award },
    { value: "200", label: "Corporate Clients", icon: BriefcaseBusiness },
    { value: "10", label: "Years Experience", icon: Clock },
    { value: "1000", label: "Happy Clients", icon: HeartHandshake },
  ],
  trustItems: [
    { title: "Fresh & Hygienic Food", icon: Salad },
    { title: "Custom Menu Planning", icon: Sparkles },
    { title: "Corporate & Event Expertise", icon: BriefcaseBusiness },
    { title: "On-Time Service", icon: Clock },
    { title: "Veg & Non-Veg Options", icon: CheckCircle2 },
  ] satisfies IconItem[],
  aboutChips: [
    { title: "Premium Ingredients", icon: Salad },
    { title: "Clean Preparation", icon: CheckCircle2 },
    { title: "Professional Service", icon: Award },
    { title: "Customized Menus", icon: Sparkles },
  ] satisfies IconItem[],
  aboutStats: [
    { value: "500", label: "Events Served", icon: Award },
    { value: "250", label: "Custom Menus", icon: Sparkles },
    { value: "200", label: "Corporate Clients", icon: BriefcaseBusiness },
    { value: "1000", label: "Happy Clients", icon: HeartHandshake },
  ],
  services: [
    {
      title: "Corporate Catering",
      description: "Professional catering for office meetings, conferences, team lunches, product launches, and corporate events.",
      icon: BriefcaseBusiness,
    },
    {
      title: "Event Catering",
      description: "Complete catering support for birthdays, anniversaries, private parties, and family celebrations.",
      icon: Gift,
    },
    {
      title: "Wedding & Reception Catering",
      description: "Elegant menu planning and flawless service for weddings, receptions, and large gatherings.",
      icon: HeartHandshake,
    },
    {
      title: "Housewarming & Pooja Catering",
      description: "Traditional and homely food options for griha pravesh, pooja, and religious functions.",
      icon: Sparkles,
    },
    {
      title: "Bulk Food Orders",
      description: "Freshly prepared bulk food for offices, institutions, events, canteens, and group requirements.",
      icon: Utensils,
    },
    {
      title: "Custom Menu Planning",
      description: "Choose from Indian, South Indian, North Indian, Chinese, Continental, snacks, desserts, beverages, and more.",
      icon: Salad,
    },
  ] satisfies IconItem[],
  menuCategories: [
    {
      title: "South Indian",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=80",
      tags: ["Veg", "Non-Veg"],
    },
    {
      title: "North Indian",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
      tags: ["Veg", "Non-Veg"],
    },
    {
      title: "Traditional Indian",
      image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=900&q=80",
      tags: ["Veg", "Non-Veg"],
    },
    {
      title: "Chinese & Continental",
      image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=80",
      tags: ["Veg", "Non-Veg"],
    },
    {
      title: "Starters & Snacks",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",
      tags: ["Veg", "Non-Veg"],
    },
    {
      title: "Desserts & Beverages",
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
      tags: ["Veg", "Non-Veg"],
    },
  ] satisfies MenuCategory[],
  galleryImages: [
    { title: "Buffet Setup", category: "Events", image: "/assets/csc-hero-buffet.png" },
    {
      title: "Event Hall Catering",
      category: "Events",
      image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title: "Corporate Food",
      category: "Corporate",
      image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title: "Indian Food",
      category: "Food",
      image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title: "Beverages",
      category: "Beverages",
      image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title: "Desserts",
      category: "Desserts",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=85",
    },
  ] satisfies GalleryImage[],
  testimonials: [
    {
      quote: "Excellent food, beautiful presentation, and super professional team. CSC made our event truly memorable.",
      name: "Rakesh Sharma",
      role: "Corporate Client",
    },
    {
      quote: "The menu was perfectly planned and the service was smooth. Our guests loved the food.",
      name: "Priya Nair",
      role: "Family Function",
    },
    {
      quote: "Great taste, timely delivery, and very neat presentation. Highly recommended for office events.",
      name: "Anil Kumar",
      role: "Event Organizer",
    },
  ],
  faqs: [
    {
      question: "Do you provide catering for corporate events?",
      answer: "Yes, we provide catering for office meetings, corporate events, conferences, team lunches, and business gatherings.",
    },
    {
      question: "Can we customize the menu?",
      answer: "Yes, menus can be customized based on event type, food preference, guest count, and budget.",
    },
    {
      question: "Do you provide veg and non-veg food?",
      answer: "Yes, we can provide veg, non-veg, or mixed menu options based on your requirement.",
    },
    {
      question: "How early should we book catering?",
      answer: "It is best to enquire as early as possible so the menu, date, and guest count can be planned properly.",
    },
    {
      question: "Do you handle bulk food orders?",
      answer: "Yes, we accept bulk food orders for offices, institutions, events, and group requirements.",
    },
  ],
  contactIcons: {
    phone: Phone,
    whatsapp: MessageCircle,
    email: Mail,
    location: MapPin,
    hours: CalendarCheck,
  },
};

export const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;
