import { prisma } from "@/lib/prisma";

export async function seedFacultyIfNeeded() {
  try {
    const count = await prisma.faculty.count();
    if (count === 0) {
      await prisma.faculty.createMany({
        data: [
          {
            name: "Dr. Elena Vance",
            role: "AI Ethics Lead",
            avatar: "/uploads/faculty_elena.jpg",
            email: "elena.vance@tshe-campus.edu"
          },
          {
            name: "Prof. Marcus Thorne",
            role: "Machine Learning Head",
            avatar: "/uploads/faculty_marcus.jpg",
            email: "marcus.thorne@tshe-campus.edu"
          },
          {
            name: "Dr. Aris Vance",
            role: "Quantum Computing Director",
            avatar: "/uploads/faculty_aris.jpg",
            email: "aris.vance@tshe-campus.edu"
          }
        ]
      });
      console.log("Seeded faculty database records.");
    }
  } catch (err) {
    console.error("Failed to seed faculty members:", err);
  }
}
