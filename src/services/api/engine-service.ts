import type { Injectable } from '@/types/di-container-types';
import { ServiceName } from '@/types/di-container-types';
import { ApiUrls, ERROR_MESSAGES } from '@/constants/constants';
import { DIContainer } from '@/services/di-container';
import type { RequestEngine } from '@/types/api-service-types';
import { EngineStatus, RequestMethod } from '@/types/api-service-types';
import type { RaceData } from '@/types/race-service-types';
import { TypeNames } from '@/types/validator-types';

export class EngineService implements Injectable {
  public name = ServiceName.ENGINE;

  private url = ApiUrls.ENGINE;

  private apiService;

  private validator;

  constructor() {
    const diContainer = DIContainer.getInstance();
    this.apiService = diContainer.getService(ServiceName.API);
    this.validator = diContainer.getService(ServiceName.VALIDATOR);
  }

  public async start(id: number): Promise<RaceData> {
    return this.requestEngine(EngineStatus.STARTED, id);
  }

  public async stop(id: number): Promise<RaceData> {
    return this.requestEngine(EngineStatus.STOPPED, id);
  }

  public async drive(id: number, signal?: AbortSignal): Promise<number> {
    try {
      await this.requestEngine(EngineStatus.DRIVE, id, signal);
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === ERROR_MESSAGES.INVALID_DATA
      ) {
        return id;
      }
      throw error;
    }
    return id;
  }

  private requestEngine: RequestEngine = async (status, id, signal?) => {
    const query = new URLSearchParams({
      id: String(id),
      status,
    });
    const url = `${this.url}?${query.toString()}`;
    const data: unknown = await this.apiService.patchData(url, {
      method: RequestMethod.PATCH,
      signal,
    });
    if (!this.validator.validate(TypeNames.raceData, data)) {
      throw new Error(ERROR_MESSAGES.INVALID_DATA);
    }
    return data;
  };
}
