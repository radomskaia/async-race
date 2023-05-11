import { BaseForm } from '@/components/car-form/base-form';
import { errorHandler, getRandomHEX } from '@/utilities/utilities';
import { FormButtonsConfig } from '@/types/button-types';
import { ActionType } from '@/types/event-emitter-types';
import { DIContainer } from '@/services/di-container';
import { ServiceName } from '@/types/di-container-types';
import { StorageKeys } from '@/types/session-storage-types';

export class CreateForm extends BaseForm {
  constructor() {
    super();
    this.addFormButton();
    const storage = DIContainer.getInstance().getService(ServiceName.STORAGE);
    window.addEventListener('beforeunload', () => {
      storage.save(StorageKeys.carProperties, this.getFormData());
    });
    this.registerEvent(ActionType.changeRoute, () => {
      storage.save(StorageKeys.carProperties, this.getFormData());
    });
  }

  protected formHandler(event: Event): void {
    event.preventDefault();
    let formData;
    try {
      formData = this.getFormData();
    } catch (error) {
      errorHandler(error);
      return;
    }

    this.apiService
      .createCar(formData)
      .then(() => {
        this.nameElement.resetValue();
        this.colorElement.value = getRandomHEX();
        DIContainer.getInstance()
          .getService(ServiceName.EVENT_EMITTER)
          .notify({ type: ActionType.listUpdated, data: [null, true] });
      })
      .catch(errorHandler);
  }

  private addFormButton(): void {
    const confirmButton = BaseForm.createButton(FormButtonsConfig.CONFIRM);
    this.appendElement(confirmButton.getElement());
    confirmButton.addRaceListeners();
  }
}
