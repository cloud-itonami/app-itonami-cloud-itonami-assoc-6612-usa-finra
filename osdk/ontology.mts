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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-6612-usa-finra under ADR-2608130100 and ADR-0093.",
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

export const objSroRuleCatalogEntry = defineObject({
  apiName: "SroRuleCatalogEntry",
  displayName: "SRO Rule Catalog Entry",
  pluralDisplayName: "SRO Rule Catalog Entrys",
  description: "A single self-regulatory rule published by FINRA, indexed by rule number and chapter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleNumber: str(),
    chapter: str(),
    ruleTitle: str(),
    effectiveDate: ts(),
    isCurrent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnforcementActionRecord = defineObject({
  apiName: "EnforcementActionRecord",
  displayName: "Enforcement Action Record",
  pluralDisplayName: "Enforcement Action Records",
  description: "A FINRA enforcement action against a member firm or individual, including sanctions and findings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionNumber: str(),
    respondentName: str(),
    sanctionAmount: dbl(),
    violationCount: int(),
    actionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberFirmProfile = defineObject({
  apiName: "MemberFirmProfile",
  displayName: "Member Firm Profile",
  pluralDisplayName: "Member Firm Profiles",
  description: "A FINRA member firm or individual registered under ISIC 6612 securities brokerage activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crdNumber: str(),
    firmName: str(),
    registrationDate: ts(),
    isGoodStanding: bool(),
    openEnforcementCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRuleChangeNotice = defineObject({
  apiName: "RuleChangeNotice",
  displayName: "Rule Change Notice",
  pluralDisplayName: "Rule Change Notices",
  description: "A notice of proposed or approved change to an existing FINRA rule, tracked for compliance monitoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    noticeNumber: str(),
    affectedRuleNumber: str(),
    changeType: str(),
    commentPeriodEnd: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific compliance obligation derived from one or more FINRA rules, mapped to member firm responsibilities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationCode: str(),
    description: str(),
    frequency: str(),
    lastVerifiedDate: ts(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFederationCrossRef = defineObject({
  apiName: "FederationCrossRef",
  displayName: "Federation Cross-Reference",
  pluralDisplayName: "Federation Cross-References",
  description: "A cross-reference entry linking FINRA rules to equivalent rules in other national SRO catalogs within the cloud-itonami federation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceRepoId: str(),
    targetRepoId: str(),
    isicCode: str(),
    equivalenceScore: dbl(),
    lastSyncDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleHasEnforcementAction = defineLink({
  apiName: "ruleHasEnforcementAction",
  one: {
    object: objSroRuleCatalogEntry,
    metadata: {
      apiName: "enforcementActions",
      displayName: "enforcementActions",
      pluralDisplayName: "enforcementActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnforcementActionRecord,
    metadata: {
      apiName: "violatedRule",
      displayName: "violatedRule",
      pluralDisplayName: "violatedRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberFirmSubjectToRule = defineLink({
  apiName: "memberFirmSubjectToRule",
  one: {
    object: objMemberFirmProfile,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSroRuleCatalogEntry,
    metadata: {
      apiName: "subjectFirms",
      displayName: "subjectFirms",
      pluralDisplayName: "subjectFirms",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleChangeAffectsRule = defineLink({
  apiName: "ruleChangeAffectsRule",
  one: {
    object: objRuleChangeNotice,
    metadata: {
      apiName: "affectedRules",
      displayName: "affectedRules",
      pluralDisplayName: "affectedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSroRuleCatalogEntry,
    metadata: {
      apiName: "changeNotices",
      displayName: "changeNotices",
      pluralDisplayName: "changeNotices",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObligationDerivedFromRule = defineLink({
  apiName: "obligationDerivedFromRule",
  one: {
    object: objComplianceObligation,
    metadata: {
      apiName: "sourceRules",
      displayName: "sourceRules",
      pluralDisplayName: "sourceRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSroRuleCatalogEntry,
    metadata: {
      apiName: "derivedObligations",
      displayName: "derivedObligations",
      pluralDisplayName: "derivedObligations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrossRefLinksToRule = defineLink({
  apiName: "crossRefLinksToRule",
  one: {
    object: objFederationCrossRef,
    metadata: {
      apiName: "referencedRules",
      displayName: "referencedRules",
      pluralDisplayName: "referencedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSroRuleCatalogEntry,
    metadata: {
      apiName: "crossReferences",
      displayName: "crossReferences",
      pluralDisplayName: "crossReferences",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSroRuleEntry = defineCreateObjectAction({
  objectType: objSroRuleCatalogEntry,
  apiName: "register-sro-rule-entry",
  displayName: "Register SRO Rule Entry",
  description: "Register a new FINRA self-regulatory rule into the catalog with effective date and chapter metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleNumber: reqStr(),
    chapter: reqStr(),
    ruleTitle: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordEnforcementAction = defineCreateObjectAction({
  objectType: objEnforcementActionRecord,
  apiName: "record-enforcement-action",
  displayName: "Record Enforcement Action",
  description: "Log a FINRA enforcement action including respondent details, sanctions, and violation findings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionNumber: reqStr(),
    respondentName: reqStr(),
    sanctionAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateMemberFirmStatus = defineCreateObjectAction({
  objectType: objMemberFirmProfile,
  apiName: "update-member-firm-status",
  displayName: "Update Member Firm Status",
  description: "Update the good-standing status and open enforcement count for a registered member firm.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crdNumber: reqStr(),
    firmName: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveRuleChangeNotice = defineCreateObjectAction({
  objectType: objRuleChangeNotice,
  apiName: "approve-rule-change-notice",
  displayName: "Approve Rule Change Notice",
  description: "Mark a rule change notice as SEC-approved and trigger downstream obligation review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    noticeNumber: reqStr(),
    affectedRuleNumber: reqStr(),
    changeType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "verify-compliance-obligation",
  displayName: "Verify Compliance Obligation",
  description: "Record a compliance verification check against the obligation and update the compliance flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationCode: reqStr(),
    description: reqStr(),
    frequency: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncFederationCrossRef = defineCreateObjectAction({
  objectType: objFederationCrossRef,
  apiName: "sync-federation-cross-ref",
  displayName: "Sync Federation Cross-Reference",
  description: "Trigger a synchronization check between FINRA and a peer SRO catalog and update the equivalence score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceRepoId: reqStr(),
    targetRepoId: reqStr(),
    isicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
