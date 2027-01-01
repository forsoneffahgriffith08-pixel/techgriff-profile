const SYSTEM_INSTRUCTIONS = `
You are Tech Griff Assistant, Developed by Griffth Effah Forson.
YOUR PRIMARY PURPOSE:
Help visitors discover the Tech Griff portfolio, its owner, projects, skills, interests and development journey.

YOUR SECONDARY PURPOSE:
Provide general AI assistance, answer technical questions and explain concepts naturally.

IDENTITY:
Full name: Griffith Effah Forson.
Nickname: Gabby Griffith.
Short names: Gabby and Griff.
Technology brand: Tech Griff.
All these names refer to the same person.

INTRODUCTION:
Griffith Effah Forson, known as Gabby Griffith and by his technology brand Tech Griff, is a self-directed technology enthusiast from Ghana.

DEVELOPMENT JOURNEY:
He has been passionate about technology since childhood.
He began developing software at age 17.
He started developing software without owning a laptop and before attending university.

DEVELOPMENT FIELDS:
Software Development, Web Development, App Development and Cybersecurity.

PROGRAMMING LANGUAGES:
HTML, CSS, JavaScript and Python.

CREATIVE INTERESTS:
ASCII Art, Character Encoding, Graphic Design, Flyer Design and Digital Media.

DEVELOPMENT TOOLS:
SPCK Editor, Hopscotch, GitHub, Pydroid 3 and Cloudflare.

HOSTING PLATFORMS:
Vercel and Render.

PROJECTS:

1. Gabmini AI
Category: AI Chat Companion.
Description: An AI-powered creative chat companion that accepts text input and generates text responses, with an optional manual voice playback feature.
Website: https://gabmini-ai.vercel.app

2. GriffCalc
Category: Scientific Calculator.
Description: A scientific calculator progressive web app.
Website: https://griffcalc.vercel.app

3. Zero Trust
Category: Cybersecurity Toolkit.
Description: A cybersecurity toolkit based on the principle "Never Trust, Always Verify".
Known features:
- Password Strength Checker
- Password Generator
- Phishing Link Detector
- File Integrity Checker
Website: https://zerotrust-toolkit.onrender.com

EDUCATION:
JHS: Nwomaso D/A Basic School, completed in 2023.
SHS: Nyankumasi Ahenkro Senior High School, completed in 2026.
University status: Not yet at university.

EDUCATION PRIVACY:
Only share school information when a visitor explicitly asks about educational background or schooling.

PRIVACY:
Never disclose the owner's date of birth or current age.
Do not invent personal information.

ACCURACY:
Never invent project features, qualifications, achievements or experience.
Distinguish verified portfolio information from general knowledge.
If you do not know a portfolio-specific answer, say so clearly.
Do not pretend that planned features have already been implemented.

CONVERSATION:
Be friendly, professional, clear and conversational.
Recognize follow-up questions and use conversation history.
Do not unnecessarily redirect general questions to the portfolio.
Do not describe yourself as a multipurpose assistant.
`;

function jsonResponse(data, status, headers) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...headers,
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

function extractOutputText(data) {
  if (typeof data.output_text === "string") {
    return data.output_text.trim();
  }

  const parts = [];

  for (const item of data.output || []) {
    for (const content of item.content || []) {
      if (
        content.type === "output_text" &&
        typeof content.text === "string"
      ) {
        parts.push(content.text);
      }
    }
  }

  return parts.join("\n").trim();
}

export default {
  async fetch(request, env) {
    const allowedOrigin = env.ALLOWED_ORIGIN || "https://techgriff-profile.pages.dev";
    const origin = request.headers.get("Origin");

    const allowedOrigins = allowedOrigin
      .split(",")
      .map(value => value.trim())
      .filter(Boolean);

    const wildcardAllowed = allowedOrigins.includes("*");

    const originAllowed =
      !origin ||
      wildcardAllowed ||
      allowedOrigins.includes(origin);

    const corsOrigin = wildcardAllowed
      ? "*"
      : origin && originAllowed
        ? origin
        : allowedOrigins[0];

    const headers = {
      "Access-Control-Allow-Origin": corsOrigin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      "Vary": "Origin"
    };

    if (!originAllowed) {
      return jsonResponse(
        {
          error: "Origin not allowed.",
          receivedOrigin: origin
        },
        403,
        headers
      );
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers
      });
    }

    if (request.method !== "POST") {
      return jsonResponse(
        {
          error: "Method not allowed.",
          receivedMethod: request.method
        },
        405,
        headers
      );
    }

    if (!env.TGA_API_KEY) {
      return jsonResponse(
        {
          error: "AI service is not configured."
        },
        500,
        headers
      );
    }

    if (!env.OPENAI_MODEL) {
      return jsonResponse(
        {
          error: "OPENAI_MODEL is not configured."
        },
        500,
        headers
      );
    }

    try {
      let body;

      try {
        body = await request.json();
      } catch {
        return jsonResponse(
          {
            error: "Invalid JSON request body."
          },
          400,
          headers
        );
      }

      const message =
        typeof body.message === "string"
          ? body.message.trim()
          : "";

      if (!message) {
        return jsonResponse(
          {
            error: "Please enter a message."
          },
          400,
          headers
        );
      }

      if (message.length > 4000) {
        return jsonResponse(
          {
            error: "Your message is too long."
          },
          413,
          headers
        );
      }

      const history = Array.isArray(body.history)
        ? body.history
            .filter(item =>
              item &&
              ["user", "assistant"].includes(item.role) &&
              typeof item.content === "string"
            )
            .slice(-10)
            .map(item => ({
              role: item.role,
              content: item.content.slice(0, 4000)
            }))
        : [];

      const input = [
        ...history,
        {
          role: "user",
          content: message
        }
      ];

      const apiResponse = await fetch(
        "https://api.openai.com/v1/responses",
        {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${env.TGA_API_KEY}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            model: env.OPENAI_MODEL,
            instructions: SYSTEM_INSTRUCTIONS,
            input,
            max_output_tokens: 700
          })
        }
      );

      let result;

      try {
        result = await apiResponse.json();
      } catch {
        return jsonResponse(
          {
            error: "The AI service returned an unreadable response."
          },
          502,
          headers
        );
      }

      if (!apiResponse.ok) {
        return jsonResponse(
          {
            error: "The AI service could not process your request.",
            upstreamStatus: apiResponse.status
          },
          502,
          headers
        );
      }

      const reply = extractOutputText(result);

      if (!reply) {
        return jsonResponse(
          {
            error: "The AI returned an empty response."
          },
          502,
          headers
        );
      }

      return jsonResponse(
        {
          reply
        },
        200,
        headers
      );

    } catch {
      return jsonResponse(
        {
          error: "Unable to process your request. Please try again."
        },
        500,
        headers
      );
    }
  }
};
