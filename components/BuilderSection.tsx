"use client";
import { BuilderComponent, useIsPreviewing } from "@builder.io/react";
import "../builder-registry";

interface Props {
  content: any;
  model: string;
}

export function BuilderSection({ content, model }: Props) {
  const isPreviewing = useIsPreviewing();
  if (!content && !isPreviewing) return null;
  return <BuilderComponent content={content} model={model} />;
}
