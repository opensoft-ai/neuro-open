/* ========================= i18n ========================= */
const I18N = {
  pt: {
    worklist: "Worklist", theme_toggle: "Alternar tema claro/escuro",
    status_in_progress: "Em laudo", years: "anos", prio_urgent: "Urgente", prio_routine: "Rotina",
    type_routine: "EEG de rotina", type_prolonged: "EEG prolongado", type_sleep: "EEG com sono", type_video: "Vídeo-EEG",
    sex_M: "Masculino", sex_F: "Feminino", sex_O: "Outro",
    ruler: "Régua", ruler_hint: "Arraste no traçado para medir tempo, frequência e amplitude (R)",
    video: "Vídeo", video_hint: "Vídeo sincronizado com o traçado (V)", video_title: "Vídeo do exame",
    load_video: "Enviar ou trocar o vídeo", video_none: "Este exame não tem vídeo.",
    video_none_hint: "Envie o arquivo gravado (MP4, WebM ou MOV, até 1 GB) para assistir sincronizado com o traçado.",
    video_send: "Enviar vídeo", video_uploading: "Enviando vídeo… {pct}%", video_failed: "Não foi possível enviar o vídeo ({status}).",
    video_invalid: "Use um vídeo MP4, WebM ou MOV de até 1 GB.", video_saved: "Vídeo salvo no exame.",
    no_edf_title: "Este exame ainda não tem o arquivo do EEG", no_edf_send: "Enviar arquivo EDF",
    no_edf_text: "Envie o arquivo EDF ou EDF+ gravado pelo aparelho para abrir o traçado e laudar o exame.",
    no_edf_sending: "Enviando o arquivo…", no_edf_invalid: "Arquivo inválido. Envie um EDF ou EDF+.", no_edf_failed: "Não foi possível enviar o arquivo.",
    video_file: "{name} · sincronizado com o traçado", play: "Reproduzir (espaço)", pause: "Pausar (espaço)",
    scale_speed: "≈ {v} mm/s", ruler_on: "Régua ativa: arraste no traçado para medir.",
    montage: "Montagem", sens: "Sensibilidade", page: "Página", hp: "Passa-alta", lp: "Passa-baixa", notch: "Notch 60 Hz", off: "Desligado",
    m_long: "Bipolar longitudinal", m_trans: "Bipolar transversal", m_ref: "Referencial", m_avg: "Média comum",
    nav_first: "Início", nav_prev: "Página anterior (←)", nav_next: "Próxima página (→)", nav_last: "Fim",
    ann_new: "Nova marcação em {t}", ann_ph: "Descreva o evento…", save: "Salvar", cancel: "Cancelar",
    q_spike: "Espícula", q_sw: "Espícula-onda", q_sharp: "Onda aguda", q_slow: "Lentificação", q_artifact: "Artefato", q_seizure: "Crise",
    ann_ec: "Olhos fechados", ann_eo: "Olhos abertos", ann_hv_start: "Início da hiperventilação", ann_hv_end: "Fim da hiperventilação",
    ann_ips_start: "Fotoestimulação 1–30 Hz", ann_ips_end: "Fim da fotoestimulação", ann_start: "Início do registro",
    tpl_none: "Aplicar um modelo de laudo…", tpl_normal: "EEG normal em vigília", tpl_gen: "Atividade epileptiforme generalizada", tpl_focal: "Lentificação focal",
    tpl_confirm: "Substituir o texto atual pelo modelo selecionado?",
    tpl_hint: "Substitui o laudo inteiro", phrase_none: "Inserir frase…", phrase_hint: "Insere a frase onde está o cursor",
    toast_phrase: "Frase inserida.",
    sec_technical: "Dados técnicos", sec_description: "Descrição dos achados", sec_conclusion: "Conclusão", sec_impression: "Impressão diagnóstica",
    normal: "Normal", abnormal: "Anormal",
    description_ph: "Descreva a atividade de base, a reatividade, as ativações e os achados…",
    impression_ph: "Síntese diagnóstica do exame…",
    insert_marks: "Inserir marcações",
    technical_auto: "Registro digital de {dur} com {ch} canais, eletrodos posicionados segundo o Sistema Internacional 10-20. Analisado em montagens referenciais e bipolares. Ativações: hiperventilação (3 min) e fotoestimulação intermitente (1–30 Hz).",
    marks_empty: "Nenhuma marcação ainda. Clique no traçado para criar.", by_tech: "Técnico", by_doctor: "Médico",
    delete: "Excluir", insert_one: "Inserir no laudo",
    h_indication: "Indicação clínica", h_history: "Histórico", h_meds: "Medicações", h_sleep: "Sono na noite anterior",
    h_sedation: "Sedação", h_activations: "Ativações realizadas", h_notes: "Observações do técnico", h_requester: "Médico solicitante", h_cid: "CID-10", h_insurance: "Convênio",
    s_no_crm: "Complete seu CRM no perfil antes de assinar.", s_edit_profile: "Editar meu perfil",
    report_title: "Laudo de Eletroencefalograma", r_patient: "Paciente", r_age: "Idade", r_sex: "Sexo", r_mrn: "Prontuário",
    r_exam: "Exame", r_date: "Realizado em", r_device: "Aparelho", r_requester: "Solicitante",
    sig_pending: "Aguardando assinatura", generated_by: "Documento gerado pelo NeuroOpen · software livre",
    draft: "Rascunho",
    saved_at: "Rascunho salvo às {t}", saving: "Salvando…", not_saved: "Nenhuma alteração",
    side_tools: "Ferramentas", hd_draft: "Laudo em rascunho", hd_empty: "Laudo não iniciado", hd_mark1: "1 marcação", hd_marks: "{n} marcações",
    flt: "Filtros", keys_title: "Atalhos de teclado", side_report: "Laudo", side_exam: "Exame", side_open: "Painel do exame", open_write: "Escrever laudo", open_preview: "Prévia do laudo",
    open_marks: "Marcações", open_history: "Anamnese", open_log: "Log do exame", st_status: "Status", st_empty: "Não iniciado",
    done: "Concluir", edit: "Editar", close: "Fechar", marks_hint: "Clique no traçado para criar uma marcação.",
    i_type: "Tipo", i_date: "Realizado em", i_duration: "Duração", i_channels: "Canais", i_device: "Aparelho",
    sign_release: "Assinar e liberar", sign_title: "Assinar e liberar o laudo",
    rv_asks_you: "{name} pediu sua revisão", rv_returned_by: "Devolvido por {name}", rv_with: "Com {name} para revisar",
    op_short: "2ª opinião", rv_ret_short: "Devolver", rv_pending_s: "Aguardando", rv_returned_s: "Devolvido", op_need: "Responder", op_wait: "Aguardando", op_done_s: "Respondida",
    rv_do: "Revisar laudo", rv_view_report: "Ver laudo", sign_need: "Escreva o laudo para poder assinar.", rv_send_need: "Escreva o laudo para enviar para revisão.",
    optional: "opcional", rv_title: "Revisão", rv_pending: "Aguardando revisão", rv_returned: "Devolvido ao residente",
    rv_author: "Elaborado por", rv_reviewer: "Revisor",
    rv_k_sent: "enviou para revisão", rv_k_resent: "reenviou para revisão", rv_k_returned: "devolveu com comentários",
    rv_send: "Enviar para revisão", rv_resend: "Reenviar para revisão", rv_waiting: "Enviado para {name}. Você pode continuar editando até a revisão.",
    rv_approve: "Aprovar e assinar", rv_return: "Devolver com comentários",
    rv_send_title: "Enviar para revisão", rv_send_desc: "Como residente, o laudo só é liberado depois que um preceptor revisa e assina.",
    rv_supervisor: "Preceptor", rv_mine: "seu preceptor", rv_comment: "Comentário para o preceptor", rv_comment_ph: "Dúvidas ou pontos para conferir no traçado…",
    rv_ret_title: "Devolver ao residente", rv_ret_desc: "{name} recebe o laudo de volta com seus comentários. As edições que você fez no texto ficam no rascunho.",
    rv_ret_label: "O que precisa ser ajustado", rv_ret_ph: "Ex.: rever a descrição da hiperventilação e citar a lentificação na impressão.",
    rv_ret_ok: "Devolver ao residente",
    rv_sign_note: "Laudo elaborado por {name} (residente). Ao assinar, você confirma que revisou o texto e o traçado.",
    rv_toast_sent: "Laudo enviado para revisão de {name}.", rv_toast_returned: "Laudo devolvido para {name}.",
    rv_banner_reviewer: "{name} pediu sua revisão. Edite se precisar e depois aprove e assine ou devolva com comentários.",
    rv_banner_returned: "{name} devolveu o laudo. Ajuste o texto e reenvie para revisão.",
    op_ask: "Pedir segunda opinião", op_title: "Segunda opinião", op_ask_desc: "Outro médico vê o exame e responde aqui. O pedido fica no log do exame.",
    op_to: "Pedir a", op_question: "Pergunta", op_question_ph: "Ex.: a atividade em T3 por volta de 05:01 é epileptiforme ou artefato?",
    op_attach: "Incluir a posição atual do traçado ({t})", op_send: "Enviar pedido",
    op_waiting: "Aguardando resposta", op_answer: "Responder", op_answer_title: "Responder segunda opinião",
    op_answer_desc: "{name} pediu sua opinião sobre este exame.", op_answer_label: "Sua resposta", op_answer_ph: "Sua interpretação do trecho e, se for o caso, a sugestão para o laudo.",
    op_answer_ok: "Enviar resposta", op_toast_sent: "Pedido enviado para {name}.", op_toast_answered: "Resposta enviada para {name}.",
    op_for_me: "Pedem sua opinião", op_at: "no traçado: {t}", op_none_doctors: "Não há outro médico disponível.",
    cm_err_short: "Escreva pelo menos 10 caracteres.", cm_err_pick: "Escolha um médico.",
    sign_desc: "Depois de assinado, o laudo não pode mais ser editado e fica disponível para download e envio.",
    s_name: "Médico responsável", s_confirm: "Revisei o exame e confirmo o conteúdo deste laudo.", sign_btn: "Assinar e liberar",
    err_body: "Escreva o laudo antes de assinar.", minimize: "Minimizar", maximize: "Abrir laudo", editor_ph: "Escreva o laudo…", err_description: "Descreva os achados do exame.", err_impression: "Escreva a impressão diagnóstica.",
    err_conclusion: "Indique se o exame é normal ou anormal.", err_confirm: "Confirme que revisou o laudo.",
    err_fix: "Complete o laudo antes de assinar.",
    toast_mark: "Marcação adicionada.", toast_mark_del: "Marcação excluída.", toast_inserted: "Marcações inseridas na descrição.",
    toast_no_marks: "Não há marcações para inserir.",
    at: "Aos {t}",
    // análise: eventos, espectro, mapa, comparação, impedância e IA
    side_analysis: "Análise", open_spectrum: "Espectro e mapa", open_compare: "Comparar com anterior", open_impedance: "Impedância",
    ai_detect: "Detectar com IA",
    events_title: "Eventos e marcações", events_hint: "Clique em um evento para ir até ele no traçado.", events_none: "Nenhum evento deste tipo.",
    f_all: "Todos", f_ai: "IA", ai_tag: "Sugerido pela IA · {p}%",
    ann_ips_f: "FEI {f} Hz", ann_muscle: "Artefato muscular temporal",
    sp_title: "Análise espectral e mapa topográfico",
    sp_window: "Janela visível {a}–{b} ({d} s) · {sig} · Welch, janela Hann de 2 s com 50% de sobreposição",
    sp_channel: "Canal", sp_avg: "Média de todos os canais", sp_log: "Log", sp_lin: "Linear",
    sp_peak: "Pico {band} em {f} Hz", sp_bands: "Potência por banda", sp_rel_note: "Relativa = banda ÷ total de 0,5 a 30 Hz",
    sp_map: "Mapa topográfico",
    sp_map_note: "Potência absoluta em {band} ({range}), interpolada pelo inverso da distância entre os eletrodos 10-20. Vista de cima, nariz para cima. Clique em um eletrodo para ver o espectro dele.",
    b_delta: "Delta", b_theta: "Teta", b_alpha: "Alfa", b_beta: "Beta",
    cmp_title: "Comparar com exame anterior", cmp_sub: "{patient} · prontuário {mrn}",
    cmp_current: "Exame atual", cmp_previous: "Exame anterior", cmp_exam: "Exame anterior",
    cmp_by: "Laudo de {d}", cmp_concl: "Conclusão",
    cmp_note: "Trecho de 10 min do exame anterior. Montagem, sensibilidade, filtros e posição de tempo sincronizados com o exame atual.",
    cmp_loading: "Carregando o traçado anterior…",
    cmp_empty_title: "Nenhum exame anterior",
    cmp_empty_desc: "Não há exames anteriores laudados para este paciente (prontuário {mrn}). Quando houver, eles aparecem aqui para comparação lado a lado.",
    imp_title: "Impedância dos eletrodos", imp_measured: "Medida pelo técnico em {d}, {name}",
    imp_ok: "Adequada (< 5 kΩ)", imp_warn: "Atenção (5–10 kΩ)", imp_high: "Alta (> 10 kΩ)", imp_electrode: "Eletrodo",
    imp_ref: "Recomendado: abaixo de 5 kΩ. Acima de 10 kΩ aumenta o risco de ruído e artefato nos canais que usam o eletrodo.",
    imp_side_high: "Impedância alta: {list}", imp_side_warn: "Impedância limítrofe: {list}",
    ai_title: "Detecção por IA", ai_badge: "Sugestão",
    ai_disclaimer: "Sugestões automáticas para revisão médica, não são diagnóstico. Confira cada evento no traçado antes de aceitar.",
    ai_running: "Analisando o registro…", ai_accept: "Aceitar", ai_dismiss: "Descartar", ai_restore: "Restaurar",
    ai_accepted: "Aceita · virou marcação", ai_dismissed: "Descartada", ai_conf: "Confiança",
    ai_counts: "{p} para revisar · {a} aceitas · {d} descartadas",
    ai_method: "Método: limiar adaptativo na derivada do sinal + morfologia ponta-onda. Sugestões para revisão: não substituem a leitura do médico.",
    ai_rerun: "Rodar a detecção de novo", ai_none: "Nenhum candidato encontrado.",
    ai_complexes: "{n} complexos", ai_one_complex: "1 complexo", ai_channels: "{n} canais",
    ai_lbl_sw: "Espícula-onda generalizada ~{f} Hz", ai_lbl_spike: "Espícula", ai_lbl_sharp: "Transiente agudo",
    ai_lbl_rhythmic: "Atividade rítmica sustentada ({d} s) · possível crise",
    ai_log: "sugestão da IA aceita ({p}%)",
    toast_ai_accept: "Sugestão aceita e salva como marcação.", toast_ai_dismiss: "Sugestão descartada.",
    toast_ai_done: "Detecção concluída: {n} candidatos para revisão.",
    ai_progress: "Analisando o registro… {p}%",
    // EEG real (EDF/EDF+)
    m_asrec: "Como gravado", m_unavail: "indisponível neste arquivo",
    edf_loading: "Carregando o EEG ({file})", edf_parsing: "Lendo o arquivo EDF…", edf_loading_hyp: "Carregando o hipnograma…",
    edf_fail_title: "Não foi possível abrir o arquivo do exame",
    edf_fail_file: "O navegador bloqueia a leitura de arquivos do computador quando a página é aberta direto do disco (endereço file://). Selecione o arquivo EDF do exame abaixo para abrir mesmo assim.",
    edf_fail_http: "Falha ao baixar {file}: {err}. Confira se o arquivo foi enviado no cadastro do exame ou selecione-o abaixo.",
    edf_expected: "Arquivo do exame", edf_pick: "Selecionar arquivo EDF",
    edf_pick_hyp: "Selecione também o hipnograma ({file}): dá para escolher os dois arquivos juntos.",

    edf_open: "Abrir EDF…", edf_open_hint: "Abrir um arquivo EDF/EDF+ do computador (só visualização, não altera o exame)",
    edf_adhoc: "Arquivo avulso aberto", edf_adhoc_note: "Só visualização: o registro do exame não foi alterado. Marcações e sugestões da IA não são salvas.",
    edf_back: "Voltar ao exame", edf_err: "Não foi possível ler o arquivo: {err}", edf_no_signal: "nenhum sinal encontrado (só anotações)",
    edf_wait: "Aguarde o carregamento do EEG.",
    i_fs: "Amostragem", i_start: "Início do registro", i_file: "Arquivo", i_format: "Formato", i_hidden: "Canais não exibidos",
    i_ch_edf: "{n} canais · {fs} Hz", i_hidden_rate: "{list} ({fs} Hz)", i_gaps: "EDF+D: intervalos sem registro preenchidos com zero",
    technical_edf: "Registro digital de {dur} com {ch} canais (amostragem de {fs} Hz), importado de arquivo {fmt}.",
    by_file: "Anotação do arquivo", by_exam: "Registrado pelo técnico",
    ev_r01_t0: "Linha de base · olhos abertos", ev_r02_t0: "Linha de base · olhos fechados", ev_rest: "Repouso",
    ev_left: "Abre e fecha a mão esquerda", ev_right: "Abre e fecha a mão direita",
    st_W: "Vigília", st_N1: "N1", st_N2: "N2", st_N3: "N3", st_R: "REM", st_U: "Não classificado", hypnogram: "Hipnograma",
    sp_sig_ref: "sinal referencial", sp_sig_rec: "canais como gravados",
    sp_map_none: "Mapa indisponível: o arquivo tem {n} eletrodos 10-20 referenciais (mínimo de 8). O espectro por canal continua disponível.",
    cmp_note_edf: "Traçado real do exame anterior ({dur}, {fs} Hz). Montagem, sensibilidade, filtros e posição de tempo sincronizados com o exame atual.",
    cmp_unreported: "sem laudo assinado", cmp_err: "Não foi possível carregar o exame anterior: {err}",
    imp_none_title: "Impedância não informada no arquivo",
    imp_none_desc: "O formato EDF não guarda a impedância dos eletrodos. Consulte a medida registrada pelo técnico no aparelho de origem.",
    notch_off: "Indisponível: a amostragem de {fs} Hz não chega a 60 Hz",
    h_not_informed: "Não informado", h_act_edf: "Não informadas no cadastro do exame",
    h_notes_edf: "Registro importado do arquivo {file}. Dados clínicos além da indicação não foram informados.",
    ai_sort: "Ordenar", ai_sort_score: "Confiança", ai_sort_time: "Tempo",
    ai_sleep_note: "Polissonografia com 2 canais bipolares de EEG: a detecção de espículas tem pouco valor aqui (fusos, ondas do vértex e complexos K geram falsos positivos). Use com cautela.",
    sh_hint: "Amplitude alta neste evento (~{uv} µV): o traçado satura a {cur} µV/mm. Sugestão: {sug} µV/mm.", sh_apply: "Usar {sug} µV/mm",
    ev_seg: "Trecho do recorte · original {a}–{b}",
  },
  en: {
    worklist: "Worklist", theme_toggle: "Toggle light/dark theme",
    status_in_progress: "In progress", years: "y/o", prio_urgent: "Urgent", prio_routine: "Routine",
    type_routine: "Routine EEG", type_prolonged: "Prolonged EEG", type_sleep: "Sleep EEG", type_video: "Video-EEG",
    sex_M: "Male", sex_F: "Female", sex_O: "Other",
    ruler: "Ruler", ruler_hint: "Drag on the trace to measure time, frequency and amplitude (R)",
    video: "Video", video_hint: "Video synchronized with the trace (V)", video_title: "Exam video",
    load_video: "Upload or replace the video", video_none: "This exam has no video.",
    video_none_hint: "Upload the recorded file (MP4, WebM or MOV, up to 1 GB) to watch it synchronized with the trace.",
    video_send: "Upload video", video_uploading: "Uploading video… {pct}%", video_failed: "Could not upload the video ({status}).",
    video_invalid: "Use an MP4, WebM or MOV video up to 1 GB.", video_saved: "Video saved to the exam.",
    no_edf_title: "This exam has no EEG file yet", no_edf_send: "Upload EDF file",
    no_edf_text: "Upload the EDF or EDF+ file recorded by the device to open the trace and report the exam.",
    no_edf_sending: "Uploading the file…", no_edf_invalid: "Invalid file. Upload an EDF or EDF+ file.", no_edf_failed: "Could not upload the file.",
    video_file: "{name} · synchronized with the trace", play: "Play (space)", pause: "Pause (space)",
    scale_speed: "≈ {v} mm/s", ruler_on: "Ruler on: drag on the trace to measure.",
    montage: "Montage", sens: "Sensitivity", page: "Page", hp: "High-pass", lp: "Low-pass", notch: "Notch 60 Hz", off: "Off",
    m_long: "Longitudinal bipolar", m_trans: "Transverse bipolar", m_ref: "Referential", m_avg: "Common average",
    nav_first: "Start", nav_prev: "Previous page (←)", nav_next: "Next page (→)", nav_last: "End",
    ann_new: "New mark at {t}", ann_ph: "Describe the event…", save: "Save", cancel: "Cancel",
    q_spike: "Spike", q_sw: "Spike-and-wave", q_sharp: "Sharp wave", q_slow: "Slowing", q_artifact: "Artifact", q_seizure: "Seizure",
    ann_ec: "Eyes closed", ann_eo: "Eyes open", ann_hv_start: "Hyperventilation start", ann_hv_end: "Hyperventilation end",
    ann_ips_start: "Photic stimulation 1–30 Hz", ann_ips_end: "Photic stimulation end", ann_start: "Recording start",
    tpl_none: "Apply a report template…", tpl_normal: "Normal awake EEG", tpl_gen: "Generalized epileptiform activity", tpl_focal: "Focal slowing",
    tpl_confirm: "Replace the current text with the selected template?",
    tpl_hint: "Replaces the whole report", phrase_none: "Insert phrase…", phrase_hint: "Inserts the phrase at the cursor",
    toast_phrase: "Phrase inserted.",
    sec_technical: "Technical data", sec_description: "Description of findings", sec_conclusion: "Conclusion", sec_impression: "Diagnostic impression",
    normal: "Normal", abnormal: "Abnormal",
    description_ph: "Describe background activity, reactivity, activation procedures and findings…",
    impression_ph: "Diagnostic summary of the exam…",
    insert_marks: "Insert marks",
    technical_auto: "Digital recording of {dur} with {ch} channels, electrodes placed according to the International 10-20 System. Reviewed in referential and bipolar montages. Activation: hyperventilation (3 min) and intermittent photic stimulation (1–30 Hz).",
    marks_empty: "No marks yet. Click the trace to add one.", by_tech: "Technician", by_doctor: "Physician",
    delete: "Delete", insert_one: "Insert into report",
    h_indication: "Clinical indication", h_history: "History", h_meds: "Medications", h_sleep: "Sleep the night before",
    h_sedation: "Sedation", h_activations: "Activation procedures", h_notes: "Technician notes", h_requester: "Referring physician", h_cid: "ICD-10", h_insurance: "Insurance",
    s_no_crm: "Add your medical license (CRM) to your profile before signing.", s_edit_profile: "Edit my profile",
    report_title: "Electroencephalogram Report", r_patient: "Patient", r_age: "Age", r_sex: "Sex", r_mrn: "Record no.",
    r_exam: "Exam", r_date: "Performed on", r_device: "Device", r_requester: "Referring",
    sig_pending: "Awaiting signature", generated_by: "Document generated by NeuroOpen · open-source software",
    draft: "Draft",
    saved_at: "Draft saved at {t}", saving: "Saving…", not_saved: "No changes",
    side_tools: "Tools", hd_draft: "Report draft", hd_empty: "Report not started", hd_mark1: "1 mark", hd_marks: "{n} marks",
    flt: "Filters", keys_title: "Keyboard shortcuts", side_report: "Report", side_exam: "Exam", side_open: "Exam panel", open_write: "Write report", open_preview: "Report preview",
    open_marks: "Marks", open_history: "History", open_log: "Exam log", st_status: "Status", st_empty: "Not started",
    done: "Done", edit: "Edit", close: "Close", marks_hint: "Click the trace to create a mark.",
    i_type: "Type", i_date: "Performed on", i_duration: "Duration", i_channels: "Channels", i_device: "Device",
    sign_release: "Sign and release", sign_title: "Sign and release the report",
    rv_asks_you: "{name} asked for your review", rv_returned_by: "Returned by {name}", rv_with: "With {name} for review",
    op_short: "2nd opinion", rv_ret_short: "Return", rv_pending_s: "Pending", rv_returned_s: "Returned", op_need: "Answer", op_wait: "Waiting", op_done_s: "Answered",
    rv_do: "Review report", rv_view_report: "View report", sign_need: "Write the report to be able to sign.", rv_send_need: "Write the report to send it for review.",
    optional: "optional", rv_title: "Review", rv_pending: "Awaiting review", rv_returned: "Returned to resident",
    rv_author: "Written by", rv_reviewer: "Reviewer",
    rv_k_sent: "sent for review", rv_k_resent: "sent again for review", rv_k_returned: "returned with comments",
    rv_send: "Send for review", rv_resend: "Send again for review", rv_waiting: "Sent to {name}. You can keep editing until it is reviewed.",
    rv_approve: "Approve and sign", rv_return: "Return with comments",
    rv_send_title: "Send for review", rv_send_desc: "As a resident, your report is released only after a supervisor reviews and signs it.",
    rv_supervisor: "Supervisor", rv_mine: "your supervisor", rv_comment: "Comment for the supervisor", rv_comment_ph: "Questions or points to check on the trace…",
    rv_ret_title: "Return to resident", rv_ret_desc: "{name} gets the report back with your comments. Any edits you made stay in the draft.",
    rv_ret_label: "What needs to change", rv_ret_ph: "E.g. revise the hyperventilation description and mention the slowing in the impression.",
    rv_ret_ok: "Return to resident",
    rv_sign_note: "Report written by {name} (resident). By signing you confirm you reviewed the text and the trace.",
    rv_toast_sent: "Report sent to {name} for review.", rv_toast_returned: "Report returned to {name}.",
    rv_banner_reviewer: "{name} asked for your review. Edit if needed, then approve and sign or return with comments.",
    rv_banner_returned: "{name} returned the report. Adjust the text and send it again.",
    op_ask: "Ask for a second opinion", op_title: "Second opinion", op_ask_desc: "Another physician looks at the exam and answers here. The request is recorded in the exam log.",
    op_to: "Ask", op_question: "Question", op_question_ph: "E.g. is the T3 activity around 05:01 epileptiform or artifact?",
    op_attach: "Include the current trace position ({t})", op_send: "Send request",
    op_waiting: "Awaiting answer", op_answer: "Answer", op_answer_title: "Answer second opinion",
    op_answer_desc: "{name} asked for your opinion on this exam.", op_answer_label: "Your answer", op_answer_ph: "Your reading of the segment and, if relevant, a suggestion for the report.",
    op_answer_ok: "Send answer", op_toast_sent: "Request sent to {name}.", op_toast_answered: "Answer sent to {name}.",
    op_for_me: "Your opinion is requested", op_at: "on trace: {t}", op_none_doctors: "No other physician available.",
    cm_err_short: "Write at least 10 characters.", cm_err_pick: "Choose a physician.",
    sign_desc: "Once signed, the report can no longer be edited and becomes available for download and sharing.",
    s_name: "Responsible physician", s_confirm: "I have reviewed the exam and confirm the content of this report.", sign_btn: "Sign and release",
    err_body: "Write the report before signing.", minimize: "Minimize", maximize: "Open report", editor_ph: "Write the report…", err_description: "Describe the exam findings.", err_impression: "Write the diagnostic impression.",
    err_conclusion: "Indicate whether the exam is normal or abnormal.", err_confirm: "Confirm that you reviewed the report.",
    err_fix: "Complete the report before signing.",
    toast_mark: "Mark added.", toast_mark_del: "Mark deleted.", toast_inserted: "Marks inserted into the description.",
    toast_no_marks: "There are no marks to insert.",
    at: "At {t}",
    side_analysis: "Analysis", open_spectrum: "Spectrum & map", open_compare: "Compare with previous", open_impedance: "Impedance",
    ai_detect: "Detect with AI",
    events_title: "Events and marks", events_hint: "Click an event to jump to it on the trace.", events_none: "No events of this type.",
    f_all: "All", f_ai: "AI", ai_tag: "Suggested by AI · {p}%",
    ann_ips_f: "IPS {f} Hz", ann_muscle: "Temporal muscle artifact",
    sp_title: "Spectral analysis and topographic map",
    sp_window: "Visible window {a}–{b} ({d} s) · {sig} · Welch, 2 s Hann window with 50% overlap",
    sp_channel: "Channel", sp_avg: "Average of all channels", sp_log: "Log", sp_lin: "Linear",
    sp_peak: "{band} peak at {f} Hz", sp_bands: "Band power", sp_rel_note: "Relative = band ÷ total from 0.5 to 30 Hz",
    sp_map: "Topographic map",
    sp_map_note: "Absolute {band} power ({range}), inverse-distance interpolated between the 10-20 electrodes. Top view, nose up. Click an electrode to see its spectrum.",
    b_delta: "Delta", b_theta: "Theta", b_alpha: "Alpha", b_beta: "Beta",
    cmp_title: "Compare with previous exam", cmp_sub: "{patient} · record {mrn}",
    cmp_current: "Current exam", cmp_previous: "Previous exam", cmp_exam: "Previous exam",
    cmp_by: "Reported by {d}", cmp_concl: "Conclusion",
    cmp_note: "10-minute excerpt of the previous exam. Montage, sensitivity, filters and time position are synchronized with the current exam.",
    cmp_loading: "Loading the previous trace…",
    cmp_empty_title: "No previous exam",
    cmp_empty_desc: "There are no previously reported exams for this patient (record {mrn}). When there are, they show up here for side-by-side comparison.",
    imp_title: "Electrode impedance", imp_measured: "Measured by the technician on {d}, {name}",
    imp_ok: "Good (< 5 kΩ)", imp_warn: "Caution (5–10 kΩ)", imp_high: "High (> 10 kΩ)", imp_electrode: "Electrode",
    imp_ref: "Recommended: below 5 kΩ. Above 10 kΩ raises the risk of noise and artifact in channels that use the electrode.",
    imp_side_high: "High impedance: {list}", imp_side_warn: "Borderline impedance: {list}",
    ai_title: "AI detection", ai_badge: "Suggestion",
    ai_disclaimer: "Automatic suggestions for physician review, not a diagnosis. Check each event on the trace before accepting.",
    ai_running: "Analyzing the recording…", ai_accept: "Accept", ai_dismiss: "Dismiss", ai_restore: "Restore",
    ai_accepted: "Accepted · added as a mark", ai_dismissed: "Dismissed", ai_conf: "Confidence",
    ai_counts: "{p} to review · {a} accepted · {d} dismissed",
    ai_method: "Method: adaptive threshold on the signal derivative + spike-and-wave morphology. Suggestions for review: they do not replace the physician's reading.",
    ai_rerun: "Run detection again", ai_none: "No candidates found.",
    ai_complexes: "{n} complexes", ai_one_complex: "1 complex", ai_channels: "{n} channels",
    ai_lbl_sw: "Generalized spike-and-wave ~{f} Hz", ai_lbl_spike: "Spike", ai_lbl_sharp: "Sharp transient",
    ai_lbl_rhythmic: "Sustained rhythmic activity ({d} s) · possible seizure",
    ai_log: "AI suggestion accepted ({p}%)",
    toast_ai_accept: "Suggestion accepted and saved as a mark.", toast_ai_dismiss: "Suggestion dismissed.",
    toast_ai_done: "Detection finished: {n} candidates to review.",
    ai_progress: "Analyzing the recording… {p}%",
    m_asrec: "As recorded", m_unavail: "not available in this file",
    edf_loading: "Loading the EEG ({file})", edf_parsing: "Reading the EDF file…", edf_loading_hyp: "Loading the hypnogram…",
    edf_fail_title: "Could not open the exam file",
    edf_fail_file: "The browser blocks reading files from your computer when the page is opened straight from disk (file:// address). Select the exam's EDF file below to open it anyway.",
    edf_fail_http: "Failed to download {file}: {err}. Check that the file was uploaded with the exam or select it below.",
    edf_expected: "Exam file", edf_pick: "Select EDF file",
    edf_pick_hyp: "Also select the hypnogram ({file}): you can pick both files at once.",

    edf_open: "Open EDF…", edf_open_hint: "Open an EDF/EDF+ file from your computer (view only, the exam is not changed)",
    edf_adhoc: "Standalone file open", edf_adhoc_note: "View only: the exam record was not changed. Marks and AI suggestions are not saved.",
    edf_back: "Back to the exam", edf_err: "Could not read the file: {err}", edf_no_signal: "no signals found (annotations only)",
    edf_wait: "Wait for the EEG to load.",
    i_fs: "Sampling rate", i_start: "Recording start", i_file: "File", i_format: "Format", i_hidden: "Channels not shown",
    i_ch_edf: "{n} channels · {fs} Hz", i_hidden_rate: "{list} ({fs} Hz)", i_gaps: "EDF+D: gaps without data filled with zeros",
    technical_edf: "Digital recording of {dur} with {ch} channels ({fs} Hz sampling rate), imported from a {fmt} file.",
    by_file: "File annotation", by_exam: "Logged by the technician",
    ev_r01_t0: "Baseline · eyes open", ev_r02_t0: "Baseline · eyes closed", ev_rest: "Rest",
    ev_left: "Opens and closes the left hand", ev_right: "Opens and closes the right hand",
    st_W: "Wake", st_N1: "N1", st_N2: "N2", st_N3: "N3", st_R: "REM", st_U: "Unscored", hypnogram: "Hypnogram",
    sp_sig_ref: "referential signal", sp_sig_rec: "channels as recorded",
    sp_map_none: "Map not available: the file has {n} referential 10-20 electrodes (8 needed). The per-channel spectrum is still available.",
    cmp_note_edf: "Real trace of the previous exam ({dur}, {fs} Hz). Montage, sensitivity, filters and time position are synchronized with the current exam.",
    cmp_unreported: "no signed report", cmp_err: "Could not load the previous exam: {err}",
    imp_none_title: "Impedance not provided in the file",
    imp_none_desc: "The EDF format does not store electrode impedance. Check the value logged by the technician on the source device.",
    notch_off: "Not available: the {fs} Hz sampling rate does not reach 60 Hz",
    h_not_informed: "Not provided", h_act_edf: "Not provided in the exam record",
    h_notes_edf: "Recording imported from file {file}. No clinical data other than the indication was provided.",
    ai_sort: "Sort", ai_sort_score: "Confidence", ai_sort_time: "Time",
    ai_sleep_note: "Polysomnography with 2 bipolar EEG channels: spike detection is of little value here (spindles, vertex waves and K-complexes cause false positives). Use with caution.",
    sh_hint: "High amplitude in this event (~{uv} µV): the trace saturates at {cur} µV/mm. Suggestion: {sug} µV/mm.", sh_apply: "Use {sug} µV/mm",
    ev_seg: "Clip segment · original {a}–{b}",
  },
};

