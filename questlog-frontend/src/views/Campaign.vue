<script setup lang="ts">
//campaign detail view shows full campaign info including quests players and management options
import { onMounted, ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { RouterLink } from "vue-router";
import campaignsService from "@/services/campaigns";
import questsService from "@/services/quests";
import { user } from "@/stores/auth";
import type { Campaign, Quest, User } from "@/types";
import axios from "axios";
import { useToast } from "vue-toastification";
import { Spinner } from "@/components/spinner";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/empty";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/card";
import { Button } from "@/components/button";

const toast = useToast();
const route = useRoute();
const router = useRouter();
const id = computed(() => route.params.id as string);
const isLoading = ref(true);
const isDeleting = ref(false);
const campaign = ref<Campaign | null>(null);
const questTitles = ref<Map<string, string>>(new Map());
const availableQuests = ref<Quest[]>([]);
const showAddQuestModal = ref(false);
const selectedQuestId = ref("");
const isAddingQuest = ref(false);

//extract user label from user object which can be string or object with properties
function userLabel(u: any): string {
  if (!u) return "Unknown";
  if (typeof u === "string") return u;
  return u.username || (u as User).email || "Unknown";
}

//get quest title from quest data or cached quest titles map
function getQuestTitle(q: any): string {
  const questId = typeof q === "string" ? q : q.quest?.id || q.quest || q.id;
  // If it's already an object with title, use that
  if (typeof q === "object" && q.quest?.title) return q.quest.title;
  if (typeof q === "object" && q.title) return q.title;
  // Otherwise use the fetched title
  return questTitles.value.get(questId) || questId;
}

//check if current logged in user is the dungeon master of this campaign
const isCurrentUserDM = computed(() => {
  if (!campaign.value || !user.value) return false;
  // Compare current user id with campaign DM id
  const dmId =
    typeof (campaign.value as any).dm === "string"
      ? (campaign.value as any).dm
      : (campaign.value as any).dm?.id;
  return user.value.id === dmId;
});

//load campaign details and available quests on component mount
onMounted(async () => {
  try {
    campaign.value = await campaignsService.getCampaign(id.value);

    // Load all available quests to show in add quest modal
    availableQuests.value = await questsService.getAllQuests();
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.message || "Failed to load campaign");
    } else {
      toast.error("Failed to load campaign");
    }
  } finally {
    isLoading.value = false;
  }
});

//delete campaign after user confirmation
async function deleteCampaign() {
  if (!confirm("Are you sure you want to delete this campaign? This cannot be undone.")) return;
  try {
    isDeleting.value = true;
    await campaignsService.deleteCampaign(id.value);
    toast.success("Campaign deleted successfully");
    router.push("/campaigns");
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.message || "Failed to delete campaign");
    } else {
      toast.error("Failed to delete campaign");
    }
  } finally {
    isDeleting.value = false;
  }
}

//add selected quest to campaign
async function addQuestToCampaign() {
  if (!selectedQuestId.value) {
    toast.error("Please select a quest");
    return;
  }

  try {
    isAddingQuest.value = true;
    campaign.value = await campaignsService.addQuestToCampaign(id.value, selectedQuestId.value);
    toast.success("Quest added to campaign");
    showAddQuestModal.value = false;
    selectedQuestId.value = "";
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.message || "Failed to add quest");
    } else {
      toast.error("Failed to add quest");
    }
  } finally {
    isAddingQuest.value = false;
  }
}

async function updateQuestStatus(questId: string, newStatus: "active" | "completed") {
  try {
    campaign.value = await campaignsService.updateQuestStatusInCampaign(
      id.value,
      questId,
      newStatus
    );
    toast.success("Quest status updated");
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.message || "Failed to update quest status");
    } else {
      toast.error("Failed to update quest status");
    }
  }
}

async function removeQuestFromCampaign(questId: string) {
  if (!confirm("Remove this quest from the campaign?")) return;

  try {
    await campaignsService.removeQuestFromCampaign(id.value, questId);
    campaign.value = await campaignsService.getCampaign(id.value);
    toast.success("Quest removed from campaign");
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.message || "Failed to remove quest");
    } else {
      toast.error("Failed to remove quest");
    }
  }
}
</script>

