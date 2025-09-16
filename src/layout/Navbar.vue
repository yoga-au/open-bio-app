<template>
  <nav class="navbar bg-base-300 shadow-sm sticky top-0">
    <div class="">
      <RouterLink to="/" class="btn btn-ghost text-xl">OpenStore</RouterLink>
    </div>
    <div class="flex-none">
      <ul class="menu menu-horizontal px-1">
        <li><RouterLink to="/stores">Stores</RouterLink></li>
        <li><RouterLink to="/inventory">Inventory</RouterLink></li>
        <li><RouterLink to="/account">Account</RouterLink></li>
      </ul>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>
