import { Module } from "@nestjs/common";
import { CreatePolicyUseCase } from "@/modules/policy/application/use-cases/create-policy.use-case";
import { ListPoliciesUseCase } from "@/modules/policy/application/use-cases/list-policies.use-case";
import { POLICY_REPOSITORY } from "@/modules/policy/domain/repositories/policy.repository";
import { InMemoryPolicyRepository } from "@/modules/policy/infrastructure/repositories/in-memory-policy.repository";
import { PolicyController } from "@/modules/policy/presentation/http/controllers/policy.controller";

@Module({
  controllers: [PolicyController],
  providers: [
    CreatePolicyUseCase,
    ListPoliciesUseCase,
    InMemoryPolicyRepository,
    {
      provide: POLICY_REPOSITORY,
      useExisting: InMemoryPolicyRepository,
    },
  ],
})
export class PolicyModule {}
