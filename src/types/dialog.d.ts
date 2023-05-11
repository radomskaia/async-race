// TypeScript 4.6 lib.dom lacks these HTMLDialogElement members (restored in TS 4.8).
interface HTMLDialogElement {
  open: boolean;
  returnValue: string;
  close(returnValue?: string): void;
  show(): void;
  showModal(): void;
}
