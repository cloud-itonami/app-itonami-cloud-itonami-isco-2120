import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { QuantitativeModel } from './QuantitativeModel.js';
import type { GovernanceDecision } from './GovernanceDecision.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace StatisticalClaim {
  export type PropertyKeys =
    | 'claimId'
    | 'claimText'
    | 'createdAt'
    | 'decisionId'
    | 'effectSize'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSignificant'
    | 'pValue'
    | 'registeredAlpha'
    | 'sampleSize'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governingDecision: $SingleLinkAccessor<GovernanceDecision>;
    readonly supportedClaims: QuantitativeModel.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ClaimId'
     */
    readonly claimId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ClaimText'
     */
    readonly claimText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectSize'
     */
    readonly effectSize: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSignificant'
     */
    readonly isSignificant: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PValue'
     */
    readonly pValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegisteredAlpha'
     */
    readonly registeredAlpha: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SampleSize'
     */
    readonly sampleSize: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<StatisticalClaim, StatisticalClaim.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatisticalClaim.Props = keyof StatisticalClaim.Props,
  > = $Osdk.Instance<StatisticalClaim, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatisticalClaim.Props = keyof StatisticalClaim.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StatisticalClaim extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StatisticalClaim';
  primaryKeyApiName: 'claimId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StatisticalClaim.ObjectSet;
    props: StatisticalClaim.Props;
    linksType: StatisticalClaim.Links;
    strictProps: StatisticalClaim.StrictProps;
    requiredProps: 'claimId';
    apiName: 'StatisticalClaim';
    description: 'A claim asserting statistical significance or effect, subject to p-value and alpha arithmetic invariants.';
    displayName: 'Statistical Claim';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      governingDecision: $ObjectMetadata.Link<GovernanceDecision, false>;
      supportedClaims: $ObjectMetadata.Link<QuantitativeModel, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'claimId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ClaimId'
       */
      claimId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimText'
       */
      claimText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectSize'
       */
      effectSize: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSignificant'
       */
      isSignificant: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PValue'
       */
      pValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegisteredAlpha'
       */
      registeredAlpha: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SampleSize'
       */
      sampleSize: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.StatisticalClaim';
    status: 'ACTIVE';
    titleProperty: 'claimId';
    type: 'object';
    visibility: undefined;
  };
}

export const StatisticalClaim = {
  type: 'object',
  apiName: 'StatisticalClaim',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'claimId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StatisticalClaim',
  },
} satisfies StatisticalClaim & { internalDoNotUseMetadata: { rid: string } } as StatisticalClaim;
