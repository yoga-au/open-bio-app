import { createWebHistory, createRouter } from "vue-router";

import StoresView from "../stores/StoresView.vue";
import InventoryView from "../inventory/InventoryView.vue";
import AccountView from "../account/AccountView.vue";

const routes = [
  { path: "/", alias: "/stores", component: StoresView },
  { path: "/inventory", component: InventoryView },
  { path: "/account", component: AccountView },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
