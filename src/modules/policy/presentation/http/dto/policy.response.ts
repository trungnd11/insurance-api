import { ApiProperty } from "@nestjs/swagger";
import { PolicyProps } from "@/modules/policy/domain/entities/policy.entity";
import { PolicyStatus } from "@/modules/policy/domain/value-objects/policy-status";

export class PolicyResponse {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  policyNumber!: string;

  @ApiProperty()
  customerName!: string;

  @ApiProperty()
  premiumAmount!: number;

  @ApiProperty({ enum: PolicyStatus })
  status!: PolicyStatus;

  @ApiProperty()
  createdAt!: Date;

  static fromDomain(policy: PolicyProps): PolicyResponse {
    return {
      id: policy.id,
      policyNumber: policy.policyNumber,
      customerName: policy.customerName,
      premiumAmount: policy.premiumAmount,
      status: policy.status,
      createdAt: policy.createdAt,
    };
  }
}
