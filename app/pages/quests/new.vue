<script setup lang="ts">
import type { CreateQuestRequest } from '~/types'
import QuestForm from "~/components/quests/QuestForm.vue";
import AppHeader from "~/components/layouts/AppHeader.vue";

const questsStore = useQuestsStore()
const router = useRouter()
const loading = ref(false)

// SEO
useHead({
  title: 'Créer une Quête - Backoffice',
  meta: [
    { name: 'description', content: 'Créer une nouvelle quête' }
  ]
})

const handleCreate = async (data: CreateQuestRequest) => {
  loading.value = true

  try {
    await questsStore.createQuest(data)
    // Rediriger vers la liste
    await router.push('/quests')
  } catch (err: any) {
    // Vérifier si erreur de code unique
    if (err.message?.toLowerCase().includes('code')) {
      alert('Erreur: Ce code existe déjà. Veuillez en choisir un autre.')
    } else {
      alert(`Erreur: ${err.message || 'Impossible de créer la quête'}`)
    }
  } finally {
    loading.value = false
  }
}

const handleCancel = () => {
  router.push('/quests')
}
</script>

<template>
  <div>
    <AppHeader />

    <div class="container">
      <div class="page-header">
        <h1>Créer une Quête</h1>
        <p>Ajoutez une nouvelle quête au jeu</p>
      </div>

      <QuestForm
          :loading="loading"
          submit-label="Créer la quête"
          @submit="handleCreate"
          @cancel="handleCancel"
      />
    </div>
  </div>
</template>
