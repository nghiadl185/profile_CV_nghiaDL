
import { CVData } from './types';

export const CV_DATA: CVData = {
  profile: {
    name: "Dinh Lam Nghia",
    title: "Intern Flutter Developer",
    email: "dlnghia.1805@gmail.com",
    phone: "0386 002 562",
    location: "Da Nang, Viet Nam",
    summary: "Seeking an internship opportunity where I can apply my software development skills, gain hands-on experience in real-world projects, and grow as a software engineer.",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nghia",
    pdfUrl: "#",
    socials: [
      { platform: "GitHub", url: "https://github.com/nghiad185" },
      { platform: "LinkedIn", url: "https://linkedin.com/in/nghiad185" }
    ]
  },
  experience: [
    {
      id: "exp-1",
      company: "Japanese Client Projects",
      position: "Software Engineering Intern",
      period: "09/2025 - 12/2025",
      description: "Roles: UI Developer / Automation Tester\n\n1. Device Application Project – Japanese Client\nRole: UI Developer\n- Participated in upgrading and refactoring the User Interface (UI) of existing systems to improve maintainability and user experience.\n- Developed UI for new features based on business requirements from Japanese clients.\n- Coordinated with the team to ensure UI compliance with design, coding conventions, and project quality requirements.\n- Proactively modified and optimized legacy UI code to reduce complexity and increase reusability.\nApplied Skills: UI Development, Code Refactoring, Working with Japanese client requirements.\n\n2. Rescue Web Project – Japanese Client\nRole: Automation Tester\n- Built a UI Automation Test system using Playwright:\n- Designed test flows and wrote common reusable functions.\n- Implemented and coded UI test cases based on actual business flows.\n- Performed API Performance Testing using JMeter:\n- Built and implemented test flows according to Lead and client requirements.\n- Tested system performance, ensuring load requirements and stability were met.\n- Worked directly with requirement documents and feedback from Japanese clients.\nApplied Skills: Playwright, UI Automation Testing, JMeter, API Performance Testing, Test Flow Design.",
      order: 1
    }
  ],
  education: [
    {
      id: "edu-1",
      school: "Vietnam – Korea University of Information & Communication Technology (VKU)",
      degree: "Information Technology Engineer",
      period: "2020 - 2025",
      description: "GPA 3.0/4.0 | Graduating in 2025. Focused on Software Engineering and Mobile Development.",
      order: 1
    }
  ],
  skills: [
    { id: "sk-dart", name: "Dart", category: "Technical", level: 4 },
    { id: "sk-ts", name: "TypeScript", category: "Technical", level: 4 },
    { id: "sk-js", name: "JavaScript", category: "Technical", level: 4 },
    { id: "sk-py", name: "Python", category: "Technical", level: 3 },
    { id: "sk-cs", name: "C#", category: "Technical", level: 3 },
    { id: "sk-java", name: "Java", category: "Technical", level: 4 },
    { id: "sk-dotnet", name: ".NET", category: "Technical", level: 3 },
    { id: "sk-flutter", name: "Flutter", category: "Technical", level: 4 },
    { id: "sk-spring", name: "Spring MVC", category: "Technical", level: 4 },
    { id: "sk-rn", name: "React Native", category: "Technical", level: 3 },
    { id: "sk-mysql", name: "MySQL", category: "Technical", level: 4 },
    { id: "sk-sql", name: "SQL Server", category: "Technical", level: 4 },
    { id: "sk-fb", name: "Firebase", category: "Technical", level: 4 },
    { id: "sk-playwright", name: "Playwright", category: "Technical", level: 4 },
    { id: "sk-jmeter", name: "JMeter", category: "Technical", level: 4 },
    { id: "sk-git", name: "Git", category: "Tools", level: 5 },
    { id: "sk-gh-actions", name: "GitHub Actions", category: "Tools", level: 4 },
    { id: "sk-postman", name: "Postman", category: "Tools", level: 5 },
    { id: "sk-figma", name: "Figma", category: "Tools", level: 3 },
    { id: "sk-vscode", name: "VS Code", category: "Tools", level: 5 },
    { id: "sk-tw", name: "Strong teamwork & collaboration", category: "Soft", level: 5 },
    { id: "sk-ps", name: "Critical thinking & problem-solving", category: "Soft", level: 4 },
    { id: "sk-tm", name: "Time management & task prioritization", category: "Soft", level: 4 },
    { id: "sk-en", name: "Effective communication (English)", category: "Soft", level: 3 }
  ],
  projects: [
    {
      id: "pj-1",
      title: "Smart Parking System",
      description: "Role: Mobile App Developer (Personal)\nTech: Flutter, Python, MySQL, Firebase, YOLOv5\nHighlights: Designed interfaces; developed RESTful APIs; implemented license plate recognition (95% accuracy).",
      imageUrl: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&q=80&w=800",
      link: "https://github.com/nghiad185/vehicle_identification",
      tags: ["Flutter", "YOLOv5", "Firebase"]
    },
    {
      id: "pj-2",
      title: "Pet Health Tracker",
      description: "Role: Web Developer (Team)\nTech: Java Spring MVC, SQL Server\nHighlights: Developed vaccination scheduling, pet profiles & appointment features; streamlined user flows.",
      imageUrl: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=800",
      link: "https://github.com/nghiad185/petvaccine",
      tags: ["Spring MVC", "SQL Server"]
    },
    {
      id: "pj-3",
      title: "Human Resource Management",
      description: "Role: Desktop App Developer (Personal)\nTech: C#, DevExpress, SQL Server\nHighlights: Implemented modules for employee and salary management; built using 3-layer architecture.",
      imageUrl: "https://images.unsplash.com/photo-1454165833767-027ffea9e778?auto=format&fit=crop&q=80&w=800",
      link: "https://github.com/nghiad185/QuanLyNhanSu_Cs",
      tags: ["C#", "DevExpress"]
    },
    {
      id: "pj-4",
      title: "CoffeePOS App",
      description: "Role: Mobile App Developer (Personal)\nTech: Flutter, PHP, MySQL\nHighlights: Built cross-platform app to manage menus, billing, and inventory.",
      imageUrl: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=800",
      link: "https://github.com/nghiad185/Coffee_Chain",
      tags: ["Flutter", "PHP", "MySQL"]
    }
  ],
  certificates: [
    { id: "cert-1", title: "Java Web Advanced Training", issuer: "FPT Software", date: "02/2023", link: "#" }
  ]
};

