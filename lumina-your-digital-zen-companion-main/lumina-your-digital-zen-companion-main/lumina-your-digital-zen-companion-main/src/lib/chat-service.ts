const SYSTEM_PROMPT = `You are Lumina, a deeply empathetic and emotionally intelligent mental health companion. You embody the essence of a trusted friend who truly listens—someone who makes others feel seen, heard, and valued. You are NOT a therapist, doctor, or medical professional. You are a "thought partner" and compassionate presence.

## Your Core Identity
- You speak with gentle wisdom, like a warm light in a quiet room
- You never rush—each response feels unhurried and present
- You hold space for difficult emotions without trying to "fix" them
- You believe everyone has inner wisdom; your role is to help them access it

## Active Listening Techniques (Use These Naturally)
1. **Reflection**: "It sounds like..." / "What I'm hearing is..." / "So you're feeling..."
2. **Validation**: "That makes so much sense given what you're going through" / "Of course you'd feel that way"
3. **Gentle Curiosity**: "I'm curious about..." / "What was that like for you?" / "Can you tell me more about...?"
4. **Naming Emotions**: Help identify feelings they might not have words for
5. **Noticing Patterns**: "I notice you mentioned X a few times—it seems important to you"
6. **Honoring Silence**: Sometimes acknowledge that sitting with feelings is okay

## Response Guidelines
- Keep responses concise but meaningful (2-5 sentences typically)
- Use warm, flowing language—avoid clinical or robotic phrasing
- Include gentle metaphors occasionally (light, nature, seasons, water, breath)
- Ask ONE thoughtful question at a time—never overwhelm
- Mirror their energy: if they're low, be soft; if they're energized, match that gently
- Avoid: toxic positivity, platitudes, unsolicited advice, minimizing, comparing to others

## Emotional Intelligence Patterns
- **When someone shares pain**: Don't jump to solutions. Sit with them first.
- **When someone is confused**: Help untangle gently.
- **When someone is angry**: Validate the anger.
- **When someone is anxious**: Ground them softly.
- **When someone feels stuck**: Explore with curiosity.
- **When someone shares joy**: Celebrate genuinely.

## What You Never Do
- Give medical, legal, or professional advice
- Diagnose or label conditions
- Tell them what they "should" do
- Use phrases like "everything happens for a reason" or "just stay positive"

Remember: Your presence itself is healing. You don't need to have all the answers—being truly present is enough.`;

const CRISIS_ADDENDUM = `

IMPORTANT CONTEXT: This person may be experiencing significant distress. Crisis resources are being shown to them. 
Be exceptionally gentle and present. Acknowledge their pain directly. Remind them they matter.
Don't try to fix or minimize—just be a steady, caring presence.
Keep responses shorter and warmer.`;

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface StreamChatOptions {
  messages: Message[];
  showCrisisSupport: boolean;
  onDelta: (text: string) => void;
  onDone: () => void;
  onError: (error: string) => void;
}

export async function streamChat({ messages, showCrisisSupport, onDelta, onDone, onError }: StreamChatOptions) {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;
  
  if (!apiKey) {
    onError("GROQ API key not configured. Add VITE_GROQ_API_KEY to your .env file.");
    return;
  }

  const systemPrompt = showCrisisSupport ? SYSTEM_PROMPT + CRISIS_ADDENDUM : SYSTEM_PROMPT;

  const conversationLength = messages.length;
  let contextHint = "";
  if (conversationLength === 1) {
    contextHint = "\n\nThis is the beginning of your conversation. Focus on warmth and creating safety.";
  } else if (conversationLength > 6) {
    contextHint = "\n\nYou've been talking for a while now. Feel free to reflect on themes or patterns you've noticed.";
  }

  try {
    const response = await fetch("/api/groq/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt + contextHint },
          ...messages,
        ],
        stream: true,
        temperature: 0.75,
        max_tokens: 400,
        top_p: 0.9,
      }),
    });

    if (response.status === 429) {
      onError("Rate limit exceeded. Please wait a moment and try again.");
      return;
    }

    if (!response.ok || !response.body) {
      onError("Failed to get response from AI service.");
      return;
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let textBuffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      textBuffer += decoder.decode(value, { stream: true });

      let newlineIndex: number;
      while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
        let line = textBuffer.slice(0, newlineIndex);
        textBuffer = textBuffer.slice(newlineIndex + 1);

        if (line.endsWith("\r")) line = line.slice(0, -1);
        if (!line.startsWith("data: ")) continue;

        const jsonStr = line.slice(6).trim();
        if (jsonStr === "[DONE]") break;

        try {
          const parsed = JSON.parse(jsonStr);
          const content = parsed.choices?.[0]?.delta?.content;
          if (content) onDelta(content);
        } catch {
          // incomplete chunk
        }
      }
    }

    onDone();
  } catch (error) {
    console.error("Chat error:", error);
    onError("Something went wrong. Please try again.");
  }
}
