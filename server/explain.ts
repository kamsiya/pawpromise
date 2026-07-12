import type { IncomingMessage, ServerResponse } from "node:http";
import type { Connect } from "vite";

type ExplainRequest = {
  locale: "en" | "zh";
  petName: string;
  species: string;
  score: number;
  reasons: string[];
  cautions: string[];
  profileSummary: {
    bestFit: string;
    readinessScore: number;
    riskFlags: string[];
  };
};

type ExplainResponse = {
  available: boolean;
  summary?: string;
};

const FORBIDDEN_PHRASES = [
  "perfect for you",
  "guaranteed",
  "will definitely",
  "100%",
  "no risk",
  "diagnos",
  "cure",
  "完美适合",
  "保证",
  "一定",
  "没有风险",
  "诊断",
];

function containsForbidden(text: string): boolean {
  const lower = text.toLowerCase();
  return FORBIDDEN_PHRASES.some((phrase) => lower.includes(phrase));
}

async function readBody(req: IncomingMessage): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(chunk as Buffer);
  }
  return Buffer.concat(chunks).toString("utf8");
}

function sendJson(res: ServerResponse, status: number, body: ExplainResponse) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

async function callOpenAI(apiKey: string, payload: ExplainRequest): Promise<string | null> {
  const isZh = payload.locale === "zh";
  const systemPrompt = isZh
    ? `你是 PawPromise 的负责任领养顾问。写一段 2-3 句的个性化匹配说明。
规则：
- 使用"强匹配""值得考虑""需要计划"等谨慎措辞
- 绝不声称完美匹配、保证成功、或做医疗/行为诊断
- 提及至少一个积极因素和一个需要准备的事项
- 语气温暖、专业、简洁`
    : `You are a responsible adoption advisor for PawPromise. Write a 2-3 sentence personalized match note.
Rules:
- Use cautious language like "strong fit", "worth considering", or "needs a plan"
- Never claim perfect match, guaranteed success, or make medical/behavioral diagnoses
- Mention at least one positive factor and one preparation consideration
- Tone: warm, professional, concise`;

  const userPrompt = isZh
    ? `宠物：${payload.petName}（${payload.species}）
匹配分：${payload.score}%
领养者最佳类型：${payload.profileSummary.bestFit}
准备度：${payload.profileSummary.readinessScore}%
风险标记：${payload.profileSummary.riskFlags.join("、") || "无"}
匹配原因：${payload.reasons.join("；")}
注意事项：${payload.cautions.join("；") || "无特别警示"}`
    : `Pet: ${payload.petName} (${payload.species})
Match score: ${payload.score}%
Adopter best fit: ${payload.profileSummary.bestFit}
Readiness: ${payload.profileSummary.readinessScore}%
Risk flags: ${payload.profileSummary.riskFlags.join(", ") || "none"}
Fit reasons: ${payload.reasons.join("; ")}
Cautions: ${payload.cautions.join("; ") || "none"}`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      temperature: 0.6,
      max_tokens: 200,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    }),
  });

  if (!response.ok) return null;

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const text = data.choices?.[0]?.message?.content?.trim();
  if (!text || containsForbidden(text)) return null;
  return text;
}

export function createExplainMiddleware(): Connect.NextHandleFunction {
  return async (req, res, next) => {
    if (req.method !== "POST") {
      sendJson(res, 405, { available: false });
      return;
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      sendJson(res, 200, { available: false });
      return;
    }

    try {
      const body = JSON.parse(await readBody(req)) as ExplainRequest;
      const summary = await callOpenAI(apiKey, body);

      if (!summary) {
        sendJson(res, 200, { available: false });
        return;
      }

      sendJson(res, 200, { available: true, summary });
    } catch {
      sendJson(res, 200, { available: false });
    }
  };
}
