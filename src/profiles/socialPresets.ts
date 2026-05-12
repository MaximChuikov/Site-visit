import type { SocialPlatform } from './types';

type SocialMeta =
  | { label: string; color: string; iconSrc: string }
  | { label: string; color: string; emoji: string };

export const socialUi: Record<SocialPlatform, SocialMeta> = {
  telegram: { label: 'Telegram', color: '#26A5E4', iconSrc: '/icons/social/telegram.png' },
  instagram: { label: 'Instagram', color: 'linear-gradient(45deg, #f09433, #d62976, #962fbf, #4f5bd5)', iconSrc: '/icons/social/instagram.png' },
  max: { label: 'Max', color: 'linear-gradient(45deg,rgb(36, 76, 208), #7936e3,rgb(46, 97, 208), #9b57dc)', iconSrc: '/icons/social/max.png' },
  vk: { label: 'VK', color: '#0077FF', iconSrc: '/icons/social/vk.png' },
  website: { label: 'Личный сайт', color: '#1a1a1a', emoji: '🌐' },
  avito: { label: 'Avito', color: '#0A7CFF', iconSrc: '/icons/social/avito.png' },
};
