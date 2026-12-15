import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assessMsmeEligibility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualTurnover: {
      displayName: 'AnnualTurnover';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    assessedEntityId: {
      displayName: 'AssessedEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    assessmentId: {
      displayName: 'AssessmentId';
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
    employeeCount: {
      displayName: 'EmployeeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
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
    isEligible: {
      displayName: 'IsEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    setAsideCategory: {
      displayName: 'SetAsideCategory';
      multiplicity: false;
      nullable: true;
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
   * Run the PPDA s.62(11) 60%/40% set-aside eligibility check against employee count and annual turnover thresholds.
   */
  export interface Params {
    readonly annualTurnover?: ActionParam.PrimitiveType<'double'> | null;

    readonly assessedEntityId: ActionParam.PrimitiveType<'string'>;

    readonly assessmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly assessmentId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly employeeCount: ActionParam.PrimitiveType<'integer'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly setAsideCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the PPDA s.62(11) 60%/40% set-aside eligibility check against employee count and annual turnover thresholds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assessMsmeEligibility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assessMsmeEligibility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the PPDA s.62(11) 60%/40% set-aside eligibility check against employee count and annual turnover thresholds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [annualTurnover]
 * @param {ActionParam.PrimitiveType<"string">} assessedEntityId
 * @param {ActionParam.PrimitiveType<"timestamp">} assessmentDate
 * @param {ActionParam.PrimitiveType<"string">} assessmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} employeeCount
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEligible]
 * @param {ActionParam.PrimitiveType<"string">} [setAsideCategory]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assessMsmeEligibility extends ActionDefinition<assessMsmeEligibility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessMsmeEligibility';
    description: 'Run the PPDA s.62(11) 60%/40% set-aside eligibility check against employee count and annual turnover thresholds.';
    displayName: 'Assess MSME Eligibility';
    modifiedEntities: {
      MsmeEligibilityAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: assessMsmeEligibility.ParamsDefinition;
    rid: 'ri.action.assess-msme-eligibility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assess-msme-eligibility';

    signatures: assessMsmeEligibility.Signatures;
  };
  apiName: 'assessMsmeEligibility';
  type: 'action';
  unsanitizedApiName: 'assess-msme-eligibility';
  osdkMetadata: typeof $osdkMetadata;
}

export const assessMsmeEligibility: assessMsmeEligibility = {
  apiName: 'assessMsmeEligibility',
  type: 'action',
  unsanitizedApiName: 'assess-msme-eligibility',
  osdkMetadata: $osdkMetadata,
};
