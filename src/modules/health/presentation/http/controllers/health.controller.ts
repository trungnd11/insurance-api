import { Controller, Get } from "@nestjs/common";
import { ApiOkResponse, ApiOperation, ApiTags } from "@nestjs/swagger";
import { GetHealthMessageUseCase } from "@/modules/health/application/use-cases/get-health-message.use-case";

@ApiTags("health")
@Controller()
export class HealthController {
  constructor(private readonly getHealthMessageUseCase: GetHealthMessageUseCase) {}

  @Get()
  @ApiOperation({ summary: "Health check endpoint" })
  @ApiOkResponse({ description: "Returns a simple health message.", type: String })
  getHello(): string {
    return this.getHealthMessageUseCase.execute();
  }
}
