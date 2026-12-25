import { EV_SIRASI, type EvParcasi } from '../../src/domain/evParcalari';
import { BILGI, evModeli, gorunur } from '../../src/ui/ev3b/model';

const parcalar = evModeli();
/** Verilen iş bittiğinde ekranda duran parçaların adları. */
const sonra = (is: EvParcasi | null) => {
  const asama = is ? EV_SIRASI.indexOf(is) + 1 : 0;
  return new Set(parcalar.filter((p) => gorunur(p, asama)).map((p) => p.ad));
};

describe('üç boyutlu ev', () => {
  test('başta yalnız toprak var', () => expect([...sonra(null)]).toEqual(['Toprak']));
  test('dokunulan her parçanın açıklaması var, fazladan açıklama yok', () => {
    expect([...new Set(parcalar.map((p) => p.ad))].sort()).toEqual(Object.keys(BILGI).sort());
  });
  test('temel: önce demir görünür, beton dökülünce demir kapanır, kolon filizi kalır', () => {
    expect(sonra('filiz')).toContain('Temel demiri');
    expect(sonra('filiz')).not.toContain('Radye temel');
    expect(sonra('temel')).not.toContain('Temel demiri');
    expect([...sonra('temel')]).toEqual(expect.arrayContaining(['Radye temel', 'Kolon filizi', 'Su yalıtımı']));
  });
  test('kolon demiri ve etriye betondan önce görünür, beton dökülünce kapanır', () => {
    expect([...sonra('iskeleKalip')]).toEqual(expect.arrayContaining(['Kolon demiri', 'Etriye']));
    expect(sonra('iskeleKalip')).not.toContain('Kolon');
    expect(sonra('kat1')).toContain('Kolon');
    expect(sonra('kat1')).not.toContain('Etriye');
  });
  test('ikinci kat bitince yukarı filiz uzanmaz', () => {
    expect(sonra('kat1')).toContain('Kolon filizi');
    expect(sonra('kat2')).not.toContain('Kolon filizi');
  });
  test('borular ve kablolar tuğladan sonra gelir, sıvayla kapanır', () => {
    for (const ad of ['Su boruları', 'Pis su borusu', 'Elektrik hattı']) {
      expect(sonra('cati'), ad).not.toContain(ad);
      expect(sonra('tesisat'), ad).toContain(ad);
      expect(sonra('siva'), ad).not.toContain(ad);
    }
  });
  test('yerden ısıtma sıvadan sonra serilir, şapla kapanır; parke şapın üstüne gelir', () => {
    expect(sonra('pencere')).not.toContain('Yerden ısıtma');
    expect(sonra('siva')).toContain('Yerden ısıtma');
    expect(sonra('sap')).not.toContain('Yerden ısıtma');
    expect(sonra('sap')).toContain('Şap');
    expect(sonra('kapi')).toContain('Parke');
    expect(sonra('kapi')).not.toContain('Şap');
  });
  test('iç sıva evin dışını kapatmaz: dış tuğla, dış yalıtıma kadar açıkta kalır', () => {
    const disTugla = parcalar.filter((p) => p.ad === 'Tuğla duvar' && p.yon);
    const asama = (is: EvParcasi) => EV_SIRASI.indexOf(is) + 1;
    expect(disTugla.some((p) => gorunur(p, asama('sap')))).toBe(true);
    expect(disTugla.some((p) => gorunur(p, asama('cephe')))).toBe(false);
    expect(sonra('siva')).toContain('Sıva');
  });
  test('dış yalıtım iskelesi iş bitince sökülür, bahçe en son gelir', () => {
    expect(sonra('sap')).toContain('İskele');
    expect(sonra('cephe')).not.toContain('İskele');
    expect(sonra('kapi')).not.toContain('Ağaç');
    expect(sonra('bahce')).toContain('Ağaç');
    expect(sonra('bahce')).not.toContain('Çevirme');
  });
  test('telefonu yormaz: hiçbir aşamada 90’dan çok ayrı çizim yok', () => {
    for (let a = 0; a <= EV_SIRASI.length; a++) expect(parcalar.filter((p) => gorunur(p, a)).length).toBeLessThanOrEqual(90);
  });
});
