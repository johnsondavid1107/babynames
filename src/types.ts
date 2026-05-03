export type NameEntry = {
  id: string;
  name: string;
  origin: string;
  meaning: string;
};

export type LikedEntry = NameEntry & { likedAt: number };