/* Modelos de frase: inserem só um trecho (não substituem o laudo).
   field = campo de destino quando nenhum campo foi usado ainda. */

const TEMPLATES = NeuroData.DEFAULT_TEMPLATES; // modelos padrão (usados no ?demo e em rascunhos antigos)

/* ========================= Exame atual ========================= */
const DEFAULT_EXAM = {
  id: "EX-2412", patient: "Pedro Farias", sex: "M", age: 34, mrn: "P-10482", type: "routine",
  priority: "urgent", device: "Nihon Kohden", receivedMin: 18,
};
let exam = DEFAULT_EXAM;
try {
  const cur = JSON.parse(sessionStorage.getItem("neuroopen-current-exam") || "null");
  const qid = new URLSearchParams(location.search).get("id");
  if (cur && (!qid || cur.id === qid)) exam = { ...DEFAULT_EXAM, ...cur };
  // link direto (?id=EX-...): busca o exame na fila
  else if (qid) { const found = NeuroData.loadExams().find((x) => x.id === qid); if (found) exam = { ...DEFAULT_EXAM, ...found }; }
} catch {}
const known = NeuroData.loadExams().find((x) => x.id === exam.id);
if (!known) {
  const retry = exam !== DEFAULT_EXAM && !new URLSearchParams(location.search).get("id");
  location.replace(retry ? `/viewer?id=${encodeURIComponent(exam.id)}` : "/worklist");
  throw new Error("exam not found");
}
exam = { ...exam, ...known };
const examDate = new Date(Date.now() - (exam.receivedMin || 0) * 60000 - 25 * 60000);

// Anamnese de exemplo (no produto real vem do questionário da tela "Novo exame")
const ANAMNESIS = {
  indication: "Episódios de ausência com olhar fixo e interrupção da fala, várias vezes ao dia, há 4 meses.",
  history: "Crise recente, Síncope / desmaio",
  meds: "Nenhuma",
  sleep: "6 h",
  sedation: "Não",
  activations: "Hiperventilação, Fotoestimulação intermitente",
  notes: "Paciente colaborativo. Piscamentos frequentes na abertura ocular. Artefato muscular temporal breve por volta de 2 min.",
};
const order = NeuroData.orderOf(exam);
ANAMNESIS.requester = [order.requester?.name, order.requester?.crm].filter(Boolean).join(" · ");
ANAMNESIS.cid = [order.cid?.code, order.cid?.label].filter(Boolean).join(" · ");
ANAMNESIS.insurance = [order.insurance?.name, order.insurance?.plan].filter(Boolean).join(" · ");
if (order.indication) ANAMNESIS.indication = order.indication;
const clinic = NeuroData.loadClinic();
const signer = () => NeuroData.loadDoctor(NeuroSession.user()?.name || "Dra. Helena Prado");

/* ========================= Registro em uso (sintético ou EDF) =========================
   O sinal exibido vem de um "modelo" definido por useModel(): exames sem EDF usam o EEG sintético
   (10 min, 19 canais + ECG, 256 Hz); exames com exam.edf usam o arquivo real. As variáveis abaixo
   espelham o modelo atual e são usadas pelo traçado, filtros, espectro, IA e linha do tempo. */
const SYN_FS = 256, SYN_DUR = 600, SYN_NS = SYN_FS * SYN_DUR;
const SYN_EEG = ["Fp1", "Fp2", "F7", "F3", "Fz", "F4", "F8", "T3", "C3", "Cz", "C4", "T4", "T5", "P3", "Pz", "P4", "T6", "O1", "O2"];
let FS = SYN_FS, DUR = SYN_DUR, NS = SYN_NS;
let EEG = SYN_EEG;          // eletrodos 10-20 disponíveis (referenciais)
let ACH = SYN_EEG;          // canais usados no espectro e na IA
let TOPO = SYN_EEG;         // eletrodos com posição no mapa da cabeça
let IDX = {}, SIG = { data: [], avg: null }, MONTAGES = {};
let HV = null, IPS = null;  // períodos de ativação (só no sintético)
let MODEL = null;

function mulberry32(a) {
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const EYES_CLOSED = [[0, 60], [90, 240], [420, 540]];
const SYN_HV = [240, 420], SYN_IPS = [450, 540];
const BURSTS = [{ s: 301.2, d: 3.2 }, { s: 371.6, d: 2.4 }, { s: 404.3, d: 1.8 }];
const MUSCLE = [[128, 131.5], [556, 559]];
const IPS_FREQS = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 30];

// opts (exame anterior): seed, chSeed, ecgSeed, bursts, alphaHz. Sem opts = exame atual, igual ao original.
function generateEEG(opts = {}) {
  const FS = SYN_FS, DUR = SYN_DUR, NS = SYN_NS, EEG = SYN_EEG, HV = SYN_HV, IPS = SYN_IPS; // sempre o registro sintético
  const { seed = 20261203, chSeed = 1000, ecgSeed = 77, bursts = BURSTS, alphaHz = 9.6 } = opts;
  const rnd = mulberry32(seed);
  const closed = new Float32Array(NS);   // 0..1 suavizado
  for (let n = 0; n < NS; n++) {
    const t = n / FS;
    let c = 0;
    for (const [a, b] of EYES_CLOSED) if (t >= a && t < b) c = Math.min(1, (t - a) / 0.6, (b - t) / 0.3);
    closed[n] = Math.max(0, c);
  }
  // Piscadas nos períodos de olhos abertos
  const blinks = [];
  for (let t = 0.5; t < DUR; t += 2.2 + rnd() * 3) {
    const isClosed = EYES_CLOSED.some(([a, b]) => t >= a - 0.3 && t < b + 0.3);
    if (!isClosed) blinks.push(t);
  }
  const shared = new Float32Array(NS);
  let s1 = 0;
  for (let n = 0; n < NS; n++) { s1 = 0.98 * s1 + 0.2 * (rnd() * 2 - 1); shared[n] = s1; }

  const weight = (ch, map) => { for (const [re, w] of map) if (re.test(ch)) return w; return 0; };
  const ALPHA_W = [[/^O/, 1], [/^(P|T5|T6)/, 0.7], [/^(C|T3|T4)/, 0.35], [/^F[z347-8]/, 0.15], [/^Fp/, 0.08]];
  const SW_W = [[/^Fp/, 1], [/^Fz/, 0.95], [/^(F3|F4)/, 0.9], [/^(F7|F8)/, 0.6], [/^Cz/, 0.7], [/^C/, 0.6], [/^(T3|T4)/, 0.3], [/^Pz/, 0.45], [/^(P|T5|T6)/, 0.3], [/^O/, 0.15]];
  const BLINK_W = [[/^Fp/, 1], [/^(F7|F8)/, 0.35], [/^F/, 0.45], [/^C/, 0.08]];

  const data = [];
  EEG.forEach((ch, i) => {
    const r = mulberry32(chSeed + i * 7919);
    const x = new Float32Array(NS);
    const aw = weight(ch, ALPHA_W), sw = weight(ch, SW_W), bw = weight(ch, BLINK_W);
    const frontal = /^F/.test(ch), temporalM = /^(T3|T4|F7|F8)$/.test(ch);
    const ph = r() * 6.28, phb = r() * 6.28, phd = r() * 6.28;
    let lp = 0;
    for (let n = 0; n < NS; n++) {
      const t = n / FS, w = r() * 2 - 1;
      lp = 0.985 * lp + 0.15 * w;
      let v = lp * 16 + w * 3.5 + shared[n] * 6;
      // alfa posterior com modulação lenta
      v += aw * 42 * (0.72 + 0.28 * Math.sin(2 * Math.PI * 0.13 * t + i * 0.2)) * closed[n] * Math.sin(2 * Math.PI * alphaHz * t + ph * 0.15);
      // beta frontal
      if (frontal) v += 5 * Math.sin(2 * Math.PI * 19 * t + phb);
      // hiperventilação: lentificação delta crescente
      if (t >= HV[0] && t <= HV[1]) {
        const ramp = Math.min(1, (t - HV[0]) / 100) * Math.min(1, (HV[1] - t) / 10);
        v += ramp * (10 + 22 * sw) * Math.sin(2 * Math.PI * 2.3 * t + phd * 0.2);
      }
      // fotoestimulação: arrastamento occipital
      if (t >= IPS[0] && t < IPS[1]) {
        const k = Math.floor((t - IPS[0]) / 6), local = (t - IPS[0]) % 6;
        if (local < 4) v += aw * 14 * Math.sin(2 * Math.PI * IPS_FREQS[k] * t);
      }
      // espícula-onda generalizada a 3 Hz (negativo = para cima)
      for (const b of bursts) {
        if (t >= b.s && t < b.s + b.d) {
          const p = ((t - b.s) * 3) % 1;
          const env = Math.min(1, (t - b.s) / 0.25, (b.s + b.d - t) / 0.25);
          const spike = -320 * Math.exp(-(((p - 0.06) / 0.022) ** 2));
          const wave = p > 0.14 ? 230 * Math.sin(Math.PI * Math.min(1, (p - 0.14) / 0.8)) : 0;
          v += sw * env * (spike + wave);
        }
      }
      // artefato muscular temporal
      if (temporalM) for (const [a, b2] of MUSCLE) if (t >= a && t < b2) v += 38 * (r() * 2 - 1);
      // rede elétrica (60 Hz)
      v += 9 * Math.sin(2 * Math.PI * 60 * t + i);
      x[n] = v;
    }
    // piscadas (deflexão positiva frontal)
    if (bw) for (const tb of blinks) {
      const c0 = Math.floor(tb * FS), half = Math.floor(0.25 * FS);
      for (let n = Math.max(0, c0 - half); n < Math.min(NS, c0 + half); n++) {
        const d = (n - c0) / FS;
        x[n] += bw * 165 * Math.exp(-((d / 0.075) ** 2));
      }
    }
    data.push(x);
  });

  // ECG
  const e = new Float32Array(NS), re = mulberry32(ecgSeed);
  for (let n = 0; n < NS; n++) e[n] = (re() * 2 - 1) * 4;
  for (let tb = 0.3; tb < DUR; tb += 0.8 + (re() - 0.5) * 0.06) {
    const c0 = Math.floor(tb * FS);
    for (let n = Math.max(0, c0 - 40); n < Math.min(NS, c0 + 90); n++) {
      const d = (n - c0) / FS;
      e[n] += -95 * Math.exp(-((d / 0.011) ** 2)) + 18 * Math.exp(-(((d - 0.03) / 0.012) ** 2)) - 22 * Math.exp(-(((d - 0.24) / 0.05) ** 2));
    }
  }
  data.push(e);

  const avg = new Float32Array(NS);
  for (let n = 0; n < NS; n++) { let s = 0; for (let i = 0; i < EEG.length; i++) s += data[i][n]; avg[n] = s / EEG.length; }
  return { data, avg };
}
// modelo do EEG sintético (exames sem arquivo EDF)
function synthModel() {
  return {
    kind: "synth", uid: "synth", ready: true, fs: SYN_FS, dur: SYN_DUR, ns: SYN_NS, sig: generateEEG(),
    idx: Object.fromEntries([...SYN_EEG, "ECG"].map((c, i) => [c, i])), kinds: { ECG: "ecg" },
    eeg: SYN_EEG, ach: SYN_EEG, topo: SYN_EEG, referential: true, events: TECH_SYN, hv: SYN_HV, ips: SYN_IPS, defaultMontage: "long",
  };
}
// enquanto o EDF carrega: nenhum canal
const LOADING_MODEL = { kind: "loading", uid: "loading", ready: false, fs: SYN_FS, dur: 60, ns: 0, sig: { data: [], avg: null }, idx: {}, kinds: {},
  eeg: [], ach: [], topo: [], referential: false, events: [], defaultMontage: "long" };

/* ---------- EEG real: arquivo EDF/EDF+ -> modelo ---------- */
const EDF_STAGE = { W: "W", 1: "N1", 2: "N2", 3: "N3", 4: "N3", R: "R", "?": "U" };
const fileName = (p) => decodeURIComponent(String(p || "").split(/[\\/]/).pop());

// anotações do arquivo (+ hipnograma e eventos do técnico) -> eventos da lista e do traçado
function edfEvents(rec, hyp, opts) {
  const out = [];
  // S001R0x (EEG Motor Movement/Imagery): códigos T0/T1/T2 conforme a corrida
  const run = +(/S\d{3}R(\d\d)/i.exec(opts.file || "")?.[1] || 0);
  const S001 = run === 1 ? { T0: "ev_r01_t0" } : run === 2 ? { T0: "ev_r02_t0" }
    : [3, 7, 11].includes(run) ? { T0: "ev_rest", T1: "ev_left", T2: "ev_right" } : {};
  const S001_IC = { ev_r01_t0: "eye", ev_r02_t0: "eye-off", ev_rest: "circle-pause", ev_left: "hand", ev_right: "hand" };
  for (const a of rec.annotations) {
    const key = S001[a.text];
    out.push(key ? { t: a.onset, d: a.duration, key, ic: S001_IC[key] } : { t: a.onset, d: a.duration, label: a.text, ic: "flag" });
  }
  // hipnograma: um evento por mudança de estágio
  const stages = [];
  if (hyp) {
    const off = hyp.start && rec.start ? (hyp.start - rec.start) / 1000 : 0;
    for (const a of hyp.annotations) {
      const m = /^Sleep stage (W|1|2|3|4|R|\?)$/i.exec(a.text);
      const t0 = a.onset + off;
      if (!m) { out.push({ t: t0, d: a.duration, label: a.text, ic: "flag" }); continue; }
      const code = EDF_STAGE[m[1].toUpperCase()], last = stages[stages.length - 1];
      if (last && last.code === code && Math.abs(last.t + last.d - t0) < 1) last.d += a.duration;
      else stages.push({ t: t0, d: a.duration, code });
    }
    // o último estágio costuma passar do fim do registro
    const dur = rec.duration;
    for (const s of stages) s.d = Math.max(0, Math.min(s.d, dur - s.t));
    stages.forEach((s) => s.t < dur && out.push({ t: s.t, d: 0, key: "st_" + s.code, ic: s.code === "W" ? "sun" : "moon", stage: s.code }));
  }
  // recorte (EDF+D): início de cada trecho com o horário no registro original
  if (rec.segments?.length > 1 || (rec.segments?.length && rec.segments[0].orig > 0))
    for (const g of rec.segments) out.push({ t: g.at, d: 0, key: "ev_seg", v: { a: fmtT(g.orig), b: fmtT(g.orig + g.dur) }, ic: "scissors" });
  // eventos registrados no exame (ex.: crise anotada no banco de dados)
  if (!opts.adhoc) for (const e of opts.examRec?.techEvents || []) out.push({ t: e.t, d: e.d || 0, label: e.label, ic: "triangle-alert", src: "exam" });
  return {
    events: out.filter((a) => a.t >= 0 && a.t <= rec.duration).map((a) => ({ src: "file", ...a, by: "tech" })).sort((a, b) => a.t - b.t),
    stages: stages.filter((s) => s.t < rec.duration && s.d > 0),
  };
}

let modelSeq = 0;
function edfModel(rec, hyp, opts = {}) {
  const all = rec.signals.map((s) => ({ s, m: NeuroEDF.mapLabel(s.label) }));
  const eegFs = all.filter((x) => x.m.kind === "eeg").map((x) => x.s.fs);
  const fs = eegFs.length ? Math.max(...eegFs) : Math.max(...all.map((x) => x.s.fs));
  // canais em outra taxa (ex.: 1 Hz na polissonografia) não entram no traçado: ficam listados nas informações
  const shown = [], hidden = [];
  for (const x of all) {
    if (x.m.kind === "dummy") continue;
    (Math.abs(x.s.fs - fs) < 1e-6 && x.s.data.length ? shown : hidden).push(x);
  }
  const idx = {}, kinds = {}, data = [], used = new Set();
  let hasEcg = false;
  for (const x of shown) {
    let name = x.m.kind === "ecg" && !hasEcg ? "ECG" : x.m.name;
    if (x.m.kind === "ecg") hasEcg = true;
    for (let k = 2; used.has(name); k++) name = `${x.m.name} (${k})`;
    used.add(name); x.name = name;
    idx[name] = data.length; kinds[name] = x.m.kind; data.push(x.s.data);
  }
  const ns = data.length ? Math.min(...data.map((d) => d.length)) : 0;
  // referencial = eletrodos isolados; precisa de pelo menos 8 dos 19 do sistema 10-20
  const refAll = shown.filter((x) => x.m.kind === "eeg" && x.m.electrode && x.name === x.m.electrode).map((x) => x.name);
  const eeg = SYN_EEG.filter((c) => refAll.includes(c));
  const referential = eeg.length >= 8;
  let avg = null;
  if (referential) {
    avg = new Float32Array(ns);
    for (const c of refAll) { const d = data[idx[c]]; for (let n = 0; n < ns; n++) avg[n] += d[n]; }
    for (let n = 0; n < ns; n++) avg[n] /= refAll.length;
  }
  const eegShown = shown.filter((x) => x.m.kind === "eeg" && x.name === x.m.name).map((x) => x.name);   // sem duplicados "(2)"
  const ev = edfEvents(rec, hyp, opts);
  return {
    kind: "edf", uid: "edf" + ++modelSeq, ready: true, fs, ns, dur: ns / fs, sig: { data, avg }, idx, kinds,
    eeg: referential ? eeg : [], ach: referential ? eeg : (eegShown.length ? eegShown : shown.map((x) => x.name)),
    topo: referential ? eeg : [], referential, shownNames: shown.map((x) => x.name),
    hidden: hidden.map((x) => ({ name: x.m.name, fs: x.s.fs })),
    events: ev.events, stages: ev.stages, defaultMontage: referential ? "long" : "asrec",
    rec, file: opts.file || rec.name, hypFile: hyp?.name || null, adhoc: !!opts.adhoc,
  };
}

