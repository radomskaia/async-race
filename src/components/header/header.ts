import utilitiesStyles from '@/styles/utilities.module.css';
import styles from '@/components/header/header.module.css';
import { BaseComponent } from '@/components/base-component';
import { ThemeButton } from '@/components/buttons/settings/theme-button';
import { ThemeService } from '@/services/settings/theme-service';
import { APP_NAME, PAGE_PATH } from '@/constants/constants';
import { TextButton } from '@/components/buttons/text-button';
import { BUTTON_TEXT } from '@/constants/buttons-constants';
import { DIContainer } from '@/services/di-container';
import { ServiceName } from '@/types/di-container-types';
import { ActionType } from '@/types/event-emitter-types';

export class Header extends BaseComponent<'header'> {
  private readonly settingsButton = {
    theme: {
      button: ThemeButton,
      action: ThemeService,
    },
  };

  private readonly settingsWrapper: HTMLDivElement;

  private readonly pagesWrapper: HTMLDivElement;

  private disabledConfig: Record<string, string> = {
    [BUTTON_TEXT.TO_WINNERS]: PAGE_PATH.WINNERS,
    [BUTTON_TEXT.TO_GARAGE]: PAGE_PATH.HOME,
  };

  constructor() {
    super();
    this.settingsWrapper = this.createSettingsWrapper();
    this.pagesWrapper = this.createPagesWrapper();
    this.appendElement(this.pagesWrapper, this.settingsWrapper);
  }

  public addSettingsButton(buttonName: keyof typeof this.settingsButton): this {
    const { button: SettingsButton } = this.settingsButton[buttonName];
    const button = new SettingsButton();
    const action = this.settingsButton[buttonName].action.getInstance(button);
    button.addToggleListener(action);
    this.settingsWrapper.append(button.getElement());
    return this;
  }

  public addPageButton(buttonName: string): this {
    const router = DIContainer.getInstance().getService(ServiceName.ROUTER);
    const button = new TextButton(buttonName);

    button.registerEvent(ActionType.changeRoute, (data: unknown) => {
      const isDisabled = this.disabledConfig[buttonName] === data;
      button.disabledElement(isDisabled);
    });

    button.addListener(() => {
      router.navigateTo(this.disabledConfig[buttonName]);
    });

    if (buttonName !== BUTTON_TEXT.TO_GARAGE) {
      button.addRaceListeners();
    }

    this.pagesWrapper.append(button.getElement());
    return this;
  }

  protected createElement(): HTMLElement {
    const header = this.createDOMElement({
      tagName: 'header',
      classList: [
        styles.header,
        utilitiesStyles.container,
        utilitiesStyles.flex,
        utilitiesStyles.alignCenter,
        utilitiesStyles.justifyBetween,
        utilitiesStyles.widthFull,
      ],
    });

    const headerPrimary = this.createDOMElement({
      tagName: 'h1',
      textContent: APP_NAME,
      classList: [styles.headerPrimary],
    });

    header.append(headerPrimary);
    return header;
  }

  private createSettingsWrapper(): HTMLDivElement {
    return this.createDOMElement({
      tagName: 'div',
      classList: [
        utilitiesStyles.flex,
        utilitiesStyles.center,
        utilitiesStyles.gap30,
        utilitiesStyles.marginInline10,
        styles.icon,
      ],
    });
  }

  private createPagesWrapper(): HTMLDivElement {
    return this.createDOMElement({
      tagName: 'div',
      classList: [
        utilitiesStyles.flex,
        utilitiesStyles.center,
        utilitiesStyles.gap30,
      ],
    });
  }
}
