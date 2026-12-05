import { UserSchema } from '#database/schema'
import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import Clinic from '#models/clinic'

export default class User extends compose(UserSchema, withAuthFinder(hash)) {
  @belongsTo(() => Clinic) declare clinic: BelongsTo<typeof Clinic>
}