/* ========================= Montagens ========================= */
const BASE_MONTAGES = {
  long: [["Fp1", "F7"], ["F7", "T3"], ["T3", "T5"], ["T5", "O1"], null, ["Fp2", "F8"], ["F8", "T4"], ["T4", "T6"], ["T6", "O2"], null,
         ["Fp1", "F3"], ["F3", "C3"], ["C3", "P3"], ["P3", "O1"], null, ["Fp2", "F4"], ["F4", "C4"], ["C4", "P4"], ["P4", "O2"], null,
         ["Fz", "Cz"], ["Cz", "Pz"], null, ["ECG"]],
  trans: [["F7", "Fp1"], ["Fp1", "Fp2"], ["Fp2", "F8"], null, ["F7", "F3"], ["F3", "Fz"], ["Fz", "F4"], ["F4", "F8"], null,
          ["T3", "C3"], ["C3", "Cz"], ["Cz", "C4"], ["C4", "T4"], null, ["T5", "P3"], ["P3", "Pz"], ["Pz", "P4"], ["P4", "T6"], null,
          ["O1", "O2"], null, ["ECG"]],
};
const MONTAGE_KEYS = ["long", "trans", "ref", "avg", "asrec"];
// montagens possíveis com os eletrodos do registro (derivações com eletrodo ausente ficam de fora)
function buildMontages(m) {
  const res = {};
  if (m.referential) {
    const ok = (d) => !d || d.every((c) => c in m.idx);
    const ecg = "ECG" in m.idx ? [null, ["ECG"]] : [];
    res.long = BASE_MONTAGES.long.filter(ok);
    res.trans = BASE_MONTAGES.trans.filter(ok);
    res.ref = [...m.eeg.map((c) => [c, "REF"]), ...ecg];
    res.avg = [...m.eeg.map((c) => [c, "AVG"]), ...ecg];
  }
  if (m.kind === "edf") res.asrec = m.shownNames.map((c) => [c]);
  for (const h of HOOKS.montages) Object.assign(res, h(m));   // montagens do usuário válidas para o arquivo
  return res;
}
function channelsFor(m, montages = MONTAGES) {
  const out = []; let gap = false;
  for (const d of montages[m] || []) { if (!d) { gap = true; continue; } out.push({ d, gapBefore: gap && out.length > 0 }); gap = false; }
  return out;
}
const chLabel = (d) => d.length === 1 ? d[0] : d[1] === "REF" ? d[0] : d[1] === "AVG" ? `${d[0]}-Av` : `${d[0]}-${d[1]}`;

/* ========================= Filtros (biquad, RBJ) ========================= */
const LP_OPTIONS = [0, 15, 30, 35, 70];
const lpOptions = () => LP_OPTIONS.filter((v) => !v || v < FS / 2);   // nada acima de Nyquist
const notchOk = () => 60 < FS / 2;
function biquad(type, f0, Q = Math.SQRT1_2, fs = FS) {
  const w = 2 * Math.PI * f0 / fs, cw = Math.cos(w), al = Math.sin(w) / (2 * Q);
  let b0, b1, b2; const a0 = 1 + al, a1 = -2 * cw, a2 = 1 - al;
  if (type === "lp") { b0 = (1 - cw) / 2; b1 = 1 - cw; b2 = b0; }
  else if (type === "hp") { b0 = (1 + cw) / 2; b1 = -(1 + cw); b2 = b0; }
  else { b0 = 1; b1 = -2 * cw; b2 = 1; }
  return { type, b0: b0 / a0, b1: b1 / a0, b2: b2 / a0, a1: a1 / a0, a2: a2 / a0 };
}
function applyBiquad(x, c) {
  const y = new Float32Array(x.length);
  let x1 = x[0], x2 = x[0], y1 = c.type === "hp" ? 0 : x[0], y2 = y1;
  for (let n = 0; n < x.length; n++) {
    const v = c.b0 * x[n] + c.b1 * x1 + c.b2 * x2 - c.a1 * y1 - c.a2 * y2;
    x2 = x1; x1 = x[n]; y2 = y1; y1 = v; y[n] = v;
  }
  return y;
}

/* Ganchos usados pelos scripts extras (vis-*.js) */
const HOOKS = { draw: [], view: [], render: [], model: [], modal: {}, montages: [] };

/* ========================= Estado ========================= */
let lang = NeuroStore.getItem("neuroopen-lang") || "pt";
const view = { montage: "long", sens: 7, page: innerWidth < 640 ? 5 : 10, hp: 0.5, lp: 70, notch: true, t0: 0, cursor: null,
               ruler: false, measure: null, video: false, playT: 0, playing: false, chv: {} };
let geom = null; // geometria do último desenho (usada pela régua)
const REPORT_KEY = `neuroopen-report-draft-${exam.id}`;
const ANN_KEY = `neuroopen-annotations-${exam.id}`;
// arquivo avulso ("Abrir EDF…"): marcações e IA ficam só na memória
const persist = () => !MODEL?.adhoc;
const saveDoctorAnn = () => { if (persist()) NeuroStore.setItem(ANN_KEY, JSON.stringify(doctorAnn)); };

// Eventos do técnico do registro sintético (ic = ícone na lista; d = duração em s, usada no destaque)
const TECH_SYN = [
  { t: 0.5, key: "ann_start", ic: "flag" }, { t: 1, key: "ann_ec", ic: "eye-off" },
  { t: 60, key: "ann_eo", ic: "eye" }, { t: 90, key: "ann_ec", ic: "eye-off" },
  { t: MUSCLE[0][0], key: "ann_muscle", ic: "triangle-alert", d: MUSCLE[0][1] - MUSCLE[0][0] },
  { t: 240, key: "ann_hv_start", ic: "wind" }, { t: 240.2, key: "ann_eo", ic: "eye" },
  { t: 420, key: "ann_hv_end", ic: "wind" }, { t: 420.2, key: "ann_ec", ic: "eye-off" },
  { t: 450, key: "ann_ips_start", ic: "zap" },
  ...IPS_FREQS.map((f, k) => ({ t: SYN_IPS[0] + 6 * k + 0.1, key: "ann_ips_f", v: { f }, ic: "zap", d: 4 })),
  { t: 540, key: "ann_ips_end", ic: "zap" }, { t: 540.2, key: "ann_eo", ic: "eye" },
  { t: MUSCLE[1][0], key: "ann_muscle", ic: "triangle-alert", d: MUSCLE[1][1] - MUSCLE[1][0] },
].map((a) => ({ ...a, by: "tech" }));
let TECH_ANN = [];  // eventos do registro em uso (sintético, anotações do EDF ou eventos do exame)
let doctorAnn = JSON.parse(NeuroStore.getItem(ANN_KEY) || "[]");
const allAnn = () => [...TECH_ANN, ...doctorAnn].sort((a, b) => a.t - b.t);

let report = JSON.parse(NeuroStore.getItem(REPORT_KEY) || "null") || { html: "", savedAt: null };
// laudo enviado para revisão: quem abre sem rascunho local vê o texto que o residente enviou
{ const r0 = NeuroData.loadReviews()[exam.id]; if (r0?.html && !report.html) report = { html: r0.html, savedAt: r0.sentAt }; }
let errors = {};

/* ========================= Utilitários ========================= */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const t = (k, v = {}) => (I18N[lang][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? "");
const locale = () => (lang === "pt" ? "pt-BR" : "en-US");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const initials = (n) => n.split(" ").filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
const fmtT = (s) => { s = Math.max(0, Math.floor(s)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return `${h ? String(h).padStart(2, "0") + ":" : ""}${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")}`; };
const fmtClock = (d) => new Intl.DateTimeFormat(locale(), { hour: "2-digit", minute: "2-digit" }).format(d);
const fmtDateTime = (d) => new Intl.DateTimeFormat(locale(), { dateStyle: "medium", timeStyle: "short" }).format(d);
const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const annLabel = (a) => a.key ? t(a.key, a.v) : a.label;
const fmtNum = (v, d = 1) => Number(v).toLocaleString(locale(), { minimumFractionDigits: d, maximumFractionDigits: d });
// duração legível: "1 min", "60 min", "22 h 5 min"
const fmtDur = (s) => s >= 5400 ? `${Math.floor(s / 3600)} h${Math.round((s % 3600) / 60) ? ` ${Math.round((s % 3600) / 60)} min` : ""}`
  : s >= 60 ? `${Math.round(s / 60)} min` : `${Math.round(s)} s`;

/* ========================= Canvas ========================= */
const canvas = $("#eeg"), ctx = canvas.getContext("2d");
const TOP = 28, BOTTOM = 8;
let LABEL_W = 78;   // cresce se algum rótulo de canal for mais largo (ex.: "EOG horizontal")
let segCache = { key: "", rows: [] };

// registro em uso no formato aceito por buildRows (o exame anterior usa o mesmo formato)
const curSource = () => ({ sig: SIG, idx: IDX, kinds: MODEL.kinds, montages: MONTAGES, ns: NS, fs: FS });
function segments() {
  const s0 = Math.floor(view.t0 * FS), len = Math.floor(view.page * FS);
  const key = [MODEL.uid, view.montage, view.hp, view.lp, view.notch, s0, len].join("|");
  if (segCache.key === key) return segCache.rows;
  segCache = { key, rows: buildRows(curSource(), s0, len) };
  return segCache.rows;
}
// canais da montagem atual, filtrados, para um sinal qualquer (exame atual ou anterior)
function buildRows(src, s0, len) {
  const { sig, idx, fs, ns } = src;
  const pad = Math.min(s0, 2 * fs), from = s0 - pad, to = Math.max(from, Math.min(ns, s0 + len));
  const filters = [];
  if (view.hp) filters.push(biquad("hp", view.hp, undefined, fs));
  if (view.lp && view.lp < fs / 2) filters.push(biquad("lp", view.lp, undefined, fs));
  if (view.notch && 60 < fs / 2) filters.push(biquad("notch", 60, 25, fs));
  const montage = src.montages[view.montage] ? view.montage : Object.keys(src.montages).pop();
  const rows = channelsFor(montage, src.montages).map(({ d, gapBefore }) => {
    const a = sig.data[idx[d[0]]];
    let x = new Float32Array(to - from);
    if (d.length === 1) x.set(a.subarray(from, to));
    else if (d[1] === "REF") x.set(a.subarray(from, to));
    else {
      const b = d[1] === "AVG" ? sig.avg : sig.data[idx[d[1]]];
      for (let n = from; n < to; n++) x[n - from] = a[n] - b[n];
    }
    for (const f of filters) x = applyBiquad(x, f);
    const kind = d.length === 1 ? (src.kinds?.[d[0]] || "eeg") : "eeg";
    return { label: chLabel(d), kind, ecg: kind === "ecg", gapBefore, x: x.subarray(Math.min(pad, x.length)) };
  });
  return rows;
}
// cor do canal: EEG, ECG (vermelho) e outros sinais (EOG, EMG… em azul-petróleo)
const rowColor = (row) => row.kind === "eeg" || !row.kind ? css("--trace") : row.kind === "ecg" ? css("--trace-ecg") : "#0e7490";
// exibição por canal (view.chv[rótulo] = { hidden, mult, color }); a lacuna de um canal oculto passa para o seguinte
function visibleRows(rows) {
  const out = []; let gap = false;
  for (const r of rows) {
    const o = view.chv[r.label];
    if (o?.hidden) { gap ||= r.gapBefore; continue; }
    out.push(o || gap ? { ...r, gapBefore: (r.gapBefore || gap) && out.length > 0, mult: o?.mult || 1, hl: o?.color || null } : r);
    gap = false;
  }
  return out;
}
const rowLabelColor = (row) => row.kind === "eeg" || !row.kind ? css("--muted-foreground") : row.kind === "ecg" ? css("--trace-ecg") : "#0e7490";

function resize() {
  const r = canvas.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  draw();
}

function draw() {
  const W = canvas.clientWidth, H = canvas.clientHeight;
  if (!W || !H) return;
  const rows = visibleRows(segments());
  if (!rows.length) {   // EDF ainda carregando
    ctx.clearRect(0, 0, W, H); ctx.fillStyle = css("--card"); ctx.fillRect(0, 0, W, H);
    geom = null; renderTimeline(); return;
  }
  ctx.font = "13px Inter, sans-serif";
  LABEL_W = Math.max(78, Math.min(150, Math.ceil(Math.max(...rows.map((r) => ctx.measureText(r.label).width))) + 18));
  const plotW = W - LABEL_W, rowH = (H - TOP - BOTTOM) / rows.length;
  const pxPerUv = 3.78 / view.sens;   // ~96 dpi: 3,78 px por mm
  const xOf = (sec) => LABEL_W + ((sec - view.t0) / view.page) * plotW;
  geom = { W, H, plotW, rowH, pxPerUv, rows };

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = css("--card"); ctx.fillRect(0, 0, W, H);

  // grade de 1 s e régua de tempo
  const pxs = (W - LABEL_W) / view.page, step = [1, 2, 5, 10, 15, 30].find((n) => n * pxs >= 48) || 60;
  ctx.font = "12px Inter, sans-serif"; ctx.textBaseline = "middle";
  for (let s = Math.ceil(view.t0); s <= view.t0 + view.page; s++) {
    const x = Math.round(xOf(s)) + 0.5;
    ctx.strokeStyle = s % 5 === 0 ? css("--grid-strong") : css("--grid");
    ctx.beginPath(); ctx.moveTo(x, TOP); ctx.lineTo(x, H - BOTTOM); ctx.stroke();
    if (s % step === 0) { ctx.fillStyle = css("--muted-foreground"); ctx.textAlign = "center"; ctx.fillText(fmtT(s), x, TOP / 2); }
  }

  // períodos (HV e fotoestimulação)
  const band = (a, b, color) => {
    const x1 = Math.max(LABEL_W, xOf(a)), x2 = Math.min(W, xOf(b));
    if (x2 > x1) { ctx.fillStyle = color; ctx.fillRect(x1, TOP, x2 - x1, H - TOP - BOTTOM); }
  };
  const dark = document.documentElement.classList.contains("dark");
  if (HV) band(HV[0], HV[1], dark ? "rgba(245,158,11,0.05)" : "rgba(245,158,11,0.06)");
  if (IPS) band(IPS[0], IPS[1], dark ? "rgba(139,92,246,0.06)" : "rgba(139,92,246,0.05)");
  // eventos com duração registrados no exame (ex.: crise do banco CHB-MIT): faixa âmbar
  for (const a of TECH_ANN) if (a.src === "exam" && a.d > 0) band(a.t, a.t + a.d, dark ? "rgba(217,119,6,0.10)" : "rgba(217,119,6,0.08)");

  // hipnograma: estágio do sono no meio da página, no canto superior esquerdo
  if (MODEL.stages?.length) {
    const mid = view.t0 + view.page / 2, st = MODEL.stages.find((s) => mid >= s.t && mid < s.t + s.d);
    if (st) {
      ctx.font = "600 12px Inter, sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
      const txt = t("st_" + st.code), tw = ctx.measureText(txt).width;
      ctx.fillStyle = STAGE_COLOR[st.code]; roundRect(4, 4, tw + 20, 19, 4); ctx.fill();
      ctx.fillStyle = st.code === "N1" || st.code === "W" ? "#0f172a" : "#fff"; ctx.fillText(txt, 14, 14);
    }
  }

  // rótulos dos canais + separadores de cadeia
  ctx.textAlign = "right"; ctx.font = "13px Inter, sans-serif";
  rows.forEach((row, i) => {
    const y = TOP + rowH * (i + 0.5);
    if (row.gapBefore) {
      ctx.strokeStyle = css("--border"); ctx.beginPath();
      ctx.moveTo(0, Math.round(TOP + rowH * i) + 0.5); ctx.lineTo(W, Math.round(TOP + rowH * i) + 0.5); ctx.stroke();
    }
    ctx.fillStyle = row.hl || rowLabelColor(row);
    if (row.hl) ctx.font = "600 13px Inter, sans-serif";
    ctx.fillText(row.label, LABEL_W - 10, y);
    if (row.mult && row.mult !== 1) { ctx.font = "11px Inter, sans-serif"; ctx.fillStyle = css("--muted-foreground"); ctx.fillText(`×${fmtNum(row.mult, row.mult % 1 ? 2 : 0)}`, LABEL_W - 10, y + 13); }
    ctx.font = "13px Inter, sans-serif";
  });
  ctx.strokeStyle = css("--border");
  ctx.beginPath(); ctx.moveTo(LABEL_W + 0.5, 0); ctx.lineTo(LABEL_W + 0.5, H); ctx.stroke();

  // traçados (negativo para cima: convenção do EEG)
  ctx.save();
  ctx.beginPath(); ctx.rect(LABEL_W, TOP - 4, plotW, H - TOP - BOTTOM + 8); ctx.clip();
  ctx.lineWidth = 1; ctx.lineJoin = "round";
  rows.forEach((row, i) => {
    const y0 = TOP + rowH * (i + 0.5), x = row.x, n = x.length;
    const k = (row.ecg ? pxPerUv * 0.6 : pxPerUv) * (row.mult || 1);
    ctx.strokeStyle = row.hl || rowColor(row); ctx.lineWidth = row.hl ? 1.7 : 1;
    ctx.beginPath();
    const spp = n / plotW;
    if (spp <= 2) {
      for (let j = 0; j < n; j++) { const px = LABEL_W + (j / n) * plotW, py = y0 + x[j] * k; j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    } else {
      for (let c = 0; c < plotW; c++) {
        const a = Math.floor(c * spp), b = Math.min(n, Math.floor((c + 1) * spp));
        let mn = Infinity, mx = -Infinity;
        for (let j = a; j < b; j++) { if (x[j] < mn) mn = x[j]; if (x[j] > mx) mx = x[j]; }
        const px = LABEL_W + c + 0.5;
        c ? ctx.lineTo(px, y0 + mn * k) : ctx.moveTo(px, y0 + mn * k);
        ctx.lineTo(px, y0 + mx * k);
      }
    }
    ctx.stroke();
  });
  ctx.restore();

  // candidatos da IA ainda não revisados: faixa e linha numa cor própria
  const aiColor = AI_COLOR();
  const aiVis = aiPending().filter((c) => c.t + c.d >= view.t0 && c.t <= view.t0 + view.page);
  for (const c of aiVis) {
    const x1 = Math.max(LABEL_W, xOf(c.t)), x2 = Math.min(W, xOf(c.t + c.d));
    ctx.globalAlpha = dark ? 0.12 : 0.08; ctx.fillStyle = aiColor;
    ctx.fillRect(x1, TOP, Math.max(2, x2 - x1), H - TOP - BOTTOM); ctx.globalAlpha = 1;
  }

  // marcações (rótulos empilhados quando ficam próximos)
  ctx.font = "500 12px Inter, sans-serif"; ctx.textAlign = "left";
  const labels = [
    ...allAnn().filter((a) => a.t >= view.t0 && a.t <= view.t0 + view.page)
      .map((a) => ({ t: a.t, text: annLabel(a), color: a.by === "doctor" ? css("--primary") : "#d97706" })),
    ...aiVis.map((c) => ({ t: c.t, text: `IA · ${c.score}%`, color: aiColor })),
  ].sort((a, b) => a.t - b.t);
  const lanes = [];
  for (const a of labels) {
    const x = Math.round(xOf(a.t)) + 0.5;
    ctx.strokeStyle = a.color; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(x, TOP); ctx.lineTo(x, H - BOTTOM); ctx.stroke(); ctx.setLineDash([]);
    const tw = ctx.measureText(a.text).width + 10;
    const lx = Math.min(x, W - tw - 2);
    let lane = lanes.findIndex((r) => lx > r + 3);
    if (lane < 0) lane = lanes.length < 4 ? lanes.length : lanes.length - 1;
    lanes[lane] = lx + tw;
    const ly = TOP + 2 + lane * 21;
    ctx.fillStyle = a.color; roundRect(lx, ly, tw, 19, 4); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.fillText(a.text, lx + 5, ly + 9.5);
  }

  // destaque temporário do evento escolhido na lista
  if (flash) {
    const age = (performance.now() - flash.start) / FLASH_MS;
    const a = Math.max(0, 1 - age) * (0.55 + 0.45 * Math.sin(age * Math.PI * 6) ** 2);
    const x1 = xOf(flash.t - (flash.d ? 0 : 0.15)), x2 = xOf(flash.t + (flash.d || 0.15));
    ctx.globalAlpha = a * 0.22; ctx.fillStyle = css("--primary");
    ctx.fillRect(Math.max(LABEL_W, x1), TOP, Math.max(4, Math.min(W, x2) - Math.max(LABEL_W, x1)), H - TOP - BOTTOM);
    ctx.globalAlpha = a; ctx.strokeStyle = css("--primary"); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(Math.round(xOf(flash.t)) + 0.5, TOP); ctx.lineTo(Math.round(xOf(flash.t)) + 0.5, H - BOTTOM); ctx.stroke();
    ctx.lineWidth = 1; ctx.globalAlpha = 1;
  }

  // escala: barra de 1 s (velocidade em mm/s) e barra de amplitude
  {
    const pxPerSec = plotW / view.page, mmps = Math.round(pxPerSec / 3.78);
    const uv = [20, 50, 100, 200, 500].find((v) => v * pxPerUv >= 24) || 500;
    const barH = uv * pxPerUv, x0 = W - 16 - pxPerSec, y0 = H - BOTTOM - 30;
    const label1 = `1 s · ${t("scale_speed", { v: mmps })}`, label2 = `${uv} µV`;
    ctx.font = "600 12px Inter, sans-serif";
    const boxW = Math.max(pxPerSec, ctx.measureText(label1).width) + 62, boxH = barH + 38;
    ctx.globalAlpha = 0.92; ctx.fillStyle = css("--card");
    roundRect(W - 8 - boxW, y0 - barH - 12, boxW, boxH, 6); ctx.fill(); ctx.globalAlpha = 1;
    ctx.strokeStyle = css("--foreground"); ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x0, y0 - barH); ctx.lineTo(x0, y0); ctx.lineTo(x0 + pxPerSec, y0); // L: vertical = amplitude, horizontal = 1 s
    ctx.stroke(); ctx.lineWidth = 1;
    ctx.fillStyle = css("--foreground"); ctx.textBaseline = "middle";
    ctx.textAlign = "right"; ctx.fillText(label2, x0 - 6, y0 - barH / 2);
    ctx.textAlign = "center"; ctx.fillText(label1, x0 + pxPerSec / 2, y0 + 14);
  }

  // vídeo: posição de reprodução
  if (view.video && view.playT >= view.t0 && view.playT <= view.t0 + view.page) {
    const x = Math.round(xOf(view.playT)) + 0.5;
    ctx.strokeStyle = "#10b981"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, TOP); ctx.lineTo(x, H - BOTTOM); ctx.stroke(); ctx.lineWidth = 1;
  }

  // régua: medição atual
  if (view.measure) drawMeasure(xOf);
  for (const h of HOOKS.draw) h(ctx, xOf, geom);

  // cursor
  if (view.cursor != null) {
    const x = Math.round(xOf(view.cursor)) + 0.5;
    ctx.strokeStyle = css("--primary"); ctx.globalAlpha = 0.5;
    ctx.beginPath(); ctx.moveTo(x, TOP); ctx.lineTo(x, H - BOTTOM); ctx.stroke(); ctx.globalAlpha = 1;
    const label = fmtT(view.cursor) + "." + String(Math.floor((view.cursor % 1) * 10));
    ctx.font = "600 12px Inter, sans-serif";
    const tw = ctx.measureText(label).width + 10, lx = Math.min(x + 4, W - tw - 2);
    ctx.fillStyle = css("--primary"); roundRect(lx, H - BOTTOM - 23, tw, 19, 4); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.fillText(label, lx + 5, H - BOTTOM - 13.5);
  }
  renderTimeline();
}
function measureValues(m) {
  const dt = Math.abs(m.t2 - m.t1);
  const row = geom.rows[m.row];
  const k = (row && row.ecg ? geom.pxPerUv * 0.6 : geom.pxPerUv) * (row?.mult || 1);
  return { dt, hz: dt > 0 ? 1 / dt : 0, uv: Math.abs(m.y2 - m.y1) / k, ch: row ? row.label : "" };
}
function drawMeasure(xOf) {
  const m = view.measure, x1 = xOf(m.t1), x2 = xOf(m.t2), { dt, hz, uv, ch } = measureValues(m);
  const c = "#e11d48";
  ctx.fillStyle = "rgba(225,29,72,0.07)";
  ctx.fillRect(Math.min(x1, x2), Math.min(m.y1, m.y2), Math.abs(x2 - x1), Math.abs(m.y2 - m.y1));
  ctx.strokeStyle = c; ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(x1, m.y1); ctx.lineTo(x2, m.y1); // projeção horizontal (tempo)
  ctx.moveTo(x2, m.y1); ctx.lineTo(x2, m.y2); // projeção vertical (amplitude)
  ctx.stroke(); ctx.setLineDash([]);
  ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x1, m.y1); ctx.lineTo(x2, m.y2); ctx.stroke(); ctx.lineWidth = 1;
  for (const [x, y] of [[x1, m.y1], [x2, m.y2]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, 3.5, 0, Math.PI * 2); ctx.fill(); }
  const fmt = (v, d) => v.toFixed(d).replace(".", lang === "pt" ? "," : ".");
  const lines = [ch, `Δt ${Math.round(dt * 1000)} ms · ${fmt(hz, hz >= 10 ? 0 : 1)} Hz`, `ΔV ${Math.round(uv)} µV`];
  ctx.font = "600 13px Inter, sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
  const bw = Math.max(...lines.map((l) => ctx.measureText(l).width)) + 16, bh = lines.length * 18 + 8;
  let bx = Math.max(x1, x2) + 10, by = Math.min(m.y1, m.y2) - bh - 6;
  if (bx + bw > geom.W - 4) bx = Math.min(x1, x2) - bw - 10;
  if (by < TOP) by = Math.max(m.y1, m.y2) + 8;
  ctx.fillStyle = c; roundRect(bx, by, bw, bh, 6); ctx.fill();
  ctx.fillStyle = "#fff";
  lines.forEach((l, i) => { ctx.font = i ? "600 13px Inter, sans-serif" : "500 12px Inter, sans-serif"; ctx.fillText(l, bx + 8, by + 13 + i * 18); });
}
function roundRect(x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
const timeAt = (clientX) => {
  const r = canvas.getBoundingClientRect(), x = clientX - r.left;
  if (x < LABEL_W) return null;
  return view.t0 + ((x - LABEL_W) / (r.width - LABEL_W)) * view.page;
};

/* ========================= Linha do tempo ========================= */
// estágios do hipnograma: linha (de cima para baixo) e cor
const STAGE_ROW = { W: 0, R: 1, N1: 2, N2: 3, N3: 4, U: 0 };
const STAGE_COLOR = { W: "#f59e0b", R: "#d946ef", N1: "#7dd3fc", N2: "#3b82f6", N3: "#3730a3", U: "#94a3b8" };
let tlKey = "";
function renderTimeline() {
  const pct = (s) => (s / DUR) * 100;
  // parte fixa (períodos, hipnograma e marcações) só é refeita quando muda; a janela atual é atualizada sempre
  const anns = allAnn(), ai = aiPending();
  const key = [MODEL?.uid, lang, DUR, anns.length, doctorAnn.length, ai.length, aiState.at || 0, MODEL?.stagesVer || 0].join("|");
  if (key !== tlKey) {
    tlKey = key;
    const stages = (MODEL?.stages || []).map((s) =>
      `<span class="absolute h-[3px] rounded-sm" style="left:${pct(s.t)}%;width:${Math.max(0.05, pct(s.d))}%;top:${3 + STAGE_ROW[s.code] * 4.6}px;background:${STAGE_COLOR[s.code]}" title="${esc(fmtT(s.t) + " · " + t("st_" + s.code))}"></span>`).join("");
    const spans = anns.filter((a) => a.src === "exam" && a.d > 0).map((a) =>
      `<span class="absolute inset-y-0 bg-amber-500/25" style="left:${pct(a.t)}%;width:${Math.max(0.3, pct(a.d))}%" title="${esc(fmtT(a.t) + " · " + annLabel(a))}"></span>`).join("");
    const marks = anns.filter((a) => !a.stage).map((a) =>
      `<span class="absolute top-1 bottom-1 w-0.5 rounded-full ${a.by === "doctor" ? "bg-primary" : "bg-amber-500"}" style="left:${pct(a.t)}%" title="${esc(fmtT(a.t) + " · " + annLabel(a))}"></span>`).join("")
      + ai.map((c) =>
      `<span class="absolute top-0.5 bottom-0.5 w-1 rounded-full bg-fuchsia-500" style="left:${pct(c.t)}%" title="${esc(fmtT(c.t) + " · " + aiLabel(c) + " · " + c.score + "%")}"></span>`).join("");
    $("#timeline").innerHTML = `
      ${HV ? `<span class="absolute inset-y-0 bg-amber-500/15" style="left:${pct(HV[0])}%;width:${pct(HV[1] - HV[0])}%"></span>` : ""}
      ${IPS ? `<span class="absolute inset-y-0 bg-violet-500/15" style="left:${pct(IPS[0])}%;width:${pct(IPS[1] - IPS[0])}%"></span>` : ""}
      ${spans}${stages}${marks}
      <span id="tl-view" class="absolute inset-y-0 rounded border-2 border-primary bg-primary/15"></span>`;
    $("#timeline").title = stages ? `${t("hypnogram")}: ${["W", "R", "N1", "N2", "N3"].map((c) => t("st_" + c)).join(" · ")}` : "";
  }
  const v = $("#tl-view");
  v.style.left = `${pct(view.t0)}%`; v.style.width = `${Math.max(0.6, pct(view.page))}%`;
  $("#t-time").textContent = `${fmtT(view.t0)} / ${fmtT(DUR)}`;
  for (const h of HOOKS.view) h();
}

function setT0(s) {
  view.t0 = Math.max(0, Math.min(DUR - view.page, s));
  draw();
  refreshAnalysis();
}

/* ========================= Marcações ========================= */
let pendingAnnT = null;
function openAnnPopover(sec, clientX, clientY) {
  pendingAnnT = sec;
  const pop = $("#ann-pop"), r = $("#plot").getBoundingClientRect();
  $("#ann-pop-title").textContent = t("ann_new", { t: fmtT(sec) });
  $("#ann-quick").innerHTML = ["q_spike", "q_sw", "q_sharp", "q_slow", "q_artifact", "q_seizure"]
    .map((k) => `<button class="chip" data-quick="${k}">${t(k)}</button>`).join("");
  $("#ann-input").value = "";
  pop.classList.remove("hidden");
  const x = Math.min(clientX - r.left + 8, r.width - pop.offsetWidth - 8);
  const y = Math.min(clientY - r.top + 8, r.height - pop.offsetHeight - 8);
  pop.style.left = `${Math.max(8, x)}px`; pop.style.top = `${Math.max(8, y)}px`;
  $("#ann-input").focus();
}
const closeAnnPopover = () => { $("#ann-pop").classList.add("hidden"); pendingAnnT = null; };
function saveAnn(label) {
  label = (label || "").trim();
  if (!label || pendingAnnT == null) return;
  doctorAnn.push({ t: +pendingAnnT.toFixed(2), label, by: "doctor", id: Date.now() });
  NeuroData.logAction(exam.id, "mark_added", `${fmtT(pendingAnnT)} · ${label}`);
  saveDoctorAnn();
  closeAnnPopover(); draw(); renderMarks();
  toast(t("toast_mark"), "bookmark");
}

// filtro da lista de eventos: all | tech | doctor (manuais) | ai (sugestões da IA aceitas)
let marksFilter = "all";
const annKind = (a) => a.by === "tech" ? "tech" : a.src === "ai" ? "ai" : "doctor";
function renderMarks() {
  const all = allAnn();
  const kinds = [["all", t("f_all")], ["tech", t("by_tech")], ["doctor", t("by_doctor")], ["ai", t("f_ai")]];
  $("#marks-filter").innerHTML = kinds.map(([k, label]) => {
    const n = k === "all" ? all.length : all.filter((a) => annKind(a) === k).length;
    return `<button class="chip" data-mfilter="${k}" data-on="${marksFilter === k}">${label}<span class="tabular-nums opacity-70">${n}</span></button>`;
  }).join("");
  const list = marksFilter === "all" ? all : all.filter((a) => annKind(a) === marksFilter);
  const tone = { tech: "text-amber-600 dark:text-amber-400", doctor: "text-primary", ai: "text-fuchsia-600 dark:text-fuchsia-400" };
  $("#marks-list").innerHTML = list.length ? list.map((a) => {
    const k = annKind(a);
    const sub = k === "tech" ? t(a.src === "file" ? "by_file" : a.src === "exam" ? "by_exam" : "by_tech") : k === "ai" ? `${t("by_doctor")} · ${t("ai_tag", { p: a.score ?? "–" })}` : t("by_doctor");
    const ic = a.ic || (k === "ai" ? "sparkles" : k === "doctor" ? "bookmark" : "flag");
    return `
    <div class="group flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 hover:bg-accent" data-goto="${a.t}" data-dur="${a.d || 0}">
      <span class="${DUR >= 3600 ? "w-16" : "w-12"} shrink-0 font-mono text-xs tabular-nums text-primary group-hover:underline">${fmtT(a.t)}</span>
      <i data-lucide="${ic}" class="h-4 w-4 shrink-0 ${tone[k]}"></i>
      <div class="min-w-0 flex-1">
        <p class="truncate text-sm">${esc(annLabel(a))}</p>
        <p class="text-[11px] ${tone[k]}">${esc(sub)}</p>
      </div>
      ${a.by === "doctor" ? `
        <button class="btn btn-ghost btn-icon opacity-0 group-hover:opacity-100" data-insert-one="${a.id}" title="${t("insert_one")}"><i data-lucide="text-cursor-input" class="h-4 w-4"></i></button>
        <button class="btn btn-ghost btn-icon text-muted-foreground opacity-0 group-hover:opacity-100" data-del-ann="${a.id}" title="${t("delete")}"><i data-lucide="trash-2" class="h-4 w-4"></i></button>` : ""}
    </div>`;
  }).join("")
    : `<p class="py-10 text-center text-sm text-muted-foreground">${all.length ? t("events_none") : t("marks_empty")}</p>`;
  const count = doctorAnn.length;
  $("#marks-count").textContent = count;
  $("#marks-count").classList.toggle("hidden", !count);
  renderSideStatus();
  lucide.createIcons();
}

function insertMarks(items) {
  if (!items.length) { toast(t("toast_no_marks"), "info"); return; }
  const lines = items.map((a) => `${t("at", { t: fmtT(a.t) })}: ${a.label}.`).join("\n");
  insertText(lines, true);
  toast(t("toast_inserted"), "text-cursor-input");
}

/* ========================= Laudo ========================= */
let saveTimer = null, draftLogged = false;
function autosave() {
  $$(".autosave").forEach((el) => (el.innerHTML = `<i data-lucide="loader-circle" class="h-3.5 w-3.5 animate-spin"></i>${t("saving")}`));
  lucide.createIcons();
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    report.savedAt = Date.now();
    NeuroStore.setItem(REPORT_KEY, JSON.stringify(report));
    // no log, só o primeiro salvamento de cada sessão de edição (o autosave roda a cada tecla)
    if (!draftLogged) { draftLogged = true; NeuroData.logAction(exam.id, "draft_saved", ""); }
    renderAutosave();
    renderSideStatus();
  }, 500);
}
function renderAutosave() {
  const html = report.savedAt
    ? `<i data-lucide="cloud-check" class="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"></i>${t("saved_at", { t: fmtClock(new Date(report.savedAt)) })}`
    : `<i data-lucide="pencil-line" class="h-3.5 w-3.5"></i>${t("not_saved")}`;
  $$(".autosave").forEach((el) => (el.innerHTML = html));
  lucide.createIcons();
}

