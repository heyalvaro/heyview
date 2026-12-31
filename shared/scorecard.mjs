/** Shared scorecard definition and scoring. Used by the pages and the Pages Function. */

export const AREAS = [
  'rekeying',
  'reconciliation',
  'approvals',
  'close',
  'reporting',
  'knowledge',
];

export const QUESTIONS = [
  {
    id: 'role',
    area: 'context',
    type: 'single',
    en: 'What is your role?',
    es: '¿Cuál es tu rol?',
    options: [
      { id: 'owner', en: 'Owner or founder', es: 'Dueño o fundador' },
      { id: 'cfo', en: 'CFO or finance lead', es: 'CFO o líder de finanzas' },
      { id: 'controller', en: 'Controller', es: 'Controller' },
      { id: 'ops', en: 'Finance or operations lead', es: 'Líder de finanzas u operaciones' },
      { id: 'other', en: 'Another role', es: 'Otro rol' },
    ],
  },
  {
    id: 'companySize',
    area: 'context',
    type: 'single',
    en: 'How many people work at the company?',
    es: '¿Cuántas personas trabajan en la empresa?',
    options: [
      { id: '1-10', en: '1 to 10', es: '1 a 10' },
      { id: '11-50', en: '11 to 50', es: '11 a 50' },
      { id: '51-200', en: '51 to 200', es: '51 a 200' },
      { id: '201+', en: 'More than 200', es: 'Más de 200' },
    ],
  },
  {
    id: 'teamSize',
    area: 'context',
    type: 'single',
    en: 'How many people work in finance or accounting?',
    es: '¿Cuántas personas trabajan en finanzas o contabilidad?',
    options: [
      { id: '1', en: '1 person', es: '1 persona' },
      { id: '2-3', en: '2 to 3', es: '2 a 3' },
      { id: '4-8', en: '4 to 8', es: '4 a 8' },
      { id: '9+', en: '9 or more', es: '9 o más' },
    ],
  },
  {
    id: 'systems',
    area: 'context',
    type: 'multi',
    en: 'Which systems does the finance team use today?',
    es: '¿Qué sistemas usa hoy el equipo de finanzas?',
    options: [
      { id: 'm365', en: 'Microsoft 365', es: 'Microsoft 365' },
      { id: 'erp', en: 'An ERP', es: 'Un ERP' },
      { id: 'accounting', en: 'Accounting software', es: 'Software contable' },
      { id: 'sheets', en: 'Spreadsheets', es: 'Hojas de cálculo' },
      { id: 'other', en: 'Other tools', es: 'Otras herramientas' },
    ],
  },
  {
    id: 'rekeying',
    area: 'rekeying',
    type: 'single',
    en: 'How often does someone copy the same invoice, customer, or payment data from one system into another?',
    es: '¿Con qué frecuencia alguien copia la misma factura, el mismo cliente o el mismo pago de un sistema a otro?',
    options: [
      { id: 'rare', score: 100, en: 'Rarely. The systems already share the data.', es: 'Casi nunca. Los sistemas ya comparten los datos.' },
      { id: 'monthly', score: 70, en: 'A few times a month', es: 'Algunas veces al mes' },
      { id: 'weekly', score: 40, en: 'Every week', es: 'Cada semana' },
      { id: 'daily', score: 15, en: 'Most days', es: 'Casi todos los días' },
    ],
  },
  {
    id: 'rekeyingBridge',
    area: 'rekeying',
    type: 'single',
    en: 'When data moves between systems, what usually sits in the middle?',
    es: 'Cuando los datos pasan de un sistema a otro, ¿qué suele quedar en medio?',
    options: [
      { id: 'direct', score: 100, en: 'A direct connection or import', es: 'Una conexión directa o una importación' },
      { id: 'excel', score: 45, en: 'Excel or another spreadsheet', es: 'Excel u otra hoja de cálculo' },
      { id: 'manual', score: 20, en: 'Someone retypes it', es: 'Alguien lo vuelve a digitar' },
      { id: 'mixed', score: 55, en: 'It depends on the process', es: 'Depende del proceso' },
    ],
  },
  {
    id: 'reconciliation',
    area: 'reconciliation',
    type: 'single',
    en: 'How does the team reconcile bank statements and accounting entries?',
    es: '¿Cómo concilia el equipo los estados de cuenta del banco y los registros contables?',
    options: [
      { id: 'system', score: 100, en: 'Mostly inside the accounting system', es: 'Casi todo dentro del sistema contable' },
      { id: 'partial', score: 60, en: 'The system helps, then someone checks by hand', es: 'El sistema ayuda y luego alguien revisa a mano' },
      { id: 'sheets', score: 30, en: 'Exports into a spreadsheet, then a row by row match', es: 'Se exporta a una hoja de cálculo y se cruza fila por fila' },
      { id: 'manual', score: 10, en: 'Almost entirely by hand', es: 'Casi todo a mano' },
    ],
  },
  {
    id: 'reconcileTime',
    area: 'reconciliation',
    type: 'single',
    en: 'How long does a typical reconciliation take?',
    es: '¿Cuánto toma una conciliación típica?',
    options: [
      { id: 'hours', score: 90, en: 'A few hours', es: 'Unas pocas horas' },
      { id: 'day', score: 60, en: 'About a day', es: 'Alrededor de un día' },
      { id: 'days', score: 30, en: 'Several days', es: 'Varios días' },
      { id: 'unknown', score: 45, en: 'We do not track it', es: 'No lo medimos' },
    ],
  },
  {
    id: 'approvals',
    area: 'approvals',
    type: 'single',
    en: 'Where do purchase or payment approvals usually happen?',
    es: '¿Dónde suelen ocurrir las aprobaciones de compras o pagos?',
    options: [
      { id: 'system', score: 100, en: 'In a system with a clear record', es: 'En un sistema con un registro claro' },
      { id: 'mixed', score: 55, en: 'Some in a system, some in email or chat', es: 'Algunas en un sistema y otras en correo o chat' },
      { id: 'email', score: 25, en: 'Mostly in email', es: 'Sobre todo en el correo' },
      { id: 'verbal', score: 10, en: 'Often verbally or in chat, with little record', es: 'Muchas veces de palabra o por chat, con poco registro' },
    ],
  },
  {
    id: 'approvalTrail',
    area: 'approvals',
    type: 'single',
    en: 'If you needed proof of who approved a payment last month, how hard would that be?',
    es: 'Si necesitaras prueba de quién aprobó un pago el mes pasado, ¿qué tan difícil sería?',
    options: [
      { id: 'easy', score: 100, en: 'Easy. The record is in one place.', es: 'Fácil. El registro está en un solo lugar.' },
      { id: 'search', score: 50, en: 'Possible, but it means searching old threads', es: 'Se puede, pero implica buscar en hilos viejos' },
      { id: 'hard', score: 20, en: 'Hard. We would have to ask around.', es: 'Difícil. Habría que preguntar a varias personas.' },
    ],
  },
  {
    id: 'closeLength',
    area: 'close',
    type: 'single',
    en: 'How long does the month-end close usually take?',
    es: '¿Cuánto suele tomar el cierre de mes?',
    options: [
      { id: '3', score: 95, en: 'About 3 days or less', es: 'Unos 3 días o menos' },
      { id: '5', score: 70, en: 'About 4 to 6 days', es: 'Unos 4 a 6 días' },
      { id: '10', score: 40, en: 'About 7 to 10 days', es: 'Unos 7 a 10 días' },
      { id: 'more', score: 15, en: 'More than 10 days', es: 'Más de 10 días' },
    ],
  },
  {
    id: 'closeWait',
    area: 'close',
    type: 'single',
    en: 'During the close, how often do people wait on one file or one department before they can start?',
    es: 'Durante el cierre, ¿con qué frecuencia alguien espera un archivo o a otro departamento para poder empezar?',
    options: [
      { id: 'rare', score: 95, en: 'Rarely', es: 'Casi nunca' },
      { id: 'sometimes', score: 55, en: 'Sometimes', es: 'A veces' },
      { id: 'often', score: 25, en: 'Often. Work piles up in the last days.', es: 'Seguido. El trabajo se acumula en los últimos días.' },
    ],
  },
  {
    id: 'reporting',
    area: 'reporting',
    type: 'single',
    en: 'How are monthly management reports prepared?',
    es: '¿Cómo se preparan los reportes mensuales para gerencia?',
    options: [
      { id: 'live', score: 100, en: 'They come from a system or dashboard', es: 'Salen de un sistema o un dashboard' },
      { id: 'partial', score: 60, en: 'A mix of system exports and some cleanup', es: 'Una mezcla de exportaciones y algo de limpieza' },
      { id: 'rebuild', score: 20, en: 'Someone exports, cleans, and pastes the same report by hand', es: 'Alguien exporta, limpia y pega el mismo reporte a mano' },
    ],
  },
  {
    id: 'knowledge',
    area: 'knowledge',
    type: 'single',
    en: 'If the person who runs a key finance process is away, what happens?',
    es: 'Si la persona que lleva un proceso clave de finanzas no está, ¿qué pasa?',
    options: [
      { id: 'documented', score: 100, en: 'Someone else can follow the documented steps', es: 'Otra persona puede seguir los pasos documentados' },
      { id: 'slow', score: 50, en: 'The work continues, but more slowly', es: 'El trabajo sigue, pero más lento' },
      { id: 'stuck', score: 15, en: 'The process slows down or stops until they return', es: 'El proceso se vuelve lento o se detiene hasta que regresa' },
    ],
  },
  {
    id: 'timeSink',
    area: 'context',
    type: 'single',
    en: 'Which finance task takes the team the most time right now?',
    es: '¿Qué tarea de finanzas le toma más tiempo al equipo ahora mismo?',
    options: [
      { id: 'rekeying', en: 'Copying data between systems', es: 'Copiar datos entre sistemas' },
      { id: 'reconciliation', en: 'Reconciliations', es: 'Conciliaciones' },
      { id: 'approvals', en: 'Chasing approvals', es: 'Perseguir aprobaciones' },
      { id: 'close', en: 'Month-end close', es: 'Cierre de mes' },
      { id: 'reporting', en: 'Rebuilding reports', es: 'Rehacer reportes' },
      { id: 'knowledge', en: 'Work that only one person knows how to do', es: 'Trabajo que solo una persona sabe hacer' },
    ],
  },
];

