<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import questsService from "@/services/quests";
import type { Quest } from "@/types";
import axios from "axios";
import { useToast } from "vue-toastification";
import { D20Spinner, SkeletonCard } from "@/components/spinner";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/empty";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/card";
import { RouterLink } from "vue-router";
import { Button } from "@/components/button";

const toast = useToast();
const router = useRouter();
const isLoading = ref(true);
const quests = ref<Quest[]>([]);
const filterStatus = ref<"all" | "active" | "completed">("all");
const visibleQuests = computed(() =>
  quests.value.filter((q) =>
    filterStatus.value === "all" ? true : q.status === filterStatus.value
  )
);

onMounted(async () => {
  try {
    quests.value = await questsService.getAllQuests();
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.message || "Failed to load quests");
    } else {
      toast.error("Failed to load quests");
    }
  } finally {
    isLoading.value = false;
  }
});

function campaignLabel(campaign: any): string {
  if (!campaign) return "Unknown";
  if (typeof campaign === "string") return campaign;
  return campaign.title || "Unknown";
}

function creatorLabel(creator: any): string {
  if (!creator) return "Unknown";
  if (typeof creator === "string") return creator;
  return creator.username || creator.email || "Unknown";
}
</script>

<template>
  <div class="container mx-auto p-6">
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-3xl font-bold">Quests</h1>
      <Button @click="router.push('/quests/new')">+ New Quest</Button>
    </div>

    <div class="mb-6 flex items-center gap-2">
      <Button
        :variant="filterStatus === 'all' ? 'default' : 'outline'"
        @click="filterStatus = 'all'"
        >All</Button
      >
      <Button
        :variant="filterStatus === 'active' ? 'default' : 'outline'"
        @click="filterStatus = 'active'"
        >Active</Button
      >
      <Button
        :variant="filterStatus === 'completed' ? 'default' : 'outline'"
        @click="filterStatus = 'completed'"
        >Completed</Button
      >
    </div>

    <div v-if="isLoading">
      <D20Spinner />
      <div class="grid gap-4 mt-8">
        <SkeletonCard />
      </div>
    </div>

    <div v-else>
      <div v-if="quests.length === 0">
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No quests yet</EmptyTitle>
            <EmptyDescription>
              There are no quests to display. Create one from the backend or as DM.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>

      <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card v-for="q in visibleQuests" :key="q.id">
          <CardHeader>
            <CardTitle class="flex items-center justify-between">
              <RouterLink :to="`/quests/${q.id}`" class="hover:underline">{{ q.title }}</RouterLink>
              <span
                class="text-xs px-2 py-1 rounded-full border"
                :class="
                  q.status === 'completed'
                    ? 'text-green-500 border-green-500'
                    : 'text-amber-500 border-amber-500'
                "
              >
                {{ q.status }}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent class="text-sm text-muted-foreground">
            <p class="line-clamp-3" v-if="q.description">{{ q.description }}</p>
            <p class="mt-2"><strong>Created by:</strong> {{ creatorLabel(q.createdBy) }}</p>
            <p v-if="(q as any).campaign" class="mt-1">
              Campaign:
              <template v-if="(q as any).campaign && typeof (q as any).campaign !== 'string'">
                <RouterLink class="hover:underline" :to="`/campaigns/${(q as any).campaign.id}`">
                  {{ campaignLabel((q as any).campaign) }}
                </RouterLink>
              </template>
              <template v-else>
                {{ campaignLabel((q as any).campaign) }}
              </template>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</template>
