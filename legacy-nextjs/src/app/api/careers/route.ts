import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      fullName,
      email,
      phone,
      position,
      experienceLevel,
      college,
      portfolioUrl,
      coverLetter,
    } = body;

    if (!fullName || !email || !position) {
      return NextResponse.json(
        { error: "Full name, email, and target position are required." },
        { status: 400 }
      );
    }

    const application = await prisma.jobApplication.create({
      data: {
        fullName: String(fullName).trim(),
        email: String(email).trim().toLowerCase(),
        phone: phone ? String(phone).trim() : "Not provided",
        position: String(position).trim(),
        experienceLevel: experienceLevel ? String(experienceLevel).trim() : "Campus / Entry Level",
        college: college ? String(college).trim() : null,
        portfolioUrl: portfolioUrl ? String(portfolioUrl).trim() : null,
        coverLetter: coverLetter ? String(coverLetter).trim() : null,
        status: "NEW",
      },
    });

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully. JAC MediaLand Talent Acquisition will review your credentials.",
      applicationId: application.id,
    });
  } catch (error: any) {
    console.error("Error submitting job application:", error);
    return NextResponse.json(
      { error: "Failed to submit application. Please check your inputs and try again." },
      { status: 500 }
    );
  }
}