/* ---------- Editor do laudo (Quill) ---------- */
// dados técnicos do registro do PRÓPRIO exame (um arquivo avulso aberto depois não muda o laudo)
let examRecInfo = null;
const techLine = () => examRecInfo
  ? t("technical_edf", examRecInfo)
  : t("technical_auto", { dur: "10 min", ch: SYN_EEG.length });
// estrutura inicial: as três seções do laudo, com os dados técnicos já preenchidos
const skeleton = () => `<h3>${t("sec_technical")}</h3><p>${esc(techLine())}</p><h3>${t("sec_description")}</h3><p><br></p><h3>${t("sec_impression")}</h3><p><br></p>`;
// modelos e rascunhos antigos (campos separados) viram HTML
function fromFields(r) {
  const p = (x) => `<p>${esc(x || "").replace(/\n/g, "<br>") || "<br>"}</p>`;
  const impr = r.conclusion ? `<p><strong>${t(r.conclusion)}.</strong> ${esc(r.impression || "")}</p>` : p(r.impression);
  return `<h3>${t("sec_technical")}</h3>${p(r.technical || techLine())}<h3>${t("sec_description")}</h3>${p(r.description)}<h3>${t("sec_impression")}</h3>${impr}`;
}
if (!report.html && (report.description || report.impression)) report.html = fromFields(report);

const quill = new Quill("#q-editor", { theme: "snow", modules: { toolbar: "#q-toolbar", table: true } });
// ditado por voz (reconhecimento nativo do navegador) + vocabulário de termos técnicos
const dictation = NeuroDictation.attach(quill, { button: $("#dict-btn"), settings: $("#dict-vocab"), lang: () => lang, toast: (...a) => toast(...a) });
let lastRange = null;
const noWs = (x) => x.replace(/\s+/g, "");
const htmlText = (h) => { const d = document.createElement("div"); d.innerHTML = h; return d.textContent; };
// quanto o médico escreveu além da estrutura inicial
const writtenLen = () => noWs(quill.getText()).length - noWs(htmlText(skeleton())).length;
const editorHtml = () => quill.getSemanticHTML().replace(/&nbsp;/g, " ");

function renderReportFields() {
  quill.root.dataset.placeholder = t("editor_ph");
  quill.clipboard.dangerouslyPasteHTML(report.html || skeleton(), "silent");
  quill.history.clear();
  if (!report.html && MODEL?.ready) report.html = editorHtml();   // só depois de o EDF carregar (dados técnicos reais)
  $("#write-sub").textContent = `${exam.patient} · ${t("type_" + exam.type)} · ${exam.id}`;
}
quill.on("selection-change", (r) => { if (r) lastRange = r; });
quill.on("text-change", (d, o, source) => {
  if (source === "silent") return;
  report.html = editorHtml();
  if (errors.body && writtenLen() >= 20) { delete errors.body; renderErrors(); }
  autosave();
  try { renderSignArea(); } catch { /* ainda carregando a revisão */ }
});
// insere texto onde está o cursor (ou no fim)
function insertText(text, block = false) {
  let at = lastRange ? lastRange.index : quill.getLength() - 1;
  const before = quill.getText(Math.max(0, at - 1), 1);
  let ins = text;
  if (block) ins = (at > 0 && before !== "\n" ? "\n" : "") + text + "\n";
  else if (at > 0 && !/\s/.test(before)) ins = " " + text;
  quill.insertText(at, ins, "user");
  quill.setSelection(at + ins.length, 0, "user");
}

function renderErrors() {
  $$("[data-error]").forEach((el) => (el.textContent = errors[el.dataset.error] ? t(errors[el.dataset.error]) : ""));
}

/* Folha do laudo (prévia) — mesmo layout do documento final */
function paperHtml() {
  const para = (txt) => esc(txt).replace(/\n/g, "<br>");
  const field = (label, value) => `<div><dt class="text-[10px] uppercase tracking-wide text-slate-500">${label}</dt><dd class="font-medium text-slate-900">${value || "—"}</dd></div>`;
  const section = (title, body) => body ? `<section class="mt-5"><h3 class="mb-1.5 border-b border-slate-200 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#1d64d8]">${title}</h3><p class="text-[12.5px] leading-relaxed text-slate-800">${body}</p></section>` : "";
  return `
    <article class="relative mx-auto w-full overflow-hidden rounded-md bg-white p-7 text-slate-900 shadow-md ring-1 ring-slate-200">
      <div class="pointer-events-none absolute right-6 top-24 rotate-[-18deg] select-none text-5xl font-bold uppercase tracking-widest text-slate-900/5">${t("draft")}</div>
      <header class="flex items-start justify-between gap-4 border-b-2 pb-4" style="border-color:${esc(clinic.color)}">
        <div class="flex items-center gap-2.5">
          ${clinic.logo
            ? `<img src="${esc(clinic.logo)}" alt="" class="h-10 max-w-[120px] object-contain" />`
            : `<div class="flex h-9 w-9 items-center justify-center rounded-lg text-white" style="background:${esc(clinic.color)}"><i data-lucide="brain" class="h-5 w-5"></i></div>`}
          <div class="leading-tight"><p class="text-sm font-semibold">${esc(clinic.name)}</p><p class="text-[11px] text-slate-500">${esc([clinic.address, [clinic.city, clinic.uf].filter(Boolean).join(" · ")].filter(Boolean).join(" · "))}</p></div>
        </div>
        <p class="text-right font-mono text-[11px] text-slate-500">${esc(exam.id)}</p>
      </header>
      <h2 class="mt-5 text-center text-base font-semibold tracking-tight">${t("report_title")}</h2>
      <dl class="mt-4 grid grid-cols-3 gap-x-4 gap-y-3 rounded-md bg-slate-50 p-3 text-[12px]">
        ${field(t("r_patient"), esc(exam.patient))}
        ${field(t("r_age"), `${exam.age} ${t("years")}`)}
        ${field(t("r_sex"), t("sex_" + exam.sex))}
        ${field(t("r_exam"), t("type_" + exam.type))}
        ${field(t("r_date"), fmtDateTime(examDate))}
        ${field(t("r_mrn"), esc(exam.mrn))}
      </dl>
      <dl class="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 rounded-md border border-slate-200 p-3 text-[12px]">
        ${field(t("h_requester"), esc(ANAMNESIS.requester))}
        ${field(t("h_cid"), esc(ANAMNESIS.cid))}
      </dl>
      <div class="rb mt-5">${report.html}</div>
      <footer class="mt-10 flex items-end justify-between gap-4">
        <p class="text-[10px] text-slate-400">${t("generated_by")}</p>
        <div class="w-52 border-t border-dashed border-slate-300 pt-1.5 text-center text-[11px] leading-snug text-slate-400">
          <p class="font-medium text-slate-500">${esc(signer().name)}</p>
          <p>${esc(NeuroData.credentialsOf(signer()))}</p>
          <p class="mt-0.5 italic">${t("sig_pending")}</p>
        </div>
      </footer>
    </article>`;
}
function renderPreview() { $("#preview-paper").innerHTML = paperHtml(); lucide.createIcons(); }

function renderHistory() {
  const item = (label, value) => `<div><dt class="text-xs font-medium uppercase tracking-wide text-muted-foreground">${label}</dt><dd class="mt-1">${esc(value)}</dd></div>`;
  if (exam.edf) {
    const ni = t("h_not_informed"), a = exam.anamnesis || {};
    $("#history-list").innerHTML =
      item(t("h_indication"), a.indication || exam.indication || order.indication || ni) + item(t("h_history"), a.history || ni) +
      item(t("h_meds"), a.meds || ni) + item(t("h_sleep"), a.sleep || ni) + item(t("h_sedation"), a.sedation || ni) +
      item(t("h_activations"), a.activations || t("h_act_edf")) +
      item(t("h_notes"), a.notes || t("h_notes_edf", { file: fileName(exam.edf) })) + item(t("h_requester"), ANAMNESIS.requester || ni) +
      item(t("h_cid"), ANAMNESIS.cid || ni) + item(t("h_insurance"), ANAMNESIS.insurance || ni);
    return;
  }
  $("#history-list").innerHTML =
    item(t("h_indication"), ANAMNESIS.indication) + item(t("h_history"), ANAMNESIS.history) +
    item(t("h_meds"), ANAMNESIS.meds) + item(t("h_sleep"), ANAMNESIS.sleep) + item(t("h_sedation"), ANAMNESIS.sedation) +
    item(t("h_activations"), ANAMNESIS.activations) + item(t("h_notes"), ANAMNESIS.notes) + item(t("h_requester"), ANAMNESIS.requester) +
    item(t("h_cid"), ANAMNESIS.cid) + item(t("h_insurance"), ANAMNESIS.insurance);
}

/* ========================= Assinatura ========================= */
function validateReport() {
  errors = {};
  if (writtenLen() < 20) errors.body = "err_body";
  renderErrors();
  return !Object.keys(errors).length;
}
function openSign() {
  if (isResident()) { openCollab("send"); return; }
  if (!validateReport()) { openModal("write"); toast(t("err_fix"), "circle-alert", true); return; }
  const note = approving && reviewRec() ? t("rv_sign_note", { name: reviewRec().author }) : "";
  $("#s-review").innerHTML = note ? `<i data-lucide="user-round-check" class="mt-0.5 h-3.5 w-3.5 shrink-0"></i><span>${esc(note)}</span>` : "";
  $("#s-review").classList.toggle("hidden", !note); $("#s-review").classList.toggle("flex", !!note);
  $("#s-confirm").checked = false; delete errors.confirm; delete errors.profile; renderErrors();
  const d = signer();
  $("#s-doctor").innerHTML = `
    <div class="flex h-14 w-28 shrink-0 items-center justify-center rounded-md bg-white ring-1 ring-slate-200">
      ${d.signature ? `<img src="${esc(d.signature)}" alt="" class="max-h-12 max-w-[104px] object-contain" />` : `<span class="font-serif text-sm italic text-slate-500">${esc(d.name)}</span>`}
    </div>
    <div class="min-w-0 flex-1 text-sm leading-snug">
      <p class="font-semibold">${esc(d.name)}</p>
      <p class="text-xs text-muted-foreground">${esc(NeuroData.credentialsOf(d) || t("s_no_crm"))}</p>
      <a href="/settings#perfil" class="mt-1 inline-flex text-xs font-medium text-primary hover:underline">${t("s_edit_profile")}</a>
    </div>`;
  $("#sign-modal").classList.replace("hidden", "flex");
}
const closeSign = () => { approving = false; $("#sign-modal").classList.replace("flex", "hidden"); };

async function sha256(text) {
  try {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  } catch {
    let h = 2166136261, out = "";
    for (let r = 0; r < 8; r++) { for (const c of text + r) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } out += (h >>> 0).toString(16).padStart(8, "0"); }
    return out;
  }
}

async function sign() {
  const doctor = signer();
  errors = {};
  if (!doctor.crmNumber) errors.profile = "s_no_crm";
  if (!$("#s-confirm").checked) errors.confirm = "err_confirm";
  renderErrors();
  if (Object.keys(errors).length) return;
  const signedAt = Date.now();
  // o perfil do médico fica gravado no laudo: mudanças futuras no perfil não alteram laudos já assinados
  const record = {
    exam: { ...exam, order, examDate: examDate.getTime() },
    report: { html: report.html },
    signedBy: doctor.name, crm: NeuroData.crmOf(doctor), doctor, signedAt,
  };
  // laudo do residente: guarda quem elaborou (aparece no rodapé do laudo final)
  const rvDone = approving ? reviewRec() : null;
  if (rvDone) record.author = rvDone.author;
  record.hash = await sha256(JSON.stringify(record));
  record.events = [{ type: "received", at: examDate.getTime() }, { type: "signed", at: signedAt }];
  const all = JSON.parse(NeuroStore.getItem("neuroopen-reports") || "{}");
  all[exam.id] = record;
  NeuroStore.setItem("neuroopen-reports", JSON.stringify(all));
  NeuroStore.removeItem(REPORT_KEY);
  sessionStorage.setItem("neuroopen-current-exam", JSON.stringify({ ...exam, status: "reported" }));
  if (rvDone) {
    NeuroData.logAction(exam.id, "review_approved", t("rv_author") + " " + rvDone.author);
    delete reviews[exam.id]; NeuroData.saveReviews(reviews);
  }
  NeuroData.logAction(exam.id, "signed", `${NeuroData.credentialsOf(doctor)} · ${NeuroData.codeOf(record.hash)}`);
  location.href = `/report?id=${encodeURIComponent(exam.id)}`;
}

/* ========================= Revisão do residente e segunda opinião ========================= */
const sessionUser = () => NeuroSession.user() || { name: "Dra. Helena Prado", profile: "doctor" };
const isResident = () => !!(sessionUser().resident || NeuroData.residentInfo(sessionUser().name));
let reviews = NeuroData.loadReviews();
let opinionsAll = NeuroData.loadOpinions();
const reviewRec = () => reviews[exam.id] || null;
const opinionList = () => opinionsAll[exam.id] || [];
const amReviewer = () => reviewRec()?.status === "pending" && reviewRec().reviewer === sessionUser().name;
let approving = false, collab = null;

// estado da revisão/opinião resumido em linhas compactas; os detalhes e as ações ficam no modal "collab-view"
let collabView = null; // "review" | "opinion"
const hasReport = () => writtenLen() >= 20;
const rvTone = (pending) => pending
  ? "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300"
  : "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300";

function renderCollab() {
  const me = sessionUser().name, rv = reviewRec(), ops = opinionList();
  const row = (kind, icon, iconCls, title, badge, sub, hot) => `
    <button class="flex w-full items-center gap-3 rounded-lg border ${hot ? "border-violet-300 bg-violet-50/60 dark:border-violet-500/40 dark:bg-violet-500/10" : "border-border bg-card"} px-3 py-2.5 text-left shadow-xs transition-colors hover:bg-accent" data-action="collab-view" data-kind="${kind}">
      <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${iconCls}"><i data-lucide="${icon}" class="h-4 w-4"></i></span>
      <span class="min-w-0 flex-1">
        <span class="flex items-center gap-2"><span class="text-sm font-semibold">${title}</span>${badge}</span>
        <span class="mt-0.5 block truncate text-xs text-muted-foreground">${sub}</span>
      </span>
      <i data-lucide="chevron-right" class="h-4 w-4 shrink-0 text-muted-foreground"></i>
    </button>`;
  let html = "";
  if (rv) {
    const pending = rv.status === "pending";
    const sub = amReviewer() ? t("rv_asks_you", { name: rv.author })
      : rv.status === "returned" ? t("rv_returned_by", { name: rv.reviewer }) : t("rv_with", { name: rv.reviewer });
    html += row("review", pending ? "user-round-check" : "undo-2",
      pending ? "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300" : "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
      t("rv_title"), `<span class="badge ${rvTone(pending)} !px-1.5 !py-0 text-[11px]">${t(pending ? "rv_pending_s" : "rv_returned_s")}</span>`,
      esc(sub), amReviewer());
  }
  if (ops.length) {
    const toMe = ops.filter((o) => !o.answeredAt && o.to === me).length;
    const open = ops.filter((o) => !o.answeredAt).length;
    const badge = toMe ? `<span class="badge border-violet-200 bg-violet-600 text-white !px-1.5 !py-0 text-[11px]">${t("op_need")}</span>`
      : open ? `<span class="badge border-border bg-muted text-muted-foreground !px-1.5 !py-0 text-[11px]">${t("op_wait")}</span>`
      : `<span class="badge border-emerald-200 bg-emerald-50 text-emerald-700 !px-1.5 !py-0 text-[11px] dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">${t("op_done_s")}</span>`;
    const last = ops[ops.length - 1];
    html += row("opinion", "message-circle-question", "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300",
      t("op_short") + (ops.length > 1 ? ` <span class="font-normal text-muted-foreground">· ${ops.length}</span>` : ""), badge,
      `${esc(last.from)} → ${esc(last.to)}`, !!toMe);
  }
  $("#collab").innerHTML = html;
  $("#collab").classList.toggle("hidden", !html);
  $("#collab").classList.replace("space-y-3", "space-y-2");
  if (collabView && document.querySelector('[data-modal="collab-view"]').classList.contains("flex")) renderCollabView();

  // ações da prévia conforme o papel
  const waiting = isResident() && rv?.status === "pending" && rv.author === sessionUser().name;
  if (isResident()) {
    $("#preview-sign").innerHTML = `<i data-lucide="send" class="h-4 w-4"></i>${t(rv?.status === "returned" ? "rv_resend" : "rv_send")}`;
    $("#preview-sign").disabled = waiting;
  } else if (amReviewer()) {
    $("#preview-sign").innerHTML = `<i data-lucide="user-round-check" class="h-4 w-4"></i>${t("rv_approve")}`;
  } else {
    $("#preview-sign").innerHTML = `<i data-lucide="signature" class="h-4 w-4"></i>${t("sign_release")}`;
  }
  $("#preview-return").classList.toggle("hidden", !amReviewer());
  $("#preview-sign").dataset.action = amReviewer() ? "rv-approve" : "open-sign";
  renderSignArea(true);
}

