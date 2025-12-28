<script setup lang="ts">
//quest create/edit view allows users to create new quests or edit existing ones
import { onMounted, ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useForm, Field } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import questsService from "@/services/quests";
import campaignsService from "@/services/campaigns";
import { questSchema, type QuestInput } from "@/schemas/quest";
import type { Campaign } from "@/types";
import axios from "axios";
import { useToast } from "vue-toastification";
import { Button } from "@/components/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/card";
import { Label } from "@/components/label";
import { Input } from "@/components/input";
import { Spinner } from "@/components/spinner";

const toast = useToast();
const route = useRoute();
const router = useRouter();
const isLoading = ref(false);
const isSaving = ref(false);
const campaigns = ref<Campaign[]>([]);
//extract quest id from route params if editing
const questId = computed(() => route.params.id as string | undefined);
//check if this is edit mode vs create mode
const isEditMode = computed(() => !!questId.value);

const { handleSubmit, values, isSubmitting, setFieldValue } = useForm<QuestInput>({
  validationSchema: toTypedSchema(questSchema),
  initialValues: {
    title: "",
    description: "",
    status: "active",
    campaign: "",
  },
});

//load campaign list and quest data if editing on component mount
onMounted(async () => {
  try {
    isLoading.value = true;
    // Load all available campaigns
    campaigns.value = await campaignsService.getAllCampaigns();

    // If editing, load quest data and populate form
    if (isEditMode.value && questId.value) {
      const quest = await questsService.getQuest(questId.value);
      setFieldValue("title", quest.title);
      setFieldValue("description", quest.description || "");
      setFieldValue("status", quest.status || "active");
      setFieldValue("campaign", "");
    }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.message || "Failed to load data");
    } else {
      toast.error("Failed to load data");
    }
  } finally {
    isLoading.value = false;
  }
});

//handle form submission for creating or updating quest
const onSubmit = handleSubmit(async (formValues) => {
  try {
    isSaving.value = true;
    if (isEditMode.value && questId.value) {
      //update existing quest
      await questsService.updateQuest(
        questId.value,
        formValues.title,
        formValues.description,
        formValues.status
      );
      toast.success("Quest updated successfully");
    } else {
      //create new quest
      await questsService.createQuest(formValues.title, formValues.description);
      toast.success("Quest created successfully");
    }
    router.push("/quests");
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.message || "Failed to save quest");
    } else {
      toast.error("Failed to save quest");
    }
  } finally {
    isSaving.value = false;
  }
});
</script>

<template>
  <div class="container mx-auto p-6">
    <h1 class="text-3xl font-bold mb-6">{{ isEditMode ? "Edit" : "Create" }} Quest</h1>

    <div v-if="isLoading" class="flex items-center justify-center py-20">
      <Spinner class="size-8" />
    </div>

    <Card v-else class="max-w-2xl">
      <CardHeader>
        <CardTitle>Quest Details</CardTitle>
      </CardHeader>
      <CardContent>
        <form @submit.prevent="onSubmit" class="space-y-6">
          <Field v-slot="{ field, errorMessage }" name="title">
            <div class="space-y-2">
              <Label for="title">Title <span class="text-destructive">*</span></Label>
              <Input id="title" v-bind="field" type="text" placeholder="Enter quest title" />
              <p v-if="errorMessage" class="text-destructive text-sm">{{ errorMessage }}</p>
            </div>
          </Field>

          <Field v-slot="{ field, errorMessage }" name="description">
            <div class="space-y-2">
              <Label for="description">Description</Label>
              <textarea
                id="description"
                v-bind="field"
                placeholder="Enter quest description"
                class="w-full px-3 py-2 border border-input bg-background rounded-md"
                rows="4"
              ></textarea>
              <p v-if="errorMessage" class="text-destructive text-sm">{{ errorMessage }}</p>
            </div>
          </Field>

          <Field v-if="isEditMode" v-slot="{ field, errorMessage }" name="status">
            <div class="space-y-2">
              <Label for="status">Status <span class="text-destructive">*</span></Label>
              <select
                id="status"
                v-bind="field"
                class="w-full px-3 py-2 border border-input bg-background rounded-md"
              >
                <option value="">Select a status</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
              </select>
              <p v-if="errorMessage" class="text-destructive text-sm">{{ errorMessage }}</p>
            </div>
          </Field>

          <div class="flex gap-2">
            <Button type="submit" :disabled="isSubmitting || isSaving">
              {{ isSaving ? "Saving..." : "Save Quest" }}
            </Button>
            <Button variant="ghost" type="button" @click="router.back()">Cancel</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  </div>
</template>
