/**
 * Rehber yazıları. SEO otomasyonu buraya yeni kayıt ekler.
 * Kural: doğal ve insan elinden çıkmış Türkçe, tek bir hedef arama ifadesi,
 * sahadan gerçek örnek, kısa paragraf, gerçekten sorulan sorular ve site içi bağlantı.
 */
export interface BlogSection {
  h: string;
  p: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  keyword: string;
  date: string; // YYYY-MM-DD
  updated?: string;
  readingMin: number;
  /** Gerçek iş fotoğrafı yolu (public/ altında). Boşsa markalı kapak otomatik üretilir. */
  image?: string;
  imageAlt?: string;
  excerpt: string;
  intro: string;
  sections: BlogSection[];
  faq: { q: string; a: string }[];
  related: { label: string; href: string }[];
  /** true ise Sincan adresi/ifadesi gizlenir (Çankaya bölgesi yazıları) */
  hideBase?: boolean;
}

export const posts: BlogPost[] = [
  {
    slug: 'elektrik-kesintisi-mi-ariza-mi',
    title: 'Elektrik Kesintisi mi, Evdeki Arıza mı? Ankara’da Ayırt Etmenin Pratik Yolu',
    description:
      'Elektrik gitti ama kesinti mi yoksa evinizdeki arıza mı? Ankara’da sahadan üç dakikalık kontrol listesi, nelere dokunmamak gerektiği ve ne zaman elektrikçi çağırmalı. Demir Elektrik: 0506 092 58 16.',
    keyword: 'elektrik kesintisi mi arıza mı',
    date: '2026-09-19',
    readingMin: 6,
    excerpt:
      'Elektrik gittiğinde ilk üç dakikada yapacağınız birkaç kontrol, beklemekle elektrikçi çağırmak arasındaki farkı ortaya koyar. Ankara’da en sık çıktığımız çağrılardan yola çıkarak anlattık.',
    intro:
      'Elektrik gittiğinde insanın ilk refleksi beklemek oluyor: “Herhalde kesintidir, birazdan gelir.” Bazen gerçekten öyle. Ama Ankara’da gittiğimiz çağrıların azımsanmayacak bir kısmında ev sahibi saatlerce kesinti sandığı için beklemiş, sonra sorunun kendi panosunda olduğu ortaya çıkmış oluyor. Bu iki durumu ayırmak aslında zor değil; birkaç dakikalık doğru kontrol yetiyor.',
    sections: [
      {
        h: 'İlk soru: elektrik sadece sizde mi yok?',
        p: [
          'En hızlı ayrım burada yapılır. Apartmandaysanız merdiven boşluğunun lambasına, karşı bloktaki pencerelere, sokak aydınlatmasına bakın. Komşularda da yoksa büyük ihtimalle bölgesel bir kesinti var ve yapılacak şey beklemek. Sadece sizde yoksa sorun sizin sayacınızdan sonraki tarafta, yani evin içindedir.',
          'Gece bakıyorsanız sokak lambaları yanıltabilir; bazı hatlarda sokak aydınlatması ayrı beslenir. Böyle bir durumda komşu dairenin kapısını çalmak en kesin yöntem. Müstakil evde ya da villadaysanız en yakın komşuya veya sokağın diğer ucundaki eve bakmak gerekir.',
          'Ankara’da dağıtım Başkent EDAŞ’ta; planlı kesintileri ve arıza bildirimlerini kendi kesinti sorgulama sayfasından ya da 186 hattından teyit edebilirsiniz. Orada sizin adresiniz için bir kayıt görünmüyor ve komşuların elektriği varsa, gerisi bizim işimiz.',
        ],
      },
      {
        h: 'Evin tamamında mı, yoksa bir bölümünde mi yok?',
        p: [
          'Bu sorunun cevabı, sorunun nerede olduğunu neredeyse tek başına söyler. Salon yanıyor ama mutfak karanlıksa bu kesinti değildir; o hattın sigortası düşmüştür ya da bir bağlantı noktası kopmuştur. Kesinti tüm daireyi birden etkiler, seçici davranmaz.',
          'Evin tamamı karanlıksa da hemen kesinti demeyin. Ana şalter ya da kaçak akım rölesi düşmüşse sonuç aynı görünür: her yer karanlık. Fark, panoya bakınca ortaya çıkar.',
          'Elektriğin tamamen gitmediği, ama ışıkların kısılıp parladığı, bazı prizlerin zayıf çalıştığı bir durum varsa bu üçüncü ve en tehlikeli senaryodur. Buna sahada “nötr kopması” diyoruz. Cihazlara gelen gerilim dengesizleşir; buzdolabı ve televizyon gibi cihazlar bu yüzden zarar görebilir. Böyle bir belirtide beklemeyin, ana şalteri indirip arayın.',
        ],
      },
      {
        h: 'Panoya bakarken nelere dikkat edeceksiniz',
        p: [
          'Sigorta kutusunu açın ve kollara bakın. Aşağı düşmüş tek bir sigorta varsa o hatta bir sorun var demektir: çoğunlukla o bölgedeki bir cihaz, ıslanmış bir priz ya da yorulmuş bir bağlantı. Kolu bir kez kaldırmayı deneyebilirsiniz. Tekrar düşüyorsa ısrar etmeyin; ikinci, üçüncü denemede sigortayı zorlamak arızayı büyütür.',
          'Genelde diğerlerinden geniş olan ve üzerinde test düğmesi bulunan eleman kaçak akım rölesidir. Düşen oysa, tesisatta ya da bir cihazda kaçak var demektir. Kaçak akım rölesi keyfinden atmaz; attıysa görevini yapmıştır. Bu durumda tek tek sigortaları indirip hangisinin röleyi attırdığını bulmak mümkündür, ama ıslak zeminde ya da tereddütle yapılacak bir iş değildir.',
          'Hiçbir sigorta düşmemiş, her şey yukarıda ama elektrik yoksa sorun panodan öncesindedir: sayaç çıkışı, kolon hattı ya da apartman girişindeki ana sigorta. Ankara’nın eski yapılı binalarında sayaç klemensinin gevşemesi ve orada ısınıp temasın kesilmesi sık karşılaştığımız bir durum. Bu bölgeye müdahale sizin işiniz değil; kapağını açmayın.',
        ],
      },
      {
        h: 'Kesinti sanılan ama arıza çıkan tipik çağrılar',
        p: [
          'Geçen kış Etimesgut’ta bir daireye gittiğimizde ev sahibi neredeyse beş saattir bekliyordu; komşularda elektrik olduğunu fark etmemişti, çünkü karşı blok zaten karanlık bir sokağa bakıyordu. Sorun ana şalterin altındaki gevşemiş bir klemensti, on beş dakikada bitti.',
          'Bir başka örnek Yenimahalle’den: müşteri “bizim sokakta hep kesinti olur” diye beklemiş, sabah sigortanın tekrar tekrar attığını fark etmiş. Nedeni balkondaki prize takılı, içine su kaçmış bir uzatma kablosuydu. Böyle durumlar bekleyerek düzelmez; aksine sigortayı her kaldırışta biraz daha kötüleşir.',
          'Tersi de oluyor: bazen gerçekten kesintidir ve biz yola çıkmadan telefonda anlaşılır. Bu yüzden aradığınızda önce birkaç soru soruyoruz. Sorun kesintiyse bunu söylüyoruz; boşuna yol masrafı çıkarmanın anlamı yok.',
        ],
      },
      {
        h: 'Biz gelene kadar yapılacaklar ve yapılmayacaklar',
        p: [
          'Yapılacaklar kısa: elektrikli ısıtıcı, ütü, şarj cihazı gibi cihazların fişini çekin. Elektrik geri geldiğinde hepsi aynı anda devreye girerse sigorta yeniden atabilir. Buzdolabının kapağını mümkün olduğunca kapalı tutun, içindekiler birkaç saat dayanır. Aydınlatma için mum yerine telefon feneri ya da pilli lamba tercih edin.',
          'Yapılmayacaklar daha önemli: sigortayı arka arkaya kaldırıp indirmeyin, sayaç kapağını ve apartman giriş panosunu açmayın, yanık kokusu geliyorsa o bölgeye hiç dokunmayın. Islak elle panoya uzanmak ya da karanlıkta el yordamıyla kablo kurcalamak, çözülecek küçük bir arızayı ciddi bir kazaya çevirebilir.',
          'Ve en basiti: aradığınızda ne gördüğünüzü anlatın. “Elektrik yok” yerine “komşuda var, bizde yok, panoda kaçak akım rölesi düşmüş, kaldırınca hemen tekrar atıyor” demek, bizim için yarı yarıya çözülmüş bir arıza demektir.',
        ],
      },
      {
        h: 'Ne zaman elektrikçi çağırmak gerekir?',
        p: [
          'Komşularda elektrik varsa, sigorta tekrar tekrar atıyorsa, yanık kokusu ya da kıvılcım varsa, ışıklar kısılıp parlıyorsa veya bir cihaza dokununca karıncalanma hissediyorsanız beklemenin bir faydası yok. Bunların hiçbiri zamanla düzelen belirtiler değil.',
          'Demir Elektrik olarak Sincan merkezli çalışıyor, Ankara’nın tüm ilçelerine her gün 08:00 – 23:00 arasında çıkıyoruz. Telefonda durumu birlikte daraltıyoruz; gerekiyorsa aynı gün geliyoruz, gerekmiyorsa bunu da açıkça söylüyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Elektrik kesintisi olup olmadığını nereden öğrenebilirim?',
        a: 'Ankara’da dağıtım Başkent EDAŞ tarafından yapılır; planlı ve arızi kesintileri kendi kesinti sorgulama sayfasından ya da 186 numaralı hattan adresinize göre öğrenebilirsiniz. En hızlı yöntem yine de komşunuza bakmaktır.',
      },
      {
        q: 'Sigortayı kaç kere kaldırmayı denemeliyim?',
        a: 'Bir kere. Tekrar atıyorsa o hatta gerçek bir sorun var demektir ve zorlamak durumu kötüleştirir. Israrla kaldırılan sigortalarda kablo ısınması ve bağlantı noktalarında kömürleşme görüyoruz.',
      },
      {
        q: 'Kaçak akım rölesi attı, kendim bulabilir miyim?',
        a: 'Sigortaları tek tek indirip röleyi kaldırarak hangi hattın attırdığını bulmak mümkündür. Ancak zemin ıslaksa, panoyu tanımıyorsanız ya da yanık kokusu varsa denemeyin. Röle sizi korumak için attı; devre dışı bırakmak kesinlikle yapılmamalı.',
      },
      {
        q: 'Işıklar kısılıp parlıyor, elektrik tamamen gitmedi. Bu normal mi?',
        a: 'Hayır. Bu genelde nötr bağlantısındaki bir kopma ya da gevşemenin belirtisidir ve cihazlarınıza zarar verebilir. Ana şalteri indirip vakit kaybetmeden bir elektrikçiye haber verin.',
      },
      {
        q: 'Gece geç saatte elektrik giderse ne yapmalıyım?',
        a: 'Yanık kokusu, kıvılcım ya da çarpılma hissi gibi bir belirti varsa ana şalteri indirip sabahı beklemeden arayın. Böyle bir belirti yoksa ve tüm ev karanlıksa panoyu kontrol edip ertesi güne bırakabilirsiniz. Biz her gün 08:00 – 23:00 arası çağrı alıyoruz.',
      },
    ],
    related: [
      { label: 'Elektrik kesintisi ve arıza tespiti', href: '/hizmetler/elektrik-kesintisi' },
      { label: 'Sigorta atması', href: '/hizmetler/sigorta-atmasi' },
      { label: 'Kaçak akım rölesi atıyor', href: '/hizmetler/kacak-akim-rolesi-atiyor' },
      { label: 'Hizmet verdiğimiz ilçeler', href: '/hizmet-bolgeleri' },
    ],
  },
  {
    slug: 'ana-salter-atti-etimesgut-gece-ariza',
    title: 'Ana Şalter Attı, Bir Daha Kalkmıyor: Etimesgut’ta Gece Yarısı Ne Yapmalı?',
    description:
      'Ana şalter indi, elektrik tümden gitti, kaldırınca yeniden atıyor. Etimesgut’ta gece ya da hafta sonu bu durumla karşılaşınca ilk yapılacaklar ve kesinlikle dokunulmayacaklar. Demir Elektrik: 0506 092 58 16.',
    keyword: 'ana şalter attı',
    date: '2026-09-25',
    readingMin: 7,
    excerpt:
      'Ana şalter bir kez daha inince ev toptan karanlıkta kalır. Etimesgut’ta gece geç saatte aldığımız bu tip çağrılarda neyin şalteri attırdığını, kaldırmayı ne zaman denemeniz gerektiğini ve ne zaman elimizi hiç sürmeden beklemeniz gerektiğini anlattık.',
    intro:
      'Sigorta kutusundaki en büyük kol, genelde en üstte ya da en solda duran ana şalterdir; evin tamamına gelen elektriği tek noktadan kesip açar. Bu kol indiğinde bütün ev birden karanlığa gömülür, tek bir priz bile çalışmaz. Etimesgut’ta özellikle gece geç saatte aldığımız çağrıların önemli bir kısmı tam olarak bu: “Şalter attı, kaldırıyoruz, iki saniye sonra tekrar iniyor.” Bu yazıda ana şalterin ne işe yaradığını, neden attığını ve siz elektrikçi yolda gelirken ne yapıp ne yapmamanız gerektiğini anlatıyoruz.',
    sections: [
      {
        h: 'Ana şalter tam olarak ne yapar?',
        p: [
          'Ana şalter, sayaçtan sonra evin tüm tesisatının giriş noktasındaki kesme koludur. Altındaki sigortalar (salon, mutfak, banyo gibi) her biri ayrı bir hattı korurken, ana şalter hepsinin toplamını korur. Yani tek bir odadaki değil, evin genelindeki bir yüklenmeyi ya da kaçağı algılayıp bütün tesisatı bir seferde devre dışı bırakır.',
          'Bazı panolarda ana şalterle kaçak akım rölesi aynı kolda birleşmiştir, bazılarında ayrıdır. İkisi de düştüğünde görüntü aynıdır: her yer karanlık. Ayrımı anlamak için panoya bakıp hangi kolun aşağı indiğini görmek gerekir; telefonda bunu bize tarif etmeniz bile arızayı yarı yarıya daraltır.',
          'Etimesgut’un eski lojman tipi binalarında hâlâ buşonlu, topraksız tesisat ve tek başına çalışan basit bir ana şalter görüyoruz. Yeni sitelerde ise ana şalter genelde kaçak akım korumalı, otomat tipte. İkisinin attırma sebepleri de farklı seyrediyor.',
        ],
      },
      {
        h: 'Ana şalteri neler attırır?',
        p: [
          'En sık sebep aşırı yüklenme: aynı anda çalışan klima, elektrikli ısıtıcı, çamaşır ve bulaşık makinesi gibi güç isteyen cihazlar toplam akımı ana şalterin taşıyabileceği sınırın üstüne çıkarır. Kış aylarında ısıtıcıların devreye girdiği akşam saatlerinde bu tip çağrılar belirgin şekilde artıyor.',
          'İkinci sebep gerçek bir kaçak: nemli bir duvar içindeki kablo, banyoya yakın bozuk bir priz ya da dış cephedeki bahçe aydınlatması suyla temas ettiğinde tesisattan toprağa akım kaçar, ana şalter bunu algılayıp düşer. Bu tip arızalarda şalter kendi başına, herhangi bir cihaz çalışmıyorken bile atabilir.',
          'Üçüncü sebep, daha çok eski binalarda görüyoruz: ana şalterin ya da sayaç klemensinin kendisi yıpranmış, temas noktası gevşemiş, ısınıp zamanla arızalanmıştır. Bu durumda şalter yüklenmeden de, kaçak yokken de kendiliğinden düşebilir; sorun kolun kendisindedir.',
          'Alsancak ve Şeyh Şamil taraflarındaki otuz-kırk yaşındaki binalarda dördüncü bir sebep daha var: kolon hattı, yani sayaçtan daireye gelen ana kablo ısınıp gevşiyor. Ana şalter bu durumda arızayı önlemek için değil, zaten oluşmuş ısınmaya tepki olarak düşüyor.',
        ],
      },
      {
        h: 'Kaldırmayı deneyebilir misiniz, denemeli misiniz?',
        p: [
          'Bir kez, evet. Ana şalteri bir kez yukarı kaldırmak makul bir denemedir. Kalkıp birkaç saniye ya da dakika sonra tekrar düşmüyorsa muhtemelen geçici bir aşırı yüklenmeydi; o anda çalışan büyük cihazlardan birkaçının fişini çekip rahatlıkla bekleyebilirsiniz.',
          'Ama kalkar kalkmaz, hatta elinizi koldan çeker çekmez tekrar düşüyorsa ısrar etmeyin. Bu, tesisatta ya da bir cihazda gerçek ve sürekli bir kaçak olduğunun işaretidir. Şalteri art arda kaldırıp indirmek arızayı çözmez, sadece kontak noktalarını yorar ve kolun kendisini daha da hızlı bozar.',
          'Kalkıyor ama birkaç dakika sonra yeniden düşüyorsa, o aralıkta hangi cihazı çalıştırdığınızı hatırlamaya çalışın. Bu bilgi bizim için değerli: telefonda "klimayı açar açmaz düştü" demeniz, arızanın büyük ölçüde nerede olduğunu gösterir.',
        ],
      },
      {
        h: 'Etimesgut’ta gece ya da hafta sonu çağrısı nasıl işliyor?',
        p: [
          'Merkezimiz Sincan’da; Etimesgut merkeze, Elvankent’e ve Ahimesut’a normal şartlarda 15-20 dakikada, Bağlıca ve Göksu tarafına yaklaşık 25 dakikada ulaşıyoruz. Gece saatlerinde trafik olmadığı için bu süre genelde kısalıyor, hafta sonu akşamlarında biraz uzayabiliyor.',
          'Aradığınızda önce birkaç soru soruyoruz: hangi kol düştü, kaldırınca hemen mi tekrar attı yoksa bir süre mi durdu, o sırada hangi cihazlar çalışıyordu, yanık kokusu var mı. Bu bilgilerle çoğu zaman yola çıkmadan önce hangi parçayı yanımıza alacağımızı biliyoruz; ana şalter, sigorta ya da kaçak akım rölesi aracımızda standart olarak bulunuyor.',
          'Hizmet saatimiz her gün 08:00-23:00 arası. Bu aralıkta, gece geç saatte de olsa, hafta sonu da olsa arayan herkese aynı gün içinde dönüyoruz; sadece yanık kokusu, kıvılcım ya da sürekli düşen şalter gibi gerçekten bekletilmemesi gereken durumları öne alıyoruz.',
        ],
      },
      {
        h: 'Biz gelene kadar dokunmayın dediğimiz yerler',
        p: [
          'Sayaç kapağını ve apartman giriş panosunu açmayın; buradaki bağlantılar dağıtım şirketine ait olabilir ve yüksek akım taşır. Şalteri ıslak elle ya da ıslak zeminde kaldırmayın, kaçak akım ihtimali varken bu ciddi bir risktir. Yanık kokusu geliyorsa o kola hiç dokunmadan, sadece diğer sigortaları güvenli bir şekilde kapatıp bekleyin.',
          'Şalter attıktan sonra karanlıkta el yordamıyla kablo takip etmeyin; hangi telin nereye gittiğini görmeden yapılan her müdahale hem sizi hem tesisatı riske atar. Mum yerine telefon feneri kullanın, ısıtıcı ve ütü gibi büyük cihazların fişini çekin, buzdolabının kapağını gereksiz açmayın.',
        ],
      },
    ],
    faq: [
      {
        q: 'Ana şalter kaç kere kaldırılıp indirilebilir?',
        a: 'Pratik olarak bir kez denemek yeterli. Tekrar düşüyorsa gerçek bir arıza var demektir; ısrarla kaldırıp indirmek kolun kontak noktalarını yıpratır ve sonraki müdahaleyi zorlaştırır.',
      },
      {
        q: 'Ana şalter ile kaçak akım rölesi aynı şey mi?',
        a: 'Hayır, ama bazı panolarda birleşik gelebiliyorlar. Ana şalter tüm tesisatın giriş kesicisidir, kaçak akım rölesi ise toprağa kaçan akımı algılayıp düşer. İkisi de düştüğünde görüntü aynı olduğu için panoya bakıp hangi kolun indiğini ayırt etmek gerekir.',
      },
      {
        q: 'Gece yarısı ana şalter attı, sabahı bekleyebilir miyim?',
        a: 'Yanık kokusu, kıvılcım ya da şalter kalkar kalkmaz tekrar düşüyorsa beklemeyin, arayın. Şalter kalkıp sorun tekrarlamıyorsa ve belirgin bir tehlike belirtisi yoksa sabahı bekleyip gün içinde arayabilirsiniz; biz her gün 08:00-23:00 arası çağrı alıyoruz.',
      },
      {
        q: 'Etimesgut’a gece çağrısında ne kadar sürede geliyorsunuz?',
        a: 'Sincan merkezden Etimesgut merkez, Elvankent ve Ahimesut’a 15-20 dakika, Bağlıca ve Göksu tarafına yaklaşık 25 dakika sürüyor. Gece trafik az olduğu için genelde bu sürenin altında kalıyoruz; aradığınızda net süreyi söylüyoruz.',
      },
      {
        q: 'Ana şalter sürekli atıyor ama hiçbir cihaz çalışmıyor, nasıl olur?',
        a: 'Bu genelde tesisattaki gizli bir kaçaktan kaynaklanır: nemli bir duvardaki kablo, dış mekan aydınlatması ya da eski bir bağlantı noktası olabilir. Cihaz çalışmadan da şalter atıyorsa aramayı geciktirmeyin, kaçak zamanla büyüyebilir.',
      },
    ],
    related: [
      { label: 'Sigorta atması', href: '/hizmetler/sigorta-atmasi' },
      { label: 'Nöbetçi elektrikçi', href: '/hizmetler/nobetci-elektrikci' },
      { label: 'Elektrik panosu yenileme', href: '/hizmetler/elektrik-panosu-yenileme' },
      { label: 'Etimesgut acil elektrikçi', href: '/hizmet-bolgeleri/etimesgut-elektrikci' },
    ],
  },
  {
    slug: 'eryaman-yeni-tasinilan-dairede-elektrik-kontrolu',
    title: 'Eryaman’da Yeni Daireye Taşındınız: Elektrikte İlk Hafta Neye Bakmalı?',
    description:
      'Eryaman’da kiraya ya da yeni aldığınız daireye taşınırken elektrikte kontrol edilecekler: pano, kaçak akım rölesi, prizler, avize bağlantıları. Eryaman elektrikçi anlatıyor.',
    keyword: 'Eryaman elektrikçi',
    date: '2026-09-25',
    readingMin: 7,
    excerpt:
      'Eşyalar geldi, kutular açılmadı bile, ilk akşam salonun avizesi yanmıyor. Eryaman’da taşınma dönemlerinde en çok bu tür çağrılar alıyoruz. Birkaç basit kontrolle çoğu sorun daha ortaya çıkmadan yakalanıyor.',
    intro:
      'Eryaman, Ankara’da en çok taşınma trafiği olan yerlerden biri. Site içindeki daireler sık el değiştiriyor; bir kiracı çıkıyor, bir hafta sonra başkası giriyor. Arada boya yapılıyor, avizeler sökülüyor, bazen önceki kiracının “ben hallederim” diye yaptığı bağlantılar olduğu gibi kalıyor. Yeni gelen için daire temiz ve bakımlı görünüyor ama elektrik tarafında ne bıraktığını kimse söylemiyor. Aşağıdaki kontrollerin büyük kısmını kendiniz, hiçbir alete ve riske girmeden yapabilirsiniz. Nerede durmanız gerektiğini de ayrıca yazdım.',
    sections: [
      {
        h: 'İlk iş panoyu açıp bakın',
        p: [
          'Sigorta panosu genelde giriş kapısının yanında ya da vestiyer dolabının içinde olur. Kapağını açın ve sadece bakın. Sigortaların altında hangi hattın nereye gittiğini yazan etiket var mı? Yoksa bir akşam vakit ayırıp tek tek indirerek hangi odanın gittiğini not edin, bir kâğıda yazıp kapağın içine yapıştırın. Gece elektrik gittiğinde el fenerini tutarken bu kâğıt çok işinize yarayacak.',
          'Panonun içinde kararma, erime izi, yanık kokusu varsa ya da kapak açıkken kablo uçları görünüyorsa oraya dokunmayın. Bu bir önceki dönemden kalmış bir ısınma sorununun işaretidir ve taşınmadan önce baktırılması gereken ilk şeydir.',
        ],
      },
      {
        h: 'Kaçak akım rölesinin test düğmesine basın',
        p: [
          'Panoda üzerinde “T” ya da “TEST” yazan düğmeli, diğerlerinden biraz geniş bir eleman olmalı. Bu kaçak akım rölesi. Düğmeye basın; röle anında atıp evin elektriğini kesmeli. Sonra kolunu kaldırıp tekrar açın. Basınca hiçbir şey olmuyorsa röle ya arızalı ya da yanlış bağlanmış demektir. Rölenin hiç olmaması da ayrı bir sorun.',
          'Bu kontrol yirmi saniye sürüyor ve evdeki en önemli güvenlik elemanının çalışıp çalışmadığını gösteriyor. Ayda bir tekrarlamak da iyi bir alışkanlık.',
        ],
      },
      {
        h: 'Prizler: topraklı mı, gevşek mi, ısınıyor mu?',
        p: [
          'Eryaman’daki sitelerin çoğunda prizler topraklıdır ama tadilat görmüş dairelerde bazen topraksız eski tip prizlerle ya da toprak ucu bağlanmamış prizlerle karşılaşıyoruz. Dışarıdan bakınca iki yanda metal kulakçık görüyorsanız priz topraklı tiptir, ancak içeride toprak hattının bağlı olup olmadığını ancak ölçerek anlayabiliriz. Çamaşır makinesi, bulaşık makinesi ve buzdolabı için bu önemli.',
          'Fişi taktığınızda gevşek oturan, kendiliğinden düşen prizleri not edin. İlk haftalarda ütü, su ısıtıcısı, fırın gibi yüksek akım çeken cihazları kullandıktan sonra prizin kapağına elinizin tersiyle dokunun. Ilık olabilir ama sıcak olmamalı. Sıcaksa, rengi değişmişse ya da hafif plastik kokusu varsa o prizi kullanmayı bırakın.',
        ],
      },
      {
        h: 'Tavandan sarkan kablolar ve avize bağlantıları',
        p: [
          'Önceki kiracı avizesini söküp götürdüyse tavanda iki üç kablo ucu kalmış olabilir. Bazen uçlar bantla sarılmış, bazen hiç sarılmamış. Avize takmadan önce o hattın sigortasını indirin ve uçlara çıplak elle dokunmayın. Kablo uçlarının kararmış ya da sertleşmiş olması, orada uzun süre gevşek bir bağlantı olduğunu gösterir.',
          'Asma tavanlı salonlarda spot ve LED şerit bağlantıları ayrıca önemli. Trafoları tavanın içine sıkıştırılmış, havalanmayan spot sistemleri zamanla ısınıp arıza çıkarıyor. Yeni avize ya da spot takacaksanız bunu bir kerede ve düzgün yaptırmak, sonradan parça parça tamir ettirmekten hem ucuz hem güvenli.',
        ],
      },
      {
        h: 'Sayaç ve abonelik tarafını unutmayın',
        p: [
          'Taşındığınız gün sayacın fotoğrafını çekin, endeksin net okunduğundan emin olun. Abonelik devri sırasında önceki kullanıcının tüketimiyle karışıklık olmasın. Bir de şu: tüm cihazlar kapalıyken sayaç hâlâ dönüyor ya da ekrandaki değer artıyorsa, evde fark etmediğiniz bir tüketim ya da kaçak var demektir. Bu durumda panodan hatları tek tek kapatarak hangi hatta olduğunu daraltabilirsiniz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kiracıyım, bu kontrolleri ev sahibine bildirmem gerekir mi?',
        a: 'Kaçak akım rölesinin çalışmaması, panoda yanık izi ya da topraksız hatlar gibi sabit tesisata ait sorunları ev sahibine yazılı olarak ve fotoğrafla bildirmenizi öneririz. Bunlar genelde dairenin sabit tesisatına ait sorunlardır.',
      },
      {
        q: 'Avizeyi kendim takabilir miyim?',
        a: 'Sigortayı indirip kablo uçlarını doğru eşleştirebiliyorsanız basit bir avizeyi takmak mümkün. Ancak uçlar kararmışsa, hangi kablonun faz olduğu belli değilse ya da avize ağırsa ve tavandaki askı noktası sağlam değilse işi bir elektrikçiye bırakın.',
      },
      {
        q: 'Taşınmadan önce tam bir elektrik kontrolü ne kadar sürer?',
        a: 'Ortalama bir daire için yaklaşık bir iki saat. Pano, kaçak akım rölesi testi, prizlerde toprak ölçümü ve varsa sorunlu bağlantıların tespitini kapsar. Tamir gerekirse keşif sonrası net fiyatı söylüyoruz.',
      },
      {
        q: 'Eryaman’a aynı gün gelebiliyor musunuz?',
        a: 'Sincan’dan çıkan ekibimiz için Eryaman yakın bir bölge, 08:00–23:00 arasında çoğu zaman aynı gün geliyoruz. 0506 092 58 16’dan ulaşabilirsiniz.',
      },
    ],
    related: [
      { label: 'Eryaman Elektrikçi', href: '/hizmet-bolgeleri/eryaman-elektrikci' },
      { label: 'Avize ve spot montajı', href: '/hizmetler/avize-spot-montaji' },
      { label: 'Priz ve anahtar tamiri', href: '/hizmetler/priz-anahtar-tamiri' },
      { label: 'Kaçak akım rölesi atıyor', href: '/hizmetler/kacak-akim-rolesi-atiyor' },
    ],
  },
  {
    slug: 'elvankent-sigorta-kutusu-yenileme-ne-zaman-gerekir',
    title: 'Elvankent’te Sigorta Kutusu Yenileme: Ne Zaman Gerekir, Ne Zaman Gerekmez?',
    description:
      'Elvankent’te 25-30 yaşındaki sitelerde sigorta kutusu ne zaman tamir, ne zaman tam yenileme ister? Acil elektrikçi gözünden işaretler. Demir Elektrik: 0506 092 58 16.',
    keyword: 'Elvankent elektrikçi',
    date: '2026-10-02',
    readingMin: 6,
    excerpt:
      'Elvankent’teki sitelerin çoğu artık 25-30 yaşında ve sigorta kutuları da o yaşta. Hangi işaretler tamirle geçer, hangisi tam yenileme ister; sahadan anlattık.',
    intro:
      'Elvankent elektrikçi olarak gittiğimiz çağrıların büyük kısmı aslında tek bir sigortadan ibaret değil; kapağı açınca karşımıza 25-30 yıllık bir sigorta kutusu çıkıyor. Bölgedeki siteler 1990’lı ve 2000’li yıllarda yapıldığı için bu kutular da aynı yaşta; bazısı hâlâ görevini yapıyor, bazısı artık güvenli değil. İkisini birbirinden ayırmak önemli, çünkü her ısınan sigorta kutuyu baştan yenilemeyi gerektirmiyor.',
    sections: [
      {
        h: 'Tek sigorta değişimi ne zaman yeterli?',
        p: [
          'Kısa cevap: kutunun gövdesi, klemensleri ve ana hattı sağlamsa tek bir sigortayı değiştirmek genelde yeterlidir. Elvankent’te bazı dairelerde tek bir otomat yorulmuş, üstü kararmış oluyor; geri kalan kutu ve kablolar hâlâ iyi durumdaysa sadece o sigortayı değiştirip panoyu test ediyoruz.',
          'Bu durumda iş kısa sürer ve maliyeti de düşüktür. Ama değiştirdiğimiz sigortanın etrafındaki diğer otomatları da kontrol ediyoruz; biri yorulmuşsa genelde yaşıtları da yakın zamanda sorun çıkarır.',
        ],
      },
      {
        h: 'Tam yenileme ne zaman gerekir?',
        p: [
          'Kısa cevap: kutunun gövdesi çatlamış, klemensler gevşemiş ya da kaçak akım rölesi hiç yoksa tam yenileme gerekir. Elvankent’teki en eski sitelerde ilk yapımdan kalma, kaçak akım rölesi bulunmayan panolarla sık karşılaşıyoruz; bu, bugünün standartlarına göre ciddi bir güvenlik açığıdır.',
          'Bir diğer işaret, panoda tek bir sigortanın yarım evi beslemesi. Aydınlatma, priz ve ıslak hacimler ayrı gruplara bölünmemişse, tek arızada evin yarısı birden kararır. Böyle bir panoyu açıp tek sigorta değiştirmek geçici rahatlama verir ama kök sorunu çözmez; doğrusu grupları ayırıp kaçak akım rölesi ekleyerek baştan kurmaktır.',
        ],
      },
      {
        h: 'Mutfakta tek hatta yüklenen cihazlar panoyu nasıl zorluyor?',
        p: [
          'Elvankent’teki pek çok dairede bulaşık makinesi, fırın ve mikrodalga aynı hattan besleniyor; akşam yemeği saatinde hepsi birden çalışınca sigorta atıyor. Bu, panonun değil hat planlamasının sorunu; mutfağa ayrı ve yeterli kesitte bir hat çektiğimizde sigorta artık atmıyor.',
          'Bu tür bir düzeltme bazen tam pano yenilemeyle birlikte, bazen de panoya dokunmadan tek başına yapılabiliyor; hangisinin gerektiğine mevcut kutunun boş kapasitesine bakarak karar veriyoruz.',
        ],
      },
      {
        h: 'Blok panosu ve ortak alan ne zaman devreye girer?',
        p: [
          'Daire içi panonun yanında, Elvankent sitelerinde blok panosu, merdiven otomatiği ve bodrum aydınlatması da zamanla yorulan parçalar. Bunlar daire sakininin değil yönetimin sorumluluğunda; biz yönetimle görüşüp birkaç bloğu aynı ziyarette planlayabiliyoruz.',
          'Daire panonuz yeni olsa bile elektrik kesiliyorsa, sorun bazen sayaç panosunda ya da blok hattında olabilir; bu yüzden arıza tespitinde ikisine birlikte bakıyoruz.',
        ],
      },
      {
        h: 'Elvankent’te panoyu nasıl değerlendiriyoruz?',
        p: [
          'Önce kutunun gövdesini, klemensleri ve ana şalteri gözle ve ölçerek kontrol ediyoruz; kararma, çatlak ya da gevşek bağlantı var mı bakıyoruz. Kaçak akım rölesi yoksa ya da yorulmuşsa ekliyor, gruplar mantıksız dağılmışsa aydınlatma-priz-ıslak hacim olarak yeniden ayırıyoruz. Sonuçta panoya hangi sigortanın neyi beslediğini okunaklı etiketlerle yazıp teslim ediyoruz.',
          'Sincan’daki merkezimizden Elvankent’e 15-20 dakikada geliyoruz; keşif sonrası tamir mi yenileme mi gerektiğini net olarak söylüyor, onay almadan işe başlamıyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Elvankent’te sigorta kutum eski ama hiç sorun çıkarmıyor, yine de baktırmalı mıyım?',
        a: 'Sorun çıkarmasa bile 25-30 yaşındaki bir kutuda kaçak akım rölesi olup olmadığını kontrol ettirmek önemli; bu, can güvenliği açısından en kritik eksik. Bir kontrol genelde yeterli, zorunlu değişiklik çıkmayabilir.',
      },
      {
        q: 'Tek sigorta mı değişsin, pano mu baştan yenilensin, nasıl karar veriyorsunuz?',
        a: 'Kutunun gövdesi, klemensleri ve kaçak akım rölesi sağlamsa tek sigorta yeterli olur. Gövde çatlamış, röle yoksa ya da gruplar düzensizse tam yenileme öneriyoruz; kararı keşifte söylüyoruz.',
      },
      {
        q: 'Blok panosu için site yönetimi olarak sizi çağırabilir miyiz?',
        a: 'Evet. Blok panosu, merdiven otomatiği ve bodrum hatları için yönetimle görüşüp keşif yapıyor, işe başlamadan fiyatı yazılı veriyoruz.',
      },
      {
        q: 'Elvankent’e ne kadar sürede geliyorsunuz?',
        a: 'Sincan’daki merkezimizden 15-20 dakikada geliyoruz. Haftanın 7 günü 08:00-23:00 arasında çağrı alıyoruz, 0506 092 58 16’dan ulaşabilirsiniz.',
      },
    ],
    related: [
      { label: 'Elvankent Elektrikçi', href: '/hizmet-bolgeleri/etimesgut-elektrikci/elvankent-elektrikci' },
      { label: 'Sigorta kutusu yenileme', href: '/hizmetler/elektrik-panosu-yenileme' },
      { label: 'Apartman elektrikçisi', href: '/hizmetler/bina-ortak-alan-elektrigi' },
      { label: 'Ana Şalter Attı, Bir Daha Kalkmıyor', href: '/rehber/ana-salter-atti-etimesgut-gece-ariza' },
    ],
  },
  {
    slug: 'goksu-kacak-akim-rolesi-surekli-atiyor',
    title: "Göksu'da Kaçak Akım Rölesi Sürekli Atıyor mu? Yeni Sitelerde Sık Görülen Sebepler",
    description:
      "Göksu'daki yeni sitelerde kaçak akım rölesi neden sık atıyor? Ankastre, klima ve banyo hatlarında en sık gördüğümüz sebepler. Demir Elektrik acil servis: 0506 092 58 16.",
    keyword: 'Göksu elektrikçi',
    date: '2026-10-09',
    readingMin: 6,
    excerpt:
      "Göksu'da bina yeni olsun diye kaçak akım rölesi atmaz diye bir kural yok; aksine yeni sitelerde ilk yıl en çok bu çağrıyı alıyoruz. Sebepleri ve gece yarısı ne yapılacağını sahadan anlattık.",
    intro:
      "Göksu'da son yıllarda yükselen site ve rezidanslardan aldığımız çağrıların önemli bir kısmı kaçak akım rölesi. İnsanlar genelde \"bina yeni, röle neden atıyor\" diye soruyor; oysa biz tam tersini görüyoruz. Yeni binalarda ilk bir iki yıl, henüz oturmamış tesisat ve yeni kullanılan cihazlar yüzünden röle en sık bu dönemde atıyor. Göksu elektrikçi olarak akşam ya da gece gelen bu çağrılarda önce neyin atıp neyin atmadığına bakıyoruz, sebebi oradan daralıyoruz.",
    sections: [
      {
        h: "Göksu'da röle en çok hangi saatte atıyor?",
        p: [
          'Doğrudan cevap: akşam saatlerinde, birden fazla cihaz aynı anda devreye girdiğinde. Klima, çamaşır makinesi ve ankastre ocak aynı akşam üst üste çalışınca, zaten sınırda olan bir hat kaçağı daha hızlı ortaya çıkarıyor.',
          "Göksu'daki yeni dairelerde panoyu kontrol ettiğimizde çoğu zaman hat sayısı ve grup dağılımı doğru; ama bir hatta küçük bir kaçak varsa, yük arttığı akşam saatlerinde bu kaçak kendini daha belirgin gösteriyor.",
        ],
      },
      {
        h: 'Ankastre ve klima hattı neden ilk şüpheli?',
        p: [
          'Doğrudan cevap: bu iki cihaz yüksek akım çeker ve yeni dairelerde genelde son anda eklenmiş hatlardır. Ankastre ocak ya da fırın bağlantısı acele yapılmışsa, nem veya montaj sırasında ezilen bir kablo kaçağa yol açabilir.',
          'Klima tarafında da benzer bir durum var; dış üniteye çekilen hat düzgün topraklanmamışsa ya da bağlantı kutusuna su sızıyorsa röle bunu küçük bir kaçak olarak algılayıp atıyor. Biz önce bu iki hattı ayrı ayrı test ederek şüpheyi daraltıyoruz.',
        ],
      },
      {
        h: 'Banyo ve balkon hattı da sık atan noktalar arasında',
        p: [
          'Doğrudan cevap: ıslak zeminli alanlardaki priz ve aydınlatma hatları, montaj sırasında küçük bir nem veya gevşek bağlantı bıraktıysa zamanla röleyi tetikler. Yeni bina olması bu riski azaltmaz, çünkü kaçak montaj hatasından da kaynaklanabilir.',
          "Göksu'da bazı dairelerde balkon aydınlatması ya da dış priz, dışarıdan gelen yağmur sonrası röleyi attırmaya başlıyor. Bu durumda o hattı ayırıp ölçüm yapınca kaçağın kaynağını kısa sürede buluyoruz.",
        ],
      },
      {
        h: 'Röle attığında siz gelene kadar ne yapılmalı?',
        p: [
          'Doğrudan cevap: röleyi tekrar tekrar kaldırmayı denemek yerine, önce tüm sigortaları indirip röleyi kaldırmayı deneyin; röle bu durumda atmıyorsa kaçak bir hatta demektir ve telefonda bu bilgi bize büyük zaman kazandırır.',
          'Gece yarısı röle atıp da evde karanlıkta kalındığında panikle her şeyi denemek yerine, hangi cihaz çalışırken attığını hatırlamaya çalışmak işimizi kolaylaştırıyor. Telefonda bu bilgiyi aldığımızda yola çıkmadan önce bile ön teşhis koyabiliyoruz.',
        ],
      },
      {
        h: "Göksu'da kaçak akım arızasına nasıl müdahale ediyoruz?",
        p: [
          "Sincan'daki merkezimizden Göksu'ya 15-20 dakikada geliyoruz. Panoyu ve rölenin kendisini kontrol ettikten sonra hatları tek tek ayırarak kaçağın hangi grupta olduğunu ölçüyoruz; sebep bir cihazsa söylüyoruz, hattaysa yerinde tamir ediyoruz.",
          'Rezidans ve sitelerde makine dairesine erişim ya da kat panosu yetkisi gerekiyorsa yönetimle biz görüşüyoruz; siz sadece arızayı tarif ediyorsunuz. Haftanın 7 günü 08:00-23:00 arasında bu çağrılara çıkıyoruz, işe başlamadan fiyatı söylüyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: "Göksu'da bina yeni, röle neden atıyor?",
        a: 'Yeni binalarda ilk yıl tesisat henüz oturmamış ve bazı hatlar (ankastre, klima) son anda eklenmiş olabilir. Küçük bir montaj hatası ya da nem, yeni bina olmasına bakmadan röleyi attırır.',
      },
      {
        q: 'Röle sadece klima çalışırken atıyor, bu klimanın mı sorunu?',
        a: 'Çoğunlukla klimanın kendisinden değil, dış üniteye çekilen hattın topraklama veya bağlantı kutusundan kaynaklanır. Hattı ölçüp kaynağı net olarak söyleyebiliyoruz.',
      },
      {
        q: 'Gece yarısı röle attı, sabaha kadar bekleyebilir miyim?',
        a: 'Kaçağın büyüklüğüne bağlı; küçükse sigortaları indirip röleyi kapalı tutarak sabahı bekleyebilirsiniz ama ıslak alan varsa önerimiz aynı gece aramanız. 08:00-23:00 arası çağrı alıyoruz.',
      },
      {
        q: "Göksu'ya ne kadar sürede geliyorsunuz?",
        a: "Sincan'daki merkezimizden Göksu'ya genellikle 15-20 dakikada ulaşıyoruz.",
      },
    ],
    related: [
      { label: 'Göksu Elektrikçi', href: '/hizmet-bolgeleri/etimesgut-elektrikci/goksu-elektrikci' },
      { label: 'Kaçak akım tespiti', href: '/hizmetler/kacak-akim-tespiti' },
      { label: 'Acil elektrikçi', href: '/hizmetler/acil-elektrikci' },
      { label: 'Elvankent’te Sigorta Kutusu Yenileme', href: '/rehber/elvankent-sigorta-kutusu-yenileme-ne-zaman-gerekir' },
    ],
  },
  {
    slug: 'torekent-blok-alti-dukkan-elektrik-gitti',
    title: 'Törekent’te Blok Altı Dükkânda Elektrik Gitti: Usta Gelene Kadar Ne Yapmalı?',
    description:
      'Törekent’te blok altındaki market, berber ya da kafede elektrik gidince ilk 10 dakikada ne yapmalı? Dolap, kasa, pano ve 186. Demir Elektrik acil: 0506 092 58 16.',
    keyword: 'Törekent acil elektrikçi',
    date: '2026-10-09',
    readingMin: 5,
    excerpt:
      'Törekent’te blok altındaki dükkânda elektrik gitti, müşteri içeride, dolaplar dolu. Panik yapmadan önce bakılacak üç yer, açılmaması gereken bir kapak ve bizi ararken söylemeniz gereken iki cümle.',
    intro:
      'Törekent’te blok altı dükkândan gelen çağrıların sesi farklıdır. Arayan esnaf telaşlıdır, arkadan müşteri sesi gelir, “dolaplar ne olacak” diye sorar. Haklıdır da. Elektriksiz geçen her dakika kasa kapalı demek. Biz bu çağrıları öne alıyoruz. Ama biz yoldayken sizin yapabileceğiniz birkaç şey var. Bunlar hem arızayı hızlı bulmamızı sağlıyor hem de malınızı koruyor.',
    sections: [
      {
        h: 'İlk iş: sadece dükkân mı, bütün blok mu?',
        p: [
          'Kapıdan çıkıp bakın. Merdiven ışığı, yan dükkân, üst kattaki pencereler yanıyor mu? Hepsi karanlıksa sorun dükkânınızda değil, binada ya da şebekededir. Önce 186’yı arayın, bölgede kesinti var mı sorun.',
          'Sadece sizin dükkân karanlıksa sorun içeridedir. O zaman panoya bakma sırası gelir. Bu ayrımı yapmak bir dakika sürer ve bizi aradığınızda ilk soracağımız şey zaten budur.',
        ],
      },
      {
        h: 'Panoda neye bakmalısınız?',
        p: [
          'Dükkân panosunu açın. Kolu aşağı inmiş bir sigorta ya da kaçak akım rölesi var mı, bakın. Bir tane inmişse bir kez kaldırmayı deneyebilirsiniz. Hemen tekrar atıyorsa bırakın, ikinci kez zorlamayın.',
          'Tekrar atan sigorta size bir şey söylüyor. O hatta ya bir kaçak var ya da hat kaldırabileceğinden fazla yük taşıyor. Blok altı dükkânlarda en sık sebep, soğutucu dolap, çay ocağı ve ısıtıcının aynı hatta toplanması. Kış başında bu çağrılar artıyor.',
        ],
      },
      {
        h: 'Soğutucu dolaplar ne olacak?',
        p: [
          'Kapaklarını açmayın. Kapalı duran bir dolap, içindekini bir süre soğuk tutar. Müşteriye ürün vermek için tekrar tekrar açıldıkça içerisi hızla ısınır.',
          'Elektrik geri geldiğinde dolapları hepsini aynı anda çalıştırmayın. Kompresörler aynı anda kalkınca çektikleri akım toplanır, sigorta yeniden atabilir. Birer dakika arayla tek tek açın. Bu küçük şey çoğu zaman ikinci arızayı önlüyor.',
        ],
      },
      {
        h: 'Kasa ve POS cihazı için ne yapmalı?',
        p: [
          'Elektrik giderken yazar kasa ve POS cihazı prizden çekilmese bile genelde zarar görmez. Ama elektrik gidip gelirken, yani ışıklar yanıp sönerken, hassas cihazları prizden çekmek iyi olur. Gidip gelen elektrik cihazı yorar.',
          'Ödeme almanız gerekiyorsa telefonunuzdaki mobil ödeme ya da bataryalı POS’u kullanın. Biz geldiğimizde kasa prizini çoğu zaman ayrı bir sigortaya alıyoruz. Böylece dolap ya da ısıtıcı yüzünden sigorta atınca kasa kapanmıyor.',
        ],
      },
      {
        h: 'Bizi ararken ne söylemelisiniz?',
        p: [
          'İki cümle yeter: “Sadece dükkân karanlık, bina yanıyor.” ve “Şu sigorta atıyor, kaldırınca tekrar iniyor.” Bir de o sırada neyin çalıştığını söyleyin. Bu kadarla neye bakacağımızı yola çıkmadan biliyoruz.',
          'Demir Elektrik olarak Törekent’e dükkânımızdan Ayaş Yolu üzerinden 10 dakikada varıyoruz. Haftanın 7 günü 08:00–23:00 arası 0506 092 58 16’dan bize ulaşabilirsiniz. Önce tespit yapıyoruz. Ne yapacağımızı ve ücretini işe başlamadan söylüyoruz. Kapanıştan sonra çalışmamızı isterseniz o saate göre geliyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Dükkânda sigorta sürekli atıyor, ne yapmalıyım?',
        a: 'Zorlamayın. Hangi sigortanın attığını ve o sırada hangi cihazların çalıştığını not edin, bizi arayın. Genelde dolap, ısıtıcı ve çay ocağı aynı hatta toplanmıştır; hattı ayırınca sorun biter.',
      },
      {
        q: 'Törekent’te akşam dükkân kapandıktan sonra gelir misiniz?',
        a: 'Geliriz. 23:00’e kadar çalışıyoruz. Kapanış saatini söyleyin, işi müşteriniz yokken yapalım.',
      },
      {
        q: 'Elektrik gelince dolaplar çalışmıyor, neden?',
        a: 'Hepsi aynı anda kalkınca sigorta tekrar atmış olabilir. Önce panoya bakın, sonra dolapları birer dakika arayla tek tek açın. Yine çalışmıyorsa arayın.',
      },
      {
        q: 'Bütün blok karanlık, sizi mi aramalıyım?',
        a: 'Önce 186’yı arayın, şebeke kesintisi olabilir. Kesinti yoksa ve sadece sizin blok karanlıksa bina ana panosuna bakmak gerekir; o zaman yöneticiyle birlikte geliyoruz.',
      },
    ],
    related: [
      { label: 'Törekent Acil Elektrikçi', href: '/hizmet-bolgeleri/sincan-elektrikci/torekent-elektrikci' },
      { label: 'İş yeri elektrik servisi', href: '/hizmetler/isyeri-elektrik-servisi' },
      { label: 'Sigorta atması', href: '/hizmetler/sigorta-atmasi' },
      { label: 'Elektrik Kesintisi mi, Evdeki Arıza mı?', href: '/rehber/elektrik-kesintisi-mi-ariza-mi' },
    ],
  },
  {
    slug: 'fatih-elektrik-yarim-geldi-faz-notr',
    title: 'Fatih’te Elektrik Yarım Geldi: Bazı Odalar Var, Bazıları Yok. Faz mı Gitti, Nötr mü?',
    description:
      'Sincan Fatih’te evin bir kısmında elektrik var, bir kısmında yok mu? Lambalar aşırı parlak ya da sönük mü? Faz kaybı ve nötr kopmasında ilk yapılacaklar. Demir Elektrik: 0506 092 58 16.',
    keyword: 'Fatih acil elektrikçi',
    date: '2026-10-09',
    readingMin: 5,
    excerpt:
      'Mutfakta elektrik var, salon karanlık. Ya da ışıklar bir parlıyor bir kısılıyor. Bu iki durum birbirine benzer görünür ama biri bekleyebilir, öbürü beklemez. Farkı ve ilk yapılacakları anlattık.',
    intro:
      'Sincan Fatih’ten gelen bir çağrı şöyle başladı: “Usta, elektrik yarım geliyor. Mutfak çalışıyor, salon yok.” Bu cümleyi sık duyuyoruz. Çoğu zaman basit bir sigorta. Ama bazen evde lambalar normalden parlak yanıyor, bir cihazdan koku geliyor. O zaman iş değişir. Fatih acil elektrikçi olarak bu iki durumu telefonda nasıl ayırdığımızı anlatalım.',
    sections: [
      {
        h: 'Bazı odalarda elektrik yoksa önce neye bakmalı?',
        p: [
          'Önce daire panosuna bakın. Evdeki odalar farklı sigortalardan beslenir. Salonun sigortası inmiş, mutfağınki yukarıda duruyor olabilir. İnen sigortayı bir kez kaldırın. Tutarsa sorun çözülmüştür.',
          'Tekrar atıyorsa o hatta bir kaçak ya da arızalı bir cihaz vardır. O odadaki cihazları prizden çekip tekrar deneyin. Tutuyorsa cihazlardan biri sorunludur. Yine atıyorsa sorun hattın kendisindedir, bizi arayın.',
        ],
      },
      {
        h: 'Bütün sigortalar yukarıdaysa ne olmuş olabilir?',
        p: [
          'Sigortaların hepsi yukarıda, ama yine de bazı odalar karanlıksa bina üç fazla besleniyor olabilir. Bazı binalarda ve müstakil evlerde daireye üç ayrı faz gelir, odalar bu fazlara bölünür. Fazlardan biri gelmezse ona bağlı odalar karanlıkta kalır.',
          'Faz kaybı genelde sayaç panosunda ya da binaya gelen hatta olur. Bu durumda daire panosuyla uğraşmanın faydası yok. Komşulara sorun, onlarda da aynı şey var mı? Varsa 186’yı arayın. Yoksa sorun sizin sayacınızdan sonradır, bizi arayın.',
        ],
      },
      {
        h: 'Lambalar aşırı parlak ya da çok sönükse ne demek?',
        p: [
          'Bu tehlikeli bir belirti. Bir odada lambalar normalden parlak, başka bir odada sönük yanıyorsa nötr hattı kopmuş olabilir. Nötr kopunca prizlerdeki gerilim dengesini kaybeder. Bazı prizlere normalin çok üstünde gerilim gelir.',
          'Bu durumda cihazlar yanar. Buzdolabı, televizyon, kombi kartı ilk gidenlerdir. Geçen yıl bir binada nötr kopmasından sonra üç dairede birden kombi kartı değişti. Belirtiyi gören biri ana şalteri hemen indirseydi bu masraf olmayacaktı.',
        ],
      },
      {
        h: 'Nötr kopmasından şüpheleniyorsanız ilk 5 dakikada ne yapmalı?',
        p: [
          'Ana şalteri indirin. Bekleyip gözlemlemeyin. Sonra pahalı cihazları prizden çekin: televizyon, bilgisayar, modem. Komşularınıza haber verin, onlarda da aynı belirti varsa sorun bina hattındadır ve 186 aranmalıdır.',
          'Ana şalter inikken hiçbir cihazı “bir deneyelim” diye açmayın. Biz gelip hattı ölçmeden elektriği geri vermeyin. Nötr kopması, ölçü aleti olmadan yeri bulunacak bir arıza değil.',
        ],
      },
      {
        h: 'Fatih’e ne kadar sürede geliyoruz?',
        p: [
          'Demir Elektrik olarak Fatih’e dükkânımızdan 5–10 dakikada varıyoruz. Haftanın 7 günü 08:00–23:00 arası 0506 092 58 16’dan arayabilirsiniz. Telefonda önce belirtileri dinliyoruz. Lambalar parlıyor ya da koku varsa çağrınızı öne alıyoruz.',
          'Gelince önce ölçüyoruz: hangi fazda gerilim var, nötr sağlam mı, sorun daire içinde mi sayaç tarafında mı? Sonra ne yapacağımızı ve ücretini söylüyoruz. Onayınız olmadan işe başlamıyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Evin yarısında elektrik yok, sigortalar yukarıda. Ne yapmalıyım?',
        a: 'Komşulara sorun. Onlarda da aynı durum varsa faz kaybı olabilir, 186’yı arayın. Sadece sizde varsa sorun sayacınızdan sonradır; bizi arayın, ölçüp yerini bulalım.',
      },
      {
        q: 'Lambalar bir parlayıp bir kısılıyor, tehlikeli mi?',
        a: 'Evet, nötr kopmasının belirtisi olabilir. Ana şalteri indirin, pahalı cihazları prizden çekin ve bizi arayın. Ölçüm yapılmadan elektriği geri vermeyin.',
      },
      {
        q: 'Fatih’te gece 22:00’de gelir misiniz?',
        a: 'Geliriz. 23:00’e kadar çağrı alıyoruz. Koku, kıvılcım ya da aşırı parlak lamba varsa çağrınız önceliklidir.',
      },
      {
        q: 'Nötr kopmasında yanan cihazların masrafını kim karşılar?',
        a: 'Kopma bina hattında ya da şebekedeyse durum farklı, daire içindeyse farklı. Önce arızanın yerini ölçüp yazılı olarak söylüyoruz; bu bilgi sonraki adımlar için işinize yarar.',
      },
    ],
    related: [
      { label: 'Fatih Acil Elektrikçi', href: '/hizmet-bolgeleri/sincan-elektrikci/fatih-elektrikci' },
      { label: 'Elektrik kesintisi', href: '/hizmetler/elektrik-kesintisi' },
      { label: 'Acil elektrikçi', href: '/hizmetler/acil-elektrikci' },
      { label: 'Ana Şalter Attı, Bir Daha Kalkmıyor', href: '/rehber/ana-salter-atti-etimesgut-gece-ariza' },
    ],
  },
  {
    slug: 'eryaman-led-avize-titriyor-kapaliyken-yaniyor',
    title: 'Eryaman’da Yeni LED Avize Titriyor ya da Kapalıyken Hafif Yanıyor: Sebebi Ne?',
    description:
      'Eryaman’da yeni taktığınız LED avize ya da LED spot titriyor, kapatınca hafif yanıyor mu? Anahtar, dimmer ve bağlantı kaynaklı sebepler. Demir Elektrik: 0506 092 58 16.',
    keyword: 'Eryaman avize montajı',
    date: '2026-10-16',
    readingMin: 5,
    excerpt:
      'Yeni LED avize aldınız, taktınız. Ama ışık titriyor ya da anahtarı kapatınca hafif hafif yanmaya devam ediyor. Avize bozuk değil. Çoğu zaman sorun anahtarda ya da bağlantıda. Ne olduğunu ve ne yapılacağını anlattık.',
    intro:
      'Eryaman’dan haftada birkaç kez aynı çağrı geliyor: “Usta, yeni LED avize taktık, kapatınca sönmüyor, hafif yanıyor.” Ya da: “Işık titriyor, göz yoruyor.” Çoğu kişi avizeyi bozuk sanıp mağazaya geri götürmeyi düşünüyor. Acele etmeyin. Bu belirtilerin büyük kısmı avizeden değil, anahtardan ve bağlantıdan geliyor. Eryaman avize montajı çağrılarında neye baktığımızı sırayla anlatalım.',
    sections: [
      {
        h: 'LED avize kapalıyken neden hafif yanar?',
        p: [
          'En sık sebep anahtarın nötrü kesmesi. Doğru bağlantıda anahtar fazı keser. Ters bağlanmışsa avize kapalıyken bile içinde faz durur. LED çok az akımla bile ışık verdiği için hafifçe parlamaya devam eder.',
          'Bu sadece görüntü sorunu değil. Kapalı sandığınız avizede faz vardır. Ampul ya da avize değiştirirken çarpılma riski doğar. Bu yüzden ertelemeyin. Anahtar bağlantısını düzeltmek kısa bir iş.',
        ],
      },
      {
        h: 'Işıklı anahtar da LED’i yakar mı?',
        p: [
          'Evet. Karanlıkta yeri görünsün diye içinde küçük ışık olan anahtarlar var. Bu ışık, kapalıyken bile avizenin üstünden çok küçük bir akım geçirir. Eski ampullerde fark edilmezdi. LED’de bu akım yetiyor, avize hafif yanıyor ya da birkaç saniyede bir göz kırpıyor.',
          'Çözüm basit: ışıksız anahtar takmak ya da avizeye bu akımı emen küçük bir parça eklemek. Hangisinin uygun olduğuna yerinde bakıyoruz.',
        ],
      },
      {
        h: 'LED avize neden titrer?',
        p: [
          'Titremenin üç yaygın sebebi var. Birincisi uyumsuz dimmer. Eski tip dimmerler LED için yapılmamıştır, ışığı titretir. İkincisi gevşek bağlantı. Tavandaki buatta klemens iyi sıkılmamışsa ışık titrer, bazen çıtırtı da gelir. Üçüncüsü avizenin kendi sürücüsü. Çok ucuz sürücüler dengesiz çalışır.',
          'Önce bağlantıyı ve anahtarı kontrol ediyoruz. Bunlar sağlamsa sorun avizenin içindedir. O zaman size açıkça söylüyoruz, garanti için satıcıya dönmeniz daha doğru olur.',
        ],
      },
      {
        h: 'Titreme tehlikeli mi?',
        p: [
          'Dimmer ya da sürücü kaynaklıysa tehlikeli değil, sadece göz yorar. Ama gevşek bağlantı kaynaklıysa durum farklı. Gevşek klemens ısınır. Tavanda yanık kokusu, çıtırtı ya da avize gövdesinde ısınma varsa sigortayı indirin, avizeyi kullanmayın ve bizi arayın.',
          'Eryaman’daki toplu konut bloklarında tavan buatları yıllar önce yapılmış. Yeni avize takılırken eski ve sertleşmiş kablo uçlarına bağlanınca bu sorun sık çıkıyor. Biz bağlarken ucu kesip temiz bakırdan yeniden bağlıyoruz.',
        ],
      },
      {
        h: 'Avizeyi kendim taktım, sorun mu yaptım?',
        p: [
          'Olabilir, olmayabilir. En sık hata faz ile nötrün karıştırılması ve klemensin iyi sıkılmaması. Metal gövdeli avizelerde toprak kablosunun hiç bağlanmaması da sık gördüğümüz bir eksik.',
          'Avize ağırsa askıya da bakın. Sadece kablosuna ya da plastik dübele asılmış ağır avize zamanla sarkar. Tavana uygun kanca ve dübel gerekir.',
        ],
      },
      {
        h: 'Eryaman’a ne kadar sürede geliyoruz?',
        p: [
          'Demir Elektrik olarak Eryaman’ın bütün etaplarına 15–20 dakikada varıyoruz. Haftanın 7 günü 08:00–23:00 arası 0506 092 58 16’dan arayabilirsiniz. Önce telefonda belirtiyi dinliyoruz. Koku ya da çıtırtı varsa çağrınızı öne alıyoruz.',
          'Gelince anahtarı, buatı ve avize bağlantısını kontrol ediyoruz. Ne yapacağımızı ve ücretini işe başlamadan söylüyoruz. Onayınız olmadan başlamıyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Yeni LED avize kapatınca sönmüyor, bozuk mu?',
        a: 'Çoğu zaman bozuk değil. Anahtar nötrü kesiyordur ya da ışıklı anahtar küçük bir akım geçiriyordur. Bağlantıyı düzeltmek ya da anahtarı değiştirmek yeterli olur.',
      },
      {
        q: 'LED avize dimmerle kısılabilir mi?',
        a: 'Avize dimmer destekliyorsa ve dimmer LED uyumluysa evet. Eski tip dimmer LED’i titretir. Kutusunda “dimmable” yazmayan LED kısılmaz.',
      },
      {
        q: 'Eryaman’da avize montajına aynı gün gelir misiniz?',
        a: 'Genelde evet. 23:00’e kadar çağrı alıyoruz. Tavanda hazır çıkış varsa montaj kısa sürer.',
      },
      {
        q: 'Tavandan yanık kokusu geliyor, ne yapmalıyım?',
        a: 'O lambanın sigortasını indirin, avizeyi kullanmayın ve hemen arayın. Gevşek bağlantı ısınıyor olabilir, beklenecek bir durum değil.',
      },
    ],
    related: [
      { label: 'Eryaman Acil Elektrikçi', href: '/hizmet-bolgeleri/eryaman-elektrikci' },
      { label: 'Avize ve spot montajı', href: '/hizmetler/avize-spot-montaji' },
      { label: 'Priz ve anahtar tamiri', href: '/hizmetler/priz-anahtar-tamiri' },
      { label: 'Eryaman’da Yeni Daireye Taşınınca Elektrikte İlk Hafta', href: '/rehber/eryaman-yeni-tasinilan-dairede-elektrik-kontrolu' },
    ],
  },
  {
    slug: 'elvankent-koridor-gece-isigi-sensorlu-aydinlatma',
    title: 'Elvankent’te Koridor ve Gece Işığı: Gece Kalkınca Göz Almayan Aydınlatma Nasıl Yapılır?',
    description:
      'Elvankent’te koridor, banyo yolu ve çocuk odası için gece ışığı: hareket sensörlü aydınlatma, süpürgelik LED ve doğru ışık rengi. Demir Elektrik: 0506 092 58 16.',
    keyword: 'Elvankent elektrikçi',
    date: '2026-10-16',
    readingMin: 5,
    excerpt:
      'Gece kalkınca koridor lambasını yakmak göz alıyor, yakmamak da tökezletiyor. Hareket sensörlü, düşük ve sıcak bir gece ışığı ikisini de çözüyor. Elvankent’te nasıl yaptığımızı anlattık.',
    intro:
      'Elvankent’te bir müşterimiz koridor için bizi aradığında derdini şöyle anlattı: “Gece kalkıyorum, ışığı yakınca gözüm kamaşıyor, yakmayınca kapıya çarpıyorum.” Çok yaygın bir dert. Özellikle yaşlıların ve küçük çocukların olduğu evlerde gece koridoru önemli. Elvankent’teki dairelerin çoğu 25–30 yaşında ve koridorlarda genelde tek bir tavan lambası var. Bunu nasıl çözdüğümüzü kısaca anlatalım.',
    sections: [
      {
        h: 'Gece ışığı nasıl olmalı?',
        p: [
          'Düşük, sıcak ve aşağıdan. Gece ışığı göze doğrudan vurmamalı. Tavandan değil, yerden 20–40 santim yukarıdan zemine doğru yansımalı. Işık rengi sıcak olmalı, 2700K civarı. Beyaz ışık gece uykuyu kaçırır.',
          'Parlaklık da az olmalı. Amaç koridoru gündüz gibi aydınlatmak değil, yolu ve eşikleri göstermek. Göz alıştığında az bir ışık yeterli gelir.',
        ],
      },
      {
        h: 'Hareket sensörü mü, anahtar mı?',
        p: [
          'Gece için hareket sensörü daha pratik. Yataktan kalkıp koridora adım attığınızda yanar. Bir süre hareket olmayınca kendisi söner. Gece anahtar aramanız gerekmez.',
          'Sensörü göz hizasına değil, aşağıya ve koridorun girişine bakacak şekilde koyuyoruz. Böylece kapının önünde durur durmaz yanar. Gündüz gereksiz yanmasın diye ortam ışığını algılayan modelleri tercih ediyoruz.',
        ],
      },
      {
        h: 'Süpürgelik üstü LED ya da duvar içi gece lambası',
        p: [
          'İki yaygın çözüm var. Birincisi duvara gömülen küçük gece lambaları. Süpürgeliğin biraz üstüne, priz yüksekliğine konur. İkincisi süpürgelik boyunca giden şerit LED. Koridoru baştan sona çizgi gibi aydınlatır, çok şık durur.',
          'Duvar içi lamba için o noktaya kablo gerekir. Çoğu zaman yakındaki bir priz hattından alıyoruz. Şerit LED için ise sürücüyü ulaşılabilir bir yere koyuyoruz, dolabın ya da vestiyerin içine.',
        ],
      },
      {
        h: 'Prize takılan gece lambası yetmez mi?',
        p: [
          'Geçici çözüm olarak yeter. Ama prizi kapatır, çocuk eliyle çıkarabilir, ucuz olanlar ısınır. Kalıcı bir çözüm istiyorsanız sabit montaj daha güvenli.',
          'Prize takılan lambalarda bir şeye dikkat edin: lamba ısınıyorsa ya da plastiği sararmışsa çıkarın. Gece boyu çalışan ucuz bir lamba fark edilmeden ısınabilir.',
        ],
      },
      {
        h: 'Banyo yolu ve çocuk odası',
        p: [
          'Gece en çok banyoya gidilir. Koridor ışığını banyo kapısına kadar götürmek, banyonun içine de düşük bir ışık koymak iyi olur. Banyo içinde kullanılacak lamba neme dayanıklı olmalı. Banyo hattının kaçak akım rölesi arkasında olduğundan emin oluyoruz.',
          'Çocuk odasında gece ışığını yatağın göremeyeceği bir yere koyuyoruz. Işık odayı hafif gösterir ama çocuğun yüzüne vurmaz.',
        ],
      },
      {
        h: 'Elvankent’e ne kadar sürede geliyoruz?',
        p: [
          'Demir Elektrik olarak Elvankent’e 15–20 dakikada varıyoruz. Haftanın 7 günü 08:00–23:00 arası 0506 092 58 16’dan arayabilirsiniz. Koridoru görüp sensör ve lamba yerini sizinle birlikte belirliyoruz.',
          'Ne yapacağımızı ve ücretini işe başlamadan söylüyoruz. Çoğu dairede iş aynı gün biter.',
        ],
      },
    ],
    faq: [
      {
        q: 'Hareket sensörlü gece ışığı gündüz de yanar mı?',
        a: 'Ortam ışığını algılayan modeller gündüz yanmaz. Biz bu modelleri öneriyoruz; sadece karanlıkta ve hareket olunca yanar.',
      },
      {
        q: 'Mevcut koridora sonradan gece ışığı yapılır mı?',
        a: 'Yapılır. Kabloyu genelde yakındaki priz hattından alıyoruz. Çoğu dairede duvar kırmadan ya da çok az kırımla aynı gün bitiyor.',
      },
      {
        q: 'Gece ışığı için hangi ışık rengi seçilmeli?',
        a: 'Sıcak, sarıya yakın ışık. 2700K civarı. Beyaz ışık gece göz alır ve uykuyu kaçırır.',
      },
      {
        q: 'Elvankent’te akşam gelir misiniz?',
        a: 'Geliriz. 23:00’e kadar çağrı alıyoruz. Montaj işlerini de size uygun saate planlıyoruz.',
      },
    ],
    related: [
      { label: 'Elvankent Elektrikçi', href: '/hizmet-bolgeleri/etimesgut-elektrikci/elvankent-elektrikci' },
      { label: 'Avize ve spot montajı', href: '/hizmetler/avize-spot-montaji' },
      { label: 'Ev elektrik tesisatı', href: '/hizmetler/ev-elektrik-tesisati' },
      { label: 'Elvankent’te Sigorta Kutusu Yenileme', href: '/rehber/elvankent-sigorta-kutusu-yenileme-ne-zaman-gerekir' },
    ],
  },
  {
    slug: 'seker-mahallesi-topraksiz-priz-carpiyor',
    title: 'Şeker Mahallesi’nde Priz Çarpıyor: Topraksız Priz ve Doğru Çözüm',
    description:
      'Şeker Mahallesi’nin eski dairelerinde çamaşır makinesi ya da bilgisayar gövdesi hafif çarpıyorsa sebep çoğu zaman topraksız prizdir. Belirtileri ve doğru çözümü anlattık. Demir Elektrik: 0506 092 58 16.',
    keyword: 'Şeker Mahallesi elektrikçi',
    date: '2026-10-16',
    readingMin: 6,
    excerpt:
      '“Çamaşır makinesine dokununca hafif karıncalanma hissediyorum” diyen müşterilerimizin çoğu Şeker Mahallesi’nin eski dairelerinden. Sebep neredeyse hep aynı: toprak hattı olmayan bir priz. Ne yapılması gerektiğini anlattık.',
    intro:
      'Şeker Mahallesi’nde eski apartman dairelerine gittiğimizde sık duyduğumuz bir cümle var: “Çamaşır makinesine ya da bilgisayar kasasına dokununca hafif bir karıncalanma oluyor, ama büyük bir şey değil, alışmışız.” Bu cümleyi her duyduğumuzda içimiz biraz sıkılır, çünkü alışılacak bir şey değildir. Neredeyse hepsinde sebep aynıdır: dairede toprak hattı olmayan bir priz.',
    sections: [
      {
        h: 'Priz neden çarpar, bu normal mi?',
        p: [
          'Hayır, normal değildir. Metal gövdeli bir cihazda (çamaşır makinesi, bilgisayar kasası, fırın) gövdeye küçük bir kaçak oluştuğunda, bu kaçağın güvenli şekilde toprağa akması gerekir. Toprak hattı varsa akım oradan geçer, siz bir şey hissetmezsiniz. Toprak hattı yoksa kaçak akımın gidecek güvenli bir yolu kalmaz ve dokunduğunuzda o akımı vücudunuzdan hissedersiniz.',
          'Yani çarpma hissi aslında cihazın değil, prizin ve hattın eksik olduğunu gösterir. Cihazı değiştirmek sorunu çözmez; aynı hatta takılan bir sonraki cihazda da aynı şey yaşanır.',
        ],
      },
      {
        h: 'Şeker Mahallesi’nde bu neden bu kadar sık görülüyor?',
        p: [
          'Mahallenin eski apartman bölgesinde tesisat, toprak hattının zorunlu olmadığı yıllarda çekilmiş. O dönemde priz iki kabloyla, faz ve nötrle bağlanmış; üçüncü, yani toprak kablosu hiç yok. Dışarıdan bakınca priz yeni ve topraklı görünebilir ama arkasında sadece iki uç bağlı olabilir.',
          'Mahallenin yeni site tarafında bu sorunu neredeyse hiç görmüyoruz; oralarda tesisat zaten topraklı çekilmiş. Sorun büyük ölçüde eski apartman bölgesine özgü.',
        ],
      },
      {
        h: 'Hangi cihazlarda daha dikkatli olunmalı?',
        p: [
          'Metal gövdeli ve suyla teması olan cihazlar en riskli gruptur: çamaşır makinesi, bulaşık makinesi, şofben, fırın. Bilgisayar kasası da sık şikayet gelen bir diğer cihaz; özellikle elle kasaya dokunulduğunda hissedilen hafif karıncalanma genelde budur.',
          'Plastik gövdeli küçük cihazlarda (televizyon kumandası, şarj aleti gibi) bu risk yoktur; mesele doğrudan gövdesi metal ve elektrikle teması olan cihazlardadır.',
        ],
      },
      {
        h: 'Topraksız prize topraklı fiş takmak çözer mi?',
        p: [
          'Hayır. Prizin kendisi topraklı görünse de arkasındaki hatta toprak kablosu yoksa o üçüncü uç hiçbir yere bağlı değildir, boşa durur. Fişi değiştirmek ya da yeni bir priz takmak, hat topraklanmadan sorunu çözmez.',
          'Gerçek çözüm, o prizin beslendiği hatta toprak hattı çekmek ya da dairenin panosundan itibaren ilgili hatları topraklı olarak yenilemektir. Hangisi gerektiği, hattın güzergahına ve panonun durumuna göre değişir; bunu yerinde ölçerek söylüyoruz.',
        ],
      },
      {
        h: 'Kaçak akım rölesi bu durumda yeterli mi?',
        p: [
          'Kaçak akım rölesi önemli bir güvenlik katmanıdır ve varsa büyük bir kaçakta hattı keser. Ama toprak hattı olmadan röle tek başına "hiç çarpmama" garantisi vermez; küçük ve sabit bir kaçakta siz akımı hissedebilirsiniz, röle ise bu küçük farkı her zaman yakalamayabilir. İkisi birbirinin yerine geçmez, birlikte çalışır.',
          'Bu yüzden Şeker Mahallesi’ndeki eski dairelerde hem rölenin varlığını hem de kritik prizlerin toprak durumunu ayrı ayrı kontrol ediyoruz.',
        ],
      },
      {
        h: 'Şeker Mahallesi’nde nasıl çözüyoruz?',
        p: [
          'Önce şikayet edilen prizleri ölçerek toprak hattının olup olmadığını tespit ediyoruz. Yoksa en pratik ve güvenli çözümü, panodan o hatta kadar olan mesafeye göre öneriyoruz: bazen tek bir priz için kısa bir toprak hattı çekmek yeterli, bazen mutfak ya da banyo gibi ıslak hacimdeki tüm prizleri aynı seferde topraklı hale getirmek daha mantıklı.',
          'Demir Elektrik olarak Sincan’daki merkezimizden Şeker Mahallesi’ne 15–20 dakikada geliyoruz. Haftanın 7 günü 08:00–23:00 arası 0506 092 58 16’dan ulaşabilirsiniz. Önce ölçüp gösteriyor, ne yapacağımızı ve ücretini söylüyor, onayınızla işe başlıyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Çamaşır makinesine dokununca hafif çarpıyor, tehlikeli mi?',
        a: 'Evet, ciddiye alınmalı. Genelde toprak hattı olmayan bir prizden kaynaklanır. Cihazı değiştirmek değil, hattı topraklamak kalıcı çözümdür.',
      },
      {
        q: 'Priz yeni ve topraklı görünüyor ama yine de çarpıyor, nasıl olur?',
        a: 'Prizin kendisi topraklı tipte olabilir ama arkasındaki hatta toprak kablosu çekilmemiş olabilir. Görünüşe değil, ölçüme bakmak gerekir.',
      },
      {
        q: 'Kaçak akım rölem var, yine de topraklama gerekir mi?',
        a: 'Evet. Röle büyük bir kaçakta hattı keser ama toprak hattının yerini tutmaz; ikisi birlikte güvenli bir kurulum oluşturur.',
      },
      {
        q: 'Şeker Mahallesi’ne ne kadar sürede geliyorsunuz?',
        a: 'Sincan’dan 15–20 dakikada varıyoruz. Akşam trafiğinde birkaç dakika uzayabilir, aradığınızda net süre veriyoruz.',
      },
    ],
    related: [
      { label: 'Şeker Mahallesi Elektrikçi', href: '/hizmet-bolgeleri/etimesgut-elektrikci/seker-elektrikci' },
      { label: 'Kaçak akım rölesi atıyor', href: '/hizmetler/kacak-akim-rolesi-atiyor' },
      { label: 'Priz ve anahtar tamiri', href: '/hizmetler/priz-anahtar-tamiri' },
      { label: 'Elvankent’te Sigorta Kutusu Yenileme', href: '/rehber/elvankent-sigorta-kutusu-yenileme-ne-zaman-gerekir' },
    ],
  },
  {
    slug: 'devlet-mahallesi-busonlu-sigorta-ne-zaman-degismeli',
    title: 'Devlet Mahallesi’nde Buşonlu Sigorta: Hangi İşaretlerde Artık Değiştirmek Gerekir?',
    description:
      'Devlet Mahallesi’nin eski apartmanlarında hâlâ buşonlu sigorta kutusu var mı? Tel sarılı buşon, kaçak akım rölesi eksikliği ve dükkan sigortasının sık atması. Demir Elektrik: 0506 092 58 16.',
    keyword: 'Devlet Mahallesi elektrikçi',
    date: '2026-10-30',
    readingMin: 7,
    excerpt:
      'Devlet Mahallesi’ndeki eski apartmanların bir kısmında hâlâ buşonlu sigorta kutusu duruyor, bazısının içinde buşonun yerine sarılmış, kararmış bir tel bile var. Hangi işaretlerde bu artık tek sigorta değişimiyle geçmez, panoyu baştan kurmak gerekir; sahadan anlattık.',
    intro:
      'Devlet Mahallesi’nde bir daireye girdiğimde ilk işim sigorta kutusunun kapağını açmak oluyor. Bazı evlerde otomat sigorta ve kaçak akım rölesi düzgün duruyor, bazısında hâlâ eski tip buşon var; bir ikisinde de buşonun yerine sarılmış, biraz kararmış tel görüyoruz. Devlet Mahallesi elektrikçi çağrılarının önemli bir kısmı aslında tek bir sigortadan değil, bu yaşlı panonun kendisinden geliyor. Hangi durumda bir sigorta değişimi yeter, hangi durumda panoyu baştan kurmak gerekir; sahadan anlatalım.',
    sections: [
      {
        h: 'Buşonlu sigorta neden artık güvenli sayılmıyor?',
        p: [
          'Kısa cevap: buşon aşırı akımı belirli bir ısıda eriyen bir tel üzerinden keser, ama kaçak akımı hiç algılamaz. Evde kaçak akım rölesi yoksa eski buşonlu bir panoda çarpılmaya karşı hiçbir koruma yoktur; buşon sadece kablo aşırı ısındığında devreyi keser, o kadar.',
          'Devlet Mahallesi’nin eski apartmanlarında bu kutuları hâlâ görüyoruz. Bazı dairelerde buşon kendi haline bırakılmış, bazılarında ise -daha endişe verici olanı- buşonun içindeki tel koptuğunda yerine sıradan bir kablo teli sarılmış. O telin erime sıcaklığı buşondaki gibi hesaplı değildir; kablo, telden önce ısınıp yanabilir.',
        ],
      },
      {
        h: 'Tel sarılı buşonu nasıl ayırt edersiniz?',
        p: [
          'Panonun kapağını açın, buşonların üstüne bakın. Porselen gövdenin ortasında ince bir pencere vardır; buşon normalse içindeki tel düz ve ince görünür. Tel yerine kalın, bükülmüş bir parça duruyorsa ya da gövdenin dışından sarılmış bir kablo görüyorsanız, orada biri buşonu aşmış demektir.',
          'Bunu gördüğünüzde hemen bir şey yapmanız gerekmez ama o hatta eskisi kadar güvenmeyin. Isıtıcı, ütü gibi yüksek akım çeken cihazları o hatta uzun süre çalıştırmayın, ilk fırsatta bize haber verin.',
        ],
      },
      {
        h: 'Kaçak akım rölesi yoksa gerçekte ne eksik kalıyor?',
        p: [
          'Kısa cevap: evdeki çarpılmaya karşı tek güvenlik katmanı eksik demektir. Buşon ya da otomat sigorta sadece kabloyu aşırı yükten korur; biri çamaşır makinesine dokunup çarpılırsa bunu hiçbiri algılamaz. Kaçak akım rölesi tam bu anı yakalayıp devreyi anında keser.',
          'Devlet Mahallesi’ndeki bazı eski dairelerde panoda röle için yer bile ayrılmamış. Bu durumda genelde kompakt bir pano ile değiştiriyoruz; otomat sigortalar ve kaçak akım rölesi bir arada, hangi kolun neyi beslediği etikette yazılı oluyor.',
        ],
      },
      {
        h: 'Devlet Mahallesi’ndeki dükkanlarda sigorta neden akşam saatlerinde atıyor?',
        p: [
          'Kısa cevap: vitrin aydınlatması, ısıtıcı ve kasa genelde aynı hattan besleniyor, akşam hepsi birden çalışınca o hat yükü taşıyamıyor. Cadde üstündeki dükkanlarda bu tabloyla sık karşılaşıyoruz; sorun sigortanın kendisi değil, hat planı.',
          'Çözüm genelde tek: vitrin ve tabela hattını ayrı bir sigortaya almak, ısıtıcıyı farklı bir koldan beslemek. Bunu yaparken dükkanın açık olduğu saatlere dokunmadan, kapanıştan sonra ya da açılıştan önce çalışmayı tercih ediyoruz.',
        ],
      },
      {
        h: 'Devlet Mahallesi’nde panoyu nasıl değerlendiriyoruz?',
        p: [
          'Önce kapağı açıp gözle bakıyoruz: buşon mu otomat mı, tel sarılı mı, kaçak akım rölesi var mı. Sonra klemensleri kontrol ediyoruz; gevşek bağlantı genelde ısınmanın ilk sebebidir. Durum ağırsa tek sigorta değişimi yetmiyor, panoyu komple otomat ve röleli hale getiriyoruz.',
          'Devlet Mahallesi’nde en yakın elektrikçiyi ararken genelde ilk soru “ne kadar sürede gelirsiniz” oluyor; bizim telefonda sorduğumuz ilk soru ise panonun yaşı ve kapaktaki görüntü. Sincan’daki merkezimizden Devlet Mahallesi’ne 15–20 dakikada geliyoruz. Haftanın yedi günü 08:00–23:00 arası 0506 092 58 16’dan ulaşabilirsiniz. Tespit sonrası ne yapacağımızı ve ücretini söylüyoruz, onay vermeden işe başlamıyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Buşonlu sigorta hiç atmıyor, yine de değiştirmeli miyim?',
        a: 'Atmaması güvenli olduğu anlamına gelmez; buşon sadece aşırı akımı keser, kaçak akımı hiç algılamaz. Evde kaçak akım rölesi yoksa önce onu eklemenizi öneririz, buşonu da birlikte değerlendiririz.',
      },
      {
        q: 'Buşonun yerine tel sarılmış, bu ne kadar riskli?',
        a: 'Ciddi bir risktir. Sıradan telin erime sıcaklığı hesaplı değildir, kablo telden önce ısınıp yanabilir. Bunu gördüğümüz her evde ilk önerimiz o buşonu gerçek bir otomat sigortayla değiştirmektir.',
      },
      {
        q: 'Dükkanımda akşam sigorta atıyor, kapanıştan sonra gelir misiniz?',
        a: 'Geliriz. 23:00’e kadar çağrı alıyoruz; işinizi aksatmadan kapanıştan sonra ya da sabah açılıştan önce bakabiliriz.',
      },
      {
        q: 'Devlet Mahallesi’ne ne kadar sürede geliyorsunuz?',
        a: 'Sincan’daki merkezimizden 15–20 dakikada geliyoruz. Aradığınızda o anki konumumuza göre net süre söylüyoruz.',
      },
      {
        q: 'Panoyu komple yenilemek şart mı, tek sigorta yeter mi?',
        a: 'Her zaman değil. Gövde ve klemensler sağlamsa, kaçak akım rölesi varsa tek sigorta değişimi yeterli olabilir. Buşon, tel sarma ya da röle eksikliği varsa komple yenilemeyi öneririz; kararı yerinde bakıp söylüyoruz.',
      },
    ],
    related: [
      { label: 'Devlet Mahallesi Elektrikçi', href: '/hizmet-bolgeleri/etimesgut-elektrikci/devlet-elektrikci' },
      { label: 'Elektrik panosu yenileme', href: '/hizmetler/elektrik-panosu-yenileme' },
      { label: 'Kaçak akım rölesi montajı', href: '/hizmetler/kacak-akim-rolesi-montaji' },
      { label: 'Elvankent’te Sigorta Kutusu Yenileme', href: '/rehber/elvankent-sigorta-kutusu-yenileme-ne-zaman-gerekir' },
    ],
  },
  {
    slug: 'baglica-villa-bahce-kacak-akim-sulama-pompasi',
    title: 'Bağlıca’da Villa Bahçesinde Kaçak Akım: Sulama Pompası, Garaj Motoru ve Dış Aydınlatma',
    description:
      'Bağlıca’da villa bahçesindeki kaçak akım rölesi neden sulama pompası veya garaj kapısı motoru çalışırken atar? Dış hatları güvenli bağlamanın yolu. Demir Elektrik: 0506 092 58 16.',
    keyword: 'Bağlıca elektrikçi',
    date: '2026-11-06',
    readingMin: 7,
    excerpt:
      'Bağlıca’da bir villa sahibi, bahçe sulamasını açtığı anda evin tamamının elektriksiz kaldığını anlattı. Sorun sulama pompasında değil, pompaya giden toprak altı hattın nemden kaçak vermesindeydi. Villa bahçelerindeki dış hatları nasıl güvenli bağladığımızı anlatıyoruz.',
    intro:
      'Bağlıca acil elektrikçi çağrılarının önemli bir kısmı evin içinden değil, bahçesinden geliyor. Geçen hafta bir villa sahibi, sulama pompasını çalıştırdığı anda kaçak akım rölesinin attığını ve evin tamamının karardığını söyledi. Bağlıca’nın villa ve bahçeli ev dokusunda bu çok sık gördüğümüz bir tablo: sulama pompası, garaj kapısı motoru, havuz hattı ve bahçe aydınlatması gibi dış tesisatlar toprak ve yağmurla sürekli temas ediyor. Bu yazıda bu hatların neden kaçak verdiğini ve güvenli bağlantının nasıl olması gerektiğini sahadan anlatıyoruz.',
    sections: [
      {
        h: 'Sulama pompası çalışınca röle neden atıyor?',
        p: [
          'Doğrudan cevap: pompanın kendisi değil, ona giden toprak altı kablonun eklemesi ya da bağlantı kutusu zamanla su almış oluyor; pompa çalışıp akım çekince o nemli nokta kaçak akım rölesini tetikliyor. Pompa çoğu zaman tamamen sağlamdır, suçlu hattır.',
          'Bağlıca’daki villa bahçelerinde sulama hattı genelde ev yapılırken çekilmiş, üstü toprakla kapatılmış tek bir kabloda ilerliyor. Yıllar içinde o kablonun eklendiği noktalarda yalıtım gevşiyor, yağmur suyu sızıyor ve pompa devreye her girdiğinde kaçak akım orada beliriyor.',
        ],
      },
      {
        h: 'Garaj kapısı motoru ve bahçe aydınlatması aynı riski taşır mı?',
        p: [
          'Doğrudan cevap: evet, aynı mantıkla çalışan her dış hat aynı riski taşır. Garaj kapısı motoru, havuz filtre pompası ve bahçe spotları da toprağa yakın ya da dışarıda duran kablolarla besleniyor; bağlantı kutusu sızdırmaz değilse ya da kablo doğru kesit ve tipte değilse aynı kaçak sorunuyla karşılaşırsınız.',
          'Bağlıca’da gördüğümüz sık bir hata, bahçe spotlarının ev içi kullanılan sıradan bir kabloyla, standart bir buatla dışarıya çıkarılmış olması. Bu tip malzeme dışarıda kısa sürede bozuluyor; dış mekân için IP korumalı buat ve doğru tipte kablo kullanmak bu arızaların önüne geçiyor.',
        ],
      },
      {
        h: 'Röle attığında evin tamamı neden karanlıkta kalıyor?',
        p: [
          'Doğrudan cevap: çoğu villa panosunda tüm ev ve bahçe tek bir kaçak akım rölesinden besleniyor, bu yüzden bahçedeki küçük bir kaçak evin tamamını karartıyor. Doğru çözüm, dış hatları (sulama, garaj motoru, bahçe aydınlatması) ayrı bir rölenin altına almak.',
          'Böyle bir ayrım yapıldığında bahçede bir kaçak olsa bile sadece o kol düşer, evin içindeki aydınlatma ve prizler çalışmaya devam eder. Bağlıca’da yeni kurduğumuz panolarda bu ayrımı standart olarak öneriyoruz, çünkü dış hatların arıza riski ev içine göre her zaman daha yüksek.',
        ],
      },
      {
        h: 'Kaçağın nerede olduğunu nasıl buluyoruz?',
        p: [
          'Doğrudan cevap: önce hangi cihaz devreye girince rölenin attığını sorup hattı daraltıyor, sonra o hattı ayırıp megerle (yalıtım direnci ölçer) toprağa karşı ölçüyoruz; ölçüm değeri düşükse kablo üzerinde yürüyerek eklenti noktalarını ve bağlantı kutularını kontrol ediyoruz.',
          'Toprak altı bir kabloyu baştan sona kazmadan, ölçümle bölgeyi daraltarak çalışıyoruz; çoğu zaman sorun tek bir eklenti kutusunda çıkıyor, kabloyu baştan çekmek gerekmiyor.',
        ],
      },
      {
        h: 'Bağlıca’da villa bahçesi işlerine nasıl bakıyoruz?',
        p: [
          'Telefonda hangi cihaz çalışırken rölenin attığını sorup önce evin içini geri açmanızı söylüyoruz, sonra geliyoruz. Yerinde dış hattı ölçüp kaçağın yerini buluyor, gerekirse o bölümü sızdırmaz bağlantıyla yeniliyor ve dış hatları ayrı bir röleye alıyoruz. Tespit sonrası ne yapacağımızı ve ücretini söylüyoruz, onay vermeden işe başlamıyoruz.',
          'Sincan’daki merkezimizden Bağlıca’ya 20–25 dakikada geliyoruz. Haftanın yedi günü 08:00–23:00 arası 0506 092 58 16’dan ulaşabilirsiniz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Bağlıca’da sulama pompasını çalıştırınca kaçak akım rölesi atıyor, pompa mı bozuk?',
        a: 'Genelde değil; sorun pompaya giden toprak altı kablonun eklenti noktasında biriken nemdir. Hattı ölçüp kaçağın yerini buluyor, o noktayı sızdırmaz şekilde yeniliyoruz.',
      },
      {
        q: 'Bahçe aydınlatmasını kendim kurabilir miyim?',
        a: 'Basit bir priz işi değil; dış mekân için IP korumalı buat ve uygun kesitte kablo gerekir. Yanlış malzemeyle yapılan kurulum kısa sürede kaçak akım sorununa dönüşür.',
      },
      {
        q: 'Bahçedeki arıza yüzünden evin tamamı neden karanlıkta kalıyor?',
        a: 'Çoğu villa panosunda ev ve bahçe aynı kaçak akım rölesinden besleniyor. Dış hatları ayrı bir röleye aldığımızda bahçedeki bir arıza evin içini etkilemiyor.',
      },
      {
        q: 'Bağlıca’ya ne kadar sürede geliyorsunuz?',
        a: 'Sincan’daki merkezimizden 20–25 dakikada geliyoruz. Aradığınızda o anki konumumuza göre net süre söylüyoruz.',
      },
    ],
    related: [
      { label: 'Bağlıca Acil Elektrikçi', href: '/hizmet-bolgeleri/etimesgut-elektrikci/baglica-elektrikci' },
      { label: 'Kaçak akım tespiti', href: '/hizmetler/kacak-akim-tespiti' },
      { label: 'Villa elektrik servisi', href: '/hizmetler/villa-elektrik-servisi' },
      { label: 'Devlet Mahallesi’nde Buşonlu Sigorta', href: '/rehber/devlet-mahallesi-busonlu-sigorta-ne-zaman-degismeli' },
    ],
  },
  {
    slug: 'sincan-kacak-akim-rolesi-montaji',
    title: 'Sincan’da Kaçak Akım Rölesi Montajı: 30 mA mı 300 mA mı, Takınca Neden Atar?',
    description:
      'Sincan’da kaçak akım rölesi montajı: evde hangi röle takılır, takar takmaz atıyorsa sebep ne, topraklama yoksa işe yarar mı? Usta anlatıyor. Demir Elektrik: 0506 092 58 16.',
    keyword: 'Sincan kaçak akım rölesi montajı',
    date: '2026-11-06',
    readingMin: 7,
    excerpt:
      'Kaçak akım rölesi panodaki en küçük parçalardan biri ama evdeki en önemli koruma. Sincan’da röle takarken en çok gördüğüm hataları, yanlış seçilen röleyi ve takar takmaz atan rölenin gerçek sebebini anlattım.',
    intro:
      'Atatürk Mahallesi’nde bir dairede pano açtım, kaçak akım rölesi var, müşteri de rahat: "Rölemiz var usta, korunuyoruz" diyor. Rölenin üstüne baktım, 300 mA yazıyor. Yani o röle bir insanın çarpılmasını değil, ancak büyük bir yangın riskini fark ediyordu. Çocuğu olan bir evde yıllarca bu röleyle yaşamışlar. Ben otuz yılı aşkın süredir Sincan’da pano açıyorum ve kaçak akım rölesi konusunda en çok yanlış bilineni bu yazıda anlatmak istiyorum: hangi röle takılır, nereye takılır ve takar takmaz atıyorsa sorun nerededir.',
    sections: [
      {
        h: 'Kaçak akım rölesi ne işe yarar, sigortadan farkı ne?',
        p: [
          'Doğrudan cevap: sigorta kabloyu korur, kaçak akım rölesi insanı korur. Sigorta, hatta aşırı yük ya da kısa devre olduğunda atar. Röle ise hattan giden akımla dönen akım arasında küçük bir fark gördüğünde, yani akımın bir kısmı başka bir yoldan, mesela sizin vücudunuzdan toprağa gidiyorsa, saniyenin bir bölümünde elektriği keser.',
          'Bu yüzden ikisi birbirinin yerini tutmaz. Islak elle bir prize dokunduğunuzda sigorta bunu fark etmez, çünkü geçen akım sigortanın atma sınırının çok altındadır. Sizi o anda kurtaracak olan tek şey düzgün çalışan bir kaçak akım rölesidir.',
        ],
      },
      {
        h: 'Evde 30 mA mı, 300 mA mı takılır?',
        p: [
          'Doğrudan cevap: konutlarda can güvenliği için 30 mA’lik röle takılır. 300 mA’lik röle yangın koruması içindir ve genelde büyük binaların, işyerlerinin giriş panosunda kullanılır; tek başına bir dairede insanı korumaz.',
          'Sincan’daki eski panolarda 300 mA rölenin daireye takıldığını hâlâ görüyorum. Çoğu zaman "30 mA çok atıyordu, büyüğünü taktık" denmiş. Oysa röle sık atıyorsa çözüm daha az hassas röle değil, kaçağın kendisini bulmaktır. Montaja gittiğim her evde rölenin değerine bakar, 300 mA ise 30 mA ile değiştiririm.',
        ],
      },
      {
        h: 'Takar takmaz atıyorsa: nötr meselesi',
        p: [
          'Doğrudan cevap: yeni takılan bir röle hiçbir cihaz çalışmazken bile atıyorsa, en sık sebep panodaki nötrlerin karışık bağlanmasıdır. Röle, kendisinden geçen faz ile nötrü karşılaştırır. Bir hattın fazı röleden geçip nötrü rölenin önündeki baraya bağlanmışsa, röle bunu kaçak sanar ve atar.',
          'Pınarbaşı ve Plevne taraflarındaki eski panolarda bütün nötrler tek bir baraya toplanmış olur; röle sonradan eklenince bu karışıklık ortaya çıkar. Ben röleyi takmadan önce her hattın nötrünü tek tek bulup doğru baraya bağlarım. Sonra rölenin arkasındaki hatların yalıtımını megerle ölçerim. Gerçek bir kaçak varsa, rölenin tam olarak bunun için attığını müşterime gösteririm.',
        ],
      },
      {
        h: 'Evde topraklama yoksa röle işe yarar mı?',
        p: [
          'Doğrudan cevap: yarar, ama yarım yarar. Topraklama yoksa röle kaçağı ancak akım bir yoldan, çoğu zaman da insanın vücudundan toprağa gitmeye başladığında görür ve keser. Topraklama varsa, cihazın gövdesi gerilim aldığı anda kaçak toprak hattından gider ve röle siz dokunmadan elektriği keser.',
          'Bu yüzden Sincan’da röle montajına gittiğimde topraklamayı da ölçerim. Toprak hattı yoksa ya da çok yüksek dirençli çıkıyorsa bunu müşterime söyler, ne yapılabileceğini anlatırım. Önce röleyi takarız, toprağı da ayrıca yaparız; ikisi birlikte olunca gerçek koruma sağlanır.',
        ],
      },
      {
        h: 'Montajdan sonra ne yapıyorum, siz ne yapmalısınız?',
        p: [
          'Doğrudan cevap: röleyi taktıktan sonra test butonuna basarak çalıştığını, ölçü aletiyle de belirlenen kaçak değerinde ve sürede açtığını kontrol ederim. Sadece "takıldı, ışıklar yanıyor" diyerek teslim etmem.',
          'Sizin yapmanız gereken tek şey ayda bir kez rölenin üstündeki "T" yazan test butonuna basmaktır. Röle atmalı, sonra kolu kaldırırsınız. Basınca atmıyorsa röle arızalıdır ve sizi korumuyordur; o zaman beni arayın.',
        ],
      },
      {
        h: 'Sincan’da kaçak akım rölesi montajına nasıl geliyorum?',
        p: [
          'Telefonda panonuzda röle olup olmadığını, varsa sık atıp atmadığını sorarım. Aracımda 30 mA’lik iki ve dört kutuplu röle hep bulunur; montajı, nötr düzenlemesini ve testi genelde tek gelişte bitiririm. Hatta gerçek bir kaçak çıkarsa önce yerini bulur, ne yapılacağını ve fiyatını söyleyip onayınızla tamir ederim.',
          'Merkezimiz Sincan Melih Gökçek Bulvarı No:19/A’da. Atatürk, Pınarbaşı, Plevne, Fatih ve Törekent’e çoğu zaman 15-20 dakikada gelirim. Haftanın her günü 08:00-23:00 arası 0506 092 58 16’dan ulaşabilirsiniz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Sincan’da kaçak akım rölesi montajı ne kadar sürer?',
        a: 'Panodaki nötrler düzgünse montaj ve test yaklaşık bir saat sürer. Eski panolarda nötr düzenlemesi gerekirse biraz uzar, yine çoğu zaman tek gelişte biter.',
      },
      {
        q: 'Yeni taktırdığım röle sürekli atıyor, röle mi bozuk?',
        a: 'Genelde değil. Ya panoda nötrler karışık bağlanmıştır ya da hatlardan birinde daha önce fark edilmeyen bir kaçak vardır. Hatları ölçüp sebebi buluyoruz.',
      },
      {
        q: '30 mA röle çok atıyor, 300 mA takabilir miyim?',
        a: 'Evde takmayın. 300 mA röle insanı korumaz. Röle sık atıyorsa kaçağın kaynağı bulunmalı, röle değil sorun çözülmeli.',
      },
      {
        q: 'Rölenin çalıştığını nasıl anlarım?',
        a: 'Ayda bir test butonuna basın. Röle atıyorsa çalışıyordur. Basınca atmıyorsa arızalıdır ve değiştirilmelidir.',
      },
    ],
    related: [
      { label: 'Kaçak akım rölesi montajı', href: '/hizmetler/kacak-akim-rolesi-montaji' },
      { label: 'Kaçak akım rölesi atıyor', href: '/hizmetler/kacak-akim-rolesi-atiyor' },
      { label: 'Sincan Elektrikçi', href: '/hizmet-bolgeleri/sincan-elektrikci' },
      { label: 'Göksu’da Kaçak Akım Rölesi Sürekli Atıyor mu?', href: '/rehber/goksu-kacak-akim-rolesi-surekli-atiyor' },
    ],
  },
  {
    slug: 'yenikent-avize-montaji-asma-tavan-cift-anahtar',
    title: 'Yenikent’te Avize Montajı: Ağır Avize, Asma Tavan ve "Yarısı Yansın" Bağlantısı',
    description:
      'Yenikent’te avize montajı: asma tavana ağır avize nasıl asılır, avizenin yarısını ayrı yakmak için ne gerekir, kumandalı avize ve doğru yükseklik. Usta anlatıyor. Demir Elektrik: 0506 092 58 16.',
    keyword: 'Yenikent avize montajı',
    date: '2026-11-06',
    readingMin: 6,
    excerpt:
      'Yeni avizeyi alırken kimse tavana bakmaz, ama montajı belirleyen tavandır. Yenikent’te avize asarken en çok sorulan üç soruyu cevapladım: asma tavan taşır mı, yarısı ayrı yanar mı, ne kadar aşağıda durmalı?',
    intro:
      'Fevzi Çakmak Mahallesi’nde bir aile salonu yeniletmiş, asma tavan yaptırmış, üstüne de on iki kollu büyük bir avize almışlar. Beni aradıklarında iki istekleri vardı: avize asma tavana asılsın ve akşamları sadece yarısı yansın. İkisi de yapılabilir bir iş, ama ikisi de avizeyi kutudan çıkarmadan önce düşünülmesi gereken şeyler. Ben Yenikent’te yıllardır avize asıyorum ve en çok bu iki soruyla karşılaşıyorum. Bu yazıda ikisini de, bir de doğru yükseklik meselesini usta gözüyle anlatıyorum.',
    sections: [
      {
        h: 'Asma tavan ağır avizeyi taşır mı?',
        p: [
          'Doğrudan cevap: taşımaz. Alçıpan asma tavan kendi ağırlığını taşımak için yapılır; sekiz on kiloluk bir avizeyi alçıpana vidalarsanız zamanla tavan çöker ya da avize sarkar. Ağır avize için askı, alçıpanın üstündeki beton tavana kadar inen bir tij ya da çelik askıyla yapılmalıdır.',
          'Yenikent’te asma tavanlı evlerde montaja gittiğimde önce avizenin yerine bakarım. Tam o noktada asma tavanın profili varsa yerini birkaç santim kaydırırım. Betona çelik dübel atıp tij indiririm, avizeyi o tije asarım. Alçıpan sadece kapağı kapatır, yükü taşımaz. Asma tavan yapılırken bunu baştan söylerseniz ustası o noktaya bir ara taşıyıcı koyar, iş daha da kolaylaşır.',
        ],
      },
      {
        h: 'Avizenin yarısı ayrı yansın istiyorsanız tavandan kaç kablo iniyor?',
        p: [
          'Doğrudan cevap: avizenin bir kısmını ayrı, tamamını ayrı yakmak için duvarda iki düğmeli bir anahtar (komütatör) ve tavana da iki ayrı anahtarlı faz ucu inmesi gerekir. Tavanda sadece iki kablo varsa avize tek parça yanar; ayrı yakmak için ya bir kablo daha çekilir ya da kumandalı bir alıcı kullanılır.',
          'Fevzi Çakmak’taki evde tavana tek anahtarlı hat iniyordu. Asma tavan yeni yapıldığı için içinden boru geçirip anahtara bir kablo daha çekebildim, duvarda da tek düğmeli anahtarı iki düğmeliyle değiştirdim. Asma tavan olmayan ve sıvası yeni yapılmış bir evde ise duvarı kırmak yerine kumandalı çözümü öneririm.',
        ],
      },
      {
        h: 'Kumandalı avize: kolay ama bilmeniz gereken bir şey var',
        p: [
          'Doğrudan cevap: kumandalı avizelerde avizenin içinde küçük bir alıcı modül olur, kumandayla kolların bir kısmını ya da tamamını yakarsınız. Ama bunun çalışması için duvardaki anahtarın sürekli açık durması gerekir. Anahtarı kapatırsanız alıcıya da elektrik gitmez, kumanda çalışmaz.',
          'Evdekilere bunu mutlaka anlatırım, yoksa ilk akşam "kumanda bozuk" diye ararlar. Alıcı modülün de ısınmayacağı bir yere, avizenin kapağının içine düzgünce yerleşmesi gerekir. Sıkıştırılmış bir modül birkaç ayda bozulur.',
        ],
      },
      {
        h: 'Avize ne kadar aşağıda durmalı?',
        p: [
          'Doğrudan cevap: yemek masasının üstündeki avizenin alt ucu, masadan 75-80 santim kadar yukarıda iyi durur. İnsanların altından geçtiği bir yerde ise avizenin alt ucu yerden en az 2,10 metre yukarıda kalmalıdır, yoksa başınızı çarparsınız.',
          'Zincirli ya da sarkıtlı avizelerde zinciri kısaltmayı montaj sırasında yaparım; yanına durup "biraz daha yukarı" dediğiniz yere göre ayarlarım. Yenikent’teki dairelerin çoğunda tavan yüksekliği 2,60-2,70 metre civarında. Asma tavan bunu biraz düşürdüğü için büyük avizelerde bu ölçü daha da önemli hale geliyor.',
        ],
      },
      {
        h: 'Yenikent’te avize montajına nasıl geliyorum?',
        p: [
          'Telefonda avizenin ağırlığını ya da kol sayısını, tavanın asma tavan olup olmadığını ve ayrı yakma isteyip istemediğinizi sorarım. Ona göre tij, çelik dübel ve gerekirse anahtarla gelirim. Eski avizeyi söker, faz-nötr ve toprak kontrolünü yapar, yeni avizeyi asıp her bölümünü yakarak teslim ederim.',
          'Merkezimiz Sincan Melih Gökçek Bulvarı No:19/A’da; Menderes, 29 Ekim, Fevzi Çakmak ve Ahi Evran mahallelerine çoğu zaman 10-15 dakikada gelirim. Haftanın her günü 08:00-23:00 arası 0506 092 58 16’dan ulaşabilirsiniz. Fiyatı avizeyi ve tavanı görünce net söylerim.',
        ],
      },
    ],
    faq: [
      {
        q: 'Yenikent’te avize montajı aynı gün yapılır mı?',
        a: 'Çoğu zaman yapılır. Avizenin ağırlığını ve tavanın tipini telefonda söylerseniz doğru askıyla gelir, aynı gün asarım.',
      },
      {
        q: 'Asma tavana avizeyi doğrudan vidalayabilir miyim?',
        a: 'Hafif bir plafonyerde olabilir, ama ağır avizede olmaz. Ağır avize alçıpanın üstündeki beton tavana inen bir tij ya da çelik askıyla asılmalı.',
      },
      {
        q: 'Avizenin yarısını ayrı yakmak için duvarı kırmak gerekir mi?',
        a: 'Her zaman değil. Tavana iki anahtarlı hat inmiyorsa ve kablo çekmek mümkün değilse kumandalı bir alıcı modülle aynı sonucu duvarı kırmadan alabilirsiniz.',
      },
      {
        q: 'Kumandalı avizem anahtarı kapatınca çalışmıyor, arızalı mı?',
        a: 'Hayır. Kumandalı avizede duvardaki anahtarın açık kalması gerekir. Anahtar kapalıyken alıcıya elektrik gitmez, kumanda da çalışmaz.',
      },
    ],
    related: [
      { label: 'Avize ve spot montajı', href: '/hizmetler/avize-spot-montaji' },
      { label: 'Yenikent Elektrikçi', href: '/hizmet-bolgeleri/yenikent-elektrikci' },
      { label: 'Fevzi Çakmak Elektrikçi', href: '/hizmet-bolgeleri/sincan-elektrikci/fevzi-cakmak-elektrikci' },
      { label: 'Eryaman’da LED Avize Titriyor mu?', href: '/rehber/eryaman-led-avize-titriyor-kapaliyken-yaniyor' },
    ],
  },
  {
    slug: 'seker-mahallesi-kis-oncesi-isitici-sigorta-atmasi',
    title: 'Şeker Mahallesi’nde Kış Geldi: Isıtıcıyı Takınca Sigorta mı Atıyor, Kaçak Akım Rölesi mi?',
    description:
      'Şeker Mahallesi’nde kış aylarında elektrikli ısıtıcı kullanımıyla artan sigorta ve kaçak akım rölesi atması çağrıları: eski apartman, yeni site ve cadde üstü dükkanlarda sebepler. Demir Elektrik: 0506 092 58 16.',
    keyword: 'Şeker Mahallesi elektrikçi',
    date: '2026-11-13',
    readingMin: 7,
    excerpt:
      'Hava soğuyunca Şeker Mahallesi’nden aldığımız çağrı sayısı belirgin artıyor; sebep hep aynı değil. Eski apartmanda sigorta, yeni sitede kaçak akım rölesi, dükkanda ikisi birden atıyor. Isıtıcı mevsiminde panonun neden zorlandığını anlattık.',
    intro:
      'Şeker Mahallesi elektrikçi olarak telefonumuz kasımın ilk haftasından itibaren daha sık çalmaya başlıyor. Sebebi basit: evler ısınmak için elektrikli ısıtıcıya, yağlı radyatöre, bazı dükkanlar ise vitrin önüne koydukları fanlı sobaya yöneliyor. Mahallenin bir yanında yıllanmış apartmanlar, öbür yanında son on yılda yapılmış siteler var; ikisi de ısıtıcı yükünü farklı şekilde karşılıyor ve farklı şekilde arıza veriyor. Bu yazıda ikisini de, bir de cadde üstündeki dükkanların durumunu anlatıyorum.',
    sections: [
      {
        h: 'Isıtıcıyı prize takınca sigorta hemen atıyorsa sebep ne?',
        p: [
          'Doğrudan cevap: hat, ısıtıcının çektiği akımı taşıyamıyor demektir. 2000 vatlık bir ısıtıcı yaklaşık 9 amper çeker; eski bir dairede o prizin bağlı olduğu hat 1,5 mm² kesitte ve eski tip 10 amperlik bir sigortaya bağlıysa, ısıtıcı tek başına bile hattı sınırına getirir. Aynı prizden bir de televizyon ya da şarj cihazı çalışıyorsa sigorta sabırsızlanır.',
          'Şeker Mahallesi’nin eski apartmanlarında salon prizlerinin çoğu aynı tek hattan gidiyor; ev bu kadar yük düşünülerek döşenmemiş. Kısa vadede çözüm ısıtıcıyı farklı bir odanın, yani farklı bir sigortanın prizine almak; kalıcı çözüm ise o hatta 2,5 mm² kablo ile ayrı bir priz çekmek.',
        ],
      },
      {
        h: 'Şeker Mahallesi’nde kaçak akım rölesi ısıtıcı yüzünden mi atıyor?',
        p: [
          'Doğrudan cevap: bazen evet, ama ısıtıcının kendisinden çok rezistansın yıpranmasından. Eski bir yağlı radyatörün ya da fanlı sobanın içindeki rezistans zamanla gövdeye çok küçük bir akım sızdırmaya başlar; 30 mA’lik kaçak akım rölesi bunu algılayıp düşer. Isıtıcı çalışırken röle atıyor, çekince atmıyorsa şüphe büyük ölçüde cihazdadır.',
          'Yeni sitelerde durum biraz farklı. Burada hat kesiti ve röle genelde yeterli; sorun çoğunlukla ısıtıcının kendisinde ya da aynı anda çalışan klima, kurutmalı çamaşır makinesi gibi başka yüksek güçlü bir cihazla üst üste binmesinde çıkıyor. İkisini aynı anda çalıştırmayı bir hafta bırakıp deneyin; röle bir daha atmıyorsa sebep budur.',
        ],
      },
      {
        h: 'Şeker Mahallesi’nde eski apartman ile yeni site aynı tepkiyi vermiyor',
        p: [
          'Doğrudan cevap: eski apartmanlarda sorun genelde sigorta, yeni sitelerde genelde kaçak akım rölesi. Eski binalarda hat kesiti ve sigorta amperi kısıtlı olduğu için ısıtıcı devreye girince klasik sigorta devre dışı kalır. Yeni sitelerde hat daha güçlüdür ama röle hassasiyeti de daha ince ayarlanmıştır; küçük bir kaçağı bile hemen yakalar.',
          'Bu ayrım telefonda bize büyük ipucu veriyor. Hangi bölgede ve kaç yaşındaki bir binada olduğunuzu söylediğinizde, hangi parçayı yanımıza alacağımızı çoğu zaman önceden biliyoruz.',
        ],
      },
      {
        h: 'Cadde üstü dükkanlarda ısıtıcı neden akşam saatlerinde sigorta attırıyor?',
        p: [
          'Doğrudan cevap: gündüz vitrin ışığı ve soğutucu dolap çalışırken akşam bir de ısıtıcı devreye girince aynı hat üst üste yükleniyor. Şeker Mahallesi’ndeki cadde üstü dükkanların çoğunda ısıtıcı en son eklenen cihaz; pano kurulurken bu yük hesaba katılmamış.',
          'Isıtıcıyı ayrı bir sigortaya, mümkünse soğutucu dolaptan uzak bir hatta almak çoğu zaman yeterli oluyor. Dükkan kapanırken ısıtıcıyı prizden çekmek de küçük ama işe yarayan bir alışkanlık; gece boşuna çalışan bir ısıtıcı hem elektrik hem risk demek.',
        ],
      },
      {
        h: 'Kış öncesi kontrol: Şeker Mahallesi elektrik tamircisi ya da en yakın elektrikçiyi ne zaman aramalı?',
        p: [
          'Doğrudan cevap: ısıtıcıyı ilk kez taktığınızda on-on beş dakika sonra prizin ve kablonun ısınıp ısınmadığına elinizin tersiyle bakın; ılık olabilir ama sıcak olmamalı. Kaçak akım rölesinin test düğmesine basıp çalıştığını doğrulayın. Bunlar beş dakikanızı alır ve kışın ortasında soğukta kalmanızı önler.',
          'Priz ısınıyorsa, kablo kılıfı yumuşamışsa ya da röle test düğmesine basınca atmıyorsa beklemeyin; o parça değişmeden ısıtıcıyı kullanmak riski büyütür. Şeker Mahallesi elektrik ustası olarak bu kontrolleri telefonda da adım adım anlatabiliyoruz, çoğu zaman yola çıkmadan önce neyin değişeceğini söylüyoruz.',
        ],
      },
      {
        h: 'Şeker Mahallesi’ne nasıl geliyoruz',
        p: [
          'Sincan’daki merkezimizden Şeker Mahallesi’ne 15–20 dakikada varıyoruz. Isıtıcı mevsiminde sigorta ve kaçak akım rölesi çağrıları dışında Şeker Mahallesi avize montajı, priz değişimi gibi daha sakin işler için de arayabilirsiniz; aynı ziyarette ikisini birlikte de yapıyoruz.',
          'Haftanın yedi günü 08:00–23:00 arası 0506 092 58 16’dan ulaşabilirsiniz. Tespit sonrası ne yapacağımızı ve ücretini söylüyoruz, onay vermeden işe başlamıyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Isıtıcıyı takınca sigorta her seferinde atıyor, ısıtıcı mı bozuk?',
        a: 'Her zaman değil. Çoğu zaman hat, ısıtıcının çektiği akımı taşıyamıyor demektir. Isıtıcıyı başka bir sigortanın prizinde deneyin; orada da atıyorsa ısıtıcıdan şüphelenebiliriz, ama genelde hattadır.',
      },
      {
        q: 'Kaçak akım rölesi sadece ısıtıcı çalışırken atıyor, bu normal mi?',
        a: 'Normal değil ama acil de değil. Rezistansın gövdeye küçük bir akım sızdırdığını gösterir. Isıtıcıyı bir süre kullanmayıp röle bir daha atmıyorsa şüphe net olarak cihazdadır; değiştirmenizi öneririz.',
      },
      {
        q: 'Eski apartmanda ısıtıcı için ayrı priz çektirmek gerekli mi?',
        a: 'Salon ve yatak odasında aynı hattan birden fazla yüksek güçlü cihaz çalışıyorsa evet. Mevcut hattı ayrı bir sigortaya bölüp 2,5 mm² kesitte yeni bir priz çekmek, her kış tekrar eden sigorta atmasını kalıcı olarak çözüyor.',
      },
      {
        q: 'Şeker Mahallesi’nde dükkanıma akşam gelebilir misiniz?',
        a: 'Gelebiliriz. 23:00’e kadar çağrı alıyoruz, kapanış saatinize göre planlayabiliyoruz. Isıtıcı hattını ayırmak genelde yarım saati bulmayan bir iş.',
      },
    ],
    related: [
      { label: 'Şeker Mahallesi Elektrikçi', href: '/hizmet-bolgeleri/etimesgut-elektrikci/seker-elektrikci' },
      { label: 'Sigorta atması', href: '/hizmetler/sigorta-atmasi' },
      { label: 'Kaçak akım rölesi atıyor', href: '/hizmetler/kacak-akim-rolesi-atiyor' },
      { label: 'Elvankent’te Sigorta Kutusu Yenileme', href: '/rehber/elvankent-sigorta-kutusu-yenileme-ne-zaman-gerekir' },
    ],
  },
  {
    slug: 'sincan-fatih-elektrikci-prizden-yanik-kokusu-kivilcim',
    title: 'Sincan Fatih Elektrikçi 0506 092 58 16 | Prizden Yanık Kokusu ya da Kıvılcım Geliyorsa',
    description:
      'Sincan Fatih’te fişi takarken prizden kıvılcım çıktı ya da odada yanık plastik kokusu var. İlk beş dakikada ne yapmalı, neye dokunmamalı? Acil arızaya çıkan usta anlatıyor. Sincan Fatih elektrikçi: 0506 092 58 16.',
    keyword: 'Sincan Fatih elektrikçi',
    date: '2026-11-19',
    readingMin: 5,
    image: '/images/rehber/sincan-fatih-elektrikci-prizden-yanik-kokusu-kivilcim.webp',
    imageAlt: 'Sincan Fatih elektrikçi: usta merdivende tavan aydınlatması üzerinde çalışırken',
    excerpt:
      'Fişi takarken küçük bir çakma, ardından hafif bir plastik kokusu… Fatih’te en çok “önemsiz sandım” diye başlayan çağrılar bunlar. Kokunun ve kıvılcımın ne anlattığını, ilk beş dakikada yapılacakları yazdım.',
    intro:
      'Geçen hafta Fatih Mahallesi’nde bir öğrenci evinden aradılar. Telefonun şarj aletini her takışta prizden “çıt” diye bir kıvılcım çıkıyormuş, birkaç gündür de odada hafif bir yanık plastik kokusu varmış. Gittiğimde prizin arkasındaki kablo ucu erimiş, yanındaki buat kapağı kahverengiye dönmüştü. Biraz daha beklenseydi o duvar içinden yanmaya başlayacaktı. Kıvılcım ve koku, elektriğin size verdiği en açık iki uyarıdır; bu yazıda ikisini nasıl okuyacağınızı anlatıyorum.',
    sections: [
      {
        h: 'Her kıvılcım tehlikeli mi?',
        p: [
          'Kısa cevap: güçlü bir cihazın fişini çalışırken çekerken çok kısa, küçük bir çakma görülebilir. Ama fişi takarken her seferinde kıvılcım çıkıyorsa, ses geliyorsa ya da priz kararmışsa bu normal değildir.',
          'Tekrarlayan kıvılcımın sebebi neredeyse her zaman gevşek temastır: ya prizin yayları açılmış, fişi sıkı tutmuyor ya da prizin arkasındaki vida gevşemiş. Temas zayıflayınca akım küçük bir yüzeyden geçer, orası ısınır ve her takışta kıvılcım çakar.',
        ],
      },
      {
        h: 'Yanık kokusu nereden geliyor, nasıl bulunur?',
        p: [
          'Kısa cevap: kokuyu bulmak için prizlerin, anahtarların ve sigorta kutusunun kapağına elinizin tersiyle yaklaşın. Normalden sıcak olan nokta çoğu zaman kaynağın kendisidir. Kapakları açmayın, sadece sıcaklığa bakın.',
          'Elektrikten gelen koku tipik olarak keskin, balık ya da yanık plastik kokusudur. Fatih’teki eski bloklarda bu kokunun en sık çıktığı yerler mutfak prizi, banyo aspiratörünün anahtarı ve çamaşır makinesinin takılı olduğu prizdir. Kaynağı bulamıyorsanız kokunun en yoğun olduğu odanın sigortasını indirin.',
        ],
      },
      {
        h: 'İlk beş dakikada yapılacaklar',
        p: [
          'Kısa cevap: o prize takılı cihazın fişini, prize dokunmadan, kablosundan değil fişin gövdesinden tutarak çekin. Ardından panodan o hattın sigortasını indirin. Koku sürüyorsa ana şalteri de indirip beni arayın.',
          'Yapılmayacaklar da önemli: prizin kapağını sökmeyin, kararmış prize su ya da ıslak bez değdirmeyin, “bir şey olmaz” diye aynı prize başka bir cihaz takmayın. Duman görüyorsanız önce ana şalteri indirin ve 112’yi arayın.',
        ],
      },
      {
        h: 'Gelince ne yapıyorum?',
        p: [
          'Kısa cevap: önce sorunlu noktayı açar, kablonun ne kadar etkilendiğine bakarım. Sadece priz bağlantısı yanmışsa kablo ucunu temiz bakıra kadar keser, prizi yenilerim. Isı kabloya yayıldıysa o bölümü değiştiririm.',
          'Aynı hattaki diğer prizleri ve buatı da kontrol ederim; bir noktada gevşeyen bağlantı çoğu zaman yanındakilerde de başlamıştır. İş bitince sigortayı kaldırır, ölçüm yapar, kokunun gittiğinden emin olurum. Fiyatı açmadan önce söylerim.',
        ],
      },
      {
        h: 'Fatih’e ne kadar sürede geliyoruz?',
        p: [
          'Demir Elektrik acil servis olarak Sincan merkezli çalışıyoruz; Fatih, Mareşal Çakmak ve Pınarbaşı tarafına çoğu zaman yarım saat içinde varıyoruz. Haftanın her günü 08:00–23:00 arası 0506 092 58 16’dan ulaşabilirsiniz.',
          'Acil arızanın dışında ev ve işyeri elektrik tesisatı hizmeti de veriyoruz. Fatih’te eskiyen bir dairenin hatlarını yenilemek ya da yeni açılan bir dükkâna priz, aydınlatma ve pano kurmak için keşfe geliyor, fiyatı işe başlamadan söylüyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Prizden yanık kokusu geliyor ama cihaz çalışıyor, bekleyebilir miyim?',
        a: 'Beklemeyin. Cihazın çalışıyor olması bağlantının sağlam olduğunu göstermez. O prizin sigortasını indirin ve kontrol ettirin.',
      },
      {
        q: 'Fiş prize gevşek oturuyor, sorun olur mu?',
        a: 'Olur. Gevşek fiş az temas demektir; az temas ısınma ve kıvılcım yapar. Prizin yayları açılmışsa priz yenilenmelidir.',
      },
      {
        q: 'Elektrik kokusu nasıl bir kokudur?',
        a: 'Genelde keskin, yanık plastik ya da balığa benzeyen bir kokudur. Kaynağı çoğu zaman ısınan bir priz, anahtar ya da sigorta bağlantısıdır.',
      },
      {
        q: 'Sincan Fatih’te akşam acil elektrikçi bulunur mu?',
        a: 'Evet. Her gün 23:00’e kadar çağrı alıyoruz. Koku, kıvılcım ya da duman gibi belirtilerde sırayı öne alıyoruz.',
      },
    ],
    related: [
      { label: 'Sincan Fatih Elektrikçi', href: '/hizmet-bolgeleri/sincan-elektrikci/fatih-elektrikci' },
      { label: 'Priz ve Anahtar Tamiri', href: '/hizmetler/priz-anahtar-tamiri' },
      { label: 'Acil Elektrikçi', href: '/hizmetler/acil-elektrikci' },
      { label: 'Fatih’te Elektrik Yarım Geldi', href: '/rehber/fatih-elektrik-yarim-geldi-faz-notr' },
      { label: 'Ev Elektrik Tesisatı', href: '/hizmetler/ev-elektrik-tesisati' },
    ],
  },
  {
    slug: 'sincan-yenikent-elektrikci-camasir-makinesi-elektrik-atiyor',
    title: 'Sincan Yenikent Elektrikçi 0506 092 58 16 | Çamaşır Makinesi Çalışınca Elektrik Atıyorsa',
    description:
      'Sincan Yenikent’te çamaşır ya da bulaşık makinesi ısıtmaya geçince kaçak akım rölesi mi atıyor? Sorun makinede mi, prizde mi, tesisatta mı? Nasıl ayırt edileceğini usta anlatıyor. Yenikent elektrikçi: 0506 092 58 16.',
    keyword: 'Sincan Yenikent elektrikçi',
    date: '2026-11-19',
    readingMin: 6,
    image: '/images/rehber/sincan-yenikent-elektrikci-camasir-makinesi-elektrik-atiyor.webp',
    imageAlt: 'Sincan Yenikent elektrikçi: mutfakta tezgah ve dolap LED aydınlatması',
    excerpt:
      'Makine yıkamaya başlıyor, on dakika sonra ev karanlık. Yenikent’te bu çağrı haftada birkaç kez geliyor. Suçlu bazen makine, bazen arkasındaki priz. Hangisi olduğunu evde nasıl anlayacağınızı anlattım.',
    intro:
      'Yenikent’te Ahi Evran tarafında bir aile aradı: “Çamaşır makinesi suyu ısıtmaya başlayınca bütün evin elektriği gidiyor, sonra kaldırıyoruz, durulamada bir daha gidiyor.” Telefonda birkaç soru sordum; makineyi başka bir odadaki prize uzatma kablosu olmadan takıp denemelerini istedim. Yine attı. Sorun prizde değil makinedeydi: ısıtıcı rezistansın gövdesine kaçak yapıyordu. Bu ayrımı yapmak, hem doğru kişiyi çağırmanızı hem de gereksiz masraftan kaçınmanızı sağlar.',
    sections: [
      {
        h: 'Atan şey sigorta mı, kaçak akım rölesi mi?',
        p: [
          'Kısa cevap: panoya bakın. Test düğmesi olan, diğerlerinden geniş eleman kaçak akım rölesidir. Makine çalışırken düşen buysa bir yerde akım toprağa kaçıyor demektir. Düşen yalnızca makinenin hattındaki sigortaysa sorun aşırı yük ya da kısa devredir.',
          'Bu fark önemli: kaçak akımda makinenin rezistansı, motoru ya da prizdeki nem şüphelidir. Sigorta atıyorsa aynı hatta çalışan başka bir büyük cihaz, örneğin fırın veya kurutma makinesi, yükü aşıyor olabilir.',
        ],
      },
      {
        h: 'Evde yapabileceğiniz basit deneme',
        p: [
          'Kısa cevap: makineyi başka bir odadaki duvar prizine, uzatma kablosu kullanmadan takın ve aynı programı çalıştırın. Yine atıyorsa sorun büyük ihtimalle makinededir. Atmıyorsa sorun eski prizde ya da o hatta.',
          'Bu denemeyi yalnızca zemin kuruysa ve makinenin altında su yoksa yapın. Makinenin altından su sızıyorsa ya da gövdesine dokunduğunuzda karıncalanma hissediyorsanız denemeyin; fişini çekip bizi arayın.',
        ],
      },
      {
        h: 'Sorun prizdeyse: banyo ve mutfakta nem',
        p: [
          'Kısa cevap: banyodaki ya da mutfak tezgahının altındaki prizler nem alır. İçine su buharı ya da sızıntı girmiş bir priz, makine güç çektiğinde kaçak yapar.',
          'Yenikent’teki eski dairelerde çamaşır makinesi çoğu zaman banyoda, lavabonun hemen yanında duruyor. Bu tür yerlerde kapaklı, neme dayanıklı ve topraklı priz kullanırım; prizi mümkünse su kaynağından uzağa, biraz daha yükseğe taşırım. Toprak hattının gerçekten bağlı olup olmadığını da ölçerim.',
        ],
      },
      {
        h: 'Sorun makinedeyse ne olacak?',
        p: [
          'Kısa cevap: makinenin içindeki arızayı beyaz eşya servisi giderir; biz makinenin iç parçalarını değiştirmiyoruz. Ama hattın, prizin ve rölenin sağlam olduğunu ölçüp size yazılı olarak söyleyebiliriz.',
          'Bu da işe yarar: servis geldiğinde “tesisatınızda sorun var” derse elinizde ölçüm sonucu olur. Arıza makinedeyse bunu açıkça söyler, gereksiz işçilik çıkarmayız.',
        ],
      },
      {
        h: 'Yenikent’e ne kadar sürede geliyoruz?',
        p: [
          'Demir Elektrik acil servis olarak Yenikent’in tüm mahallelerine, Menderes, 29 Ekim, Fevzi Çakmak, Ahi Evran ve Malazgirt’e çoğu zaman yarım saat içinde varıyoruz. Haftanın her günü 08:00–23:00 arası 0506 092 58 16.',
          'Yenikent’te ev ve işyeri elektrik tesisatı işlerini de üstleniyoruz: banyo ve mutfakta topraklı yeni hat, çamaşır makinesi için ayrı sigorta, dükkân ve ofislerde baştan tesisat. Tadilat yapacaksanız sıva öncesinde haber vermeniz yeterli.',
        ],
      },
    ],
    faq: [
      {
        q: 'Çamaşır makinesi çalışınca neden kaçak akım rölesi atar?',
        a: 'En sık sebepler makinenin ısıtıcı rezistansındaki kaçak, motorda nem ve prizin içine giren sudur. Röle bu kaçağı algılayıp sizi korumak için atar.',
      },
      {
        q: 'Röle atmasın diye makineyi başka hatta bağlatabilir miyim?',
        a: 'Kaçak makinedeyse hattı değiştirmek sorunu çözmez, sadece başka bir röleyi attırır. Röleyi devre dışı bırakmak ise kesinlikle yapılmamalıdır.',
      },
      {
        q: 'Makinenin gövdesine dokununca karıncalanma oluyor, ne yapmalıyım?',
        a: 'Makineye dokunmayın, fişini çekin ve kullanmayın. Bu, gövdeye kaçak olduğunu ve topraklamanın çalışmadığını gösterebilir. Hemen kontrol ettirin.',
      },
      {
        q: 'Yenikent’te bugün gelebilir misiniz?',
        a: 'Evet, Yenikent’e her gün çıkıyoruz. Evde elektrik tamamen gittiyse ya da karıncalanma varsa sırayı öne alıyoruz.',
      },
    ],
    related: [
      { label: 'Yenikent Elektrikçi', href: '/hizmet-bolgeleri/yenikent-elektrikci' },
      { label: 'Kaçak Akım Rölesi Atıyor', href: '/hizmetler/kacak-akim-rolesi-atiyor' },
      { label: 'Kaçak Akım Tespiti', href: '/hizmetler/kacak-akim-tespiti' },
      { label: 'Yenikent’te Avize Montajı', href: '/rehber/yenikent-avize-montaji-asma-tavan-cift-anahtar' },
      { label: 'İşyeri Elektrik Servisi', href: '/hizmetler/isyeri-elektrik-servisi' },
    ],
  },
  {
    slug: 'eryaman-elektrikci-kombi-klima-prizi-isiniyor',
    title: 'Etimesgut Eryaman Elektrikçi 0506 092 58 16 | Kombi ve Klima Prizi Isınıyor, Fiş Eriyorsa',
    description:
      'Etimesgut Eryaman’da kombi ya da klima prizi ısınıyor, fişin kenarı erimiş mi? Neden olur, cihaz mı bozuk, priz mi? Kışın en sık gelen arızayı acil servis ustası anlatıyor. Eryaman elektrikçi: 0506 092 58 16.',
    keyword: 'Etimesgut Eryaman elektrikçi',
    date: '2026-11-19',
    readingMin: 5,
    image: '/images/rehber/eryaman-elektrikci-kombi-klima-prizi-isiniyor.webp',
    imageAlt: 'Etimesgut Eryaman elektrikçi: klima ve avize hattı çekilmiş, LED aydınlatmalı tavan',
    excerpt:
      'Kombi gece yarısı arıza verdi, fişi çekince kenarının eridiğini gördünüz. Eryaman’da kışın en çok gittiğimiz arızalardan biri bu. Sebebini ve kalıcı çözümü anlattım.',
    intro:
      'Eryaman’da 3. Etap’taki bir daireden sabaha karşı değil, neyse ki akşam dokuz gibi aradılar: “Kombi kapandı, fişini çektim, fişin bir ucu erimiş, priz de kararmış.” Kombinin kendisi çok fazla akım çekmez; ama günün yirmi dört saati, aylarca prizde takılı kalır. Gevşek bir temas yavaş yavaş ısınır ve bir gün fişi eritir. Klimada da aynı şey olur, üstelik klima çok daha fazla güç çeker. Bu yazıda neden olduğunu ve ne yapılması gerektiğini anlatıyorum.',
    sections: [
      {
        h: 'Kombi az çekiyor, priz neden ısınıyor?',
        p: [
          'Kısa cevap: ısınmanın sebebi cihazın çektiği güç değil, temasın kalitesidir. Kombi prizi yıllarca hiç çıkarılmaz; bu sürede priz yayları gevşer, vida gevşer, temas yüzeyi oksitlenir. Az akım bile kötü temasta ısı üretir.',
          'Eryaman’daki sitelerde kombi genelde mutfak balkonunda ya da dolap içinde, nemli bir yerde durur. Nem oksitlenmeyi hızlandırır. Çoğu zaman fişi çektiğinizde metal uçlarda kararma ya da yeşilimsi bir tabaka görürsünüz.',
        ],
      },
      {
        h: 'Klimada durum daha ciddi',
        p: [
          'Kısa cevap: klima, özellikle ısıtma modunda, yüksek akım çeker. Ortak bir priz hattına, çoklu prize ya da uzatma kablosuna takılı klima prizi kısa sürede ısınır.',
          'Klimayı ayrı sigortalı, uygun kesitte kabloyla çekilmiş bir hatta bağlamak gerekir. Eryaman’da klimayı sonradan taktıran pek çok evde klimanın salon priz hattına eklendiğini görüyoruz. Bu durumda sadece prizi değiştirmek yetmez; hattın kendisi de yük altındadır.',
        ],
      },
      {
        h: 'Erimiş fişi görünce ne yapmalı?',
        p: [
          'Kısa cevap: o prizin sigortasını indirin ve cihazı başka bir prize takmayın. Erimiş fişi prize geri takmak, yeni prizi de bozar. Kombi için bu kış gecesi demek; o yüzden bekletmeden arayın.',
          'Geldiğimizde prizi ve kablo ucunu yeniliyoruz, ısı kabloya yayıldıysa o kısmı değiştiriyoruz. Kombi ya da klimanın fişi de erimişse fişi yeniliyoruz; cihazın içine müdahale etmiyoruz, o iş cihazın servisinin.',
        ],
      },
      {
        h: 'Kalıcı çözüm: doğru priz, gerekirse ayrı hat',
        p: [
          'Kısa cevap: kombi için kaliteli, topraklı ve nemli yerdeyse kapaklı bir priz yeterlidir. Klima için ayrı sigortalı bir hat en doğrusudur. Mümkünse cihazı fişle değil sabit bağlantıyla, bir şalterli buat üzerinden beslemek de iyi bir seçenektir.',
          'Kış başında kombi ve klima prizini bir kez kontrol ettirmek, gece yarısı ısınmadan kalmaktan çok daha ucuzdur. Gelip baktığımızda hattın yeterli olup olmadığını ölçüp söylüyoruz.',
        ],
      },
      {
        h: 'Eryaman’a ne kadar sürede geliyoruz?',
        p: [
          'Demir Elektrik acil servis olarak Eryaman’ın bütün etaplarına, Güzelkent, Tunahan ve Göksu’ya her gün çıkıyoruz. Haftanın her günü 08:00–23:00 arası 0506 092 58 16’dan ulaşabilirsiniz. Fiyat işe başlamadan söylenir.',
          'Klima için ayrı hat çekmek gibi işler, verdiğimiz elektrik tesisatı hizmetinin bir parçası. Eryaman’da evlerin yanında ofis, kafe ve mağaza gibi işyerlerinde de yeni hat, pano ve priz tesisatı yapıyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kombi prizi ılık oluyor, normal mi?',
        a: 'Hafif ılıklık bazen olabilir; ama elinizi rahatsız edecek kadar sıcaksa, kararma ya da koku varsa normal değildir. Prizi kontrol ettirin.',
      },
      {
        q: 'Klimayı çoklu prize takabilir miyim?',
        a: 'Takmayın. Klima yüksek akım çeker; çoklu priz ve uzatma kabloları bu yükte ısınır. Klima doğrudan duvar prizine, tercihen ayrı bir hatta bağlanmalıdır.',
      },
      {
        q: 'Fiş erimiş, kombi tamir edilmeli mi?',
        a: 'Çoğu zaman sorun prizdedir, kombide değil. Prizi ve fişi yenilemek yeterli olur. Kombi yine arıza veriyorsa kombi servisine haber vermek gerekir.',
      },
      {
        q: 'Eryaman’da gece kombi arızasında gelir misiniz?',
        a: '23:00’e kadar çağrı alıyoruz. Elektrik kaynaklı kombi arızasında, örneğin eriyen priz ya da atan sigortada, aynı akşam geliyoruz.',
      },
    ],
    related: [
      { label: 'Eryaman Elektrikçi', href: '/hizmet-bolgeleri/eryaman-elektrikci' },
      { label: 'Priz ve Anahtar Tamiri', href: '/hizmetler/priz-anahtar-tamiri' },
      { label: 'Sigorta Atması', href: '/hizmetler/sigorta-atmasi' },
      { label: 'Eryaman’da Yeni Dairede Elektrik Kontrolü', href: '/rehber/eryaman-yeni-tasinilan-dairede-elektrik-kontrolu' },
      { label: 'İşyeri Elektrik Servisi', href: '/hizmetler/isyeri-elektrik-servisi' },
    ],
  },
  {
    slug: 'eryaman-elektrik-ustasi-ariza-tespiti-adim-adim',
    title: 'Etimesgut Eryaman Elektrik Ustası 0506 092 58 16 | Arıza Tespiti Adım Adım Nasıl Yapılır?',
    description:
      'Etimesgut Eryaman’da elektrik ustası evinize gelince arızayı nasıl bulur? Pano, ölçüm, hat ayırma ve tamir adımlarını acil servis ustası sırasıyla anlatıyor. Eryaman elektrik ustası: 0506 092 58 16.',
    keyword: 'Etimesgut Eryaman elektrik ustası',
    date: '2026-11-19',
    readingMin: 6,
    image: '/images/rehber/eryaman-elektrik-ustasi-ariza-tespiti-adim-adim.webp',
    imageAlt: 'Etimesgut Eryaman elektrik ustası: sigorta panosunda kontrol kalemiyle arıza tespiti',
    excerpt:
      'Usta gelir, panoya bakar, bir şeyler ölçer ve bir saat sonra arıza bulunur. Arada ne olduğunu çoğu kişi bilmez. Eryaman’da bir arıza tespitini baştan sona, adım adım anlattım.',
    intro:
      'Eryaman’da Şehit Osman Avcı tarafında bir daireye çağrıldık. Şikâyet belirsizdi: “Bazen mutfağın ışıkları gidiyor, bazen gelmiyor, bazen de kaçak akım atıyor.” Bu tür aralıklı arızalar en zor olanlardır, çünkü usta geldiğinde her şey çalışıyor olabilir. O gün arızayı kırk dakikada bulduk: tezgah üstündeki prizin arkasındaki buatta nem almış bir ek. Elektrik ustasının bir arızayı nasıl bulduğunu bilirseniz hem ne için para ödediğinizi anlarsınız hem de doğru bilgiyi vererek işi kısaltırsınız.',
    sections: [
      {
        h: '1. adım: dinlemek ve not almak',
        p: [
          'Kısa cevap: arıza ne zaman başladı, hangi saatte, hangi cihaz çalışırken oluyor, yağmurla ilgisi var mı? Bu soruların cevabı, ölçü aletinden önce gelen ilk ipucudur.',
          'Aralıklı arızalarda en değerli bilgi tekrar eden durumdur. “Bulaşık makinesi çalışınca” ya da “sabah duş alınca” gibi bir bağlantı varsa arıza o hatta aranır. Aradığınızda bu bilgileri söylemeniz işi çoğu zaman yarı yarıya kısaltır.',
        ],
      },
      {
        h: '2. adım: panoyu okumak',
        p: [
          'Kısa cevap: panoda hangi sigortanın hangi hattı beslediğini, bağlantılarda ısınma izi olup olmadığını ve kaçak akım rölesinin test düğmesiyle çalışıp çalışmadığını kontrol ederiz.',
          'Eryaman’daki sitelerde panolar genelde düzenlidir ama etiketsizdir. Hatları tek tek indirip kaldırarak hangisinin neyi beslediğini buluruz. Arıza belirli bir odadaysa bu adımda hangi hatta olduğu belli olur.',
        ],
      },
      {
        h: '3. adım: ölçmek',
        p: [
          'Kısa cevap: gerilim, süreklilik ve yalıtım ölçümü yaparız. Yalıtım ölçümü, kablonun bir yerinde akımın toprağa kaçıp kaçmadığını gösterir. Kaçak akım arızalarında en çok bu ölçüm işe yarar.',
          'Bu ölçümleri hattaki bütün cihazların fişi çekilmiş halde yaparız. Hat temiz çıkarsa arıza bir cihazdadır; cihazları tek tek takarak hangisinin kaçak yaptığını buluruz. Hat kaçak gösteriyorsa sorun tesisattadır ve bir sonraki adıma geçeriz.',
        ],
      },
      {
        h: '4. adım: hattı bölüp arızayı daraltmak',
        p: [
          'Kısa cevap: arızalı hattaki buat ve prizleri sırayla açıp hattı parçalara ayırırız. Her parçayı ayrı ölçeriz; arıza hangi parçada kalırsa oraya odaklanırız.',
          'Bu yöntemle duvar kırmadan, çoğu zaman bir iki kapak açarak arızanın yerini buluruz. Mutfakta ve banyoda arıza genelde nem almış bir ek, ezilmiş bir kablo ya da içi su toplamış bir buattır. Tamirden sonra aynı ölçümü tekrar yapar, değerin düzeldiğini size gösteririz.',
        ],
      },
      {
        h: '5. adım: söylemek, onaylatmak, tamir etmek',
        p: [
          'Kısa cevap: arızanın ne olduğunu, ne yapılacağını ve ücreti işe başlamadan söyleriz. Onaylarsanız tamir eder, sonra son ölçümü yaparız. Demir Elektrik acil servis olarak Eryaman’a her gün 08:00–23:00 arası çıkıyoruz: 0506 092 58 16.',
          'Ölçüm sonunda hattın artık tamir edilmeye değmeyecek kadar yıprandığı çıkarsa bunu da söylüyoruz. Ev ve işyeri için elektrik tesisatı yenilemeyi Eryaman’da aynı ekip, aynı düzenle yapıyor; hangi hattın kalıp hangisinin değişeceğini ölçüme göre belirliyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Eryaman’da arıza tespiti ne kadar sürer?',
        a: 'Basit arızalar çoğu zaman yarım saatte bulunur. Aralıklı ya da birden fazla hatta yayılmış arızalar bir iki saat sürebilir.',
      },
      {
        q: 'Usta geldiğinde arıza yoksa ne olur?',
        a: 'Aralıklı arızalarda bu olabilir. Yalıtım ölçümü, arıza o anda kendini göstermese bile hattaki zayıf noktayı çoğu zaman ortaya çıkarır.',
      },
      {
        q: 'Arıza tespiti için duvar kırılır mı?',
        a: 'Çoğu zaman hayır. Hattı buat ve prizlerden bölerek ölçeriz. Duvar açmak gerekirse önceden söyler, onayınızı alırız.',
      },
      {
        q: 'Arıza cihazdaysa siz mi tamir edersiniz?',
        a: 'Cihazın iç tamirini yapmıyoruz; o işi cihazın servisi yapar. Hangi cihazın kaçak yaptığını bulup söylüyoruz, tesisatın sağlam olduğunu ölçümle gösteriyoruz.',
      },
    ],
    related: [
      { label: 'Eryaman Elektrikçi', href: '/hizmet-bolgeleri/eryaman-elektrikci' },
      { label: 'Kaçak Akım Tespiti', href: '/hizmetler/kacak-akim-tespiti' },
      { label: 'Acil Elektrikçi', href: '/hizmetler/acil-elektrikci' },
      { label: 'Elektrik Kesintisi ve Arıza Tespiti', href: '/hizmetler/elektrik-kesintisi' },
      { label: 'Ev Elektrik Tesisatı', href: '/hizmetler/ev-elektrik-tesisati' },
    ],
  },
  {
    slug: 'umitkoy-elektrikci-panodan-vizilti-citirti-sesi',
    title: 'Çankaya Ümitköy Elektrikçi 0506 092 58 16 | Panodan Vızıltı ya da Çıtırtı Sesi Geliyorsa',
    description:
      'Çankaya Ümitköy’de sigorta panosundan vızıltı, cızırtı ya da çıtırtı sesi mi geliyor? Hangi ses normal, hangisi tehlikeli? Ses geldiğinde ne yapmalı, acil servis ustası anlatıyor. Ümitköy elektrikçi: 0506 092 58 16.',
    keyword: 'Çankaya Ümitköy elektrikçi',
    date: '2026-11-19',
    readingMin: 5,
    image: '/images/rehber/umitkoy-elektrikci-panodan-vizilti-citirti-sesi.webp',
    imageAlt: 'Çankaya Ümitköy elektrikçi: kablolaması düzenlenmiş sigorta panosu',
    excerpt:
      'Gece ev sessizken sigorta kutusundan gelen ince bir vızıltı ya da ara ara bir çıtırtı… Ümitköy’de bu sesle aranan çağrıların bir kısmı zararsız çıkıyor, bir kısmı yangının bir adım öncesi. Farkını anlattım.',
    intro:
      'Ümitköy’de bir sitede gece on bire doğru bir bey aradı: “Koridordaki sigorta kutusundan çıtır çıtır bir ses geliyor, arada bir de ışıklar göz kırpıyor.” Ana şalteri indirmesini söyledik ve yola çıktık. Panoyu açtığımızda aydınlatma sigortasının klemensi gevşemiş, kablo ucuyla arasında küçük ark yapıyordu; sesin kaynağı buydu. Panodan gelen her ses tehlikeli değildir ama bazıları kesinlikle beklemeye gelmez. Bu yazıda sesleri ayırt etmeyi anlatıyoruz.',
    sections: [
      {
        h: 'Sabit, hafif bir uğultu: çoğu zaman zararsız',
        p: [
          'Kısa cevap: bazı panolarda zil trafosu, kontaktör ya da zaman rölesi gibi elemanlar sürekli, düşük ve sabit bir uğultu çıkarabilir. Ses değişmiyorsa, koku ve ısınma yoksa genelde tehlikeli değildir.',
          'Ümitköy’deki eski sitelerde kapı zili trafosu hâlâ panonun içinde olan evler var; bu trafo yıllarca vızıldar. Yine de sesin yeni başladığını fark ettiyseniz bir kez baktırmakta fayda var.',
        ],
      },
      {
        h: 'Çıtırtı, cızırtı ya da patlama sesi: hemen ana şalter',
        p: [
          'Kısa cevap: düzensiz, çıtırtılı, cızırtılı bir ses ark demektir: akım gevşek bir bağlantının üzerinden atlıyordur. Ark yüksek ısı üretir ve plastiği, kablo kılıfını eritebilir. Ana şalteri indirin ve bekletmeden arayın.',
          'Işıkların göz kırpması, panonun kapağının ılık olması ya da yanık kokusu bu sese eşlik ediyorsa durum daha da acildir. Panonun kapağını açıp içine bakmayın; ışık tutmak için bile elinizi yaklaştırmayın.',
        ],
      },
      {
        h: 'Sigortadan gelen ses ne anlatır?',
        p: [
          'Kısa cevap: tek bir sigortadan geliyorsa o sigortanın bağlantısı gevşemiş ya da sigortanın kendisi yorulmuştur. Ses yük arttıkça, örneğin fırın ya da klima çalışınca artıyorsa bağlantı ısınıyordur.',
          'Ümitköy’de panolar çoğu zaman ilk yapıldığı günden beri hiç bakım görmemiş oluyor. Yıllar içinde ısınıp soğuyan vidalar gevşer. Geldiğimizde sesin geldiği bağlantıyı açar, kararmış kablo ucunu temizler, gerekirse sigortayı yeniler ve bütün panodaki vidaları kontrol ederiz.',
        ],
      },
      {
        h: 'Pano tamamen yenilenmeli mi?',
        p: [
          'Kısa cevap: tek bir gevşek bağlantı varsa hayır; onu tamir etmek yeterli. Ama bara yanmışsa, sigortalar eskiyse, kaçak akım rölesi yoksa ya da birden fazla noktada ısınma izi varsa yenilemek daha doğrudur.',
          'Karar vermeden önce panonun içini size gösterir, neyin tamir edilebilir neyin değişmesi gerektiğini anlatırız. Fiyat işe başlamadan söylenir.',
        ],
      },
      {
        h: 'Ümitköy’e ne kadar sürede geliyoruz?',
        p: [
          'Demir Elektrik acil servis olarak Ümitköy, Çayyolu, Yaşamkent ve Konutkent’e her gün çıkıyoruz. Haftanın her günü 08:00–23:00 arası 0506 092 58 16’dan ulaşabilirsiniz.',
          'Pano tamirinin yanında ev ve işyeri elektrik tesisatı da yapıyoruz. Ümitköy’de eski bir sitede tesisatı yenilemek ya da bir ofisin, dükkânın hatlarını baştan kurmak gerekiyorsa keşifle başlıyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Sigorta kutusundan vızıltı gelmesi normal mi?',
        a: 'Sabit ve hafif bir uğultu, panodaki trafo ya da kontaktörden geliyorsa genelde normaldir. Çıtırtı, cızırtı ya da düzensiz ses ise normal değildir.',
      },
      {
        q: 'Panodan çıtırtı geliyor, ne yapmalıyım?',
        a: 'Ana şalteri indirin, panonun kapağını açmayın ve hemen bir elektrikçi çağırın. Çıtırtı gevşek bağlantıda ark oluştuğunu gösterir.',
      },
      {
        q: 'Ses sadece fırın açıkken geliyor, neden?',
        a: 'Yük artınca gevşek bağlantı daha çok ısınır ve ark yapar. O hattın bağlantısının ve sigortasının kontrol edilmesi gerekir.',
      },
      {
        q: 'Ümitköy’de akşam acil elektrikçi gelir mi?',
        a: 'Evet, 23:00’e kadar çağrı alıyoruz. Panodan ses, koku ya da ışık titremesi gibi durumlarda aynı akşam geliyoruz.',
      },
    ],
    related: [
      { label: 'Ümitköy Elektrikçi', href: '/hizmet-bolgeleri/cankaya-elektrikci/umitkoy-elektrikci' },
      { label: 'Elektrik Panosu Yenileme', href: '/hizmetler/elektrik-panosu-yenileme' },
      { label: 'Sigorta Atması', href: '/hizmetler/sigorta-atmasi' },
      { label: 'Acil Elektrikçi', href: '/hizmetler/acil-elektrikci' },
      { label: 'İşyeri Elektrik Servisi', href: '/hizmetler/isyeri-elektrik-servisi' },
    ],
    hideBase: true,
  },
  {
    slug: 'yasamkent-elektrikci-teras-bahce-prizi-yagmurda-attiriyor',
    title: 'Çankaya Yaşamkent Elektrikçi 0506 092 58 16 | Teras ve Bahçe Prizi Yağmurda Attırıyorsa',
    description:
      'Çankaya Yaşamkent’te yağmur yağınca kaçak akım rölesi mi atıyor? Teras prizi, bahçe aydınlatması ve dış armatürlerde nem sorunu ve kalıcı çözüm. Acil servis ustası anlatıyor. Yaşamkent elektrikçi: 0506 092 58 16.',
    keyword: 'Çankaya Yaşamkent elektrikçi',
    date: '2026-11-19',
    readingMin: 5,
    image: '/images/rehber/yasamkent-elektrikci-teras-bahce-prizi-yagmurda-attiriyor.webp',
    imageAlt: 'Çankaya Yaşamkent elektrikçi: merdiven basamaklarına döşenmiş LED aydınlatma',
    excerpt:
      'Yaşamkent’in bahçeli ve teraslı evlerinde yağmurun ilk gecesi telefonlarımız susmuyor. Sebep çoğu zaman aynı: içine su giren bir dış priz ya da armatür. Nasıl bulunur, nasıl kalıcı çözülür anlattım.',
    intro:
      'Yaşamkent’te teraslı bir dairenin sahibi, sonbaharın ilk sağanağında aradı: “Yağmur başladı, beş dakika sonra evin elektriği gitti. Kaldırıyorum, hemen atıyor.” Ona önce bütün sigortaları indirip kaçak akım rölesini kaldırmasını, sonra sigortaları tek tek açmasını söyledik. Teras hattının sigortasını kaldırınca röle düştü. Gittiğimizde terastaki prizin kapağı kırık, içi su doluydu. Yaşamkent’teki dış mekân elektriğinde en sık gördüğümüz sorunları anlatıyoruz.',
    sections: [
      {
        h: 'Yağmurda neden röle atar?',
        p: [
          'Kısa cevap: su elektriği iletir. Dış prize, bahçe armatürüne ya da toprağa gömülü bir buata su girerse akımın bir kısmı toprağa kaçar. Kaçak akım rölesi bu kaçağı algılar ve sizi korumak için elektriği keser.',
          'Yani röle bozuk değildir, görevini yapıyordur. Rölenin attığı her yağmurlu gece aslında dışarıda birinin çarpılmasının önlendiği gecedir. Çözüm röleyi değil, suyu giren noktayı düzeltmektir.',
        ],
      },
      {
        h: 'Arızalı hattı evde nasıl bulursunuz?',
        p: [
          'Kısa cevap: tüm sigortaları indirin, kaçak akım rölesini kaldırın, sonra sigortaları birer birer kaldırın. Röleyi hangi sigorta düşürüyorsa arıza o hattadır. O sigortayı indirili bırakıp evin geri kalanını kullanabilirsiniz.',
          'Bunu yalnızca kuru elle, kuru zeminde yapın. Panonuz terasta ya da dışarıdaysa, yağmur yağarken denemeyin; bizi arayın.',
        ],
      },
      {
        h: 'En sık suçlular',
        p: [
          'Kısa cevap: kapağı kırık ya da kapaksız teras prizi, bahçede yerden yükselen kazık armatürler, duvar aplikleri ve toprağın içine sarılıp bırakılmış ek yerleri.',
          'Yaşamkent’te sonradan yapılan bahçe aydınlatmalarında kablonun boru içine alınmadan toprağa gömüldüğünü, eklerin bantla yapılıp toprağa bırakıldığını sık görüyoruz. Birkaç yıl idare eder, sonra her yağmurda röle atmaya başlar.',
        ],
      },
      {
        h: 'Kalıcı çözüm nasıl yapılır?',
        p: [
          'Kısa cevap: dış mekânda su geçirmez kapaklı priz, dış ortama uygun koruma sınıfında armatür, sızdırmaz buat ve toprak altında boru içinden geçen kablo. Dış hatlar için ayrı bir kaçak akım rölesi de evin içini korur.',
          'Ayrı röle sayesinde bahçede bir sorun olduğunda yalnızca bahçe hattı kapanır; salonunuz, buzdolabınız, kombiniz çalışmaya devam eder. Gelip baktığımızda hangi noktaların yenilenmesi gerektiğini ve fiyatı işe başlamadan söylüyoruz.',
        ],
      },
      {
        h: 'Yaşamkent’e ne kadar sürede geliyoruz?',
        p: [
          'Demir Elektrik acil servis olarak Yaşamkent, Çayyolu, Ümitköy ve Alacaatlı tarafına her gün çıkıyoruz. Haftanın her günü 08:00–23:00 arası 0506 092 58 16’dan ulaşabilirsiniz.',
          'Dış mekân hatlarının yanında ev ve işyeri elektrik tesisatı hizmeti de veriyoruz. Yaşamkent’te bahçe ve teras hattını yeniden döşerken iç tesisata, sitelerin altındaki dükkân ve ofislerde de baştan kuruluma geliyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Yağmurda kaçak akım rölesi atıyor, röle mi bozuk?',
        a: 'Genellikle hayır. Dışarıdaki bir priz, armatür ya da buata su girmiştir ve röle bu kaçağı algılayıp elektriği keser. Suyun girdiği noktanın tamir edilmesi gerekir.',
      },
      {
        q: 'Bahçe hattını iptal etsem olur mu?',
        a: 'Geçici olarak o hattın sigortasını indirili bırakabilirsiniz. Ama kalıcı çözüm, suyun girdiği noktayı tamir etmek ve dış hatları ayrı bir röleye almaktır.',
      },
      {
        q: 'Teras prizi nasıl olmalı?',
        a: 'Kapaklı, dış ortama uygun koruma sınıfında ve yağmurun doğrudan değmeyeceği bir yükseklikte olmalı. Kapağı kırık bir dış priz hemen değiştirilmelidir.',
      },
      {
        q: 'Yağmur yağarken gelir misiniz?',
        a: 'Evet. Gelince önce arızalı hattı ayırıp evin geri kalanını çalışır hale getiriyoruz; dış mekândaki tamiri güvenli olunca tamamlıyoruz.',
      },
    ],
    related: [
      { label: 'Çayyolu ve Yaşamkent Elektrikçi', href: '/hizmet-bolgeleri/cankaya-elektrikci/cayyolu-elektrikci' },
      { label: 'Kaçak Akım Rölesi Atıyor', href: '/hizmetler/kacak-akim-rolesi-atiyor' },
      { label: 'Kaçak Akım Tespiti', href: '/hizmetler/kacak-akim-tespiti' },
      { label: 'Villa Elektrik Servisi', href: '/hizmetler/villa-elektrik-servisi' },
      { label: 'Ev Elektrik Tesisatı', href: '/hizmetler/ev-elektrik-tesisati' },
    ],
    hideBase: true,
  },
  {
    slug: 'cayyolu-elektrikci-aksam-hafta-sonu-hangi-ariza-beklemez',
    title: 'Çankaya Çayyolu Elektrikçi 0506 092 58 16 | Akşam ve Hafta Sonu Hangi Arıza Beklemez?',
    description:
      'Çankaya Çayyolu’nda akşam ya da pazar günü elektrik arızası çıktı: sabahı beklemek mi, hemen elektrikçi çağırmak mı? Bekleyebilecek ve bekleyemeyecek arızaları acil servis ustası anlatıyor. Çayyolu elektrikçi: 0506 092 58 16.',
    keyword: 'Çankaya Çayyolu elektrikçi',
    date: '2026-11-19',
    readingMin: 5,
    image: '/images/rehber/cayyolu-elektrikci-aksam-hafta-sonu-hangi-ariza-beklemez.webp',
    imageAlt: 'Çankaya Çayyolu elektrikçi: tavanda lineer LED ve spot aydınlatma',
    excerpt:
      'Pazar akşamı bir odanın ışığı gitti. Hemen mi aramalı, pazartesiyi mi beklemeli? Çayyolu’nda gittiğimiz akşam çağrılarından yola çıkarak hangi arızanın beklemeye gelmediğini anlattık.',
    intro:
      'Çayyolu’nda bir pazar akşamı iki çağrı arka arkaya geldi. İlkinde yatak odasındaki tavan lambası yanmıyordu; telefonda birkaç soruyla ampulün ve duyun sorunlu olduğunu anladık, ertesi güne bıraktık. İkincisinde ise mutfakta bir prizin üstü kararmış, hafif koku geliyordu; yarım saat içinde oradaydık. İki arıza da “elektrik sorunu” ama biri beklemeye gelir, diğeri gelmez. Bu yazıda ayrımı nasıl yapacağınızı anlatıyoruz.',
    sections: [
      {
        h: 'Beklemeyin: koku, duman, kıvılcım, sıcaklık',
        p: [
          'Kısa cevap: yanık kokusu, duman, prizden ya da anahtardan kıvılcım, elinizi rahatsız eden sıcaklıkta bir priz, sigorta veya pano kapağı varsa saat kaç olursa olsun ana şalteri indirip arayın.',
          'Bunların hepsi bir bağlantının aşırı ısındığını gösterir. Isınan bağlantı kendiliğinden soğumaz, aksine her geçen saat kötüleşir. Bu tür arızalarda biz de sırayı öne alıyoruz.',
        ],
      },
      {
        h: 'Beklemeyin: çarpılma ve karıncalanma',
        p: [
          'Kısa cevap: bir cihaza, musluğa ya da metal bir yüzeye dokununca karıncalanma hissediyorsanız, ya da biri hafif de olsa çarpıldıysa, o hattı kapatın ve beklemeden haber verin.',
          'Bu, bir yerde akımın kaçtığını ve topraklamanın ya da kaçak akım rölesinin işini yapmadığını gösterebilir. Çocuklu evlerde özellikle bekletilmemesi gereken bir durumdur. Çarpılan kişide bir rahatsızlık varsa önce 112’yi arayın.',
        ],
      },
      {
        h: 'Beklemeyin: ışıkların kısılıp parlaması',
        p: [
          'Kısa cevap: evin ışıkları bir kısılıyor bir parlıyorsa, bazı cihazlar garip davranıyorsa nötr bağlantısında bir sorun olabilir. Bu durumda cihazlara gelen gerilim dengesizleşir; buzdolabı, kombi kartı ve televizyon zarar görebilir.',
          'Ana şalteri indirin ve hemen arayın. Çayyolu’ndaki villalarda ve büyük dairelerde bu tür bir arıza, birkaç saat içinde birden fazla cihazı bozabilir.',
        ],
      },
      {
        h: 'Bekleyebilir: tek lamba, tek priz, tek sigorta',
        p: [
          'Kısa cevap: tek bir lamba yanmıyorsa, bir priz çalışmıyorsa ama koku ve iz yoksa, ya da bir sigorta atmış ve bir kez kaldırınca tutuyorsa sabahı bekleyebilirsiniz.',
          'Bu durumda o hattı kullanmamanız, atan sigortayı tekrar tekrar zorlamamanız yeterli. Kararsız kaldığınızda arayın; telefonda durumu birlikte değerlendirir, gerçekten beklenebilecek bir şeyse bunu açıkça söyleriz. Gereksiz yere akşam ücreti ödemenizi istemeyiz.',
        ],
      },
      {
        h: 'Çayyolu’na akşam ve hafta sonu da geliyoruz',
        p: [
          'Demir Elektrik acil servis olarak Çayyolu, Ümitköy, Yaşamkent, Alacaatlı ve Angora Evleri tarafına hafta sonu dahil her gün 08:00–23:00 arası çıkıyoruz. Fiyat işe başlamadan söylenir: 0506 092 58 16.',
          'Acil çağrıların dışında, planlı işler için de buradayız: Çayyolu’nda ev, villa ve işyeri elektrik tesisatı, pano yenileme ve yeni hat çekimi. Bu tür işleri hafta içi uygun bir güne, keşiften sonra planlıyoruz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Çayyolu’nda pazar günü elektrikçi bulunur mu?',
        a: 'Evet, hafta sonu dahil her gün 08:00–23:00 arası çağrı alıyoruz. Acil arızalarda aynı gün geliyoruz.',
      },
      {
        q: 'Gece bir oda karanlık kaldı, sabahı bekleyebilir miyim?',
        a: 'Koku, kıvılcım, ısınma ya da çarpılma yoksa ve sigorta bir kez kaldırınca tutuyorsa bekleyebilirsiniz. Emin değilseniz arayın, telefonda birlikte değerlendirelim.',
      },
      {
        q: 'Işıklar kısılıp parlıyor, ne yapmalıyım?',
        a: 'Ana şalteri hemen indirin ve elektrikçi çağırın. Bu nötr bağlantısında bir sorun olabileceğini gösterir ve cihazlarınıza zarar verebilir.',
      },
      {
        q: 'Akşam gelen ustada fiyat ne zaman belli olur?',
        a: 'Arızayı gördükten sonra, işe başlamadan söylüyoruz. Onayınız olmadan işe başlamıyoruz.',
      },
    ],
    related: [
      { label: 'Çayyolu Elektrikçi', href: '/hizmet-bolgeleri/cankaya-elektrikci/cayyolu-elektrikci' },
      { label: 'Nöbetçi Elektrikçi', href: '/hizmetler/nobetci-elektrikci' },
      { label: 'Acil Elektrikçi', href: '/hizmetler/acil-elektrikci' },
      { label: 'Sigorta Atması', href: '/hizmetler/sigorta-atmasi' },
      { label: 'İşyeri Elektrik Servisi', href: '/hizmetler/isyeri-elektrik-servisi' },
    ],
    hideBase: true,
  },
  {
    slug: 'devlet-mahallesi-elektrik-faturasi-neden-yukseldi',
    title: 'Devlet Mahallesi’nde Elektrik Faturası Birden Yükseldi: Görünmeyen Kaçak Nasıl Bulunur?',
    description:
      'Devlet Mahallesi’nde kullanım alışkanlığı değişmediği halde fatura birden yükseliyorsa sebep genelde gözle görülmeyen bir kaçak akımdır. Nasıl bulunur, nasıl ölçülür? Demir Elektrik acil servis: 0506 092 58 16.',
    keyword: 'Devlet Mahallesi elektrikçi',
    date: '2026-11-20',
    readingMin: 6,
    excerpt:
      'Devlet Mahallesi’nden gelen çağrıların bir kısmı arıza değil, fatura şikâyeti. Kimse ışığı fazla yakmamış ama sayaç hep daha hızlı dönüyor; sebep çoğu zaman gözle görülmeyen bir kaçak.',
    intro:
      'Devlet Mahallesi’nden bu ay birkaç ev aradı, hepsi aynı cümleyle başladı: “Hiçbir şey değişmedi ama fatura iki katına çıktı.” İnsanlar önce dağıtım şirketini, sonra sayacı suçluyor; oysa sayaç nadiren yalan söyler, çoğu zaman evin bir yerinde fark edilmeyen bir akım sürekli akıyordur. Bu akımı bulmak tahminle değil, ölçümle olur.',
    sections: [
      {
        h: 'Fatura birden yükselirse ilk bakılması gereken ne?',
        p: [
          'Önce basit bir kontrolle başlıyoruz: evdeki tüm cihazları kapatıp sayacın diskini ya da dijital göstergeyi izliyoruz. Her şey kapalıyken sayaç hâlâ hareket ediyorsa, bu evde sürekli akan bir yük ya da bir kaçak olduğunun en net işaretidir.',
          'Devlet Mahallesi’ndeki bir apartman dairesinde geçen ay tam bu testi yaptık; mutfaktaki tüm prizler boştu ama sayaç yine de yavaşça dönüyordu. Panoya gidip hat hat kapatarak suçlu grubu bulduk, sorun eski bir su ısıtıcısının içten yapmaya başladığı kaçaktı.',
        ],
      },
      {
        h: 'Kaçak akım faturayı nasıl bu kadar etkiler?',
        p: [
          'Kaçak akım, normalde cihaza gidip işini yapıp geri dönmesi gereken elektriğin bir kısmının yoldan çıkıp topraklamaya ya da nemli bir yüzeye sızmasıdır. Bu sızıntı sayaç tarafından hâlâ "çekilen" enerji olarak sayılır, yani siz kullanmadığınız halde ödersiniz.',
          'Küçük bir kaçak bile gün boyunca, ay boyunca sürekli aktığı için toplamda hiç küçük kalmaz. Bir ampulün ya da küçük bir cihazın sürekli açık kalması gibi, fark etmeden aylık faturaya ciddi bir kalem eklenir.',
        ],
      },
      {
        h: 'Kaçağı hangi cihazlarda daha sık görüyoruz?',
        p: [
          'Su ile teması olan ve ısıtıcı direnci bulunan cihazlar listenin başında gelir: şofben, çamaşır makinesi, bulaşık makinesi, elektrikli süpürge şarj istasyonu. Direnç yıllar içinde nemlendiğinde ya da kabloda bir izolasyon zayıfladığında akımın bir kısmı gövdeye sızmaya başlar.',
          'Dış mekâna çıkan hatlar da sık suçludur; Devlet Mahallesi’nde bahçeli evlerde dış aydınlatma ya da sulama pompası hattının yağmur suyuyla temas ettiği noktalarda bu tür kaçaklara sık rastlıyoruz.',
        ],
      },
      {
        h: 'Kaçak akım rölesi varsa fatura kaçağını yakalar mı?',
        p: [
          'Kısmen. Röle büyük ve ani kaçakları yakalayıp hattı keser ama çok küçük, yavaş sızan bir kaçak röleyi tetiklemeden de sürekli akabilir. Bu yüzden "rölem hiç atmıyor, demek ki kaçak yok" demek doğru bir sonuç değildir.',
          'Gerçek kaçağı bulmak için pens ampermetreyle hat hat ölçüm yapıyoruz; hangi grupta beklenenden fazla akım çekildiğini görünce suçlu cihazı ya da hattı daraltıyoruz.',
        ],
      },
      {
        h: 'Devlet Mahallesi’nde akşam saatinde ölçüm yapılabilir mi?',
        p: [
          'Evet, 0506 092 58 16 numarasından 08:00–23:00 arası ulaşabilirsiniz. Fatura şikâyeti acil bir elektrik kesintisi gibi görünmese de ölçüm aynı gün yapılabilir, çünkü sayaç her an aynı hızda dönmeye devam ediyor.',
          'Telefonda son iki faturanızın tutarını ve varsa hangi cihazları yeni aldığınızı sorarız; bu bilgi yola çıkmadan önce hangi ölçüm aletini hazırlayacağımızı belirlememize yardımcı olur.',
        ],
      },
    ],
    faq: [
      { q: 'Devlet Mahallesi’nde akşam elektrikçi bulunur mu?', a: 'Evet, 0506 092 58 16 numarasından 08:00–23:00 arası ulaşabilirsiniz. Fatura ya da kaçak şikâyeti için de aynı gün ölçüm yapıyoruz.' },
      { q: 'Faturam neden birden bu kadar yükseldi?', a: 'Kullanım alışkanlığı değişmediği halde fatura yükseliyorsa genelde gözle görülmeyen bir kaçak akım vardır. Tüm cihazları kapatıp sayacın hâlâ dönüp dönmediğine bakmak ilk basit testtir.' },
      { q: 'Kaçak akım rölem hiç atmıyor, demek ki kaçak yok mu?', a: 'Hayır, bu kesin bir güvence değil. Çok küçük ve yavaş sızan kaçaklar röleyi tetiklemeden sürekli akabilir; gerçek kaçağı bulmak için hat hat ölçüm yapmak gerekir.' },
      { q: 'Kaçağı bulmak evi dağıtmayı mı gerektiriyor?', a: 'Hayır. Panodan hat hat kapatıp sayacı izleyerek önce suçlu grubu daraltıyoruz, sonra o gruptaki cihazları tek tek kontrol ediyoruz; ev dağıtılmaz.' },
    ],
    related: [
      { label: 'Devlet Mahallesi Elektrikçi', href: '/hizmet-bolgeleri/etimesgut-elektrikci/devlet-elektrikci' },
      { label: 'Etimesgut Elektrikçi', href: '/hizmet-bolgeleri/etimesgut-elektrikci' },
      { label: 'Kaçak Akım Tespiti', href: '/hizmetler/kacak-akim-tespiti' },
      { label: 'Devlet Mahallesi’nde Büsonlu Sigorta Ne Zaman Değişmeli?', href: '/rehber/devlet-mahallesi-busonlu-sigorta-ne-zaman-degismeli' },
    ],
  },
  {
    slug: 'elvankent-kacak-akim-rolesi-site-dairesi',
    title: 'Elvankent’te Kaçak Akım Rölesi Sürekli Atıyorsa: Site Dairesinde Nereye Bakılır?',
    description:
      'Elvankent’teki toplu konut sitelerinde kaçak akım rölesi sürekli atıyorsa sebep genelde daire içinde, bazen de ortak alan hattındadır. Ustanın sırasıyla kontrol ettiği adımlar. Demir Elektrik acil servis: 0506 092 58 16.',
    keyword: 'Elvankent kaçak akım rölesi',
    date: '2026-11-27',
    readingMin: 6,
    excerpt:
      'Elvankent’in site dairelerinde röle attığında herkes önce komşuyu ya da yönetimi suçluyor; oysa kaçağın kaynağı çoğu zaman dairenin kendi içinde. Nasıl ayırt edilir, anlattık.',
    intro:
      'Elvankent’teki sitelerden aldığımız çağrıların çoğu benzer başlıyor: “Rölemiz durmadan atıyor, ama komşular şikâyet etmiyor, bizim dairede mi sorun?” Site tipi yapılarda daire ile ortak alan hatları birbirine yakın geçtiği için insanlar sorunu önce bina geneline, sonra komşuya bağlıyor. Oysa kaçak akım rölesi sadece kendi dairenizin hattını izler; attığında aradığı kaçak, çoğu zaman o dairenin içindedir.',
    sections: [
      {
        h: 'Elvankent’teki site dairelerinde röle neden sık atıyor?',
        p: [
          'En sık rastladığımız sebep, banyo ya da mutfaktaki nemli bir hattır. Site dairelerinde bu hatlar genelde duvar içinden kısa ve düz geçer ama yıllar içinde fayans arkasında biriken bir nem, bağlantı noktasına ulaştığında küçük bir kaçak başlatır ve röle bunu hemen yakalar.',
          'İkinci sık sebep, balkonu kapatılmış dairelerdeki priz hattıdır. Elvankent’te çok görülen kapalı balkon tadilatlarında dış cepheden içeri alınan priz hattı, ek yapılan noktada zamanla nem çekip kaçağa dönüşebiliyor.',
        ],
      },
      {
        h: 'Röle attığında ilk ne yapmalı?',
        p: [
          'Önce dairedeki tüm sigortaları indirin, sonra röleyi kaldırın. Röle bu haliyle atmıyorsa sorun bir hatta veya cihazdadır; sigortaları tek tek kaldırarak hangisinde röle sakinleştiğini görebilirsiniz. Röle hâlâ atıyorsa, kaçak sigorta hattının dışında bir yerdedir ve ölçüm gerekir.',
          'Daire dışına, ortak alana bakmadan önce bu basit testi yapmak çoğu zaman sorunu dairenin kendi içine indiriyor; Elvankent’teki çağrıların büyük kısmında kaçak gerçekten dairenin kendi hattında çıkıyor.',
        ],
      },
      {
        h: 'Toplu konut dairelerinde en sık rastladığımız kaçak kaynakları',
        p: [
          'Geçen ay Elvankent’te bir sitede üst üste iki daireden aynı şikâyetle arandık; ikisinde de sebep farklıydı. Birinde banyodaki şofbenin gövdesi hafif elektriklenmişti, diğerinde ise kapalı balkondaki priz hattı yağmur sonrası nem almıştı. İkisi de görünüşte aynı belirtiyi veriyordu ama kaynakları bambaşkaydı.',
          'Çamaşır makinesi ve bulaşık makinesi gibi su ile çalışan cihazlar da listenin başında yer alıyor; içindeki rezistans ya da motor yıllar içinde kaçak yapmaya başlayabiliyor. Cihazı prizden çektiğinizde röle atmayı kesiyorsa, sorun o cihazdadır.',
        ],
      },
      {
        h: 'Ortak alan hattı ile daire hattı birbirine karışabilir mi?',
        p: [
          'Çok nadiren. Site dairelerinde genelde her bağımsız bölümün kendi kaçak akım rölesi ve sigortaları vardır, ortak alan aydınlatması ve asansör ayrı bir hattan beslenir. Bu yüzden sizin röleniz atıyorsa, neredeyse her zaman kendi dairenizin içinde bir sebep vardır; yönetimi veya komşuyu suçlamadan önce kendi panonuzu kontrol etmek en hızlı yoldur.',
          'Gerçekten ortak alan kaynaklı bir sorun varsa (örneğin ortak pano üzerinden yanlış bir bağlantı), bunu da ölçümle ayırt ediyor ve site yönetimine bu durumu bildiriyoruz.',
        ],
      },
      {
        h: 'Röleyi iptal etmek ya da daha geç atan bir röle takmak çözüm mü?',
        p: [
          'Hayır. Sürekli atan röleden bıkıp onu iptal etmek ya da daha yüksek amperli bir röleyle değiştirmek, kaçağı ortadan kaldırmaz, sadece sizi korumasız bırakır. Ev tipi tesisatlarda 30 miliamperlik tip A röle standarttır; bu değer insan için tehlikeli sınırın altında kalsın diye belirlenmiştir.',
          'Doğru olan, röleyi attıran gerçek kaçağı bulup gidermektir. Kaçak giderildiğinde röle kendiliğinden atmayı bırakır; rölenin kendisi arızalıysa bunu da ölçümden sonra anlayıp uygun olanıyla değiştiriyoruz.',
        ],
      },
      {
        h: 'Elvankent’e geldiğimizde nasıl çalışıyoruz?',
        p: [
          'Önce panoyu ve röleyi kontrol ediyor, sonra hattı bölerek kaçağın kaynağını ölçüyoruz. Sebep bir cihazsa söylüyoruz, bir hatsa onu tamir ediyoruz; sorun gerçekten ortak alandan geliyorsa site yönetimiyle birlikte ilerliyoruz. 0506 092 58 16 numarasından 08:00–23:00 arası ulaşabilirsiniz, aynı gün ölçüme geliyoruz.',
          'Telefonda kesin sebep söylemiyoruz, çünkü aynı belirtinin arkasında tamamen farklı kaynaklar çıkabiliyor. Gelince ölçüp net fiyatı söylüyor, onayınızla işe başlıyoruz.',
        ],
      },
    ],
    faq: [
      { q: 'Elvankent’te kaçak akım rölesi attığında önce kime bakmalı, yönetime mi?', a: 'Hayır, önce kendi dairenizin panosunu kontrol etmek en hızlı yol. Site dairelerinde her bağımsız bölümün kendi rölesi olduğu için kaçak neredeyse her zaman dairenin kendi hattındadır.' },
      { q: 'Röle her attığında yangın riski mi var?', a: 'Röle sizi tam olarak bu riske karşı koruyor; attığında bir kaçağı yakalayıp hattı milisaniyeler içinde kesiyor demektir. Tehlikeli olan, rölenin hiç olmaması ya da sürekli atmasına rağmen iptal edilmesidir.' },
      { q: 'Komşumun dairesindeki arıza bizim röleyi atırır mı?', a: 'Site dairelerinde hatlar ayrı olduğu için genelde atmaz. Çok nadir durumlarda ortak panodaki yanlış bir bağlantı etkili olabilir, bunu da ölçümle ayırt ediyoruz.' },
      { q: 'Elvankent’e akşam saatinde elektrikçi gelir mi?', a: '0506 092 58 16 numarasından 08:00–23:00 arası ulaşabilirsiniz. Arızayı kısaca anlatırsanız yanımıza doğru aleti alıp geliyoruz.' },
    ],
    related: [
      { label: 'Elvankent Elektrikçi', href: '/hizmet-bolgeleri/etimesgut-elektrikci/elvankent-elektrikci' },
      { label: 'Etimesgut Elektrikçi', href: '/hizmet-bolgeleri/etimesgut-elektrikci' },
      { label: 'Kaçak Akım Rölesi Atıyor', href: '/hizmetler/kacak-akim-rolesi-atiyor' },
      { label: 'Göksu’da Kaçak Akım Rölesi Sürekli Atıyorsa', href: '/rehber/goksu-kacak-akim-rolesi-surekli-atiyor' },
    ],
  },
  {
    slug: 'baglica-villa-jenerator-gecis-panosu',
    title: 'Bağlıca’da Villada Jeneratör Geçiş Panosu: Kış Kesintisinde Elektrik Neden Otomatik Geçmiyor?',
    description:
      'Bağlıca’daki villalarda kış kesintisinde jeneratör çalışıyor ama ev elektriksiz kalıyorsa sorun genelde geçiş panosundadır. Doğru kurulum nasıl olmalı? Demir Elektrik: 0506 092 58 16.',
    keyword: 'Bağlıca elektrikçi',
    date: '2026-12-11',
    readingMin: 7,
    excerpt:
      'Bağlıca’daki bir villada kış kesintisinde jeneratör çalışmaya başladığı halde evin içi elektriksiz kalmıştı; sorun jeneratörde değil, şehir hattı ile jeneratörü ayıran geçiş panosundaydı. Villalarda doğru jeneratör bağlantısının nasıl olması gerektiğini anlatıyoruz.',
    intro:
      'Bağlıca acil elektrikçi çağrılarının kış aylarında artan bir türü var: jeneratör çalışıyor, ses geliyor, ama evin içi hâlâ karanlık. Geçen hafta villa bahçesinde dizel bir jeneratörü olan bir ailede tam bu durumla karşılaştık; jeneratör sorunsuz çalışıyordu ama panoya hiç geçiş yapmıyordu. Bağlıca ve çevresindeki müstakil villalarda bu tabloyu sık görüyoruz, çünkü sorun neredeyse hiçbir zaman jeneratörün kendisinde değil, şehir hattı ile jeneratörü ayıran geçiş panosunda çıkıyor.',
    sections: [
      {
        h: 'Jeneratör çalışırken ev neden elektriksiz kalıyor?',
        p: [
          'Doğrudan cevap: aradaki transfer (geçiş) şalteri şehir hattından jeneratöre otomatik ya da elle geçiş yapmıyorsa, jeneratör ürettiği elektriği panoya iletemez ve ev karanlık kalır. Jeneratörün kendisi genelde sağlamdır, suçlu çoğunlukla bu geçiş mekanizmasıdır.',
          'Bağlıca’daki villada geçiş şalteri yıllardır hiç test edilmemişti; kontaklar paslanmış, elle bile zor hareket ediyordu. Şalteri temizleyip yağlayıp test ettiğimizde geçiş sorunsuz çalıştı, ama bu arızayı önceden fark etmenin tek yolu düzenli test etmekti.',
        ],
      },
      {
        h: 'Otomatik transfer şalteri (ATS) ile manuel geçiş arasında fark ne?',
        p: [
          'Doğrudan cevap: otomatik transfer şalteri (ATS) şehir elektriği kesildiğinde jeneratörü kendi başlatıp panoya bağlar, insan müdahalesine gerek kalmaz; manuel geçişte ise ev sahibi jeneratörü çalıştırıp şalteri elle çevirmek zorundadır. Bağlıca’da gece kesintisi sık olan villalara ATS’yi öneriyoruz, çünkü herkes gece yarısı bahçeye çıkıp jeneratör çalıştıramaz.',
          'Manuel sistemlerde en kritik kural, şehir hattı ile jeneratörün aynı anda panoya bağlı olmamasıdır. İkisi aynı anda bağlı kalırsa jeneratörden gelen elektrik şehir hattına geri besleme yapabilir, bu hem jeneratöre hem de hat üzerinde çalışan dağıtım ekiplerine ciddi risk oluşturur; geçiş şalteri tam da bunu önlemek için var.',
        ],
      },
      {
        h: 'Jeneratör panoya her şeyi mi besliyor, yoksa seçili hatları mı?',
        p: [
          'Doğrudan cevap: çoğu zaman tüm villayı değil, önceden belirlenmiş öncelikli hatları (kombi pompası, buzdolabı, aydınlatma, güvenlik sistemi) beslemek daha doğrudur, çünkü ev tipi jeneratörlerin gücü sınırlıdır. Klima ve elektrikli ısıtıcı gibi büyük yükleri bu hatlara dahil etmemek gerekir.',
          'Bağlıca’da kurduğumuz panolarda öncelikli hatları ayrı bir "jeneratör grubu" altında topluyoruz; kesinti anında sadece bu grup jeneratöre geçiyor, geri kalan yüksek tüketimli hatlar devre dışı kalıyor. Bu hem jeneratörü aşırı yüklenmekten koruyor hem de yakıtı daha uzun süre yetiriyor.',
        ],
      },
      {
        h: 'Geçiş panosu ne sıklıkla test edilmeli?',
        p: [
          'Doğrudan cevap: en az üç ayda bir, jeneratörü çalıştırıp geçişi gerçekten yaptırarak test etmek gerekir; sadece jeneratörü boşta çalıştırmak yeterli değildir, çünkü arıza genelde jeneratörde değil geçiş mekanizmasında çıkar. Yük altında test etmeden "jeneratörüm çalışıyor" demek yanıltıcı olabilir.',
          'Bağlıca’daki villalarda kış öncesi yaptığımız kontrolde geçiş şalterini birkaç kez elle çalıştırıyor, kontakları ve bağlantı noktalarını gözden geçiriyor, gerekirse temizliyoruz. Bu küçük bakım, kesinti anında yaşanacak sürprizi büyük ölçüde önlüyor.',
        ],
      },
      {
        h: 'Bağlıca’da jeneratör kontrolü ya da kurulumu için ne yapmalı?',
        p: [
          'Telefonda jeneratörün marka ve gücünü, evde hangi hatların öncelikli olduğunu soruyoruz; yeni kurulumda önce panoyu ve mevcut hatları görmemiz gerekiyor, tespit sonrası net fiyatı söylüyor, onayınız olmadan işe başlamıyoruz. Mevcut bir sistemde arıza varsa geçiş şalterini ve bağlantılarını yerinde ölçüyoruz.',
          'Sincan’daki merkezimizden Bağlıca’ya 20–25 dakikada geliyoruz. Haftanın yedi günü 08:00–23:00 arası 0506 092 58 16’dan ulaşabilirsiniz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Bağlıca’da jeneratörüm çalışıyor ama ev elektriksiz kalıyor, sorun ne olabilir?',
        a: 'Genelde jeneratörün kendisi değil, şehir hattı ile jeneratörü ayıran geçiş (transfer) şalteridir. Kontakları ve bağlantıları ölçüp yerinde kontrol ediyoruz.',
      },
      {
        q: 'Otomatik transfer şalteri (ATS) şart mı, manuel geçiş yeterli olmaz mı?',
        a: 'Manuel geçiş de çalışır ama gece ya da evde kimse yokken sorun çıkarır. Sık kesinti yaşanan villalarda ATS’yi öneriyoruz, çünkü geçiş insan müdahalesi gerektirmez.',
      },
      {
        q: 'Jeneratör evin tamamını mı beslemeli, yoksa seçili hatları mı?',
        a: 'Ev tipi jeneratörlerin gücü sınırlı olduğu için genelde öncelikli hatları (kombi pompası, buzdolabı, aydınlatma) ayrı bir grupta toplamak daha doğrudur; klima ve ısıtıcı gibi büyük yükler bu gruba girmemeli.',
      },
      {
        q: 'Jeneratörü ne sıklıkla test etmeliyim?',
        a: 'En az üç ayda bir, sadece boşta çalıştırmakla değil gerçekten geçiş yaptırarak test etmek gerekir; arıza genelde jeneratörde değil geçiş mekanizmasında çıkar.',
      },
    ],
    related: [
      { label: 'Bağlıca Acil Elektrikçi', href: '/hizmet-bolgeleri/etimesgut-elektrikci/baglica-elektrikci' },
      { label: 'Villa Elektrik Servisi', href: '/hizmetler/villa-elektrik-servisi' },
      { label: 'Elektrik Panosu Yenileme', href: '/hizmetler/elektrik-panosu-yenileme' },
      { label: 'Bağlıca’da Villa Bahçesinde Kaçak Akım', href: '/rehber/baglica-villa-bahce-kacak-akim-sulama-pompasi' },
    ],
  },
  {
    slug: 'eryaman-eski-etap-otomat-sigorta-yoruluyor',
    title: 'Etimesgut Eryaman Elektrikçi 0506 092 58 16 | Eski Etaplarda Otomat Sigorta Yük Yokken Neden Düşüyor?',
    description:
      'Eryaman’ın 1–4. etaplarındaki eski bloklarda otomat sigorta hiçbir cihaz çalışmazken bile düşebiliyor. Sebep genelde otomatın kendisinin yorulması. Demir Elektrik acil servis: 0506 092 58 16.',
    keyword: 'Eryaman elektrikçi',
    date: '2026-12-04',
    readingMin: 6,
    excerpt:
      'Eryaman’ın 90’lı yıl bloklarında bazı daireler tuhaf bir şikâyetle arıyor: hiçbir cihaz çalışmıyor ama sigorta kendiliğinden düşüyor. Bu çoğu zaman kaçak değil, yorulmuş bir otomatın yaptığı iştir.',
    intro:
      'Eryaman’ın 1–4. etaplarındaki bloklardan aldığımız çağrılarda tuhaf bir şikâyet var: “Hiçbir şey çalışmıyordu, sigorta kendi kendine düştü.” İnsanlar bunu kaçak akım ya da gizli bir arıza sanıyor, oysa çoğu zaman sebep çok daha basit: otomatın kendisi yorulmuş. Bu blokların panoları ilk günden beri değişmemiş, otomatlar da yıllardır aynı yayla çalışıyor.',
    sections: [
      {
        h: 'Otomat sigorta yüksüz bile nasıl düşer?',
        p: [
          'Kısa cevap: otomatın içindeki mekanik yay ve kontak zamanla yorulur, belirlediği akım değerinin çok altında bile tetiklenmeye başlar. Bu bir elektrik kaçağı değil, parçanın ömrünü doldurmasıdır; test butonuna dokunmadan, hiçbir cihaz çalışmazken kendiliğinden düşmesi bunun en net işaretidir.',
          'Eryaman’daki 1–4. etap bloklarında bu otomatlar 90’lı yıllardan beri aynı panoda duruyor. Otuz yıla yaklaşan bir mekanik parça için bu normal bir yaşlanma, arıza değil; değiştirmek tek kalıcı çözüm.',
        ],
      },
      {
        h: 'Yorulmuş otomatla kaçak akımı nasıl ayırt ediyoruz?',
        p: [
          'Otomat sigorta ile kaçak akım rölesi farklı şeylere bakar; otomat sadece akım miktarını, röle ise akımın toprağa kaçıp kaçmadığını ölçer. Panoda otomat düşmüşse ve röle hiç tepki vermemişse, sorun büyük olasılıkla otomatın kendisindedir.',
          'Geçen hafta Eryaman 3. Etap’ta baktığımız bir dairede otomat günde iki üç kez, hiçbir cihaz çalışmadan düşüyordu; röle hiç atmamıştı. Otomatı aynı akım değerinde yenisiyle değiştirdiğimizde sorun o anda bitti, yirmi dakikadan uzun sürmedi.',
        ],
      },
      {
        h: 'Otomatı değiştirirken dikkat edilmesi gereken nedir?',
        p: [
          'En önemli nokta, yeni otomatın akım değerinin eskisiyle aynı olması; hattın kesiti ne kadar akımı güvenle taşıyabiliyorsa otomat da ona göre seçilmiş. Daha yüksek amperli bir otomat takmak, kabloyu korumasız bırakıp görünmeyen bir ısınma riski doğurur.',
          'Otomatla birlikte klemens bağlantılarını da kontrol ediyoruz; yıllar içinde gevşemiş bir vida da benzer belirtiler verebiliyor. İkisini birlikte sıkıp test ederek teslim ediyoruz.',
        ],
      },
      {
        h: 'Eski etaplarda kaçak akım rölesi de kontrol edilmeli mi?',
        p: [
          'Evet. Eryaman’ın eski etaplarında hâlâ kaçak akım rölesi olmayan daireye rastlıyoruz; otomatı yenilerken panoda yer varsa röleyi de ekliyoruz. Röle, otomatın yapmadığı bir işi yapar: toprağa kaçan akımı yakalayıp milisaniyeler içinde hattı keser.',
          'Topraklaması olmayan bir dairede röle tek başına yeterince işini yapamaz; bu yüzden röleyi takmadan önce topraklamayı ölçüyor, gerekiyorsa onu da tamamlıyoruz.',
        ],
      },
      {
        h: 'Eryaman’a geldiğimizde nasıl çalışıyoruz?',
        p: [
          'Recep Usta ya da Sezer Usta geldiğinde önce panoyu açıp otomatın ne zamandır takılı olduğunu, kaç kez düştüğünü soruyor. Yorulmuş otomatsa aynı akım değerinde yenisiyle değiştiriyor, kaçak şüphesi varsa ölçüm yapıyoruz; ikisi de aynı çağrıda ayırt edilebiliyor.',
          'Sincan’dan Eryaman Bulvarı üzerinden 1–4. etaplara 15 dakikada geliyoruz. 0506 092 58 16 numarasından 08:00–23:00 arası, hafta sonu dahil her gün ulaşabilirsiniz.',
        ],
      },
    ],
    faq: [
      { q: 'Eryaman’da sigortam hiçbir cihaz çalışmazken düşüyor, bu kaçak akım mı?', a: 'Genelde değil. Hiçbir cihaz çalışmadan kendiliğinden düşen otomat, çoğu zaman yorulmuş bir mekanik parçadır; kaçak akım rölesi atmıyorsa sorun büyük olasılıkla otomatın kendisindedir.' },
      { q: 'Yorulmuş otomatı değiştirmek ne kadar sürer?', a: 'Genelde yirmi dakika içinde biter; aynı akım değerinde yeni bir otomat takıp klemens bağlantılarını kontrol ediyoruz.' },
      { q: 'Eski etap dairemde kaçak akım rölesi yok, şart mı?', a: 'Şart. Röle elektrik çarpmasına karşı tek korumadır; panoda yer varsa takarız, ama önce topraklamayı ölçüp onun da sağlıklı olduğundan emin oluruz.' },
      { q: 'Eryaman’a akşam ya da hafta sonu gelir misiniz?', a: 'Geliriz. 0506 092 58 16’dan 08:00–23:00 arası, cumartesi ve pazar dahil her gün ulaşabilirsiniz.' },
    ],
    related: [
      { label: 'Eryaman Elektrikçi', href: '/hizmet-bolgeleri/eryaman-elektrikci' },
      { label: 'Etimesgut Elektrikçi', href: '/hizmet-bolgeleri/etimesgut-elektrikci' },
      { label: 'Elektrik Panosu Yenileme', href: '/hizmetler/elektrik-panosu-yenileme' },
      { label: 'Elvankent’te Kaçak Akım Rölesi Sürekli Atıyorsa', href: '/rehber/elvankent-kacak-akim-rolesi-site-dairesi' },
    ],
  },
];

export const postsSorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}
