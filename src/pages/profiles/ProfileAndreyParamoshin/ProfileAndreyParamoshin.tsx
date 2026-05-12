import { ProfileCard } from '../../../components/ProfileCard/ProfileCard';
import type { Profile } from '../../../profiles/types';
import photo from './andrey.jpg';

const profile: Profile = {
  fullName: 'Андрей Парамошин',
  tagline: 'Фотограф событий и портрет · Москва',
  photoSrc: photo,
  socials: [
    { platform: 'telegram', url: 'https://t.me/' },
    { platform: 'instagram', url: 'https://instagram.com/example_demo' },
    { platform: 'max', url: 'https://max.ru/example_demo' },
    { platform: 'vk', url: 'https://vk.com/example_demo' },
    { platform: 'website', url: 'https://example-demo.com' },
  ],
};

export function ProfileAndreyParamoshin() {
  return <ProfileCard profile={profile} />;
}
