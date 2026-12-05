import { middleware } from '#start/kernel'
import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'
import site from '#config/site'

const AssistantController = () => import('#assistant/assistant_controller')
const ApiTokensController = () => import('#api/public/tokens_controller')
const ApiPatientsController = () => import('#api/public/patients_controller')
const ApiExamsController = () => import('#api/public/exams_controller')

router.get('/', [controllers.Landing, 'show']).as('home')
router.on('/brand').render('pages/brand').as('brand')
router.on('/docs').render('pages/docs', { repoUrl: site.repoUrl }).as('docs')
router.get('/verify', [controllers.Verify, 'show']).as('verify')

router
  .group(() => {
    router.get('login', [controllers.Session, 'create']).as('session.create')
    router.post('login', [controllers.Session, 'store'])
  })
  .use(middleware.guest())

router
  .group(() => {
    router.get('/worklist', [controllers.Pages, 'show']).as('worklist')
    router.get('/exams/new', [controllers.Pages, 'show']).as('exams.new')
    router.get('/patients', [controllers.Pages, 'show']).as('patients')
    router.get('/viewer', [controllers.Pages, 'show']).as('viewer')
    router.get('/report', [controllers.Pages, 'show']).as('report')
    router.get('/templates', [controllers.Pages, 'show']).as('templates')
    router.get('/settings', [controllers.Pages, 'show']).as('settings')
    router.get('/dashboard', [controllers.Pages, 'show']).as('dashboard')
    router.get('/assistant', [controllers.Pages, 'show']).as('assistant')

    router.put('/api/state', [controllers.State, 'update'])
    router.delete('/api/state/:key', [controllers.State, 'destroy'])
    router.post('/api/sequences/:kind', [controllers.State, 'reserve'])
    router.post('/api/assistant', [AssistantController, 'chat'])
    router.post('/api/exams/:code/log', [controllers.State, 'log'])
    router.post('/api/exams/:code/files', [controllers.ExamFiles, 'store'])
    router.get('/exams/:code/files/:name', [controllers.ExamFiles, 'show'])
    router.post('/api/patients/:mrn/consent-file', [controllers.ConsentFiles, 'store'])
    router.get('/patients/:mrn/consent-file', [controllers.ConsentFiles, 'show'])
    router.delete('/api/patients/:mrn', [controllers.Patients, 'destroy'])

    router.get('/api/tokens', [ApiTokensController, 'index'])
    router.post('/api/tokens', [ApiTokensController, 'store'])
    router
      .patch('/api/tokens/:id', [ApiTokensController, 'update'])
      .where('id', router.matchers.uuid())
  })
  .use([middleware.auth(), middleware.passwordChange()])

router
  .group(() => {
    router.get('/password', [controllers.Password, 'edit']).as('password.edit')
    router.post('/password', [controllers.Password, 'update'])
    router.post('logout', [controllers.Session, 'destroy']).as('session.destroy')
  })
  .use(middleware.auth())

router
  .group(() => {
    router.post('patients', [ApiPatientsController, 'store'])
    router.post('exams', [ApiExamsController, 'store'])
    router.get('exams/:code', [ApiExamsController, 'show'])
    router.post('exams/:code/file', [ApiExamsController, 'upload'])
    router.get('exams/:code/report', [ApiExamsController, 'report'])
  })
  .prefix('/api/v1')
  .where('code', /^EX-\d+$/)
  .use(middleware.apiToken())
