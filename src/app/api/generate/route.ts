import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY || "" });

export async function POST(req: NextRequest) {
  try {
    const { sprintNumber, sprintGoal, teamSize, wentWell, didntGoWell, blockages, teamDynamics } = await req.json();
    if (!sprintNumber) return NextResponse.json({ error: "Sprint number is required." }, { status: 400 });

    const prompt = `You are an agile coach and scrum master. Generate a complete sprint retrospective facilitation guide.

**Sprint Number:** ${sprintNumber}
**Sprint Goal:** ${sprintGoal || "Not specified"}
**Team Size:** ${teamSize || "Not specified"}
**What Went Well:** ${wentWell || "Not specified"}
**What Didn't Go Well:** ${didntGoWell || "Not specified"}
**Blockers Experienced:** ${blockages || "None specified"}
**Team Dynamics Notes:** ${teamDynamics || "Not specified"}

Generate ALL of the following:

### SET-THE-STAGE PROMPTS
3-5 opening questions to get the team in the right mindset for retro

### RETRO ACTIVITY OPTIONS (Run all 3 with notes on when to use which)

#### 1. Start / Stop / Continue
Format: 3 columns with specific items for each

#### 2. Mad / Sad / Glad
Format: 3 columns exploring emotional reactions

#### 3. 4Ls (Liked, Learned, Lacked, Longed For)
Format: 4 columns with team-specific items

### ACTION ITEMS WITH OWNERS + DATES
Turn the top insights from each activity into concrete action items:
- Action description
- Owner
- Due date (within next sprint)

### SPRINT HEALTH RADAR CHART DATA
Score these dimensions 1-10 with brief notes:
- Team velocity
- Code quality
- Communication
- Estimation accuracy
- Stakeholder satisfaction
- Work-life balance

### TEAM NORMS RECOMMENDATIONS
3-5 suggested process improvements based on what went/didn't go well

### FACILITATOR TIPS
3-4 tips for running this specific retro well, based on the team context provided`;

    const completion = await client.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.7 });
    const result = completion.choices[0]?.message?.content || "Failed to generate retro guide.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
