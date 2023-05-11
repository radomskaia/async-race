import type {
  FullData,
  GetWinnersHandler,
  Winner,
} from '@/types/api-service-types';
import { ApiUrls, ERROR_MESSAGES } from '@/constants/constants';
import type { Injectable } from '@/types/di-container-types';
import { ServiceName } from '@/types/di-container-types';
import { DIContainer } from '@/services/di-container';
import { ActionType } from '@/types/event-emitter-types';
import { TypeNames } from '@/types/validator-types';

export class WinnerService implements Injectable {
  public name = ServiceName.WINNER;

  private url = ApiUrls.WINNERS;

  private apiService;

  private diContainer;

  private validator;

  constructor() {
    this.diContainer = DIContainer.getInstance();
    this.apiService = this.diContainer.getService(ServiceName.API);
    this.validator = this.diContainer.getService(ServiceName.VALIDATOR);
  }

  private static createData(newData: Winner, oldData?: Winner): Winner {
    if (!oldData) {
      return newData;
    }
    return {
      id: newData.id,
      wins: newData.wins + oldData.wins,
      time: Math.min(newData.time, oldData.time),
    };
  }

  public deleteWinner(id: number): Promise<void> {
    const url = `${this.url}/${id}`;
    return this.apiService.deleteData(url);
  }

  public async create(data: Winner): Promise<void> {
    let initData: Winner | undefined;
    let isCreate = false;
    try {
      initData = await this.getWinner(data.id);
    } catch {
      isCreate = true;
    } finally {
      const newData = WinnerService.createData(data, initData);
      const url = isCreate ? this.url : `${this.url}/${data.id}`;
      void (isCreate
        ? this.apiService.createData(url, newData)
        : this.apiService.updateData(url, newData));
      void this.notify(newData);
    }
  }

  public async notify(winnerData: Winner): Promise<void> {
    const { id } = winnerData;
    const data = await this.diContainer
      .getService(ServiceName.GARAGE)
      .getCar(id);
    this.diContainer.getService(ServiceName.EVENT_EMITTER).notify({
      type: ActionType.winnerDetected,
      data: { name: data.name, id, time: winnerData.time },
    });
  }

  public async getWinner(id: number): Promise<Winner> {
    const url = `${this.url}/${id}`;
    const data: unknown = await this.apiService.getData(url);
    if (
      !this.validator.validate(TypeNames.responseData, data) ||
      !this.validator.validate(TypeNames.winner, data.data)
    ) {
      throw new Error(ERROR_MESSAGES.INVALID_DATA);
    }
    return data.data;
  }

  public getPage: GetWinnersHandler = async (parameters) => {
    const query = new URLSearchParams({
      _page: String(parameters.page),
      _limit: String(parameters.limit),
      _sort: parameters.sort,
      _order: parameters.order,
    });
    const url = `${this.url}?${query.toString()}`;
    const data: unknown = await this.apiService.getData(url);
    if (!this.validator.validate(TypeNames.responseWinnerData, data)) {
      throw new Error(ERROR_MESSAGES.INVALID_DATA);
    }
    const garageService = this.diContainer.getService(ServiceName.GARAGE);
    const fullData: FullData[] = await Promise.all(
      data.data.map(async (winner) => ({
        ...winner,
        ...(await garageService.getCar(winner.id)),
      }))
    );
    return { count: data.count, data: fullData };
  };
}
