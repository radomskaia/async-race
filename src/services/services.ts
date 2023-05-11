import { DIContainer } from '@/services/di-container';
import { ServiceName } from '@/types/di-container-types';
import { Router } from '@/services/router';
import { ApiService } from '@/services/api/api-service';
import { RaceService } from '@/services/race/race-service';
import { EventEmitter } from '@/services/event-emitter';
import { WinnerService } from '@/services/api/winner-service';
import { GarageService } from '@/services/api/garage-service';
import { EngineService } from '@/services/api/engine-service';
import { SessionStorage } from '@/services/session-storage';
import { Validator } from '@/services/validator';

export function registerServices(): void {
  const diContainer = DIContainer.getInstance();
  diContainer.register(ServiceName.ROUTER, Router);
  diContainer.register(ServiceName.API, ApiService);
  diContainer.register(ServiceName.RACE, RaceService);
  diContainer.register(ServiceName.EVENT_EMITTER, EventEmitter);
  diContainer.register(ServiceName.WINNER, WinnerService);
  diContainer.register(ServiceName.GARAGE, GarageService);
  diContainer.register(ServiceName.ENGINE, EngineService);
  diContainer.register(ServiceName.STORAGE, SessionStorage);
  diContainer.register(ServiceName.VALIDATOR, Validator);
}