// rodapé do painel: só oferece liberar quando há laudo escrito
let signAreaKey = "";
function renderSignArea(force = false) {
  const rv = reviewRec(), written = hasReport();
  const waiting = isResident() && rv?.status === "pending" && rv.author === sessionUser().name;
  const role = isResident() ? (waiting ? "wait" : "res") : amReviewer() ? "rev" : "doc";
  const key = role + written + lang;
  if (!force && key === signAreaKey) return;
  signAreaKey = key;
  const hint = (txt) => `<button class="flex w-full items-center gap-2 rounded-md border border-dashed border-border px-3 py-2.5 text-left text-[13px] text-muted-foreground hover:bg-accent hover:text-foreground" data-modal-open="write"><i data-lucide="pen-line" class="h-4 w-4 shrink-0"></i>${txt}</button>`;
  let area;
  if (role === "wait") area = `<p class="flex items-start gap-1.5 rounded-md bg-violet-50 px-2.5 py-2 text-xs leading-snug text-violet-800 dark:bg-violet-500/10 dark:text-violet-200"><i data-lucide="clock" class="mt-0.5 h-3.5 w-3.5 shrink-0"></i>${esc(t("rv_waiting", { name: rv.reviewer }))}</p>`;
  else if (role === "rev") area = `<button class="btn btn-primary w-full" data-action="collab-view" data-kind="review"><i data-lucide="user-round-check" class="h-4 w-4"></i>${t("rv_do")}</button>`;
  else if (!written) area = hint(t(role === "res" ? "rv_send_need" : "sign_need"));
  else if (role === "res") area = `<button class="btn btn-primary w-full" data-action="rv-send"><i data-lucide="send" class="h-4 w-4"></i>${t(rv?.status === "returned" ? "rv_resend" : "rv_send")}</button>`;
  else area = `<button class="btn btn-primary w-full" data-action="open-sign"><i data-lucide="signature" class="h-4 w-4"></i>${t("sign_release")}</button>`;
  $("#sign-area").innerHTML = area;
  lucide.createIcons();
}

function renderCollabView() {
  const me = sessionUser().name, rv = reviewRec(), ops = opinionList();
  const when = (ms) => fmtDateTime(new Date(ms));
  let icon, iconCls, title, badge = "", body = "", foot = "";
  const close = `<button class="btn btn-outline" data-modal-close>${t("close")}</button>`;
  if (collabView === "review" && rv) {
    const pending = rv.status === "pending";
    const banner = amReviewer() ? t("rv_banner_reviewer", { name: rv.author })
      : rv.status === "returned" && rv.author === me ? t("rv_banner_returned", { name: rv.reviewer }) : "";
    icon = pending ? "user-round-check" : "undo-2";
    iconCls = pending ? "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300" : "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300";
    title = t("rv_title");
    badge = `<span class="badge ${rvTone(pending)}">${t(pending ? "rv_pending" : "rv_returned")}</span>`;
    body = `
      <dl class="grid grid-cols-2 gap-3 text-sm">
        <div><dt class="text-xs text-muted-foreground">${t("rv_author")}</dt><dd class="font-medium">${esc(rv.author)}</dd></div>
        <div><dt class="text-xs text-muted-foreground">${t("rv_reviewer")}</dt><dd class="font-medium">${esc(rv.reviewer)}</dd></div>
      </dl>
      ${banner ? `<p class="rounded-lg bg-muted/70 px-3 py-2.5 text-sm leading-snug">${esc(banner)}</p>` : ""}
      <ol class="space-y-3 border-t border-border pt-4">${(rv.thread || []).map((m) => `
        <li class="text-sm leading-snug">
          <p><span class="font-semibold">${esc(m.by)}</span> <span class="text-muted-foreground">${t("rv_k_" + m.kind)} · ${when(m.at)}</span></p>
          ${m.text ? `<p class="mt-1 rounded-lg bg-muted/60 px-3 py-2 italic text-foreground/90">${esc(m.text)}</p>` : ""}
        </li>`).join("")}</ol>`;
    foot = amReviewer()
      ? `<button class="btn btn-ghost mr-auto" data-modal-open="preview"><i data-lucide="file-text" class="h-4 w-4"></i>${t("rv_view_report")}</button>
         <button class="btn btn-outline" data-action="rv-return"><i data-lucide="undo-2" class="h-4 w-4"></i>${t("rv_ret_short")}</button>
         <button class="btn btn-primary" data-action="rv-approve"><i data-lucide="user-round-check" class="h-4 w-4"></i>${t("rv_approve")}</button>`
      : close;
  } else {
    icon = "message-circle-question";
    iconCls = "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300";
    title = t("op_title");
    body = `<ol class="space-y-4">${ops.map((o) => `
      <li class="rounded-lg border border-border p-3.5 text-sm leading-snug">
        <p class="flex flex-wrap items-center gap-1.5"><span class="font-semibold">${esc(o.from)}</span><i data-lucide="arrow-right" class="h-3.5 w-3.5 text-muted-foreground"></i><span class="font-semibold">${esc(o.to)}</span></p>
        <p class="mt-0.5 text-xs text-muted-foreground">${when(o.at)}${o.t != null ? ` · <button class="font-mono text-primary hover:underline" data-goto="${o.t}" data-dur="0">${t("op_at", { t: fmtT(o.t) })}</button>` : ""}</p>
        <p class="mt-2 rounded-lg bg-muted/60 px-3 py-2">${esc(o.question)}</p>
        ${o.answeredAt
          ? `<p class="mt-2 rounded-lg bg-violet-50 px-3 py-2 text-violet-900 dark:bg-violet-500/10 dark:text-violet-100"><i data-lucide="message-circle-reply" class="mr-1 inline h-3.5 w-3.5"></i>${esc(o.answer)}</p>
             <p class="mt-1 text-xs text-muted-foreground">${esc(o.to)} · ${when(o.answeredAt)}</p>`
          : o.to === me
          ? `<button class="btn btn-primary btn-sm mt-2.5" data-op-answer="${esc(o.id)}"><i data-lucide="message-circle-reply" class="h-4 w-4"></i>${t("op_answer")}</button>`
          : `<p class="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground"><i data-lucide="clock" class="h-3.5 w-3.5"></i>${t("op_waiting")}</p>`}
      </li>`).join("")}</ol>`;
    foot = `<button class="btn btn-ghost mr-auto" data-action="op-ask" data-role="doctor"><i data-lucide="plus" class="h-4 w-4"></i>${t("op_ask")}</button>${close}`;
  }
  $("#cv-icon").className = `flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${iconCls}`;
  $("#cv-icon").innerHTML = `<i data-lucide="${icon}" class="h-[18px] w-[18px]"></i>`;
  $("#cv-title").textContent = title; $("#cv-badge").innerHTML = badge;
  $("#cv-body").innerHTML = body; $("#cv-foot").innerHTML = foot;
  lucide.createIcons();
}
function openCollabView(kind) { collabView = kind; openModal("collab-view"); renderCollabView(); }
const closeCollabView = () => document.querySelector('[data-modal="collab-view"]').classList.replace("flex", "hidden");

// modal único para enviar/devolver revisão e pedir/responder opinião
function openCollab(mode, opId) {
  const me = sessionUser().name, rv = reviewRec();
  collab = { mode, opId };
  const field = (label, inner) => `<div><label class="label">${label}</label>${inner}</div>`;
  const select = (id, names, sel) => `<span class="relative block"><select id="${id}" class="select w-full">${names.map((n) => `<option ${n === sel ? "selected" : ""}>${esc(n)}</option>`).join("")}</select><i data-lucide="chevron-down" class="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"></i></span>`;
  const area = (ph, required) => `<textarea id="cm-text" rows="4" class="textarea" placeholder="${esc(ph)}"></textarea><p id="cm-err" class="field-error"></p>`;
  let icon, title, desc, body, ok;
  if (mode === "send") {
    if (!validateReport()) { openModal("write"); toast(t("err_fix"), "circle-alert", true); return; }
    const sup = NeuroData.residentInfo(me)?.supervisor;
    const names = NeuroData.seniorDoctors().filter((n) => n !== me);
    icon = "send"; title = t("rv_send_title"); desc = t("rv_send_desc"); ok = t(rv?.status === "returned" ? "rv_resend" : "rv_send");
    body = field(t("rv_supervisor"), select("cm-to", names, rv?.reviewer || sup)) +
           (sup ? `<p class="-mt-2 text-xs text-muted-foreground">${esc(sup)} · ${t("rv_mine")}</p>` : "") +
           field(t("rv_comment") + ` <span class="font-normal text-muted-foreground">(${t("optional")})</span>`, area(t("rv_comment_ph")));
  } else if (mode === "return") {
    icon = "undo-2"; title = t("rv_ret_title"); desc = t("rv_ret_desc", { name: rv.author }); ok = t("rv_ret_ok");
    body = field(t("rv_ret_label") + ' <span class="text-destructive">*</span>', area(t("rv_ret_ph")));
  } else if (mode === "ask") {
    const names = NeuroData.seniorDoctors().filter((n) => n !== me);
    if (!names.length) { toast(t("op_none_doctors"), "info"); return; }
    icon = "message-circle-question"; title = t("op_ask"); desc = t("op_ask_desc"); ok = t("op_send");
    body = field(t("op_to"), select("cm-to", names)) +
           field(t("op_question") + ' <span class="text-destructive">*</span>', area(t("op_question_ph"))) +
           `<label class="flex cursor-pointer items-center gap-2 text-sm"><input id="cm-attach" type="checkbox" checked class="h-4 w-4 accent-[var(--primary)]" />${t("op_attach", { t: fmtT(view.t0) })}</label>`;
  } else {
    const o = opinionList().find((x) => x.id === opId);
    icon = "message-circle-reply"; title = t("op_answer_title"); desc = t("op_answer_desc", { name: o.from }); ok = t("op_answer_ok");
    body = `<div class="rounded-lg bg-muted/60 p-3 text-sm">${esc(o.question)}${o.t != null ? `<p class="mt-1 font-mono text-xs text-muted-foreground">${t("op_at", { t: fmtT(o.t) })}</p>` : ""}</div>` +
           field(t("op_answer_label") + ' <span class="text-destructive">*</span>', area(t("op_answer_ph")));
  }
  $("#cm-icon").innerHTML = `<i data-lucide="${icon}" class="h-5 w-5"></i>`;
  $("#cm-title").textContent = title; $("#cm-desc").textContent = desc;
  $("#cm-body").innerHTML = body;
  $("#cm-ok").innerHTML = `<i data-lucide="${icon}" class="h-4 w-4"></i>${esc(ok)}`;
  $("#collab-modal").classList.replace("hidden", "flex");
  lucide.createIcons();
  setTimeout(() => $("#cm-text")?.focus(), 0);
}
const closeCollab = () => { collab = null; $("#collab-modal").classList.replace("flex", "hidden"); };

function confirmCollab() {
  const me = sessionUser().name, now = Date.now(), text = $("#cm-text").value.trim();
  const required = collab.mode !== "send";
  if (required && text.length < 10) { $("#cm-err").textContent = t("cm_err_short"); $("#cm-text").focus(); return; }
  if (collab.mode === "send") {
    const prev = reviewRec(), to = $("#cm-to").value;
    reviews[exam.id] = { author: me, reviewer: to, status: "pending", sentAt: now, html: report.html,
      thread: [...(prev?.thread || []), { by: me, at: now, kind: prev ? "resent" : "sent", text }] };
    NeuroData.saveReviews(reviews);
    NeuroData.logAction(exam.id, "review_sent", `${t("rv_reviewer")}: ${to}${text ? " · " + text : ""}`);
    toast(t("rv_toast_sent", { name: to }), "send");
  } else if (collab.mode === "return") {
    const rv = reviewRec();
    Object.assign(rv, { status: "returned", html: report.html });
    rv.thread = [...(rv.thread || []), { by: me, at: now, kind: "returned", text }];
    NeuroData.saveReviews(reviews);
    NeuroData.logAction(exam.id, "review_returned", text);
    toast(t("rv_toast_returned", { name: rv.author }), "undo-2");
  } else if (collab.mode === "ask") {
    const to = $("#cm-to").value;
    (opinionsAll[exam.id] ||= []).push({ id: "op" + now, from: me, to, question: text, at: now,
      t: $("#cm-attach").checked ? Math.round(view.t0) : null, answer: "", answeredAt: null });
    NeuroData.saveOpinions(opinionsAll);
    NeuroData.logAction(exam.id, "opinion_asked", `${to} · ${text}`);
    toast(t("op_toast_sent", { name: to }), "message-circle-question");
  } else {
    const o = opinionList().find((x) => x.id === collab.opId);
    Object.assign(o, { answer: text, answeredAt: now });
    NeuroData.saveOpinions(opinionsAll);
    NeuroData.logAction(exam.id, "opinion_given", `${o.from} · ${text}`);
    toast(t("op_toast_answered", { name: o.from }), "message-circle-reply");
  }
  closeCollab(); renderCollab(); renderHead();
}

/* ========================= Render geral ========================= */
function renderHead() {
  const pr = exam.priority === "urgent"
    ? `<span class="badge border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"><i data-lucide="triangle-alert" class="h-3 w-3"></i>${t("prio_urgent")}</span>`
    : ""; // rotina é o normal: sem selo
  $("#patient-head").innerHTML = `
    <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-sm font-semibold text-primary">${initials(exam.patient)}</div>
    <div class="min-w-0 leading-tight">
      <p class="truncate text-base font-semibold">${esc(exam.patient)}</p>
      <p class="truncate text-[13px] text-muted-foreground">${exam.age} ${t("years")} · ${t("sex_" + exam.sex)} · ${esc(exam.mrn)} · ${t("type_" + exam.type)}</p>
    </div>
    <div class="hidden items-center gap-2 md:flex">${pr}
      ${reviewRec()?.status === "pending"
        ? `<span class="badge border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300"><span class="h-1.5 w-1.5 rounded-full bg-violet-500"></span>${t("rv_pending")}</span>`
        : `<span class="badge border-blue-200 bg-primary-soft text-primary dark:border-blue-500/30 dark:text-blue-300"><span class="h-1.5 w-1.5 rounded-full bg-primary"></span>${t("status_in_progress")}</span>`}
    </div>`;
}

// montagens: as que o registro não permite (ex.: arquivo já bipolar) aparecem desabilitadas
function montageOptions(cur) {
  const keys = MODEL?.kind === "edf" ? MONTAGE_KEYS : MONTAGE_KEYS.slice(0, 4);
  const custom = Object.keys(MONTAGES).filter((k) => k.startsWith("c:"));
  return keys.map((m) => {
    const ok = !!MONTAGES[m];
    return `<option value="${m}" ${m === cur ? "selected" : ""} ${ok ? "" : "disabled"}>${t("m_" + m)}${ok ? "" : ` (${t("m_unavail")})`}</option>`;
  }).join("") + (custom.length ? `<optgroup label="${esc(t("me_mine"))}">${custom.map((k) =>
    `<option value="${esc(k)}" ${k === cur ? "selected" : ""}>${esc(MONTAGES[k].name || k)}</option>`).join("")}</optgroup>` : "");
}
function renderToolbar() {
  const opt = (v, label, cur) => `<option value="${v}" ${String(v) === String(cur) ? "selected" : ""}>${label}</option>`;
  $("#t-montage").innerHTML = montageOptions(view.montage);
  $("#t-sens").innerHTML = [3, 5, 7, 10, 15, 20, 30, 50, 70, 100].map((v) => opt(v, `${v} µV/mm`, view.sens)).join("");
  $("#t-page").innerHTML = [5, 10, 15, 20, 30].map((v) => opt(v, `${v} s`, view.page)).join("");
  $("#t-hp").innerHTML = [0, 0.3, 0.5, 1, 1.6, 5].map((v) => opt(v, v ? `${fmtNum(v, v % 1 ? 1 : 0)} Hz` : t("off"), view.hp)).join("");
  $("#t-lp").innerHTML = lpOptions().map((v) => opt(v, v ? `${v} Hz` : t("off"), view.lp)).join("");
  $("#t-notch").dataset.on = view.notch;
  $("#t-notch").querySelector("svg, i")?.classList.toggle("hidden", !view.notch);
  // notch de 60 Hz só faz sentido se a amostragem passa de 120 Hz (Nyquist)
  $("#t-notch").disabled = !notchOk();
  $("#t-notch").classList.toggle("opacity-50", !notchOk());
  $("#t-notch").title = notchOk() ? "" : t("notch_off", { fs: fmtNum(FS, 0) });
  // modelos e frases cadastrados na tela "Modelos" (ou os padrões)
  const tpls = NeuroData.loadTemplates(lang).filter((x) => !x.type || x.type === exam.type);
  $("#tpl").innerHTML = `<option value="">${t("tpl_none")}</option>` + tpls.map((x) => `<option value="${esc(x.id)}">${esc(x.name)}</option>`).join("");
  const groups = {};
  NeuroData.loadPhrases(lang).forEach((p) => (groups[p.group] ||= []).push(p));
  $("#phrase").innerHTML = `<option value="">${t("phrase_none")}</option>` + Object.entries(groups).map(([g, items]) =>
    `<optgroup label="${esc(g)}">${items.map((p) => `<option value="${esc(p.id)}">${esc(p.text)}</option>`).join("")}</optgroup>`).join("");
}

function renderStatic() {
  document.documentElement.lang = locale();
  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $$("[data-i18n-placeholder]").forEach((el) => (el.placeholder = t(el.dataset.i18nPlaceholder)));
  $$("[data-i18n-title]").forEach((el) => { el.title = t(el.dataset.i18nTitle); el.setAttribute("aria-label", el.title); });
  $$(".lang-btn").forEach((b) => {
    const on = b.dataset.lang === lang;
    b.className = "lang-btn rounded px-2.5 py-1 transition-colors " + (on ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground");
  });
}

/* Modais */
function openModal(name) {
  if (!MODEL?.ready && ["spectrum", "compare", "impedance"].includes(name)) { toast(t("edf_wait"), "loader-circle"); return; }
  closeModals();
  $("#write-mini").classList.replace("flex", "hidden");
  const m = document.querySelector(`[data-modal="${name}"]`);
  m.classList.replace("hidden", "flex");
  if (name === "preview") renderPreview();
  if (name === "marks") renderMarks();
  if (name === "impedance") renderImpedance();
  HOOKS.modal[name]?.();
  // canvases precisam do layout do modal já visível
  if (name === "spectrum" || name === "compare") requestAnimationFrame(() => name === "spectrum" ? renderSpectrum() : renderCompare());
  if (name === "write") setTimeout(() => {
    const txt = quill.getText(), h = t("sec_description"), i = txt.indexOf(h);
    if (writtenLen() <= 0 && i >= 0) quill.setSelection(i + h.length + 1, 0, "user"); else quill.focus();
  }, 0);
  lucide.createIcons();
}
function closeModals() { dictation.stop(); $$(".modal").forEach((m) => m.classList.replace("flex", "hidden")); }
function minimizeWrite() { closeModals(); $("#write-mini").classList.replace("hidden", "flex"); lucide.createIcons(); }
const writeOpen = () => document.querySelector('[data-modal="write"]').classList.contains("flex");
const anyModalOpen = () => $$(".modal").some((m) => m.classList.contains("flex"));

/* Painel lateral */
function renderSideStatus() {
  const started = writtenLen() > 0, n = doctorAnn.length;
  $("#report-status").innerHTML =
    `<span class="h-4 w-px bg-border"></span><i data-lucide="${started ? "file-pen-line" : "file"}" class="ml-1.5 h-3.5 w-3.5"></i>` +
    `${t(started ? "hd_draft" : "hd_empty")}` + (n ? ` · ${t(n === 1 ? "hd_mark1" : "hd_marks", { n })}` : "");
  lucide.createIcons();
}
// datas do painel no formato curto do sistema ("4 dez, 15:06"); completa ao passar o mouse
const shortDate = (d) => NeuroData.whenHtml(+d, lang, NeuroData.fmtShort(+d, lang));
function renderExamInfo() {
  const row = (label, value) => `<div><dt class="text-xs text-muted-foreground">${label}</dt><dd class="font-medium">${value}</dd></div>`;
  if (MODEL?.kind === "edf") {
    // dados reais do arquivo (o campo "paciente" do cabeçalho EDF nunca é exibido: o cadastro do exame é a fonte)
    const R = MODEL.rec, hz = (v) => fmtNum(v, v % 1 ? 1 : 0);
    const hiddenByFs = {};
    MODEL.hidden.forEach((h) => (hiddenByFs[h.fs] ||= []).push(h.name));
    const hidden = Object.entries(hiddenByFs).map(([fs, l]) => t("i_hidden_rate", { list: l.join(", "), fs: hz(+fs) })).join("; ");
    const adhoc = MODEL.adhoc ? `
      <div class="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-2 text-xs leading-snug text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
        <p class="font-semibold">${t("edf_adhoc")}</p><p class="mt-0.5">${t("edf_adhoc_note")}</p>
        <button class="mt-1.5 font-medium text-primary hover:underline" data-action="edf-back">${t("edf_back")}</button>
      </div>` : "";
    $("#exam-info").innerHTML = adhoc +
      (MODEL.adhoc ? "" : row(t("i_type"), t("type_" + exam.type)) + row(t("i_date"), shortDate(examDate))) +
      row(t("i_duration"), fmtDur(DUR)) +
      row(t("i_channels"), t("i_ch_edf", { n: MODEL.shownNames.length, fs: hz(FS) })) +
      (hidden ? row(t("i_hidden"), `<span class="text-xs font-normal">${esc(hidden)}</span>`) : "") +
      (R.start ? row(t("i_start"), shortDate(R.start)) : "") +
      row(t("i_format"), esc(R.format) + (R.gapsFilled ? `<span class="block text-xs font-normal text-muted-foreground">${t("i_gaps")}</span>` : "")) +
      row(t("i_file"), `<span class="break-all text-xs">${esc(MODEL.file)}${MODEL.hypFile ? `<br>${esc(MODEL.hypFile)}` : ""}</span>`) +
      (MODEL.adhoc ? "" : row(t("i_device"), esc(exam.device || "—")));
    return;
  }
  $("#exam-info").innerHTML =
    row(t("i_type"), t("type_" + exam.type)) +
    row(t("i_date"), shortDate(examDate)) +
    row(t("i_duration"), MODEL?.ready ? "10 min" : "—") +
    row(t("i_channels"), MODEL?.ready ? `${EEG.length} + ECG · ${FS} Hz` : "—") +
    row(t("i_device"), esc(exam.device || "—"));
}

function renderAll() {
  renderStatic(); renderHead(); renderToolbar(); renderReportFields(); renderErrors();
  renderAutosave(); renderMarks(); renderHistory(); renderSideStatus(); renderExamInfo();
  renderAnalysisSide(); renderCollab(); dictation.refresh();
  for (const h of HOOKS.render) h();
  segCache.key = ""; draw();
  refreshAnalysis(true);
  lucide.createIcons();
}

/* ========================= Análise: utilitários ========================= */
const modalOpen = (name) => !!document.querySelector(`[data-modal="${name}"]`)?.classList.contains("flex");
const fmtDate = (d) => new Intl.DateTimeFormat(locale(), { dateStyle: "medium" }).format(d);
const strHash = (s) => [...String(s)].reduce((a, ch) => (Math.imul(a, 31) + ch.charCodeAt(0)) >>> 0, 2166136261);
// ajusta o canvas ao tamanho na tela (com devicePixelRatio) e devolve o contexto
function fitCanvas(cv) {
  const r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
  const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  const c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { c, W: r.width, H: r.height };
}
// posições 2D dos eletrodos 10-20, vista de cima (x para a direita, y para o nariz, raio da cabeça = 1)
const POS = {
  Fp1: [-0.25, 0.8], Fp2: [0.25, 0.8], F7: [-0.66, 0.5], F3: [-0.34, 0.42], Fz: [0, 0.4], F4: [0.34, 0.42], F8: [0.66, 0.5],
  T3: [-0.82, 0], C3: [-0.41, 0], Cz: [0, 0], C4: [0.41, 0], T4: [0.82, 0],
  T5: [-0.66, -0.5], P3: [-0.34, -0.42], Pz: [0, -0.4], P4: [0.34, -0.42], T6: [0.66, -0.5], O1: [-0.25, -0.8], O2: [0.25, -0.8],
};
// contorno da cabeça: círculo, nariz (em cima) e orelhas
function drawHead(c, cx, cy, R, color) {
  c.strokeStyle = color; c.lineWidth = 1.5;
  c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.moveTo(cx - R * 0.12, cy - R * 0.99); c.lineTo(cx, cy - R * 1.13); c.lineTo(cx + R * 0.12, cy - R * 0.99); c.stroke();
  c.beginPath(); c.ellipse(cx - R * 1.02, cy, R * 0.06, R * 0.17, 0, Math.PI / 2, Math.PI * 1.5); c.stroke();
  c.beginPath(); c.ellipse(cx + R * 1.02, cy, R * 0.06, R * 0.17, 0, -Math.PI / 2, Math.PI / 2); c.stroke();
  c.lineWidth = 1;
}
// atualiza os painéis de análise abertos (coalescido num quadro)
let anaRaf = 0, anaFull = false;
function refreshAnalysis(full = false) {
  anaFull ||= full;
  if (anaRaf) return;
  anaRaf = requestAnimationFrame(() => {
    anaRaf = 0;
    if (modalOpen("spectrum")) renderSpectrum();
    if (modalOpen("compare")) anaFull ? renderCompare() : paintCompare();
    if (modalOpen("impedance")) renderImpedance();
    anaFull = false;
  });
}

/* ========================= Ir até um evento (centraliza e destaca) ========================= */
const FLASH_MS = 1800;
let flash = null, flashRaf = 0;
function gotoEvent(sec, dur = 0) {
  setT0(sec + dur / 2 - view.page / 2);
  flash = { t: sec, d: dur, start: performance.now() };
  if (!flashRaf) flashRaf = requestAnimationFrame(flashTick);
  sensHint(sec, dur);
}
const SENS_OPTS = [3, 5, 7, 10, 15, 20, 30, 50, 70, 100];
let sensHintTimer = 0;
function sensHint(sec, dur) {
  $("#sens-hint")?.remove(); clearTimeout(sensHintTimer);
  const rows = (geom?.rows || []).filter((r) => r.kind === "eeg");
  if (!rows.length) return;
  const a = Math.max(0, Math.floor((sec - view.t0) * FS)), b = Math.min(rows[0].x.length, Math.ceil((sec + Math.max(dur, 1) - view.t0) * FS));
  if (b - a < 4) return;
  // amplitude típica do evento: pico a pico em janelas de 1 s (percentil 75 por canal), mediana entre os canais
  const w = Math.max(4, Math.round(FS));
  const pp = rows.map((r) => {
    const v = [];
    for (let s = a; s < b; s += w) { let mn = Infinity, mx = -Infinity; for (let i = s; i < Math.min(b, s + w); i++) { const x = r.x[i]; if (x < mn) mn = x; if (x > mx) mx = x; } v.push(mx - mn); }
    v.sort((x, y) => x - y); return v[Math.floor(v.length * 0.75)] || 0;
  }).sort((x, y) => x - y);
  const uv = pp[pp.length >> 1], need = uv * 3.78 / (geom.rowH * 2.2);   // cabe em ~2 linhas de canal
  if (need <= view.sens * 1.4) return;
  const sug = SENS_OPTS.find((v) => v >= need) || SENS_OPTS[SENS_OPTS.length - 1];
  if (sug <= view.sens) return;
  const el = document.createElement("div");
  el.id = "sens-hint";
  el.className = "absolute left-1/2 top-8 z-20 flex max-w-[560px] -translate-x-1/2 items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900 shadow-lg dark:border-amber-500/30 dark:bg-amber-950 dark:text-amber-100";
  el.innerHTML = `<i data-lucide="maximize-2" class="h-3.5 w-3.5 shrink-0"></i><span>${esc(t("sh_hint", { uv: Math.round(uv), cur: view.sens, sug }))}</span>
    <button class="btn btn-outline btn-sm h-7 shrink-0 px-2 text-xs" data-sens-apply="${sug}">${t("sh_apply", { sug })}</button>
    <button class="btn btn-ghost btn-icon h-7 w-7 shrink-0" data-sens-close title="${esc(t("close"))}"><i data-lucide="x" class="h-3.5 w-3.5"></i></button>`;
  $("#plot").appendChild(el); lucide.createIcons();
  sensHintTimer = setTimeout(() => el.remove(), 12000);
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-sens-apply], [data-sens-close]"); if (!b) return;
  if (b.dataset.sensApply) { view.sens = +b.dataset.sensApply; renderToolbar(); draw(); refreshAnalysis(); }
  $("#sens-hint")?.remove();
});
function flashTick() {
  if (flash && performance.now() - flash.start > FLASH_MS) flash = null;
  draw();
  flashRaf = flash ? requestAnimationFrame(flashTick) : 0;
}

