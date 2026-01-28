<script setup lang="ts">
import type { PlayerQuest } from '~/types'
import PlayerQuestRow from "~/components/players/playerQuestRow.vue";

const props = defineProps<{
  playerQuests: PlayerQuest[]
}>()

// Stats calculées
const inProgressCount = computed(() =>
    props.playerQuests.filter(pq => pq.status === 1).length
)

const completedCount = computed(() =>
    props.playerQuests.filter(pq => pq.status === 2).length
)

const globalProgress = computed(() => {
  if (props.playerQuests.length === 0) return 0
  return Math.round((completedCount.value / props.playerQuests.length) * 100)
})
</script>

<template>
  <div>
    <!-- Stats -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">Total de quêtes</div>
        <div class="stat-value">{{ playerQuests.length }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">En cours</div>
        <div class="stat-value text-warning">{{ inProgressCount }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Terminées</div>
        <div class="stat-value text-success">{{ completedCount }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Progression globale</div>
        <div class="stat-value">{{ globalProgress }}%</div>
      </div>
    </div>

    <!-- Tableau -->
    <div class="table-wrapper">
      <table class="table">
        <thead>
        <tr>
          <th>Code</th>
          <th>Titre</th>
          <th>Type</th>
          <th>Statut</th>
          <th>Progression</th>
          <th>Dernière MàJ</th>
        </tr>
        </thead>
        <tbody>
        <tr v-if="playerQuests.length === 0">
          <td colspan="6" class="empty-state">
            Ce joueur n'a aucune quête
          </td>
        </tr>
        <PlayerQuestRow
            v-for="pq in playerQuests"
            :key="pq.playerId"
            :player-quest="pq"
        />
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped lang="scss">
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: white;
  padding: 1.5rem;
  border-radius: 0.75rem;
  border: 1px solid #e5e7eb;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.stat-label {
  font-size: 0.875rem;
  color: #6b7280;
  margin-bottom: 0.5rem;
}

.stat-value {
  font-size: 2rem;
  font-weight: 700;
  color: #111827;

  &.text-warning {
    color: #f59e0b;
  }

  &.text-success {
    color: #10b981;
  }
}
</style>
