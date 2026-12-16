import type { ComponentType } from "react";
import {
  BaleIcon,
  JabamaIcon,
  NeshanIcon,
  NobitexIcon,
  PayPingIcon,
  SepIcon,
  TipaxIcon,
  ZarinPalIcon,
  ZibalIcon,
} from "@/icons/brands";
import {
  BaleColorIcon,
  BazaarPayColorIcon,
  GapGptColorIcon,
  KavenegarColorIcon,
  LiaraColorIcon,
  NeshanColorIcon,
  NobitexColorIcon,
  SepColorIcon,
  ZarinPalColorIcon,
} from "@/icons/brands-color";
import {
  BazaarPayIcon,
  CandooSmsIcon,
  FinnotechIcon,
  FreeSmsIcon,
  GapGptIcon,
  GfwApiIcon,
  HamraveshIcon,
  HibanaIcon,
  IranDargahIcon,
  IranServerIcon,
  IrNotiIcon,
  KavenegarIcon,
  LiaraIcon,
  NetArzIcon,
  NovinMsgIcon,
  OneXAiIcon,
  OtpyIcon,
  PayamResanIcon,
  SmsIrIcon,
  WallexIcon,
  ZharfIcon,
} from "@/icons/brands-extra";

type BrandMark = {
  Icon: ComponentType<{ size?: number }>;
  size: number;
};

/** Brand marks we hold for services. */
export const BRAND_MARKS: Partial<Record<string, BrandMark>> = {
  "1xai": { Icon: OneXAiIcon, size: 24 },
  bale: { Icon: BaleIcon, size: 22 },
  bazaarpay: { Icon: BazaarPayIcon, size: 24 },
  candoosms: { Icon: CandooSmsIcon, size: 24 },
  finnotech: { Icon: FinnotechIcon, size: 34 },
  "free-sms": { Icon: FreeSmsIcon, size: 24 },
  gapgpt: { Icon: GapGptIcon, size: 24 },
  gfwapi: { Icon: GfwApiIcon, size: 24 },
  hamravesh: { Icon: HamraveshIcon, size: 24 },
  hibana: { Icon: HibanaIcon, size: 24 },
  irandargah: { Icon: IranDargahIcon, size: 36 },
  iranserver: { Icon: IranServerIcon, size: 36 },
  irnoti: { Icon: IrNotiIcon, size: 24 },
  jabama: { Icon: JabamaIcon, size: 22 },
  kavenegar: { Icon: KavenegarIcon, size: 24 },
  liara: { Icon: LiaraIcon, size: 32 },
  neshan: { Icon: NeshanIcon, size: 22 },
  netarz: { Icon: NetArzIcon, size: 24 },
  nobitex: { Icon: NobitexIcon, size: 24 },
  novinmsg: { Icon: NovinMsgIcon, size: 24 },
  otpy: { Icon: OtpyIcon, size: 24 },
  "payam-resan": { Icon: PayamResanIcon, size: 34 },
  payping: { Icon: PayPingIcon, size: 22 },
  sep: { Icon: SepIcon, size: 28 },
  "sms-ir": { Icon: SmsIrIcon, size: 28 },
  tipax: { Icon: TipaxIcon, size: 24 },
  wallex: { Icon: WallexIcon, size: 36 },
  zarinpal: { Icon: ZarinPalIcon, size: 24 },
  zharf: { Icon: ZharfIcon, size: 34 },
  zibal: { Icon: ZibalIcon, size: 22 },
};

type ColoredBrandMark = {
  Icon: ComponentType<{ size?: number }>;
  /** Size beside the label in the compact popular-service chips. */
  chipSize: number;
};

/** Full-colour marks for the hand-picked popular services. */
export const COLORED_BRAND_MARKS: Partial<Record<string, ColoredBrandMark>> = {
  bale: { Icon: BaleColorIcon, chipSize: 16 },
  bazaarpay: { Icon: BazaarPayColorIcon, chipSize: 17 },
  gapgpt: { Icon: GapGptColorIcon, chipSize: 16 },
  kavenegar: { Icon: KavenegarColorIcon, chipSize: 16 },
  liara: { Icon: LiaraColorIcon, chipSize: 21 },
  neshan: { Icon: NeshanColorIcon, chipSize: 16 },
  nobitex: { Icon: NobitexColorIcon, chipSize: 16 },
  sep: { Icon: SepColorIcon, chipSize: 20 },
  zarinpal: { Icon: ZarinPalColorIcon, chipSize: 17 },
};
