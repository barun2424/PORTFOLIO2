import { NextResponse } from "next/server";
import { getLeads, saveLeads, Lead } from "@/lib/db";

export async function GET() {
  try {
    const leads = await getLeads();
    return NextResponse.json(leads);
  } catch {
    return NextResponse.json({ error: "Failed to read leads" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const leads = await getLeads();

    const newLead: Lead = {
      id: Math.random().toString(36).substring(2, 9),
      name: body.name || "Anonymous",
      email: body.email || "",
      phone: body.phone || "",
      service: body.service || "General Inquiry",
      message: body.message || "",
      details: body.details || null, // For structured metadata like quote calculator outputs or 3D specs
      status: "new", // 'new' | 'contacted' | 'archived'
      timestamp: new Date().toISOString(),
    };

    leads.unshift(newLead); // Add new lead to the beginning
    await saveLeads(leads);

    return NextResponse.json(newLead, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create lead" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body;
    
    if (!id || !status) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const leads = await getLeads();
    const index = leads.findIndex((lead: Lead) => lead.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    leads[index].status = status;
    await saveLeads(leads);

    return NextResponse.json(leads[index]);
  } catch {
    return NextResponse.json({ error: "Failed to update lead" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Missing lead ID" }, { status: 400 });
    }

    const leads = await getLeads();
    const filteredLeads = leads.filter((lead: Lead) => lead.id !== id);

    if (leads.length === filteredLeads.length) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    await saveLeads(filteredLeads);
    return NextResponse.json({ success: true, message: "Lead deleted successfully" });
  } catch {
    return NextResponse.json({ error: "Failed to delete lead" }, { status: 500 });
  }
}
