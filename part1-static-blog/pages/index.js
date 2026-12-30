
import Link from 'next/link';
import Layout from '../components/layout';
import { getSortedPostsData } from '../lib/posts';

export async function getStaticProps() {
  const allPostsData = getSortedPostsData();

  return {
    props: {
      allPostsData,
    },
  };
}

export default function Home({ allPostsData }) {
  return (
    <Layout home>
      <h2>Welcome to My Static Blog</h2>
      <p>This is my first Next.js Pages Router project.</p>

      <section>
        <h2>Blog Posts</h2>
        <ul>
          {allPostsData.map(({ slug, date, title }) => (
            <li key={slug}>
              <Link href={`/posts/${slug}`}>{title}</Link>
              <br />
              <small>{date}</small>
            </li>
          ))}
        </ul>
      </section>

      <Link href="/about">About</Link>
    </Layout>
  );
}
