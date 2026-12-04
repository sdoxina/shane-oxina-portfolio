type Certification = {
  title: string;
  issuer: string;
  issued: string;
  expires?: string;
  lifetime?: boolean;
  credentialId?: string;
  credentialUrl?: string;
};

const entries: Certification[] = [
  {
    title: "IT Specialist – JavaScript",
    issuer: "Pearson",
    issued: "2026-11",
    credentialId: "a87c6cfd-f421-471f-821e-b03262a27902",
    expires: "2031-11",
  },
  {
    title: "CyberOps Associate",
    issuer: "Cisco",
    issued: "2026-11",
    credentialId: "21b02fa4-324f-4894-a797-91152fc615e8",
  },
  {
    title: "Mastering Common Interview Questions",
    issuer: "LinkedIn",
    issued: "2026-07",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/9fc7b79a1e5f8017276f18f914541de30b4515704e4bd8fd57418576d8af61cc?u=254231458",
  },
  {
    title: "DevNet Associate",
    issuer: "Cisco",
    issued: "2026-04",
    credentialId: "970393c0-444a-477a-8b04-8da828a79935",
  },
  {
    title: "PMI Project Management Ready™",
    issuer: "Project Management Institute",
    issued: "2026-03",
    credentialId: "5ea40b73-e138-48c9-8d1b-4983a93b99f8",
    expires: "2031-03",
  },
  {
    title: "CCNA: Enterprise Networking, Security, and Automation",
    issuer: "Cisco",
    issued: "2025-12",
    credentialId: "2c80df9b-5443-45b1-a8a7-73f43697d2a1",
  },
  {
    title: "Linux Essentials",
    issuer: "Cisco",
    issued: "2025-11",
    credentialId: "6a112937-a29c-4488-8c9b-126d11922615",
  },
  {
    title: "CCNA: Switching, Routing, and Wireless Essentials",
    issuer: "Cisco",
    issued: "2025-09",
    credentialId: "e81b0cc4-aedd-4d88-8ea1-b085b2da9894",
  },
  {
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco",
    issued: "2025-09",
    credentialId: "2bfa07d8-699c-4cbf-8cd5-513b974502b4",
  },
  {
    title: "Cisco Certified Support Technician Networking (CCST Networking)",
    issuer: "Cisco",
    issued: "2025-02",
    credentialId: "9d5c9ca4-3fa0-4372-9b94-95501c1eed8b",
    lifetime: true,
  },
  {
    title: "IT Specialist – Python",
    issuer: "Pearson",
    issued: "2025-02",
    credentialId: "68af4921-6d28-4bca-be1c-48ccdc7709bd",
  },
  {
    title: "IT Specialist – Databases",
    issuer: "Pearson",
    issued: "2024-11",
    credentialId: "7d3c1e95-9547-4493-a37a-a70fa1b2f4ec",
  },
];

export const certifications = entries
  .map(({ credentialUrl, ...credential }) => ({
    ...credential,
    credentialUrl:
      credentialUrl ??
      (credential.credentialId
        ? `https://www.credly.com/badges/${credential.credentialId}/linked_in_profile`
        : undefined),
  }))
  .sort((first, second) => second.issued.localeCompare(first.issued));
