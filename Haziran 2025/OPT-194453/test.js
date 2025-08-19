/* OPT-194453 START */
Insider.__external.buildKvkkPopupOpt194453 = (variationId) => {
    'use strict';

    const self = {};
    const classes = {
        kvkkOverlay: `ins-kvkk-popup-overlay-${ variationId }`,
        kvkk: `ins-kvkk-popup-${ variationId }`,
        kvkkHeader: `ins-kvkk-popup-header-${ variationId }`,
        kvkkTitle: `ins-kvkk-popup-title-${ variationId }`,
        kvkkClose: `ins-kvkk-popup-close-${ variationId }`,
        kvkkContent: `ins-kvkk-popup-content-${ variationId }`,
        style: `ins-kvkk-popup-style-${ variationId }`,
        hide: `ins-custom-hide-${ variationId }`,
        kvkkContentTitle: `ins-kvkk-popup-content-title-${ variationId }`,
        kvkkContentText: `ins-kvkk-popup-content-text-${ variationId }`,
        kvkkList: `ins-kvkk-popup-custom-list-${ variationId }`,
        kvkkListContent: `ins-kvkk-popup-list-content-${ variationId }`,
        elektronikOverlay: `ins-electronic-popup-overlay-${ variationId }`,
        elektronik: `ins-elektronik-popup-${ variationId }`,
        elektronikHeader: `ins-elektronik-popup-header-${ variationId }`,
        elektronikTitle: `ins-elektronik-popup-title-${ variationId }`,
        elektronikClose: `ins-electronic-popup-close-${ variationId }`,
        elektronikContent: `ins-elektronik-popup-content-${ variationId }`,
        elektronikContentTitle: `ins-elektronik-popup-content-title-${ variationId }`,
        elektronikContentText: `ins-elektronik-popup-content-text-${ variationId }`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {});

    const config = {
        intro: 'Değerli Müşterilerimiz ve Ziyaretçilerimiz; Honda Türkiye A.Ş. ("Honda", "Veri Sorumlusu") olarak 6698 sayılı "Kişisel Verilerin Korunması Kanunu" kapsamında, uygulamalarımız ve haklarınız ile ilgili sizleri bilgilendirmek isteriz.',
        section1: {
            title: '1-Kişisel Verileriniz ve İşlenme Amaçları',
            content: 'Tarafınıza ait kişisel bilgiler, web sitemizi ziyaretiniz, Test sürüşleri, servis randevuları, fuarlar ve diğer aktivitelerde doldurduğunuz formlar, üyelikleriniz, Şirketimizden, bayilerimiz veya yetkili servislerimizden ürün veya hizmet satın almanız, telefon veya e-posta yazışmalarındaki paylaşımlarınız, iş yerimizi ziyaretiniz gibi kaynaklardan fiziksel ve elektronik ortamlarda doğrudan sizlerden toplanmaktadır. Honda\'dan mal veya hizmet satın almanız veya bir başka surette ticari veya hukuki ilişkiye girmeniz durumunda bu verilerinizden, kimlik bilgileri (Ad, Soyad, TC Kimlik Numarası, Cinsiyet, Doğum Tarihi, IP Adresi) başta olmak üzere, iletişim verileriniz (e-mail adresi, adres ve telefon bilgileri,), Honda faaliyet alanı kapsamında araç, plaka, şasi ve motor numarası bilgileri, ruhsat bilgileri, ödeme bilgileri ve görsel ve işitsel verileriniz, Honda tarafından, Kanun\'un 5. Maddesi 2. Fıkrasında belirtilen hukuka uygunluk sebepleri çerçevesinde, sözleşmenin kurulması ve ifası, bir hakkın tesisi ve meşru menfaatlerimiz kapsamında işlenecektir.',
            content2: 'Yukarıda belirtilen kişisel verileriniz, mal / hizmet satış süreçlerinin, satış sonrası destek hizmetlerinin, üretim ve operasyon süreçlerinin yürütülmesi, finans ve muhasebe işlerinin yürütülmesi, firma / ürün / hizmetlere bağlılık süreçlerinin yürütülmesi, müşteri ilişkileri yönetimi süreçlerinin yürütülmesi, müşteri memnuniyetine yönelik aktivitelerin yürütülmesi, pazarlama analiz çalışmalarının yürütülmesi, reklam / kampanya / promosyon süreçlerinin yürütülmesi, yetkili kişi, kurum ve kuruluşlara bilgi verilmesi, talep / şikayetlerin takibi, faaliyetlerin mevzuata uygun yürütülmesi, yasal yükümlülüklerin yerine getirilmesi, iletişim ve bilgi güvenliği faaliyetlerinin yürütülmesi amaçlarıyla işlenmektedir.',
        },
        section2: {
            title: '2-Kişisel Verilerinizin İşlenmesinde Rıza',
            content: 'Yine Honda tarafından sunulan ürün ve hizmetlerimizden sorunsuz olarak yararlanabilmeniz, ürün ve hizmet çeşitliliğimizin geliştirilebilmesi ve zaman zaman sizin için "en iyi hizmet en iyi ürün" prensibi ile hizmet sağlanabilmesi amacıyla eğitim verisi, meslek verisi, Honda bayi ve yetkili servisleri tarafından sunulan her türlü ürün ve hizmete ilişkin kullanım alışkanlığı, tercih, zevk ve beğenilerinizi ifade eden kişisel verileriniz ise, rızanız alınmak suretiyle işlenebilecektir.',
            content2: 'Yukarıda ifade edilen ve Kanun\'un 5/2. Maddesi\' ndeki veri işleme gerekçelerinden birine girmeyen kişisel verileriniz için yasal zorunluluk gereği izninizi talep edeceğimiz durumlarda, web sitemizde kişisel verilerinizin talep edildiği alanlarda veya elektronik formlarda yer alan izin kutucuklarının işaretlenmesi ve onaylanması suretiyle, bayilerimizde ve yetkili servislerimizde ise uygulaması varsa yazılı imzalı izin ile birlikte aynı hukuki nitelik ve değerde olmak üzere elektronik ortamda da izin verebilirsiniz. Honda tarafından sizlere yönelik sağlanacak ürün ve hizmet avantajlarından yaralanma ve haberdar olma iradenizi ortaya koyarak tarafınızla reklam, satış, pazarlama, anket ve benzer amaçlı her türlü ticari elektronik iletişim yapılması amacıyla da ayrıca ticari elektronik iletişim izniniz talep edilmektedir. Elektronik ortamda bilginize sunulan işbu elektronik iletişim izni ve kişisel verilerin işlenmesine dair aydınlatma metnini değerlendirdikten sonra uygun bulmuş iseniz, üyelik veya ilgili elektronik formun altında bulunan onay kutucuklarını ayrı ayrı işaretleyerek "gönder" tuşuna basmanız durumunda izin/onay işleminiz tamamlanmış olacaktır. İzinlerinizi geri almak için her zaman Honda\'ya başvurabilirsiniz.',
        },
        section3: {
            title: '3-Kişisel Verilerinizin Paylaşımı',
            content: 'Honda tarafından işlenen kişisel verileriniz, yukarıda sayılan veri işleme amaçlarıyla aynı çerçevede ve sizlere sağlanan ürün ve hizmetlerin yönetimi için; mevzuatta belirlenen güvenlik ve gizlilik esasları uyarınca yeterli ve etkili önlemler alınmak kaydıyla, ürün veya hizmet aldığınız yetkili bayi ve yetkili servisler ve iş ortakları, tedarikçiler, servis sağlayıcıları ile bu verileri talep etmeye yetkili olan kamu kurum veya kuruluşları ile paylaşılabilecektir.',
        },
        section4: {
            title: '4-Kanun Kapsamındaki Haklarınız',
            content: 'İlgili Kişiler olarak, haklarınıza ilişkin taleplerinizi www.honda.com.tr KVKK_başvuru_formu adresinden kamuoyu ile paylaşılmış olan başvuru formu veya mevzuata uygun benzer bir içeriğe sahip bir belge ile yazılı olarak veya kayıtlı elektronik posta (KEP) adresi, güvenli elektronik imza, mobil imza ya da ilgili kişi tarafından Honda\'ya daha önce bildirilen ve Honda\'nın sisteminde kayıtlı bulunan elektronik posta adresini kullanmak suretiyle kimliğiniz teyit edilebilir bir biçimde Honda\'ya iletmeniz durumunda Honda talebin niteliğine göre talebi en kısa sürede ve en geç otuz gün içinde ücretsiz olarak sonuçlandıracaktır. Ancak işlemin ayrıca bir maliyet gerektirmesi hâlinde, Honda tarafından <br><br><br> Kişisel Verileri Koruma Kurulu\'nca belirlenen tarifedeki ücret alınacaktır. Bu kapsamda ilgili kişiler;<br>',
            rights: [
                '-Kişisel veri işlenip işlenmediğini öğrenme',
                '-Kişisel verileri işlenmişse buna ilişkin bilgi talep etme',
                '-Kişisel verilerin işlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme',
                '-Yurt içinde veya yurt dışında kişisel verilerin aktarıldığı üçüncü kişileri bilme',
                '-Kişisel verilerin eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini isteme',
                '-6698 sayılı Kanun ve ilgili diğer kanun hükümlerine uygun olarak işlenmiş olmasına rağmen, işlenmesini gerektiren sebeplerin ortadan kalkması hâlinde kişisel verilerin silinmesini veya yok edilmesini isteme',
                '-İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle kişinin kendisi aleyhine bir sonucun ortaya çıkmasına itiraz etme',
                '-Kişisel verilerin kanuna aykırı olarak işlenmesi sebebiyle zarara uğraması hâlinde zararın giderilmesini talep etme haklarına sahiptir.',
                'Saygılarımızla'
            ]
        },
        kvkkLink: 'www.honda.com.tr/KVKK_Politika_Dökümanı',
        policy: 'Kişisel verilerinizin korunma ve işlenme esasları ile ilgili kapsamlı bilgi için aşağıda linki verilen Kişisel Verilerin Korunması ve İşlenmesi Politikası\'nı inceleyebilirsiniz.',
        address: 'Honda TÜRKİYE A.Ş (Veri Sorumlusu)<br><br>Şekerpınar mah. Yanyol sok No:1 41420 Çayırova – Kocaeli<br><br>Mersis No : 0068006505800019',
        links: 'www.honda.com.tr, htr.legal@honda-eu.com, <strong>www.honda.com.tr/KVKK_başvuru_formu</strong>',
        popupTitle: 'KVKK İZNİ',
        contact: 'İletişim ve başvuru için',
        elektronikIletiTitle: 'ELEKTRONİK TİCARİ İLETİŞİM İZNİ',
        elektronikIletiContent: 'İş bu metin HONDA TÜRKİYE A.Ş. tarafından, ilgili kişinin talebi üzerine, elektronik posta veya SMS yoluyla, reklam-tanıtım ve kampanyalar içeren e-bültenlerin ilgili kişinin GSM hattına ve e-posta adresine gönderilmesi hususunda bilgilendirme içermektedir.',
        elektronikIletiContent2: 'Tarafınıza REKLAM, KAMPANYA, TANITIM İÇERİKLİ elektronik ticari ileti gönderilmesi için elektronik posta adresiniz ve GSM numaranızdan ( birlikte veya ayrı ayrı olması talebiniz bağlıdır) ibaret verinizin işlenmesi gerekmektedir. Bu kapsamda tarafınızdan başkaca kişisel veri talep edilmemektedir. Detaylar web sitemizdeki Kişisel veri işleme politikamızda ve aydınlatma metnimizde mevcuttur. E-posta adresinizi ve/veya gsm numaranızı ilgili alana yazdıktan sonra işbu elektronik ticari iletimine dair açıklamayı kabul ederek gönder tuşuna basmanız durumunda tarafınıza, Honda ve yetkili bayileri tarafından, şirketimize ait kampanyaların, indirimlerin, promosyonların ve ürünlerin tanıtıldığı ticari elektronik iletiler gönderilebilecektir. Dilediğiniz zaman, hiçbir gerekçe belirtmeksizin e-bülten almayı reddetme hakkına sahipsiniz.',
        elektronikIletiContent3: 'İşleminiz tamamlandığında belirttiğiniz cep telefonuna/e-posta adresinize onayınızın alındığına dair bir ileti göndereceğiz. İstediğiniz her zaman ve hiçbir gerekçe göstermeksizin, gerek söz konusu iletide, gerek yukarıda belirtilen işlemi (ret) yaparak "ticari elektronik iletişimi" durdurabilirsiniz (kanunlar gereği mümkün veya yapılmakla yükümlü olunan iletişimler devam eder). Ret bildiriminizi kolay ve ücretsiz olarak e- posta- tarafınıza gönderilen SMS sonundaki açıklamaya uygun olarak red beyanı veya tarafınıza gönderilecek e-posta içerisinde yer alan "Üyelikten ayrılmak istiyorsanız tıklayınız" bağlantısına tıklayarak yapabilirsiniz. Ret talebinizin şirketimize ulaşmasını müteakip 3 (üç) iş günü içerisinde elektronik ileti gönderimi durdurulacaktır.',
    };

    self.init = () => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.resetPopup();
            self.buildCSS();
            self.setKvkkPopup();
            self.setElektronikIletiPopup();
        }
    };

    self.resetPopup = () => {
        const { kvkkOverlay, style } = selectors;

        Insider.dom(`${ kvkkOverlay }, ${ style }, ${ kvkkOverlay }`).remove();
    };

    self.buildCSS = () => {
        const { kvkkOverlay, kvkk, kvkkHeader, kvkkTitle, kvkkClose, kvkkContent, hide,
            kvkkContentText, kvkkContentTitle, kvkkList, kvkkListContent, elektronikOverlay, elektronik,
            elektronikHeader, elektronikTitle, elektronikClose, elektronikContent, elektronikContentText,
            elektronikContentTitle } = selectors;

        const customStyle =
        `${ kvkkOverlay }, ${ elektronikOverlay } {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: flex-start;
            justify-content: center;
            z-index: 9999;
            padding-top: 10vh;
            overflow-y: auto;
        }
        ${ hide } {
            display: none !important;
        }
        ${ kvkk }, ${ elektronik } {
            background: white;
            width: 80%;
            max-width: 800px;
            border-radius: 8px;
            padding: 20px;
            position: relative;
            margin-bottom: 20vh;
        }
        ${ kvkkHeader }, ${ elektronikHeader } {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            padding-bottom: 10px;
        }
        ${ kvkkTitle }, ${ elektronikTitle } {
            font-size: 24px;
            line-height: 29px;
            letter-spacing: -.7px;
            font-family: Montserrat-SemiBold;
            padding: 20px 0px;
        }
        ${ kvkkContentTitle }, ${ elektronikContentTitle } {
            font-size: 16px;
            line-height: 24px;
            letter-spacing: -.7px;
            font-family: Montserrat-SemiBold;
            padding: 20px 0px;
        }
        ${ kvkkClose }, ${ elektronikClose } {
            background: #d6d6d6;
            border: none;
            font-size: 17px;
            cursor: pointer;
            padding: 5px;
            border-radius: 50%;
            width: 30px;
            height: 30px;
            justify-content: center;
            display: flex;
            color: white;
        }
        ${ kvkkContentText }, ${ elektronikContentText } {
            font-size: 14px;
            line-height: 1.5;
            font-family: Montserrat-Regular;
            padding-top: 10px;
        }
        ${ kvkkContent }, ${ elektronikContent } {
            font-size: 14px;
            line-height: 1.5;
            font-family: Montserrat-Regular;
        }
        ${ kvkkList } {
            gap: 10px;
        }
        ${ kvkkListContent } {
            margin-top: 15px;
        }

        @media screen and (max-width: 768px) and (orientation: portrait) {
            ${ kvkk }, ${ elektronik } {
                width: 100%;
                max-width: 100%;
                border-radius: 0;
                margin: 0;
                height: 100vh;
                overflow-y: auto;
            }
            ${ kvkkOverlay }, ${ elektronikOverlay } {
                padding-top: 0;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.setKvkkPopup = () => {
        const { kvkkOverlay, kvkk, kvkkHeader, kvkkTitle: kvkkTitleClass, kvkkClose, kvkkContent,
            kvkkContentTitle, kvkkContentText, kvkkList, kvkkListContent, hide } = classes;
        const { popupTitle, intro, section1, section2, section3, section4, policy, kvkkLink, address, links,
            contact } = config;

        const popupHTML = `
            <div class="${ kvkkOverlay } ${ hide }">
                <div class="${ kvkk }">
                    <div class="${ kvkkHeader }">
                        <div class="${ kvkkTitleClass }">${ popupTitle }</div>
                        <div class="${ kvkkClose }">X</div>
                    </div>
                    <p class="${ kvkkContent }">${ intro }</p>

                    <div class="${ kvkkContent }">
                        <div class="${ kvkkContentTitle }">${ section1.title }</div>
                        <p class="${ kvkkContentText }">${ section1.content }</p>
                        <p class="${ kvkkContentText }">${ section1.content2 }</p>
                    </div>
                    <div class="${ kvkkContent }">
                        <div class="${ kvkkContentTitle }">${ section2.title }</div>
                        <p class="${ kvkkContentText }">${ section2.content }</p>
                        <p class="${ kvkkContentText }">${ section2.content2 }</p>
                    </div>
                    <div class="${ kvkkContent }">
                        <div class="${ kvkkContentTitle }">${ section3.title }</div>
                        <p class="${ kvkkContentText }">${ section3.content }</p>
                    </div>
                    <div class="${ kvkkContent }">
                        <div class="${ kvkkContentTitle }">${ section4.title }</div>
                        <p class="${ kvkkContentText }">${ section4.content }</p>
                        <ul class="${ kvkkList }">
                            ${ section4.rights.map((right) => `<li class="${ kvkkListContent }">${ right }</li>`).join('') }
                        </ul>
                    </div>
                    <div class="${ kvkkContent }">
                        <div class="${ kvkkContentText }">${ policy }</div>
                        <div class="${ kvkkContentTitle }">${ kvkkLink }</div>
                        <div class="${ kvkkContentText }">${ contact }</div>
                        <div class="${ kvkkContentText }">${ links }</div>
                        <div class="${ kvkkContentText }">${ address }</div>
                    </div>
                </div>
            </div>
        `;

        Insider.dom(popupHTML).appendTo('body');
    };

    self.setElektronikIletiPopup = () => {
        const { elektronikOverlay, elektronik, elektronikHeader, elektronikTitle: elektronikTitleClass,
            elektronikClose, elektronikContent, elektronikContentText, hide } = classes;
        const { elektronikIletiTitle, elektronikIletiContent, elektronikIletiContent2,
            elektronikIletiContent3 } = config;

        const elektronikHTML = `
            <div class="${ elektronikOverlay } ${ hide }">
                <div class="${ elektronik }">
                    <div class="${ elektronikHeader }">
                        <div class="${ elektronikTitleClass }">${ elektronikIletiTitle }</div>
                        <div class="${ elektronikClose }">X</div>
                    </div>
                    <div class="${ elektronikContent }">
                        <p class="${ elektronikContentText }">${ elektronikIletiContent }</p>
                        <p class="${ elektronikContentText }">${ elektronikIletiContent2 }</p>
                        <p class="${ elektronikContentText }">${ elektronikIletiContent3 }</p>
                    </div>
                </div>
            </div>
        `;

        Insider.dom(elektronikHTML).appendTo('body');
    };

    self.init();
};

true;
/* OPT-194453 END */