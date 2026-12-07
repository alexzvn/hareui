import type { InjectionKey } from 'vue'

export type ChatConversationContext = {
  markStopped: () => void
}

export const chatConversationContextKey: InjectionKey<ChatConversationContext> = Symbol(
  'hareui-chat-conversation',
)
