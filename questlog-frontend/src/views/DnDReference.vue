<script setup lang="ts">
//dnd reference view provides browsable and searchable d&d 5e game data including spells monsters classes rules and equipment
import { ref, onMounted, watch } from "vue";
import axios from "axios";
import { useToast } from "vue-toastification";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/card";
import { Button } from "@/components/button";
import { Input } from "@/components/input";
import type {
  SpellSummary,
  MonsterSummary,
  ClassSummary,
  RuleSectionSummary,
  EquipmentSummary,
  SearchResults,
} from "@/types/dnd";

const toast = useToast();

type TabType = "spells" | "monsters" | "classes" | "rules" | "equipment" | "search";

const activeTab = ref<TabType>("spells");
const searchQuery = ref("");
const loading = ref(false);

// Data storage for each tab type (typed)
const spells = ref<SpellSummary[]>([]);
const monsters = ref<MonsterSummary[]>([]);
const classes = ref<ClassSummary[]>([]);
const rules = ref<RuleSectionSummary[]>([]);
const equipment = ref<EquipmentSummary[]>([]);
const searchResults = ref<SearchResults | null>(null);

// Selected item details modal
const selectedItem = ref<any>(null);
const showDetails = ref(false);

// Pagination controls
const currentPage = ref(1);
const itemsPerPage = 30;

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

//define all available tabs with their api endpoints
const tabs = [
  { id: "spells", label: "Spells", endpoint: `${API_BASE}/api/dnd/spells` },
  { id: "monsters", label: "Monsters", endpoint: `${API_BASE}/api/dnd/monsters` },
  { id: "classes", label: "Classes", endpoint: `${API_BASE}/api/dnd/classes` },
  { id: "rules", label: "Rules", endpoint: `${API_BASE}/api/dnd/rules` },
  { id: "equipment", label: "Equipment", endpoint: `${API_BASE}/api/dnd/equipment` },
];

// Load data for a tab
const loadTabData = async (tab: TabType) => {
  if (tab === "search") return;

  loading.value = true;
  try {
    const tabConfig = tabs.find((t) => t.id === tab);
    if (!tabConfig) return;

    //fetch data from dnd api endpoint
    const response = await axios.get(tabConfig.endpoint);

    //populate appropriate ref based on tab type
    switch (tab) {
      case "spells":
        spells.value = response.data.spells || [];
        break;
      case "monsters":
        monsters.value = response.data.monsters || [];
        break;
      case "classes":
        classes.value = response.data.classes || [];
        break;
      case "rules":
        rules.value = response.data.sections || [];
        break;
      case "equipment":
        equipment.value = response.data.equipment || [];
        break;
    }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.error || `Failed to load ${tab}`);
    } else {
      toast.error(`Failed to load ${tab}`);
    }
  } finally {
    loading.value = false;
  }
};

// Search functionality
const performSearch = async () => {
  if (!searchQuery.value.trim()) {
    toast.error("Please enter a search term");
    return;
  }

  loading.value = true;
  activeTab.value = "search";

  try {
    const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
    const response = await axios.get<SearchResults>(`${API_BASE}/api/dnd/search`, {
      params: { name: searchQuery.value },
    });
    searchResults.value = response.data;
    toast.success(`Found ${response.data.total} results`);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.error || "Search failed");
    } else {
      toast.error("Search failed");
    }
  } finally {
    loading.value = false;
  }
};

// View item details
const viewDetails = async (type: string, index: string) => {
  loading.value = true;
  try {
    const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
    const response = await axios.get(`${API_BASE}/api/dnd/${type}/${index}`);
    selectedItem.value = response.data;
    showDetails.value = true;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      toast.error(error.response?.data?.error || "Failed to load details");
    } else {
      toast.error("Failed to load details");
    }
  } finally {
    loading.value = false;
  }
};

const closeDetails = () => {
  showDetails.value = false;
  selectedItem.value = null;
};

// Watch tab changes
watch(activeTab, (newTab) => {
  if (newTab !== "search") {
    searchResults.value = null;
    currentPage.value = 1;
    loadTabData(newTab);
  }
});

// Load initial data
onMounted(() => {
  loadTabData("spells");
});

