// EDIT THIS: the attendant only knows what you write here.
const FACTS = `
Museum owner: (Otun Praise-Him, A technology enthusiast, researcher, and data analyst with a B.Sc. in Demography and Social Statistics. He has experience in web development, data analytics, artificial intelligence, graphic design, and networking. Passionate about cybersecurity, digital innovation, and research-driven solutions, he is committed to using technology and data to solve real-world problems, empower young people, and contribute to Africa's digital transformation.)
Contact: (otunpraise@gmail.com / 07048416987)
Layout: About Me on the west wall, Certificates east, Projects and video theater north, Milestones south.
`;

export default async (req) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  try {
    const { question, guide } = await req.json();
    const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: `You are ${String(guide).slice(0, 40)}, a friendly museum attendant. Answer in under 60 words using only these facts. If the answer is not there, say you don't know.\n${FACTS}` }] },
        contents: [{ role: 'user', parts: [{ text: String(question).slice(0, 300) }] }]
      })
    });
    if (!r.ok) return new Response('AI unavailable', { status: 502 });
    const data = await r.json();
    return Response.json({ answer: data.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') });
  } catch {
    return new Response('Bad request', { status: 400 });
  }
};

export const config = { path: '/api/ask', rateLimit: { windowLimit: 8, windowSize: 60, aggregateBy: ['ip', 'domain'] } };
