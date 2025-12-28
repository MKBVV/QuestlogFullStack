<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<template>
  <footer class="bg-slate-950 border-t border-slate-800 py-12 text-gray-400 mt-12">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <!-- Brand -->
        <div>
          <h3 class="font-bold text-white mb-4">Questlog</h3>
          <p class="text-sm text-gray-500">Your ultimate D&D campaign management companion.</p>
        </div>

        <!-- Features -->
        <div>
          <h4 class="font-semibold text-white mb-4">Features</h4>
          <ul class="space-y-2 text-sm">
            <li>
              <RouterLink to="/campaigns" class="hover:text-blue-400 transition-colors"
                >Campaigns</RouterLink
              >
            </li>
            <li>
              <RouterLink to="/characters" class="hover:text-blue-400 transition-colors"
                >Characters</RouterLink
              >
            </li>
            <li>
              <RouterLink to="/quests" class="hover:text-blue-400 transition-colors"
                >Quests</RouterLink
              >
            </li>
            <li>
              <RouterLink to="/dnd" class="hover:text-blue-400 transition-colors"
                >D&D Reference</RouterLink
              >
            </li>
          </ul>
        </div>

        <!-- Tools -->
        <div>
          <h4 class="font-semibold text-white mb-4">Tools</h4>
          <ul class="space-y-2 text-sm">
            <li>
              <RouterLink to="/dice" class="hover:text-blue-400 transition-colors"
                >Dice Roller</RouterLink
              >
            </li>
            <li>
              <RouterLink to="/names" class="hover:text-blue-400 transition-colors"
                >Name Generator</RouterLink
              >
            </li>
            <li>
              <RouterLink to="/user" class="hover:text-blue-400 transition-colors"
                >User Profile</RouterLink
              >
            </li>
          </ul>
        </div>
      </div>

      <!-- Divider -->
      <div
        class="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
      >
        <p class="text-sm text-gray-500">&copy; 2025 Questlog. All rights reserved.</p>
        <p class="text-sm text-gray-500">Built with Vue 3 & D&D 5e API</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
a {
  display: inline-flex;
  align-items: center;
}
</style>
