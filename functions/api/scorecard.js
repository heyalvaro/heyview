import {
  AREAS,
  AREA_LABELS,
  BANDS,
  QUESTIONS,
  labelFor,
  scoreAnswers,
  validateAnswers,
} from '../../shared/scorecard.mjs';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}

function clean(value, max = 200) {
  return String(value ?? '').trim().slice(0, max);
}

function templatedReport({ locale, name, company, answers, scores }) {
  const es = locale === 'es';
  const band = BANDS[scores.band][es ? 'es' : 'en'];
  const lines = [];
  lines.push(es ? `Hola ${name},` : `Hi ${name},`);
  lines.push('');
  lines.push(
    es
      ? `Este es el resultado del Automation Readiness Scorecard para ${company}.`
      : `This is the Automation Readiness Scorecard result for ${company}.`,
  );
  lines.push('');
  lines.push(es ? `Puntaje general: ${scores.overall} de 100.` : `Overall score: ${scores.overall} out of 100.`);
  lines.push(es ? `Banda: ${band.name}.` : `Band: ${band.name}.`);
  lines.push(band.summary);
  lines.push('');
  lines.push(es ? 'Puntaje por área:' : 'Score by area:');
  for (const area of AREAS) {
    const label = AREA_LABELS[area][es ? 'es' : 'en'];
    lines.push(`- ${label}: ${scores.areaScores[area]}`);
  }
  lines.push('');
  lines.push(es ? 'Lo que respondiste:' : 'What you told us:');
  for (const question of QUESTIONS) {
    lines.push(`- ${question[es ? 'es' : 'en']} ${labelFor(question.id, answers[question.id], es ? 'es' : 'en')}`);
  }
  lines.push('');
  const weakest = [...AREAS].sort((a, b) => scores.areaScores[a] - scores.areaScores[b]).slice(0, 3);
  lines.push(
    es
      ? `Las áreas con más trabajo manual en estas respuestas son: ${weakest.map((area) => AREA_LABELS[area].es).join(', ')}.`
      : `The areas with the most manual work in these answers are: ${weakest.map((area) => AREA_LABELS[area].en).join(', ')}.`,
  );
  lines.push(
    es
      ? 'El siguiente paso útil es un Diagnóstico de procesos financieros: revisamos cómo trabaja el equipo, seguimos una transacción de punta a punta y entregamos un plan por escrito con los procesos que conviene automatizar primero.'
      : 'The useful next step is a Finance Process Diagnostic: we review how the team works, follow one transaction from start to finish, and deliver a written plan of the processes worth automating first.',
  );
  lines.push('');
  lines.push(
    es
      ? 'Si quieres revisarlo con nosotros, agenda una conversación: https://cal.com/heyview/discovery'
      : 'If you want to review it with us, book a conversation: https://cal.com/heyview/discovery',
  );
  lines.push('');
  lines.push('HeyView');
  return lines.join('\n');
}

