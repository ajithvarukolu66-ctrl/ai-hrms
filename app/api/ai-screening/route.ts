import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,

  // IMPORTANT
  baseURL: "https://api.groq.com/openai/v1",
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const completion =
      await openai.chat.completions.create({
        // GROQ MODEL
        model: "llama-3.3-70b-versatile",

        messages: [
          {
            role: "system",
            content: "You are an HR AI assistant.",
          },
          {
            role: "user",
            content: body.resume,
          },
        ],
      });

    return Response.json({
      result:
        completion.choices[0].message.content,
    });
  } catch (error: any) {
    console.log(error);

    return Response.json(
      {
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}