import type { InjectionKey } from "vue";

export type LinkButtonType = {
  value: string;
};

export type EditorContent = Array<LinkButtonType>;

export const editorProvider = Symbol() as InjectionKey<{
  editorContent: EditorContent;
  updateContent: (value: LinkButtonType) => void;
}>;
