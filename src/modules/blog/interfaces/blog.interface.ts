import type { TinaMarkdownContent } from "tinacms/dist/rich-text";

export interface BlogArticleProps {
  data: {
    post?: {
      title?: string | null;
      body?: TinaMarkdownContent | null;
    };
  };
}

export interface BlogPageProps extends BlogArticleProps {
  query: string;
  variables: { relativePath: string };
}
