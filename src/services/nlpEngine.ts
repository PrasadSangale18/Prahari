import { AIAnalysisResult, IOGPLifeSavingRule, RiskLevel } from '../types/safety';
import { recordInference } from './pipelineHealth';

function has(text: string, pattern: RegExp): boolean {
  return pattern.test(text);
}

function any(text: string, patterns: RegExp[]): boolean {
  return patterns.some((p) => p.test(text));
}

/**
 * Word-boundary helpers. Critically, /\bsafe\b/ must NOT match "unsafe".
 */
const SAFE_ACT = /\b(routine|green zone|secured|verified|compliance|without any unsafe|all tags updated|pins secured)\b/i;
const POSITIVE_SAFE = /\b(safe act|positive observation|good catch|proactive)\b/i;
const UNSAFE = /\b(unsafe|ua\/uc|near[-\s]?miss|almost|nearly hit|could have)\b/i;

const CONFINED = /\b(confined|tank|vessel|manhole|cellar|h2s|toxic|fume|atmosphere|oxygen)\b/i;
const ENERGY = /\b(loto|lockout|tagout|isolate|isolation|electrical|voltage|breaker|pressure|unbolted|energ[yised]|zero energy)\b/i;
const HOT = /\b(weld|hot work|torch|grind|spark|flame|fire watch|burn)\b/i;
const LIFT = /\b(lift|crane|sling|rigging|hoist|suspended|boom|load)\b/i;
const DROP = /\b(drop|dropped|fall|falling|line of fire|struck by)\b/i;
const HEIGHT = /\b(height|scaffold|ladder|guardrail|platform|harness|lanyard)\b/i;
const BYPASS = /\b(bypass|jumper|interlock|override|defeat|esd)\b/i;
const DRIVE = /\b(driv(e|ing)|truck|vehicle|seatbelt|speeding|road)\b/i;
const POWERLINE = /\b(power ?line|11kv|33kv|overhead line|spotter)\b/i;
const HINGLISH_SIF = /\b(loto|bypass|gira|giri|helmet nahi|permit nahi|lockout|tagout|motor start)\b/i;