/* ========================= Espectro (Welch / FFT) ========================= */
const BANDS = [
  { k: "delta", lo: 0.5, hi: 4, color: "#6366f1" }, { k: "theta", lo: 4, hi: 8, color: "#14b8a6" },
  { k: "alpha", lo: 8, hi: 13, color: "#f59e0b" }, { k: "beta", lo: 13, hi: 30, color: "#ec4899" },
];
const F_LO = 0.5, F_HI = 30, NFFT = 2048;
let DF = FS / NFFT; // zero-padding: 0,125 Hz por ponto a 256 Hz (recalculado em useModel)
const spec = { ch: "avg", band: "alpha", scale: "log" };
let specCache = { key: "" };

// FFT radix-2 iterativa, in-place
function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { let x = re[i]; re[i] = re[j]; re[j] = x; x = im[i]; im[i] = im[j]; im[j] = x; }
  }
  for (let size = 2; size <= n; size <<= 1) {
    const half = size >> 1, ang = -2 * Math.PI / size, wr = Math.cos(ang), wi = Math.sin(ang);
    for (let st = 0; st < n; st += size) {
      let cr = 1, ci = 0;
      for (let k = 0; k < half; k++) {
        const a = st + k, b = a + half, tr = re[b] * cr - im[b] * ci, ti = re[b] * ci + im[b] * cr;
        re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
        const ncr = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = ncr;
      }
    }
  }
}
// densidade espectral (µV²/Hz, unilateral) por Welch: janelas Hann de 2 s, 50% de sobreposição
function welch(x, s0, len) {
  const seg = Math.min(2 * FS, 2 ** Math.floor(Math.log2(len))), step = seg >> 1;
  const w = new Float64Array(seg); let U = 0;
  for (let k = 0; k < seg; k++) { w[k] = 0.5 - 0.5 * Math.cos(2 * Math.PI * k / (seg - 1)); U += w[k] * w[k]; }
  const re = new Float64Array(NFFT), im = new Float64Array(NFFT), out = new Float64Array(NFFT / 2 + 1);
  let nseg = 0;
  for (let a = s0; a + seg <= s0 + len; a += step, nseg++) {
    let m = 0; for (let k = 0; k < seg; k++) m += x[a + k]; m /= seg;
    re.fill(0); im.fill(0);
    for (let k = 0; k < seg; k++) re[k] = (x[a + k] - m) * w[k];
    fft(re, im);
    for (let k = 0; k <= NFFT / 2; k++) out[k] += re[k] * re[k] + im[k] * im[k];
  }
  const sc = 1 / (FS * U * Math.max(1, nseg));
  for (let k = 0; k <= NFFT / 2; k++) out[k] *= sc * (k && k < NFFT / 2 ? 2 : 1);
  return out;
}
const bandPow = (psd, lo, hi) => { let s = 0; for (let k = Math.ceil(lo / DF); k * DF < hi; k++) s += psd[k]; return s * DF; };
// só a janela visível; resultado em cache até o traçado mudar de posição
function spectra() {
  const s0 = Math.floor(view.t0 * FS), len = Math.min(NS - s0, Math.floor(view.page * FS)), key = `${MODEL.uid}|${s0}|${len}`;
  if (specCache.key === key) return specCache;
  const psd = {};
  ACH.forEach((ch) => (psd[ch] = welch(SIG.data[IDX[ch]], s0, len)));
  psd.avg = new Float64Array(NFFT / 2 + 1);
  for (const ch of ACH) for (let k = 0; k < psd.avg.length; k++) psd.avg[k] += psd[ch][k] / ACH.length;
  const bands = {};
  for (const ch of [...ACH, "avg"]) {
    const total = bandPow(psd[ch], F_LO, F_HI);
    bands[ch] = BANDS.map((b) => { const abs = bandPow(psd[ch], b.lo, b.hi); return { ...b, abs, rel: abs / total }; });
  }
  return (specCache = { key, psd, bands });
}
// pico dominante entre 1 e 30 Hz, refinado por interpolação parabólica
function peakOf(psd) {
  let kb = -1;
  for (let k = Math.ceil(1 / DF); k * DF <= F_HI; k++) if (psd[k] > psd[k - 1] && psd[k] >= psd[k + 1] && (kb < 0 || psd[k] > psd[kb])) kb = k;
  if (kb < 0) return null;
  const a = Math.log(psd[kb - 1]), b = Math.log(psd[kb]), c = Math.log(psd[kb + 1]), den = a - 2 * b + c;
  const f = (kb + (den ? 0.5 * (a - c) / den : 0)) * DF;
  return { f, k: kb, band: BANDS.find((x) => f >= x.lo && f < x.hi) || BANDS[3] };
}
const bandName = (k) => lang === "pt" ? t("b_" + k).toLowerCase() : t("b_" + k);
const fmtPow = (v) => fmtNum(v, v < 10 ? 1 : 0);

function renderSpectrum() {
  if (!modalOpen("spectrum")) return;
  const S = spectra(), a = view.t0, b = Math.min(DUR, view.t0 + view.page);
  $("#sp-sub").textContent = t("sp_window", { a: fmtT(a), b: fmtT(b), d: Math.round(b - a), sig: t(MODEL.referential ? "sp_sig_ref" : "sp_sig_rec") });
  $("#sp-time").textContent = `${fmtT(a)} / ${fmtT(DUR)}`;
  if (spec.ch !== "avg" && !ACH.includes(spec.ch)) spec.ch = "avg";
  $("#sp-ch").innerHTML = [`<option value="avg">${t("sp_avg")}</option>`, ...ACH.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`)].join("");
  $("#sp-ch").value = spec.ch;
  $("#sp-scale").innerHTML = ["log", "lin"].map((k) =>
    `<button class="seg-btn px-2.5 py-1 text-xs" data-sp-scale="${k}" data-on="${spec.scale === k}">${t("sp_" + k)}</button>`).join("");
  $("#sp-band-seg").innerHTML = BANDS.map((x) =>
    `<button class="seg-btn px-2 py-1 text-xs" data-sp-band="${x.k}" data-on="${spec.band === x.k}">${t("b_" + x.k)}</button>`).join("");
  const pk = peakOf(S.psd[spec.ch]);
  $("#sp-peak").innerHTML = pk ? `<span class="badge border-border bg-muted py-1 text-[13px] text-foreground"><span class="h-2 w-2 rounded-full" style="background:${pk.band.color}"></span>${esc(t("sp_peak", { band: bandName(pk.band.k), f: fmtNum(pk.f, 1) }))}</span>` : "";
  $("#sp-bands").innerHTML = S.bands[spec.ch].map((x) => `
    <div class="rounded-lg border border-border p-2.5">
      <div class="flex items-center justify-between gap-2">
        <p class="flex items-center gap-1.5 text-xs font-medium"><span class="h-2.5 w-2.5 rounded-sm" style="background:${x.color}"></span>${t("b_" + x.k)}</p>
        <p class="text-[10px] tabular-nums text-muted-foreground">${fmtNum(x.lo, x.lo % 1 ? 1 : 0)}–${x.hi} Hz</p>
      </div>
      <p class="mt-1 text-xl font-semibold tabular-nums">${fmtNum(x.rel * 100, 1)}%</p>
      <div class="mt-1 h-1.5 overflow-hidden rounded-full bg-muted"><div class="h-full rounded-full" style="width:${Math.min(100, x.rel * 100).toFixed(1)}%;background:${x.color}"></div></div>
      <p class="mt-1 text-[11px] tabular-nums text-muted-foreground">${fmtPow(x.abs)} µV²</p>
    </div>`).join("");
  drawSpectrum(S.psd[spec.ch], pk);
  drawTopo(S);
}

function niceStep(max) {
  const raw = max / 5, p = 10 ** Math.floor(Math.log10(raw || 1));
  return [1, 2, 5, 10].map((m) => m * p).find((s) => s >= raw);
}
function drawSpectrum(psd, pk) {
  const { c, W, H } = fitCanvas($("#sp-canvas")); if (!W || !H) return;
  const L = 54, R = 10, T = 22, B = 24, pw = W - L - R, ph = H - T - B;
  const fx = (f) => L + (f / F_HI) * pw;
  const k0 = Math.ceil(F_LO / DF), k1 = Math.floor(F_HI / DF);
  let mx = 0, mn = Infinity;
  for (let k = k0; k <= k1; k++) { mx = Math.max(mx, psd[k]); mn = Math.min(mn, psd[k]); }
  const log = spec.scale === "log";
  const lo = log ? Math.floor(Math.log10(Math.max(mn, 1e-3))) : 0, hi = log ? Math.ceil(Math.log10(mx || 1)) : mx * 1.12 || 1;
  const fy = (v) => T + ph - ((log ? Math.log10(Math.max(v, 10 ** lo)) : v) - lo) / ((hi - lo) || 1) * ph;
  c.clearRect(0, 0, W, H);
  // faixas das bandas
  c.font = "600 10px Inter, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
  for (const b of BANDS) {
    c.globalAlpha = 0.1; c.fillStyle = b.color; c.fillRect(fx(b.lo), T, fx(b.hi) - fx(b.lo), ph);
    c.globalAlpha = 1; c.fillText(t("b_" + b.k), (fx(b.lo) + fx(b.hi)) / 2, T - 10);
  }
  // grade e eixos
  c.strokeStyle = css("--grid-strong"); c.fillStyle = css("--muted-foreground"); c.font = "10px Inter, sans-serif";
  for (let f = 0; f <= F_HI; f += 5) {
    const x = Math.round(fx(f)) + 0.5;
    c.beginPath(); c.moveTo(x, T); c.lineTo(x, T + ph); c.stroke(); c.fillText(String(f), x, T + ph + 12);
  }
  c.textAlign = "right";
  const step = log ? 0 : niceStep(hi);
  const ticks = log ? Array.from({ length: hi - lo + 1 }, (_, i) => 10 ** (lo + i)) : Array.from({ length: Math.floor(hi / step) + 1 }, (_, i) => i * step);
  const dec = (v) => Math.max(0, -Math.floor(Math.log10(v || 1)));
  for (const v of ticks) {
    const y = Math.round(fy(v)) + 0.5;
    c.beginPath(); c.moveTo(L, y); c.lineTo(L + pw, y); c.stroke();
    c.fillText(v === 0 ? "0" : fmtNum(v, dec(log ? v : step)), L - 6, y);
  }
  c.fillText("Hz", L - 6, T + ph + 12);
  c.textAlign = "left"; c.fillText("µV²/Hz", 2, 6);
  // curva
  c.save(); c.beginPath(); c.rect(L, T, pw, ph); c.clip();
  c.beginPath();
  for (let k = k0; k <= k1; k++) { const x = fx(k * DF), y = fy(psd[k]); k === k0 ? c.moveTo(x, y) : c.lineTo(x, y); }
  c.strokeStyle = css("--primary"); c.lineWidth = 1.75; c.lineJoin = "round"; c.stroke();
  c.lineTo(fx(k1 * DF), T + ph); c.lineTo(fx(k0 * DF), T + ph); c.closePath();
  c.globalAlpha = 0.12; c.fillStyle = css("--primary"); c.fill(); c.globalAlpha = 1;
  c.restore(); c.lineWidth = 1;
  // pico dominante
  if (pk) {
    const x = fx(pk.f), y = fy(psd[pk.k]), label = `${fmtNum(pk.f, 1)} Hz`;
    c.fillStyle = css("--primary"); c.beginPath(); c.arc(x, y, 4, 0, Math.PI * 2); c.fill();
    c.strokeStyle = css("--card"); c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.font = "600 11px Inter, sans-serif"; c.textAlign = x > L + pw - 70 ? "right" : "left";
    c.fillStyle = css("--foreground"); c.fillText(label, x + (c.textAlign === "left" ? 8 : -8), Math.max(T + 8, y - 10));
  }
}

/* ========================= Mapa topográfico (IDW) ========================= */
const COLORMAP = ["#1e3a8a", "#2563eb", "#22d3ee", "#a3e635", "#facc15", "#f97316", "#dc2626"];
const CMAP_RGB = COLORMAP.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
function cmap(u) {
  u = Math.max(0, Math.min(1, u)) * (CMAP_RGB.length - 1);
  const i = Math.min(CMAP_RGB.length - 2, Math.floor(u)), f = u - i, a = CMAP_RGB[i], b = CMAP_RGB[i + 1];
  return [0, 1, 2].map((j) => Math.round(a[j] + (b[j] - a[j]) * f));
}
const topoOff = document.createElement("canvas");
let topoGeom = null;
function drawTopo(S) {
  // mapa só com 8 ou mais eletrodos 10-20 referenciais; senão, aviso (o espectro por canal continua)
  const noMap = TOPO.length < 8;
  $("#topo").parentElement.classList.toggle("hidden", noMap);
  $("#topo-legend").classList.toggle("hidden", noMap);
  $("#sp-band-seg").classList.toggle("hidden", noMap);
  if (noMap) { topoGeom = null; $("#topo-note").textContent = t("sp_map_none", { n: TOPO.length }); return; }
  const EEG = TOPO;
  const { c, W, H } = fitCanvas($("#topo")); if (!W || !H) return;
  const bi = BANDS.findIndex((b) => b.k === spec.band), band = BANDS[bi];
  const vals = EEG.map((ch) => S.bands[ch][bi].abs);
  const vmin = Math.min(...vals), vmax = Math.max(...vals);
  const R = Math.min(W, H) * 0.41, cx = W / 2, cy = H / 2 + R * 0.05;
  topoGeom = { cx, cy, R };
  // grade de baixa resolução, ampliada com suavização (rápido o bastante para cada página)
  const N = 120; topoOff.width = N; topoOff.height = N;
  const oc = topoOff.getContext("2d"), img = oc.createImageData(N, N);
  const pts = EEG.map((ch, i) => [POS[ch][0], POS[ch][1], vals[i]]);
  for (let gy = 0; gy < N; gy++) for (let gx = 0; gx < N; gx++) {
    const x = (gx + 0.5) / N * 2 - 1, y = 1 - (gy + 0.5) / N * 2;
    if (x * x + y * y > 1.05) continue;
    let sw = 0, sv = 0, exact = null;
    for (const [px, py, v] of pts) {
      const d2 = (x - px) ** 2 + (y - py) ** 2;
      if (d2 < 1e-7) { exact = v; break; }
      const w = 1 / (d2 * Math.sqrt(d2)); // inverso da distância ao cubo
      sw += w; sv += w * v;
    }
    const [r, g, b] = cmap(((exact ?? sv / sw) - vmin) / ((vmax - vmin) || 1)), o = (gy * N + gx) * 4;
    img.data[o] = r; img.data[o + 1] = g; img.data[o + 2] = b; img.data[o + 3] = 255;
  }
  oc.putImageData(img, 0, 0);
  c.clearRect(0, 0, W, H);
  c.save(); c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.clip();
  c.imageSmoothingEnabled = true; c.drawImage(topoOff, cx - R, cy - R, 2 * R, 2 * R);
  c.restore();
  drawHead(c, cx, cy, R, css("--foreground"));
  c.font = "600 9.5px Inter, sans-serif"; c.textAlign = "center"; c.textBaseline = "top"; c.lineJoin = "round";
  for (const ch of EEG) {
    const x = cx + POS[ch][0] * R, y = cy - POS[ch][1] * R, sel = spec.ch === ch;
    c.fillStyle = "#0f172a"; c.beginPath(); c.arc(x, y, sel ? 4 : 2.5, 0, Math.PI * 2); c.fill();
    if (sel) { c.strokeStyle = "#fff"; c.lineWidth = 2; c.stroke(); }
    c.lineWidth = 3; c.strokeStyle = "rgba(255,255,255,0.85)"; c.strokeText(ch, x, y + 4);
    c.fillStyle = "#0f172a"; c.fillText(ch, x, y + 4); c.lineWidth = 1;
  }
  $("#topo-legend").innerHTML = `
    <div class="h-2.5 rounded-full" style="background:linear-gradient(90deg,${COLORMAP.join(",")})"></div>
    <div class="mt-1 flex justify-between text-[11px] tabular-nums text-muted-foreground">
      <span>${fmtPow(vmin)} µV²</span><span class="font-medium text-foreground">${t("b_" + band.k)}</span><span>${fmtPow(vmax)} µV²</span>
    </div>`;
  $("#topo-note").textContent = t("sp_map_note", { band: t("b_" + band.k).toLowerCase(), range: `${fmtNum(band.lo, band.lo % 1 ? 1 : 0)}–${band.hi} Hz` });
}
$("#topo").addEventListener("click", (e) => {
  if (!topoGeom) return;
  const r = e.currentTarget.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, { cx, cy, R } = topoGeom;
  let best = null, bd = Infinity;
  for (const ch of TOPO) { const d = Math.hypot(cx + POS[ch][0] * R - x, cy - POS[ch][1] * R - y); if (d < bd) { bd = d; best = ch; } }
  spec.ch = bd < R * 0.15 ? best : "avg";
  renderSpectrum();
});
$("#sp-ch").addEventListener("change", (e) => { spec.ch = e.target.value; renderSpectrum(); });

/* ========================= Comparar com exame anterior ========================= */
/* Exames anteriores: com EDF, os exames reais do mesmo prontuário recebidos antes (mais recente primeiro);
   sem EDF, o histórico fictício de NeuroData.pastExamsOf (traçado sintético); arquivo avulso: nenhum. */
function previousExams() {
  if (MODEL?.adhoc || !exam.edf) return [];
  return NeuroData.loadExams()
    .filter((x) => x.mrn === exam.mrn && x.id !== exam.id && x.edf && (x.receivedMin || 0) > (exam.receivedMin || 0))
    .sort((a, b) => (a.receivedMin || 0) - (b.receivedMin || 0));
}
let prevExams = [];
const cmp = { id: null, loading: false };
const prevSigCache = {};
const prevDate = (p) => new Date(Date.now() - (p.receivedMin || 0) * 60000);
const prevConclusion = (p) => p.conclusion || p.report?.conclusion || null;
// traçado anterior sintético e determinístico: outra semente; sem espículas se o laudo foi normal
function prevSignal(p) {
  const h = strHash(p.id), r = mulberry32(h);
  const bursts = p.conclusion === "abnormal"
    ? [{ s: 286 + Math.round(r() * 400) / 10, d: 1.2 + r() }, { s: 384 + Math.round(r() * 250) / 10, d: 0.9 + r() * 0.8 }] : [];
  return generateEEG({ seed: h, chSeed: 3000 + (h % 5000), ecgSeed: 90 + (h % 97), bursts, alphaHz: 9.1 + r() * 1.1 });
}
// exame anterior no formato de buildRows: EDF real (baixado) ou sintético
async function loadPrevSource(p) {
  if (p.edf) {
    const rec = await NeuroEDF.load(p.edf);
    const m = edfModel(rec, null, { file: fileName(p.edf), examRec: p });
    return { kind: "edf", sig: m.sig, idx: m.idx, kinds: m.kinds, montages: buildMontages(m), ns: m.ns, fs: m.fs, dur: m.dur, events: m.events };
  }
  await new Promise((r) => setTimeout(r, 40));
  return { kind: "synth", sig: prevSignal(p), idx: IDX, kinds: { ECG: "ecg" }, montages: MONTAGES, ns: SYN_NS, fs: SYN_FS, dur: SYN_DUR, events: TECH_SYN };
}
const CMP_SENS = [3, 5, 7, 10, 15, 20, 30, 50, 70, 100];

function renderCompare() {
  if (!modalOpen("compare")) return;
  const opt = (v, label, cur) => `<option value="${esc(v)}" ${String(v) === String(cur) ? "selected" : ""}>${esc(label)}</option>`;
  $("#cmp-sub").textContent = t("cmp_sub", { patient: exam.patient, mrn: exam.mrn });
  const empty = !prevExams.length;
  $("#cmp-toolbar").classList.toggle("hidden", empty);
  $("#cmp-note").classList.toggle("hidden", empty);
  if (empty) {
    $("#cmp-body").innerHTML = `
      <div class="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
        <span class="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground"><i data-lucide="history" class="h-6 w-6"></i></span>
        <p class="text-base font-semibold">${t("cmp_empty_title")}</p>
        <p class="max-w-md text-sm text-muted-foreground">${esc(t("cmp_empty_desc", { mrn: exam.mrn }))}</p>
        <button class="btn btn-outline mt-2" data-modal-close>${t("close")}</button>
      </div>`;
    lucide.createIcons(); return;
  }
  $("#cmp-montage").innerHTML = montageOptions(view.montage);
  $("#cmp-sens").innerHTML = CMP_SENS.map((v) => opt(v, `${v} µV/mm`, view.sens)).join("");
  $("#cmp-exam").innerHTML = prevExams.map((p) => opt(p.id, `${p.id} · ${fmtDate(prevDate(p))} · ${t("type_" + p.type)}`, cmp.id)).join("");
  $("#cmp-note").textContent = exam.edf ? "" : t("cmp_note");
  const p = prevExams.find((x) => x.id === cmp.id) || prevExams[0];
  const pc = prevConclusion(p);
  const concl = !pc ? `<span class="badge border-border bg-muted text-muted-foreground">${t("cmp_unreported")}</span>`
    : pc === "abnormal"
    ? `<span class="badge border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">${t("cmp_concl")}: ${t("abnormal")}</span>`
    : `<span class="badge border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">${t("cmp_concl")}: ${t("normal")}</span>`;
  const head = (badge, id, date, type, extra = "", concl = "") => `
    <div class="flex h-11 shrink-0 items-center gap-2 border-b border-border px-4 text-xs">
      ${badge}<span class="shrink-0 font-mono font-medium">${esc(id)}</span>
      <span class="min-w-0 truncate text-muted-foreground">· ${esc(date)} · ${esc(type)}${extra}</span>${concl}
    </div>`;
  $("#cmp-body").innerHTML = `
    <div class="grid h-full grid-cols-1 grid-rows-2 md:grid-cols-2 md:grid-rows-1">
      <div class="flex min-h-0 min-w-0 flex-col border-border max-md:border-b md:border-r">
        ${head(`<span class="badge border-blue-200 bg-primary-soft text-primary dark:border-blue-500/30 dark:text-blue-300">${t("cmp_current")}</span>`, exam.id, fmtDate(examDate), t("type_" + exam.type))}
        <div class="relative min-h-0 flex-1"><canvas id="cmp-cur" class="absolute inset-0 h-full w-full"></canvas></div>
      </div>
      <div class="flex min-h-0 min-w-0 flex-col">
        ${head(`<span class="badge border-border bg-muted text-muted-foreground"><i data-lucide="history" class="h-3 w-3"></i>${t("cmp_previous")}</span>`, p.id, fmtDate(prevDate(p)), t("type_" + p.type),
          p.status === "reported" && p.doctor ? ` · ${esc(t("cmp_by", { d: p.doctor }))}` : "", `<span class="ml-auto shrink-0">${concl}</span>`)}
        <div class="relative min-h-0 flex-1">
          <canvas id="cmp-prev" class="absolute inset-0 h-full w-full"></canvas>
          <div id="cmp-loading" class="absolute inset-0 hidden items-center justify-center gap-2 bg-card/80 text-sm text-muted-foreground">
            <i data-lucide="loader-circle" class="h-4 w-4 animate-spin"></i>${t("cmp_loading")}
          </div>
        </div>
      </div>
    </div>`;
  lucide.createIcons();
  paintCompare();
}
function paintCompare() {
  if (!modalOpen("compare") || !prevExams.length || !$("#cmp-cur")) return;
  $("#cmp-time").textContent = `${fmtT(view.t0)} / ${fmtT(DUR)}`;
  paintTrace($("#cmp-cur"), segments(), allAnn());
  const p = prevExams.find((x) => x.id === cmp.id) || prevExams[0];
  const src = prevSigCache[p.id];
  if (!src) {
    // baixa/gera o traçado anterior fora do quadro atual, mostrando "carregando"
    $("#cmp-loading").classList.replace("hidden", "flex");
    if (!cmp.loading) {
      cmp.loading = true;
      loadPrevSource(p)
        .then((s) => (prevSigCache[p.id] = s))
        .catch((err) => (prevSigCache[p.id] = { error: String(err.message || err) }))
        .finally(() => { cmp.loading = false; $("#cmp-loading")?.classList.replace("flex", "hidden"); paintCompare(); });
    }
    return;
  }
  if (src.error) {
    $("#cmp-loading").innerHTML = `<i data-lucide="circle-alert" class="h-4 w-4 text-destructive"></i>${esc(t("cmp_err", { err: src.error }))}`;
    $("#cmp-loading").classList.replace("hidden", "flex"); lucide.createIcons(); return;
  }
  if (src.kind === "edf") $("#cmp-note").textContent = t("cmp_note_edf", { dur: fmtDur(src.dur), fs: fmtNum(src.fs, src.fs % 1 ? 1 : 0) });
  const s0 = Math.floor(view.t0 * src.fs), len = Math.floor(view.page * src.fs);
  paintTrace($("#cmp-prev"), buildRows(src, s0, len), src.events);
}
// versão simplificada do desenho do traçado (grade, faixas, canais e marcações) para a comparação
function paintTrace(cv, rows, anns) {
  const { c, W, H } = fitCanvas(cv); if (!W || !H) return;
  const LW = 64, T = 22, B = 6, plotW = W - LW, rowH = (H - T - B) / rows.length, k = 3.78 / view.sens;
  const xOf = (s) => LW + ((s - view.t0) / view.page) * plotW;
  const dark = document.documentElement.classList.contains("dark");
  c.fillStyle = css("--card"); c.fillRect(0, 0, W, H);
  const step = plotW / view.page < 45 ? 2 : 1;
  c.font = "10px Inter, sans-serif"; c.textBaseline = "middle"; c.textAlign = "center";
  for (let s = Math.ceil(view.t0); s <= view.t0 + view.page; s++) {
    const x = Math.round(xOf(s)) + 0.5;
    c.strokeStyle = s % 5 === 0 ? css("--grid-strong") : css("--grid");
    c.beginPath(); c.moveTo(x, T); c.lineTo(x, H - B); c.stroke();
    if (s % step === 0) { c.fillStyle = css("--muted-foreground"); c.fillText(fmtT(s), x, T / 2); }
  }
  const band = (a, b, color) => { const x1 = Math.max(LW, xOf(a)), x2 = Math.min(W, xOf(b)); if (x2 > x1) { c.fillStyle = color; c.fillRect(x1, T, x2 - x1, H - T - B); } };
  if (HV) band(HV[0], HV[1], dark ? "rgba(245,158,11,0.05)" : "rgba(245,158,11,0.06)");
  if (IPS) band(IPS[0], IPS[1], dark ? "rgba(139,92,246,0.06)" : "rgba(139,92,246,0.05)");
  c.textAlign = "right";
  rows.forEach((row, i) => {
    if (row.gapBefore) { const y = Math.round(T + rowH * i) + 0.5; c.strokeStyle = css("--border"); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    c.fillStyle = rowLabelColor(row);
    c.fillText(row.label, LW - 8, T + rowH * (i + 0.5));
  });
  c.strokeStyle = css("--border"); c.beginPath(); c.moveTo(LW + 0.5, 0); c.lineTo(LW + 0.5, H); c.stroke();
  c.save(); c.beginPath(); c.rect(LW, T - 4, plotW, H - T - B + 8); c.clip();
  c.lineWidth = 1; c.lineJoin = "round";
  rows.forEach((row, i) => {
    const y0 = T + rowH * (i + 0.5), x = row.x, n = x.length, kk = row.ecg ? k * 0.6 : k, spp = n / plotW;
    c.strokeStyle = rowColor(row); c.beginPath();
    for (let col = 0; col < plotW; col++) {
      const a = Math.floor(col * spp), b = Math.max(a + 1, Math.min(n, Math.floor((col + 1) * spp)));
      if (a >= n) break;
      let mn = Infinity, mx = -Infinity;
      for (let j = a; j < b; j++) { if (x[j] < mn) mn = x[j]; if (x[j] > mx) mx = x[j]; }
      const px = LW + col + 0.5;
      col ? c.lineTo(px, y0 + mn * kk) : c.moveTo(px, y0 + mn * kk); c.lineTo(px, y0 + mx * kk);
    }
    c.stroke();
  });
  c.restore();
  c.font = "500 9.5px Inter, sans-serif"; c.textAlign = "left"; c.textBaseline = "middle";
  let lastR = -Infinity;
  for (const a of anns) {
    if (a.t < view.t0 || a.t > view.t0 + view.page) continue;
    const x = Math.round(xOf(a.t)) + 0.5, color = a.by === "doctor" ? css("--primary") : "#d97706";
    c.strokeStyle = color; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(x, T); c.lineTo(x, H - B); c.stroke(); c.setLineDash([]);
    const label = annLabel(a), tw = c.measureText(label).width + 8, lx = Math.min(x, W - tw - 2);
    if (lx <= lastR + 2) continue;
    lastR = lx + tw;
    c.fillStyle = color; c.beginPath(); c.roundRect(lx, T + 2, tw, 15, 4); c.fill();
    c.fillStyle = "#fff"; c.fillText(label, lx + 4, T + 9.5);
  }
}
$("#cmp-montage").addEventListener("change", (e) => { view.montage = e.target.value; renderToolbar(); draw(); paintCompare(); });
$("#cmp-sens").addEventListener("change", (e) => { view.sens = +e.target.value; renderToolbar(); draw(); paintCompare(); });
$("#cmp-exam").addEventListener("change", (e) => { cmp.id = e.target.value; renderCompare(); });

/* ========================= Impedância dos eletrodos ========================= */
// medida no início do exame; valores determinísticos por exame (maioria < 5 kΩ). Só no registro sintético:
// o EDF não guarda impedância, então para EDF IMP = null e o painel mostra "não informada no arquivo".
let IMP = null;
const synthImpedance = () => {
  const r = mulberry32(strHash(exam.id) ^ 0x5bd1e995);
  const v = Object.fromEntries(SYN_EEG.map((ch) => [ch, Math.round((1.3 + r() * 3.3) * 10) / 10]));
  const pool = ["T3", "T4", "Fp1", "Fp2", "F7", "F8", "O1", "O2", "T5", "T6"];
  const pick = () => pool.splice(Math.floor(r() * pool.length), 1)[0];
  for (let n = r() < 0.5 ? 2 : 1; n > 0; n--) v[pick()] = Math.round((5.4 + r() * 4.2) * 10) / 10;
  if (r() < 0.6) v[pick()] = Math.round((10.8 + r() * 4.5) * 10) / 10;
  return { v, at: new Date(examDate.getTime() - 4 * 60000), tech: "Carlos Menezes" };
};
const impStatus = (k) => k > 10 ? "high" : k >= 5 ? "warn" : "ok";
const IMP_TONE = {
  ok: { fill: "#10b981", cls: "text-emerald-700 dark:text-emerald-400" },
  warn: { fill: "#f59e0b", cls: "text-amber-700 dark:text-amber-400" },
  high: { fill: "#ef4444", cls: "text-red-600 dark:text-red-400" },
};
function renderImpedance() {
  if (!IMP) {
    $("#imp-sub").textContent = MODEL?.file || "";
    $("#imp-head").innerHTML = `
      <div class="flex flex-col items-center gap-2 py-6 text-center">
        <span class="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground"><i data-lucide="gauge" class="h-6 w-6"></i></span>
      </div>`;
    $("#imp-legend").innerHTML = "";
    $("#imp-table").innerHTML = `
      <div class="col-span-full py-4">
        <p class="text-base font-semibold">${t("imp_none_title")}</p>
        <p class="mt-1 max-w-md text-sm text-muted-foreground">${t("imp_none_desc")}</p>
      </div>`;
    lucide.createIcons(); return;
  }
  const EEG = SYN_EEG;
  $("#imp-sub").textContent = t("imp_measured", { d: fmtDateTime(IMP.at), name: IMP.tech });
  const R = 100;
  const dots = EEG.map((ch) => {
    const [x, y] = POS[ch], st = impStatus(IMP.v[ch]);
    return `<g><title>${ch} · ${fmtNum(IMP.v[ch], 1)} kΩ</title>
      <circle cx="${x * R}" cy="${-y * R}" r="12" fill="${IMP_TONE[st].fill}" stroke="var(--card)" stroke-width="1.5"/>
      <text x="${x * R}" y="${-y * R}" dy="0.35em" text-anchor="middle" font-size="8.5" font-weight="600" fill="${st === "warn" ? "#422006" : "#fff"}">${ch}</text></g>`;
  }).join("");
  $("#imp-head").innerHTML = `
    <svg viewBox="-118 -126 236 242" class="w-full" role="img" aria-label="${esc(t("imp_title"))}">
      <g fill="none" stroke="var(--muted-foreground)" stroke-width="1.5">
        <circle r="100" fill="var(--muted)"/>
        <path d="M -12 -99 L 0 -113 L 12 -99"/>
        <path d="M -101 -17 A 6 17 0 0 0 -101 17"/>
        <path d="M 101 -17 A 6 17 0 0 1 101 17"/>
      </g>${dots}
    </svg>`;
  const cnt = { ok: 0, warn: 0, high: 0 };
  EEG.forEach((ch) => cnt[impStatus(IMP.v[ch])]++);
  $("#imp-legend").innerHTML = ["ok", "warn", "high"].map((s) => `
    <div class="flex items-center justify-between gap-2">
      <span class="flex items-center gap-2"><span class="h-2.5 w-2.5 rounded-full" style="background:${IMP_TONE[s].fill}"></span>${t("imp_" + s)}</span>
      <span class="font-semibold tabular-nums">${cnt[s]}</span>
    </div>`).join("");
  $("#imp-table").innerHTML =
    `<div class="col-span-full flex justify-between border-b border-border pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"><span>${t("imp_electrode")}</span><span class="normal-case">kΩ</span></div>` +
    EEG.map((ch) => {
      const k = IMP.v[ch], st = impStatus(k);
      return `<div class="flex items-center justify-between gap-3 border-b border-border py-1.5 text-sm">
        <span class="font-medium">${ch}</span>
        <span class="flex items-center gap-2 tabular-nums ${st === "ok" ? "" : "font-semibold " + IMP_TONE[st].cls}"><span class="h-2 w-2 rounded-full" style="background:${IMP_TONE[st].fill}"></span>${fmtNum(k, 1)}</span>
      </div>`;
    }).join("");
}

