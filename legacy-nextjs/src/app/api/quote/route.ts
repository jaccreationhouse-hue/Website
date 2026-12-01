import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      clientName,
      email,
      phone,
      company,
      projectType,
      budgetRange,
      timeline,
      features,
      estimatedPrice,
      requirements,
    } = body;

    if (!clientName || !email || !projectType) {
      return NextResponse.json(
        { error: "Client name, email, and project type are required." },
        { status: 400 }
      );
    }

    const quote = await prisma.quoteRequest.create({
      data: {
        clientName: String(clientName).trim(),
        email: String(email).trim().toLowerCase(),
        phone: phone ? String(phone).trim() : "Not provided",
        company: company ? String(company).trim() : null,
        projectType: String(projectType).trim(),
        budgetRange: budgetRange ? String(budgetRange).trim() : "Calculated Scope",
        timeline: timeline ? String(timeline).trim() : "Standard (1-3 Months)",
        features: Array.isArray(features) ? JSON.stringify(features) : String(features || "[]"),
        estimatedPrice: typeof estimatedPrice === "number" ? estimatedPrice : null,
        requirements: requirements ? String(requirements).trim() : "Generated via instant cost estimator.",
        status: "PENDING",
      },
    });

    return NextResponse.json({
      success: true,
      message: "Quotation request generated and registered successfully. Our solutions architects are reviewing your specifications.",
      quoteId: quote.id,
    });
  } catch (error: any) {
    console.error("Error creating quote request:", error);
    return NextResponse.json(
      { error: "Failed to submit quotation request. Please try again." },
      { status: 500 }
    );
  }
}

