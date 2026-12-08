import type { GetStaticPaths, GetStaticProps } from "next";
import { BlogArticle } from "@/modules/blog/components/BlogArticle";
import { useTinaVisualEditor } from "@/modules/blog/hooks/useTinaVisualEditor";
import type { BlogPageProps } from "@/modules/blog/interfaces/blog.interface";
import client from "../../../../tina/__generated__/client";

const BlogPage = ({ query, variables, data }: BlogPageProps) => {
  const TinaLiveBlogArticle = useTinaVisualEditor();

  if (TinaLiveBlogArticle) {
    return (
      <TinaLiveBlogArticle query={query} variables={variables} data={data} />
    );
  }

  return <BlogArticle data={data} />;
};

export const getStaticProps: GetStaticProps<BlogPageProps> = async ({
  params,
}) => {
  let data: BlogPageProps["data"] = {};
  let query = "";
  let variables = { relativePath: `${params?.filename}.md` };
  try {
    const res = await client.queries.post(variables);
    query = res.query;
    data = res.data as BlogPageProps["data"];
    variables = res.variables;
  } catch {
    // swallow errors related to document creation
  }

  return { props: { variables, data, query } };
};

export const getStaticPaths: GetStaticPaths = async () => {
  const postsListData = await client.queries.postConnection();

  return {
    paths: (postsListData.data.postConnection.edges ?? []).map((post) => ({
      params: { filename: post?.node?._sys.filename ?? "" },
    })),
    fallback: false,
  };
};

export default BlogPage;
