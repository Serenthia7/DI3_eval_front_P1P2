<script setup lang="ts">
import type { Quest } from '~/types'

defineProps<{
  quests: Quest[]
}>()

defineEmits<{
  toggle: [id: number]
  delete: [id: number]
}>()

const formatDateRange = (startAt?: string | null, endAt?: string | null) => {
  if (!startAt && !endAt) return '—'

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  }

  if (startAt && endAt) {
    return `${formatDate(startAt)} → ${formatDate(endAt)}`
  }
  if (startAt) {
    return `Dès ${formatDate(startAt)}`
  }
  if (endAt) {
    return `Jusqu'au ${formatDate(endAt)}`
  }

  return '—'
}
</script>

<template>
  <div class="table-wrapper">
    <table class="table">
      <thead>
      <tr>
        <th>Code</th>
        <th>Titre</th>
        <th>Type</th>
        <th>Cible</th>
        <th>Dates</th>
        <th>Statut</th>
        <th>Actions</th>
      </tr>
      </thead>
      <tbody>
      <tr v-if="quests.length === 0">
        <td colspan="7" class="empty-state">
          Aucune quête trouvée
        </td>
      </tr>
      <tr v-for="quest in quests" :key="quest.id">
        <td><strong>{{ quest.code }}</strong></td>
        <td>{{ quest.title }}</td>
        <td>{{ quest.type }}</td>
        <td>{{ quest.targetCount }}</td>
        <td>
            <span
                class="badge"
                :class="quest.isActive ? 'badge--success' : 'badge--gray'"
            >
              {{ quest.isActive ? 'Active' : 'Inactive' }}
            </span>
        </td>
        <td>
          <div class="table-actions">
            <NuxtLink :to="`/quests/${quest.id}`" class="btn btn--sm btn--secondary">
              Éditer
            </NuxtLink>
            <button
                class="btn btn--sm"
                :class="quest.isActive ? 'btn--secondary' : 'btn--primary'"
                @click="$emit('toggle', quest.id)"
            >
              {{ quest.isActive ? 'Désactiver' : 'Activer' }}
            </button>
            <button
                class="btn btn--sm btn--danger"
                @click="$emit('delete', quest.id)"
            >
              Supprimer
            </button>
          </div>
        </td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped lang="scss">
.dates {
  white-space: nowrap;
  font-size: 0.8rem;
}

.text-muted {
  color: #9ca3af;
}

.table-actions {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}
</style>
