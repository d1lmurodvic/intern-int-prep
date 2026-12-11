export type Topic = 'HTML' | 'CSS' | 'JavaScript' | 'React' | 'AI Engineering';
export type Level = 'Oson' | 'O‘rta' | 'Qiyin';
export type InterviewQuestion = { id: string; topic: string; level: Level; question: string; answer: string };
export type QuizOption = { id: string; text: string };
export type QuizQuestion = { id: string; topic: Topic; level: Level; type: 'single' | 'multi' | 'boolean' | 'fill' | 'output'; prompt: string; code?: string; options?: QuizOption[]; answer: string[]; explanation: string; hint: string };
export type Attempt = { date: string; score: number; total: number; topic: string; durationSeconds: number };
