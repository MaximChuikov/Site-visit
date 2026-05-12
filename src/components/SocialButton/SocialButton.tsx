import styles from './SocialButton.module.scss';

interface SocialButtonProps {
  label: string;
  href: string;
  brandColor: string;
  /** PNG в кружке (Telegram, Instagram, Max, VK). */
  iconSrc?: string;
  /** Только для «Личный сайт». */
  emoji?: string;
}

export function SocialButton({ label, href, brandColor, iconSrc, emoji }: SocialButtonProps) {
  const showEmoji = Boolean(emoji);

  return (
    <a
      className={styles.link}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ ['--brand' as string]: brandColor }}
    >
      <span className={styles.iconSlot} aria-hidden="true">
        {showEmoji ? (
          <span className={styles.emoji}>{emoji}</span>
        ) : (
          <img className={styles.iconImg} src={iconSrc} alt="" />
        )}
      </span>
      <span className={styles.label}>{label}</span>
    </a>
  );
}
