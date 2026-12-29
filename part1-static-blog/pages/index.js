
import Link from 'next/link';
import Layout from '../components/layout';

export default function Home() {
  return (
    <Layout home>
      <h2>Welcome to My Static Blog</h2>
      <p>This is my first Next.js Pages Router project.</p>

      <Link href="/about">About</Link>
    </Layout>
  );
}