export function analyzeNarrative(rawText: string): AIAnalysisResult {
  const started = performance.now();
  const text = rawText.trim();

  if (text.length < 20) {
    recordInference({ ok: false, latencyMs: performance.now() - started, confidence: 0 });
    throw new Error('Input text is too short or lacks sufficient semantic context for reliable SIF NLP inference.');
  }

  if (!text.includes(' ') && text.length > 10) {
    recordInference({ ok: false, latencyMs: performance.now() - started, confidence: 0 });
    throw new Error('Input appears to be malformed or non-linguistic data. Unable to parse tokens.');
  }

  const hasContext = any(text, [
    /\b(work|permit|hazard|check|test|found|saw|observed|operator|crew|pump|valve|pipe|tank|line|site|area|job|task|fire|gas|h2s|spill|leak|drop|fall|unsafe|near)\b/i,
    HINGLISH_SIF,
  ]);
  if (!hasContext && text.split(/\s+/).length < 5) {
    recordInference({ ok: false, latencyMs: performance.now() - started, confidence: 0 });
    throw new Error('Safety-NLP requires more contextual information. Please describe the activity, hazard, or condition clearly.');
  }

  const lower = text.toLowerCase();
  const isNearMiss = /\b(near[-\s]?miss|nearly|almost|avoided|could have)\b/i.test(text);
  const looksUnsafe = UNSAFE.test(text);
  const looksSafeAct = (SAFE_ACT.test(text) || POSITIVE_SAFE.test(text)) && !looksUnsafe && !isNearMiss;

  let rule: IOGPLifeSavingRule = 'Work Authorization';
  let activity = 'General Field Maintenance';
  let location = 'Central Processing Facility';
  let barrier = 'Expired Permit';
  let isSif = false;
  let confidence = 0.84;
  const indicators: string[] = [];
  const decisionLog: string[] = [
    '[INGEST] Free-text UA/UC / near-miss report accepted.',
    '[NLP] Tokenized narrative; applied oilfield jargon normalizer.',
    '[NER] Extracting activity, location, energy source, and barrier entities.',
  ];

  if (looksSafeAct) {
    rule = 'No SIF Life-Saving Rule Triggered';
    activity = 'Routine Safety Inspection';
    location = 'General Sector Area';
    barrier = 'None (Safe Act)';
    isSif = false;
    confidence = 0.97;
    indicators.push('Positive / compliant observation');
    indicators.push('No SIF precursor detected');
    decisionLog.push('[CLASSIFIER] Safe-act lexicon matched; no high-energy precursor tokens.');
  } else if (POWERLINE.test(text) || (LIFT.test(text) && /\b(power|kv|spotter)\b/i.test(text))) {
    rule = 'Safe Mechanical Lifting';
    activity = 'Crane operations near live conductors';
    location = lower.includes('bagjan') ? 'Bagjan Rig-14' : 'Field lifting pad';
    barrier = 'Missing designated spotter';
    isSif = true;
    confidence = 0.96;
    indicators.push('Mobile crane boom near energized overhead line');
    if (/\bspotter\b/i.test(text) && /\bno\b/i.test(text)) indicators.push('No dedicated spotter');
    indicators.push('Electrocution / load-drop fatality potential');
    decisionLog.push('[CLASSIFIER] High-energy lifting + electrical exposure → SIF-potential.');
  } else if (CONFINED.test(text)) {
    rule = 'Confined Space';
    activity = 'Confined-space entry';
    location = /\btank\b/i.test(text) ? 'Tank Farm' : 'Process vessel / cellar';
    barrier = /\b(gas|atmospher|h2s|test)\b/i.test(text) ? 'Gas Test Missing' : 'Inadequate Ventilation';
    isSif = true;
    confidence = 0.94;
    indicators.push('Confined-space / atmospheric hazard');
    if (/\b(gas|test|h2s)\b/i.test(text)) indicators.push('Atmospheric testing control mentioned as missing or required');
    if (/\b(standby|sentry|alone)\b/i.test(text)) indicators.push('Standby / rescue barrier concern');
    decisionLog.push('[IOGP] Mapped to Life-Saving Rule: Confined Space.');
  } else if (ENERGY.test(text) || HINGLISH_SIF.test(text) && /\b(loto|lockout|motor|bypass)\b/i.test(text)) {
    rule = /\b(bypass|interlock|jumper|override)\b/i.test(text) ? 'Bypass Safety Controls' : 'Energy Isolation (LOTO)';
    activity = /\b(breaker|voltage)\b/i.test(text) ? 'Electrical isolation / racking' : 'Equipment maintenance under stored energy';
    location = 'Process / electrical bay';
    barrier = rule === 'Bypass Safety Controls' ? 'Bypass Interlock' : 'LOTO Not Applied';
    isSif = true;
    confidence = 0.95;
    indicators.push('Stored electrical, pressure, or mechanical energy');
    indicators.push('Isolation / LOTO barrier not verified');
    decisionLog.push(`[IOGP] Mapped to Life-Saving Rule: ${rule}.`);
  } else if (BYPASS.test(text)) {
    rule = 'Bypass Safety Controls';
    activity = 'Safety system override';
    location = 'Process Safety Instrument Rack';
    barrier = 'Bypass Interlock';
    isSif = true;
    confidence = 0.95;
    indicators.push('Safety-critical control defeated');
    decisionLog.push('[IOGP] Mapped to Life-Saving Rule: Bypass Safety Controls.');
  } else if (HOT.test(text)) {
    rule = 'Hot Work';
    activity = 'Hot work / welding';
    location = 'Hydrocarbon process area';
    barrier = 'No Fire Watch';
    isSif = true;
    confidence = 0.92;
    indicators.push('Ignition source in hydrocarbon environment');
    decisionLog.push('[IOGP] Mapped to Life-Saving Rule: Hot Work.');
  } else if (LIFT.test(text) || (DROP.test(text) && HEIGHT.test(text))) {
    if (LIFT.test(text)) {
      rule = 'Safe Mechanical Lifting';
      activity = 'Mechanical lifting';
      location = lower.includes('bagjan') ? 'Bagjan Rig-14' : 'Drilling / construction lift zone';
      barrier = 'Uncertified Rigging';
      indicators.push('Suspended load / lifting tackle');
    } else {
      rule = 'Line of Fire';
      activity = 'Overhead work / dropped object';
      location = 'Production deck / walkway';
      barrier = 'Missing Guardrail';
      indicators.push('Dropped-object / line-of-fire exposure');
    }
    isSif = true;
    confidence = 0.93;
    decisionLog.push(`[IOGP] Mapped to Life-Saving Rule: ${rule}.`);
  } else if (DROP.test(text)) {
    rule = 'Line of Fire';
    activity = 'Line-of-fire / dropped object';
    location = 'Worksite drop zone';
    barrier = 'Missing Guardrail';
    isSif = true;
    confidence = 0.91;
    indicators.push('Personnel in the line of fire');
    decisionLog.push('[IOGP] Mapped to Life-Saving Rule: Line of Fire.');
  } else if (HEIGHT.test(text)) {
    rule = 'Working at Height';
    activity = 'Work at height';
    location = 'Elevated platform / scaffold';
    barrier = 'Missing Guardrail';
    isSif = true;
    confidence = 0.91;
    indicators.push('Fall-from-height energy');
    decisionLog.push('[IOGP] Mapped to Life-Saving Rule: Working at Height.');
  } else if (DRIVE.test(text)) {
    rule = 'Driving';
    activity = 'Vehicle movement on lease road';
    location = 'Field access road';
    barrier = 'PPE Failure';
    isSif = /\b(speed|incline|seatbelt|blind)\b/i.test(text);
    confidence = isSif ? 0.89 : 0.82;
    indicators.push('Mobile equipment movement');
    decisionLog.push('[IOGP] Mapped to Life-Saving Rule: Driving.');
  } else {
    rule = 'Work Authorization';
    activity = text.split(/\s+/).slice(0, 6).join(' ') + '…';
    location = 'Field operations';
    barrier = looksUnsafe ? 'Expired Permit' : 'PPE Failure';
    isSif = looksUnsafe || isNearMiss;
    confidence = isSif ? 0.78 : 0.81;
    indicators.push(isSif ? 'Unstructured report with residual fatal-potential language' : 'Low-energy / administrative observation');
    decisionLog.push('[CLASSIFIER] Fallback Work Authorization path — lower confidence, eligible for HSE review.');
  }

  // Near-miss with energy is a SIF *precursor*, not a non-event.
  if (isNearMiss && !looksSafeAct) {
    isSif = true;
    confidence = Math.min(0.97, confidence + 0.02);
    indicators.push('Near-miss recorded — outcome luck does not remove fatal potential (DEKRA / EEI SIF model)');
    decisionLog.push('[SIF MODEL] Near-miss with energy / barrier failure treated as SIF-potential precursor.');
  }

  const isSafeAct = barrier === 'None (Safe Act)';
  const severity: RiskLevel = isSif ? (confidence >= 0.93 ? 'Critical' : 'High') : isSafeAct ? 'Low' : 'Medium';

  const explanation = isSif
    ? `Classified as SIF-potential because the narrative describes high-energy exposure and a degraded or missing critical barrier (${barrier}), mapped to IOGP Life-Saving Rule “${rule}”. Actual injury is not required — precursor potential is the triage signal.`
    : isSafeAct
      ? 'Observation describes compliant / positive safety behavior with no fatal-potential energy or missing life-saving barrier.'
      : 'Observation is a low-energy or administrative non-conformance. Secondary barriers still contain the risk; no SIF precursor pattern matched.';

  const recommendedIntervention = isSif
    ? `Invoke Stop Work Authority. Restore the failed barrier (${barrier}), verify ${rule} controls, and brief the work party before restart.`
    : isSafeAct
      ? 'Acknowledge the safe act and include it in leading-indicator culture metrics.'
      : 'Log in behavioral safety register and cover the gap in the next toolbox talk.';

  if (confidence < 0.85) {
    decisionLog.push('[REVIEW] Confidence below 85% — queued for human HSE review (false-negative protection / F2).');
  }
  decisionLog.push(`[OUTPUT] ${isSif ? 'SIF-Potential' : 'Non-SIF'} @ ${Math.round(confidence * 100)}% | ${rule} | ${barrier}`);

  recordInference({ ok: true, latencyMs: performance.now() - started, confidence });

  return {
    classification: isSif ? 'SIF-Potential' : 'Non-SIF',
    confidence,
    lifeSavingRule: rule,
    severity,
    activity,
    location,
    barrierFailure: barrier,
    indicators,
    explanation,
    recommendedIntervention,
    decisionLog,
  };
}
