import { NextRequest, NextResponse } from "next/server";

interface ReservationData {
  name: string;
  date: string;
  time: string;
  guests: string;
  phone: string;
}

// In-memory store (replace with a DB in production)
const reservations: (ReservationData & { id: string; createdAt: string })[] = [];

export async function POST(request: NextRequest) {
  try {
    const body: ReservationData = await request.json();
    const { name, date, time, guests, phone } = body;

    // Validation
    if (!name || !date || !time || !phone) {
      return NextResponse.json(
        { success: false, message: "All required fields must be filled." },
        { status: 400 }
      );
    }
    if (name.trim().length < 2) {
      return NextResponse.json(
        { success: false, message: "Name must be at least 2 characters." },
        { status: 400 }
      );
    }
    if (!/^\+?[\d\s\-()]{7,}$/.test(phone.trim())) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    const reservation = {
      id: `res_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      name: name.trim(),
      date,
      time,
      guests: guests || "2",
      phone: phone.trim(),
      createdAt: new Date().toISOString(),
    };

    reservations.push(reservation);

    console.log("New reservation:", reservation);

    return NextResponse.json({
      success: true,
      message: `Thank you, ${name}! Your table has been reserved for ${guests} guest(s) on ${date} at ${time}. We'll call ${phone} to confirm shortly.`,
      reservationId: reservation.id,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}

// Optional: GET all reservations (admin use)
export async function GET() {
  return NextResponse.json({
    success: true,
    count: reservations.length,
    reservations,
  });
}
