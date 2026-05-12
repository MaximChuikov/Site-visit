import type { Profile } from '../../../profiles/types';
import styles from './ProfileCard.module.scss';
import { RoundedImage } from '../../../components/RoundedImage/RoundedImage';
import { socialUi } from '../../../profiles/socialPresets';
import { SocialButton } from '../../../components/SocialButton/SocialButton';
import photo from './author.jpg';

/**
 * Визитка автора — `/author`
 */
const profile: Profile = {
  fullName: 'Чуйков Максим',
  tagline: `
  IT-специалист, веб-разработчик с опытом 3 года 💻
  Художественное, инженерное
  моделирование и 3D печать 📐🖨️`,
  photoSrc: photo,
  socials: [
    { platform: 'avito', url: 'https://vk.com/away.php?to=https%3A%2F%2Fwww.avito.ru%2Fchelyabinsk%2Fpredlozheniya_uslug%2Fkrupnoseriynaya_3d_pechat_modelirovanie_8000770924%3Futm_campaign%3Dnative%26utm_medium%3Ditem_page_ios%26utm_source%3Dsoc_sharing_seller&utf=1' },
    { platform: 'telegram', url: 'https://t.me/maximchuikov' },
    { platform: 'vk', url: 'https://vk.com/maxxchkk' },
  ],
};

export function ProfileAuthor() {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <RoundedImage src={profile.photoSrc} alt={profile.fullName} />
        <h1 className={styles.name}>{profile.fullName}</h1>
        <p className={styles.tagline}>{profile.tagline}</p>
      </div>

      <div className={styles.socials}>
        {profile.socials.map((link, index) => {
          const meta = socialUi[link.platform];
          return (
            <SocialButton
              key={`${link.platform}-${index}`}
              label={meta.label}
              href={link.url}
              brandColor={meta.color}
              iconSrc={'iconSrc' in meta ? meta.iconSrc : undefined}
              emoji={'emoji' in meta ? meta.emoji : undefined}
            />
          );
        })}
      </div>
    </article>
  );
}
