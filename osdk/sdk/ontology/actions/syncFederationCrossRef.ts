import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncFederationCrossRef {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    equivalenceScore: {
      displayName: 'EquivalenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastSyncDate: {
      displayName: 'LastSyncDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceRepoId: {
      displayName: 'SourceRepoId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetRepoId: {
      displayName: 'TargetRepoId';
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
   * Trigger a synchronization check between FINRA and a peer SRO catalog and update the equivalence score.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equivalenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly lastSyncDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceRepoId: ActionParam.PrimitiveType<'string'>;

    readonly targetRepoId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a synchronization check between FINRA and a peer SRO catalog and update the equivalence score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncFederationCrossRef.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncFederationCrossRef.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a synchronization check between FINRA and a peer SRO catalog and update the equivalence score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [equivalenceScore]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncDate]
 * @param {ActionParam.PrimitiveType<"string">} sourceRepoId
 * @param {ActionParam.PrimitiveType<"string">} targetRepoId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncFederationCrossRef extends ActionDefinition<syncFederationCrossRef.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncFederationCrossRef';
    description: 'Trigger a synchronization check between FINRA and a peer SRO catalog and update the equivalence score.';
    displayName: 'Sync Federation Cross-Reference';
    modifiedEntities: {
      FederationCrossRef: {
        created: true;
        modified: false;
      };
    };
    parameters: syncFederationCrossRef.ParamsDefinition;
    rid: 'ri.action.sync-federation-cross-ref';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-federation-cross-ref';

    signatures: syncFederationCrossRef.Signatures;
  };
  apiName: 'syncFederationCrossRef';
  type: 'action';
  unsanitizedApiName: 'sync-federation-cross-ref';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncFederationCrossRef: syncFederationCrossRef = {
  apiName: 'syncFederationCrossRef',
  type: 'action',
  unsanitizedApiName: 'sync-federation-cross-ref',
  osdkMetadata: $osdkMetadata,
};
