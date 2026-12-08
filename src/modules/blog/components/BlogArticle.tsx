import Head from "next/head";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { SITE_NAME } from "@/modules/shared/constants/site.const";
import type { BlogArticleProps } from "../interfaces/blog.interface";

export function BlogArticle({ data }: BlogArticleProps) {
  const postTitle = data?.post?.title?.trim();
  const pageTitle = postTitle ? `${postTitle} | ${SITE_NAME}` : SITE_NAME;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
      </Head>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-neutral-950 focus:px-4 focus:py-3 focus:text-xs focus:font-black focus:uppercase focus:tracking-widest focus:text-white focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-red-600"
      >
        Saltar al contenido principal
      </a>
      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-screen bg-white text-neutral-800 focus:outline-none"
      >
        <article className="mx-auto max-w-prose px-5 py-16 lg:px-8">
          <h1 className="text-4xl font-black uppercase leading-tight tracking-tight text-neutral-950 sm:text-5xl">
            {data?.post?.title}
          </h1>
          <div className="mt-8 space-y-4 text-lg leading-8 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-black [&_h2]:text-neutral-950">
            <TinaMarkdown content={data?.post?.body} />
          </div>
        </article>
        <p className="bg-neutral-100 px-5 py-4 text-center text-sm text-neutral-800">
          ¿Perdido y buscando por dónde empezar?{" "}
          <a
            href="https://tina.io/docs/r/beginner-series"
            className="font-bold text-red-700 underline"
          >
            Consulta esta guía
          </a>{" "}
          para añadir TinaCMS a un sitio Next.js existente.
        </p>
      </main>
    </>
  );
}
