import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerQuantitativeModel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    alphaLevel: {
      displayName: 'AlphaLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    claimId: {
      displayName: 'ClaimId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    methodology: {
      displayName: 'Methodology';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    modelId: {
      displayName: 'ModelId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    modelName: {
      displayName: 'ModelName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Registers a new statistical or actuarial model with its alpha level and methodology.
   */
  export interface Params {
    readonly alphaLevel: ActionParam.PrimitiveType<'double'>;

    readonly claimId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly methodology: ActionParam.PrimitiveType<'string'>;

    readonly modelId: ActionParam.PrimitiveType<'string'>;

    readonly modelName: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new statistical or actuarial model with its alpha level and methodology.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerQuantitativeModel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerQuantitativeModel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new statistical or actuarial model with its alpha level and methodology.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} alphaLevel
 * @param {ActionParam.PrimitiveType<"string">} [claimId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} methodology
 * @param {ActionParam.PrimitiveType<"string">} modelId
 * @param {ActionParam.PrimitiveType<"string">} modelName
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerQuantitativeModel extends ActionDefinition<registerQuantitativeModel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerQuantitativeModel';
    description: 'Registers a new statistical or actuarial model with its alpha level and methodology.';
    displayName: 'Register Quantitative Model';
    modifiedEntities: {
      QuantitativeModel: {
        created: true;
        modified: false;
      };
    };
    parameters: registerQuantitativeModel.ParamsDefinition;
    rid: 'ri.action.register-quantitative-model';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-quantitative-model';

    signatures: registerQuantitativeModel.Signatures;
  };
  apiName: 'registerQuantitativeModel';
  type: 'action';
  unsanitizedApiName: 'register-quantitative-model';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerQuantitativeModel: registerQuantitativeModel = {
  apiName: 'registerQuantitativeModel',
  type: 'action',
  unsanitizedApiName: 'register-quantitative-model',
  osdkMetadata: $osdkMetadata,
};
