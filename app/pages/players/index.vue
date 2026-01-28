<script setup lang="ts">
import AppHeader from "~/components/layouts/AppHeader.vue"

const router = useRouter()

// État
const searchPlayerId = ref('')
const recentPlayers = ref<string[]>([])

// Charger l'historique depuis localStorage (client-only)
onMounted(() => {
  if (process.client) {
    const saved = localStorage.getItem('recentPlayers')
    if (saved) {
      recentPlayers.value = JSON.parse(saved)
    }
  }
})

// SEO
useHead({
  title: 'Rechercher un Joueur - Backoffice',
  meta: [
    { name: 'description', content: 'Rechercher un joueur par son ID' }
  ]
})

// Recherche
const handleSearch = () => {
  const playerId = searchPlayerId.value.trim()

  if (!playerId) {
    alert('Veuillez entrer un ID de joueur')
    return
  }

  // Ajouter à l'historique
  addToRecent(playerId)

  // Rediriger
  router.push(`/players/${playerId}/quests`)
}

// Ajouter à l'historique
const addToRecent = (playerId: string) => {
  if (process.client) {
    // Éviter les doublons et limiter à 5
    const updated = [
      playerId,
      ...recentPlayers.value.filter(id => id !== playerId)
    ].slice(0, 5)

    recentPlayers.value = updated
    localStorage.setItem('recentPlayers', JSON.stringify(updated))
  }
}
</script>

<template>
  <div>
    <AppHeader />

    <div class="container">
      <div class="page-header">
        <h1>Rechercher un Joueur</h1>
        <p>Entrez l'ID d'un joueur pour voir ses quêtes</p>
      </div>

      <div class="search-card">
        <form @submit.prevent="handleSearch">
          <div class="form-group">
            <label for="playerId">ID du joueur</label>
            <input
                id="playerId"
                v-model="searchPlayerId"
                type="text"
                placeholder="ex: player-123, abc-def-456..."
                required
            />
          </div>

          <button type="submit" class="btn btn--primary">
            🔍 Voir les quêtes
          </button>
        </form>
      </div>

      <!-- Historique récent (optionnel) -->
      <div v-if="recentPlayers.length > 0" class="recent-section">
        <h2>Recherches récentes</h2>
        <div class="recent-list">
          <NuxtLink
              v-for="playerId in recentPlayers"
              :key="playerId"
              :to="`/players/${playerId}/quests`"
              class="recent-item"
          >
            <span class="player-icon">👤</span>
            <span class="player-id">{{ playerId }}</span>
            <span class="arrow">→</span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.search-card {
  max-width: 600px;
  margin: 0 auto 3rem;
  background: white;
  padding: 2rem;
  border-radius: 0.75rem;
  border: 1px solid #e5e7eb;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);

  form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .form-group {
    margin-bottom: 0;
  }

  button {
    align-self: flex-start;
  }
}

.recent-section {
  max-width: 600px;
  margin: 0 auto;

  h2 {
    font-size: 1.25rem;
    margin-bottom: 1rem;
    color: #374151;
  }
}

.recent-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.recent-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: white;
  border-radius: 0.5rem;
  border: 1px solid #e5e7eb;
  text-decoration: none;
  transition: all 0.2s;

  &:hover {
    border-color: #4f46e5;
    background: #f9fafb;
    transform: translateX(4px);
  }

  .player-icon {
    font-size: 1.5rem;
  }

  .player-id {
    flex: 1;
    font-family: monospace;
    font-weight: 500;
    color: #111827;
  }

  .arrow {
    color: #9ca3af;
    font-size: 1.25rem;
  }
}
</style>
