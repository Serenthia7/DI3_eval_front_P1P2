<script setup lang="ts">
import type { PlayerQuest } from '~/types'

const props = defineProps<{
  playerQuest: PlayerQuest
}>()

// Status mapping
const statusConfig = {


  0: { label: 'Pas commencée', class: 'badge--gray' },
  1: { label: 'En cours', class: 'badge--warning' },
  2: { label: 'Terminée', class: 'badge--success' },
  3: { label: 'Expirée', class: 'badge--danger' }
}

const statusLabel = computed(() =>
    statusConfig[props.playerQuest.status]?.label || props.playerQuest.status
)

const statusClass = computed(() =>
    statusConfig[props.playerQuest.status]?.class || 'badge--gray'
)

// Progression en %
const progressPercent = computed(() => {
  if (props.playerQuest.quest.targetCount === 0) return 0
  return Math.min(
      Math.round((props.playerQuest.progressCount / props.playerQuest.quest.targetCount) * 100),
      100
  )
})

// Format date
const formatDate = (isoDate: string) => {
  return new Date(isoDate).toLocaleString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>

<template>
  <tr>
    <td><strong>{{ playerQuest.quest.code }}</strong></td>
    <td>{{ playerQuest.quest.title }}</td>
    <td>{{ playerQuest.quest.type }}</td>
    <td>
      <span
          class="badge"
          :class="statusClass"
      >
        {{ statusLabel }}
      </span>
    </td>
    <td>
      <div class="progress-wrapper">
        <span class="progress-text">
          {{ playerQuest.progressCount }} / {{ playerQuest.quest.targetCount }}
        </span>
        <div class="progress-bar">
          <div
              class="progress-fill"
              :style="{ width: progressPercent + '%' }"
          />
        </div>
      </div>
    </td>
    <td>
      <small>{{ formatDate(playerQuest.updatedAt) }}</small>
    </td>
  </tr>
</template>

<style scoped lang="scss">
.progress-wrapper {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.progress-text {
  font-size: 0.75rem;
  font-weight: 500;
  color: #374151;
}

.progress-bar {
  width: 100%;
  height: 6px;
  background: #e5e7eb;
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: #10b981;
  transition: width 0.3s ease;
}
</style>
