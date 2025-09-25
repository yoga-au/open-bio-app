<script setup lang="ts">
import { inject } from "vue";
import { editorProvider } from "../types";

const injectedData = inject(editorProvider);

function handleClick() {
  if (injectedData) {
    injectedData.updateContent({ value: "link button" });
  }
}
</script>

<template>
  <button class="btn btn-soft btn-block" @click="handleClick">
    Add button link
  </button>
</template>
