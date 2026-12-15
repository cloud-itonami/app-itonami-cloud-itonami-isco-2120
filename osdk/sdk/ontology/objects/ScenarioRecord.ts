import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PipelinePhase } from './PipelinePhase.js';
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

export namespace ScenarioRecord {
  export type PropertyKeys =
    | 'actualRefusalCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expectedRefusalCount'
    | 'governanceStatus'
    | 'isPassing'
    | 'lastRunAt'
    | 'scenarioDescription'
    | 'scenarioId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly exercisedPhases: PipelinePhase.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActualRefusalCount'
     */
    readonly actualRefusalCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'ExpectedRefusalCount'
     */
    readonly expectedRefusalCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPassing'
     */
    readonly isPassing: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastRunAt'
     */
    readonly lastRunAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScenarioDescription'
     */
    readonly scenarioDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScenarioId'
     */
    readonly scenarioId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<ScenarioRecord, ScenarioRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ScenarioRecord.Props = keyof ScenarioRecord.Props,
  > = $Osdk.Instance<ScenarioRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ScenarioRecord.Props = keyof ScenarioRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ScenarioRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ScenarioRecord';
  primaryKeyApiName: 'scenarioId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ScenarioRecord.ObjectSet;
    props: ScenarioRecord.Props;
    linksType: ScenarioRecord.Links;
    strictProps: ScenarioRecord.StrictProps;
    requiredProps: 'scenarioId';
    apiName: 'ScenarioRecord';
    description: 'A test scenario in the governed-scenario harness exercising governor refusals.';
    displayName: 'Governed Scenario Record';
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
      exercisedPhases: $ObjectMetadata.Link<PipelinePhase, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'scenarioId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActualRefusalCount'
       */
      actualRefusalCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'ExpectedRefusalCount'
       */
      expectedRefusalCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPassing'
       */
      isPassing: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastRunAt'
       */
      lastRunAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScenarioDescription'
       */
      scenarioDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScenarioId'
       */
      scenarioId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.ScenarioRecord';
    status: 'ACTIVE';
    titleProperty: 'scenarioId';
    type: 'object';
    visibility: undefined;
  };
}

export const ScenarioRecord = {
  type: 'object',
  apiName: 'ScenarioRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'scenarioId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ScenarioRecord',
  },
} satisfies ScenarioRecord & { internalDoNotUseMetadata: { rid: string } } as ScenarioRecord;