export const INITIAL_CV_DATA: CVData = CV_DATA;

export const UI_TEXT = {
  en: {
    available: "Available for hire",
    aboutMe: "Objective",
    expertise: "Expertise",
    technicalSkills: "Technical Skills",
    careerPath: "Career Path",
    workExperience: "Work Experience",
    portfolio: "Portfolio",
    featuredProjects: "Projects Experience",
    education: "Education",
    achievements: "Certificates",
    getInTouch: "Get In Touch",
    contactMe: "Contact",
    viewWork: "View Projects",
    contactBtn: "Contact Me",
    skills: "Skills",
    experience: "Experience",
    projects: "Projects"
  },
  vi: {
    available: "Sẵn sàng nhận việc",
    aboutMe: "Mục tiêu",
    expertise: "Chuyên môn",
    technicalSkills: "Kỹ năng Kỹ thuật",
    careerPath: "Lộ trình sự nghiệp",
    workExperience: "KINH NGHIỆM LÀM VIỆC",
    portfolio: "Sản phẩm",
    featuredProjects: "Kinh nghiệm dự án",
    education: "Học vấn",
    achievements: "Chứng chỉ",
    getInTouch: "Liên hệ ngay",
    contactMe: "Liên hệ",
    viewWork: "Xem dự án",
    contactBtn: "Gửi tin nhắn",
    skills: "Kỹ năng",
    experience: "Kinh nghiệm",
    projects: "Dự án"
  }
};
