export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-mwi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.malawimarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Mwi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Malawi Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Malawi public-sector market-entry compliance covering PPDA procurement registration, CRIPC company registration, MRA TPIN, and MSME set-aside eligibility under Act No. 7 of 2025." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/malawi-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementEntity": "entityId",
  "CompanyRegistration": "registrationId",
  "TaxpayerIdentification": "tpinId",
  "MsmeEligibilityAssessment": "assessmentId",
  "ProcurementPhase": "phaseId",
  "StatuteProvision": "provisionId"
} as const;
export const ACTION_BINDINGS = {
  "register-procurement-entity": {
    "objectType": "ProcurementEntity",
    "primaryKey": "entityId"
  },
  "assess-msme-eligibility": {
    "objectType": "MsmeEligibilityAssessment",
    "primaryKey": "assessmentId"
  },
  "advance-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "phaseId"
  },
  "validate-taxpayer-identification": {
    "objectType": "TaxpayerIdentification",
    "primaryKey": "tpinId"
  },
  "suspend-company-registration": {
    "objectType": "CompanyRegistration",
    "primaryKey": "registrationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
