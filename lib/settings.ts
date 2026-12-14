
export type SiteSettings = {
  companyName: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  website: string;
  linkedin: string;
  instagram: string;
  facebook: string;
  footerDescription: string;
  copyrightText: string;
  seoTitle: string;
  metaDescription: string;
  ogImage: string;
};

export const defaultSettings: SiteSettings = {
  companyName: "Agrosyne Global Commodity Pvt Ltd",

  tagline: "Global Commodity Trading & Supply",

  email: "info@agrosyne.com",

  phone: "+91 82904 45442",

  address:
    "Plot No. 3, Park House, Infront of Akashwani, MI Road, Jaipur, Rajasthan 302001, India",

  website: "https://www.agrosyne.com",

  linkedin: "https://www.linkedin.com/company/agrosyne-global-commodity/",
  instagram: "https://www.instagram.com/agrosyneglobal",
  facebook: "https://www.facebook.com/agrosyne",

  footerDescription:
    "Agrosyne Global Commodity Pvt Ltd is an international commodity trading company focused on agriculture, fertilizers, metals and scrap, and oil and gas.",

  copyrightText:
    "© 2026 Agrosyne Global Commodity Pvt Ltd. All rights reserved.",

  seoTitle:
    "Agrosyne | Agri, Fertilizer, Metals & Energy Commodity Trading",

  metaDescription:
    "Jaipur based commodity trader: agriculture, fertilizers, metals & scrap, and oil & gas. Sourcing, trade documentation and shipping support for global buyers.",

  ogImage: "/og-image.jpg",
};

/*
 * Temporary settings storage.
 * Existing storage implementation retained.
 */

let settings: SiteSettings = {
  ...defaultSettings,
};

export function getSettings(): SiteSettings {
  return settings;
}

export function updateSettings(
  newSettings: Partial<SiteSettings>
): SiteSettings {
  settings = {
    ...settings,
    ...newSettings,
  };

  return settings;
}
