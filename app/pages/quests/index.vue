<script setup lang="ts">
import QuestFilters from "~/components/quests/QuestFilters.vue";
import AppHeader from "~/components/layouts/AppHeader.vue";
import QuestTable from "~/components/quests/QuestTable.vue";

const questsStore = useQuestsStore()

// SSR: Charger les données côté serveur
const { pending, error } = await useAsyncData('quests', async () => {
  await questsStore.fetchQuests()
  return questsStore.quests
})

// SEO
useHead({
  title: 'Quêtes - Backoffice',
  meta: [
    { name: 'description', content: 'Gestion des quêtes du jeu' }
  ]
})

// Actions
const handleToggle = async (id: number) => {
  try {
    await questsStore.toggleQuestActive(id)
  } catch (err) {
    alert('Erreur lors de la modification du statut')
  }
}

const handleDelete = async (id: number) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer cette quête ?')) return

  try {
    await questsStore.deleteQuest(id)
  } catch (err) {
    alert('Erreur lors de la suppression')
  }
}
</script>

<template>
  <div>
    <AppHeader />

    <div class="container">
      <div class="page-header">
        <h1>Gestion des Quêtes</h1>
        <p>Créez, modifiez et gérez les quêtes du jeu</p>
      </div>

      <div class="flex-between">
        <QuestFilters />
        <NuxtLink to="/quests/new" class="btn btn--primary">
          + Créer une quête
        </NuxtLink>
      </div>

      <div v-if="pending" class="loading">
        Chargement des quêtes...
      </div>

      <div v-else-if="error" class="error-message">
        {{ error.message }}
      </div>

      <QuestTable
          v-else
          :quests="questsStore.filteredQuests"
          @toggle="handleToggle"
          @delete="handleDelete"
      />
    </div>
  </div>
</template>
