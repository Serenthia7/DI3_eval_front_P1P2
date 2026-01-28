
<script setup lang="ts">
import type { UpdateQuestRequest } from '~/types'
import AppHeader from "~/components/layouts/AppHeader.vue";
import QuestForm from "~/components/quests/QuestForm.vue";

const route = useRoute()
const router = useRouter()
const questsStore = useQuestsStore()
const loading = ref(false)

const questId = computed(() => Number(route.params.playerId))

// SSR: Charger la quête côté serveur
const { pending, error } = await useAsyncData(`quest-${questId.value}`, async () => {
  await questsStore.fetchQuest(questId.value)
  return questsStore.currentQuest
})

// SEO dynamique
useHead({
  title: () => `Éditer ${questsStore.currentQuest?.title || 'Quête'} - Backoffice`,
  meta: [
    { name: 'description', content: 'Modifier une quête existante' }
  ]
})

const handleUpdate = async (data: UpdateQuestRequest) => {
  loading.value = true

  try {
    await questsStore.updateQuest(questId.value, data)
    // Rediriger vers la liste
    await router.push('/quests')
  } catch (err: any) {
    // Vérifier si erreur de code unique
    if (err.message?.toLowerCase().includes('code')) {
      alert('Erreur: Ce code existe déjà. Veuillez en choisir un autre.')
    } else {
      alert(`Erreur: ${err.message || 'Impossible de modifier la quête'}`)
    }
  } finally {
    loading.value = false
  }
}

const handleCancel = () => {
  router.push('/quests')
}

// Cleanup au démontage
onUnmounted(() => {
  questsStore.clearCurrentQuest()
})
</script>

<template>
  <div>
    <AppHeader />

    <div class="container">
      <div v-if="pending" class="loading">
        Chargement de la quête...
      </div>

      <div v-else-if="error" class="error-message">
        {{ error.message }}
      </div>

      <template v-else>
        <div class="page-header">
          <h1>Éditer une Quête</h1>
          <p>Modifiez les informations de la quête</p>
        </div>

        <QuestForm
            :quest="questsStore.currentQuest"
            :loading="loading"
            submit-label="Enregistrer les modifications"
            @submit="handleUpdate"
            @cancel="handleCancel"
        />
      </template>
    </div>
  </div>
</template>
