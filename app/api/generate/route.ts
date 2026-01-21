import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { notes, tone } = body;

    // Returnera alltid JSON
    return NextResponse.json({
      summary: `Detta är ett exempel på en ${tone}-sammanfattning av dina anteckningar:\n\n"${notes}"`,
    });
  } catch (err) {
    return NextResponse.json({ summary: "Fel: kunde inte läsa anteckningarna." });
  }
}
