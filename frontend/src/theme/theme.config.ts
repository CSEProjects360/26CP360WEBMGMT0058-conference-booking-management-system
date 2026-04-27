export type ThemeConfig = {
  projectName: string;
  displayName: string;
  domain: string;
  designTemplateId?: string;
  designTemplateName?: string;
  style: string;
  styleDescription?: string;
  colors: Record<string, string>;
  radius: string;
  density: string;
  vector: string;
  vectorFamily?: string;
  illustration?: {
    title: string;
    motifs: string[];
  };
  sidebarVariant: string;
  cardStyle: string;
  layout?: Record<string, string>;
};

export const themeConfig: ThemeConfig = {
  "projectName": "conference-booking-management-system",
  "displayName": "Conference Booking",
  "domain": "booking-conference-booking",
  "designTemplateId": "booking-process-board",
  "designTemplateName": "Conference Booking Process Board",
  "style": "booking-major-project",
  "styleDescription": "Conference Booking layout with booking-dashboard visuals and domain-specific controls.",
  "colors": {
    "primary": "#be123c",
    "accent": "#0ea5e9",
    "background": "#fff1f2",
    "surface": "#ffffff",
    "muted": "#ffe4e6",
    "text": "#111827"
  },
  "radius": "10px",
  "density": "comfortable",
  "vector": "booking-dashboard",
  "vectorFamily": "booking-conference-booking",
  "illustration": {
    "title": "Conference Booking visual",
    "motifs": [
      "Conference Booking Customers",
      "Conference Booking Slots",
      "Conference Bookings",
      "Conference Booking Payments"
    ]
  },
  "sidebarVariant": "process-board",
  "cardStyle": "insight-panel",
  "layout": {
    "variant": "process-board"
  }
};
