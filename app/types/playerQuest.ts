
import type { QuestStatus } from './enums'
import type { Quest } from './quest'

export interface PlayerQuest {
    playerId: string
    questId: number
    status: QuestStatus
    progressCount: number
    assignedAt: string
    updatedAt: string
    quest: Quest
}
