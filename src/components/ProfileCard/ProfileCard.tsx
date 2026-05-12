import { Link } from 'react-router-dom';
import type { Profile } from '../../profiles/types';
import { socialUi } from '../../profiles/socialPresets';
import { RoundedImage } from '../RoundedImage/RoundedImage';
import { SocialButton } from '../SocialButton/SocialButton';
import styles from './ProfileCard.module.scss';

interface ProfileCardProps {
  profile: Profile;
}

export function ProfileCard({ profile }: ProfileCardProps) {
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

      <div className={styles.footer}>
        <Link className={styles.authorLink} to="/author">
          Автор визитки
        </Link>
      </div>
    </article>
  );
}
