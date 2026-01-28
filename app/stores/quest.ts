import { defineStore } from 'pinia'
import type { Quest, CreateQuestRequest, UpdateQuestRequest } from '~/types'

interface QuestsState {
    quests: Quest[]
    currentQuest: Quest | null
    loading: boolean
    error: string | null
    filterIsActive: boolean
    searchQuery: string
}

export const useQuestsStore = defineStore('quests', {
    state: (): QuestsState => ({
        quests: [] as Quest[],
        currentQuest: null as Quest | null,
        loading: false,
        error: null as string | null,
        filterIsActive: false,
        searchQuery: ''
    }),

    getters: {
        inactiveQuests: (state) => state.quests.filter(q => !q.isActive),

        getQuestById: (state) => (id: number) => state.quests.find(q => q.id === id),

        getQuestByCode: (state) => (code: string) => state.quests.find(q => q.code === code),

        filteredQuests: (state): Quest[] => {
            let result = state.quests
            if (state.filterIsActive) {
                result = result.filter(q => q.isActive)
            }
            if (state.searchQuery.trim()) {
                const query = state.searchQuery.toLowerCase()
                result = result.filter(q =>
                    q.code.toLowerCase().includes(query) ||
                    q.title.toLowerCase().includes(query)
                )
            }

            return result
        }
    },

    actions: {
        async fetchQuests() {
            this.loading = true
            this.error = null
            try {
                const api = useApi()
                this.quests = await api.getQuests()
            } catch (err: any) {
                this.error = err.message || 'Erreur sur le chargement des quêtes'
                throw err
            } finally {
                this.loading = false
            }
        },

        async fetchQuest(id: number) {
            this.loading = true
            this.error = null
            try {
                const api = useApi()
                this.currentQuest = await api.getQuest(id)
            } catch (err: any) {
                this.error = err.message || 'Erreur sur le chargement de la quête'
                return err
            } finally {
                this.loading = false
            }
        },

        async createQuest(data: CreateQuestRequest) {
            this.loading = true
            this.error = null
            try {
                const api = useApi()
                const quest = await api.createQuest(data)
                this.quests.push(quest)
            } catch (err: any) {
                this.error = err.message || 'Erreur pendant la création de la quête'
                throw err
            } finally {
                this.loading = false
            }
        },

        async updateQuest(id: number, data: UpdateQuestRequest) {
            this.loading = true
            this.error = null
            try {
                const api = useApi()
                const quest = await api.updateQuest(id, data)
                const index = this.quests.findIndex(q => q.id === id)
                if (index !== -1) {
                    this.quests[index] = quest
                }
                this.currentQuest = quest
            } catch (err: any) {
                this.error = err.message || 'Erreur pendant la mise à jour de la quête'
                throw err
            } finally {
                this.loading = false
            }
        },

        async deleteQuest(id: number) {
            this.loading = true
            this.error = null
            try {
                const api = useApi()
                await api.deleteQuest(id)
                this.quests = this.quests.filter(q => q.id !== id)
            } catch (err: any) {
                this.error = err.message || 'Erreur pendant la suppression de la quête'
                throw err
            } finally {
                this.loading = false
            }
        },

        // Toggle active/inactive
        async toggleQuestActive(id: number) {
            const quest = this.quests.find(q => q.id === id)
            if (!quest) return

            const updatedData: UpdateQuestRequest = {
                ...quest,
                isActive: !quest.isActive
            }

            await this.updateQuest(id, updatedData)
        },

        // Clear error
        clearError() {
            this.error = null
        },

        // Clear current quest
        clearCurrentQuest() {
            this.currentQuest = null
        }
    }
})