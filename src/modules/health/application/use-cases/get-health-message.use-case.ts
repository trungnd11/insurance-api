import { Inject, Injectable } from "@nestjs/common";
import {
  HEALTH_MESSAGE_REPOSITORY,
  type HealthMessageRepository,
} from "@/modules/health/domain/repositories/health-message.repository";

@Injectable()
export class GetHealthMessageUseCase {
  constructor(
    @Inject(HEALTH_MESSAGE_REPOSITORY)
    private readonly healthMessageRepository: HealthMessageRepository
  ) {}

  execute(): string {
    return this.healthMessageRepository.getMessage();
  }
}
