export type Task = {
  id: number;
  title: string;
  description: string;
  datetime: string;
  priority: 'low' | 'medium' | 'high';
  tags: string[];
};