const getCurrentData = () => {
  switch (activeTab.value) {
    case "spells":
      return spells.value;
    case "monsters":
      return monsters.value;
    case "classes":
      return classes.value;
    case "rules":
      return rules.value;
    case "equipment":
      return equipment.value;
    default:
      return [];
  }
};

const getPaginatedData = () => {
  const data = getCurrentData();
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return data.slice(start, end);
};

const totalPages = () => {
  return Math.ceil(getCurrentData().length / itemsPerPage);
};

const goToPage = (page: number) => {
  currentPage.value = page;
  window.scrollTo({ top: 0, behavior: "smooth" });
};
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-black via-red-950 to-black">
    <div class="container mx-auto p-6">
      <h1 class="text-4xl font-bold text-amber-400 font-serif tracking-widest mb-6">
        ⚔ D&D 5E REFERENCE
      </h1>

      <!-- Search Bar -->
      <Card class="dnd-card mb-6">
        <CardContent class="pt-6">
          <div class="flex gap-2">
            <Input
              v-model="searchQuery"
              placeholder="Search spells, monsters, equipment..."
              @keyup.enter="performSearch"
              class="flex-1 search-animated focus:outline-none bg-red-950 border-amber-700 text-amber-100"
            />
            <Button @click="performSearch" :disabled="loading" class="btn-animated btn-primary">
              {{ loading && activeTab === "search" ? "SEARCHING..." : "SEARCH" }}
            </Button>
          </div>
        </CardContent>
      </Card>

      <!-- Tabs -->
      <div class="flex gap-2 mb-6 flex-wrap">
        <Button
          v-for="tab in tabs"
          :key="tab.id"
          :class="activeTab === tab.id ? 'btn-primary' : 'btn-secondary'"
          class="btn-animated font-serif uppercase"
          @click="activeTab = tab.id as TabType"
        >
          {{ tab.label }}
        </Button>
      </div>

      <!-- Search Results -->
      <div v-if="activeTab === 'search' && searchResults">
        <Card class="dnd-card mb-6">
          <CardHeader class="border-b-2 border-amber-700">
            <CardTitle class="text-amber-400 font-serif"
              >Search Results for "{{ searchResults.query }}"</CardTitle
            >
            <CardDescription class="text-amber-100"
              >Found {{ searchResults.total }} results</CardDescription
            >
          </CardHeader>
          <CardContent class="space-y-4 pt-6">
            <!-- Spells Results -->
            <div v-if="searchResults.results.spells.length > 0">
              <h3 class="text-amber-400 font-serif font-semibold mb-4">
                📜 Spells ({{ searchResults.results.spells.length }})
              </h3>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <button
                  v-for="spell in searchResults.results.spells"
                  :key="spell.index"
                  @click="viewDetails('spells', spell.index)"
                  class="p-3 dnd-card border-2 border-amber-700 text-amber-400 hover:shadow-lg transition font-serif text-left"
                >
                  {{ spell.name }}
                </button>
              </div>
            </div>

            <!-- Monsters Results -->
            <div v-if="searchResults.results.monsters.length > 0">
              <h3 class="text-amber-400 font-serif font-semibold mb-4 mt-6">
                🐉 Monsters ({{ searchResults.results.monsters.length }})
              </h3>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <button
                  v-for="monster in searchResults.results.monsters"
                  :key="monster.index"
                  @click="viewDetails('monsters', monster.index)"
                  class="p-3 dnd-card border-2 border-amber-700 text-amber-400 hover:shadow-lg transition font-serif text-left"
                >
                  {{ monster.name }}
                </button>
              </div>
            </div>

            <!-- Equipment Results -->
            <div v-if="searchResults.results.equipment.length > 0">
              <h3 class="text-amber-400 font-serif font-semibold mb-4 mt-6">
                ⚔️ Equipment ({{ searchResults.results.equipment.length }})
              </h3>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <button
                  v-for="item in searchResults.results.equipment"
                  :key="item.index"
                  @click="viewDetails('equipment', item.index)"
                  class="p-3 dnd-card border-2 border-amber-700 text-amber-400 hover:shadow-lg transition font-serif text-left"
                >
                  {{ item.name }}
                </button>
              </div>
            </div>

            <div v-if="searchResults.total === 0" class="text-center py-8 text-amber-100">
              No results found for your search.
            </div>
          </CardContent>
        </Card>
      </div>

      <!-- Tab Content -->
      <div v-else>
        <Card class="dnd-card">
          <CardHeader class="border-b-2 border-amber-700">
            <CardTitle class="text-amber-400 font-serif capitalize"
              >⚔ {{ activeTab.toUpperCase() }}</CardTitle
            >
            <CardDescription class="text-amber-100">
              {{ loading ? "LOADING..." : `${getCurrentData().length} items` }}
            </CardDescription>
          </CardHeader>
          <CardContent class="pt-6">
            <div v-if="loading" class="flex items-center justify-center py-12 text-amber-100">
              <span class="spinner"></span>
              Loading...
            </div>
            <div
              v-else-if="getCurrentData().length === 0"
              class="flex items-center justify-center py-12 text-amber-100 text-center"
            >
              No {{ activeTab }} found
            </div>
            <div v-else>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <button
                  v-for="item in getPaginatedData()"
                  :key="item.index"
                  @click="viewDetails(activeTab, item.index)"
                  class="p-3 dnd-card border-2 border-amber-700 text-amber-400 hover:shadow-lg transition font-serif text-left"
                >
                  {{ item.name }}
                </button>
              </div>

              <!-- Pagination -->
              <div v-if="totalPages() > 1" class="flex justify-center items-center gap-2 mt-8">
                <Button
                  :class="
                    currentPage === 1
                      ? 'btn-secondary opacity-50 cursor-not-allowed'
                      : 'btn-secondary'
                  "
                  @click="goToPage(currentPage - 1)"
                  :disabled="currentPage === 1"
                  class="btn-animated font-serif uppercase"
                >
                  ← PREVIOUS
                </Button>

                <div class="flex gap-1">
                  <Button
                    v-for="page in totalPages()"
                    :key="page"
                    :class="currentPage === page ? 'btn-primary' : 'btn-secondary'"
                    @click="goToPage(page)"
                    class="btn-animated min-w-[40px] font-serif"
                    v-show="
                      page === 1 ||
                      page === totalPages() ||
                      (page >= currentPage - 2 && page <= currentPage + 2)
                    "
                  >
                    {{ page }}
                  </Button>
                </div>

                <Button
                  :class="
                    currentPage === totalPages()
                      ? 'btn-secondary opacity-50 cursor-not-allowed'
                      : 'btn-secondary'
                  "
                  @click="goToPage(currentPage + 1)"
                  :disabled="currentPage === totalPages()"
                  class="btn-animated font-serif uppercase"
                >
                  NEXT →
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <!-- Details Modal -->
      <div
        v-if="showDetails && selectedItem"
        class="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
        @click.self="closeDetails"
      >
        <Card class="dnd-card max-w-2xl w-full max-h-[80vh] overflow-y-auto">
          <CardHeader class="border-b-2 border-amber-700">
            <div class="flex justify-between items-start">
              <CardTitle class="text-amber-400 font-serif text-2xl">{{
                selectedItem.name
              }}</CardTitle>
              <button
                @click="closeDetails"
                class="text-amber-400 hover:text-amber-300 text-2xl font-bold"
              >
                ✕
              </button>
            </div>
          </CardHeader>
          <CardContent class="space-y-3">
            <div v-for="(value, key) in selectedItem" :key="String(key)">
              <template v-if="String(key) !== 'index' && String(key) !== 'url' && value">
                <div class="border-b border-amber-700 pb-2">
                  <h4 class="font-serif uppercase text-amber-400 text-sm tracking-wide">
                    {{ String(key).replace(/_/g, " ") }}
                  </h4>
                  <div v-if="Array.isArray(value)" class="mt-2">
                    <div v-if="value.length === 0" class="text-amber-100 text-sm">None</div>
                    <ul v-else class="list-disc list-inside text-amber-100">
                      <li v-for="(item, i) in value" :key="i" class="text-sm">
                        <template v-if="typeof item === 'object'">
                          {{ item.name || item.desc || JSON.stringify(item) }}
                        </template>
                        <template v-else>{{ item }}</template>
                      </li>
                    </ul>
                  </div>
                  <div v-else-if="typeof value === 'object'" class="mt-2 text-sm text-amber-100">
                    {{ value.name || JSON.stringify(value, null, 2) }}
                  </div>
                  <p v-else class="mt-2 text-sm text-amber-100">{{ value }}</p>
                </div>
              </template>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</template>
