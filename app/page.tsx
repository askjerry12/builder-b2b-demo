import { builder } from "@builder.io/sdk";
import { RenderBuilderContent } from "../components/builder";
import FallbackHome from "../components/FallbackHome";

builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY!);

export default async function Homepage() {
  if (!process.env.NEXT_PUBLIC_BUILDER_API_KEY) {
    return <FallbackHome />;
  }

  const content = await builder
    .get("page", {
      userAttributes: { urlPath: "/" },
    })
    .toPromise();

  if (!content) {
    return <FallbackHome />;
  }

  return (
    <RenderBuilderContent
      content={content}
      model="page"
      options={{ enrich: true }}
    />
  );
}
