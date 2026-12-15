import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateMemberFirmStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    crdNumber: {
      displayName: 'CrdNumber';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    firmName: {
      displayName: 'FirmName';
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
    isGoodStanding: {
      displayName: 'IsGoodStanding';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    openEnforcementCount: {
      displayName: 'OpenEnforcementCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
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
   * Update the good-standing status and open enforcement count for a registered member firm.
   */
  export interface Params {
    readonly crdNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firmName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGoodStanding?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly openEnforcementCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the good-standing status and open enforcement count for a registered member firm.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateMemberFirmStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateMemberFirmStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the good-standing status and open enforcement count for a registered member firm.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} crdNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} firmName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isGoodStanding]
 * @param {ActionParam.PrimitiveType<"integer">} [openEnforcementCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateMemberFirmStatus extends ActionDefinition<updateMemberFirmStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateMemberFirmStatus';
    description: 'Update the good-standing status and open enforcement count for a registered member firm.';
    displayName: 'Update Member Firm Status';
    modifiedEntities: {
      MemberFirmProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: updateMemberFirmStatus.ParamsDefinition;
    rid: 'ri.action.update-member-firm-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-member-firm-status';

    signatures: updateMemberFirmStatus.Signatures;
  };
  apiName: 'updateMemberFirmStatus';
  type: 'action';
  unsanitizedApiName: 'update-member-firm-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateMemberFirmStatus: updateMemberFirmStatus = {
  apiName: 'updateMemberFirmStatus',
  type: 'action',
  unsanitizedApiName: 'update-member-firm-status',
  osdkMetadata: $osdkMetadata,
};
