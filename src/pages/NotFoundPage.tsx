import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.scss';

export function NotFoundPage() {
  return (
    <main className={styles.wrap}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Страница не найдена</h1>
      <p className={styles.text}>Проверьте ссылку на NFC-метку или откройте визитку автора.</p>
      <Link className={styles.link} to="/author">
        На главную
      </Link>
    </main>
  );
}
