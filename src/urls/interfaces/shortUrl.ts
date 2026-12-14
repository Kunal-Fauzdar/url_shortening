export interface ShortUrl {
  id: string;
  url: string;
  shortCode: string;
  createdAt: Date;
  updatedAt: Date;
  accessCount: number;
}

export interface RequestInput{ 
    url: string 
}