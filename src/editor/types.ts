import type { InjectionKey } from "vue";

export type ContentVariantUnion = "link-button";

export type BaseContent = { id: string; type: ContentVariantUnion };

export type LinkButtonType = {
  url: string;
  text: string;
} & BaseContent;

export type EditorContent = Array<LinkButtonType>;

export const editorProvider = Symbol() as InjectionKey<{
  editorContent: EditorContent;
  updateContent: (value: LinkButtonType) => void;
}>;
