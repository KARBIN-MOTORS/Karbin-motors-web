import { useTina } from "tinacms/dist/react";
import type { BlogArticleProps } from "../interfaces/blog.interface";
import { BlogArticle } from "./BlogArticle";

type TinaLiveBlogArticleProps = BlogArticleProps & {
  query: string;
  variables: object;
};

export function TinaLiveBlogArticle({
  query,
  variables,
  data,
}: TinaLiveBlogArticleProps) {
  const live = useTina({ query, variables, data });

  return <BlogArticle data={live.data as BlogArticleProps["data"]} />;
}
