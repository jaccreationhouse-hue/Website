import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const totalInquiries = await prisma.inquiry.count();
    const newInquiries = await prisma.inquiry.count({ where: { status: "NEW" } });
    const inProgressInquiries = await prisma.inquiry.count({
      where: { status: "IN_PROGRESS" },
    });
    const contactedInquiries = await prisma.inquiry.count({
      where: { status: "CONTACTED" },
    });
    const closedInquiries = await prisma.inquiry.count({
      where: { status: "CLOSED" },
    });

    // Inquiries by service
    const inquiriesByService = await prisma.inquiry.groupBy({
      by: ["service"],
      _count: {
        id: true,
      },
    });

    const recentInquiries = await prisma.inquiry.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      success: true,
      metrics: {
        total: totalInquiries,
        new: newInquiries,
        inProgress: inProgressInquiries,
        contacted: contactedInquiries,
        closed: closedInquiries,
      },
      byService: inquiriesByService,
      recent: recentInquiries,
    });
  } catch (error: any) {
    console.error("Admin stats fetch error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve dashboard metrics." },
      { status: 500 }
    );
  }
}

