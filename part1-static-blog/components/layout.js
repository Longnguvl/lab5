
import Link from 'next/link';
import styles from './layout.module.css';

export default function Layout({ children, home }) {
  return (
    <div className={styles.container}>
      <header>
        {home ? (
          <h1>My Static Blog</h1>
        ) : (
          <Link href="/">My Static Blog</Link>
        )}
      </header>

      <main>{children}</main>

      {!home && <Link href="/">Back to home</Link>}
    </div>
  );
}
