import { ApiProperty } from "@nestjs/swagger";

export class CreatePolicyRequest {
  @ApiProperty({ example: "POL-2026-0001" })
  policyNumber!: string;

  @ApiProperty({ example: "Nguyen Van A" })
  customerName!: string;

  @ApiProperty({ example: 1250000 })
  premiumAmount!: number;
}
