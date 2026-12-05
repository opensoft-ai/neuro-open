import vine from '@vinejs/vine'

export const stateValidator = vine.create({
  key: vine.string().maxLength(200),
  value: vine.any(),
})

export const logValidator = vine.create({
  action: vine.string().maxLength(40),
  detail: vine.string().maxLength(2000).optional(),
})

export const videoValidator = vine.create({
  file: vine.file({ extnames: ['mp4', 'webm', 'mov', 'MP4', 'WEBM', 'MOV'], size: '1gb' }),
})

export const fileValidator = vine.create({
  kind: vine.enum(['edf', 'edfAnnotations']).optional(),
  file: vine.file({ extnames: ['edf', 'EDF'], size: '1gb' }),
})