export const AREA_LABELS = {
  rekeying: { en: 'Re-keying between systems', es: 'Digitar datos entre sistemas' },
  reconciliation: { en: 'Spreadsheet reconciliations', es: 'Conciliaciones en hojas de cálculo' },
  approvals: { en: 'Approvals in email', es: 'Aprobaciones en el correo' },
  close: { en: 'Month-end close', es: 'Cierre de mes' },
  reporting: { en: 'Reports rebuilt by hand', es: 'Reportes rehechos a mano' },
  knowledge: { en: 'Knowledge held by one person', es: 'Conocimiento en una sola persona' },
};

export function bandFor(score) {
  if (score >= 75) return 'ready';
  if (score >= 50) return 'diagnostic';
  return 'manual';
}

export const BANDS = {
  ready: {
    en: { name: 'Stronger foundation', summary: 'Several finance processes already have a clear path. A diagnostic can still show which remaining manual steps are worth automating first.' },
    es: { name: 'Base más sólida', summary: 'Varios procesos de finanzas ya tienen un camino claro. Un diagnóstico todavía puede mostrar qué pasos manuales conviene automatizar primero.' },
  },
  diagnostic: {
    en: { name: 'Diagnostic recommended', summary: 'The team is carrying a mix of system work and manual follow-up. A Finance Process Diagnostic can rank what to automate first.' },
    es: { name: 'Diagnóstico recomendado', summary: 'El equipo combina trabajo en sistemas con seguimiento manual. Un Diagnóstico de procesos financieros puede ordenar qué automatizar primero.' },
  },
  manual: {
    en: { name: 'High manual load', summary: 'A large share of the finance work still depends on copying, checking, or waiting. Start with a written diagnostic before buying another tool.' },
    es: { name: 'Carga manual alta', summary: 'Una parte grande del trabajo de finanzas todavía depende de copiar, revisar o esperar. Conviene empezar con un diagnóstico por escrito antes de comprar otra herramienta.' },
  },
};

