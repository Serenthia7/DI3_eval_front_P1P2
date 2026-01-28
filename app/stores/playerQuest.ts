import { defineStore } from 'pinia'
import type { PlayerQuest } from '~/types'

interface PlayerQuestsState {
    playerQuests: PlayerQuest[]
    loading: boolean
    error: string | null
    currentPlayerId: string | null
}

export const usePlayerQuestsStore = defineStore('playerQuests', {
    state: (): PlayerQuestsState => ({
        playerQuests: [] as PlayerQuest[],
        loading: false,
        error: null as string | null,
        currentPlayerId: null as string | null
    }),

    getters: {
        questsByStatus: (state) => (status: number) =>
            state.playerQuests.filter(pq => pq.status === status),

        globalProgress: (state) => (status: number) => {
            if (state.playerQuests.length === 0) return 0
            const completed = state.playerQuests.filter(pq => pq.status === status).length
            return Math.round((completed / state.playerQuests.length) * 100)
        }
    },


    actions: {
        async fetchPlayerQuests(playerId: string) {
            this.loading = true
            this.error = null
            this.currentPlayerId = playerId
            try {
                const api = useApi()
                this.playerQuests = await api.getPlayerQuests(playerId)
            } catch (err: any) {
                this.error = err.message || 'Erreur lors du chargement des quêtes du joueur'
                return err
            } finally {
                this.loading = false
            }
        }
    }
})