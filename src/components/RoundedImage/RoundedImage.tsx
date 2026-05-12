import { useState } from 'react';
import styles from './RoundedImage.module.scss';

/** Нейтральный аватар, если фото не задано или файл не загрузился. */
const AVATAR_PLACEHOLDER_EMOJI = '👤';

interface RoundedImageProps {
  /** Путь из `public`. Пусто / не задано — только эмодзи. */
  src?: string;
  alt: string;
}

export function RoundedImage({ src, alt }: RoundedImageProps) {
  const [failed, setFailed] = useState(false);
  const trimmed = src?.trim();
  const showPhoto = Boolean(trimmed) && !failed;

  return (
    <div className={styles.wrap}>
      {showPhoto ? (
        <img
          className={styles.img}
          src={trimmed}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className={styles.placeholder} role="img" aria-label={alt}>
          <span className={styles.placeholderEmoji} aria-hidden="true">
            {AVATAR_PLACEHOLDER_EMOJI}
          </span>
        </div>
      )}
    </div>
  );
}
