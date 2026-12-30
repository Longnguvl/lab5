
import Layout from '../../components/layout';
import { getPostData, getSortedPostsData } from '../../lib/posts';

export async function getStaticPaths() {
  const allPostsData = getSortedPostsData();

  return {
    paths: allPostsData.map((post) => ({
      params: {
        slug: post.slug,
      },
    })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const postData = await getPostData(params.slug);

  return {
    props: {
      postData,
    },
  };
}

export default function Post({ postData }) {
  return (
    <Layout>
      <article>
        <h1>{postData.title}</h1>
        <small>{postData.date}</small>

        <div
          dangerouslySetInnerHTML={{
            __html: postData.contentHtml,
          }}
        />
      </article>
    </Layout>
  );
}
