import { Body, Controller, Get, Post } from "@nestjs/common";
import { ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiTags } from "@nestjs/swagger";
import { CreatePolicyUseCase } from "@/modules/policy/application/use-cases/create-policy.use-case";
import { ListPoliciesUseCase } from "@/modules/policy/application/use-cases/list-policies.use-case";
import { CreatePolicyRequest } from "@/modules/policy/presentation/http/dto/create-policy.request";
import { PolicyResponse } from "@/modules/policy/presentation/http/dto/policy.response";

@ApiTags("policies")
@Controller("policies")
export class PolicyController {
  constructor(
    private readonly createPolicyUseCase: CreatePolicyUseCase,
    private readonly listPoliciesUseCase: ListPoliciesUseCase
  ) {}

  @Get()
  @ApiOperation({ summary: "List policies" })
  @ApiOkResponse({ description: "Returns all policies.", type: PolicyResponse, isArray: true })
  async list(): Promise<PolicyResponse[]> {
    const policies = await this.listPoliciesUseCase.execute();

    return policies.map((policy) => PolicyResponse.fromDomain(policy.toPrimitives()));
  }

  @Post()
  @ApiOperation({ summary: "Create a policy" })
  @ApiCreatedResponse({ description: "Creates a new policy.", type: PolicyResponse })
  async create(@Body() request: CreatePolicyRequest): Promise<PolicyResponse> {
    const policy = await this.createPolicyUseCase.execute({
      policyNumber: request.policyNumber,
      customerName: request.customerName,
      premiumAmount: request.premiumAmount,
    });

    return PolicyResponse.fromDomain(policy.toPrimitives());
  }
}
