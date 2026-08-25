import type { InferUITool, UIMessage } from "ai";
import { z } from "zod";
import type { ArtifactKind } from "@/components/artifact";
import type { createDocument } from "./ai/tools/create-document";
import type { findMentalHealthResources } from "./ai/tools/find-mental-health-resources";
import type { getCbtThoughtReframing } from "./ai/tools/get-cbt-reframing";
import type { getEmergencyHotlines } from "./ai/tools/get-emergency-hotlines";
import type { getWeather } from "./ai/tools/get-weather";
import type { requestSuggestions } from "./ai/tools/request-suggestions";
import type { startGroundingExercise } from "./ai/tools/start-grounding-exercise";
import type { updateDocument } from "./ai/tools/update-document";
import type { Suggestion } from "./db/schema";
import type { AppUsage } from "./usage";

export type DataPart = { type: "append-message"; message: string };

export const messageMetadataSchema = z.object({
  createdAt: z.string(),
});

export type MessageMetadata = z.infer<typeof messageMetadataSchema>;

type weatherTool = InferUITool<typeof getWeather>;
type createDocumentTool = InferUITool<ReturnType<typeof createDocument>>;
type updateDocumentTool = InferUITool<ReturnType<typeof updateDocument>>;
type requestSuggestionsTool = InferUITool<
  ReturnType<typeof requestSuggestions>
>;
type emergencyHotlinesTool = InferUITool<typeof getEmergencyHotlines>;
type groundingExerciseTool = InferUITool<typeof startGroundingExercise>;
type cbtReframingTool = InferUITool<typeof getCbtThoughtReframing>;
type mentalHealthResourcesTool = InferUITool<typeof findMentalHealthResources>;

export type ChatTools = {
  getWeather: weatherTool;
  createDocument: createDocumentTool;
  updateDocument: updateDocumentTool;
  requestSuggestions: requestSuggestionsTool;
  getEmergencyHotlines: emergencyHotlinesTool;
  startGroundingExercise: groundingExerciseTool;
  getCbtThoughtReframing: cbtReframingTool;
  findMentalHealthResources: mentalHealthResourcesTool;
};

export type CustomUIDataTypes = {
  textDelta: string;
  imageDelta: string;
  sheetDelta: string;
  codeDelta: string;
  suggestion: Suggestion;
  appendMessage: string;
  id: string;
  title: string;
  kind: ArtifactKind;
  clear: null;
  finish: null;
  usage: AppUsage;
};

export type ChatMessage = UIMessage<
  MessageMetadata,
  CustomUIDataTypes,
  ChatTools
>;

export type Attachment = {
  name: string;
  url: string;
  contentType: string;
};
