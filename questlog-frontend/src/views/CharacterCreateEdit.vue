<script setup lang="ts">
//character create/edit view allows users to create new characters or edit existing ones with dnd stats
import { onMounted, ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useForm, Field } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import charactersService from "@/services/characters";
import campaignsService from "@/services/campaigns";
import { characterSchema, type CharacterInput } from "@/schemas/character";
import type { Campaign } from "@/types";
import { RACES, CLASSES, GENDERS } from "@/utils/constants";
import axios from "axios";
import { useToast } from "vue-toastification";
import { Button } from "@/components/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/card";
import { FormField } from "@/components/formfield";
import { Input } from "@/components/input";
import { Label } from "@/components/label";
import { Spinner } from "@/components/spinner";

const toast = useToast();
const route = useRoute();
const router = useRouter();
const isLoading = ref(false);
const isSaving = ref(false);
const campaigns = ref<Campaign[]>([]);
//extract character id from route params if editing
const characterId = computed(() => route.params.id as string | undefined);
//check if this is edit mode vs create mode
const isEditMode = computed(() => !!characterId.value);

const { handleSubmit, values, isSubmitting, setFieldValue } = useForm<CharacterInput>({
  validationSchema: toTypedSchema(characterSchema),
  initialValues: {
    name: "",
    class: undefined,
    race: undefined,
    gender: undefined,
    level: 1,
    campaign: "",
  },
});

//load campaign list and character data if editing on component mount
onMounted(async () => {
  try {
    isLoading.value = true;
    // Load all available campaigns to assign character to
    campaigns.value = await campaignsService.getAllCampaigns();

    // If editing, load character data and populate form
    if (isEditMode.value && characterId.value) {
      const character = await charactersService.getCharacter(characterId.value);
      // Use setFieldValue to properly update form values
      setFieldValue("name", character.name);
      setFieldValue("class", character.class);
      setFieldValue("race", character.race);
      setFieldValue("gender", (character as any).gender || "");
      setFieldValue("level", character.level);
      setFieldValue(
        "campaign",
        typeof character.campaign === "string" ? character.campaign : character.campaign.id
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

//handle form submission for creating or updating character
const onSubmit = handleSubmit(async (formValues) => {
  try {
    isSaving.value = true;
    if (isEditMode.value && characterId.value) {
      await charactersService.updateCharacter(
        characterId.value,
        formValues.name,
        formValues.class,
        formValues.race,
        formValues.level,
        formValues.gender
      );
      toast.success("Character updated successfully");
    } else {
      await charactersService.createCharacter(
        formValues.name,
        formValues.class,
        formValues.race,
        formValues.gender,
        formValues.level,
        formValues.campaign
      );
      toast.success("Character created successfully");
    }
    router.push("/characters");
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.message || "Failed to save character");
    } else {
      toast.error("Failed to save character");
    }
  } finally {
    isSaving.value = false;
  }
});
</script>

<template>
  <div class="container mx-auto p-6">
    <h1 class="text-3xl font-bold mb-6">{{ isEditMode ? "Edit" : "Create" }} Character</h1>

    <div v-if="isLoading" class="flex items-center justify-center py-20">
      <Spinner class="size-8" />
    </div>

    <Card v-else class="max-w-2xl">
      <CardHeader>
        <CardTitle>Character Details</CardTitle>
      </CardHeader>
      <CardContent>
        <form @submit.prevent="onSubmit" class="space-y-6">
          <FormField name="name" label="Name" :required="true">
            <Input v-model="values.name" type="text" placeholder="Enter character name" />
          </FormField>

          <div class="grid grid-cols-2 gap-4">
            <Field v-slot="{ field, errorMessage }" name="race">
              <div class="space-y-2">
                <Label for="race">Race <span class="text-destructive">*</span></Label>
                <select
                  id="race"
                  v-bind="field"
                  class="w-full px-3 py-2 border border-input bg-background rounded-md"
                >
                  <option value="">Select a race</option>
                  <option v-for="r in RACES" :key="r" :value="r">{{ r }}</option>
                </select>
                <p v-if="errorMessage" class="text-destructive text-sm">{{ errorMessage }}</p>
              </div>
            </Field>

            <Field v-slot="{ field, errorMessage }" name="class">
              <div class="space-y-2">
                <Label for="class">Class <span class="text-destructive">*</span></Label>
                <select
                  id="class"
                  v-bind="field"
                  class="w-full px-3 py-2 border border-input bg-background rounded-md"
                >
                  <option value="">Select a class</option>
                  <option v-for="c in CLASSES" :key="c" :value="c">{{ c }}</option>
                </select>
                <p v-if="errorMessage" class="text-destructive text-sm">{{ errorMessage }}</p>
              </div>
            </Field>
          </div>

          <Field v-slot="{ field, errorMessage }" name="gender">
            <div class="space-y-2">
              <Label for="gender">Gender <span class="text-destructive">*</span></Label>
              <select
                id="gender"
                v-bind="field"
                class="w-full px-3 py-2 border border-input bg-background rounded-md"
              >
                <option value="">Select a gender</option>
                <option v-for="g in GENDERS" :key="g" :value="g">
                  {{ g.charAt(0).toUpperCase() + g.slice(1) }}
                </option>
              </select>
              <p v-if="errorMessage" class="text-destructive text-sm">{{ errorMessage }}</p>
            </div>
          </Field>

          <div class="grid grid-cols-2 gap-4">
            <Field v-slot="{ field, errorMessage }" name="level">
              <div class="space-y-2">
                <Label for="level">Level <span class="text-destructive">*</span></Label>
                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    @click="setFieldValue('level', Math.max(1, (values.level || 1) - 1))"
                    class="px-3 py-2 border border-input bg-background rounded-md hover:bg-muted"
                  >
                    −
                  </button>
                  <input
                    id="level"
                    v-bind="field"
                    type="number"
                    min="1"
                    max="20"
                    class="w-full px-3 py-2 border border-input bg-background rounded-md text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    @click="setFieldValue('level', Math.min(20, (values.level || 1) + 1))"
                    class="px-3 py-2 border border-input bg-background rounded-md hover:bg-muted"
                  >
                    +
                  </button>
                </div>
                <p v-if="errorMessage" class="text-destructive text-sm">{{ errorMessage }}</p>
              </div>
            </Field>

            <Field v-if="!isEditMode" v-slot="{ field, errorMessage }" name="campaign">
              <div class="space-y-2">
                <Label for="campaign">Campaign <span class="text-destructive">*</span></Label>
                <select
                  id="campaign"
                  v-bind="field"
                  class="w-full px-3 py-2 border border-input bg-background rounded-md"
                >
                  <option value="">
                    {{ campaigns.length === 0 ? "No campaigns available" : "Select a campaign" }}
                  </option>
                  <option v-for="c in campaigns" :key="c.id" :value="c.id">{{ c.title }}</option>
                </select>
                <p v-if="errorMessage" class="text-destructive text-sm">{{ errorMessage }}</p>
              </div>
            </Field>
          </div>

          <div class="flex gap-2">
            <Button type="submit" :disabled="isSubmitting || isSaving">
              {{ isSaving ? "Saving..." : "Save Character" }}
            </Button>
            <Button variant="ghost" type="button" @click="router.back()">Cancel</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  </div>
</template>