async function generateReport(env, payload) {
  const fallback = templatedReport(payload);
  if (!env.LLM_API_KEY) return { report: fallback, source: 'template' };

  const locale = payload.locale === 'es' ? 'Spanish' : 'English';
  const prompt = [
    `Write a practical ${locale} analysis for a finance lead.`,
    'Use only the answers and scores provided. Do not invent statistics, savings, or benchmarks.',
    'Do not use em dashes.',
    'Do not mention prices.',
    'Recommend HeyView\'s Finance Process Diagnostic.',
    'End with a call to book a conversation at https://cal.com/heyview/discovery.',
    'Keep it under 450 words.',
    JSON.stringify({
      name: payload.name,
      company: payload.company,
      scores: payload.scores,
      answers: payload.answers,
    }),
  ].join('\n');

  try {
    const url = env.LLM_API_URL || 'https://api.openai.com/v1/chat/completions';
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        authorization: `Bearer ${env.LLM_API_KEY}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: env.LLM_MODEL || 'gpt-4o-mini',
        temperature: 0.3,
        messages: [
          { role: 'system', content: 'You write clear operational analysis. No hype. No em dashes.' },
          { role: 'user', content: prompt },
        ],
      }),
    });
    if (!response.ok) return { report: fallback, source: 'template' };
    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content?.trim();
    if (!text) return { report: fallback, source: 'template' };
    return { report: text.replaceAll('—', ', '), source: 'llm' };
  } catch {
    return { report: fallback, source: 'template' };
  }
}

async function sendEmail(env, message) {
  if (!env.RESEND_API_KEY || !env.SCORECARD_FROM_EMAIL) return { sent: false, reason: 'email-not-configured' };
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${env.RESEND_API_KEY}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from: env.SCORECARD_FROM_EMAIL,
      to: [message.to],
      subject: message.subject,
      text: message.text,
    }),
  });
  if (!response.ok) return { sent: false, reason: `email-failed-${response.status}` };
  return { sent: true };
}

async function verifyTurnstile(env, token, ip) {
  if (!env.TURNSTILE_SECRET_KEY) return true;
  if (!token) return false;
  const body = new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: token });
  if (ip) body.set('remoteip', ip);
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body,
  });
  const data = await response.json();
  return Boolean(data.success);
}

export async function onRequestGet({ env }) {
  return json({
    turnstileSiteKey: env.PUBLIC_TURNSTILE_SITE_KEY || '',
  });
}

export async function onRequestPost({ request, env }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid JSON' }, 400);
  }

  if (clean(body.website, 200)) {
    return json({ ok: true, ignored: true });
  }

  const locale = body.locale === 'es' ? 'es' : 'en';
  const name = clean(body.name, 120);
  const email = clean(body.email, 180).toLowerCase();
  const company = clean(body.company, 160);
  const consent = body.consent === true;
  const answers = body.answers;

  if (!name || !company || !EMAIL_RE.test(email) || !consent) {
    return json({ error: 'Missing contact details or consent' }, 400);
  }
  const answerError = validateAnswers(answers);
  if (answerError) return json({ error: answerError }, 400);

  const ip = request.headers.get('cf-connecting-ip') || '';
  const turnstileOk = await verifyTurnstile(env, body.turnstileToken, ip);
  if (!turnstileOk) return json({ error: 'Spam check failed' }, 400);

  const scores = scoreAnswers(answers);
  const { report, source } = await generateReport(env, { locale, name, company, answers, scores });

  const submission = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    locale,
    name,
    email,
    company,
    consent,
    answers,
    scores,
    reportSource: source,
    report,
  };

  let stored = false;
  if (env.SCORECARD_KV) {
    await env.SCORECARD_KV.put(`submission:${submission.createdAt}:${submission.id}`, JSON.stringify(submission));
    stored = true;
  } else {
    console.log('scorecard-submission', JSON.stringify(submission));
  }

  const leadSubject = locale === 'es'
    ? 'Tu resultado del Automation Readiness Scorecard'
    : 'Your Automation Readiness Scorecard result';
  const leadMail = await sendEmail(env, { to: email, subject: leadSubject, text: report });

  let ownerMail = { sent: false, reason: 'owner-email-not-configured' };
  if (env.SCORECARD_OWNER_EMAIL) {
    ownerMail = await sendEmail(env, {
      to: env.SCORECARD_OWNER_EMAIL,
      subject: `Scorecard: ${company} (${scores.overall})`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company}`,
        `Locale: ${locale}`,
        `Score: ${scores.overall} (${scores.band})`,
        `Stored in KV: ${stored ? 'yes' : 'no'}`,
        `Report source: ${source}`,
        '',
        report,
      ].join('\n'),
    });
  }

  const band = BANDS[scores.band][locale];
  return json({
    ok: true,
    id: submission.id,
    scores,
    band,
    stored,
    reportSource: source,
    emailed: leadMail.sent,
    ownerNotified: ownerMail.sent,
    onScreenReport: report,
  });
}
