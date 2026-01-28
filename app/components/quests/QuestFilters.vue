<template>
  <div class="filters">
    <input
        v-model="localSearchQuery"
        type="text"
        placeholder="Rechercher par code ou titre..."
        class="search-input"
    />

    <div class="checkbox-wrapper">
      <input
          id="filter-active"
          v-model="localFilterIsActive"
          type="checkbox"
      />
      <label for="filter-active">Actives seulement</label>
    </div>
  </div>
</template>

<script setup lang="ts">
const questsStore = useQuestsStore()

// Local state synchronisé avec le store
const localSearchQuery = computed({
  get: () => questsStore.searchQuery,
  set: (value: string) => {
    questsStore.searchQuery = value
  }
})

const localFilterIsActive = computed({
  get: () => questsStore.filterIsActive,
  set: (value: boolean) => {
    questsStore.filterIsActive = value
  }
})
</script>

<style scoped lang="scss">
.filters {
  display: flex;
  gap: 1rem;
  align-items: center;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

.search-input {
  flex: 1;
  max-width: 400px;
  min-width: 250px;
}
</style>
