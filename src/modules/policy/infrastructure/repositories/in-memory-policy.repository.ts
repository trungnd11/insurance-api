import { Injectable } from "@nestjs/common";
import { Policy } from "@/modules/policy/domain/entities/policy.entity";
import { PolicyRepository } from "@/modules/policy/domain/repositories/policy.repository";

@Injectable()
export class InMemoryPolicyRepository implements PolicyRepository {
  private readonly policies: Policy[] = [];

  save(policy: Policy): Promise<void> {
    this.policies.push(policy);

    return Promise.resolve();
  }

  findAll(): Promise<Policy[]> {
    return Promise.resolve([...this.policies]);
  }
}