function optionScore(question, answer) {
  if (question.type === 'multi') return null;
  const option = question.options.find((item) => item.id === answer);
  return typeof option?.score === 'number' ? option.score : null;
}

export function scoreAnswers(answers) {
  const areaScores = {};
  for (const area of AREAS) {
    const values = QUESTIONS.filter((q) => q.area === area)
      .map((q) => optionScore(q, answers[q.id]))
      .filter((value) => typeof value === 'number');
    areaScores[area] = values.length
      ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length)
      : 0;
  }
  const overall = Math.round(
    AREAS.reduce((sum, area) => sum + areaScores[area], 0) / AREAS.length,
  );
  return { areaScores, overall, band: bandFor(overall) };
}

export function validateAnswers(answers) {
  if (!answers || typeof answers !== 'object') return 'Missing answers';
  for (const question of QUESTIONS) {
    const value = answers[question.id];
    if (question.type === 'multi') {
      if (!Array.isArray(value) || value.length === 0) return `Missing ${question.id}`;
      if (value.some((id) => !question.options.some((option) => option.id === id))) {
        return `Invalid ${question.id}`;
      }
    } else if (!question.options.some((option) => option.id === value)) {
      return `Invalid ${question.id}`;
    }
  }
  return null;
}

export function labelFor(questionId, answer, locale) {
  const question = QUESTIONS.find((item) => item.id === questionId);
  if (!question) return String(answer ?? '');
  if (Array.isArray(answer)) {
    return answer
      .map((id) => question.options.find((option) => option.id === id)?.[locale] || id)
      .join(', ');
  }
  return question.options.find((option) => option.id === answer)?.[locale] || String(answer ?? '');
}
