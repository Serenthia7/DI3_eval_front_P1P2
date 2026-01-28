<script setup lang="ts">
import AppHeader from "~/components/layouts/AppHeader.vue";
import PlayerQuestList from "~/components/players/playerQuestList.vue";

const route = useRoute()
const playersStore = usePlayerQuestsStore()

const playerId = computed(() => String(route.params.playerId))

// SSR: Charger les quêtes du joueur côté serveur
const { pending, error } = await useAsyncData(`player-${playerId.value}-quests`, async () => {
  await playersStore.fetchPlayerQuests(playerId.value)
  return playersStore.playerQuests
})

// SEO
useHead({
  title: `Joueur ${playerId.value} - Quêtes - Backoffice`,
  meta: [
    { name: 'description', content: `Quêtes du joueur ${playerId.value}` }
  ]
})

// Vérifier s'il y a des quêtes de type DungeonCompleted
const hasDungeonQuests = computed(() =>
    playersStore.playerQuests.some(pq => pq.quest.type === 0)
)

</script>

<template>
  <div>
    <AppHeader />

    <div class="container">
      <div v-if="pending" class="loading">
        Chargement des quêtes du joueur...
      </div>

      <div v-else-if="error" class="error-message">
        {{ error.message }}
      </div>

      <template v-else>
        <div class="page-header">
          <div>
            <h1>Quêtes du Joueur</h1>
            <p class="player-id">ID: <strong>{{ playerId }}</strong></p>
          </div>
        </div>

        <PlayerQuestList :player-quests="playersStore.playerQuests" />
      </template>
    </div>
  </div>
</template>

<style scoped lang="scss">
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.player-id {
  color: #6b7280;
  font-size: 1rem;
  margin: 0;

  strong {
    color: #4f46e5;
    font-family: monospace;
  }
}
</style>
