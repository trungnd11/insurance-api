import { PolicyStatus } from "@/modules/policy/domain/value-objects/policy-status";

export interface PolicyProps {
  id: string;
  policyNumber: string;
  customerName: string;
  premiumAmount: number;
  status: PolicyStatus;
  createdAt: Date;
}

export class Policy {
  private constructor(private readonly props: PolicyProps) {}

  static create(params: { policyNumber: string; customerName: string; premiumAmount: number }): Policy {
    return new Policy({
      id: crypto.randomUUID(),
      policyNumber: params.policyNumber,
      customerName: params.customerName,
      premiumAmount: params.premiumAmount,
      status: PolicyStatus.DRAFT,
      createdAt: new Date(),
    });
  }

  toPrimitives(): PolicyProps {
    return {
      ...this.props,
    };
  }
}
