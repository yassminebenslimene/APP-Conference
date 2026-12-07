export interface Conference {
  id: number;
  title: string;
  description: string;
  topic: string;
  date: Date;
  place: string;
  maxParticipants: number;
  nbParticipants: number;
}
