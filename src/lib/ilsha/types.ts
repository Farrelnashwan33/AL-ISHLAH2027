export type IlshaRole = "user" | "assistant";

export interface IlshaMessage {
  id: string;
  role: IlshaRole;
  content: string;
  category?: "islam" | "masjid" | "dakwah" | "refusal" | "greeting";
  sources?: string[];
  createdAt?: string;
}

export interface IlshaChatRequest {
  message: string;
  history?: Array<{
    role: IlshaRole;
    content: string;
  }>;
}

export interface IlshaChatResponse {
  reply: string;
  category: "islam" | "masjid" | "dakwah" | "refusal";
  sources: string[];
  mode: "llm" | "verified-knowledge";
}
