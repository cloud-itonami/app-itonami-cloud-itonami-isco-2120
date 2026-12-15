import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitStatisticalClaim {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimId: {
      displayName: 'ClaimId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimText: {
      displayName: 'ClaimText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    effectSize: {
      displayName: 'EffectSize';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSignificant: {
      displayName: 'IsSignificant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pValue: {
      displayName: 'PValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    registeredAlpha: {
      displayName: 'RegisteredAlpha';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sampleSize: {
      displayName: 'SampleSize';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Submits a new statistical claim for governance review through the pipeline.
   */
  export interface Params {
    readonly claimId: ActionParam.PrimitiveType<'string'>;

    readonly claimText: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly effectSize?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSignificant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pValue: ActionParam.PrimitiveType<'double'>;

    readonly registeredAlpha: ActionParam.PrimitiveType<'double'>;

    readonly sampleSize?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a new statistical claim for governance review through the pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitStatisticalClaim.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitStatisticalClaim.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a new statistical claim for governance review through the pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} claimId
 * @param {ActionParam.PrimitiveType<"string">} claimText
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"double">} [effectSize]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSignificant]
 * @param {ActionParam.PrimitiveType<"double">} pValue
 * @param {ActionParam.PrimitiveType<"double">} registeredAlpha
 * @param {ActionParam.PrimitiveType<"integer">} [sampleSize]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitStatisticalClaim extends ActionDefinition<submitStatisticalClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitStatisticalClaim';
    description: 'Submits a new statistical claim for governance review through the pipeline.';
    displayName: 'Submit Statistical Claim';
    modifiedEntities: {
      StatisticalClaim: {
        created: true;
        modified: false;
      };
    };
    parameters: submitStatisticalClaim.ParamsDefinition;
    rid: 'ri.action.submit-statistical-claim';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-statistical-claim';

    signatures: submitStatisticalClaim.Signatures;
  };
  apiName: 'submitStatisticalClaim';
  type: 'action';
  unsanitizedApiName: 'submit-statistical-claim';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitStatisticalClaim: submitStatisticalClaim = {
  apiName: 'submitStatisticalClaim',
  type: 'action',
  unsanitizedApiName: 'submit-statistical-claim',
  osdkMetadata: $osdkMetadata,
};
