import { Module } from "@nestjs/common";
import { GetHealthMessageUseCase } from "@/modules/health/application/use-cases/get-health-message.use-case";
import { HEALTH_MESSAGE_REPOSITORY } from "@/modules/health/domain/repositories/health-message.repository";
import { StaticHealthMessageRepository } from "@/modules/health/infrastructure/repositories/static-health-message.repository";
import { HealthController } from "@/modules/health/presentation/http/controllers/health.controller";

@Module({
  controllers: [HealthController],
  providers: [
    GetHealthMessageUseCase,
    StaticHealthMessageRepository,
    {
      provide: HEALTH_MESSAGE_REPOSITORY,
      useExisting: StaticHealthMessageRepository,
    },
  ],
})
export class HealthModule {}
