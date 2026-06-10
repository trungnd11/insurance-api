import { Module } from "@nestjs/common";
import { HealthModule } from "@/modules/health/health.module";
import { PolicyModule } from "@/modules/policy/policy.module";

@Module({
  imports: [HealthModule, PolicyModule],
})
export class AppModule {}
