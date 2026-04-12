export type ReportCategory =
  | "phishing"
  | "investment"
  | "romance"
  | "marketplace"
  | "other";

export type ReportScamPayload = {
  category: ReportCategory;
  description: string;
  contactValue: string;
  contactType: "phone" | "email" | "url";
  evidence?: File | null;
};
