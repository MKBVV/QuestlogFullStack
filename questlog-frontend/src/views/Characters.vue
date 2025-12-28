<script setup lang="ts">
//characters list view displays all characters owned or associated with the user
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import charactersService from "@/services/characters";
import type { Character } from "@/types";
import axios from "axios";
import { useToast } from "vue-toastification";
import { LoadingSpinner } from "@/components/spinner";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/empty";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/card";
import { Button } from "@/components/button";
import { RouterLink } from "vue-router";

const toast = useToast();
const router = useRouter();
const isLoading = ref(true);
const characters = ref<Character[]>([]);

//fetch all characters on component mount
onMounted(async () => {
  try {
    characters.value = await charactersService.getAllCharacters();
  } catch (error) {
    //display error message; check for 401 auth errors specifically
    if (axios.isAxiosError(error)) {
      const msg =
        error.response?.status === 401
          ? "Please log in to view characters"
          : error.response?.data?.message || "Failed to load characters";
      toast.error(msg);
    } else {
      toast.error("Failed to load characters");
    }
  } finally {
    isLoading.value = false;
  }
});

//extract campaign label from campaign object which can be string or object with properties
function campaignLabel(campaign: any): string {
  if (!campaign) return "Unknown";
  if (typeof campaign === "string") return campaign;
  return campaign.title || campaign.id || "Unknown";
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-black via-red-950 to-black">
    <div class="container mx-auto p-6">
      <div class="flex items-center justify-between mb-6">
        <h1 class="text-4xl font-bold text-amber-400 font-serif tracking-widest">⚔ CHARACTERS</h1>
        <Button @click="router.push('/characters/new')" class="btn-animated btn-primary">
          + NEW CHARACTER
        </Button>
      </div>
      <div v-if="isLoading" class="flex items-center justify-center py-20">
        <LoadingSpinner />
      </div>

      <div v-else-if="characters.length === 0">
        <Empty>
          <EmptyHeader>
            <EmptyTitle class="text-amber-400 font-serif">No Characters Yet</EmptyTitle>
            <EmptyDescription class="text-amber-100">
              You have no characters to display.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>

      <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card
          v-for="ch in characters"
          :key="ch.id"
          class="dnd-card fade-in-up hover:shadow-xl transition-all"
        >
          <CardHeader>
            <CardTitle class="text-amber-400 font-serif">
              <RouterLink
                :to="`/characters/${ch.id}`"
                class="hover:text-amber-300 transition-colors"
              >
                {{ ch.name }}
              </RouterLink>
            </CardTitle>
          </CardHeader>
          <CardContent class="text-sm text-amber-100 space-y-1">
            <p class="text-amber-200">
              {{ ch.race }} <span class="text-amber-400">{{ ch.class }}</span> — Lv
              <span class="text-amber-400">{{ ch.level }}</span>
            </p>
            <p class="text-amber-200">
              Campaign:
              <span class="text-amber-400">{{ campaignLabel((ch as any).campaign) }}</span>
            </p>
            <p v-if="(ch as any).campaign?.dm" class="text-amber-200">
              DM:
              <span class="text-amber-400">{{
                (ch as any).campaign.dm.username || (ch as any).campaign.dm.email
              }}</span>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</template>
