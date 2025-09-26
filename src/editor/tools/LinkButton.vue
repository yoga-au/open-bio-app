<script setup lang="ts">
import { inject, ref } from "vue";
import { editorProvider } from "../types";

const showForm = ref(false);
const buttonLink = ref({ url: "", text: "" });

const injectedData = inject(editorProvider);

function handleClick() {
  showForm.value = !showForm.value;
}

function handleSubmit() {
  if (injectedData) {
    injectedData.updateContent({
      id: crypto.randomUUID(),
      type: "link-button",
      url: buttonLink.value.url,
      text: buttonLink.value.text,
    });
  }
}
</script>

<template>
  <button class="btn btn-soft btn-block mb-6" @click="handleClick">
    Add button link
  </button>

  <template v-if="showForm">
    <form @submit.prevent="handleSubmit">
      <fieldset class="fieldset">
        <legend class="fieldset-legend">Link</legend>
        <input
          type="text"
          class="input"
          placeholder="https://example.com"
          v-model="buttonLink.url"
        />
        <p class="label">Enter url to the website</p>
      </fieldset>

      <fieldset class="fieldset">
        <legend class="fieldset-legend">Text</legend>
        <input
          type="text"
          class="input"
          placeholder="Link to website"
          v-model="buttonLink.text"
        />
        <p class="label">Enter text for the button</p>
      </fieldset>

      <button type="submit" class="btn btn-soft btn-block mt-6">Add</button>
    </form>
  </template>
</template>
