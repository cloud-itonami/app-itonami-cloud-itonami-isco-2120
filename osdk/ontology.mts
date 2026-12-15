import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2120 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStatisticalClaim = defineObject({
  apiName: "StatisticalClaim",
  displayName: "Statistical Claim",
  pluralDisplayName: "Statistical Claims",
  description: "A claim asserting statistical significance or effect, subject to p-value and alpha arithmetic invariants.",
  primaryKeyPropertyApiName: "claimId",
  titlePropertyApiName: "claimId",
  implementsInterfaces: interfaceMapping,
  properties: {
    claimId: str(),
    claimText: str(),
    pValue: dbl(),
    registeredAlpha: dbl(),
    effectSize: dbl(),
    sampleSize: int(),
    isSignificant: bool(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A decision record produced by the governor node, either committing or holding a claim.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    refusalReason: str(),
    governorVersion: str(),
    decidedAt: ts(),
    humanApprovalRequired: bool(),
    ledgerEntryId: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable append-only record in the audit ledger capturing state transitions.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    phaseName: str(),
    actorId: str(),
    payloadHash: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQuantitativeModel = defineObject({
  apiName: "QuantitativeModel",
  displayName: "Quantitative Model",
  pluralDisplayName: "Quantitative Models",
  description: "A registered statistical or actuarial model with defined alpha and methodology.",
  primaryKeyPropertyApiName: "modelId",
  titlePropertyApiName: "modelId",
  implementsInterfaces: interfaceMapping,
  properties: {
    modelId: str(),
    modelName: str(),
    alphaLevel: dbl(),
    methodology: str(),
    registeredAt: ts(),
    isActive: bool(),
    claimId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelinePhase = defineObject({
  apiName: "PipelinePhase",
  displayName: "Pipeline Phase",
  pluralDisplayName: "Pipeline Phases",
  description: "A node in the langgraph StateGraph representing a stage of the governance pipeline.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    orderIndex: int(),
    isTerminal: bool(),
    requiresApproval: bool(),
    scenarioId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScenarioRecord = defineObject({
  apiName: "ScenarioRecord",
  displayName: "Governed Scenario Record",
  pluralDisplayName: "Governed Scenario Records",
  description: "A test scenario in the governed-scenario harness exercising governor refusals.",
  primaryKeyPropertyApiName: "scenarioId",
  titlePropertyApiName: "scenarioId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scenarioId: str(),
    scenarioDescription: str(),
    expectedRefusalCount: int(),
    actualRefusalCount: int(),
    lastRunAt: ts(),
    isPassing: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkClaimSupportedByModel = defineLink({
  apiName: "claimSupportedByModel",
  one: {
    object: objStatisticalClaim,
    metadata: {
      apiName: "supportedClaims",
      displayName: "supportedClaims",
      pluralDisplayName: "supportedClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQuantitativeModel,
    metadata: {
      apiName: "supportingModel",
      displayName: "supportingModel",
      pluralDisplayName: "supportingModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const linkDecisionGovernsClaim = defineLink({
  apiName: "decisionGovernsClaim",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "governedClaims",
      displayName: "governedClaims",
      pluralDisplayName: "governedClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatisticalClaim,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkLedgerRecordsDecision = defineLink({
  apiName: "ledgerRecordsDecision",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedDecisions",
      displayName: "recordedDecisions",
      pluralDisplayName: "recordedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "recordingEntry",
      displayName: "recordingEntry",
      pluralDisplayName: "recordingEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const linkPhaseContainsDecision = defineLink({
  apiName: "phaseContainsDecision",
  one: {
    object: objPipelinePhase,
    metadata: {
      apiName: "phaseDecisions",
      displayName: "phaseDecisions",
      pluralDisplayName: "phaseDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "containingPhase",
      displayName: "containingPhase",
      pluralDisplayName: "containingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkScenarioExercisesPhase = defineLink({
  apiName: "scenarioExercisesPhase",
  one: {
    object: objScenarioRecord,
    metadata: {
      apiName: "exercisedPhases",
      displayName: "exercisedPhases",
      pluralDisplayName: "exercisedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipelinePhase,
    metadata: {
      apiName: "exercisingScenario",
      displayName: "exercisingScenario",
      pluralDisplayName: "exercisingScenario",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scenarioId",
});

export const actionRegisterQuantitativeModel = defineCreateObjectAction({
  objectType: objQuantitativeModel,
  apiName: "register-quantitative-model",
  displayName: "Register Quantitative Model",
  description: "Registers a new statistical or actuarial model with its alpha level and methodology.",
  status: "active",
  parameterConfiguration: {
    modelId: reqStr(),
    modelName: reqStr(),
    alphaLevel: reqDbl(),
    methodology: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitStatisticalClaim = defineCreateObjectAction({
  objectType: objStatisticalClaim,
  apiName: "submit-statistical-claim",
  displayName: "Submit Statistical Claim",
  description: "Submits a new statistical claim for governance review through the pipeline.",
  status: "active",
  parameterConfiguration: {
    claimId: reqStr(),
    claimText: reqStr(),
    pValue: reqDbl(),
    registeredAlpha: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "record-governance-decision",
  displayName: "Record Governance Decision",
  description: "Records a commit, hold, or refuse decision produced by the governor actor.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    refusalReason: reqStr(),
    governorVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the audit ledger capturing a state transition.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    phaseName: reqStr(),
    actorId: reqStr(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunGovernedScenario = defineCreateObjectAction({
  objectType: objScenarioRecord,
  apiName: "run-governed-scenario",
  displayName: "Run Governed Scenario",
  description: "Executes a governed-scenario harness scenario and records the refusal count.",
  status: "active",
  parameterConfiguration: {
    scenarioId: reqStr(),
    scenarioDescription: reqStr(),
    expectedRefusalCount: reqInt(),
    actualRefusalCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
