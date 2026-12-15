export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2120" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-212-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.quantitativeprofessionalsisco2120" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2120" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-2120 Quantitative Professionals Governance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for governing statistical and actuarial professional work through a langgraph StateGraph pipeline (intake → advise → govern → decide → commit/hold) with hard arithmetic invariants and audit-l" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/quantitative-professionals-isco-2120-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatisticalClaim": "claimId",
  "GovernanceDecision": "decisionId",
  "AuditLedgerEntry": "ledgerEntryId",
  "QuantitativeModel": "modelId",
  "PipelinePhase": "phaseId",
  "ScenarioRecord": "scenarioId"
} as const;
export const ACTION_BINDINGS = {
  "register-quantitative-model": {
    "objectType": "QuantitativeModel",
    "primaryKey": "modelId"
  },
  "submit-statistical-claim": {
    "objectType": "StatisticalClaim",
    "primaryKey": "claimId"
  },
  "record-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "run-governed-scenario": {
    "objectType": "ScenarioRecord",
    "primaryKey": "scenarioId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
