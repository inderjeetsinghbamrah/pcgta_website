import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
const prisma = new PrismaClient();
async function main() {
    // Clear existing data
    await prisma.admin.deleteMany();
    await prisma.news.deleteMany();
    await prisma.gallery.deleteMany();
    await prisma.document.deleteMany();
    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await prisma.admin.create({
        data: {
            email: 'admin@gptga.org',
            password: hashedPassword,
        },
    });
    // Seed News
    const newsItems = [
        {
            title: "Annual General Meeting 2026 Announced",
            excerpt: "The AGM will be held at Government Polytechnic, Chandigarh. All members are requested to attend.",
            category: "Meeting",
            date: new Date("2026-03-05"),
        },
        {
            title: "Pay Revision Committee Recommendations Submitted",
            excerpt: "GPTGA has submitted comprehensive recommendations to the State Pay Revision Committee for polytechnic teachers.",
            category: "Advocacy",
            date: new Date("2026-02-20"),
        },
    ];
    for (const item of newsItems) {
        await prisma.news.create({ data: item });
    }
    // Seed Gallery
    const galleryItems = [
        { label: "Annual Conference 2025", imageUrl: "/images/gallery/conf2025.jpg", span: "md:col-span-2 md:row-span-2" },
        { label: "Workshop Session", imageUrl: "/images/gallery/workshop.jpg" },
        { label: "Award Ceremony", imageUrl: "/images/gallery/award.jpg" },
    ];
    for (const item of galleryItems) {
        await prisma.gallery.create({ data: item });
    }
    // Seed Documents
    const documents = [
        { title: "Association Constitution", date: "Updated Jan 2026", type: "PDF", fileUrl: "/docs/constitution.pdf" },
        { title: "Annual Report 2025-26", date: "Published Feb 2026", type: "PDF", fileUrl: "/docs/report.pdf" },
    ];
    for (const doc of documents) {
        await prisma.document.create({ data: doc });
    }
    console.log('Seeding finished.');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map