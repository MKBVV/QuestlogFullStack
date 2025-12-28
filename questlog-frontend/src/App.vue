<script setup lang="ts">
import { RouterView } from "vue-router";
import { isLoggedIn, user, logout } from "@/stores/auth";
import { useRouter } from "vue-router";
import Footer from "@/components/footer/Footer.vue";

const router = useRouter();

const handleLogout = async () => {
  try {
    await logout();
    router.push("/login");
  } catch (err) {
    // noop: toast lives in auth views; keep header lightweight
  }
};
</script>

<template>
  <div class="flex flex-col min-h-screen bg-gray-900 text-white">
    <!-- Header -->
    <header class="border-b border-gray-700 bg-gray-950 sticky top-0 z-50">
      <div class="px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 gap-4">
          <!-- Logo (Left) -->
          <router-link
            to="/"
            class="text-2xl font-bold text-blue-400 hover:text-blue-300 transition flex-shrink-0"
          >
            Questlog
          </router-link>

          <!-- Center Navigation -->
          <nav class="flex gap-4 flex-1 justify-center">
            <router-link
              to="/campaigns"
              class="nav-link px-3 py-2 rounded-md text-sm font-medium hover:text-blue-400 transition-colors"
            >
              Campaigns
            </router-link>
            <router-link
              to="/characters"
              class="nav-link px-3 py-2 rounded-md text-sm font-medium hover:text-blue-400 transition-colors"
            >
              Characters
            </router-link>
            <router-link
              to="/quests"
              class="nav-link px-3 py-2 rounded-md text-sm font-medium hover:text-blue-400 transition-colors"
            >
              Quests
            </router-link>
            <router-link
              to="/dice"
              class="nav-link px-3 py-2 rounded-md text-sm font-medium hover:text-blue-400 transition-colors"
            >
              Dice
            </router-link>
            <router-link
              to="/names"
              class="nav-link px-3 py-2 rounded-md text-sm font-medium hover:text-blue-400 transition-colors"
            >
              Names
            </router-link>
            <router-link
              to="/dnd"
              class="nav-link px-3 py-2 rounded-md text-sm font-medium hover:text-blue-400 transition-colors"
            >
              D&D
            </router-link>
          </nav>

          <!-- Right Navigation (Auth) -->
          <div class="flex gap-2 flex-shrink-0">
            <template v-if="isLoggedIn">
              <router-link
                to="/user"
                class="nav-link px-3 py-2 rounded-md text-sm font-medium hover:text-blue-400 transition-colors"
                >User</router-link
              >
              <button
                @click="handleLogout"
                class="btn-animated px-3 py-2 rounded-md text-sm font-medium bg-gray-800 hover:bg-gray-700 transition-colors"
                aria-label="Logout"
              >
                Logout
              </button>
            </template>
            <template v-else>
              <router-link
                to="/login"
                class="nav-link px-3 py-2 rounded-md text-sm font-medium hover:text-blue-400 transition-colors"
                >Login</router-link
              >
              <router-link
                to="/register"
                class="btn-animated px-3 py-2 rounded-md text-sm font-medium bg-blue-600 hover:bg-blue-700 transition-colors"
                >Register</router-link
              >
            </template>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1 w-full">
      <RouterView />
    </main>

    <!-- Footer -->
    <Footer />
  </div>
</template>
