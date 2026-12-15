import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runGovernedScenario {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualRefusalCount: {
      displayName: 'ActualRefusalCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expectedRefusalCount: {
      displayName: 'ExpectedRefusalCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPassing: {
      displayName: 'IsPassing';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scenarioDescription: {
      displayName: 'ScenarioDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scenarioId: {
      displayName: 'ScenarioId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Executes a governed-scenario harness scenario and records the refusal count.
   */
  export interface Params {
    readonly actualRefusalCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedRefusalCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPassing?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRunAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scenarioDescription: ActionParam.PrimitiveType<'string'>;

    readonly scenarioId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a governed-scenario harness scenario and records the refusal count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runGovernedScenario.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runGovernedScenario.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a governed-scenario harness scenario and records the refusal count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} actualRefusalCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} expectedRefusalCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPassing]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRunAt]
 * @param {ActionParam.PrimitiveType<"string">} scenarioDescription
 * @param {ActionParam.PrimitiveType<"string">} scenarioId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runGovernedScenario extends ActionDefinition<runGovernedScenario.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runGovernedScenario';
    description: 'Executes a governed-scenario harness scenario and records the refusal count.';
    displayName: 'Run Governed Scenario';
    modifiedEntities: {
      ScenarioRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: runGovernedScenario.ParamsDefinition;
    rid: 'ri.action.run-governed-scenario';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-governed-scenario';

    signatures: runGovernedScenario.Signatures;
  };
  apiName: 'runGovernedScenario';
  type: 'action';
  unsanitizedApiName: 'run-governed-scenario';
  osdkMetadata: typeof $osdkMetadata;
}

export const runGovernedScenario: runGovernedScenario = {
  apiName: 'runGovernedScenario',
  type: 'action',
  unsanitizedApiName: 'run-governed-scenario',
  osdkMetadata: $osdkMetadata,
};
