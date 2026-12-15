import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateTaxpayerIdentification {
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
    issueDate: {
      displayName: 'IssueDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registeredEntityId: {
      displayName: 'RegisteredEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationId: {
      displayName: 'RegistrationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    taxCategory: {
      displayName: 'TaxCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tpinId: {
      displayName: 'TpinId';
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
   * Re-validate an MRA TPIN against current MRA records and update validity status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issueDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registeredEntityId: ActionParam.PrimitiveType<'string'>;

    readonly registrationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly taxCategory: ActionParam.PrimitiveType<'string'>;

    readonly tpinId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-validate an MRA TPIN against current MRA records and update validity status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateTaxpayerIdentification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateTaxpayerIdentification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-validate an MRA TPIN against current MRA records and update validity status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issueDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isValid]
 * @param {ActionParam.PrimitiveType<"string">} registeredEntityId
 * @param {ActionParam.PrimitiveType<"string">} [registrationId]
 * @param {ActionParam.PrimitiveType<"string">} taxCategory
 * @param {ActionParam.PrimitiveType<"string">} tpinId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateTaxpayerIdentification extends ActionDefinition<validateTaxpayerIdentification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateTaxpayerIdentification';
    description: 'Re-validate an MRA TPIN against current MRA records and update validity status.';
    displayName: 'Validate Taxpayer Identification';
    modifiedEntities: {
      TaxpayerIdentification: {
        created: true;
        modified: false;
      };
    };
    parameters: validateTaxpayerIdentification.ParamsDefinition;
    rid: 'ri.action.validate-taxpayer-identification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-taxpayer-identification';

    signatures: validateTaxpayerIdentification.Signatures;
  };
  apiName: 'validateTaxpayerIdentification';
  type: 'action';
  unsanitizedApiName: 'validate-taxpayer-identification';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateTaxpayerIdentification: validateTaxpayerIdentification = {
  apiName: 'validateTaxpayerIdentification',
  type: 'action',
  unsanitizedApiName: 'validate-taxpayer-identification',
  osdkMetadata: $osdkMetadata,
};
