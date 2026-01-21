import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // Lägg din nyckel i .env
});

export async function POST(req) {
  try {
    const { notes, tone } = await req.json();

    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        { role: "system", content: "Du är en smart mötesassistent." },
        {
          role: "user",
          content: `Sammanfatta följande mötesanteckningar på ett ${tone} sätt:\n\n${notes}`,
        },
      ],
      max_tokens: 500,
    });

    const summary = response.choices[0].message.content;

    return new Response(JSON.stringify({ summary }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ summary: "Något gick fel!" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
