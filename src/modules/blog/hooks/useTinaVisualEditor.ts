import type { ComponentType } from "react";
import { useEffect, useState } from "react";
import type { BlogArticleProps } from "../interfaces/blog.interface";

type LiveComponent = ComponentType<
  BlogArticleProps & { query: string; variables: object }
>;

/**
 * Carga el código cliente de Tina (`useTina`) solo cuando la página corre
 * dentro de un iframe, que es como el editor visual de Tina abre la vista previa.
 * En la vista pública no se descarga.
 */
export function useTinaVisualEditor(): LiveComponent | null {
  const [LiveArticle, setLiveArticle] = useState<LiveComponent | null>(null);

  useEffect(() => {
    if (window.self === window.top) return;

    let cancelled = false;
    import("../components/TinaLiveBlogArticle").then((module) => {
      if (!cancelled) setLiveArticle(() => module.TinaLiveBlogArticle);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return LiveArticle;
}
