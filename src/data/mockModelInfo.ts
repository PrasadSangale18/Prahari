export interface ModelPipelineStage {
  id: number;
  step: string;
  name: string;
  description: string;
  subtechnologies: string[];
  sampleOutput: string;
}

export const mockModelPipelineStages: ModelPipelineStage[] = [
  {
    id: 1,
    step: 'Stage 01',
    name: 'Report Ingestion',
    description: 'Raw safety incident narrative ingested from field logs, OCR work-permits, or text reports. Cleansed and tokenized with domain-specific HSE oilfield dictionary.',
    subtechnologies: ['Byte-Pair Encoding (BPE)', 'HSE Slang & Acronym Normalizer', 'Special Token Injection'],
    sampleOutput: '[CLS] worker entered confined space [SEP] tank farm unit 4...'
  },
  {
    id: 2,
    step: 'Stage 02',
    name: 'NLP Preprocessing',
    description: 'Fine-tuned RoBERTa-large & DeBERTa-v3 architecture pretrained on 45,000+ oil & gas HSE incident corpora (OSHA, IOGP, Oil India historical archives).',
    subtechnologies: ['Contextual 1024-d Embeddings', 'Multi-Head Attention Layers', 'Bidirectional Context Modeling'],
    sampleOutput: 'Layer 24 Attention Matrix: [0.89, 0.94, 0.12...]'
  },
  {
    id: 3,
    step: 'Stage 03',
    name: 'SIF Classification',
    description: 'Dual-head classification scoring probability of Serious Injury or Fatality (SIF) potential using calibrated sigmoid with temperature scaling.',
    subtechnologies: ['Binary Cross-Entropy Loss', 'Focal Loss for Imbalance Handling', 'Temperature Scaling Calibration'],
    sampleOutput: 'SIF-Potential: 94.2% Probability (Threshold: 0.50)'
  },
  {
    id: 4,
    step: 'Stage 04',
    name: 'Life-Saving Rule Mapping',
    description: 'Automated semantic mapping to the 9 International Association of Oil & Gas Producers (IOGP) Life-Saving Rules.',
    subtechnologies: ['Multi-Label Sigmoids', 'Hierarchical Rule Dependency Network', 'Threshold Optimization'],
    sampleOutput: 'Mapped Primary: Confined Space (0.96), Secondary: Bypass Controls (0.81)'
  },
  {
    id: 5,
    step: 'Stage 05',
    name: 'Precursor Extraction',
    description: 'BioBERT-style sequence tagging identifying operational Activity, Equipment Asset, Location, and Missing or Defeated Barrier Controls.',
    subtechnologies: ['CRF Sequence Tagger', 'Hazard Entity Recognition', 'Barrier Taxonomy Linker'],
    sampleOutput: 'Entities: [ACT: Confined Entry], [LOC: Tank Farm - Unit 4], [BARRIER: Gas Testing]'
  },
  {
    id: 6,
    step: 'Stage 06',
    name: 'Pattern Mining & Ranking',
    description: 'Integrated Gradients and attention saliency map generation converting latent representations into human-interpretable reasoning and mandatory corrective actions.',
    subtechnologies: ['Integrated Gradients (XAI)', 'Saliency Highlighting', 'Intervention Prescriptive Engine'],
    sampleOutput: 'Intervention: Immediate halt; atmospheric re-testing & designated sentry post'
  }
];

export const mockModelMetrics = {
  modelName: 'Safety-NLP RoBERTa-HSE v2.4',
  baseArchitecture: 'DeBERTa-v3-Large + BioLink HSE Head',
  status: 'ONLINE',
  version: 'v2.4.1-prod',
  parameters: '435 Million',
  inferenceLatencyAvg: '38ms',
  lastFineTuned: '2026-03-02',
  datasetSize: '48,200 Industrial Safety Observations',
  labeledNotice: 'Production Metrics',
  metrics: {
    accuracy: 94.2,
    precision: 91.8,
    recall: 93.1,
    f1: 92.4,
    aucRoc: 96.7,
    cohensKappa: 0.88
  },
  capabilities: [
    { title: 'Binary SIF Classification', desc: 'Accurately distinguishes fatal/catastrophic precursor events from minor low-energy near misses.' },
    { title: 'IOGP Life-Saving Rule Tagging', desc: 'Direct mapping to the 9 global oil & gas industry life-saving standards.' },
    { title: 'Activity & Equipment Extraction', desc: 'Identifies high-energy activities like hot work, crane lifts, wireline operations, and well intervention.' },
    { title: 'Location & Asset Geocoding', desc: 'Extracts refinery units, drill rigs, wellheads, and gathering stations automatically.' },
    { title: 'Barrier Failure Detection', desc: 'Pinpoints specific defeated physical, procedural, or administrative controls.' },
    { title: 'Explainable AI Reasoning', desc: 'Generates evidence-backed natural language explanations and immediate stop-work recommendations.' },
    { title: 'High-Throughput Bulk Processing', desc: 'Analyzes up to 1,500 historical reports per minute in batch asynchronous pipelines.' }
  ],
  confusionMatrix: {
    truePositive: 418,
    falsePositive: 37,
    falseNegative: 31,
    trueNegative: 762
  }
};

