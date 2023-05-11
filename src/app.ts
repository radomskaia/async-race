import { Header } from '@/components/header/header';
import { appRoutes } from '@/pages/routes';
import { BUTTON_TEXT } from '@/constants/buttons-constants';
import { ServiceName } from '@/types/di-container-types';
import { registerServices } from '@/services/services';
import { DIContainer } from '@/services/di-container';
import { WinnerModal } from '@/components/modal/winner-modal';

export function app(): void {
  registerServices();

  const { body } = document;
  const header = new Header()
    .addSettingsButton(BUTTON_TEXT.THEME)
    .addPageButton(BUTTON_TEXT.TO_GARAGE)
    .addPageButton(BUTTON_TEXT.TO_WINNERS)
    .getElement();

  const main = document.createElement('main');
  body.append(header, main);

  DIContainer.getInstance()
    .getService(ServiceName.ROUTER)
    .setContainer(main)
    .addRoutes(appRoutes);
  WinnerModal.getInstance();
}
