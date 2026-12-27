import type { Oyun } from '../domain/types';
import { ruhsat } from './bolumler/01-ruhsat';
import { santiye } from './bolumler/02-santiye';
import { kazi } from './bolumler/03-kazi';
import { temel } from './bolumler/04-temel';
import { karkas } from './bolumler/05-karkas';
import { catiDuvar } from './bolumler/06-cati-duvar';
import { tesisat } from './bolumler/07-tesisat';
import { pencereSivaSap } from './bolumler/08-pencere-siva-sap';
import { disYalitim } from './bolumler/09-dis-yalitim';
import { inceIsler } from './bolumler/10-ince-isler';
import { iskan } from './bolumler/11-iskan';
import { BASLANGIC_PARASI } from './ev';
import { FIYATLAR } from './fiyatlar';
import { HATALAR } from './hatalar';
import { ILK_DUZEN } from './ilkDuzen';
import { OLAYLAR } from './olaylar';

export const oyun: Oyun = {
  bolumler: [ruhsat, santiye, kazi, temel, karkas, catiDuvar, tesisat, pencereSivaSap, disYalitim, inceIsler, iskan],
  olaylar: OLAYLAR,
  fiyatlar: FIYATLAR,
  hatalar: HATALAR,
  baslangicPara: BASLANGIC_PARASI,
  ilkDuzen: ILK_DUZEN,
};
