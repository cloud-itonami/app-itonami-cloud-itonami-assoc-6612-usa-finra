export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6612-usa-finra" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-66-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.finraindustrysrorulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6612UsaFi" as const;
export const ONTOLOGY_DISPLAY_NAME = "FINRA Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for cataloging FINRA industry self-regulatory rules, enforcement actions, and member obligations within the cloud-itonami compliance-fact federation for ISIC 6612 securities brokerage." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/finra-industry-sro-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SroRuleCatalogEntry": "entityId",
  "EnforcementActionRecord": "entityId",
  "MemberFirmProfile": "entityId",
  "RuleChangeNotice": "entityId",
  "ComplianceObligation": "entityId",
  "FederationCrossRef": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-sro-rule-entry": {
    "objectType": "SroRuleCatalogEntry",
    "primaryKey": "entityId"
  },
  "record-enforcement-action": {
    "objectType": "EnforcementActionRecord",
    "primaryKey": "entityId"
  },
  "update-member-firm-status": {
    "objectType": "MemberFirmProfile",
    "primaryKey": "entityId"
  },
  "approve-rule-change-notice": {
    "objectType": "RuleChangeNotice",
    "primaryKey": "entityId"
  },
  "verify-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "sync-federation-cross-ref": {
    "objectType": "FederationCrossRef",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
