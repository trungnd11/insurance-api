export const HEALTH_MESSAGE_REPOSITORY = Symbol("HEALTH_MESSAGE_REPOSITORY");

export interface HealthMessageRepository {
  getMessage(): string;
}
