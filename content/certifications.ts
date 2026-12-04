type Certification = {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
};

export const certifications: Certification[] = [
  {
    title: "IT Specialist – Python",
    issuer: "Certiport, a Pearson VUE business",
    date: "Feb 2025",
  },
  {
    title: "Cisco Certified Support Technician Networking",
    issuer: "Cisco",
    date: "Feb 2025",
  },
  {
    title: "IT Specialist – Databases",
    issuer: "Certiport, a Pearson VUE business",
    date: "Nov 2024",
  },
  // TODO: Add verification URLs and new certifications when available.
];
