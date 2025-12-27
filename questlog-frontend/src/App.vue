<script setup lang="ts">
import { RouterView } from "vue-router";
</script>

<template>
  <div class="min-h-screen bg-gray-900 text-white">
    <!-- Header -->
    <header class="border-b border-gray-700 bg-gray-950">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <router-link
            to="/"
            class="text-2xl font-bold text-blue-400 hover:text-blue-300 transition"
          >
            Questlog
          </router-link>

          <!-- Navigation -->
          <nav class="flex gap-4">
            <router-link
              to="/campaigns"
              class="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700 transition"
            >
              Campaigns
            </router-link>
            <router-link
              to="/characters"
              class="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700 transition"
            >
              Characters
            </router-link>
            <router-link
              to="/quests"
              class="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700 transition"
            >
              Quests
            </router-link>
            <router-link
              to="/dice"
              class="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700 transition"
            >
              Dice
            </router-link>
            <router-link
              to="/names"
              class="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700 transition"
            >
              Names
            </router-link>
            <router-link
              to="/dnd"
              class="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700 transition"
            >
              D&D
            </router-link>
            <router-link
              to="/user"
              class="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700 transition"
            >
              User
            </router-link>
            <router-link
              to="/login"
              class="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700 transition"
            >
              Login
            </router-link>
            <router-link
              to="/register"
              class="px-3 py-2 rounded-md text-sm font-medium bg-blue-600 hover:bg-blue-700 transition"
            >
              Register
            </router-link>
          </nav>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <RouterView />
    </main>
  </div>
</template>
