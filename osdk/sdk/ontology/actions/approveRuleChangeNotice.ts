import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveRuleChangeNotice {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedRuleNumber: {
      displayName: 'AffectedRuleNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    changeType: {
      displayName: 'ChangeType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    commentPeriodEnd: {
      displayName: 'CommentPeriodEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    noticeNumber: {
      displayName: 'NoticeNumber';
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
   * Mark a rule change notice as SEC-approved and trigger downstream obligation review.
   */
  export interface Params {
    readonly affectedRuleNumber: ActionParam.PrimitiveType<'string'>;

    readonly changeType: ActionParam.PrimitiveType<'string'>;

    readonly commentPeriodEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly noticeNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a rule change notice as SEC-approved and trigger downstream obligation review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveRuleChangeNotice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveRuleChangeNotice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a rule change notice as SEC-approved and trigger downstream obligation review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} affectedRuleNumber
 * @param {ActionParam.PrimitiveType<"string">} changeType
 * @param {ActionParam.PrimitiveType<"timestamp">} [commentPeriodEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} noticeNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveRuleChangeNotice extends ActionDefinition<approveRuleChangeNotice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveRuleChangeNotice';
    description: 'Mark a rule change notice as SEC-approved and trigger downstream obligation review.';
    displayName: 'Approve Rule Change Notice';
    modifiedEntities: {
      RuleChangeNotice: {
        created: true;
        modified: false;
      };
    };
    parameters: approveRuleChangeNotice.ParamsDefinition;
    rid: 'ri.action.approve-rule-change-notice';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-rule-change-notice';

    signatures: approveRuleChangeNotice.Signatures;
  };
  apiName: 'approveRuleChangeNotice';
  type: 'action';
  unsanitizedApiName: 'approve-rule-change-notice';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveRuleChangeNotice: approveRuleChangeNotice = {
  apiName: 'approveRuleChangeNotice',
  type: 'action',
  unsanitizedApiName: 'approve-rule-change-notice',
  osdkMetadata: $osdkMetadata,
};