<template>
  <div class="container mx-auto p-6">
    <div class="flex items-center gap-2 mb-6">
      <Button variant="ghost" size="sm" @click="router.back()">← Back</Button>
      <h1 class="text-3xl font-bold">Campaign</h1>
    </div>

    <div v-if="isLoading" class="flex items-center justify-center py-20">
      <Spinner class="size-8" />
    </div>

    <div v-else>
      <div v-if="!campaign">
        <Empty>
          <EmptyHeader>
            <EmptyTitle>Campaign not found</EmptyTitle>
            <EmptyDescription> The requested campaign does not exist. </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>

      <div v-else class="space-y-6">
        <div class="flex gap-2">
          <Button v-if="isCurrentUserDM" @click="router.push(`/campaigns/${id}/edit`)">Edit</Button>
          <Button
            v-if="isCurrentUserDM"
            variant="destructive"
            :disabled="isDeleting"
            @click="deleteCampaign"
          >
            {{ isDeleting ? "Deleting..." : "Delete" }}
          </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>{{ campaign.title }}</CardTitle>
          </CardHeader>
          <CardContent class="space-y-2 text-sm text-muted-foreground">
            <p v-if="campaign.description">{{ campaign.description }}</p>
            <p>DM: {{ userLabel((campaign as any).dm) }}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Players ({{ ((campaign as any).players || []).length }})</CardTitle>
          </CardHeader>
          <CardContent>
            <div
              v-if="!((campaign as any).players || []).length"
              class="text-sm text-muted-foreground"
            >
              No players yet
            </div>
            <ul v-else class="list-disc list-inside text-sm">
              <li v-for="p in (campaign as any).players" :key="typeof p === 'string' ? p : p.id">
                {{ userLabel(p) }}
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quests</CardTitle>
          </CardHeader>
          <CardContent>
            <div
              v-if="!((campaign as any).quests || []).length"
              class="text-sm text-muted-foreground mb-4"
            >
              No quests yet
            </div>
            <ul v-else class="space-y-3 mb-4">
              <li
                v-for="q in (campaign as any).quests"
                :key="typeof q === 'string' ? q : q.quest?.id || q.id"
                class="p-3 border border-input rounded-md flex items-center justify-between"
              >
                <div class="flex-1">
                  <div class="font-medium">{{ getQuestTitle(q) }}</div>
                  <div class="text-xs text-muted-foreground">
                    {{
                      typeof q.quest === "object" && q.quest?.description ? q.quest.description : ""
                    }}
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <select
                    v-if="isCurrentUserDM"
                    :value="q.status || 'active'"
                    @change="(e) => updateQuestStatus(typeof q === 'string' ? q : q.quest?.id || q.id, (e.target as HTMLSelectElement).value as 'active' | 'completed')"
                    class="text-xs px-2 py-1 border border-input bg-background rounded"
                  >
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                  </select>
                  <div v-else class="text-xs px-2 py-1 rounded">
                    {{ q.status || "active" }}
                  </div>
                  <Button
                    v-if="isCurrentUserDM"
                    variant="destructive"
                    size="sm"
                    @click="
                      removeQuestFromCampaign(typeof q === 'string' ? q : q.quest?.id || q.id)
                    "
                  >
                    Remove
                  </Button>
                </div>
              </li>
            </ul>
            <Button v-if="isCurrentUserDM" @click="showAddQuestModal = true" class="w-full"
              >+ Add Quest</Button
            >
          </CardContent>
        </Card>

        <!-- Add Quest Modal -->
        <div
          v-if="showAddQuestModal"
          class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        >
          <Card class="w-96">
            <CardHeader>
              <CardTitle>Add Quest to Campaign</CardTitle>
            </CardHeader>
            <CardContent class="space-y-4">
              <div>
                <label class="text-sm font-medium">Select Quest</label>
                <select
                  v-model="selectedQuestId"
                  class="w-full px-3 py-2 border border-input bg-background rounded-md mt-2"
                >
                  <option value="">Choose a quest...</option>
                  <option
                    v-for="quest in availableQuests"
                    :key="quest.id"
                    :value="quest.id"
                    :disabled="((campaign as any).quests || []).some((q: any) => (typeof q === 'string' ? q : q.quest?.id || q.id) === quest.id)"
                  >
                    {{ quest.title }}
                  </option>
                </select>
              </div>
              <div class="flex gap-2 justify-end">
                <Button variant="ghost" @click="showAddQuestModal = false"> Cancel </Button>
                <Button @click="addQuestToCampaign" :disabled="isAddingQuest || !selectedQuestId">
                  {{ isAddingQuest ? "Adding..." : "Add" }}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  </div>
</template>
