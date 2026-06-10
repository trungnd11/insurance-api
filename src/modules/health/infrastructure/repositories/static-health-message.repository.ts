import { Injectable } from "@nestjs/common";
import { type HealthMessageRepository } from "@/modules/health/domain/repositories/health-message.repository";

@Injectable()
export class StaticHealthMessageRepository implements HealthMessageRepository {
  getMessage(): string {
    return "Hello World!";
  }
}
