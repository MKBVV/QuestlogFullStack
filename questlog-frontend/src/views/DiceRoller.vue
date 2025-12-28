<script setup lang="ts">
//dice roller view provides dice rolling functionality for d&d gaming
import { ref, computed } from "vue";
import axios from "axios";
import { useToast } from "vue-toastification";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/card";
import { Button } from "@/components/button";
import { Label } from "@/components/label";
import { Input } from "@/components/input";

const toast = useToast();

//available dice types in standard dnd format
const diceTypes = [4, 6, 8, 10, 12, 20, 100];
const selectedDie = ref<number>(20);
const diceAmount = ref<number>(1);
const rolling = ref(false);
//stores the result of the last dice roll
const lastResult = ref<{
  dieType: string;
  diceAmount: number;
  rolls: number[];
  total: number;
} | null>(null);

//validate dice amount is within acceptable range
const maxDiceMessage = computed(() => {
  if (diceAmount.value < 1) return "Must be at least 1 die";
  if (diceAmount.value > 100) return "Maximum 100 dice";
  return "";
});

const isValidAmount = computed(() => {
  return diceAmount.value >= 1 && diceAmount.value <= 100;
});

//roll specified number of selected dice type via backend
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

//quick roll helper for common single die rolls from shortcut buttons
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

//clear the displayed result to allow fresh rolls
const clearResult = () => {
  lastResult.value = null;
};
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-black via-red-950 to-black">
    <div class="container mx-auto p-6">
      <h1 class="text-4xl font-bold text-amber-400 font-serif tracking-widest mb-6">
        ⚔ DICE ROLLER
      </h1>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Dice Roller Card -->
        <Card class="dnd-card">
          <CardHeader class="border-b-2 border-amber-700">
            <CardTitle class="text-amber-400 font-serif">Roll Dice</CardTitle>
          </CardHeader>
          <CardContent class="space-y-6 pt-6">
            <!-- Die Type Selection -->
            <div class="space-y-3">
              <Label class="text-base font-semibold text-amber-400 font-serif"
                >SELECT DIE TYPE</Label
              >
              <div class="grid grid-cols-4 gap-2">
                <button
                  v-for="die in diceTypes"
                  :key="die"
                  @click="selectedDie = die"
                  :class="[
                    'py-3 px-2 rounded-sm font-bold transition-all text-sm font-serif',
                    selectedDie === die
                      ? 'bg-gradient-to-r from-amber-700 to-amber-600 text-black border-2 border-amber-400'
                      : 'border-2 border-amber-700 bg-red-950 text-amber-400 hover:bg-amber-700/20',
                  ]"
                >
                  d{{ die }}
                </button>
              </div>
            </div>

            <!-- Dice Amount -->
            <div class="space-y-3">
              <Label for="diceAmount" class="text-base font-semibold text-amber-400 font-serif">
                NUMBER OF DICE
              </Label>
              <div class="flex items-center gap-2">
                <button
                  type="button"
                  @click="diceAmount = Math.max(1, diceAmount - 1)"
                  class="px-4 py-2 border-2 border-amber-700 bg-red-950 text-amber-400 rounded-sm hover:bg-amber-700/20 font-bold"
                >
                  −
                </button>
                <input
                  id="diceAmount"
                  v-model.number="diceAmount"
                  type="number"
                  min="1"
                  max="100"
                  class="flex-1 px-3 py-2 border-2 border-amber-700 bg-red-950 rounded-sm text-center text-lg font-semibold text-amber-400"
                />
                <button
                  type="button"
                  @click="diceAmount = Math.min(100, diceAmount + 1)"
                  class="px-4 py-2 border-2 border-amber-700 bg-red-950 text-amber-400 rounded-sm hover:bg-amber-700/20 font-bold"
                >
                  +
                </button>
              </div>
              <p v-if="maxDiceMessage" class="text-sm text-red-400">
                {{ maxDiceMessage }}
              </p>
            </div>

            <!-- Roll Button -->
            <Button
              @click="rollDice"
              :disabled="rolling || !isValidAmount"
              class="w-full py-6 text-lg font-bold btn-animated btn-primary font-serif"
            >
              {{ rolling ? "ROLLING..." : `ROLL ${diceAmount}d${selectedDie}` }}
            </Button>
          </CardContent>
        </Card>

        <!-- Quick Roll Card -->
        <Card class="dnd-card">
          <CardHeader class="border-b-2 border-amber-700">
            <CardTitle class="text-amber-400 font-serif">Quick Roll</CardTitle>
          </CardHeader>
          <CardContent class="space-y-3 pt-6">
            <p class="text-sm text-amber-100 mb-4">Quickly roll a single die of any type</p>
            <div class="grid grid-cols-2 gap-2">
              <button
                v-for="die in diceTypes"
                :key="`quick-${die}`"
                @click="quickRoll(die)"
                :disabled="rolling"
                class="py-3 px-3 border-2 border-amber-700 bg-red-950 text-amber-400 rounded-sm hover:bg-amber-700/20 disabled:opacity-50 font-semibold text-sm transition-colors font-serif"
              >
                d{{ die }}
              </button>
            </div>
          </CardContent>
        </Card>
      </div>

      <!-- Result Card -->
      <Card v-if="lastResult" class="dnd-card mt-6">
        <CardHeader class="border-b-2 border-amber-700">
          <div class="flex items-center justify-between">
            <CardTitle class="text-amber-400 font-serif">LAST ROLL RESULT</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              @click="clearResult"
              class="text-amber-400 hover:text-amber-300"
              >×</Button
            >
          </div>
        </CardHeader>
        <CardContent class="space-y-6 pt-6">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <p class="text-sm text-amber-200 font-serif">DIE TYPE</p>
              <p class="text-2xl font-bold text-amber-400 font-serif">{{ lastResult.dieType }}</p>
            </div>
            <div>
              <p class="text-sm text-amber-200 font-serif">QUANTITY</p>
              <p class="text-2xl font-bold text-amber-400 font-serif">
                {{ lastResult.diceAmount }}
              </p>
            </div>
          </div>

          <!-- Individual Rolls -->
          <div>
            <p class="text-sm font-semibold text-amber-200 mb-2 font-serif">INDIVIDUAL ROLLS</p>
            <div class="flex flex-wrap gap-2">
              <div
                v-for="(roll, index) in lastResult.rolls"
                :key="index"
                class="px-3 py-2 bg-gradient-to-r from-amber-700 to-amber-600 rounded-sm font-semibold text-black border border-amber-500"
              >
                {{ roll }}
              </div>
            </div>
          </div>

          <!-- Total -->
          <div class="border-t-2 border-amber-700 pt-4">
            <p class="text-sm text-amber-200 font-serif">TOTAL</p>
            <p class="text-4xl font-bold text-amber-300 font-serif">
              {{ lastResult.total }}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
</template>
