export type Service = { title: string; icon: string; items: string[] };
export type Item = { title: string; text: string };

export const NAV = [
  ["About", "#about"], ["Services", "#services"], ["Why Me", "#why"],
  ["Process", "#process"], ["Stack", "#stack"], ["Contact", "#contact"],
] as const;

export const MARQUEE = ["Websites", "E-commerce", "Mobile apps", "Custom CMS", "Web apps", "Hosting & domains"];

export const HIGHLIGHTS: [string, string][] = [
  ["3+", "Years of Experience"], ["◐", "Web & Mobile Development"], ["◧", "Frontend-Focused Development"],
  ["▣", "Custom CMS Solutions"], ["⇆", "Responsive & User-Friendly Design"],
];

export const SERVICES: Service[] = [
  { title: "Domain & Web Hosting", icon: "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
    items: ["Domain registration", "Reliable hosting solutions", "SSL certificates", "Website deployment", "Website maintenance and support"] },
  { title: "Landing Pages & Business Websites", icon: "M3 5h18v14H3zM3 9h18M7 13h6M7 16h4",
    items: ["Professional business websites", "Personal and portfolio websites", "Landing pages for marketing campaigns", "Responsive and mobile-friendly designs", "SEO-friendly structure"] },
  { title: "E-Commerce Development", icon: "M3 4h2l2.5 11h10L20 7H6M9 20a1 1 0 100-2 1 1 0 000 2zM17 20a1 1 0 100-2 1 1 0 000 2z",
    items: ["Custom online stores", "WooCommerce development", "Product and category management", "Shopping carts and checkout", "Payment gateway integration", "Order management"] },
  { title: "Custom Web Applications", icon: "M4 4h16v12H4zM8 20h8M12 16v4M8 10l2 2-2 2M13 14h3",
    items: ["Interactive web applications", "Custom dashboards", "Booking and reservation systems", "Business management platforms", "API integrations"] },
  { title: "Mobile Application Development", icon: "M8 2h8a2 2 0 012 2v16a2 2 0 01-2 2H8a2 2 0 01-2-2V4a2 2 0 012-2zM11 19h2",
    items: ["iOS and Android applications", "React Native development", "Modern mobile interfaces", "API and backend integration"] },
  { title: "Custom CMS Development", icon: "M4 4h16v16H4zM4 9h16M9 9v11M13 13h4M13 16h3",
    items: ["Custom content management systems", "WordPress websites", "Custom WordPress plugins", "Admin dashboards", "Dynamic content management", "Custom business workflows"] },
];

export const WHY: Item[] = [
  { title: "Design Meets Development", text: "Beautiful interfaces backed by reliable functionality." },
  { title: "Fully Responsive", text: "Optimized experiences across all devices." },
  { title: "Built Around Your Business", text: "Every solution is tailored to your needs." },
  { title: "Easy Content Management", text: "Update your website without needing a developer." },
  { title: "Performance Focused", text: "Clean code, optimized loading, and SEO-friendly structure." },
  { title: "End-to-End Solutions", text: "From domain and hosting to development and deployment." },
];

export const PROCESS: Item[] = [
  { title: "Discover", text: "Understand your business, goals, and requirements." },
  { title: "Design", text: "Create the visual direction and user experience." },
  { title: "Develop", text: "Turn the design into a fully functional product." },
  { title: "Test", text: "Ensure performance, responsiveness, and quality." },
  { title: "Launch", text: "Deploy your website or application and make it live." },
  { title: "Support", text: "Provide updates, maintenance, and ongoing improvements." },
];

export const TECH = ["React.js", "React TypeScript", "React Native", "Laravel", "PHP", "JavaScript", "HTML5", "CSS3",
  "Tailwind CSS", "WordPress", "WooCommerce", "MySQL", "REST APIs", "Figma", "Framer", "GitHub", "Capacitor"];

export const CONTACT = { email: "Nancyh.developer@gmail.com", wa: "96170629019", waLabel: "+961 70 629 019" };
export const PROJECT_TYPES = ["Business website / landing page", "E-commerce store", "Custom web application",
  "Mobile application", "Custom CMS / WordPress", "Domain & hosting", "Something else"];
export const BUDGETS = ["Under $500", "$500 – $1,500", "$1,500 – $5,000", "$5,000+", "Not sure yet"];
