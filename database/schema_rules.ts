import { type SchemaRules } from '@adonisjs/lucid/types/schema_generator'

export default {
  types: {
    // node-pg turns JS arrays into Postgres arrays, so jsonb values are serialized here
    jsonb: {
      tsType: 'any',
      decorator:
        '@column({ prepare: (value: unknown) => (value == null ? value : JSON.stringify(value)) })',
    },
  },
  columns: {
    mentions: { tsType: 'string[]', decorators: [{ name: '@column' }] },
  },
} satisfies SchemaRules
