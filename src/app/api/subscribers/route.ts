import { NextResponse } from "next/server";
import { getSubscribers, saveSubscribers, Subscriber } from "@/lib/db";

export async function GET() {
  try {
    const subscribers = await getSubscribers();
    return NextResponse.json(subscribers);
  } catch {
    return NextResponse.json({ error: "Failed to read subscribers" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email } = body;

    if (!email) {
      return NextResponse.json({ error: "Missing email address" }, { status: 400 });
    }

    const subscribers = await getSubscribers();

    // Check if email already subscribed
    const existingIndex = subscribers.findIndex((sub: Subscriber) => sub.email.toLowerCase() === email.toLowerCase());
    
    if (existingIndex !== -1) {
      // Update name if changed
      if (name && subscribers[existingIndex].name !== name) {
        subscribers[existingIndex].name = name;
        await saveSubscribers(subscribers);
      }
      return NextResponse.json(subscribers[existingIndex], { status: 200 });
    }

    const newSubscriber: Subscriber = {
      id: Math.random().toString(36).substring(2, 9),
      name: name || "Subscriber",
      email: email.toLowerCase(),
      timestamp: new Date().toISOString(),
    };

    subscribers.unshift(newSubscriber); // Add to the beginning of the list
    await saveSubscribers(subscribers);

    return NextResponse.json(newSubscriber, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to subscribe" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Missing subscriber ID" }, { status: 400 });
    }

    const subscribers = await getSubscribers();
    const filteredSubscribers = subscribers.filter((sub: Subscriber) => sub.id !== id);

    if (subscribers.length === filteredSubscribers.length) {
      return NextResponse.json({ error: "Subscriber not found" }, { status: 404 });
    }

    await saveSubscribers(filteredSubscribers);
    return NextResponse.json({ success: true, message: "Subscriber removed successfully" });
  } catch {
    return NextResponse.json({ error: "Failed to delete subscriber" }, { status: 500 });
  }
}
