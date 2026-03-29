import { useMemo, useState } from "react";

const PROJECT_LINK = "https://BURAYA-KENDI-PROJE-LINKINI-YAPISTIR";

const STATION_INFO = `Uzay istasyonu, SpaceR görevinin başladığı merkezdir. Burası yalnızca bir bekleme noktası değildir; Mars görevine çıkacak ekibin son hazırlıklarını yaptığı, tüm sistemlerin defalarca kontrol edildiği ve insanlığın geleceğine dair en büyük umutların toplandığı operasyon üssüdür.

İstasyonda oksijen dengesi, su geri kazanımı, basınç yönetimi, iletişim sistemleri ve yaşam destek altyapıları sürekli olarak izlenir. Çünkü uzayda küçük bir hata bile büyük sonuçlar doğurabilir. Bu nedenle burada yapılan her hazırlık, ileride yaşanabilecek her risk için önceden kurulmuş bir güvenlik ağıdır.

SpaceR ekibi için bu istasyon sadece metal koridorlardan ve parlak ekranlardan oluşan bir yer değildir. Burası, Dünya’dan ayrılmadan önce son kez güven hissedilen yerdir. Aynı zamanda bilinmeyene açılan kapıdır.`;

const MARS_INFO = `Mars, SpaceR görevindeki en büyük hedef ve en sert sınavdır. Kızıl görünümüyle uzaktan büyüleyici olsa da, yüzeye yaklaştıkça çok daha zorlu bir gerçek ortaya çıkar: ince atmosfer, düşük basınç, yoğun karbondioksit, sert toz koşulları ve bağışlayıcı olmayan çevre şartları.

Mars’a ulaşmak tek başına başarı değildir; asıl mesele orada ayakta kalabilmek, araçları çalışır durumda tutabilmek ve sistemi sürdürebilmektir. Bu görevde Mars sadece varılması gereken bir yer değil, insanlığın cesaretiyle sınandığı bir dünya olarak karşımıza çıkar.`;

