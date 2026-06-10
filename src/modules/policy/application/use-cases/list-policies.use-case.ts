import { Inject, Injectable } from "@nestjs/common";
import { POLICY_REPOSITORY, type PolicyRepository } from "@/modules/policy/domain/repositories/policy.repository";
import { Policy } from "@/modules/policy/domain/entities/policy.entity";

@Injectable()
export class ListPoliciesUseCase {
  constructor(
    @Inject(POLICY_REPOSITORY)
    private readonly policyRepository: PolicyRepository
  ) {}

  execute(): Promise<Policy[]> {
    return this.policyRepository.findAll();
  }
}
