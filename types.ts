export enum EventCategory {
  Event = 'Event',
  Workshop = 'Workshop',
}

export interface EventType {
  id: number;
  title: string;
  category: EventCategory;
  date: string;
  description: string;
  imageUrl: string;
  isUpcoming: boolean;
  details?: {
    agenda?: string[];
    winners?: string[];
  };
  longDescription?: string;
  gallery?: string[];
}

export interface OfficeBearer {
  id: number;
  name: string;
  title: string;
  imageUrl: string;
  bio: string;
}
