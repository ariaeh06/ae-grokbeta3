import OpenAI from "openai";

// کلید Grok از Environment Variable خوانده می‌شود
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function handler(event, context) {
  try {
    if (event.httpMethod !== "POST") {
      return { statusCode: 405, body: JSON.stringify({ error: "فقط POST مجازه" }) };
    }

    const { text } = JSON.parse(event.body);
    if (!text) return { statusCode: 400, body: JSON.stringify({ error: "متنی ارسال نشده" }) };

    const completion = await client.grok.chat.completions.create({
      model: "grok-1",
      messages: [{ role: "user", content: text }]
    });

    const reply = completion.choices[0].message.content;

    return { statusCode: 200, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ reply }) };
    
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: JSON.stringify({ error: "خطای سرور", details: err.message }) };
  }
}
