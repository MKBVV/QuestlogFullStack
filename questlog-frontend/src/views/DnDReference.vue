<script setup lang="ts">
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

// Data storage (typed)
const spells = ref<SpellSummary[]>([]);
const monsters = ref<MonsterSummary[]>([]);
const classes = ref<ClassSummary[]>([]);
const rules = ref<RuleSectionSummary[]>([]);
const equipment = ref<EquipmentSummary[]>([]);
const searchResults = ref<SearchResults | null>(null);

// Selected item details
const selectedItem = ref<any>(null);
const showDetails = ref(false);

// Pagination
const currentPage = ref(1);
const itemsPerPage = 30;

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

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

    const response = await axios.get(tabConfig.endpoint);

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
  <div class="container mx-auto p-6">
    <h1 class="text-3xl font-bold mb-6">D&D 5e Reference</h1>

    <!-- Search Bar -->
    <Card class="mb-6">
      <CardContent class="pt-6">
        <div class="flex gap-2">
          <Input
            v-model="searchQuery"
            placeholder="Search spells, monsters, equipment..."
            @keyup.enter="performSearch"
            class="flex-1 transition-shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Button @click="performSearch" :disabled="loading">
            {{ loading && activeTab === "search" ? "Searching..." : "Search" }}
          </Button>
        </div>
      </CardContent>
    </Card>

    <!-- Tabs -->
    <div class="flex gap-2 mb-6 flex-wrap">
      <Button
        v-for="tab in tabs"
        :key="tab.id"
        :variant="activeTab === tab.id ? 'default' : 'outline'"
        @click="activeTab = tab.id as TabType"
      >
        {{ tab.label }}
      </Button>
    </div>

    <!-- Search Results -->
    <div v-if="activeTab === 'search' && searchResults">
      <Card class="mb-6">
        <CardHeader>
          <CardTitle>Search Results for "{{ searchResults.query }}"</CardTitle>
          <CardDescription>Found {{ searchResults.total }} results</CardDescription>
        </CardHeader>
        <CardContent class="space-y-4">
          <!-- Spells Results -->
          <div v-if="searchResults.results.spells.length > 0">
            <h3 class="font-semibold mb-2">Spells ({{ searchResults.results.spells.length }})</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              <button
                v-for="spell in searchResults.results.spells"
                :key="spell.index"
                @click="viewDetails('spells', spell.index)"
                class="p-3 bg-gray-50 hover:bg-gray-100 rounded-md text-left transition text-gray-900"
              >
                {{ spell.name }}
              </button>
            </div>
          </div>

          <!-- Monsters Results -->
          <div v-if="searchResults.results.monsters.length > 0">
            <h3 class="font-semibold mb-2">
              Monsters ({{ searchResults.results.monsters.length }})
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              <button
                v-for="monster in searchResults.results.monsters"
                :key="monster.index"
                @click="viewDetails('monsters', monster.index)"
                class="p-3 bg-gray-50 hover:bg-gray-100 rounded-md text-left transition text-gray-900"
              >
                {{ monster.name }}
              </button>
            </div>
          </div>

          <!-- Equipment Results -->
          <div v-if="searchResults.results.equipment.length > 0">
            <h3 class="font-semibold mb-2">
              Equipment ({{ searchResults.results.equipment.length }})
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              <button
                v-for="item in searchResults.results.equipment"
                :key="item.index"
                @click="viewDetails('equipment', item.index)"
                class="p-3 bg-gray-50 hover:bg-gray-100 rounded-md text-left transition text-gray-900"
              >
                {{ item.name }}
              </button>
            </div>
          </div>

          <div v-if="searchResults.total === 0" class="text-center py-8 text-gray-500">
            No results found
          </div>
        </CardContent>
      </Card>
    </div>

    <!-- Tab Content -->
    <div v-else>
      <Card>
        <CardHeader>
          <CardTitle class="capitalize">{{ activeTab }}</CardTitle>
          <CardDescription>
            {{ loading ? "Loading..." : `${getCurrentData().length} items` }}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div v-if="loading" class="flex items-center justify-center py-12 text-gray-500">
            Loading...
          </div>
          <div
            v-else-if="getCurrentData().length === 0"
            class="flex items-center justify-center py-12 text-gray-500"
          >
            No {{ activeTab }} found
          </div>
          <div v-else>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              <button
                v-for="item in getPaginatedData()"
                :key="item.index"
                @click="viewDetails(activeTab, item.index)"
                class="p-3 bg-gray-50 hover:bg-gray-100 rounded-md text-left transition text-gray-900"
              >
                {{ item.name }}
              </button>
            </div>

            <!-- Pagination -->
            <div v-if="totalPages() > 1" class="flex justify-center items-center gap-2 mt-6">
              <Button
                variant="outline"
                @click="goToPage(currentPage - 1)"
                :disabled="currentPage === 1"
              >
                Previous
              </Button>

              <div class="flex gap-1">
                <Button
                  v-for="page in totalPages()"
                  :key="page"
                  :variant="currentPage === page ? 'default' : 'outline'"
                  @click="goToPage(page)"
                  class="min-w-[40px]"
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
                variant="outline"
                @click="goToPage(currentPage + 1)"
                :disabled="currentPage === totalPages()"
              >
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>

    <!-- Details Modal -->
    <div
      v-if="showDetails && selectedItem"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      @click.self="closeDetails"
    >
      <Card class="max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        <CardHeader>
          <CardTitle>{{ selectedItem.name }}</CardTitle>
          <Button variant="outline" @click="closeDetails" class="absolute top-4 right-4">
            ✕
          </Button>
        </CardHeader>
        <CardContent class="space-y-3">
          <div v-for="(value, key) in selectedItem" :key="key">
            <template v-if="key !== 'index' && key !== 'url' && value">
              <div class="border-b pb-2">
                <h4 class="font-semibold capitalize text-sm text-gray-600">
                  {{ key.replace(/_/g, " ") }}
                </h4>
                <div v-if="Array.isArray(value)" class="mt-1">
                  <div v-if="value.length === 0" class="text-gray-500 text-sm">None</div>
                  <ul v-else class="list-disc list-inside">
                    <li v-for="(item, i) in value" :key="i" class="text-sm">
                      <template v-if="typeof item === 'object'">
                        {{ item.name || item.desc || JSON.stringify(item) }}
                      </template>
                      <template v-else>{{ item }}</template>
                    </li>
                  </ul>
                </div>
                <div v-else-if="typeof value === 'object'" class="mt-1 text-sm">
                  {{ value.name || JSON.stringify(value, null, 2) }}
                </div>
                <p v-else class="mt-1 text-sm">{{ value }}</p>
              </div>
            </template>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
</template>
