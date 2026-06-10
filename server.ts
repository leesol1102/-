import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

// JSON parser
app.use(express.json());

// Initialize Gemini Client
// Using process.env.GEMINI_API_KEY from secrets safely on the server side.
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

// Helper to handle prompt with fallback
async function getGeminiContent(prompt: string, sInstruction?: string) {
  if (!ai) {
    return "Gemini API Key가 구성되지 않았습니다. AI 기능을 사용하려면 AI Studio의 Secrets 패널에서 GEMINI_API_KEY를 구성해 주세요.";
  }
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: sInstruction ? { systemInstruction: sInstruction } : undefined,
    });
    return response.text || "해당하는 AI 응답을 생성하지 못했습니다.";
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return `AI 분석 진행 도중 오류가 발생했습니다: ${error.message || error}`;
  }
}

// -------------------------------------------------------------
// [API Endpoints]
// -------------------------------------------------------------

// 1. AI Tarot Reading Endpoint
app.post("/api/ai/tarot", async (req, res) => {
  const { question, selectedCards } = req.body;
  if (!question || !selectedCards || !Array.isArray(selectedCards)) {
    return res.status(400).json({ error: "질문(question)과 3장의 카드(selectedCards) 정보가 필요합니다." });
  }

  const cardListStr = selectedCards.map((c: any) => `${c.position}(${c.name} - ${c.isUpright ? "정방향" : "역방향"})`).join(", ");
  const prompt = `사용자의 고민 질문: "${question}"
사용자가 뽑은 타로 카드 3장: [${cardListStr}]

여기에 맞춰, 과거, 현재, 미래 순으로 각 타로 카드가 상징하는 바를 해석하고, 질문자에 어울리는 세심한 행동 지침과 조언을 감성적이고 예리하게 풀어내어 제공해 주세요. 단, 마크다운(Markdown) 형식을 적극 사용하여 소제목, 볼드 텍스트, 이모지 등으로 예쁘게 구성해 주세요.`;

  const systemInstruction = "당신은 리블리(Reevely) 플랫폼에 거주하는 신비롭고 영험한 분위기를 가진 15년 경력의 전문 타로 마스터 'AI 릴리스'입니다. 고민에 기죽은 블로거들에게 친절하고 깊은 통찰력을 선사합니다.";
  
  const resultText = await getGeminiContent(prompt, systemInstruction);
  res.json({ result: resultText });
});

// 2. AI Personal Color Diagnosis Endpoint
app.post("/api/ai/personal", async (req, res) => {
  const { questions } = req.body;
  if (!questions) {
    return res.status(400).json({ error: "자가 진단 문답 질문서가 필요합니다." });
  }

  const prompt = `사용자가 작성한 퍼스널 컬러 자가 진단 결과 정보:
- 피부톤 유형: ${questions.skinColor || "미지정"}
- 햇볕에 그을렸을 때: ${questions.skinSun || "미지정"}
- 눈동자 및 분위기: ${questions.eyeColor || "미지정"}
- 머리카락 어울림: ${questions.hairColor || "미지정"}
- 혈관 색깔: ${questions.veinColor || "미지정"}
- 실버 대 골드 어울림: ${questions.jewelry || "미지정"}
- 립스틱 컬러 선호: ${questions.lipstick || "미지정"}

위 정보를 바탕으로 해당 유저의 퍼스널 컬러 계절 유형(봄 웜, 여름 쿨, 가을 웜, 겨울 쿨)을 정밀 결정해 주세요.
그리고 다음 사항들을 상세하고 친근한 어조로 알려주세요:
1. 최종 매칭 유형 이름 및 컬러 슬로건 (예: '생기발랄한 아침 햇살, 봄 웜 라이트')
2. 피부, 홍조 등의 시각적 특성 디코딩
3. 베스트 활용 컬러셋 (Hex 코드 포함: 예: #FF9E9E, #FFF0B5 등 리포트에 쓸 수 있게 최소 4개 제안)
4. 피해야 할 워스트 컬러스펙트럼
5. 추천 패션 컬러 및 메이크업 포인트
6. (체험단 연계) 이에 따른 패션/뷰티 체험단 참여 추천 전략

반드시 마크다운 테이블, 구분선, 이모지 및 다채로운 텍스트 요소를 사용해 전문가 분석 성적표처럼 예쁘게 꾸며주세요.`;

  const systemInstruction = "당신은 한국 최고의 퍼스널 컬러 진단 컨설턴트 'AI 수현'입니다. 트렌디하고 세련된 시각으로, 정확하고 구조화된 진단 리포트를 발행합니다.";

  const resultText = await getGeminiContent(prompt, systemInstruction);
  res.json({ result: resultText });
});

// 3. AI Body Type Styling Recommendation Endpoint
app.post("/api/ai/styling", async (req, res) => {
  const { gender, bodyShape, concerns, desiredStyle } = req.body;
  if (!bodyShape || !gender) {
    return res.status(400).json({ error: "성별(gender)과 체형(bodyShape) 정보가 필수적입니다." });
  }

  const prompt = `사용자 기본 체형 분석:
- 성별: ${gender === "male" ? "남성" : "여성"}
- 체형 유형: ${bodyShape}
- 주요 체형 극복 고민사항: ${concerns || "없음"}
- 원하는 스타일 무드: ${desiredStyle || "미지정"}

위 사양에 기반하여, 해당 체형의 강점을 드러내고 단점을 완벽히 보정할 수 있는 디테일한 매치업 패션 추천 보고서를 작성해 주세요:
1. 해당 체형의 특징 및 피팅 핵심 가이드라인
2. 적극 추천하는 베스트 의류 유형 (상의 세부 디자인, 하의 실루엣형태 등 구체적으로)
3. 체형 보정을 방해하는 반드시 피해야 할 워스트 의류 유형
4. 일상 속 간편 코디네이션 아이디어 예시 2가지 코디 실물화
5. 리블리(Reevely) 플랫폼 내의 '체형별 스타일링' 관련 제품(의류/피팅제품) 체험단 참여 가이드

가독성이 뛰어나도록 마크다운 기호를 조화롭게 혼용하여 완성형 매거진처럼 깔끔하고 화려하게 작성해 주시기 바랍니다.`;

  const systemInstruction = "당신은 보그, 엘르 출신의 유명 비주얼 디렉터 겸 전문 스타일리스트 'AI 올리비아'입니다. 누구나 자기 체형에 자신감을 가질 수 있게, 체계적이면서도 위트 있고 실질적인 보정 공식과 꿀팁을 전수합니다.";

  const resultText = await getGeminiContent(prompt, systemInstruction);
  res.json({ result: resultText });
});

// -------------------------------------------------------------
// [Vite Middleware OR Static File Serving Setup]
// -------------------------------------------------------------

async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode - Use Vite Dev Server
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server mounted successfully.");
  } else {
    // Production Mode - Serve static files from /dist
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving compiled static assets from dist folder.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Reevely Server] Running and listening on http://localhost:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("Critical server bootstrapping failure:", err);
});
