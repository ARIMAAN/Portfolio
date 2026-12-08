export const education = [
  {
    degree: "M.Tech, Computer Science and Engineering",
    school: "Shiv Nadar University Chennai",
    period: "2026–Present",
  },
  {
    degree: "B.E., Computer Science and Engineering",
    school: "Sri Venkateswara College of Engineering",
    period: "2021–2025",
    grade: "8.2/10",
  },
];

export const skillCategories = [
  {
    id: "security",
    name: "Security & Offensive Security",
    levels: [
      {
        name: "Intermediate",
        skills: ["Ethical Hacking", "Penetration Testing", "Vulnerability Assessment", "Network Reconnaissance & Enumeration", "Network Traffic Analysis", "CTF Challenges"],
      },
      { name: "Basic", skills: ["Privilege Escalation", "Digital Forensics", "OSINT"] },
    ],
  },
  {
    id: "tools",
    name: "Security Tools",
    levels: [
      { name: "Intermediate", skills: ["Kali Linux", "Nmap", "Burp Suite", "Wireshark", "Hydra", "John the Ripper"] },
      { name: "Basic", skills: ["Metasploit", "Nessus", "CloudEnum"] },
    ],
  },
  {
    id: "programming",
    name: "Programming & Systems",
    levels: [
      { name: "Intermediate", skills: ["C", "C++", "Python", "Linux"] },
      { name: "Basic", skills: ["Bash Scripting", "Java", "Assembly Language", "Low-Level System Analysis"] },
    ],
  },
  {
    id: "cloud",
    name: "Cloud & Infrastructure",
    levels: [
      { name: "Basic", skills: ["AWS", "Azure", "GCP", "IAM Fundamentals", "Cloud Security Fundamentals"] },
    ],
  },
  {
    id: "development",
    name: "Software Development",
    levels: [
      { name: "Intermediate", skills: ["C#", "ASP.NET", "ADO.NET", "SQL", "Microsoft SQL Server"] },
      { name: "Basic", skills: ["JavaScript", "Full-Stack Development"] },
    ],
  },
] as const;

export const experience = {
  title: "Software Engineer Trainee",
  company: "Novac Technology Solutions Pvt. Ltd.",
  period: "2025–2026",
  description: "Developed and supported enterprise applications and backend APIs. Helped debug, test, and deploy applications with the engineering team.",
  stack: ["C#", "ASP.NET", "ADO.NET", "SQL Server", "IIS"],
};

export const certificationCategories = [
  "red-teaming",
  "penetration-testing",
  "application-security",
  "governance",
  "cloud",
  "other",
] as const;

export type CertificationCategory = typeof certificationCategories[number];

export interface Certification {
  name: string;
  issuer: string;
  brand: "google" | "eu-cyber-academy" | "tryhackme" | "udemy" | "cyberwarfare-labs";
  category: CertificationCategory;
  relatedCategories?: CertificationCategory[];
  year: number;
  detail?: string;
  link: string;
}

const tryHackMeCertifications = [
  {
    name: "Advent of Cyber 2025",
    issuer: "TryHackMe",
    brand: "tryhackme",
    category: "other",
    relatedCategories: ["application-security"],
    year: 2025,
    detail: "Daily labs in log analysis, malware analysis, OSINT, and web security.",
    link: "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-V34PWRYZIN.pdf",
  },
  {
    name: "Cybersecurity 101",
    issuer: "TryHackMe",
    brand: "tryhackme",
    category: "penetration-testing",
    year: 2025,
    detail: "Hands-on training in networking, Linux, cryptography, and security fundamentals.",
    link: "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-0DA010RI7S.pdf",
  },
] satisfies Certification[];

