import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, subject, service, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // Save inquiry to SQLite database via Prisma
    const inquiry = await prisma.inquiry.create({
      data: {
        name: String(name).trim(),
        email: String(email).trim().toLowerCase(),
        phone: phone ? String(phone).trim() : null,
        company: company ? String(company).trim() : null,
        subject: subject ? String(subject).trim() : "General Corporate Enquiry",
        service: service ? String(service).trim() : null,
        message: String(message).trim(),
        status: "NEW",
      },
    });

    return NextResponse.json({
      success: true,
      message: "Your enquiry has been successfully received. A JAC MediaLand technical representative will contact you within 4 business hours.",
      inquiryId: inquiry.id,
    });
  } catch (error: any) {
    console.error("Error processing contact inquiry:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while processing your request. Please try again." },
      { status: 500 }
    );
  }
}

