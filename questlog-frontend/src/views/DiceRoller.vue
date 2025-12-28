<script setup lang="ts">
import { ref, computed } from "vue";
import axios from "axios";
import { useToast } from "vue-toastification";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/card";
import { Button } from "@/components/button";
import { Label } from "@/components/label";
import { Input } from "@/components/input";

const toast = useToast();

const diceTypes = [4, 6, 8, 10, 12, 20, 100];
const selectedDie = ref<number>(20);
const diceAmount = ref<number>(1);
const rolling = ref(false);
const lastResult = ref<{
  dieType: string;
  diceAmount: number;
  rolls: number[];
  total: number;
} | null>(null);

const maxDiceMessage = computed(() => {
  if (diceAmount.value < 1) return "Must be at least 1 die";
  if (diceAmount.value > 100) return "Maximum 100 dice";
  return "";
});

const isValidAmount = computed(() => {
  return diceAmount.value >= 1 && diceAmount.value <= 100;
});

const rollDice = async () => {
  if (!isValidAmount.value) {
    toast.error("Dice amount must be between 1 and 100");
    return;
  }

  try {
    rolling.value = true;
    const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
    const response = await axios.get(`${API_BASE}/api/roll/d${selectedDie.value}`, {
      params: {
        diceAmount: diceAmount.value,
      },
    });
    lastResult.value = response.data;
    toast.success(`Rolled ${diceAmount.value}d${selectedDie.value}`);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.error || "Failed to roll dice");
    } else {
      toast.error("Failed to roll dice");
    }
  } finally {
    rolling.value = false;
  }
};

const quickRoll = async (die: number) => {
  selectedDie.value = die;
  diceAmount.value = 1;

  try {
    rolling.value = true;
    const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
    const response = await axios.get(`${API_BASE}/api/roll/d${die}`, {
      params: {
        diceAmount: 1,
      },
    });
    lastResult.value = response.data;
    toast.success(`Rolled d${die}`);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.error || "Failed to roll dice");
    } else {
      toast.error("Failed to roll dice");
    }
  } finally {
    rolling.value = false;
  }
};

const clearResult = () => {
  lastResult.value = null;
};
</script>

<template>
  <div class="container mx-auto p-6">
    <h1 class="text-3xl font-bold mb-6">Dice Roller</h1>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Dice Roller Card -->
      <Card>
        <CardHeader>
          <CardTitle>Roll Dice</CardTitle>
        </CardHeader>
        <CardContent class="space-y-6">
          <!-- Die Type Selection -->
          <div class="space-y-3">
            <Label class="text-base font-semibold">Select Die Type</Label>
            <div class="grid grid-cols-4 gap-2">
              <button
                v-for="die in diceTypes"
                :key="die"
                @click="selectedDie = die"
                :class="[
                  'py-3 px-2 rounded-md font-bold transition-colors text-sm',
                  selectedDie === die
                    ? 'bg-blue-600 text-white'
                    : 'border border-input bg-background hover:bg-muted',
                ]"
              >
                d{{ die }}
              </button>
            </div>
          </div>

          <!-- Dice Amount -->
          <div class="space-y-3">
            <Label for="diceAmount" class="text-base font-semibold"> Number of Dice </Label>
            <div class="flex items-center gap-2">
              <button
                type="button"
                @click="diceAmount = Math.max(1, diceAmount - 1)"
                class="px-4 py-2 border border-input bg-background rounded-md hover:bg-muted"
              >
                −
              </button>
              <input
                id="diceAmount"
                v-model.number="diceAmount"
                type="number"
                min="1"
                max="100"
                class="flex-1 px-3 py-2 border border-input bg-background rounded-md text-center text-lg font-semibold"
              />
              <button
                type="button"
                @click="diceAmount = Math.min(100, diceAmount + 1)"
                class="px-4 py-2 border border-input bg-background rounded-md hover:bg-muted"
              >
                +
              </button>
            </div>
            <p v-if="maxDiceMessage" class="text-sm text-destructive">
              {{ maxDiceMessage }}
            </p>
          </div>

          <!-- Roll Button -->
          <Button
            @click="rollDice"
            :disabled="rolling || !isValidAmount"
            class="w-full py-6 text-lg font-bold"
          >
            {{ rolling ? "Rolling..." : `Roll ${diceAmount}d${selectedDie}` }}
          </Button>
        </CardContent>
      </Card>

      <!-- Quick Roll Card -->
      <Card>
        <CardHeader>
          <CardTitle>Quick Roll</CardTitle>
        </CardHeader>
        <CardContent class="space-y-3">
          <p class="text-sm text-muted-foreground mb-4">Quickly roll a single die of any type</p>
          <div class="grid grid-cols-2 gap-2">
            <button
              v-for="die in diceTypes"
              :key="`quick-${die}`"
              @click="quickRoll(die)"
              :disabled="rolling"
              class="py-3 px-3 border border-input bg-background rounded-md hover:bg-muted disabled:opacity-50 font-semibold text-sm transition-colors"
            >
              d{{ die }}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>

    <!-- Result Card -->
    <Card v-if="lastResult" class="mt-6">
      <CardHeader>
        <div class="flex items-center justify-between">
          <CardTitle>Last Roll Result</CardTitle>
          <Button variant="ghost" size="sm" @click="clearResult">×</Button>
        </div>
      </CardHeader>
      <CardContent class="space-y-6">
        <div class="grid grid-cols-2 gap-4">
          <div>
            <p class="text-sm text-muted-foreground">Die Type</p>
            <p class="text-2xl font-bold">{{ lastResult.dieType }}</p>
          </div>
          <div>
            <p class="text-sm text-muted-foreground">Quantity</p>
            <p class="text-2xl font-bold">{{ lastResult.diceAmount }}</p>
          </div>
        </div>

        <!-- Individual Rolls -->
        <div>
          <p class="text-sm font-semibold text-muted-foreground mb-2">Individual Rolls</p>
          <div class="flex flex-wrap gap-2">
            <div
              v-for="(roll, index) in lastResult.rolls"
              :key="index"
              class="px-3 py-2 bg-blue-100 dark:bg-blue-900 rounded-md font-semibold text-blue-900 dark:text-blue-100"
            >
              {{ roll }}
            </div>
          </div>
        </div>

        <!-- Total -->
        <div class="border-t border-input pt-4">
          <p class="text-sm text-muted-foreground">Total</p>
          <p class="text-4xl font-bold text-green-600 dark:text-green-400">
            {{ lastResult.total }}
          </p>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
