import vine from '@vinejs/vine'

export const consentFileValidator = vine.create({
  file: vine.file({ extnames: ['pdf', 'jpg', 'jpeg', 'png'], size: '10mb' }),
})

export const deletePatientValidator = vine.create({
  reason: vine.string().trim().minLength(3).maxLength(500),
})
