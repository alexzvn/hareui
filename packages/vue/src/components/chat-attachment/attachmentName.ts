import type { ChatAttachmentProps } from './ChatAttachment.types'

type NameSource = Pick<ChatAttachmentProps, 'name' | 'file' | 'part'>

export const resolveAttachmentName = ({ name, file, part }: NameSource) =>
  name ?? file?.name ?? part?.filename ?? ''
