import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordEnforcementAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionDate: {
      displayName: 'ActionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    actionNumber: {
      displayName: 'ActionNumber';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    respondentName: {
      displayName: 'RespondentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sanctionAmount: {
      displayName: 'SanctionAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    violationCount: {
      displayName: 'ViolationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Log a FINRA enforcement action including respondent details, sanctions, and violation findings.
   */
  export interface Params {
    readonly actionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly actionNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly respondentName: ActionParam.PrimitiveType<'string'>;

    readonly sanctionAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a FINRA enforcement action including respondent details, sanctions, and violation findings.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordEnforcementAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordEnforcementAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a FINRA enforcement action including respondent details, sanctions, and violation findings.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [actionDate]
 * @param {ActionParam.PrimitiveType<"string">} actionNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} respondentName
 * @param {ActionParam.PrimitiveType<"double">} sanctionAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [violationCount]
 */
export interface recordEnforcementAction extends ActionDefinition<recordEnforcementAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordEnforcementAction';
    description: 'Log a FINRA enforcement action including respondent details, sanctions, and violation findings.';
    displayName: 'Record Enforcement Action';
    modifiedEntities: {
      EnforcementActionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordEnforcementAction.ParamsDefinition;
    rid: 'ri.action.record-enforcement-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-enforcement-action';

    signatures: recordEnforcementAction.Signatures;
  };
  apiName: 'recordEnforcementAction';
  type: 'action';
  unsanitizedApiName: 'record-enforcement-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordEnforcementAction: recordEnforcementAction = {
  apiName: 'recordEnforcementAction',
  type: 'action',
  unsanitizedApiName: 'record-enforcement-action',
  osdkMetadata: $osdkMetadata,
};