const certificationRecords: Certification[] = [
  {
    name: "Multi-Cloud Red Team Analyst (MCRTA)",
    issuer: "CyberWarFare Labs",
    brand: "cyberwarfare-labs",
    category: "red-teaming",
    relatedCategories: ["cloud"],
    year: 2026,
    detail: "Hands-on security assessment across cloud environments.",
    link: "https://labs.cyberwarfare.live/credential/achievement/6ac39e765993d8c9281ccd5b",
  },
  {
    name: "Certified SME Cyber Security Officer",
    issuer: "EU Cyber Academy",
    brand: "eu-cyber-academy",
    category: "governance",
    year: 2026,
    detail: "Cybersecurity governance and risk management for small and medium-sized businesses.",
    link: "https://community.icttf.org/certificate_v2/64d27672fd3cdf761404c8c5/user/693f9a52d453aece7e093e57",
  },
  {
    name: "Certified Ransomware Protection Officer (CRPO)",
    issuer: "EU Cyber Academy",
    brand: "eu-cyber-academy",
    category: "governance",
    year: 2026,
    detail: "Ransomware preparedness, incident response, and organizational resilience.",
    link: "https://mycourse.app/DU9XxsBGNNhe5m0zD",
  },
  ...tryHackMeCertifications,
  {
    name: "Foundations of Cybersecurity",
    issuer: "Google · Coursera",
    brand: "google",
    category: "other",
    year: 2024,
    detail: "Core security principles, frameworks, ethics, and analyst tools.",
    link: "https://www.coursera.org/account/accomplishments/verify/KJ3L4WDUV947",
  },
  {
    name: "Play It Safe: Manage Security Risks",
    issuer: "Google · Coursera",
    brand: "google",
    category: "governance",
    year: 2024,
    detail: "Security controls, risk management frameworks, and auditing.",
    link: "https://www.coursera.org/account/accomplishments/verify/WM66P7MPQF5N",
  },
  {
    name: "Connect and Protect: Networks and Network Security",
    issuer: "Google · Coursera",
    brand: "google",
    category: "other",
    year: 2024,
    detail: "Network architecture, protocols, firewalls, and network hardening.",
    link: "https://www.coursera.org/account/accomplishments/verify/3QWHUB522PDG",
  },
  {
    name: "Tools of the Trade: Linux and SQL",
    issuer: "Google · Coursera",
    brand: "google",
    category: "other",
    year: 2024,
    detail: "Linux command-line tools and SQL queries for security analysis.",
    link: "https://www.coursera.org/account/accomplishments/verify/9VBXU58JVYVQ",
  },
  {
    name: "Assets, Threats, and Vulnerabilities",
    issuer: "Google · Coursera",
    brand: "google",
    category: "penetration-testing",
    year: 2024,
    detail: "Asset classification, threat modeling, and vulnerability assessment.",
    link: "https://www.coursera.org/account/accomplishments/verify/J4U7J5AHA3Z9",
  },
  {
    name: "Sound the Alarm: Detection and Response",
    issuer: "Google · Coursera",
    brand: "google",
    category: "governance",
    year: 2024,
    detail: "Security monitoring, SIEM tools, and the incident response lifecycle.",
    link: "https://www.coursera.org/account/accomplishments/verify/EB57HCUFKCHC",
  },
  {
    name: "Automate Cybersecurity Tasks with Python",
    issuer: "Google · Coursera",
    brand: "google",
    category: "other",
    year: 2024,
    detail: "Python scripting, log parsing, and file handling for security work.",
    link: "https://www.coursera.org/account/accomplishments/verify/XTPWP38UJXUN",
  },
  {
    name: "Put It to Work: Prepare for Cybersecurity Jobs",
    issuer: "Google · Coursera",
    brand: "google",
    category: "other",
    year: 2024,
    detail: "Incident escalation, communication, and preparation for security analyst roles.",
    link: "https://www.coursera.org/account/accomplishments/verify/TLWGC2AVJ8UR",
  },
  {
    name: "Python & Ethical Hacking from Scratch",
    issuer: "zSecurity · Udemy",
    brand: "udemy",
    category: "penetration-testing",
    year: 2023,
    detail: "Python programming and security testing in a controlled lab environment.",
    link: "https://udemy-certificate.s3.amazonaws.com/image/UC-b9622ea7-84e8-4460-94d2-4b7405b7c835.jpg",
  },
  {
    name: "The Complete Full-Stack Web Development Bootcamp",
    issuer: "Udemy",
    brand: "udemy",
    category: "other",
    year: 2024,
    detail: "Full-stack application development, APIs, and relational databases.",
    link: "https://udemy-certificate.s3.amazonaws.com/image/UC-3c204a27-bb26-4dba-b5d5-72a5c04100f8.jpg",
  },
];

export const certifications = certificationRecords
  .filter(({ link }) => link.trim() !== "")
  .sort((first, second) => second.year - first.year);

export const achievements = [
  { title: "1st place, SRIT CTF", detail: "Capture the Flag competition" },
  { title: "Hackathon judge, iCube 5.0", detail: "SVCE · February 2026" },
  { title: "Vice President, Compete to Compute Club", detail: "Organized technical events and cybersecurity workshops" },
];

export const researchInterests = [
  "Cloud security",
  "Reverse engineering",
  "Program analysis",
  "Systems software",
  "Secure software design",
];
