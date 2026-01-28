import type { Quest, CreateQuestRequest, UpdateQuestRequest, PlayerQuest } from '~/types'

export const useApi = () => {
    const config = useRuntimeConfig()
    const baseUrl = config.public.apiBaseUrl

    // Options par défaut pour les requêtes
    const fetchOptions = {
        headers: {
            'Content-Type': 'application/json'
        }
    }

    const handleError = (error: any): never => {
        const message = error?.data?.message || error?.message || 'Une erreur est survenue'
        throw createError({ statusCode: error?.statusCode || 500, message })
    }

    // ============ QUESTS ============
    const getQuests = async (): Promise<Quest[]> => {
        try {
            return await $fetch<Quest[]>(`${baseUrl}quest`, {
                ...fetchOptions,
                method: 'GET',
            })
        } catch (error) {
            return handleError(error)
        }
    }

    const getQuest = async (id: number): Promise<Quest> => {
        try {
            return await $fetch<Quest>(`${baseUrl}quest/${id}`, {
                ...fetchOptions,
                method: 'GET',
            })
        } catch (error) {
            return handleError(error)
        }
    }

    const createQuest = async (data: CreateQuestRequest): Promise<Quest> => {
        try {
            return await $fetch<Quest>(`${baseUrl}quest`, {
                ...fetchOptions,
                method: 'POST',
                body: data
            })
        } catch (error) {
            return handleError(error)
        }
    }

    const updateQuest = async (id: number, data: UpdateQuestRequest): Promise<Quest> => {
        try {
            return await $fetch<Quest>(`${baseUrl}quest/${id}`, {
                ...fetchOptions,
                method: 'PUT',
                body: data
            })
        } catch (error) {
            return handleError(error)
        }
    }

    const deleteQuest = async (id: number): Promise<void> => {
        try {
            await $fetch(`${baseUrl}quest/${id}`, {
                ...fetchOptions,
                method: 'DELETE'
            })
        } catch (error) {
            handleError(error)
        }
    }

    // ============ PLAYER QUESTS ============

    const getPlayerQuests = async (playerId: string): Promise<PlayerQuest[]> => {
        try {
            return await $fetch<PlayerQuest[]>(`${baseUrl}players/${playerId}`, fetchOptions)
        } catch (error) {
            return handleError(error)
        }
    }

    return {
        getQuests,
        getQuest,
        createQuest,
        updateQuest,
        deleteQuest,
        getPlayerQuests
    }
}