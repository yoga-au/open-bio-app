import { createWebHistory, createRouter } from "vue-router";

import HomeView from "../home/HomeView.vue";

const routes = [{ path: "/", component: HomeView }];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
