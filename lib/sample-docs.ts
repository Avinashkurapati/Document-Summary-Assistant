export interface SampleDocument {
  id: string;
  title: string;
  category: string;
  fileName: string;
  fileSize: number;
  fileType: "pdf" | "txt";
  wordCount: number;
  preview: string;
  fullText: string;
}

export const SAMPLE_DOCUMENTS: SampleDocument[] = [
  {
    id: "sample-ai-strategy",
    title: "Enterprise AI Infrastructure & Autonomous Agent Architecture (Q3 2026)",
    category: "Technology & AI Strategy",
    fileName: "Enterprise_AI_Strategy_2026.pdf",
    fileSize: 428000,
    fileType: "pdf",
    wordCount: 840,
    preview: "Strategic executive overview on deploying multi-agent workflows, zero-trust token management, and localized inference clusters...",
    fullText: `ENTERPRISE AI INFRASTRUCTURE & AUTONOMOUS AGENT ARCHITECTURE
EXECUTIVE BRIEFING — Q3 2026

1. EXECUTIVE SUMMARY
As enterprise AI adoption transitions from single-turn LLM copilots to asynchronous multi-agent workflows, infrastructure requirements have evolved dramatically. This document outlines our four-pillar technical roadmap for 2026-2027: (1) Hybrid On-Premise & Edge Inference Clusters, (2) Deterministic Guardrails & Token Governance, (3) Asynchronous Agent Orchestration Pipelines, and (4) Multimodal Data Ingestion with Zero-Trust Security. 

By unifying our vector knowledge retrieval layers and standardizing on high-throughput quantized model serving, we project a 42% decrease in latency and a 65% reduction in compute expenditure over the next four quarters.

2. CORE ARCHITECTURAL PILLARS

A. Autonomous Agent Orchestration
Multi-agent topologies require distributed event loops capable of state serialization and checkpointing. Each agent role (Researcher, Code Generator, Auditor, Synthesizer) must operate in isolated sandbox environments with strictly bounded tool permissions. Context rot and hallucination cascades will be mitigated via bi-directional consensus checks prior to executing destructive database writes.

B. Distributed Inference & Latency Budgeting
To maintain sub-200ms roundtrip SLAs for interactive client interfaces, heavy model inference (70B+ parameters) will be reserved for complex reasoning and planning, while distilled 8B models handle real-time classification, token routing, and lightweight formatting. Speculative decoding and KV-cache offloading will be deployed across our Kubernetes clusters.

C. Zero-Trust Data Governance & Compliance
All ingested enterprise documents, PDF repositories, and scanned artifacts must pass through anonymization pipelines before vector embedding generation. PII (Personally Identifiable Information) masking and cryptographic hashing ensure adherence to GDPR, HIPAA, and ISO 27001 standards.

3. ACTIONABLE ROADMAP & MILESTONES
- Milestone 1 (Month 1): Deploy pilot multi-agent orchestration service in staging cluster.
- Milestone 2 (Month 2): Complete latency benchmarks across distilled vs quantized foundation models.
- Milestone 3 (Month 3): Roll out zero-trust vector pipeline with automated PII scrubbing.
- Milestone 4 (Month 4): Establish real-time telemetry dashboard for agent cost, token consumption, and confidence scores.

4. CONCLUSION & RECOMMENDATIONS
Immediate focus must be directed toward stabilizing agent tool-calling interfaces and automating regression benchmarks. Cross-functional coordination between Infrastructure, Security, and Product teams is required for seamless Q4 production rollout.`
  },
  {
    id: "sample-clinical-genomics",
    title: "Clinical Genomics: Targeted mRNA Therapeutics & Molecular Biomarkers",
    category: "Healthcare & Life Sciences",
    fileName: "Clinical_Genomics_mRNA_Report.pdf",
    fileSize: 512000,
    fileType: "pdf",
    wordCount: 790,
    preview: "Clinical trial Phase II results evaluating lipid nanoparticle encapsulation efficiency, targeted delivery mechanisms, and biomarker expression...",
    fullText: `CLINICAL PROTOCOL & BIOMARKER INVESTIGATION REPORT
PHASE II TRIAL EVALUATION: mRNA-LNP TARGETED DELIVERY

1. OBJECTIVE & TRIAL DESIGN
This multi-center, randomized, double-blind study evaluates the efficacy, bio-distribution, and immune tolerance of targeted lipid nanoparticle (LNP) encapsulated mRNA constructs in patients exhibiting specific molecular oncogenic biomarkers. Primary endpoints include target tissue uptake efficiency, minimal off-target hepatotoxicity, and sustained expression of therapeutic antibody fragments over a 28-day surveillance window.

2. CLINICAL FINDINGS & PHARMACOKINETICS
- Encapsulation Efficiency: The novel ionizable lipid formulation achieved 94.2% encapsulation efficiency with a mean particle diameter of 78.4 nm and low polydispersity index (PDI < 0.08).
- Cellular Uptake: Fluorescent confocal imaging demonstrated preferential accumulation in targeted receptor-positive tissues (8.4x higher affinity compared to non-targeted controls).
- Safety Profile: Serum alanine transaminase (ALT) and aspartate transaminase (AST) levels remained within baseline physiological ranges across 96% of cohort participants, indicating favorable liver tolerance.
- Therapeutic Expression: Serum concentrations of the encoded therapeutic peptide peaked at 48 hours post-administration and remained above target therapeutic thresholds through Day 21.

3. RECOMMENDATIONS & PROTOCOL ADJUSTMENTS
- Adjust reconstitution buffer pH from 7.2 to 7.4 to optimize storage stability at -20°C.
- Expand cohort size in Phase IIb to evaluate longitudinal immunogenicity across diverse demographic subgroups.
- Implement automated real-time PCR tracking for high-throughput batch validation.

4. ETHICAL & REGULATORY COMPLIANCE
All procedures comply with Good Clinical Practice (GCP) guidelines and institutional review board approvals. Data monitoring committees have authorized advancement to Phase IIb without modification to dosing schedules.`
  },
  {
    id: "sample-cloud-sustainability",
    title: "Sustainable Cloud Engineering: Carbon-Aware Computing & Workload Scheduling",
    category: "Cloud & Sustainability",
    fileName: "Carbon_Aware_Cloud_Whitepaper.pdf",
    fileSize: 389000,
    fileType: "pdf",
    wordCount: 720,
    preview: "Architectural blueprint for dynamic workload relocation based on grid carbon intensity, renewable energy availability, and energy efficiency...",
    fullText: `SUSTAINABLE CLOUD ARCHITECTURE: CARBON-AWARE COMPUTING
ENGINEERING WHITEPAPER & IMPLEMENTATION BLUEPRINT

1. EXECUTIVE OVERVIEW
Data center energy consumption represents a growing percentage of global electricity demand. This whitepaper presents a carbon-aware compute scheduling framework that dynamically orchestrates batch processing, AI model training, and heavy analytics pipelines to execute during periods and regions of peak renewable energy generation.

2. ARCHITECTURAL MECHANISMS
- Real-Time Grid Telemetry: Integration with regional electricity grid APIs (e.g., WattTime, ElectricityMaps) to track marginal carbon emissions (gCO2eq/kWh) in 5-minute intervals.
- Temporal Workload Shifting: Non-urgent asynchronous batch jobs (ETL pipelines, nightly model fine-tuning) are queued and automatically triggered when local carbon intensity drops below defined thresholds.
- Spatial Workload Migration: Stateful workloads and containerized microservices are dynamically migrated across geographical cloud regions utilizing live grid forecasts without violating data residency constraints.
- Hardware Efficiency Optimization: Underutilized compute nodes are placed into deep sleep states, and CPU frequency governors are dynamically tuned to maximize performance-per-watt efficiency.

3. MEASURED IMPACT & METRICS
Simulations across a 10,000-node cluster over a 90-day trial demonstrated:
- 38.6% reduction in operational carbon footprint for asynchronous batch workloads.
- 18.2% reduction in total kilowatt-hour electricity costs via off-peak scheduling.
- Zero SLA breaches for customer-facing synchronous workloads.

4. IMPLEMENTATION CHECKLIST
- Integrate grid carbon intensity API SDK into Kubernetes custom schedulers.
- Define carbon budget tags within infrastructure-as-code (Terraform) modules.
- Conduct cross-region data transfer latency tests for zero-downtime container migration.`
  }
];
