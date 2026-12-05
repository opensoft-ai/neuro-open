import { test } from '@japa/runner'
import { can, roleOf } from '#abilities/roles'

test.group('roles', () => {
  test('a doctor marked as coordinator gets the coordinator role', ({ assert }) => {
    assert.equal(roleOf({ role: 'doctor', isCoordinator: true }), 'coordinator')
    assert.equal(roleOf({ role: 'doctor', isCoordinator: false }), 'doctor')
    assert.equal(roleOf({ role: 'resident', isCoordinator: false }), 'resident')
  })

  test('unknown roles are rejected', ({ assert }) => {
    assert.throws(() => roleOf({ role: 'admin', isCoordinator: false }), /Unknown role/)
  })

  test('grants follow the permission table', ({ assert }) => {
    assert.isTrue(can('reception', 'registerExams'))
    assert.isFalse(can('reception', 'openTrace'))
    assert.isTrue(can('doctor', 'registerExams'))
    assert.isFalse(can('resident', 'registerExams'))
    assert.equal(can('resident', 'signReports'), 'with_supervisor')
    assert.isFalse(can('doctor', 'manageUsers'))
    assert.isTrue(can('coordinator', 'manageUsers'))
  })
})
