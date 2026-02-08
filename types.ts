
export interface PaymentMethod {
  id: string;
  name: string;
  description?: string;
  accountName: string;
  accountNumber: string;
  qrImage: string;
  color: string;
  textColor: string;
  icon: string;
}

export enum PaymentMethodId {
  KBZ_PAY = 'kbz-pay',
  WAVE_PAY = 'wave-pay',
  AYA_PAY = 'aya-pay',
  UAB_PAY = 'uab-pay',
}
