import type { QuestType } from './enums'

export interface Quest {
    id: number
    code: string
    title: string
    description: string
    type: QuestType
    targetCount: number
    isActive: boolean
    reward: string
}

export interface CreateQuestRequest {
    code: string
    title: string
    description: string
    type: QuestType
    targetCount: number
    isActive: boolean
    reward: string
}

export interface UpdateQuestRequest {
    code: string
    title: string
    description: string
    type: QuestType
    targetCount: number
    isActive: boolean
    reward: string
}
