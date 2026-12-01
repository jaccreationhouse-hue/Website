const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding JAC MediaLand IT Solutions database...");

  // 1. Seed Admin User
  const adminEmail = process.env.ADMIN_EMAIL || "admin@jacmedialand.com";
  const rawPassword = process.env.ADMIN_INITIAL_PASSWORD || "Admin@JacMediaLand2026";
  const hashedPassword = await bcrypt.hash(rawPassword, 10);

  const admin = await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: {
      password: hashedPassword,
    },
    create: {
      email: adminEmail,
      name: "JAC MediaLand Administrator",
      password: hashedPassword,
      role: "SUPER_ADMIN",
    },
  });
  console.log(`Admin user ensured: ${admin.email}`);

  // 2. Clear old test data
  await prisma.caseStudy.deleteMany({});
  await prisma.serviceItem.deleteMany({});

  // 3. Official 6 Services
  const officialServices = [
    {
      title: "Website Development",
      slug: "website-development",
      shortDescription: "Custom responsive websites, enterprise web applications, corporate portals, and e-commerce platforms engineered for performance and scalability.",
      fullDescription: "JAC MediaLand delivers high-performance website development services using modern technologies. We build secure, responsive, and search-optimized web platforms tailored to your business objectives.",
      category: "DEVELOPMENT",
      icon: "Code",
      features: JSON.stringify([
        "Custom Corporate & Business Websites",
        "Responsive Full-Stack Web Applications",
        "E-Commerce Solutions & Portals",
        "Performance Optimization & Fast Load Speeds",
        "Content Management Integration",
        "Ongoing Technical Maintenance & Support"
      ]),
      isFeatured: true,
      sortOrder: 1,
    },
    {
      title: "Mobile App Development",
      slug: "mobile-app-development",
      shortDescription: "Native and cross-platform mobile applications for iOS and Android with intuitive user experiences and dependable performance.",
      fullDescription: "We engineer modern mobile applications built for stability, speed, and user engagement across smartphones and tablets, integrating secure backend APIs and modern interfaces.",
      category: "DEVELOPMENT",
      icon: "Smartphone",
      features: JSON.stringify([
        "Cross-Platform iOS & Android Apps",
        "Native Mobile Architecture",
        "Secure API & Backend Integration",
        "Intuitive Navigation & Fluid Interactions",
        "App Store & Google Play Readiness",
        "Post-Launch Support & Maintenance"
      ]),
      isFeatured: true,
      sortOrder: 2,
    },
    {
      title: "UI/UX Design",
      slug: "ui-ux-design",
      shortDescription: "User-centered interface design, wireframing, prototyping, and modern design systems tailored for digital products.",
      fullDescription: "Our UI/UX design process centers on user behavior and brand clarity. We create wireframes, interactive prototypes, and scalable design systems that deliver engaging and intuitive user journeys.",
      category: "DESIGN",
      icon: "Palette",
      features: JSON.stringify([
        "User Interface (UI) Design",
        "User Experience (UX) Architecture & Flow",
        "Wireframing & Interactive Prototypes",
        "Component Design Systems & Style Guides",
        "Design Audits & Usability Refinement",
        "Responsive Web & Mobile Layouts"
      ]),
      isFeatured: true,
      sortOrder: 3,
    },
    {
      title: "Digital Marketing",
      slug: "digital-marketing",
      shortDescription: "Strategic digital marketing campaigns, performance advertising, and audience targeting to expand brand reach and qualified inquiries.",
      fullDescription: "JAC MediaLand formulates comprehensive digital marketing strategies designed to increase online visibility, drive targeted traffic, and maximize marketing return on investment.",
      category: "MARKETING",
      icon: "Megaphone",
      features: JSON.stringify([
        "Targeted Campaign Strategy & Planning",
        "Search & Display Advertising",
        "Conversion-Focused Funnel Development",
        "Performance Tracking & Analytics Reporting",
        "Audience Segmentation & Retargeting",
        "Brand Awareness & Lead Generation"
      ]),
      isFeatured: true,
      sortOrder: 4,
    },
    {
      title: "SEO (Search Engine Optimization)",
      slug: "seo",
      shortDescription: "Technical SEO, on-page optimization, keyword architecture, and search visibility strategies to drive organic traffic.",
      fullDescription: "We optimize web properties to rank effectively on search engines. Our structured approach covers technical SEO, metadata, speed optimization, and keyword alignment to build sustainable organic growth.",
      category: "MARKETING",
      icon: "Search",
      features: JSON.stringify([
        "Technical SEO Auditing & Remediation",
        "On-Page Optimization & Meta Structuring",
        "Keyword Research & Search Intent Mapping",
        "Core Web Vitals & Speed Optimization",
        "Local Search & Business Profile Optimization",
        "Organic Search Ranking Performance Reports"
      ]),
      isFeatured: true,
      sortOrder: 5,
    },
    {
      title: "Social Media Management",
      slug: "social-media-management",
      shortDescription: "End-to-end social media strategy, content planning, audience engagement, and brand reputation management across social platforms.",
      fullDescription: "Build a consistent and professional digital presence. We plan, curate, and manage social media channels to engage target audiences and elevate brand credibility.",
      category: "MARKETING",
      icon: "Share2",
      features: JSON.stringify([
        "Social Media Channel Strategy & Growth",
        "Content Scheduling & Brand Publishing",
        "Visual Post Assets & Copywriting",
        "Audience Engagement & Community Management",
        "Channel Performance Analytics",
        "Platform Consistency & Profile Optimization"
      ]),
      isFeatured: true,
      sortOrder: 6,
    },
  ];

  for (const s of officialServices) {
    await prisma.serviceItem.create({
      data: s,
    });
  }
  console.log(`Seeded ${officialServices.length} official services.`);

  console.log("Database updated successfully with official company specifications!");
}

main()
  .catch((e) => {
    console.error("Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
