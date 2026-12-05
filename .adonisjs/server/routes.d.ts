import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'home': { paramsTuple?: []; params?: {} }
    'brand': { paramsTuple?: []; params?: {} }
    'docs': { paramsTuple?: []; params?: {} }
    'verify': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'session.store': { paramsTuple?: []; params?: {} }
    'worklist': { paramsTuple?: []; params?: {} }
    'exams.new': { paramsTuple?: []; params?: {} }
    'patients': { paramsTuple?: []; params?: {} }
    'viewer': { paramsTuple?: []; params?: {} }
    'report': { paramsTuple?: []; params?: {} }
    'templates': { paramsTuple?: []; params?: {} }
    'settings': { paramsTuple?: []; params?: {} }
    'dashboard': { paramsTuple?: []; params?: {} }
    'assistant': { paramsTuple?: []; params?: {} }
    'state.update': { paramsTuple?: []; params?: {} }
    'state.destroy': { paramsTuple: [ParamValue]; params: {'key': ParamValue} }
    'state.reserve': { paramsTuple: [ParamValue]; params: {'kind': ParamValue} }
    'assistant.chat': { paramsTuple?: []; params?: {} }
    'state.log': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
    'exam_files.store': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
    'exam_files.show': { paramsTuple: [ParamValue,ParamValue]; params: {'code': ParamValue,'name': ParamValue} }
    'consent_files.store': { paramsTuple: [ParamValue]; params: {'mrn': ParamValue} }
    'consent_files.show': { paramsTuple: [ParamValue]; params: {'mrn': ParamValue} }
    'patients.destroy': { paramsTuple: [ParamValue]; params: {'mrn': ParamValue} }
    'api_tokens.index': { paramsTuple?: []; params?: {} }
    'api_tokens.store': { paramsTuple?: []; params?: {} }
    'api_tokens.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'password.edit': { paramsTuple?: []; params?: {} }
    'password.update': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
    'api_patients.store': { paramsTuple?: []; params?: {} }
    'api_exams.store': { paramsTuple?: []; params?: {} }
    'api_exams.show': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
    'api_exams.upload': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
    'api_exams.report': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
  }
  GET: {
    'home': { paramsTuple?: []; params?: {} }
    'brand': { paramsTuple?: []; params?: {} }
    'docs': { paramsTuple?: []; params?: {} }
    'verify': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'worklist': { paramsTuple?: []; params?: {} }
    'exams.new': { paramsTuple?: []; params?: {} }
    'patients': { paramsTuple?: []; params?: {} }
    'viewer': { paramsTuple?: []; params?: {} }
    'report': { paramsTuple?: []; params?: {} }
    'templates': { paramsTuple?: []; params?: {} }
    'settings': { paramsTuple?: []; params?: {} }
    'dashboard': { paramsTuple?: []; params?: {} }
    'assistant': { paramsTuple?: []; params?: {} }
    'exam_files.show': { paramsTuple: [ParamValue,ParamValue]; params: {'code': ParamValue,'name': ParamValue} }
    'consent_files.show': { paramsTuple: [ParamValue]; params: {'mrn': ParamValue} }
    'api_tokens.index': { paramsTuple?: []; params?: {} }
    'password.edit': { paramsTuple?: []; params?: {} }
    'api_exams.show': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
    'api_exams.report': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
  }
  HEAD: {
    'home': { paramsTuple?: []; params?: {} }
    'brand': { paramsTuple?: []; params?: {} }
    'docs': { paramsTuple?: []; params?: {} }
    'verify': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'worklist': { paramsTuple?: []; params?: {} }
    'exams.new': { paramsTuple?: []; params?: {} }
    'patients': { paramsTuple?: []; params?: {} }
    'viewer': { paramsTuple?: []; params?: {} }
    'report': { paramsTuple?: []; params?: {} }
    'templates': { paramsTuple?: []; params?: {} }
    'settings': { paramsTuple?: []; params?: {} }
    'dashboard': { paramsTuple?: []; params?: {} }
    'assistant': { paramsTuple?: []; params?: {} }
    'exam_files.show': { paramsTuple: [ParamValue,ParamValue]; params: {'code': ParamValue,'name': ParamValue} }
    'consent_files.show': { paramsTuple: [ParamValue]; params: {'mrn': ParamValue} }
    'api_tokens.index': { paramsTuple?: []; params?: {} }
    'password.edit': { paramsTuple?: []; params?: {} }
    'api_exams.show': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
    'api_exams.report': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
  }
  POST: {
    'session.store': { paramsTuple?: []; params?: {} }
    'state.reserve': { paramsTuple: [ParamValue]; params: {'kind': ParamValue} }
    'assistant.chat': { paramsTuple?: []; params?: {} }
    'state.log': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
    'exam_files.store': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
    'consent_files.store': { paramsTuple: [ParamValue]; params: {'mrn': ParamValue} }
    'api_tokens.store': { paramsTuple?: []; params?: {} }
    'password.update': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
    'api_patients.store': { paramsTuple?: []; params?: {} }
    'api_exams.store': { paramsTuple?: []; params?: {} }
    'api_exams.upload': { paramsTuple: [ParamValue]; params: {'code': ParamValue} }
  }
  PUT: {
    'state.update': { paramsTuple?: []; params?: {} }
  }
  DELETE: {
    'state.destroy': { paramsTuple: [ParamValue]; params: {'key': ParamValue} }
    'patients.destroy': { paramsTuple: [ParamValue]; params: {'mrn': ParamValue} }
  }
  PATCH: {
    'api_tokens.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}