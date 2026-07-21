import pkg from "@prisma/client";
const { PrismaClient } = pkg;
import bcrypt from "bcryptjs";

import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL?.replace("file:", "") || "./dev.db" });

const prisma = new PrismaClient({ adapter, log: ["query"] });

async function main() {
  const hashedPassword = await bcrypt.hash("admin123", 10);
  
  const admin = await prisma.user.upsert({
    where: { email: "admin@university.edu" },
    update: {},
    create: {
      email: "admin@university.edu",
      password: hashedPassword,
      role: "ADMIN"
    }
  });

  // Departments
  const deptEnglish = await prisma.department.upsert({
    where: { slug: "school-of-english-language" },
    update: {},
    create: {
      name: "School of English Language",
      slug: "school-of-english-language",
      status: "ACTIVE"
    }
  });

  const deptIT = await prisma.department.upsert({
    where: { slug: "school-of-digital-skills-and-it" },
    update: {},
    create: {
      name: "School of Digital Skills & IT",
      slug: "school-of-digital-skills-and-it",
      status: "ACTIVE"
    }
  });

  const deptBusiness = await prisma.department.upsert({
    where: { slug: "school-of-business-management" },
    update: {},
    create: {
      name: "School of Business Management",
      slug: "school-of-business-management",
      status: "ACTIVE"
    }
  });

  const deptHR = await prisma.department.upsert({
    where: { slug: "school-of-human-resources" },
    update: {},
    create: {
      name: "School of Human Resources",
      slug: "school-of-human-resources",
      status: "ACTIVE"
    }
  });

  // Programs

  // English Programs
  await prisma.program.upsert({
    where: { slug: "diploma-in-english" },
    update: {},
    create: {
      title: "Diploma in English Language",
      slug: "diploma-in-english",
      departmentId: deptEnglish.id,
      level: "Diploma",
      duration: "6 Months",
      mode: "Hybrid",
      intake: "January / June",
      summary: "Master the English language with our comprehensive diploma focusing on speaking, writing, and professional communication.",
      description: "Our Diploma in English is designed to develop students' overall language proficiency, with a focus on practical communication skills needed in both academic and professional environments. It is aligned with the Common European Framework of Reference for Languages (CEFR).",
      curriculum: "- Core Grammar & Vocabulary Development\n- Listening and Spoken Communication\n- Written Business Communication\n- Public Speaking and Effective Presentation Skills",
      admissionRequirements: "- Completion of G.C.E. O/L examination\n- Pass in basic English placement test",
      feesAndFunding: "LKR 48,000 (Payable in 3 interest-free installments of LKR 16,000)",
      careerPaths: "Customer Service Executive, Executive Assistant, Content Writer, English Language Tutor",
      learningOutcomes: "Upon completion, students will be able to speak fluently in various professional settings, write formal business correspondence, and present ideas clearly.",
      location: "Colombo Campus & Online",
      status: "PUBLISHED"
    }
  });

  await prisma.program.upsert({
    where: { slug: "ielts-preparation" },
    update: {},
    create: {
      title: "IELTS Preparation Course",
      slug: "ielts-preparation",
      departmentId: deptEnglish.id,
      level: "Certificate",
      duration: "3 Months",
      mode: "Online / On-campus",
      intake: "Monthly",
      summary: "Achieve your target band score with our intensive IELTS preparation program led by expert instructors.",
      description: "An intensive test preparation course focusing on all four skills evaluated in the IELTS exam: Listening, Reading, Writing, and Speaking. Features regular mock tests and feedback sessions.",
      curriculum: "- Speaking Mock Drills and Pronunciation\n- Academic and General Writing Modules\n- Active Reading Speed and Comprehension Strategies\n- Listening Practice Under Test Conditions",
      admissionRequirements: "Intermediate English proficiency level (determined by placement test)",
      feesAndFunding: "LKR 25,000 (Includes all prep books and audio practice materials)",
      careerPaths: "Essential credential for study abroad, migration visas, and international job placements.",
      learningOutcomes: "Understand the test structure, learn time management strategies, and target an overall band score of 7.0 or above.",
      location: "Colombo Campus & Virtual Classrooms",
      status: "PUBLISHED"
    }
  });

  // IT & Digital Marketing
  await prisma.program.upsert({
    where: { slug: "diploma-digital-marketing" },
    update: {},
    create: {
      title: "Diploma in Digital Marketing",
      slug: "diploma-digital-marketing",
      departmentId: deptIT.id,
      level: "Diploma",
      duration: "6 Months",
      mode: "Online",
      intake: "February / August",
      summary: "Learn SEO, Social Media Marketing, and Google Ads to become a certified digital marketing professional.",
      description: "A highly practical course designed in collaboration with industry experts. Covers modern search engine optimization (SEO), search engine marketing, social media marketing, email marketing, and web analytics.",
      curriculum: "- Introduction to Digital Marketing Channels\n- Search Engine Optimization (SEO) & Blogging\n- Pay-Per-Click (PPC) Advertising & Google Ads\n- Social Media Strategy (Facebook, Instagram, LinkedIn, TikTok)\n- Web Analytics (Google Analytics 4)",
      admissionRequirements: "- G.C.E. A/L or equivalent, OR\n- G.C.E. O/L with 1 year of work experience",
      feesAndFunding: "LKR 65,000 (5% discount for upfront payment, or LKR 12,000 monthly installments)",
      careerPaths: "Digital Marketing Executive, SEO Specialist, Social Media Manager, Media Buyer",
      learningOutcomes: "Create and launch active digital marketing campaigns, analyze campaign ROI, and manage corporate social media channels.",
      location: "Online Self-Paced & Live Webinars",
      status: "PUBLISHED"
    }
  });

  // Business & Marketing
  await prisma.program.upsert({
    where: { slug: "diploma-in-sales-and-marketing" },
    update: {},
    create: {
      title: "Diploma in Modern Sales and Marketing",
      slug: "diploma-in-sales-and-marketing",
      departmentId: deptBusiness.id,
      level: "Diploma",
      duration: "1 Year",
      mode: "Hybrid",
      intake: "March / September",
      summary: "Equip yourself with cutting-edge sales techniques and marketing strategies for the modern corporate world.",
      description: "Equip yourself with the fundamental competencies needed to excel in active corporate sales, client management, and brand marketing. Emphasizes modern digital sales tools and consumer psychology.",
      curriculum: "- Foundations of Marketing and Salesmanship\n- Consumer Behavior and Negotiation Skills\n- B2B vs. B2C Sales Strategies\n- Digital CRM Tools and Sales Pipelines",
      admissionRequirements: "- G.C.E. O/L with 3 passes including English",
      feesAndFunding: "LKR 75,000 (Flexible monthly payments of LKR 7,500 over 10 months)",
      careerPaths: "Sales Representative, Account Manager, Brand Executive, Sales Supervisor",
      learningOutcomes: "Apply negotiation frameworks, build and manage a sales pipeline, and design comprehensive brand marketing strategies.",
      location: "Hybrid (Colombo Campus & Online)",
      status: "PUBLISHED"
    }
  });

  await prisma.program.upsert({
    where: { slug: "advanced-certificate-in-sales-and-marketing" },
    update: {},
    create: {
      title: "Advanced Certificate in Sales and Marketing",
      slug: "advanced-certificate-in-sales-and-marketing",
      departmentId: deptBusiness.id,
      level: "Certificate",
      duration: "4 Months",
      mode: "Online / On-campus",
      intake: "April / October",
      summary: "A fast-track program designed for professionals looking to enhance their sales and marketing acumen.",
      description: "A fast-track executive program for career changers and business owners who want to understand modern sales methodologies and marketing dynamics.",
      curriculum: "- Selling Techniques & Pitching\n- Strategic Brand Management\n- Practical Sales Operations",
      admissionRequirements: "Basic sales experience or business ownership is beneficial but not required",
      feesAndFunding: "LKR 35,000 (All course materials included)",
      careerPaths: "Retail Manager, Entrepreneur, Junior Marketer",
      learningOutcomes: "Design an effective elevator pitch, build a sales plan, and evaluate marketing campaign metrics.",
      location: "On-campus Evening classes / Live Online Sessions",
      status: "PUBLISHED"
    }
  });

  await prisma.program.upsert({
    where: { slug: "business-management" },
    update: {},
    create: {
      title: "Business Management (Digital Academy)",
      slug: "business-management",
      departmentId: deptBusiness.id,
      level: "Certificate",
      duration: "Self-paced",
      mode: "Online",
      intake: "Anytime",
      summary: "Learn the fundamentals of running a successful enterprise in our Digital Academy.",
      description: "A flexible and fully remote course covering fundamental aspects of management, business planning, and strategic leadership.",
      curriculum: "- Entrepreneurship Principles\n- Leadership Styles & Core Strategy\n- Marketing Management Basics",
      admissionRequirements: "Open to all backgrounds. Ideal for aspiring business owners.",
      feesAndFunding: "LKR 15,000 flat registration fee",
      careerPaths: "Startup Founder, Business Administrator, Marketing Associate",
      learningOutcomes: "Understand how to formulate a business model, manage small teams, and structure standard marketing plans.",
      location: "Digital Academy Learning Management System",
      status: "PUBLISHED"
    }
  });

  // Human Resources
  await prisma.program.upsert({
    where: { slug: "diploma-in-human-resource-management-dhrm" },
    update: {},
    create: {
      title: "Diploma in Human Resource Management (DHRM)",
      slug: "diploma-in-human-resource-management-dhrm",
      departmentId: deptHR.id,
      level: "Diploma",
      duration: "1 Year",
      mode: "Hybrid",
      intake: "January / July",
      summary: "Master the art of managing people, organizational behavior, and HR analytics.",
      description: "A comprehensive program exploring modern human resource functions, industrial relations, labor law, employee retention, and talent acquisition strategies aligned with SLQF standards.",
      curriculum: "- Principles of HR Management\n- Talent Acquisition & Recruitment\n- Performance Appraisal Systems\n- Sri Lankan Labour Law & Employee Relations\n- HR Analytics & Digitization",
      admissionRequirements: "- G.C.E. A/L passes, or G.C.E. O/L with 2 years of corporate work experience",
      feesAndFunding: "LKR 80,000 (Payable in quarterly installments of LKR 20,000)",
      careerPaths: "HR Assistant, Recruitment Executive, Employee Relations Coordinator, Admin Officer",
      learningOutcomes: "Draft employment contracts compliant with local laws, design performance review matrices, and apply conflict resolution techniques.",
      location: "Hybrid (Sunday Classes available for working professionals)",
      status: "PUBLISHED"
    }
  });

  await prisma.program.upsert({
    where: { slug: "hr-management-digital-academy" },
    update: {},
    create: {
      title: "HR Management (Digital Academy)",
      slug: "hr-management-digital-academy",
      departmentId: deptHR.id,
      level: "Certificate",
      duration: "Self-paced",
      mode: "Online",
      intake: "Anytime",
      summary: "Enhance your HR skills through our flexible, online Digital Academy platform.",
      description: "Self-paced certification course introducing key elements of organizational management, payroll systems, and digital team recruitment workflows.",
      curriculum: "- Basic Recruitment Concepts\n- Employee Engagement Strategies\n- Virtual Onboarding Processes",
      admissionRequirements: "No prerequisites. Suitable for beginners starting a career in HR.",
      feesAndFunding: "LKR 15,000 flat registration fee",
      careerPaths: "HR Intern, Office Manager, Remote Recruiter Assistant",
      learningOutcomes: "Explain basic labor concepts, identify key steps in performance appraisal, and run virtual onboarding.",
      location: "Digital Academy Learning Management System",
      status: "PUBLISHED"
    }
  });

  // Events
  await prisma.event.upsert({
    where: { slug: "open-day-2026" },
    update: {},
    create: {
      title: "Times School Open Day 2026",
      slug: "open-day-2026",
      date: "2026-08-15",
      time: "09:00 AM - 04:00 PM",
      location: "Main Campus, Colombo",
      type: "Exhibition",
      summary: "Explore our campus, meet our lecturers, and find the perfect course for your future career at Times School of Higher Education.",
      status: "PUBLISHED"
    }
  });

  // News
  await prisma.news.upsert({
    where: { slug: "new-digital-skills-center" },
    update: {},
    create: {
      title: "Launch of New Digital Skills Center",
      slug: "new-digital-skills-center",
      category: "Announcements",
      summary: "Times School of Higher Education is proud to announce the opening of a state-of-the-art Digital Skills Center to empower students with modern tech skills.",
      status: "PUBLISHED"
    }
  });

  console.log("Database seeded successfully with dummy data!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
