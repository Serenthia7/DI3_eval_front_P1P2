<script setup lang="ts">
import type { Quest, CreateQuestRequest, UpdateQuestRequest, QuestType } from '~/types'

const props = defineProps<{
  quest?: Quest | null
  loading?: boolean
  submitLabel?: string
}>()

const emit = defineEmits<{
  submit: [data: CreateQuestRequest | UpdateQuestRequest]
  cancel: []
}>()

// État du formulaire
const formData = reactive<CreateQuestRequest>({
  code: props.quest?.code || '',
  title: props.quest?.title || '',
  description: props.quest?.description || '',
  type: props.quest?.type || 1,
  targetCount: props.quest?.targetCount || 1,
  isActive: props.quest?.isActive ?? true,
  reward: props.quest?.reward || '',
})

// Erreurs
const errors = reactive({
  code: '',
  global: ''
})

// Formatage des dates pour input datetime-local
function formatDatetimeLocal(isoDate: string): string {
  const date = new Date(isoDate)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  return `${year}-${month}-${day}T${hours}:${minutes}`
}

// Conversion datetime-local vers ISO
function toISOString(datetimeLocal: string | null): string | null {
  if (!datetimeLocal) return null
  return new Date(datetimeLocal).toISOString()
}

// Validation
const validate = (): boolean => {
  errors.code = ''
  errors.global = ''

  if (!formData.code.trim()) {
    errors.code = 'Le code est requis'
    return false
  }

  if (formData.targetCount < 1) {
    errors.global = 'L\'objectif doit être supérieur à 0'
    return false
  }

  return true
}

// Soumission
const handleSubmit = () => {
  if (!validate()) return

  const data: CreateQuestRequest | UpdateQuestRequest = {
    ...formData
  }

  emit('submit', data)
}

// Exposer la méthode pour définir les erreurs depuis le parent
const setError = (field: 'code' | 'global', message: string) => {
  errors[field] = message
}

defineExpose({ setError })
</script>

<template>
  <form @submit.prevent="handleSubmit" class="quest-form">
    <!-- Code -->
    <div class="form-group">
      <label for="code">Code *</label>
      <input
          id="code"
          v-model="formData.code"
          type="text"
          required
          placeholder="ex: QUEST_001"
      />
      <div v-if="errors.code" class="error">{{ errors.code }}</div>
    </div>

    <!-- Titre -->
    <div class="form-group">
      <label for="title">Titre *</label>
      <input
          id="title"
          v-model="formData.title"
          type="text"
          required
          placeholder="ex: Compléter 5 donjons"
      />
    </div>

    <!-- Description -->
    <div class="form-group">
      <label for="description">Description *</label>
      <textarea
          id="description"
          v-model="formData.description"
          required
          placeholder="Décrivez la quête..."
      />
    </div>

    <!-- Type -->
    <div class="form-group">
      <label for="type">Type *</label>
      <select id="type" v-model="formData.type" required>
        <option value="">-- Sélectionner --</option>
        <option :value="0">Donjon Complété</option>
        <option :value="1">Boss tué</option>
      </select>
    </div>

    <!-- Target Count -->
    <div class="form-group">
      <label for="targetCount">Objectif (nombre) *</label>
      <input
          id="targetCount"
          v-model.number="formData.targetCount"
          type="number"
          min="1"
          required
      />
    </div>

    <!-- Reward -->
    <div class="form-group">
      <label for="reward">Récompense *</label>
      <input
          id="reward"
          v-model="formData.reward"
          type="text"
          required
          placeholder="ex: 1000 gold, Épée légendaire"
      />
    </div>

    <!-- Active -->
    <div class="checkbox-wrapper">
      <input
          id="isActive"
          v-model="formData.isActive"
          type="checkbox"
      />
      <label for="isActive">Quête active</label>
    </div>

    <!-- Erreur globale -->
    <div v-if="errors.global" class="error-message">
      {{ errors.global }}
    </div>

    <!-- Actions -->
    <div class="form-actions">
      <button
          type="button"
          class="btn btn--secondary"
          @click="$emit('cancel')"
      >
        Annuler
      </button>
      <button
          type="submit"
          class="btn btn--primary"
          :disabled="loading"
      >
        {{ loading ? 'Enregistrement...' : submitLabel }}
      </button>
    </div>
  </form>
</template>

<style scoped lang="scss">
.quest-form {
  background: white;
  padding: 2rem;
  border-radius: 0.75rem;
  border: 1px solid #e5e7eb;
  max-width: 800px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #e5e7eb;
}
</style>
