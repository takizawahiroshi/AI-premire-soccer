
import { GoogleGenAI, Type } from "@google/genai";
import type { TeamStats, PredictionResult } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const generatePrompt = (home: TeamStats, away: TeamStats): string => {
  return `
以下の試合データを分析し、勝敗確率と戦術分析を生成してください。

ホームチーム: ${home.name}
- シュート数: ${home.shots}
- 枠内シュート数: ${home.shotsOnTarget}
- ファウル数: ${home.fouls}
- イエローカード数: ${home.yellowCards}
- レッドカード数: ${home.redCards}
- 主な選手:
${home.players.map(p => `  - ${p}`).join('\n')}


アウェイチーム: ${away.name}
- シュート数: ${away.shots}
- 枠内シュート数: ${away.shotsOnTarget}
- ファウル数: ${away.fouls}
- イエローカード数: ${away.yellowCards}
- レッドカード数: ${away.redCards}
- 主な選手:
${away.players.map(p => `  - ${p}`).join('\n')}

指定されたJSON形式で結果を返してください。選手の情報を戦術分析に含めてください。
`;
};

export const fetchPrediction = async (home: TeamStats, away: TeamStats): Promise<PredictionResult> => {
  const prompt = generatePrompt(home, away);

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      systemInstruction: "あなたは世界クラスのサッカーアナリストで、特にイングランド・プレミアリーグを専門としています。提供された試合統計と選手リストに基づいて、試合結果（ホーム勝利、引き分け、アウェイ勝利）を予測し、簡潔な戦術概要を提供します。あなたの分析はデータに基づいたもので、専門家のように聞こえる必要があります。要求されたJSON形式でのみ応答してください。",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          probabilities: {
            type: Type.OBJECT,
            properties: {
              homeWin: { type: Type.NUMBER, description: "ホームチームの勝率 (0から1)" },
              draw: { type: Type.NUMBER, description: "引き分けの確率 (0から1)" },
              awayWin: { type: Type.NUMBER, description: "アウェイチームの勝率 (0から1)" },
            },
            required: ["homeWin", "draw", "awayWin"],
          },
          tacticalSummary: {
            type: Type.STRING,
            description: "予測の根拠となる簡単な戦術分析（日本語）",
          },
          keyFactor: {
            type: Type.STRING,
            description: "予測に最も影響を与えた要因（例：「ホームチームのシュート精度」、「アウェイチームの守備規律」など）（日本語）",
          },
        },
        required: ["probabilities", "tacticalSummary", "keyFactor"],
      },
      temperature: 0.7,
      topP: 0.95,
    }
  });

  const jsonText = response.text.trim();
  try {
    const parsedJson = JSON.parse(jsonText);
    // Normalize probabilities to sum to 1
    const { homeWin, draw, awayWin } = parsedJson.probabilities;
    const total = homeWin + draw + awayWin;
    if (total > 0) {
        parsedJson.probabilities.homeWin = homeWin / total;
        parsedJson.probabilities.draw = draw / total;
        parsedJson.probabilities.awayWin = awayWin / total;
    }
    return parsedJson as PredictionResult;
  } catch (e) {
    console.error("Failed to parse Gemini response:", jsonText);
    throw new Error("AIからの応答を解析できませんでした。");
  }
};
