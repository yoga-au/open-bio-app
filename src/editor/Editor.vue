<script setup lang="ts">
import { provide, ref } from "vue";
import Preview from "./Preview.vue";
import Tools from "./tools/Tools.vue";
import {
  editorProvider,
  type EditorContent,
  type LinkButtonType,
} from "./types";

const editorContent = ref<EditorContent>([]);

function updateContent(value: LinkButtonType) {
  editorContent.value.push(value);
}

provide(editorProvider, {
  editorContent: editorContent.value,
  updateContent,
});
</script>

<template>
  <div class="flex">
    <Preview :content="editorContent" />
    <Tools />
  </div>
</template>
