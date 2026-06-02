export interface Card {
  id: string;
  title: string;
  tag?: string;
  summary: string;
  body: string[];
  notes?: string[];
  related?: string[];
}