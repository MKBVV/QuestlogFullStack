<script setup lang="ts">
//campaign create/edit view allows users to create new campaigns or edit existing ones
import { onMounted, ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useForm } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import campaignsService from "@/services/campaigns";
import { campaignSchema, type CampaignInput } from "@/schemas/campaign";
import axios from "axios";
import { useToast } from "vue-toastification";
import { Button } from "@/components/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/card";
import { FormField } from "@/components/formfield";
import { Input } from "@/components/input";
import { Spinner } from "@/components/spinner";

const toast = useToast();
const route = useRoute();
const router = useRouter();
const isLoading = ref(false);
const isSaving = ref(false);
//extract campaign id from route params if editing
const campaignId = computed(() => route.params.id as string | undefined);
//check if this is edit mode vs create mode
const isEditMode = computed(() => !!campaignId.value);

const { handleSubmit, values, isSubmitting, setFieldValue } = useForm<CampaignInput>({
  validationSchema: toTypedSchema(campaignSchema),
  initialValues: {
    title: "",
    description: "",
    players: [],
  },
});

//load campaign data if editing on component mount
onMounted(async () => {
  try {
    isLoading.value = true;
    // If editing, load campaign data and populate form
    if (isEditMode.value && campaignId.value) {
      const campaign = await campaignsService.getCampaign(campaignId.value);
      setFieldValue("title", campaign.title);
      setFieldValue("description", campaign.description || "");
      setFieldValue(
        "players",
        ((campaign as any).players || []).map((p: any) => (typeof p === "string" ? p : p.id))
      );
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

//handle form submission for creating or updating campaign
const onSubmit = handleSubmit(async (formValues) => {
  try {
    isSaving.value = true;
    if (isEditMode.value && campaignId.value) {
      //update existing campaign with form values
      await campaignsService.updateCampaign(
        campaignId.value,
        formValues.title,
        formValues.description,
        formValues.players
      );
      toast.success("Campaign updated successfully");
    } else {
      // When creating a campaign, add yourself as a player automatically
      await campaignsService.createCampaign(
        formValues.title,
        formValues.description,
        [] // Empty players array - backend will handle DM being able to create characters
      );
      toast.success("Campaign created successfully");
    }
    router.push("/campaigns");
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.message || "Failed to save campaign");
    } else {
      toast.error("Failed to save campaign");
    }
  } finally {
    isSaving.value = false;
  }
});
</script>

<template>
  <div class="container mx-auto p-6">
    <h1 class="text-3xl font-bold mb-6">{{ isEditMode ? "Edit" : "Create" }} Campaign</h1>

    <div v-if="isLoading" class="flex items-center justify-center py-20">
      <Spinner class="size-8" />
    </div>

    <Card v-else class="max-w-2xl">
      <CardHeader>
        <CardTitle>Campaign Details</CardTitle>
      </CardHeader>
      <CardContent>
        <form @submit.prevent="onSubmit" class="space-y-6">
          <FormField name="title" label="Title" :required="true">
            <Input v-model="values.title" type="text" placeholder="Enter campaign title" />
          </FormField>

          <FormField name="description" label="Description">
            <textarea
              v-model="values.description"
              placeholder="Enter campaign description"
              class="w-full px-3 py-2 border border-input bg-background rounded-md"
              rows="4"
            ></textarea>
          </FormField>

          <div class="flex gap-2">
            <Button type="submit" :disabled="isSubmitting || isSaving">
              {{ isSaving ? "Saving..." : "Save Campaign" }}
            </Button>
            <Button variant="ghost" type="button" @click="router.back()">Cancel</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  </div>
</template>
