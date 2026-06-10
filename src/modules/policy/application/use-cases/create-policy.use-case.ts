import { Inject, Injectable } from "@nestjs/common";
import { CreatePolicyCommand } from "@/modules/policy/application/dto/create-policy.command";
import { Policy } from "@/modules/policy/domain/entities/policy.entity";
import { POLICY_REPOSITORY, type PolicyRepository } from "@/modules/policy/domain/repositories/policy.repository";

@Injectable()
export class CreatePolicyUseCase {
  constructor(
    @Inject(POLICY_REPOSITORY)
    private readonly policyRepository: PolicyRepository
  ) {}

  async execute(command: CreatePolicyCommand): Promise<Policy> {
    const policy = Policy.create(command);

    await this.policyRepository.save(policy);

    return policy;
  }
}
