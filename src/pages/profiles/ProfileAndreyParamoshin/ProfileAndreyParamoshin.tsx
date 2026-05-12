import { ProfileCard } from '../../../components/ProfileCard/ProfileCard';
import type { Profile } from '../../../profiles/types';
import photo from './andrey.jpg';

const profile: Profile = {
  fullName: 'Андрей Парамошин',
  tagline: `
    Ремонт агрегатов грузовиков и спецтехники 🚚.
    В душе — теннисист и пивовар 🍺 🎾.
    Организатор TENNIS BEER CUP: турнир по теннису с призами от собственной пивоварни.
    Увлекаюсь теннисом и создаю сообщество вокруг него.
`,
  photoSrc: photo,
  socials: [
    { platform: 'telegram', url: 'https://t.me/ParamoshinAV' },
    { platform: 'max', url: 'https://max.ru/ParamoshinAV' },
    { platform: 'vk', url: 'https://vk.com/ParamoshinAV' },
  ],
};

export function ProfileAndreyParamoshin() {
  return <ProfileCard profile={profile} />;
}
