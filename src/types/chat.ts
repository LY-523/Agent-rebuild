export type Role="system" | "user" | "assistant" | "tool";
export type MessageStatus = "idle" | "streaming" | "error"| "done";
export type ToolStatus = "pending" | "running" | "success" | "error" ;
export interface ChatMessage {
id: string;
  role: Role;
  content: string;
  status: MessageStatus;
  createdAt: number;
}
export interface BackendStreamEvent {
  type: "token" | "error" | "done";
  message?: string;
  token?: string;
}