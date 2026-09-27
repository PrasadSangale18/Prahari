export interface PipelineHealth {
  inputValid: number;
  inputRejected: number;
  inferences: number;
  lastLatencyMs: number;
  lastConfidence: number;
  status: 'idle' | 'online' | 'degraded';
}

const health: PipelineHealth = {
  inputValid: 12846,
  inputRejected: 24,
  inferences: 12846,
  lastLatencyMs: 184,
  lastConfidence: 0.93,
  status: 'online',
};

export function recordInference(event: { ok: boolean; latencyMs: number; confidence: number }) {
  health.inferences += 1;
  health.lastLatencyMs = Math.max(12, Math.round(event.latencyMs));
  health.lastConfidence = event.confidence;
  if (event.ok) health.inputValid += 1;
  else health.inputRejected += 1;
  health.status = event.ok ? 'online' : 'degraded';
}

export function getPipelineHealth(): PipelineHealth {
  return { ...health };
}
