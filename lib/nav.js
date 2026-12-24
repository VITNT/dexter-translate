export const navLinks = [
  { label: "Home", href: "/", page: "home" },
  { label: "Translate", href: "/translate", page: "translate" },
  {
    label: "Learn",
    page: "learn",
    items: [
      { label: "ASL dictionary", href: "/learn?lang=asl" },
      { label: "CSL dictionary", href: "/learn?lang=csl" }
    ]
  },
  { label: "AAC", href: "https://dexter-aac.vercel.app/", external: true },
  {
    label: "Help this project",
    href: "https://docs.google.com/forms/d/e/1FAIpQLSeginwucHQWlaufaGt2TOjiV4JEK8VXuwNPVH7FSOCcGOCCew/viewform",
    external: true
  }
];
