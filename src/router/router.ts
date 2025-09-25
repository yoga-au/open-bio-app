import { createWebHistory, createRouter } from "vue-router";

import EditorView from "../editor/Editor.vue";

const routes = [{ path: "/", component: EditorView }];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
