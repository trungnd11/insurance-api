import { Policy } from "@/modules/policy/domain/entities/policy.entity";

export const POLICY_REPOSITORY = Symbol("POLICY_REPOSITORY");

export interface PolicyRepository {
  save(policy: Policy): Promise<void>;
  findAll(): Promise<Policy[]>;
}