/* ========================= Detecção de espículas (IA) ========================= */
const AI_KEY = `neuroopen-ai-${exam.id}`;
let aiState = JSON.parse(NeuroStore.getItem(AI_KEY) || "null") || { ran: false, cands: [], status: {} };
let aiRunning = false;
const AI_COLOR = () => document.documentElement.classList.contains("dark") ? "#e879f9" : "#c026d3";
const aiStatus = (c) => aiState.status[c.id] || "pending";
const aiPending = () => (aiState.cands || []).filter((c) => aiStatus(c) === "pending");
const aiLabel = (c) => t(c.key, { f: fmtNum(c.rate || 0, 1), d: Math.round(c.d || 0) });
const saveAi = () => { if (persist()) NeuroStore.setItem(AI_KEY, JSON.stringify(aiState)); };

/* Heurística (sem bibliotecas):
   1. notch 60 Hz e derivada |Δx| por canal; limiar adaptativo = mediana do |Δx| do canal × 9;
   2. picos acima do limiar com período refratário; picos em canais diferentes até 40 ms viram um "complexo";
   3. morfologia: onda lenta positiva 100–300 ms depois da ponta (ponta-onda);
   4. complexos a menos de 0,6 s formam um evento; o score junta morfologia, difusão e ritmicidade (~3 Hz). */
// roda canal a canal, cedendo a vez ao navegador entre eles (registros de 1 h ou mais não travam a página)
async function detectSpikes(onProgress) {
  const chans = ACH, sig = SIG;
  const notch = notchOk() ? biquad("notch", 60, 25) : null, WIN = Math.round(0.04 * FS), REFR = Math.round(0.12 * FS);
  const xs = [], hits = [];
  for (let i = 0; i < chans.length; i++) {
    const raw = sig.data[IDX[chans[i]]];
    const x = notch ? applyBiquad(raw, notch) : raw; xs.push(x);
    const sample = [];
    for (let n = 1; n < NS; n += 31) sample.push(Math.abs(x[n] - x[n - 1]));
    sample.sort((a, b) => a - b);
    const thr = sample[sample.length >> 1] * 9;
    for (let n = 1; n < NS; n++) {
      if (Math.abs(x[n] - x[n - 1]) < thr) continue;
      let best = n, bv = 0;
      for (let m = n; m < Math.min(NS, n + WIN); m++) { const d = Math.abs(x[m] - x[m - 1]); if (d > bv) { bv = d; best = m; } }
      hits.push({ n: best, ch: i, r: bv / thr });
      n = best + REFR;
    }
    onProgress?.((i + 1) / chans.length);
    await new Promise((r) => setTimeout(r, 0));
  }
  const EEG = chans, minCh = Math.min(3, chans.length);
  hits.sort((a, b) => a.n - b.n);
  const cxs = [];
  for (const h of hits) {
    const last = cxs[cxs.length - 1];
    if (last && h.n - last.n <= WIN) last.chs.add(h.ch); else cxs.push({ n: h.n, chs: new Set([h.ch]) });
  }
  const mean = (x, a, b) => { a = Math.max(0, Math.round(a)); b = Math.min(NS, Math.round(b)); let s = 0; for (let n = a; n < b; n++) s += x[n]; return s / Math.max(1, b - a); };
  const cand = cxs.filter((c) => c.chs.size >= minCh).map((c) => {
    let m = 0;
    for (const i of c.chs) m += mean(xs[i], c.n + 0.1 * FS, c.n + 0.3 * FS) - mean(xs[i], c.n - 0.04 * FS, c.n + 0.04 * FS);
    return { ...c, morph: Math.max(0, Math.min(1, m / c.chs.size / 120)) };
  });
  const evs = [];
  for (const c of cand) {
    const e = evs[evs.length - 1];
    if (e && c.n - e.n1 <= 0.6 * FS) { e.n1 = c.n; e.list.push(c); } else evs.push({ n0: c.n, n1: c.n, list: [c] });
  }
  const all = evs.map((e) => {
    const n = e.list.length, dur = (e.n1 - e.n0) / FS, rate = n > 1 ? (n - 1) / dur : 0;
    const cnt = new Map();
    e.list.forEach((c) => c.chs.forEach((i) => cnt.set(i, (cnt.get(i) || 0) + 1)));
    const chs = [...cnt.entries()].filter(([, k]) => k >= Math.max(1, n * 0.3)).sort((a, b) => b[1] - a[1] || a[0] - b[0]).map(([i]) => EEG[i]);
    const morph = e.list.reduce((s, c) => s + c.morph, 0) / n;
    const spread = Math.min(1, chs.length / 12);
    const rhythm = n >= 3 && rate >= 2.2 && rate <= 4.5 ? 1 : n >= 2 && rate < 6 ? 0.4 : 0;
    let score = Math.round(100 * Math.min(0.99, 0.12 + 0.4 * morph + 0.28 * spread + 0.2 * rhythm));
    let key = morph > 0.5 && rhythm === 1 ? "ai_lbl_sw" : morph > 0.5 ? "ai_lbl_spike" : "ai_lbl_sharp";
    // descarga rítmica sustentada (≥ 8 s, ≥ 20 complexos, ≥ 4 canais): padrão de crise eletrográfica
    if (dur >= 8 && n >= 20 && chs.length >= 4) {
      key = "ai_lbl_rhythmic";
      score = Math.max(score, Math.round(100 * Math.min(0.95, 0.5 + 0.25 * spread + 0.2 * Math.min(1, dur / 30))));
    }
    return { id: `ai-${Math.round((e.n0 / FS) * 10)}`, t: +(e.n0 / FS - 0.05).toFixed(2), d: +(dur + 0.35).toFixed(2), n, rate: +rate.toFixed(1), chs, score, key };
  }).filter((c) => c.score >= 25);
  // contagem por minuto de todos os candidatos (tendências)
  aiHist = new Array(Math.max(1, Math.ceil(DUR / 60))).fill(0);
  for (const c of all) aiHist[Math.min(aiHist.length - 1, Math.floor(c.t / 60))]++;
  // registros longos: no máximo 150 sugestões (as de maior confiança), em ordem de tempo
  return all.sort((a, b) => b.score - a.score).slice(0, 150).sort((a, b) => a.t - b.t);
}
let aiHist = null, aiSort = "score";

function setAiPane(on) {
  $("#ai-pane").classList.toggle("hidden", !on); $("#ai-pane").classList.toggle("flex", on);
  if (on) renderAiPane();
}
let aiProgress = 0;
async function runAi() {
  if (!MODEL?.ready) { toast(t("edf_wait"), "loader-circle"); return; }
  aiRunning = true; aiProgress = 0; setAiPane(true);
  await new Promise((r) => setTimeout(r, 300));
  const uid = MODEL.uid, t0 = performance.now();
  const cands = await detectSpikes((p) => { aiProgress = p; renderAiPane(); }), status = {};
  if (uid !== MODEL.uid) { aiRunning = false; return; }   // outro arquivo foi aberto no meio da análise
  console.info(`[NeuroOpen] IA: ${ACH.length} canais × ${fmtDur(DUR)} em ${Math.round(performance.now() - t0)} ms, ${cands.length} candidatos`);
  for (const c of cands) if (aiState.status?.[c.id]) status[c.id] = aiState.status[c.id];
  aiState = { ran: true, at: Date.now(), cands, status, hist: aiHist, dur: DUR };
  saveAi(); aiRunning = false;
  renderAnalysisSide(); draw();
  toast(t("toast_ai_done", { n: aiPending().length }), "sparkles");
}
function aiSet(id, st) {
  const c = (aiState.cands || []).find((x) => x.id === id);
  if (!c) return;
  if (st === "accepted") {
    // vira marcação do médico, persistida como as outras
    const label = aiLabel(c);
    doctorAnn.push({ t: +c.t.toFixed(2), label, by: "doctor", src: "ai", score: c.score, d: c.d, id: Date.now() });
    saveDoctorAnn();
    NeuroData.logAction(exam.id, "mark_added", `${fmtT(c.t)} · ${label} · ${t("ai_log", { p: c.score })}`);
    toast(t("toast_ai_accept"), "check");
  } else if (st === "dismissed") toast(t("toast_ai_dismiss"), "x");
  if (st) aiState.status[id] = st; else delete aiState.status[id];
  saveAi(); renderMarks(); renderAnalysisSide(); draw();
}
function renderAiPane() {
  if ($("#ai-pane").classList.contains("hidden")) return;
  if (aiRunning) {
    $("#ai-list").innerHTML = `<div class="px-3 py-8 text-center text-sm text-muted-foreground">
      <p class="flex items-center justify-center gap-2"><i data-lucide="loader-circle" class="h-4 w-4 animate-spin"></i>${aiProgress ? t("ai_progress", { p: Math.round(aiProgress * 100) }) : t("ai_running")}</p>
      <div class="mx-auto mt-3 h-1.5 max-w-[200px] overflow-hidden rounded-full bg-muted"><div class="h-full rounded-full bg-fuchsia-500 transition-all" style="width:${Math.round(aiProgress * 100)}%"></div></div>
    </div>`;
    $("#ai-foot").textContent = ""; lucide.createIcons(); return;
  }
  const cnt = { pending: 0, accepted: 0, dismissed: 0 };
  const list = [...(aiState.cands || [])].sort(aiSort === "time" ? (a, b) => a.t - b.t : (a, b) => b.score - a.score || a.t - b.t);
  list.forEach((c) => cnt[aiStatus(c)]++);
  $("#ai-foot").textContent = t("ai_counts", { p: cnt.pending, a: cnt.accepted, d: cnt.dismissed });
  const head = `
    ${exam.type === "sleep" && !MODEL?.adhoc ? `<p class="flex gap-1.5 rounded-md bg-amber-50 px-2 py-1.5 text-[11px] leading-snug text-amber-800 dark:bg-amber-500/10 dark:text-amber-200"><i data-lucide="moon" class="mt-px h-3.5 w-3.5 shrink-0"></i><span>${t("ai_sleep_note")}</span></p>` : ""}
    ${list.length > 1 ? `<div class="flex items-center justify-end gap-2 px-0.5 text-[11px] text-muted-foreground"><span>${t("ai_sort")}</span>
      <div class="seg p-0.5">${["score", "time"].map((k) => `<button class="seg-btn px-2 py-0.5 text-[11px]" data-ai-sort="${k}" data-on="${aiSort === k}">${t("ai_sort_" + k)}</button>`).join("")}</div></div>` : ""}`;
  $("#ai-list").innerHTML = head + (list.length ? list.map((c) => {
    const st = aiStatus(c), chs = c.chs.slice(0, 6).join(", ") + (c.chs.length > 6 ? ` +${c.chs.length - 6}` : "");
    const nTxt = c.n === 1 ? t("ai_one_complex") : t("ai_complexes", { n: c.n });
    return `
    <div class="rounded-md border p-2 ${st === "pending" ? "border-fuchsia-200 dark:border-fuchsia-500/30" : "border-border opacity-75"}">
      <div class="flex items-center gap-2">
        <button class="font-mono text-xs tabular-nums text-fuchsia-700 hover:underline dark:text-fuchsia-300" data-goto="${c.t}" data-dur="${c.d}">${fmtT(c.t)}</button>
        <p class="min-w-0 flex-1 truncate text-[13px] font-medium ${st === "dismissed" ? "line-through" : ""}" title="${esc(aiLabel(c))}">${esc(aiLabel(c))}</p>
      </div>
      <p class="mt-0.5 truncate text-[11px] text-muted-foreground" title="${esc(c.chs.join(", "))}">${esc(chs)} · ${nTxt} · ${fmtNum(c.d, 1)} s</p>
      <div class="mt-1.5 flex items-center gap-2 text-[11px]">
        <span class="text-muted-foreground">${t("ai_conf")}</span>
        <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-muted"><div class="h-full rounded-full ${c.score >= 70 ? "bg-fuchsia-500" : "bg-fuchsia-300 dark:bg-fuchsia-400/60"}" style="width:${c.score}%"></div></div>
        <span class="w-8 text-right font-semibold tabular-nums">${c.score}%</span>
      </div>
      ${st === "pending" ? `
      <div class="mt-2 flex gap-1.5">
        <button class="btn btn-primary btn-sm h-7 flex-1 px-2 text-xs" data-ai-accept="${c.id}"><i data-lucide="check" class="h-3.5 w-3.5"></i>${t("ai_accept")}</button>
        <button class="btn btn-outline btn-sm h-7 flex-1 px-2 text-xs" data-ai-dismiss="${c.id}"><i data-lucide="x" class="h-3.5 w-3.5"></i>${t("ai_dismiss")}</button>
      </div>` : `
      <div class="mt-1.5 flex items-center justify-between gap-2 text-[11px]">
        <span class="flex items-center gap-1 ${st === "accepted" ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"}"><i data-lucide="${st === "accepted" ? "circle-check" : "ban"}" class="h-3.5 w-3.5"></i>${t(st === "accepted" ? "ai_accepted" : "ai_dismissed")}</span>
        ${st === "dismissed" ? `<button class="font-medium text-primary hover:underline" data-ai-restore="${c.id}">${t("ai_restore")}</button>` : ""}
      </div>`}
    </div>`;
  }).join("") : `<p class="py-6 text-center text-sm text-muted-foreground">${t("ai_none")}</p>`);
  lucide.createIcons();
}

// barra lateral: aviso de impedância e contador de sugestões da IA
function renderAnalysisSide() {
  const high = IMP ? SYN_EEG.filter((c) => impStatus(IMP.v[c]) === "high") : [], warn = IMP ? SYN_EEG.filter((c) => impStatus(IMP.v[c]) === "warn") : [];
  const w = $("#imp-warn"), dot = $("#imp-dot");
  if (high.length || warn.length) {
    const isHigh = high.length > 0, list = (isHigh ? high : warn).map((c) => `${c} (${fmtNum(IMP.v[c], 1)} kΩ)`).join(", ");
    w.innerHTML = `<i data-lucide="triangle-alert" class="mt-px h-3.5 w-3.5 shrink-0"></i><span>${esc(t(isHigh ? "imp_side_high" : "imp_side_warn", { list }))}</span>`;
    w.className = `flex w-full cursor-pointer items-start gap-1.5 px-1 text-left text-xs leading-snug hover:underline ${isHigh ? "text-red-600 dark:text-red-400" : "text-amber-700 dark:text-amber-400"}`;
    dot.className = `ml-auto h-2 w-2 rounded-full ${isHigh ? "bg-red-500" : "bg-amber-500"}`;
  } else { w.className = "hidden"; dot.className = "hidden"; }
  const n = aiPending().length;
  $("#ai-count").textContent = n; $("#ai-count").classList.toggle("hidden", !n);
  renderAiPane();
  lucide.createIcons();
}

// cliques dos recursos de análise
document.addEventListener("click", (e) => {
  const el = e.target.closest("button"); if (!el) return;
  const a = el.dataset.action;
  if (a === "ai-open") { setAiPane(true); if (!aiState.ran && !aiRunning) runAi(); return; }
  if (a === "ai-run") { if (!aiRunning) runAi(); return; }
  if (a === "ai-close") { setAiPane(false); return; }
  if (a === "an-prev" || a === "an-next") { setT0(view.t0 + (a === "an-next" ? view.page : -view.page)); return; }
  if (el.dataset.aiAccept) { aiSet(el.dataset.aiAccept, "accepted"); return; }
  if (el.dataset.aiDismiss) { aiSet(el.dataset.aiDismiss, "dismissed"); return; }
  if (el.dataset.aiRestore) { aiSet(el.dataset.aiRestore, null); return; }
  if (el.dataset.aiSort) { aiSort = el.dataset.aiSort; renderAiPane(); return; }
  if (el.dataset.mfilter) { marksFilter = el.dataset.mfilter; renderMarks(); return; }
  if (el.dataset.spScale) { spec.scale = el.dataset.spScale; renderSpectrum(); return; }
  if (el.dataset.spBand) { spec.band = el.dataset.spBand; renderSpectrum(); return; }
});
$("#theme-toggle").addEventListener("click", () => refreshAnalysis());
window.addEventListener("resize", () => refreshAnalysis());

