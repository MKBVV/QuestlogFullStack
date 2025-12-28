<script setup lang="ts">
//quests list view displays all quests created by the user with filtering options
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import questsService from "@/services/quests";
import type { Quest } from "@/types";
import axios from "axios";
import { useToast } from "vue-toastification";
import { LoadingSpinner } from "@/components/spinner";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/empty";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/card";
import { RouterLink } from "vue-router";
import { Button } from "@/components/button";

const toast = useToast();
const router = useRouter();
const isLoading = ref(true);
const quests = ref<Quest[]>([]);
const filterStatus = ref<"all" | "active" | "completed">("all");
//compute visible quests based on status filter
const visibleQuests = computed(() =>
  quests.value.filter((q) =>
    filterStatus.value === "all" ? true : q.status === filterStatus.value
  )
);

//fetch all quests on component mount
onMounted(async () => {
  try {
    quests.value = await questsService.getAllQuests();
  } catch (error) {
    //display error message if quest fetch fails
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.message || "Failed to load quests");
    } else {
      toast.error("Failed to load quests");
    }
  } finally {
    isLoading.value = false;
  }
});

//extract campaign label from campaign object which can be string or object with properties
function campaignLabel(campaign: any): string {
  if (!campaign) return "Unknown";
  if (typeof campaign === "string") return campaign;
  return campaign.title || "Unknown";
}

//extract creator label from creator object which can be string or object with properties
function creatorLabel(creator: any): string {
  if (!creator) return "Unknown";
  if (typeof creator === "string") return creator;
  return creator.username || creator.email || "Unknown";
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-black via-red-950 to-black">
    <div class="container mx-auto p-6">
      <div class="flex items-center justify-between mb-6">
        <h1 class="text-4xl font-bold text-amber-400 font-serif tracking-widest">⚔ QUESTS</h1>
        <Button @click="router.push('/quests/new')" class="btn-animated btn-primary"
          >+ NEW QUEST</Button
        >
      </div>

      <div class="mb-6 flex items-center gap-2">
        <Button
          @click="filterStatus = 'all'"
          :class="filterStatus === 'all' ? 'btn-primary' : 'btn-secondary'"
          class="btn-animated"
        >
          ALL
        </Button>
        <Button
          @click="filterStatus = 'active'"
          :class="filterStatus === 'active' ? 'btn-primary' : 'btn-secondary'"
          class="btn-animated"
        >
          ACTIVE
        </Button>
        <Button
          @click="filterStatus = 'completed'"
          :class="filterStatus === 'completed' ? 'btn-primary' : 'btn-secondary'"
          class="btn-animated"
        >
          COMPLETED
        </Button>
      </div>

      <div v-if="isLoading" class="flex items-center justify-center py-20">
        <LoadingSpinner />
      </div>

      <div v-else>
        <div v-if="quests.length === 0">
          <Empty>
            <EmptyHeader>
              <EmptyTitle class="text-amber-400 font-serif">No Quests Yet</EmptyTitle>
              <EmptyDescription class="text-amber-100">
                There are no quests to display. Create one from the backend or as DM.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        </div>

        <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card
            v-for="q in visibleQuests"
            :key="q.id"
            class="dnd-card fade-in-up hover:shadow-xl transition-all"
          >
            <CardHeader>
              <CardTitle class="flex items-center justify-between">
                <RouterLink
                  :to="`/quests/${q.id}`"
                  class="text-amber-400 hover:text-amber-300 transition-colors font-serif"
                >
                  {{ q.title }}
                </RouterLink>
                <span
                  class="text-xs px-2 py-1 rounded-full border font-serif tracking-wide"
                  :class="
                    q.status === 'completed'
                      ? 'text-green-400 border-green-400 bg-green-900/20'
                      : 'text-amber-400 border-amber-400 bg-amber-900/20'
                  "
                >
                  {{ q.status.toUpperCase() }}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent class="text-sm text-amber-100">
              <p class="line-clamp-3 text-amber-100" v-if="q.description">{{ q.description }}</p>
              <p class="mt-2 text-amber-200">
                <strong>Created by:</strong>
                <span class="text-amber-400">{{ creatorLabel(q.createdBy) }}</span>
              </p>
              <p v-if="(q as any).campaign" class="mt-1 text-amber-200">
                Campaign:
                <template v-if="(q as any).campaign && typeof (q as any).campaign !== 'string'">
                  <RouterLink
                    class="text-amber-400 hover:text-amber-300 transition-colors"
                    :to="`/campaigns/${(q as any).campaign.id}`"
                  >
                    {{ campaignLabel((q as any).campaign) }}
                  </RouterLink>
                </template>
                <template v-else>
                  <span class="text-amber-400">{{ campaignLabel((q as any).campaign) }}</span>
                </template>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  </div>
</template>
