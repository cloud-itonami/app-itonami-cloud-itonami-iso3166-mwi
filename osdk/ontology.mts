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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-mwi under ADR-2608130100 and ADR-0093.",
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

export const objProcurementEntity = defineObject({
  apiName: "ProcurementEntity",
  displayName: "Procurement Entity",
  pluralDisplayName: "Procurement Entitys",
  description: "A public-sector entity registered with PPDA for procurement under Act No. 7 of 2025.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    registrationNumber: str(),
    registrationDate: ts(),
    isActive: bool(),
    sectorCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompanyRegistration = defineObject({
  apiName: "CompanyRegistration",
  displayName: "Company Registration",
  pluralDisplayName: "Company Registrations",
  description: "A business/company registration record held by CRIPC (successor to Registrar General's Department since 1 April 2026).",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    companyName: str(),
    incorporationDate: ts(),
    companyType: str(),
    paidUpCapital: dbl(),
    isActive: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxpayerIdentification = defineObject({
  apiName: "TaxpayerIdentification",
  displayName: "Taxpayer Identification",
  pluralDisplayName: "Taxpayer Identifications",
  description: "An MRA Taxpayer Identification Number (TPIN) registration record.",
  primaryKeyPropertyApiName: "tpinId",
  titlePropertyApiName: "tpinId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tpinId: str(),
    registeredEntityId: str(),
    issueDate: ts(),
    taxCategory: str(),
    isValid: bool(),
    registrationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMsmeEligibilityAssessment = defineObject({
  apiName: "MsmeEligibilityAssessment",
  displayName: "MSME Eligibility Assessment",
  pluralDisplayName: "MSME Eligibility Assessments",
  description: "An assessment of whether an entity qualifies for PPDA s.62(11) 60%/40% national-competitive-bidding MSME procurement set-aside.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    assessedEntityId: str(),
    assessmentDate: ts(),
    employeeCount: int(),
    annualTurnover: dbl(),
    isEligible: bool(),
    setAsideCategory: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A phase in the PPDA procurement lifecycle for a given entity or tender.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    phaseOrder: int(),
    startDate: ts(),
    endDate: ts(),
    isCompleted: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A specific provision from Act No. 7 of 2025 or related Malawi statute used for compliance governance.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    actNumber: str(),
    sectionNumber: str(),
    subsectionNumber: str(),
    provisionText: str(),
    effectiveDate: ts(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasCompanyRegistration = defineLink({
  apiName: "hasCompanyRegistration",
  one: {
    object: objProcurementEntity,
    metadata: {
      apiName: "companyRegistrations",
      displayName: "companyRegistrations",
      pluralDisplayName: "companyRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompanyRegistration,
    metadata: {
      apiName: "procurementEntity",
      displayName: "procurementEntity",
      pluralDisplayName: "procurementEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHoldsTaxpayerIdentification = defineLink({
  apiName: "holdsTaxpayerIdentification",
  one: {
    object: objCompanyRegistration,
    metadata: {
      apiName: "taxpayerIdentifications",
      displayName: "taxpayerIdentifications",
      pluralDisplayName: "taxpayerIdentifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxpayerIdentification,
    metadata: {
      apiName: "companyRegistration",
      displayName: "companyRegistration",
      pluralDisplayName: "companyRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registrationId",
});

export const linkUndergoesEligibilityAssessment = defineLink({
  apiName: "undergoesEligibilityAssessment",
  one: {
    object: objProcurementEntity,
    metadata: {
      apiName: "eligibilityAssessments",
      displayName: "eligibilityAssessments",
      pluralDisplayName: "eligibilityAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMsmeEligibilityAssessment,
    metadata: {
      apiName: "procurementEntity",
      displayName: "procurementEntity",
      pluralDisplayName: "procurementEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProceedsThroughPhase = defineLink({
  apiName: "proceedsThroughPhase",
  one: {
    object: objProcurementEntity,
    metadata: {
      apiName: "procurementPhases",
      displayName: "procurementPhases",
      pluralDisplayName: "procurementPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "procurementEntity",
      displayName: "procurementEntity",
      pluralDisplayName: "procurementEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByProvision = defineLink({
  apiName: "governedByProvision",
  one: {
    object: objProcurementPhase,
    metadata: {
      apiName: "governingProvisions",
      displayName: "governingProvisions",
      pluralDisplayName: "governingProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "procurementPhase",
      displayName: "procurementPhase",
      pluralDisplayName: "procurementPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const actionRegisterProcurementEntity = defineCreateObjectAction({
  objectType: objProcurementEntity,
  apiName: "register-procurement-entity",
  displayName: "Register Procurement Entity",
  description: "Create a new PPDA procurement registration record for a public-sector entity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    registrationNumber: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessMsmeEligibility = defineCreateObjectAction({
  objectType: objMsmeEligibilityAssessment,
  apiName: "assess-msme-eligibility",
  displayName: "Assess MSME Eligibility",
  description: "Run the PPDA s.62(11) 60%/40% set-aside eligibility check against employee count and annual turnover thresholds.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    assessedEntityId: reqStr(),
    assessmentDate: reqTs(),
    employeeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProcurementPhase = defineCreateObjectAction({
  objectType: objProcurementPhase,
  apiName: "advance-procurement-phase",
  displayName: "Advance Procurement Phase",
  description: "Mark the current procurement phase as completed and transition to the next phase.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    startDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateTaxpayerIdentification = defineCreateObjectAction({
  objectType: objTaxpayerIdentification,
  apiName: "validate-taxpayer-identification",
  displayName: "Validate Taxpayer Identification",
  description: "Re-validate an MRA TPIN against current MRA records and update validity status.",
  status: "active",
  parameterConfiguration: {
    tpinId: reqStr(),
    registeredEntityId: reqStr(),
    issueDate: reqTs(),
    taxCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuspendCompanyRegistration = defineCreateObjectAction({
  objectType: objCompanyRegistration,
  apiName: "suspend-company-registration",
  displayName: "Suspend Company Registration",
  description: "Flag a CRIPC company registration as inactive pending compliance review.",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    companyName: reqStr(),
    incorporationDate: reqTs(),
    companyType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
