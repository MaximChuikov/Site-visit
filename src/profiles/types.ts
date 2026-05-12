export type SocialPlatform = 'telegram' | 'instagram' | 'max' | 'vk' | 'website' | 'avito';

export interface SocialLink {
  platform: SocialPlatform;
  url: string;
}

/** Данные визитки задаются в каждом файле `pages/profiles/Profile*.tsx`. */
export interface Profile {
  fullName: string;
  tagline: string;
  /** Путь из `public`, например `/profiles/demo.svg`. Без фото — показывается нейтральный эмодзи. */
  photoSrc?: string;
  socials: SocialLink[];
}
