import { test } from '@japa/runner'
import { annotationsKeyOf, examDataKeyOf, permissionFor } from '#services/state_service'

test.group('state keys', () => {
  test('maps per-exam keys to exam_data kinds', ({ assert }) => {
    assert.deepEqual(examDataKeyOf('neuroopen-report-draft-EX-2501'), {
      kind: 'draft',
      code: 'EX-2501',
    })
    assert.deepEqual(examDataKeyOf('neuroopen-chview-EX-1'), { kind: 'channels', code: 'EX-1' })
    assert.isNull(examDataKeyOf('neuroopen-reports'))
  })

  test('maps annotation keys to the exam code', ({ assert }) => {
    assert.equal(annotationsKeyOf('neuroopen-annotations-EX-2503'), 'EX-2503')
    assert.isNull(annotationsKeyOf('neuroopen-annotations'))
  })

  test('every writable key has a permission', ({ assert }) => {
    assert.equal(permissionFor('neuroopen-reports'), 'writeReports')
    assert.equal(permissionFor('neuroopen-users'), 'manageUsers')
    assert.equal(permissionFor('neuroopen-annotations-EX-1'), 'markEvents')
    assert.equal(permissionFor('neuroopen-montages'), 'any')
    assert.isNull(permissionFor('neuroopen-session'))
    assert.isNull(permissionFor('neuroopen-exam-logs'))
  })
})