const MISSIONS = [
  {
    id: 1,
    title: "Bölüm 1 — Uzay İstasyonuna Varış",
    image: "/images/game-1.png",
    summary:
      "Oyuncu, Mars görevine hazırlık yapılan büyük uzay istasyonuna gelir ve görevin ciddiyetini ilk kez burada hisseder.",
    storyPages: [
      `İnsanlık uzun yıllar boyunca Mars’a yalnızca uzaktan baktı. Fakat artık hayal aşılmış, hazırlık dönemi başlamıştı. Dünya yörüngesinde kurulan dev uzay istasyonu, insanlığın başka bir gezegene uzanma hedefinde en kritik merkez hâline gelmişti.`,
      `Bu istasyona adım attığında ilk dikkatini çeken şey büyüklükten çok düzendir. Her ekran veri akıtıyor, her ekip belirli bir görevin peşinde çalışıyor ve herkes yaklaşan yolculuğun ağırlığını sessizce taşıyordur.`,
    ],
    questionPool: [
      {
        prompt: "Mars görevine hazırlık yapılan büyük merkez nerede kurulmuştur?",
        options: [
          "Mars yüzeyinde",
          "Dünya yörüngesinde",
          "Ay yüzeyinde",
          "Dünya’nın çekirdeğinde",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Oyuncu istasyona geldiğinde ilk olarak neyi fark eder?",
        options: [
          "Sadece büyük camları",
          "Büyüklükten çok düzeni",
          "Araçların bozuk olduğunu",
          "Mürettebatın ayrıldığını",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Uzay istasyonunda herkesin sessizce taşıdığı ana durum nedir?",
        options: [
          "Yaklaşan yolculuğun ağırlığı",
          "Tatilde olma hissi",
          "Görevin iptal edilmesi",
          "Mars’tan dönüş sevinci",
        ],
        correctIndex: 0,
      },
      {
        prompt: "Bu bölümde uzay istasyonu nasıl tanımlanır?",
        options: [
          "Sıradan bir bekleme alanı",
          "İnsanlığın Mars’a uzanma hedefindeki kritik merkez",
          "Sadece yakıt deposu",
          "Turistik gözlem noktası",
        ],
        correctIndex: 1,
      },
    ],
    videoSrc: "/videos/mission-1.mp4",
  },
  {
    id: 2,
    title: "Bölüm 2 — Uzay Aracı Hazırlanıyor",
    image: "/images/game-2.png",
    summary:
      "Ekip, Mars yolculuğu öncesinde uzay aracını son kez hazırlar ve bütün kritik sistemleri kontrol eder.",
    storyPages: [
      `İstasyonun en hareketli bölümlerinden biri hangar modülüdür. Mars’a gidecek araç burada son kez kontrol edilir. Mühendisler dış gövdeyi inceler, teknik ekip enerji akışını doğrular, görev ekibi rota verilerini tekrar tekrar kontrol eder.`,
      `Burada yapılan her test sadece bir prosedür değil, hayatta kalma ihtimalini artıran bir adımdır. Oyuncu, bu bölümde aracın yalnızca bir taşıt olmadığını anlar. O araç; görev, yaşam ve geri dönüş umudunun birleştiği tek sistemdir.`,
    ],
    questionPool: [
      {
        prompt: "Mars’a gidecek araç son kez hangi bölümde kontrol edilir?",
        options: [
          "Komuta köprüsünde",
          "Hangar modülünde",
          "Mars yüzeyinde",
          "Dünya’daki garajda",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Teknik ekip bu bölümde özellikle neyi doğrular?",
        options: [
          "Yemek listesini",
          "Enerji akışını",
          "Pencere rengini",
          "Uyku saatlerini",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Görev ekibi bu bölümde hangi verileri tekrar tekrar kontrol eder?",
        options: [
          "Müzik listelerini",
          "Rota verilerini",
          "Oyuncu puanlarını",
          "Hava tahminini",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Hikâyeye göre uzay aracı neyi temsil eder?",
        options: [
          "Sadece ulaşım aracını",
          "Görev, yaşam ve geri dönüş umudunu",
          "Yalnızca deney ekipmanını",
          "İstasyondaki yedek parçayı",
        ],
        correctIndex: 1,
      },
    ],
    videoSrc: "/videos/mission-2.mp4",
  },
  {
    id: 3,
    title: "Bölüm 3 — Kalkış",
    image: "/images/game-3.png",
    summary:
      "Tüm onaylar tamamlanır, geri sayım başlar ve uzay aracı istasyondan ayrılarak gerçek yolculuğu başlatır.",
    storyPages: [
      `Görev merkezindeki dev ekranlarda son onay ışıkları art arda yanar. Yakıt dengesi tamamdır, yaşam desteği stabildir, rota senkronizasyonu hazırdır. Geri sayım başladığında istasyonun içindeki sessizlik daha da derinleşir.`,
      `Araç istasyondan ayrıldığı anda görev yeni bir evreye geçer. Metal duvarların güveni arkada kalır. Önünde yalnızca uzay vardır. Bu an, oyuncuya tek bir gerçeği hissettirir: artık asıl yolculuk başlamıştır.`,
    ],
    questionPool: [
      {
        prompt: "Kalkıştan önce hangi sistem durumu açıkça belirtilir?",
        options: [
          "Yakıt dengesinin tamam olduğu",
          "Araç kapılarının açık kaldığı",
          "Mürettebatın indiği",
          "Görevin durdurulduğu",
        ],
        correctIndex: 0,
      },
      {
        prompt: "Geri sayım başladığında istasyonun içindeki ortam nasıl olur?",
        options: [
          "Daha gürültülü olur",
          "Daha sessiz ve yoğun olur",
          "Tamamen boşalır",
          "Kutlama alanına dönüşür",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Araç istasyondan ayrıldığında hikâyede ne değişir?",
        options: [
          "Görev biter",
          "Görev yeni bir evreye geçer",
          "İstasyon kapanır",
          "Mars kaybolur",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Bu bölümde arkada kalan şey nedir?",
        options: [
          "Mars atmosferi",
          "Metal duvarların güveni",
          "Dünya’nın çekimi",
          "Görev ekibi",
        ],
        correctIndex: 1,
      },
    ],
    videoSrc: "/videos/mission-3.mp4",
  },
  {
    id: 4,
    title: "Bölüm 4 — Derin Uzay Yolculuğu",
    image: "/images/game-4.png",
    summary:
      "Araç, sessiz ve sonsuz görünen derin uzayda ilerler; tehdit henüz görünmez ama uzaklık ve yalnızlık hissi büyür.",
    storyPages: [
      `İlk saatlerde her şey beklenenden daha sakin ilerler. Araç istasyondan iyice uzaklaştıkça çevrede yalnızca yıldızlar ve karanlık kalır. Bu sessizlik bir huzur değil, daha çok baskı hissi yaratır.`,
      `Mars görevlerinde iletişim anlık işlemez. Dünya ile bağlantıda dakikalar sürebilen gecikmeler olabilir. Oyuncu, bu bölümde uzayın sessizliğinin bile ne kadar ağır olabileceğini anlar.`,
    ],
    questionPool: [
      {
        prompt: "Araç istasyondan uzaklaştıkça çevrede ne kalır?",
        options: [
          "Yalnızca yıldızlar ve karanlık",
          "Sürekli ışık patlamaları",
          "Mars şehirleri",
          "Dünya’nın atmosferi",
        ],
        correctIndex: 0,
      },
      {
        prompt: "Bu bölümde sessizlik nasıl tanımlanır?",
        options: [
          "Tam bir huzur olarak",
          "Bir baskı hissi olarak",
          "Komik bir durum olarak",
          "Önemsiz bir detay olarak",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Mars görevlerinde iletişim neden anlık değildir?",
        options: [
          "Çünkü araç kapalıdır",
          "Çünkü Dünya ile bağlantıda gecikmeler olabilir",
          "Çünkü kimse konuşmaz",
          "Çünkü Mars sinyal vermez",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Oyuncu bu bölümde neyi anlar?",
        options: [
          "Uzayın sessizliğinin bile ağır olabileceğini",
          "Görevin artık kolaylaştığını",
          "Dünya’ya dönüleceğini",
          "Mars’a ulaşıldığını",
        ],
        correctIndex: 0,
      },
    ],
    videoSrc: "/videos/mission-4.mp4",
  },
  {
    id: 5,
    title: "Bölüm 5 — Mars Görünmeye Başlıyor",
    image: "/images/game-5.png",
    summary:
      "Mars artık uzakta küçük bir hedef değil; yaklaşan gerçek bir dünya olarak hissedilmeye başlanır.",
    storyPages: [
      `Yolculuk ilerledikçe Mars, ekrandaki küçük kırmızı bir nokta olmaktan çıkar. Giderek büyür, daha belirgin görünür ve görev ilk kez tamamen gerçek bir şeye dönüşür.`,
      `Mars’ın atmosferi incedir ve büyük oranda karbondioksit ağırlıklıdır. Uzakta sakin görünse de yüzeyi, atmosferi ve çevre koşulları son derece zorludur. Bu yüzden bu bölümde umut ile gerilim aynı anda büyür.`,
    ],
    questionPool: [
      {
        prompt: "Mars bu bölümde nasıl görünmeye başlar?",
        options: [
          "Tamamen kaybolur",
          "Küçük bir noktadan belirgin bir hedefe dönüşür",
          "Mavi renge döner",
          "Dünya ile yer değiştirir",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Mars atmosferi nasıl tanımlanır?",
        options: [
          "Kalın ve oksijen dolu",
          "İnce ve karbondioksit ağırlıklı",
          "Tamamen boş",
          "Yoğun su buharı içeren",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Mars uzak görünse de neden zorlu kabul edilir?",
        options: [
          "Çünkü yüzeyi ve çevre koşulları zorludur",
          "Çünkü çok parlaktır",
          "Çünkü hiç dönmez",
          "Çünkü tamamen sıvıdır",
        ],
        correctIndex: 0,
      },
      {
        prompt: "Bu bölümde birlikte büyüyen iki şey nedir?",
        options: [
          "Sessizlik ve uyku",
          "Umut ve gerilim",
          "Yakıt ve hız",
          "Korku ve dönüş isteği",
        ],
        correctIndex: 1,
      },
    ],
    videoSrc: "/videos/mission-5.mp4",
  },
  {
    id: 6,
    title: "Bölüm 6 — Meteor Çarpması",
    image: "/images/game-6.png",
    summary:
      "Küçük bir meteor aracın arka kısmına çarpar ve yolculuk, planlı ilerleyişten kriz yönetimine dönüşür.",
    storyPages: [
      `Her şey kontrol altında görünürken uyarı sistemi aniden devreye girer. Önce kısa bir sarsıntı hissedilir, sonra arka modüllerden alarm sesleri yükselir. Küçük bir meteor, aracın arka bölümüne çarpmıştır.`,
      `Araç tamamen yok olmaz, yanmaz, parçalanmaz. Ama artık yolculuk değişmiştir. O andan sonra mesele yalnızca ilerlemek değil, mevcut sistemleri korumak ve görevi ayakta tutmaktır.`,
    ],
    questionPool: [
      {
        prompt: "Uyarı sistemi devreye girmeden hemen önce ne hissedilir?",
        options: [
          "Kısa bir sarsıntı",
          "Tam sessizlik",
          "Mars rüzgarı",
          "Su sızıntısı",
        ],
        correctIndex: 0,
      },
      {
        prompt: "Meteor aracın hangi kısmına çarpar?",
        options: [
          "Ön camına",
          "Arka bölümüne",
          "İniş ayaklarına",
          "Komuta koltuğuna",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Çarpışmadan sonra araç hangi durumda değildir?",
        options: [
          "Tamamen yok olmuş",
          "Hasar almış",
          "Hâlâ görev içinde",
          "Korunması gereken durumda",
        ],
        correctIndex: 0,
      },
      {
        prompt: "Bu olaydan sonra yolculuğun ana meselesi ne olur?",
        options: [
          "Sadece hızlanmak",
          "Sistemleri korumak ve görevi ayakta tutmak",
          "Dünya’ya kutlama mesajı göndermek",
          "Mars’ı izlemek",
        ],
        correctIndex: 1,
      },
    ],
    videoSrc: "/videos/mission-6.mp4",
  },
  {
    id: 7,
    title: "Bölüm 7 — Hasar ve Kontrol Mücadelesi",
    image: "/images/game-7.png",
    summary:
      "Ekip, hasardan sonra sistemi stabil tutmaya çalışır; görev artık tam anlamıyla hayatta kalma mücadelesine dönüşür.",
    storyPages: [
      `Meteor çarpmasının ardından enerji akışı yeniden düzenlenir, bazı alt sistemler yedek devrelere alınır ve ekip bir yandan hasarı anlamaya çalışırken bir yandan kontrolü kaybetmemeye uğraşır.`,
      `Kimse panik içinde dağılmaz; aksine herkes daha dikkatli, daha sessiz ve daha kontrollü hâle gelir. Oyuncu bu bölümde görevin artık gerçekten zorlaştığını hisseder.`,
    ],
    questionPool: [
      {
        prompt: "Meteor çarpmasından sonra enerji akışına ne yapılır?",
        options: [
          "Tamamen kapatılır",
          "Yeniden düzenlenir",
          "Mars’a aktarılır",
          "Sadece izlenir",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Bazı alt sistemler bu bölümde nereye alınır?",
        options: [
          "Boşluğa bırakılır",
          "Yedek devrelere",
          "Uzay istasyonuna geri gönderilir",
          "Mars yüzeyine indirilir",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Ekip bu süreçte nasıl davranır?",
        options: [
          "Panik içinde dağılır",
          "Daha dikkatli, sessiz ve kontrollü olur",
          "Görevi bırakır",
          "Sadece dinlenir",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Oyuncu bu bölümde neyi hisseder?",
        options: [
          "Görevin kolaylaştığını",
          "Görevin gerçekten zorlaştığını",
          "İşlerin bittiğini",
          "Mars’a dönüldüğünü",
        ],
        correctIndex: 1,
      },
    ],
    videoSrc: "/videos/mission-7.mp4",
  },
  {
    id: 8,
    title: "Bölüm 8 — Mars’a Acil Yaklaşma",
    image: "/images/game-8.png",
    summary:
      "Hasarlı sistemlerle yapılan yaklaşma, görevin en gergin anlarından birine dönüşür.",
    storyPages: [
      `Hasar nedeniyle bütün iniş planları yeniden değerlendirilir. İdeal yaklaşma prosedürü artık geçerli değildir. Ekip, ellerindeki çalışan sistemlerle en güvenli senaryoyu oluşturmaya çalışır.`,
      `Mars’ın yerçekimi Dünya’nın yaklaşık yüzde 38’i kadardır. Oyuncu bu bölümde geri dönüş olmadığını hisseder; artık her karar doğrudan sonuca etki edecektir.`,
    ],
    questionPool: [
      {
        prompt: "Hasar nedeniyle ne yeniden değerlendirilir?",
        options: [
          "Yemek planları",
          "Bütün iniş planları",
          "İstasyon vardiyaları",
          "Dünya’daki eğitimler",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Ekip bu bölümde neyi oluşturmaya çalışır?",
        options: [
          "En hızlı senaryoyu",
          "En güvenli senaryoyu",
          "En kısa dönüş planını",
          "Yeni uzay istasyonunu",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Mars’ın yerçekimi Dünya’nın yaklaşık kaçta kaçı kadardır?",
        options: [
          "Yaklaşık yüzde 38’i",
          "Aynısı",
          "Yüzde 90’ı",
          "Hiç yok",
        ],
        correctIndex: 0,
      },
      {
        prompt: "Bu bölümde oyuncu neyi hisseder?",
        options: [
          "Geri dönüş olduğunu",
          "Artık kararların doğrudan sonuca etki ettiğini",
          "Görevin durduğunu",
          "Her şeyin normale döndüğünü",
        ],
        correctIndex: 1,
      },
    ],
    videoSrc: "/videos/mission-8.mp4",
  },
  {
    id: 9,
    title: "Bölüm 9 — Mars’a Hasarlı İniş",
    image: "/images/game-9.png",
    summary:
      "Araç Mars yüzeyine ulaşır, ancak iniş sert geçer; hayatta kalma mücadelesi yeni başlar.",
    storyPages: [
      `Uzun ve gergin yaklaşmanın ardından araç Mars yüzeyine ulaşır. İniş kusursuz değildir; son anda verilen düzeltmeler, sürtünme ve sarsıntı nedeniyle sert bir temas yaşanır.`,
      `Mars yüzeyi soğuk, kuru ve bağışlayıcı değildir. Buraya ulaşmak büyük bir başarıdır ama bu başarı, tüm tehlikelerin geride kaldığı anlamına gelmez.`,
    ],
    questionPool: [
      {
        prompt: "Araç Mars yüzeyine ulaştığında iniş nasıl olur?",
        options: [
          "Kusursuz ve yumuşak",
          "Sert bir temasla",
          "Tamamen başarısız",
          "Su üstüne inişle",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Sert inişe neden olan şeylerden biri nedir?",
        options: [
          "Son anda verilen düzeltmeler",
          "Dünya çekimi",
          "İstasyondan gelen zincir",
          "Araç kapılarının açılması",
        ],
        correctIndex: 0,
      },
      {
        prompt: "Mars yüzeyi hikâyede nasıl tanımlanır?",
        options: [
          "Sıcak ve güvenli",
          "Soğuk, kuru ve bağışlayıcı olmayan",
          "Nemli ve yumuşak",
          "Tamamen yaşanabilir",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Mars’a ulaşmak neden tüm tehlikelerin bittiği anlamına gelmez?",
        options: [
          "Çünkü asıl mücadele yüzeyde devam eder",
          "Çünkü görev iptal edilir",
          "Çünkü Dünya yok olur",
          "Çünkü istasyon kapanır",
        ],
        correctIndex: 0,
      },
    ],
    videoSrc: "/videos/mission-9.mp4",
  },
  {
    id: 10,
    title: "Bölüm 10 — Onarım ve Devam Kararı",
    image: "/images/game-10.png",
    summary:
      "Araç yanmamış ama hasar almıştır; ekip sistemi onarmaya ve görevi sürdürmeye çalışır.",
    storyPages: [
      `Araç düşmüştür ama yok olmamıştır. Şimdi en önemli soru, buradan sonra ne yapılacağıdır. Ekip sistem taraması yapar, hasarlı bölgeleri belirler ve temel iletişim ile enerji akışını yeniden kurmaya çalışır.`,
      `Bu son bölüm, hikâyeyi patlama ile değil dirençle büyütür. Oyuncu burada yalnızca Mars’a ulaşmış biri değil; yaşanan krizden sonra sistemi tekrar ayağa kaldırmaya çalışan bir ekibin parçasıdır.`,
    ],
    questionPool: [
      {
        prompt: "Araç bu bölümde hangi durumdadır?",
        options: [
          "Tamamen yok olmuştur",
          "Düşmüştür ama yok olmamıştır",
          "Dünya’ya dönmüştür",
          "İstasyona bağlanmıştır",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Ekip bu bölümde ilk olarak ne yapar?",
        options: [
          "Kutlama yapar",
          "Sistem taraması yapar ve hasarı belirler",
          "Aracı terk eder",
          "Sadece Mars’ı izler",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Yeniden kurulmaya çalışılan iki temel şey nedir?",
        options: [
          "Yakıt ve koltuklar",
          "İletişim ve enerji akışı",
          "Pencereler ve dış boya",
          "Harita ve müzik sistemi",
        ],
        correctIndex: 1,
      },
      {
        prompt: "Bu bölüm hikâyeyi neyle büyütür?",
        options: [
          "Patlamayla",
          "Direnç ve onarımla",
          "Kaçışla",
          "Dönüşle",
        ],
        correctIndex: 1,
      },
    ],
    videoSrc: "/videos/mission-10.mp4",
  },
  {
    id: 11,
    title: "Bölüm 11 — Ana Projeye Geçiş",
    image: "/images/game-10.png",
    type: "launch",
    summary:
      "Tüm bölümler tamamlandıktan sonra ana SpaceR projesine geçiş ekranı açılır.",
  },
];

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildRandomQuestionSets() {
  const sets = {};
  MISSIONS.forEach((mission) => {
    if (mission.type === "launch") {
      sets[mission.id] = null;
    } else {
      sets[mission.id] = shuffleArray(mission.questionPool)[0];
    }
  });
  return sets;
}

function buildDefaultMissionState() {
  const state = {};
  MISSIONS.forEach((mission) => {
    state[mission.id] = {
      storyIndex: 0,
      storyCompleted: false,
      videoCompleted: false,
      quizPassed: false,
    };
  });
  return state;
}

function StarBackground() {
  return (
    <>
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          backgroundImage: `
            radial-gradient(2px 2px at 20px 30px, rgba(255,255,255,0.9), transparent),
            radial-gradient(1.5px 1.5px at 120px 80px, rgba(255,255,255,0.8), transparent),
            radial-gradient(1.8px 1.8px at 250px 160px, rgba(255,255,255,0.7), transparent),
            radial-gradient(1.2px 1.2px at 400px 60px, rgba(255,255,255,0.9), transparent),
            radial-gradient(2px 2px at 550px 140px, rgba(173,216,255,0.8), transparent),
            radial-gradient(1.4px 1.4px at 700px 220px, rgba(255,255,255,0.7), transparent),
            radial-gradient(1.8px 1.8px at 850px 100px, rgba(255,255,255,0.8), transparent),
            radial-gradient(1.2px 1.2px at 1000px 180px, rgba(255,255,255,0.9), transparent),
            radial-gradient(2px 2px at 1150px 70px, rgba(173,216,255,0.8), transparent),
            radial-gradient(1.5px 1.5px at 1300px 200px, rgba(255,255,255,0.8), transparent),
            radial-gradient(2px 2px at 200px 500px, rgba(255,255,255,0.8), transparent),
            radial-gradient(1.5px 1.5px at 450px 600px, rgba(173,216,255,0.8), transparent),
            radial-gradient(1.8px 1.8px at 900px 520px, rgba(255,255,255,0.8), transparent),
            radial-gradient(1.2px 1.2px at 1200px 650px, rgba(255,255,255,0.7), transparent)
          `,
          backgroundSize: "1400px 800px",
          opacity: 0.55,
        }}
      />
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          backgroundImage: `
            radial-gradient(1px 1px at 60px 120px, rgba(255,255,255,0.6), transparent),
            radial-gradient(1px 1px at 300px 260px, rgba(255,255,255,0.5), transparent),
            radial-gradient(1px 1px at 500px 320px, rgba(255,255,255,0.6), transparent),
            radial-gradient(1px 1px at 750px 420px, rgba(255,255,255,0.5), transparent),
            radial-gradient(1px 1px at 980px 280px, rgba(255,255,255,0.6), transparent),
            radial-gradient(1px 1px at 1180px 360px, rgba(255,255,255,0.5), transparent),
            radial-gradient(1px 1px at 220px 700px, rgba(255,255,255,0.5), transparent),
            radial-gradient(1px 1px at 820px 710px, rgba(255,255,255,0.5), transparent),
            radial-gradient(1px 1px at 1320px 540px, rgba(255,255,255,0.5), transparent)
          `,
          backgroundSize: "1400px 800px",
          opacity: 0.3,
        }}
      />
    </>
  );
}

function InfoModal({ title, text, onClose }) {
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.68)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        zIndex: 30,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "900px",
          maxHeight: "85vh",
          overflowY: "auto",
          background:
            "linear-gradient(to bottom, rgba(10,20,45,0.98), rgba(5,10,24,0.98))",
          border: "1px solid rgba(120,190,255,0.35)",
          borderRadius: "26px",
          boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
          padding: "28px",
          color: "white",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px",
            marginBottom: "18px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <div
              style={{
                color: "#8fdcff",
                fontSize: "14px",
                fontWeight: "bold",
              }}
            >
              DETAYLI BİLGİ PANELİ
            </div>
            <h2
              style={{
                margin: "6px 0 0 0",
                fontSize: "clamp(26px, 5vw, 34px)",
              }}
            >
              {title}
            </h2>
          </div>

          <button
            onClick={onClose}
            style={{
              padding: "10px 14px",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.12)",
              background: "rgba(255,255,255,0.06)",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Kapat
          </button>
        </div>

        <div
          style={{
            whiteSpace: "pre-line",
            color: "#dbe8ff",
            lineHeight: "1.9",
            fontSize: "17px",
          }}
        >
          {text}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [infoModal, setInfoModal] = useState(null);
  const [notice, setNotice] = useState("");

  const [selectedMission, setSelectedMission] = useState(1);
  const [unlockedMissions, setUnlockedMissions] = useState([1]);
  const [missionState, setMissionState] = useState(buildDefaultMissionState);
  const [missionQuestions, setMissionQuestions] = useState(buildRandomQuestionSets);

  const activeMission = useMemo(
    () => MISSIONS.find((mission) => mission.id === selectedMission),
    [selectedMission]
  );

  const activeState = missionState[selectedMission];
  const activeQuestion = missionQuestions[selectedMission];
  const isLaunchMission = activeMission?.type === "launch";

  const currentStage = useMemo(() => {
    if (isLaunchMission) return "launch";
    if (!activeState.storyCompleted) return "story";
    if (!activeState.videoCompleted) return "video";
    if (!activeState.quizPassed) return "quiz";
    return "done";
  }, [activeState, isLaunchMission]);

  const getMissionProgress = (missionId) => {
    const mission = MISSIONS.find((item) => item.id === missionId);
    const state = missionState[missionId];

    if (!mission || !state) return 0;
    if (mission.type === "launch") {
      return unlockedMissions.includes(missionId) ? 100 : 0;
    }

    const totalSteps = mission.storyPages.length + 2;
    const storyDone = state.storyCompleted
      ? mission.storyPages.length
      : state.storyIndex + 1;
    const videoDone = state.videoCompleted ? 1 : 0;
    const quizDone = state.quizPassed ? 1 : 0;

    const completed = storyDone + videoDone + quizDone;
    return Math.min(100, Math.round((completed / totalSteps) * 100));
  };

  const currentProgress = getMissionProgress(selectedMission);

  const handleMissionSelect = (missionId) => {
    if (unlockedMissions.includes(missionId)) {
      setSelectedMission(missionId);
    }
  };

  const handleNextStory = () => {
    if (isLaunchMission) return;

    if (activeState.storyIndex < activeMission.storyPages.length - 1) {
      setMissionState((prev) => ({
        ...prev,
        [selectedMission]: {
          ...prev[selectedMission],
          storyIndex: prev[selectedMission].storyIndex + 1,
        },
      }));
      return;
    }

    setMissionState((prev) => ({
      ...prev,
      [selectedMission]: {
        ...prev[selectedMission],
        storyCompleted: true,
      },
    }));
  };

  const handleVideoFinished = (missionId) => {
    const mission = MISSIONS.find((item) => item.id === missionId);
    if (!mission || mission.type === "launch") return;

    setMissionState((prev) => ({
      ...prev,
      [missionId]: {
        ...prev[missionId],
        videoCompleted: true,
      },
    }));

    setNotice("Video tamamlandı. Şimdi alttaki soruyu çöz.");
  };

  const handleAnswerQuestion = (optionIndex) => {
    if (!activeQuestion) return;

    if (optionIndex === activeQuestion.correctIndex) {
      setMissionState((prev) => ({
        ...prev,
        [selectedMission]: {
          ...prev[selectedMission],
          quizPassed: true,
        },
      }));

      const nextMissionId = selectedMission + 1;

      if (nextMissionId <= MISSIONS.length) {
        setUnlockedMissions((prev) =>
          prev.includes(nextMissionId) ? prev : [...prev, nextMissionId]
        );

        setNotice(`${activeMission.title} tamamlandı. Sonraki bölüm açıldı.`);

        setTimeout(() => {
          setSelectedMission(nextMissionId);
        }, 700);
      }

      return;
    }

    setNotice("Yanlış cevap. Daha dikkatli oku ve bölümü baştan tekrar et.");
    setMissionState((prev) => ({
      ...prev,
      [selectedMission]: {
        storyIndex: 0,
        storyCompleted: false,
        videoCompleted: false,
        quizPassed: false,
      },
    }));
  };

  const handleResetMissions = () => {
    setMissionState(buildDefaultMissionState());
    setMissionQuestions(buildRandomQuestionSets());
    setUnlockedMissions([1]);
    setSelectedMission(1);
    setNotice("Görevler sıfırlandı. Sorular yeniden değişti.");
  };

  const handleOpenProject = () => {
    if (!PROJECT_LINK || PROJECT_LINK.includes("BURAYA-KENDI-PROJE-LINKINI")) {
      alert("Önce PROJECT_LINK kısmına kendi proje linkini yapıştır kanka.");
      return;
    }

    window.open(PROJECT_LINK, "_blank", "noopener,noreferrer");
  };

  const handleSystemScan = () => {
    setNotice("Sistem taraması tamamlandı. Şimdilik her şey kontrol altında.");
  };

  const stageLabel = isLaunchMission
    ? "Ana projeye geçiş"
    : currentStage === "story"
    ? "Hikâye"
    : currentStage === "video"
    ? "Video"
    : currentStage === "quiz"
    ? "Tek soru"
    : "Tamamlandı";

  return page === "home" ? (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top, #10214f 0%, #050b1f 45%, #02040d 100%)",
        color: "white",
        fontFamily: "Arial, sans-serif",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <StarBackground />

      {infoModal === "station" && (
        <InfoModal
          title="Uzay İstasyonu"
          text={STATION_INFO}
          onClose={() => setInfoModal(null)}
        />
      )}

      {infoModal === "mars" && (
        <InfoModal
          title="Mars"
          text={MARS_INFO}
          onClose={() => setInfoModal(null)}
        />
      )}

      <div
        style={{
          width: "100%",
          maxWidth: "1300px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "40px",
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              display: "inline-block",
              padding: "8px 16px",
              borderRadius: "999px",
              background: "rgba(0, 183, 255, 0.10)",
              border: "1px solid rgba(0, 183, 255, 0.35)",
              color: "#89e1ff",
              marginBottom: "20px",
              fontWeight: "bold",
              fontSize: "14px",
            }}
          >
            SpaceR / Mission Control
          </div>

          <h1
            style={{
              fontSize: "clamp(38px, 8vw, 72px)",
              lineHeight: "1.05",
              margin: "0 0 18px 0",
              overflowWrap: "anywhere",
            }}
          >
            SpaceR
            <br />
            Mars Görev Sistemi
          </h1>

          <p
            style={{
              fontSize: "clamp(16px, 2.4vw, 20px)",
              lineHeight: "1.8",
              color: "#c8d4ff",
              maxWidth: "650px",
              marginBottom: "28px",
            }}
          >
            Uzay istasyonundan başlayan yolculukta hazırlıkları tamamla, uzayın
            bilinmezliğiyle yüzleş, Mars’a ulaş ve sistemi ayakta tut.
          </p>

          <button
            onClick={() => setPage("game")}
            style={{
              padding: "16px 30px",
              borderRadius: "14px",
              border: "none",
              cursor: "pointer",
              fontSize: "18px",
              fontWeight: "bold",
              color: "white",
              background: "linear-gradient(90deg, #00c6ff, #0072ff)",
              boxShadow: "0 10px 25px rgba(0,114,255,0.35)",
              width: "100%",
              maxWidth: "320px",
            }}
          >
            Sisteme Giriş Yap
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "22px",
            minWidth: 0,
          }}
        >
          <div
            onClick={() => setInfoModal("station")}
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.10)",
              borderRadius: "24px",
              padding: "22px",
              boxShadow: "0 20px 40px rgba(0,0,0,0.30)",
              cursor: "pointer",
              minWidth: 0,
            }}
          >
            <h2
              style={{
                textAlign: "center",
                marginBottom: "16px",
                fontSize: "clamp(24px, 4vw, 30px)",
              }}
            >
              Uzay İstasyonu
            </h2>
            <img
              src="/images/space-station.png"
              alt="Uzay İstasyonu"
              style={{
                width: "100%",
                height: "230px",
                objectFit: "contain",
              }}
            />
            <div
              style={{
                textAlign: "center",
                marginTop: "12px",
                color: "#8fdcff",
                fontWeight: "bold",
                fontSize: "14px",
              }}
            >
              Detaylı bilgi için tıkla
            </div>
          </div>

          <div
            onClick={() => setInfoModal("mars")}
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.10)",
              borderRadius: "24px",
              padding: "22px",
              boxShadow: "0 20px 40px rgba(0,0,0,0.30)",
              cursor: "pointer",
              minWidth: 0,
            }}
          >
            <h2
              style={{
                textAlign: "center",
                marginBottom: "16px",
                fontSize: "clamp(24px, 4vw, 30px)",
              }}
            >
              Mars
            </h2>
            <img
              src="/images/mars.png"
              alt="Mars"
              style={{
                width: "100%",
                height: "230px",
                objectFit: "contain",
              }}
            />
            <div
              style={{
                textAlign: "center",
                marginTop: "12px",
                color: "#8fdcff",
                fontWeight: "bold",
                fontSize: "14px",
              }}
            >
              Detaylı bilgi için tıkla
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom, #040814, #081226, #03060f)",
        color: "white",
        fontFamily: "Arial, sans-serif",
        padding: "20px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <StarBackground />

      <div style={{ position: "relative", zIndex: 1 }}>
        {notice && (
          <div
            style={{
              maxWidth: "1550px",
              margin: "0 auto 16px auto",
              padding: "14px 18px",
              borderRadius: "14px",
              background: "rgba(0, 198, 255, 0.12)",
              border: "1px solid rgba(0, 198, 255, 0.24)",
              color: "#d9f7ff",
              fontWeight: "bold",
            }}
          >
            {notice}
          </div>
        )}

        <div
          style={{
            maxWidth: "1550px",
            margin: "0 auto 20px auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "14px",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.10)",
            borderRadius: "18px",
            padding: "16px 22px",
          }}
        >
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: "14px", color: "#8ccfff" }}>SpaceR</div>
            <div
              style={{
                fontSize: "clamp(24px, 4vw, 28px)",
                fontWeight: "bold",
                overflowWrap: "anywhere",
              }}
            >
              Görev Kontrol Paneli
            </div>
          </div>

          <button
            onClick={() => setPage("home")}
            style={{
              padding: "12px 20px",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.12)",
              background: "rgba(255,255,255,0.06)",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
              width: "100%",
              maxWidth: "220px",
            }}
          >
            Girişe Dön
          </button>
        </div>

        <div
          style={{
            maxWidth: "1550px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          <div
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.10)",
              borderRadius: "20px",
              padding: "18px",
              height: "fit-content",
              minWidth: 0,
            }}
          >
            <h3
              style={{
                marginTop: 0,
                marginBottom: "14px",
                fontSize: "clamp(22px, 4vw, 24px)",
              }}
            >
              Bölümler
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {MISSIONS.map((mission) => {
                const isUnlocked = unlockedMissions.includes(mission.id);
                const isSelected = selectedMission === mission.id;
                const progress = getMissionProgress(mission.id);

                return (
                  <button
                    key={mission.id}
                    onClick={() => handleMissionSelect(mission.id)}
                    style={{
                      textAlign: "left",
                      padding: "14px",
                      borderRadius: "14px",
                      border: isSelected
                        ? "1px solid #32b9ff"
                        : "1px solid rgba(255,255,255,0.08)",
                      background: isUnlocked
                        ? isSelected
                          ? "rgba(0, 153, 255, 0.18)"
                          : "rgba(255,255,255,0.04)"
                        : "rgba(255,255,255,0.02)",
                      color: isUnlocked ? "white" : "#7f8aa8",
                      cursor: isUnlocked ? "pointer" : "not-allowed",
                      opacity: isUnlocked ? 1 : 0.6,
                      minWidth: 0,
                    }}
                  >
                    <div
                      style={{
                        fontWeight: "bold",
                        fontSize: "17px",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {mission.title} {!isUnlocked ? "🔒" : ""}
                    </div>
                    <div
                      style={{
                        fontSize: "13px",
                        color: "#b8c7ef",
                        marginTop: "4px",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {mission.type === "launch"
                        ? isUnlocked
                          ? "Ana projeye geçiş açık"
                          : "Final bölümü kilitli"
                        : `İlerleme: %${progress}`}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.10)",
              borderRadius: "20px",
              padding: "18px",
              minWidth: 0,
            }}
          >
            {!isLaunchMission ? (
              <>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "12px",
                    marginBottom: "14px",
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ color: "#8ccfff", fontSize: "14px" }}>AKTİF BÖLÜM</div>
                    <div
                      style={{
                        fontSize: "clamp(24px, 4vw, 32px)",
                        fontWeight: "bold",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {activeMission.title}
                    </div>
                  </div>

                  <div
                    style={{
                      padding: "8px 14px",
                      borderRadius: "999px",
                      background: "rgba(0,255,136,0.12)",
                      border: "1px solid rgba(0,255,136,0.25)",
                      color: "#8fffd0",
                      fontWeight: "bold",
                      fontSize: "14px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    %{currentProgress}
                  </div>
                </div>

                <div
                  style={{
                    width: "100%",
                    height: "14px",
                    background: "rgba(255,255,255,0.08)",
                    borderRadius: "999px",
                    overflow: "hidden",
                    marginBottom: "18px",
                  }}
                >
                  <div
                    style={{
                      width: `${currentProgress}%`,
                      height: "100%",
                      background: "linear-gradient(90deg, #00c6ff, #00ff99)",
                      transition: "0.3s",
                    }}
                  />
                </div>

                <img
                  src={activeMission.image}
                  alt={activeMission.title}
                  style={{
                    width: "100%",
                    height: "clamp(240px, 42vw, 430px)",
                    objectFit: "cover",
                    borderRadius: "18px",
                    display: "block",
                    marginBottom: "16px",
                  }}
                />

                <div
                  style={{
                    background: "rgba(0,0,0,0.20)",
                    borderRadius: "16px",
                    padding: "18px",
                    marginBottom: "14px",
                  }}
                >
                  {currentStage === "story" && (
                    <>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: "10px",
                          gap: "12px",
                          flexWrap: "wrap",
                        }}
                      >
                        <div style={{ fontSize: "14px", color: "#8ccfff", fontWeight: "bold" }}>
                          HİKÂYE BÖLÜMÜ
                        </div>
                        <div style={{ fontSize: "14px", color: "#ffd86b", fontWeight: "bold" }}>
                          Sayfa {activeState.storyIndex + 1} / {activeMission.storyPages.length}
                        </div>
                      </div>

                      <div
                        style={{
                          whiteSpace: "pre-line",
                          color: "#dbe8ff",
                          lineHeight: "1.85",
                          fontSize: "17px",
                          marginBottom: "16px",
                        }}
                      >
                        {activeMission.storyPages[activeState.storyIndex]}
                      </div>

                      <button
                        onClick={handleNextStory}
                        style={{
                          width: "100%",
                          padding: "14px",
                          borderRadius: "12px",
                          border: "none",
                          background: "linear-gradient(90deg, #8a5cff, #5b8dff)",
                          color: "white",
                          fontWeight: "bold",
                          cursor: "pointer",
                        }}
                      >
                        {activeState.storyIndex === activeMission.storyPages.length - 1
                          ? "Videoya Geç"
                          : "Devam Et"}
                      </button>
                    </>
                  )}

                  {currentStage === "video" && (
                    <>
                      <div
                        style={{
                          fontSize: "14px",
                          color: "#8ccfff",
                          fontWeight: "bold",
                          marginBottom: "10px",
                        }}
                      >
                        ÖNCE VİDEOYU İZLE
                      </div>

                      <div
                        style={{
                          color: "#dbe8ff",
                          lineHeight: "1.8",
                          fontSize: "16px",
                          marginBottom: "14px",
                        }}
                      >
                        Video bitince soru aynı alt panelde açılır.
                      </div>

                      <video
                        key={activeMission.id}
                        controls
                        poster={activeMission.image}
                        onEnded={() => handleVideoFinished(activeMission.id)}
                        style={{
                          width: "100%",
                          borderRadius: "14px",
                          marginBottom: "14px",
                          background: "#000",
                          display: "block",
                        }}
                      >
                        <source src={activeMission.videoSrc} type="video/mp4" />
                        Tarayıcı bu videoyu desteklemiyor.
                      </video>

                      <button
                        onClick={() => handleVideoFinished(activeMission.id)}
                        style={{
                          width: "100%",
                          padding: "14px",
                          borderRadius: "12px",
                          border: "1px solid rgba(255,255,255,0.12)",
                          background: "rgba(255,255,255,0.06)",
                          color: "white",
                          fontWeight: "bold",
                          cursor: "pointer",
                        }}
                      >
                        Test İçin Videoyu Tamamlandı Say
                      </button>
                    </>
                  )}

                  {currentStage === "quiz" && activeQuestion && (
                    <>
                      <div
                        style={{
                          fontSize: "14px",
                          color: "#8ccfff",
                          fontWeight: "bold",
                          marginBottom: "10px",
                        }}
                      >
                        TEK SORU
                      </div>

                      <div
                        style={{
                          color: "#ffd86b",
                          fontWeight: "bold",
                          marginBottom: "12px",
                          fontSize: "14px",
                        }}
                      >
                        Bu bölüm için hikâyeye bağlı rastgele soru
                      </div>

                      <div
                        style={{
                          color: "#ffffff",
                          lineHeight: "1.8",
                          fontSize: "18px",
                          marginBottom: "18px",
                        }}
                      >
                        {activeQuestion.prompt}
                      </div>

                      <div style={{ display: "grid", gap: "10px" }}>
                        {activeQuestion.options.map((option, index) => (
                          <button
                            key={option}
                            onClick={() => handleAnswerQuestion(index)}
                            style={{
                              width: "100%",
                              textAlign: "left",
                              padding: "14px",
                              borderRadius: "12px",
                              border: "1px solid rgba(255,255,255,0.12)",
                              background: "rgba(255,255,255,0.05)",
                              color: "white",
                              fontWeight: "bold",
                              cursor: "pointer",
                            }}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </>
                  )}

                  {currentStage === "done" && (
                    <div
                      style={{
                        padding: "16px",
                        borderRadius: "14px",
                        background: "rgba(0,255,136,0.08)",
                        border: "1px solid rgba(0,255,136,0.20)",
                        color: "#cffff0",
                        fontWeight: "bold",
                        textAlign: "center",
                      }}
                    >
                      Bölüm tamamlandı. Sonraki bölüme geçiliyor...
                    </div>
                  )}
                </div>

                <div
                  style={{
                    background: "rgba(0,0,0,0.16)",
                    borderRadius: "16px",
                    padding: "16px",
                    color: "#dbe8ff",
                    lineHeight: "1.8",
                  }}
                >
                  <div style={{ color: "#8ccfff", fontWeight: "bold", marginBottom: "8px" }}>
                    BÖLÜM ÖZETİ
                  </div>
                  {activeMission.summary}
                </div>
              </>
            ) : (
              <>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "12px",
                    marginBottom: "14px",
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ color: "#8ccfff", fontSize: "14px" }}>ÖZEL BÖLÜM</div>
                    <div
                      style={{
                        fontSize: "clamp(24px, 4vw, 32px)",
                        fontWeight: "bold",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {activeMission.title}
                    </div>
                  </div>

                  <div
                    style={{
                      padding: "8px 14px",
                      borderRadius: "999px",
                      background: "rgba(255, 196, 0, 0.12)",
                      border: "1px solid rgba(255, 196, 0, 0.25)",
                      color: "#ffd86b",
                      fontWeight: "bold",
                      fontSize: "14px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    FİNAL
                  </div>
                </div>

                <div
                  style={{
                    position: "relative",
                    minHeight: "clamp(320px, 50vw, 430px)",
                    borderRadius: "20px",
                    overflow: "hidden",
                    marginBottom: "16px",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      backgroundImage: `url(${activeMission.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      opacity: 0.3,
                      transform: "scale(1.05)",
                    }}
                  />

                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to bottom, rgba(3,8,20,0.55), rgba(3,8,20,0.85))",
                    }}
                  />

                  <div
                    style={{
                      position: "relative",
                      zIndex: 1,
                      minHeight: "clamp(320px, 50vw, 430px)",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      padding: "30px",
                    }}
                  >
                    <h2
                      style={{
                        fontSize: "clamp(30px, 6vw, 46px)",
                        marginBottom: "12px",
                      }}
                    >
                      Ana Projeye Geçiş
                    </h2>

                    <p
                      style={{
                        maxWidth: "720px",
                        color: "#d5e0ff",
                        lineHeight: "1.8",
                        fontSize: "clamp(16px, 2.8vw, 18px)",
                        marginBottom: "24px",
                      }}
                    >
                      Tüm bölümler tamamlandı. Artık SpaceR ana sistemine geçebilir ve
                      gerçek proje ekranını başlatabilirsin.
                    </p>

                    <button
                      onClick={handleOpenProject}
                      style={{
                        padding: "16px 34px",
                        borderRadius: "14px",
                        border: "none",
                        background: "linear-gradient(90deg, #00c6ff, #0072ff)",
                        color: "white",
                        fontSize: "18px",
                        fontWeight: "bold",
                        cursor: "pointer",
                        boxShadow: "0 10px 25px rgba(0,114,255,0.35)",
                        width: "100%",
                        maxWidth: "280px",
                      }}
                    >
                      Oyuna Başla
                    </button>
                  </div>
                </div>

                <div
                  style={{
                    background: "rgba(0,0,0,0.16)",
                    borderRadius: "16px",
                    padding: "16px",
                    color: "#dbe8ff",
                    lineHeight: "1.8",
                  }}
                >
                  <div style={{ color: "#8ccfff", fontWeight: "bold", marginBottom: "8px" }}>
                    BÖLÜM ÖZETİ
                  </div>
                  {activeMission.summary}
                </div>
              </>
            )}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              minWidth: 0,
            }}
          >
            <div
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.10)",
                borderRadius: "20px",
                padding: "18px",
              }}
            >
              <h3
                style={{
                  marginTop: 0,
                  fontSize: "clamp(20px, 4vw, 22px)",
                }}
              >
                Durum
              </h3>
              <p style={{ color: "#c4d2f5", lineHeight: "1.7" }}>
                Akış çalışıyor: hikâye → video → 1 soru. Soru, hikâyedeki bilgiye göre gelir
                ve fotoğrafın altındaki aynı panelde açılır.
              </p>
            </div>

            <div
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.10)",
                borderRadius: "20px",
                padding: "18px",
              }}
            >
              <h3
                style={{
                  marginTop: 0,
                  fontSize: "clamp(20px, 4vw, 22px)",
                }}
              >
                Bölüm İçeriği
              </h3>
              <div style={{ color: "#d3ddfa", lineHeight: "2" }}>
                <div>• Aktif Aşama: {stageLabel}</div>
                <div>• Genel İlerleme: %{currentProgress}</div>
                <div>
                  • Soru Modu: {isLaunchMission ? "Yok" : "Her bölüm için 1 rastgele soru"}
                </div>
              </div>
            </div>

            <div
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.10)",
                borderRadius: "20px",
                padding: "18px",
              }}
            >
              <h3
                style={{
                  marginTop: 0,
                  fontSize: "clamp(20px, 4vw, 22px)",
                }}
              >
                Hızlı İşlem
              </h3>

              <button
                onClick={handleSystemScan}
                style={{
                  width: "100%",
                  padding: "14px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.12)",
                  background: "rgba(255,255,255,0.05)",
                  color: "white",
                  fontWeight: "bold",
                  cursor: "pointer",
                  marginBottom: "10px",
                }}
              >
                Sistem Taraması
              </button>

              <button
                onClick={handleResetMissions}
                style={{
                  width: "100%",
                  padding: "14px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.12)",
                  background: "rgba(255, 80, 80, 0.12)",
                  color: "white",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                Görevleri Sıfırla
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}