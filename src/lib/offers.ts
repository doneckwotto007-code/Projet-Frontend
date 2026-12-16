export type Offer = {
  id: string;
  title: string;
  description: string;
  skills: string[];
  budgetMin: number;
  budgetMax: number;
  currency: "XOF" | "EUR";
  deadline: string;
  availableTasks: number;
  image: string;
};