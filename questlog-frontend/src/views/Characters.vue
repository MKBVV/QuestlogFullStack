<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import charactersService from "@/services/characters";
import type { Character } from "@/types";
import axios from "axios";
import { useToast } from "vue-toastification";
import { Spinner } from "@/components/spinner";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/empty";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/card";
import { Button } from "@/components/button";
import { RouterLink } from "vue-router";

const toast = useToast();
const router = useRouter();
const isLoading = ref(true);
const characters = ref<Character[]>([]);

onMounted(async () => {
  try {
    characters.value = await charactersService.getAllCharacters();
  } catch (error) {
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

function campaignLabel(campaign: any): string {
  if (!campaign) return "Unknown";
  if (typeof campaign === "string") return campaign;
  return campaign.title || campaign.id || "Unknown";
}
</script>

<template>
  <div class="container mx-auto p-6">
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-3xl font-bold">Characters</h1>
      <Button @click="router.push('/characters/new')">+ New Character</Button>
    </div>

    <div v-if="isLoading" class="flex items-center justify-center py-20">
      <Spinner class="size-8" />
    </div>

    <div v-else>
      <div v-if="characters.length === 0">
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No characters yet</EmptyTitle>
            <EmptyDescription> You have no characters to display. </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>

      <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card v-for="ch in characters" :key="ch.id">
          <CardHeader>
            <CardTitle>
              <RouterLink :to="`/characters/${ch.id}`" class="hover:underline">{{
                ch.name
              }}</RouterLink>
            </CardTitle>
          </CardHeader>
          <CardContent class="text-sm text-muted-foreground space-y-1">
            <p>{{ ch.race }} {{ ch.class }} — Lv {{ ch.level }}</p>
            <p>Campaign: {{ campaignLabel((ch as any).campaign) }}</p>
            <p v-if="(ch as any).campaign?.dm">
              DM: {{ (ch as any).campaign.dm.username || (ch as any).campaign.dm.email }}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</template>
