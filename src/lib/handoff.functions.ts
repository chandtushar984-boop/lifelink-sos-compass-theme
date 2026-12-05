import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const input = z.object({
  profile: z.object({
    name: z.string(), age: z.number(), gender: z.string(), bloodGroup: z.string(),
    allergies: z.array(z.string()), conditions: z.array(z.string()), medications: z.array(z.string()), notes: z.string(),
  }),
  symptoms: z.string().trim().min(1).max(3000),
  observations: z.string().trim().max(3000),
});

// Turns rescuer notes + the saved medical profile into a short hospital handoff summary.
export const generateHandoff = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => input.parse(d))
  .handler(async ({ data }) => {
    const { generateResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
    const p = data.profile;
    const prompt = `PATIENT PROFILE
Name: ${p.name}, ${p.age}y ${p.gender}, Blood group ${p.bloodGroup}
Allergies: ${p.allergies.join(", ") || "None known"}
Conditions: ${p.conditions.join(", ") || "None known"}
Medications: ${p.medications.join(", ") || "None"}
Notes: ${p.notes || "None"}

SYMPTOMS (rescuer):
${data.symptoms}

INCIDENT OBSERVATIONS (rescuer):
${data.observations || "None"}`;
    try {
      const res = await generateResponse({
        model: "openai/gpt-6-astra",
        instructions:
          "You write concise emergency handoff summaries for paramedics and ER staff. Use short sections: Patient, Presenting complaint, Observations, Relevant history, Allergies/Alerts, Suggested priorities. Plain text, under 180 words. Flag allergy or medication conflicts clearly. Use only the information given; never invent vitals or facts. This is an educational prototype, not medical advice.",
        input: prompt,
      });
      const text = res.output
        .flatMap((o) => (o.type === "message" ? o.content : []))
        .map((c) => (c.type === "output_text" ? c.text : ""))
        .join("").trim();
      return { summary: text || null, error: text ? null : "The AI returned no summary. Please try again." };
    } catch (e) {
      if (e instanceof GatewayError) {
        console.error("handoff gateway error", e.code, e.ids);
        return { summary: null, error: e.httpStatus === 429 ? "Too many requests — wait a moment and try again." : e.httpStatus === 402 ? "AI credits have run out." : "Couldn't create the summary. Please try again." };
      }
      throw e;
    }
  });
