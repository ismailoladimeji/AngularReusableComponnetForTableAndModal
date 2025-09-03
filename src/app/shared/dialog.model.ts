export class DialogModel {
  width?: string;
  minWidth?: string;
  hasBackdrop?: boolean;
  height?: string;
  data?: DataModel;
}

export interface DataModel {
  title: string;
  isNo?: boolean;
  yesText?: string;
  noText?: string;
}