/* ========================= Toast ========================= */
function toast(msg, icon = "info", danger = false) {
  const el = document.createElement("div");
  el.className = "card flex items-center gap-3 px-4 py-3 text-sm shadow-lg transition-all duration-300 translate-y-2 opacity-0";
  el.innerHTML = `<i data-lucide="${icon}" class="h-4 w-4 ${danger ? "text-destructive" : "text-primary"}"></i><span>${esc(msg)}</span>`;
  $("#toasts").appendChild(el); lucide.createIcons();
  requestAnimationFrame(() => el.classList.remove("translate-y-2", "opacity-0"));
  setTimeout(() => { el.classList.add("opacity-0"); setTimeout(() => el.remove(), 300); }, 2400);
}

/* ========================= Eventos ========================= */
$("#t-montage").addEventListener("change", (e) => { view.montage = e.target.value; draw(); });
$("#t-sens").addEventListener("change", (e) => { view.sens = +e.target.value; draw(); });
$("#t-page").addEventListener("change", (e) => { view.page = +e.target.value; setT0(view.t0); });
$("#t-hp").addEventListener("change", (e) => { view.hp = +e.target.value; draw(); });
$("#t-lp").addEventListener("change", (e) => { view.lp = +e.target.value; draw(); });
$("#t-notch").addEventListener("click", () => { view.notch = !view.notch; renderToolbar(); lucide.createIcons(); draw(); });

let dragging = false;
const localY = (e) => e.clientY - canvas.getBoundingClientRect().top;
canvas.addEventListener("mousedown", (e) => {
  if (!view.ruler || !geom) return;
  const s = timeAt(e.clientX); if (s == null) return;
  const y = localY(e), row = Math.max(0, Math.min(geom.rows.length - 1, Math.floor((y - TOP) / geom.rowH)));
  view.measure = { t1: s, t2: s, y1: y, y2: y, row }; dragging = true; draw();
});
canvas.addEventListener("mousemove", (e) => {
  view.cursor = timeAt(e.clientX);
  if (dragging && view.cursor != null) { view.measure.t2 = view.cursor; view.measure.y2 = localY(e); }
  draw();
});
window.addEventListener("mouseup", () => { dragging = false; });
canvas.addEventListener("mouseleave", () => { view.cursor = null; draw(); });
canvas.addEventListener("click", (e) => {
  if (view.ruler) return;
  const s = timeAt(e.clientX); if (s != null) openAnnPopover(s, e.clientX, e.clientY);
});

/* ========================= Régua e vídeo ========================= */
function setRuler(on) {
  view.ruler = on; view.measure = null;
  $("#t-ruler").dataset.on = on;
  canvas.style.cursor = on ? "cell" : "";
  if (on) { closeAnnPopover(); toast(t("ruler_on"), "ruler"); }
  draw();
}
$("#t-ruler").addEventListener("click", () => setRuler(!view.ruler));

if (!exam.edf) $("#no-edf").classList.replace("hidden", "flex");
$("#no-edf-file").addEventListener("change", async (e) => {
  const file = e.target.files[0]; e.target.value = "";
  if (!file) return;
  const status = $("#no-edf-status");
  status.textContent = t("no_edf_sending"); status.classList.remove("hidden");
  const body = new FormData();
  body.append("file", file);
  const res = await fetch(`/api/exams/${encodeURIComponent(exam.id)}/files`, {
    method: "POST", body,
    headers: { Accept: "application/json", "X-CSRF-TOKEN": document.querySelector('meta[name="csrf-token"]').content },
  });
  if (res.ok) { location.reload(); return; }
  status.textContent = t(res.status === 422 ? "no_edf_invalid" : "no_edf_failed");
});

const vid = $("#vid");
let hasFile = false, lastTick = 0;
function useVideo(url) {
  vid.src = url; vid.dataset.name = fileName(url); hasFile = true;
  vid.addEventListener("loadedmetadata", () => { vid.currentTime = view.playT; }, { once: true });
}
if (exam.video) useVideo(exam.video);
function setVideo(on) {
  view.video = on; $("#t-video").dataset.on = on;
  $("#video-pane").classList.toggle("hidden", !on);
  if (on) { if (view.playT < view.t0 || view.playT > view.t0 + view.page) view.playT = view.t0; renderVideo(); }
  else pause();
  draw();
}
function play() {
  view.playing = true; lastTick = performance.now();
  if (hasFile) { vid.currentTime = view.playT; vid.playbackRate = +$("#v-rate").value; vid.play(); }
  requestAnimationFrame(tick); renderVideo();
}
function pause() { view.playing = false; if (hasFile) vid.pause(); renderVideo(); }
function tick(now) {
  if (!view.playing) return;
  const dt = (now - lastTick) / 1000; lastTick = now;
  view.playT = hasFile ? vid.currentTime : view.playT + dt * +$("#v-rate").value;
  if (view.playT >= DUR) { view.playT = DUR; pause(); }
  // vira a página quando a reprodução passa do fim da tela
  if (view.playT > view.t0 + view.page || view.playT < view.t0) setT0(Math.floor(view.playT / view.page) * view.page);
  else draw();
  renderVideo();
  requestAnimationFrame(tick);
}
function seekVideo(sec) { view.playT = sec; if (hasFile) vid.currentTime = sec; renderVideo(); }
function renderVideo() {
  if (!view.video) return;
  $("#v-time").textContent = `${fmtT(view.playT)} / ${fmtT(DUR)}`;
  const btn = $("#v-play");
  btn.innerHTML = `<i data-lucide="${view.playing ? "pause" : "play"}" class="h-4 w-4"></i>`;
  btn.title = t(view.playing ? "pause" : "play");
  $("#v-src").textContent = hasFile ? t("video_file", { name: vid.dataset.name }) : "";
  $("#v-src").classList.toggle("hidden", !hasFile);
  vid.classList.toggle("hidden", !hasFile); $("#vid-empty").classList.toggle("hidden", hasFile);
  lucide.createIcons();
}
function uploadVideo(file) {
  if (!/.(mp4|webm|mov)$/i.test(file.name) || file.size > 1024 ** 3) { toast(t("video_invalid"), "circle-alert"); return; }
  const body = new FormData();
  body.append("kind", "video"); body.append("file", file);
  const xhr = new XMLHttpRequest();
  const progress = $("#vid-progress");
  const show = (pct) => { progress.textContent = t("video_uploading", { pct }); progress.classList.replace("hidden", "flex"); };
  show(0); pause();
  xhr.upload.onprogress = (e) => { if (e.lengthComputable) show(Math.round((e.loaded / e.total) * 100)); };
  xhr.onloadend = () => {
    progress.classList.replace("flex", "hidden");
    if (xhr.status !== 200) { toast(t("video_failed", { status: xhr.status || "—" }), "circle-alert"); return; }
    const { url } = JSON.parse(xhr.responseText);
    useVideo(`${url}?v=${Date.now()}`); exam.video = url; renderVideo();
    toast(t("video_saved"), "video");
  };
  xhr.open("POST", `/api/exams/${encodeURIComponent(exam.id)}/files`);
  xhr.setRequestHeader("Accept", "application/json");
  xhr.setRequestHeader("X-CSRF-TOKEN", document.querySelector('meta[name="csrf-token"]').content);
  xhr.send(body);
}
$("#t-video").addEventListener("click", () => setVideo(!view.video));
$("#v-rate").addEventListener("change", (e) => { if (hasFile) vid.playbackRate = +e.target.value; });
document.addEventListener("change", (e) => {
  if (!e.target.matches("[data-video-file]")) return;
  const file = e.target.files[0]; e.target.value = "";
  if (file) uploadVideo(file);
});
// clique duplo no traçado com o vídeo aberto: leva o vídeo àquele instante
canvas.addEventListener("dblclick", (e) => {
  if (!view.video) return;
  const s = timeAt(e.clientX); if (s == null) return;
  closeAnnPopover(); seekVideo(s); draw();
});

$("#timeline").addEventListener("click", (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  const sec = ((e.clientX - r.left) / r.width) * DUR;
  setT0(sec - view.page / 2);
  if (view.video) { seekVideo(sec); draw(); }
});

$("#ann-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") saveAnn(e.target.value);
  if (e.key === "Escape") closeAnnPopover();
});

// Frase: entra na posição do cursor do editor
$("#phrase").addEventListener("change", (e) => {
  const v = e.target.value; e.target.value = "";
  if (!v) return;
  const p = NeuroData.loadPhrases(lang).find((x) => x.id === v);
  if (p) insertText(p.text);
  toast(t("toast_phrase"), "text-cursor-input");
});

$("#tpl").addEventListener("change", (e) => {
  const k = e.target.value; e.target.value = "";
  if (!k) return;
  if (writtenLen() > 0 && !confirm(t("tpl_confirm"))) return;
  const tpl = NeuroData.loadTemplates(lang).find((x) => x.id === k);
  if (!tpl) return;
  report.html = tpl.html;
  errors = {}; renderReportFields(); renderErrors(); autosave();
});

$("#theme-toggle").addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  NeuroStore.setItem("neuroopen-theme", dark ? "dark" : "light");
  draw();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if ($("#sign-modal").classList.contains("flex")) closeSign(); else if (writeOpen()) minimizeWrite(); else closeModals();
    closeAnnPopover();
    if (view.measure) { view.measure = null; draw(); }
    return;
  }
  // F2 liga/desliga o ditado com o editor do laudo aberto
  if (e.key === "F2" && writeOpen()) { e.preventDefault(); dictation.toggle(); return; }
  // setas também navegam com o espectro ou a comparação abertos
  if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && (modalOpen("spectrum") || modalOpen("compare")) && !e.target.closest("input, textarea, select")) {
    e.preventDefault(); setT0(view.t0 + (e.key === "ArrowRight" ? view.page : -view.page)); return;
  }
  if (e.target.closest("input, textarea, select, .ql-editor") || anyModalOpen()) return;
  if (e.key === "r" || e.key === "R") { setRuler(!view.ruler); return; }
  if (e.key === "v" || e.key === "V") { setVideo(!view.video); return; }
  if (e.key === " " && view.video) { e.preventDefault(); view.playing ? pause() : play(); return; }
  if (e.key === "ArrowRight") { e.preventDefault(); setT0(view.t0 + view.page); }
  if (e.key === "ArrowLeft") { e.preventDefault(); setT0(view.t0 - view.page); }
  const sens = [3, 5, 7, 10, 15, 20, 30, 50, 70, 100], i = sens.indexOf(view.sens);
  if (e.key === "ArrowUp" && i > 0) { e.preventDefault(); view.sens = sens[i - 1]; renderToolbar(); draw(); }
  if (e.key === "ArrowDown" && i < sens.length - 1) { e.preventDefault(); view.sens = sens[i + 1]; renderToolbar(); draw(); }
});

function setSide(open) {
  $("#side").dataset.open = open;
  $("#side-backdrop").classList.toggle("hidden", !open);
}
$("#side-open").addEventListener("click", () => setSide(true));
$("#side-backdrop").addEventListener("click", () => setSide(false));
$("#side").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b && b.id !== "tools-toggle" && !matchMedia("(min-width: 1024px)").matches) setSide(false);
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setSide(false); });

let swipe = null;
canvas.addEventListener("touchstart", (e) => { swipe = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }, { passive: true });
canvas.addEventListener("touchend", (e) => {
  const p = e.changedTouches[0], s = swipe;
  swipe = null;
  if (!s || !p) return;
  const dx = p.clientX - s.x, dy = p.clientY - s.y;
  if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) setT0(view.t0 + (dx < 0 ? view.page : -view.page));
}, { passive: true });

document.addEventListener("click", (e) => {
  const el = e.target.closest("button, [data-goto]");
  if (!el) return;
  if (el.dataset.lang) { lang = el.dataset.lang; NeuroStore.setItem("neuroopen-lang", lang); renderAll(); return; }
  if (el.dataset.nav) {
    const n = el.dataset.nav;
    setT0(n === "first" ? 0 : n === "last" ? DUR : n === "next" ? view.t0 + view.page : view.t0 - view.page);
    return;
  }
  if (el.dataset.modalOpen) { openModal(el.dataset.modalOpen); return; }
  if (el.hasAttribute("data-modal-close")) { closeModals(); return; }
  if (el.dataset.quick) { saveAnn(t(el.dataset.quick)); return; }
  if (el.dataset.action === "ann-save") { saveAnn($("#ann-input").value); return; }
  if (el.dataset.action === "ann-cancel") { closeAnnPopover(); return; }
  if (el.dataset.goto !== undefined) { closeModals(); gotoEvent(+el.dataset.goto, +(el.dataset.dur || 0)); return; }
  if (el.dataset.delAnn) {
    doctorAnn = doctorAnn.filter((a) => String(a.id) !== el.dataset.delAnn);
    saveDoctorAnn();
    renderMarks(); draw(); toast(t("toast_mark_del"), "trash-2"); return;
  }
  if (el.dataset.insertOne) { insertMarks(doctorAnn.filter((a) => String(a.id) === el.dataset.insertOne)); return; }
  if (el.dataset.action === "insert-marks") { insertMarks([...doctorAnn].sort((a, b) => a.t - b.t)); return; }
  if (el.dataset.action === "write-min") { minimizeWrite(); return; }
  if (el.dataset.action === "write-close-mini") { $("#write-mini").classList.replace("flex", "hidden"); return; }
  if (el.dataset.action === "video-play") { view.playing ? pause() : play(); return; }
  if (el.dataset.action === "video-close") { setVideo(false); return; }
  if (el.dataset.action === "open-sign") { openSign(); return; }
  if (el.dataset.action === "close-sign") { closeSign(); return; }
  if (el.dataset.action === "sign") { sign(); return; }
  if (el.dataset.action === "rv-send") { openCollab("send"); return; }
  if (el.dataset.action === "collab-view") { openCollabView(el.dataset.kind); return; }
  if (el.dataset.action === "rv-return") { closeCollabView(); openCollab("return"); return; }
  if (el.dataset.action === "rv-approve") { closeCollabView(); approving = true; openSign(); return; }
  if (el.dataset.action === "op-ask") { closeCollabView(); openCollab("ask"); return; }
  if (el.dataset.opAnswer) { closeCollabView(); openCollab("answer", el.dataset.opAnswer); return; }
  if (el.dataset.action === "cm-close") { closeCollab(); return; }
  if (el.dataset.action === "cm-ok") { confirmCollab(); return; }
});
$("#collab-modal").addEventListener("mousedown", (e) => { if (e.target === e.currentTarget) closeCollab(); });
$("#collab-modal").addEventListener("input", () => { const er = $("#cm-err"); if (er) er.textContent = ""; });
$$(".modal").forEach((m) => m.addEventListener("mousedown", (e) => { if (e.target === m) (m.dataset.modal === "write" ? minimizeWrite() : closeModals()); }));
$("#sign-modal").addEventListener("mousedown", (e) => { if (e.target === e.currentTarget) closeSign(); });
// fechar popover ao clicar fora
document.addEventListener("mousedown", (e) => {
  if (!$("#ann-pop").classList.contains("hidden") && !e.target.closest("#ann-pop") && e.target !== canvas) closeAnnPopover();
});

/* ========================= Registro em uso: troca de modelo, carga do EDF e arquivo avulso ========================= */
function useModel(m) {
  MODEL = m; FS = m.fs; DUR = m.dur; NS = m.ns; EEG = m.eeg; ACH = m.ach; TOPO = m.topo;
  IDX = m.idx; SIG = m.sig; HV = m.hv || null; IPS = m.ips || null;
  MONTAGES = buildMontages(m);
  TECH_ANN = m.events;
  DF = FS / NFFT;
  // filtros e montagem compatíveis com a amostragem e os canais do arquivo
  if (!lpOptions().includes(view.lp)) view.lp = Math.max(...lpOptions());
  if (!notchOk()) view.notch = false;
  if (!MONTAGES[view.montage]) view.montage = m.defaultMontage;
  view.t0 = Math.max(0, Math.min(view.t0, DUR - view.page)); view.cursor = null; view.measure = null;
  segCache.key = ""; specCache = { key: "" }; tlKey = ""; flash = null;
  if (spec.ch !== "avg" && !ACH.includes(spec.ch)) spec.ch = "avg";
  prevExams = m.ready ? previousExams() : [];
  cmp.id = prevExams[0]?.id || null;
  IMP = m.kind === "synth" ? synthImpedance() : null;
  if (m.ready && !m.adhoc) examRecInfo = m.kind === "edf"
    ? { dur: fmtDur(m.dur), ch: m.shownNames.length, fs: fmtNum(m.fs, m.fs % 1 ? 1 : 0), fmt: m.rec.format } : null;
  for (const h of HOOKS.model) h(m);
}

// painel sobre o traçado: carregando (com %), falha com seleção manual do arquivo, ou nada
function showOverlay(html) {
  const o = $("#edf-overlay");
  o.innerHTML = html || ""; o.classList.toggle("hidden", !html); o.classList.toggle("flex", !!html);
  lucide.createIcons();
}
function showLoading(msg, frac) {
  const pct = frac == null ? null : Math.round(frac * 100);
  if ($("#edf-prog")) {   // só atualiza o texto e a barra (evita refazer o painel a cada pedaço baixado)
    $("#edf-msg").textContent = msg;
    $("#edf-pct").textContent = pct == null ? "" : `${pct}%`;
    $("#edf-prog").style.width = `${pct ?? 100}%`;
    $("#edf-prog").classList.toggle("animate-pulse", pct == null);
    return;
  }
  showOverlay(`
    <div class="w-full max-w-sm text-center">
      <i data-lucide="loader-circle" class="mx-auto h-6 w-6 animate-spin text-primary"></i>
      <p id="edf-msg" class="mt-3 text-sm font-medium">${esc(msg)}</p>
      <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-muted"><div id="edf-prog" class="h-full rounded-full bg-primary transition-[width]" style="width:${pct ?? 100}%"></div></div>
      <p id="edf-pct" class="mt-1.5 font-mono text-xs tabular-nums text-muted-foreground">${pct == null ? "" : pct + "%"}</p>
    </div>`);
}
function showFallback(err) {
  const isFile = location.protocol === "file:" || err instanceof TypeError;
  const reason = isFile ? t("edf_fail_file") : t("edf_fail_http", { file: exam.edf, err: err?.message || String(err) });
  showOverlay(`
    <div class="w-full max-w-lg rounded-xl border border-border bg-card p-6 text-left shadow-sm">
      <div class="flex items-start gap-3">
        <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300"><i data-lucide="file-warning" class="h-5 w-5"></i></span>
        <div class="min-w-0">
          <h3 class="text-base font-semibold">${t("edf_fail_title")}</h3>
          <p class="mt-1 text-sm leading-relaxed text-muted-foreground">${esc(reason)}</p>
        </div>
      </div>
      <dl class="mt-4 rounded-md bg-muted/70 px-3 py-2 text-xs">
        <dt class="text-muted-foreground">${t("edf_expected")}</dt>
        <dd class="mt-0.5 break-all font-mono">${esc(exam.edf)}${exam.edfAnnotations ? `<br>${esc(exam.edfAnnotations)}` : ""}</dd>
      </dl>
      <label id="edf-pick-btn" class="btn btn-primary mt-4 w-full cursor-pointer"><i data-lucide="folder-open" class="h-4 w-4"></i>${t("edf_pick")}
        <input id="edf-pick" type="file" accept=".edf,.EDF,.rec" multiple class="hidden" />
      </label>
      ${exam.edfAnnotations ? `<p class="mt-2 text-xs text-muted-foreground">${esc(t("edf_pick_hyp", { file: fileName(exam.edfAnnotations) }))}</p>` : ""}
      <p id="edf-pick-err" class="field-error"></p>
    </div>`);
  $("#edf-pick").addEventListener("change", (e) => openFiles([...e.target.files], false));
}

// depois que o registro muda: tela, eventos e painéis
function afterModel() {
  showOverlay(""); renderAll();
  if (!$("#ai-pane").classList.contains("hidden")) renderAiPane();
}

// exame com EDF: baixa o sinal (e o hipnograma, se houver) com progresso
let lastLoadErr = null;
async function loadExamEdf() {
  useModel(LOADING_MODEL); renderAll();
  const file = fileName(exam.edf);
  let last = 0;
  // aberto direto do disco: o navegador bloqueia o fetch, então já mostra a seleção manual
  if (location.protocol === "file:") { lastLoadErr = new TypeError("file://"); showFallback(lastLoadErr); return false; }
  showLoading(t("edf_loading", { file }), 0);
  try {
    const rec = await NeuroEDF.load(exam.edf, (f) => {
      const now = performance.now(); if (now - last < 60 && f < 1) return; last = now;
      showLoading(f < 1 ? t("edf_loading", { file }) : t("edf_parsing"), f);
    });
    let hyp = null;
    if (exam.edfAnnotations) {
      showLoading(t("edf_loading_hyp"), null);
      try { hyp = await NeuroEDF.load(exam.edfAnnotations); } catch (e) { console.warn("[NeuroOpen] hipnograma não carregado", e); }
    }
    const t0 = performance.now();
    const m = edfModel(rec, hyp, { file, examRec: exam });
    console.info(`[NeuroOpen] EDF ${file}: ${(rec.bytes / 1048576).toFixed(1)} MB · download ${rec.downloadMs} ms · parse ${rec.parseMs} ms · modelo ${Math.round(performance.now() - t0)} ms`);
    useModel(m); afterModel();
    return true;
  } catch (err) {
    console.warn("[NeuroOpen] falha ao carregar o EDF", err);
    lastLoadErr = err;
    showFallback(err);
    return false;
  }
}

// arquivos escolhidos pelo usuário: o que tem sinal vira o registro; um arquivo só de anotações vira hipnograma
async function openFiles(files, adhoc) {
  if (!files.length) return;
  showLoading(t("edf_parsing"), null);
  await new Promise((r) => setTimeout(r, 30));
  try {
    const recs = [];
    for (const f of files) recs.push(NeuroEDF.parse(await f.arrayBuffer(), { name: f.name }));
    const sigRec = recs.find((r) => r.signals.length);
    if (!sigRec) throw new Error(t("edf_no_signal"));
    const hyp = recs.find((r) => r !== sigRec && !r.signals.length) || null;
    const m = edfModel(sigRec, hyp, { file: sigRec.name, adhoc, examRec: exam });
    console.info(`[NeuroOpen] EDF ${sigRec.name} (arquivo local): parse ${sigRec.parseMs} ms`);
    if (adhoc) {   // visualização avulsa: marcações e IA só na memória
      doctorAnn = []; aiState = { ran: false, cands: [], status: {} }; setAiPane(false);
    }
    view.t0 = 0;
    useModel(m); afterModel();
    if (adhoc) toast(t("edf_adhoc") + ": " + sigRec.name, "folder-open");
  } catch (err) {
    console.warn("[NeuroOpen] arquivo EDF inválido", err);
    const msg = t("edf_err", { err: err.message || err });
    if (MODEL?.ready) { showOverlay(""); toast(msg, "circle-alert", true); }
    else { showFallback(lastLoadErr); $("#edf-pick-err").textContent = msg; }   // continua no painel de seleção
  }
}
$("#edf-file").addEventListener("change", (e) => { openFiles([...e.target.files], true); e.target.value = ""; });

// sai do arquivo avulso e volta ao registro do exame
async function backToExam() {
  doctorAnn = JSON.parse(NeuroStore.getItem(ANN_KEY) || "[]");
  aiState = JSON.parse(NeuroStore.getItem(AI_KEY) || "null") || { ran: false, cands: [], status: {} };
  setAiPane(false); view.t0 = 0;
  if (exam.edf) await loadExamEdf(); else { useModel(synthModel()); afterModel(); }
}
document.addEventListener("click", (e) => { if (e.target.closest('[data-action="edf-back"]')) backToExam(); });

// parâmetros de desenvolvimento (?demo, ?panel, ?t…) só depois de o registro estar pronto
function devParams() {
// Ajuda para desenvolvimento: ?demo=1 preenche o laudo e abre a prévia
if (new URLSearchParams(location.search).get("demo")) {
  report.html = fromFields(TEMPLATES[lang].gen);
  doctorAnn = [{ t: 301.3, label: t("q_sw"), by: "doctor", id: 1 }, { t: 371.7, label: t("q_sw"), by: "doctor", id: 2 }];
  view.t0 = 298;
  renderAll();
  const m = new URLSearchParams(location.search).get("modal");
  if (m) openModal(m);
  if (new URLSearchParams(location.search).get("tools")) {
    setVideo(true); seekVideo(301.6);
    view.ruler = true; $("#t-ruler").dataset.on = true;
    const y = TOP + geom.rowH * 2.5;
    view.measure = { t1: 301.27, t2: 301.6, y1: y - 30, y2: y + 30, row: 2 };
    draw();
  }
}
/* Desenvolvimento: ?panel=spectrum|compare|impedance|marks|ai abre o painel direto.
   Opcionais: &t=segundos (posição do traçado), &band=delta|theta|alpha|beta e &ch=O1 (espectro),
   &mfilter=tech|doctor|ai (lista de eventos). Ex.: /viewer?id=EX-2412&as=doctor&panel=spectrum&t=0 */
{
  const q = new URLSearchParams(location.search), panel = q.get("panel");
  if (q.get("band")) spec.band = q.get("band");
  if (q.get("ch")) spec.ch = q.get("ch");
  if (q.get("mfilter")) marksFilter = q.get("mfilter");
  if (q.get("t")) setT0(+q.get("t"));
  if (panel === "ai") { setAiPane(true); if (!aiState.ran) runAi(); }
  else if (panel && panel !== "assist" && panel !== "comments") openModal(panel); // assist: aberto por vis-assist.js
}
}

// começa depois que os scripts extras (tendências, montagens, figuras) carregarem
window.addEventListener("DOMContentLoaded", () => {
  new ResizeObserver(resize).observe($("#plot"));
  $("#log-btn").addEventListener("click", () => NeuroLog.open(exam.id));
  if (exam.edf) {
    loadExamEdf().then((ok) => ok && devParams());
  } else {
    useModel(synthModel());
    renderAll();
    devParams();
  }
  NeuroData.logAction(exam.id, "opened", `${t("type_" + exam.type)} · ${exam.channels || 21} ch`);
});
