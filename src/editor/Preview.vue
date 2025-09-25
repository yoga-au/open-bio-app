<script setup lang="ts">
import { inject } from "vue";
import { editorProvider } from "./types";

const injectedData = inject(editorProvider);
const content = injectedData?.editorContent;
</script>

<template>
  <div class="flex-1 m-6">
    <div
      class="max-w-[580px] min-h-[80dvh] mx-auto p-6 border border-dashed border-gray-600 rounded-lg"
    >
      <template v-for="item in content" :key="item.value">
        <button class="btn w-full rounded">
          {{ item.value }}
        </button>
      </template>
    </div>
  </div>
</template>
