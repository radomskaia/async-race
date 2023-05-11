import { BaseComponent } from '@/components/base-component';
import utilitiesStyles from '@/styles/utilities.module.css';
import { TextButton } from '@/components/buttons/text-button';
import { MESSAGES, PAGE_PATH } from '@/constants/constants';
import { BUTTON_TEXT } from '@/constants/buttons-constants';
import { ServiceName } from '@/types/di-container-types';
import { DIContainer } from '@/services/di-container';

export class NotFound extends BaseComponent<'div'> {
  private homeButton: TextButton;

  constructor() {
    super();
    this.homeButton = new TextButton(BUTTON_TEXT.TO_GARAGE, () =>
      DIContainer.getInstance()
        .getService<ServiceName.ROUTER>(ServiceName.ROUTER)
        .navigateTo(PAGE_PATH.HOME)
    );
    this.appendElement(this.homeButton.getElement());
  }

  protected createElement(): HTMLDivElement {
    const main = this.createDOMElement({
      tagName: 'div',
      classList: [
        utilitiesStyles.flex,
        utilitiesStyles.container,
        utilitiesStyles.flexColumn,
        utilitiesStyles.center,
        utilitiesStyles.gap30,
      ],
    });

    const text = this.createDOMElement({
      tagName: 'p',
      textContent: MESSAGES.PAGE_NOT_FOUND,
    });

    main.append(text);
    return main;
  }
}
