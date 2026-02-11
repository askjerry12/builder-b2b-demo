import { builder } from "@builder.io/sdk";
import { RenderBuilderContent } from "../../../components/builder";

builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY!);

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function BlogPost(props: Props) {
  const { slug } = await props.params;
  const content = await builder
    .get("blog-article", {
      query: { "data.slug": slug },
      options: { enrich: true },
    })
    .toPromise();

  return (
    <>
      <RenderBuilderContent content={content} model="blog-article" options={{ enrich: true }} />
    </>
  );
}
