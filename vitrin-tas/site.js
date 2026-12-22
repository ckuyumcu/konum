/* KONUMOS · Natursteinkollektion Dağyaka — lokale, netzwerkfreie Logik.
   Läuft vollständig offline (file://). Keine Requests, kein Tracking, kein CDN. */
(function () {
  'use strict';

  /* ---------- 1 · Sprachen ---------- */
  // Deutsch ist der HTML-Quelltext und wird beim Umschalten aus dem Snapshot restauriert.
  var I18N = {
    de: {
      sumDesigns: 'Ausgewählte Entwürfe', sumType: 'Projektart', sumPlace: 'Standort oder Umgebung',
      sumText: 'Projektnotiz', sumNone: 'Kein Entwurf ausgewählt',
      typeLabels: { architektur: 'Architektur', hotel: 'Boutique-Hotel', landschaft: 'Landschaft', wassergarten: 'Wassergarten', anderes: 'Anderes' },
      designLabels: { kiyi: 'Kıyı', akis: 'Akış', sarmal: 'Sarmal', edition: 'Special Edition' }
    },
    en: {
      objectHeading: "Nine designs in natural stone",
      objectIntro: "Digital design studies for the table, shelf and courtyard. Dimensions are approximate and refer to the stone bodies. The images are shown at different scales.",
      objectBrief: "Add to project brief",
      objectContact: "Contact Su Grup",
      objectType0: "Table sculpture in grey marble",
      objectBody0: "An angled, honed face reveals the veining.",
      objectAlt0: "Damar Kesiti · Table sculpture in grey marble",
      objectType1: "Shallow water bowl in pale travertine",
      objectBody1: "A wide hollow is designed for still water in a courtyard. Stone suitability is assessed for the site.",
      objectAlt1: "Su Gözü · Shallow water bowl in pale travertine",
      objectType2: "Bookend in dark basalt",
      objectBody2: "Two openings cut through the body. The flat side is designed to support the last book on the shelf.",
      objectAlt2: "Aralık · Bookend in dark basalt",
      objectType3: "Card holder in cherry-red marble",
      objectBody3: "A narrow slot holds a place card or a small menu.",
      objectAlt3: "Kavis · Card holder in cherry-red marble",
      objectType4: "Twin planter in pale travertine",
      objectBody4: "Two planting pockets share a low body. Drainage and suitability for outdoor use need checking on a sample.",
      objectAlt4: "İkiz İz · Twin planter in pale travertine",
      objectType5: "Doorstop in andesite",
      objectBody5: "An arched body has an opening for a handhold. Grip on the floor and contact with the door need testing on a sample.",
      objectAlt5: "Eşik · Doorstop in andesite",
      objectType6: "Bud vase in dark green marble",
      objectBody6: "A removable glass tube is designed for a single stem. The dimensions refer to the stone body.",
      objectAlt6: "Tomurcuk · Bud vase in dark green marble",
      objectType7: "Soap dish in pale grey marble",
      objectBody7: "Open-ended grooves point towards the basin. Drainage and stability need testing on a sample.",
      objectAlt7: "Dere · Soap dish in pale grey marble",
      objectType8: "Display plinth in sand-coloured marble",
      objectBody8: "A low slab on two feet lifts a display object off the ground. Load capacity needs testing on a sample.",
      objectAlt8: "Ada · Display plinth in sand-coloured marble",
      _description: "Explore nine natural stone object designs for tables, shelves and courtyards, alongside three variations on one stone.",
      brandAlt: "Konumos",
      statusAria: "Design status",
      mainNavAria: "Main navigation",
      brandAria: "Konumos home",
      _title: "KONUMOS · Dağyaka natural stone collection",
      skip: 'Skip to content',
      navToggleAria: 'Open menu',
      closeAria: 'Close',
      nav1: 'Collection', nav2: 'Design', nav3: 'Process', nav4: 'Special Edition',
      nav5: 'Delivery', nav6: 'Dağyaka', nav7: "Project brief",
      heroEyebrow: "Konumos · Dağyaka natural stone collection",
      heroTitle: "Each stone sets the shape.",
      heroLede: "Natural stone designs for courtyards, hotel gardens and water features. For each project, we select the stone with you and record its dimensions and weight.",
      heroAlt: "A low stone with a pale vein beside a bench in the digital courtyard model.",
      heroCap: "Digital courtyard view · Design visualisation",
      chipDraft: 'Design study · Not in stock',
      chipProject: "Stone selected for each project",
      heroCta1: 'View the nine designs', heroCta2: "Create a project brief",
      heroExplore: 'One stone study in three variations',
      designsAria: 'The three designs',
      heroDims: 'Kıyı · Model dimensions ≈ 800 × 450 × 300 mm',
      heroImgNote: 'Image: design visualisation',
      heroDesignLink: 'View the design',
      colEyebrow: 'Collection',
      colTitle: "One stone, three designs",
      colLede: "Three designs start with the same digital stone model. Kıyı preserves its natural surface, Akış follows the slope and Sarmal traces a shallow spiral in the stone.",
      kiyiAlt: "Front view of Kıyı. A low, asymmetrical stone with a rough face.",
      kiyiName: 'Kıyı',
      kiyiText: "A low, asymmetrical outline and two rough faces give Kıyı its shape. A pale vein runs across the stone.",
      akisAlt: "Front view of Akış. The design shows a single water outlet on the upper face.",
      akisName: 'Akış',
      akisText: "A single outlet sits on the upper face. The design lets water follow the natural slope towards an optional separate basin.",
      sarmalAlt: "Front view of Sarmal, with a shallow spiral on the upper face.",
      sarmalName: 'Sarmal',
      sarmalText: "A shallow spiral follows the curve of a seashell. The motif is an original drawing rather than a fossil impression.",
      cardLink: 'View the design',
      detEyebrow: "Design views",
      detTitle: "Two views of KN-DEMO-01",
      detLede: "The front and side views show the Kıyı design. The dimensions describe the digital model. The weight is established when the chosen stone is weighed.",
      detFrontAlt: "Front view of Kıyı, showing the low, irregular top edge of model KN-DEMO-01.",
      detSideAlt: "Side view of Kıyı, showing the shallow profile of model KN-DEMO-01.",
      detFrontCap: "Front view", detSideCap: "Side view",
      specDimL: "Model dimensions", specDimV: '≈ 800 × 450 × 300 mm',
      specWeightL: "Target weight", specWeightV: "100–160 kg (design target)",
      specFormL: "Base form", specFormV: "Low, asymmetrical monolith",
      specStatusL: 'Status',
      avluAlt: "Digital study of a low stone beside a courtyard bench.",
      avluChip: "Courtyard design study",
      avluCap: "The bench gives a sense of how the stone might sit in a courtyard.",
      howEyebrow: "Project process", howTitle: "From stone selection to production",
      step1T: "Choose a stone together",
      step1P: "We review available stones for your project. You can compare photographs of individual pieces and choose a shape that suits the site.",
      step2T: "Fit the design to the stone",
      step2P: "Using the photographs, we align the motif with the veining and slope, and identify the natural faces to keep.",
      step3T: "Confirm the details in writing",
      step3P: "You receive a photograph, the dimensions and the weight of the selected piece. The drawing and quotation set out the finish, what is included and the delivery date.",
      step4T: 'Making',
      step4P: "Once you approve the project, we coordinate the work with the workshop that will make the piece.",
      edEyebrow: "Special Edition",
      edTitle: "A design for your site",
      edLede: "For a Special Edition, we design a piece with you for a particular spot. A sketch or photograph helps us understand the sightlines, available space and how the stone will sit beside water or planting.",
      ed1: "Set the dimensions and viewing angle for the site",
      ed2: "Study the veining and natural edges of the chosen stone",
      ed3: "Record the finish, motif and orientation in a drawing",
      ed4: "For a group of pieces, agree the stone and finish for each one",
      edNote: "Before work begins, you receive the design drawing and a quotation for the selected stone to approve.",
      dlEyebrow: 'Delivery & care', dlTitle: "Delivery and care of the stone",
      dlInT: "Included in the stone quotation",
      dlIn1: "The chosen stone, with recorded dimensions and weight",
      dlIn2: "The finish and shaping agreed in the approved drawing",
      dlIn3: "For Akış, a separate stone basin if listed in the quotation",
      dlOutT: "Planned separately",
      dlOut1: "Pump, tank and electronics",
      dlOut2: "Foundations, stability assessment and on-site installation",
      dlOut3: "A protective treatment suited to the finish, if required",
      dlNote: "We agree cleaning and care for the selected stone. For outdoor use, we check the available evidence of suitability for the local climate, including frost exposure.",
      locEyebrow: "Planned location and commercial contact", locTitle: 'Dağyaka, Kahramankazan / Ankara',
      locLede: "Dağyaka, in the Kahramankazan district of Ankara, is the planned location for stone selection and project work. There is no operating factory or production facility on site at this time. Konumos develops the designs. Su Grup handles quotations and invoicing.",
      locNote: "The collection shows designs in development. For each project, we document the selected stone before the workshop begins shaping it.",
      brEyebrow: "Project planning", brTitle: "Your project brief",
      brLede: "Choose a design and describe where it will go. You can print your notes for a project discussion.",
      brDesigns: 'Select designs',
      brEdition: "Special Edition – a design for your site",
      brContext: 'Your project in brief',
      brTypeL: 'Project type',
      brType1: 'Architecture', brType2: 'Boutique hotel', brType3: 'Landscape',
      brType4: 'Water garden', brType5: 'Other',
      brPlaceL: "Site or setting",
      brTextL: "Project notes",
      brTextPh: "Where will the stone go, and how would you like to use it?",
      brPreview: 'Show summary', brPrint: 'Print', brReset: 'Reset',
      brHint: "Your entries stay on this device. The form creates a printable summary and does not send an enquiry.",
      brSumT: "Your project at a glance",
      brSumNote: "The model dimensions and target weight refer to KN-DEMO-01. The project quotation confirms the selected stone, its finish and the delivery date.",
      sumDesigns: 'Selected designs', sumType: 'Project type',
      sumPlace: "Site or setting", sumText: 'Brief',
      sumNone: 'No design selected',
      typeLabels: { architektur: 'Architecture', hotel: 'Boutique hotel', landschaft: 'Landscape', wassergarten: 'Water garden', anderes: 'Other' },
      designLabels: { kiyi: 'Kıyı', akis: 'Akış', sarmal: 'Sarmal', edition: 'Special Edition' },
      ovEyebrow: 'KN-DEMO-01 · Design study',
      ovToBrief: "Add this design to the project brief",
      ftBrand: "Konumos designs natural stone pieces. Su Grup handles quotations and invoicing.",
      ftContact: "Contact address",
      ftResponsible: "Authorised representative of Su Grup and person responsible for content",
      ftSeat: "Registered office address",
      ftRegistry: "Ankara Trade Registry · No. 291322",
      ftHost: "Web hosting",
      privacyHeading: "Privacy",
      privacyDevice: "Your language choice stays in this browser until you clear the site data. Project notes are not sent as you type. When printing, you choose a printer or a PDF file.",
      privacyHosting: "During an online visit, Cloudflare and Render process technical connection data, such as the IP address and requested page, to deliver and secure the site. The stone collection includes no analytics or advertising scripts of its own.",
      privacyMail: "The email link opens your email app. The company receives your message and sender address to handle your enquiry only if you send the email there. For information about your data or to request deletion, use the business contact above.",
      ftLoc: "Planned location · Dağyaka Mahallesi, Kahramankazan, Ankara, Türkiye (no active production at present)",
      ftLegalT: 'Legal',
      ftLegal1: "The images show digital designs and courtyard studies. The collection is a preview for project planning.",
      ftLegal2: "The project quotation identifies the individual stone and records its dimensions, weight, agreed finish and delivery date.",
      ftLegal3: "The project brief stays on this device. The site does not save or send form entries.",
      ftLine: 'Konumos · Natural stone collection Dağyaka – Each stone sets the shape.'
    },
    tr: {
      objectHeading: "Doğal taşta dokuz tasarım",
      objectIntro: "Masa, raf ve avlu için dijital tasarım çalışmaları. Ölçüler taş gövdelerin yaklaşık dış ölçüleridir. Görseller farklı ölçeklerde gösterilmiştir.",
      objectBrief: "Proje notuna ekle",
      objectContact: "Su Grup ile iletişim",
      objectType0: "Gri mermer masa objesi",
      objectBody0: "Eğimli, honlu yüz mermerin damarlarını gösterir.",
      objectAlt0: "Damar Kesiti · Gri mermer masa objesi",
      objectType1: "Açık traverten avlu çanağı",
      objectBody1: "Geniş, sığ hazne avluda durgun su için düşünülmüştür. Seçilen taşın mekâna uygunluğu projede değerlendirilir.",
      objectAlt1: "Su Gözü · Açık traverten avlu çanağı",
      objectType2: "Koyu bazalt kitap dayanağı",
      objectBody2: "Gövdenin içinden geçen iki açıklık ışığı geçirir. Düz yan yüz son kitabın kapağına dayanacak biçimde tasarlanmıştır.",
      objectAlt2: "Aralık · Koyu bazalt kitap dayanağı",
      objectType3: "Vişne mermeri kart tutucu",
      objectBody3: "Tek ince oluk masa kartı veya küçük bir menü için yer açar.",
      objectAlt3: "Kavis · Vişne mermeri kart tutucu",
      objectType4: "Açık traverten çift cepli saksı",
      objectBody4: "Alçak gövdede iki ayrı ekim gözü bulunur. Drenaj ve dış mekân uygunluğu numunede kontrol edilir.",
      objectAlt4: "İkiz İz · Açık traverten çift cepli saksı",
      objectType5: "Andezit kapı dayanağı",
      objectBody5: "Kemer biçimli gövdede bir tutma açıklığı bulunur. Zeminde tutuş ve kapıya temas numunede kontrol edilir.",
      objectAlt5: "Eşik · Andezit kapı dayanağı",
      objectType6: "Koyu yeşil mermer tek dal vazosu",
      objectBody6: "Tek dal için çıkarılabilir cam tüp düşünülmüştür. Ölçüler taş gövdeye aittir.",
      objectAlt6: "Tomurcuk · Koyu yeşil mermer tek dal vazosu",
      objectType7: "Açık gri mermer sabunluk",
      objectBody7: "Açık uçlu oluklar lavaboya yönelir. Suyun tahliyesi ve ıslak zeminde tutuş numunede kontrol edilir.",
      objectAlt7: "Dere · Açık gri mermer sabunluk",
      objectType8: "Kum beji mermer sergileme kaidesi",
      objectBody8: "İki ayağın taşıdığı alçak tabla sergilenen objeyi zeminden yükseltir. Taşıma kapasitesi numunede kontrol edilir.",
      objectAlt8: "Ada · Kum beji mermer sergileme kaidesi",
      _description: "Masa, raf ve avlu için dokuz doğal taş tasarımı ile aynı taşın üç ayrı yorumunu keşfedin.",
      brandAlt: "Konumos",
      statusAria: "Tasarım durumu",
      mainNavAria: "Ana gezinme",
      brandAria: "Konumos ana sayfası",
      _title: 'KONUMOS · Dağyaka doğal taş koleksiyonu',
      skip: 'İçeriğe atla',
      navToggleAria: 'Menüyü aç',
      closeAria: 'Kapat',
      nav1: 'Koleksiyon', nav2: 'Tasarım', nav3: 'Süreç', nav4: 'Special Edition',
      nav5: 'Teslim', nav6: 'Dağyaka', nav7: "Proje özeti",
      heroEyebrow: "Konumos · Dağyaka doğal taş koleksiyonu",
      heroTitle: "Her taş kendi biçimini belirler.",
      heroLede: "Avlular, otel bahçeleri ve su bahçeleri için doğal taş tasarımları. Her projede taşı birlikte seçer, ölçülerini ve tartı sonucunu kaydederiz.",
      heroAlt: "Dijital avlu modelinde bankın yanında açık damarlı, alçak bir taş.",
      heroCap: "Dijital avlu görünümü · Tasarım çalışması",
      chipDraft: 'Tasarım çalışması · Stok ürünü değildir',
      chipProject: "Projeye özel taş seçimi",
      heroCta1: 'Dokuz tasarımı gör', heroCta2: "Proje özeti hazırla",
      heroExplore: 'Aynı taşın üç yorumu',
      designsAria: 'Üç tasarım',
      heroDims: 'Kıyı · Model ölçüleri ≈ 800 × 450 × 300 mm',
      heroImgNote: 'Görsel: tasarım görselleştirmesi',
      heroDesignLink: 'Tasarımı incele',
      colEyebrow: 'Koleksiyon',
      colTitle: "Bir taş, üç tasarım",
      colLede: "Üç tasarım aynı sayısal taş modelinden doğdu. Kıyı doğal yüzeyi koruyor, Akış eğimi izliyor, Sarmal ise taşa sığ bir spiral işliyor.",
      kiyiAlt: "Kıyı’nın ön görünümü. Alçak, asimetrik gövde ve pürüzlü yan yüz.",
      kiyiName: 'Kıyı',
      kiyiText: "Alçak, asimetrik gövde ve iki pürüzlü yan yüz Kıyı’ya biçimini veriyor. Açık renkli bir damar taşı boydan boya geçiyor.",
      akisAlt: "Akış’ın ön görünümü. Üst yüzeyde tek bir su çıkışı tasarlanmış.",
      akisName: 'Akış',
      akisText: "Üst yüzde tek bir su çıkışı var. Tasarımda su taşın doğal eğimini izliyor. İstenirse ayrı bir toplama haznesi planlanabilir.",
      sarmalAlt: "Sarmal’ın ön görünümü. Üst yüzeyde sığ bir spiral var.",
      sarmalName: 'Sarmal',
      sarmalText: "Taşın yüzündeki sığ spiral, bir deniz kabuğunun kıvrımından esinleniyor. Bu özgün çizim gerçek bir fosil izi değildir.",
      cardLink: 'Tasarımı incele',
      detEyebrow: "Tasarım görünümleri",
      detTitle: "İki açıdan KN-DEMO-01",
      detLede: "Ön ve yan görünümlerde Kıyı tasarımı yer alıyor. Ölçüler dijital modele ait. Gerçek taşın ağırlığı ise seçilen parçanın tartısıyla belirlenir.",
      detFrontAlt: "Kıyı’nın ön görünümü. KN-DEMO-01 modelinin alçak ve düzensiz üst hattı görülüyor.",
      detSideAlt: "Kıyı’nın yan görünümü. KN-DEMO-01 modelinin yatay profili görülüyor.",
      detFrontCap: "Ön görünüm", detSideCap: "Yan görünüm",
      specDimL: "Model ölçüleri", specDimV: '≈ 800 × 450 × 300 mm',
      specWeightL: "Hedef ağırlık", specWeightV: "100–160 kg (tasarım hedefi)",
      specFormL: "Ana biçim", specFormV: "Alçak, asimetrik tek parça taş",
      specStatusL: 'Durum',
      avluAlt: "Bir avluda bankın yanında alçak bir taşı gösteren dijital tasarım.",
      avluChip: "Avluda tasarım çalışması",
      avluCap: "Bank, taşın avluda ne kadar yer kaplayacağını gözde canlandırmaya yardımcı oluyor.",
      howEyebrow: "Projenin aşamaları", howTitle: "Taş seçiminden imalata",
      step1T: "Taşın seçimi",
      step1P: "Projenize uygun, temin edilebilen taşları değerlendiririz. Gerçek parçaların fotoğraflarından mekâna uygun olanı birlikte seçeriz.",
      step2T: "Tasarımın taşa uyarlanması",
      step2P: "Fotoğraf üzerinden motifin yerini ve yönünü taşın damarına, eğimine ve korunacak doğal yüzlerine göre belirleriz.",
      step3T: "Kapsamın yazılı teyidi",
      step3P: "Seçilen parçanın fotoğrafını, ölçülerini ve tartı sonucunu paylaşırız. Çizim ve teklifte işçilik, teslim kapsamı ve tarih yer alır.",
      step4T: 'İmalat',
      step4P: "Onayınızın ardından üretimi, işi üstlenecek atölyeyle birlikte planlarız.",
      edEyebrow: "Special Edition",
      edTitle: "Mekânınıza özel bir tasarım",
      edLede: "Special Edition kapsamında belirli bir yer için birlikte tek bir parça tasarlarız. Mekânın krokisi veya fotoğrafı, bakış yönünü, ayrılan alanı ve taşın suyla ya da bitkilerle ilişkisini anlamamızı sağlar.",
      ed1: "Mekâna uygun boyutları ve bakış yönünü belirleriz",
      ed2: "Seçilen taşın damarlarını ve doğal kenarlarını inceleriz",
      ed3: "Yüzeyi, motifi ve yönü çizim üzerinde gösteririz",
      ed4: "Birden fazla parça istenirse her birinin taşını ve yüzeyini ayrı seçeriz",
      edNote: "İmalattan önce seçilen taşın tasarım çizimini ve teklifini onayınıza sunarız.",
      dlEyebrow: 'Teslim & bakım', dlTitle: "Taşın teslimi ve bakımı",
      dlInT: "Taş teklifinin kapsamı",
      dlIn1: "Ölçüleri ve tartısı kayda alınmış taş",
      dlIn2: "Onaylı çizimde belirlenen işçilik ve yüzey bitişi",
      dlIn3: "Akış için, teklifte ayrıca yer alıyorsa ikinci bir taş hazne",
      dlOutT: "Ayrı planlanan işler",
      dlOut1: "Pompa, tank ve elektronik",
      dlOut2: "Temel, yerleşim güvenliği kontrolü ve yerinde montaj",
      dlOut3: "Gerekirse yüzeye uygun koruyucu işlem",
      dlNote: "Seçilen taş için uygun temizlik ve bakım yöntemini belirleriz. Dış mekân düşünülüyorsa yerel iklime ve don etkisine uygunluğu gösteren belgeleri inceleriz.",
      locEyebrow: "Planlanan yer ve ticari taraf", locTitle: 'Dağyaka, Kahramankazan / Ankara',
      locLede: "Ankara’nın Kahramankazan ilçesindeki Dağyaka, taş seçimi ve proje uygulaması için planlanan yerdir. Şu an sahada faal bir fabrika veya üretim tesisi bulunmuyor. Tasarımlar Konumos imzasını taşır. Teklif ve faturalandırmayı Su Grup yürütür.",
      locNote: "Koleksiyon tasarım aşamasını gösteriyor. Her proje için seçilen gerçek taşı atölye işleme başlamadan önce belgeleriz.",
      brEyebrow: "Proje planlaması", brTitle: "Proje özetiniz",
      brLede: "Bir tasarım seçip taşın yerleştirileceği alanı tarif edin. Notlarınızı proje görüşmesinde kullanmak üzere yazdırabilirsiniz.",
      brDesigns: 'Tasarım seçimi',
      brEdition: "Special Edition – mekânınıza özel tasarım",
      brContext: 'Projeniz kısaca',
      brTypeL: 'Proje türü',
      brType1: 'Mimarlık', brType2: 'Butik otel', brType3: 'Peyzaj',
      brType4: 'Su bahçesi', brType5: 'Diğer',
      brPlaceL: "Yer veya çevre",
      brTextL: "Proje notu",
      brTextPh: "Taş nerede duracak? Onu nasıl kullanmak istiyorsunuz?",
      brPreview: 'Özeti göster', brPrint: 'Yazdır', brReset: 'Sıfırla',
      brHint: "Girdileriniz bu cihazda kalır. Form yazdırılabilir bir özet oluşturur ve talep göndermez.",
      brSumT: "Projenizin özeti",
      brSumNote: "Model ölçüleri ve hedef ağırlık KN-DEMO-01’e aittir. Seçilen taş, işçilik ve teslim tarihi proje teklifinde kesinleşir.",
      sumDesigns: 'Seçilen tasarımlar', sumType: 'Proje türü',
      sumPlace: "Yer veya çevre", sumText: "Proje notu",
      sumNone: 'Tasarım seçilmedi',
      typeLabels: { architektur: 'Mimarlık', hotel: 'Butik otel', landschaft: 'Peyzaj', wassergarten: 'Su bahçesi', anderes: 'Diğer' },
      designLabels: { kiyi: 'Kıyı', akis: 'Akış', sarmal: 'Sarmal', edition: 'Special Edition' },
      ovEyebrow: 'KN-DEMO-01 · Tasarım çalışması',
      ovToBrief: "Bu tasarımı proje özetine ekle",
      ftBrand: "Konumos doğal taş tasarımlarını, Su Grup teklif ve faturalandırmayı üstlenir.",
      ftContact: "İletişim adresi",
      ftResponsible: "Su Grup’u temsile yetkili kişi ve içerik sorumlusu",
      ftSeat: "Ticaret siciline kayıtlı adres",
      ftRegistry: "Ankara Ticaret Sicili · No. 291322",
      ftHost: "Yer sağlayıcı",
      privacyHeading: "Gizlilik",
      privacyDevice: "Dil tercihiniz, site verilerini silene kadar bu tarayıcıda kalır. Proje notlarınız yazarken gönderilmez. Yazdırdığınızda yazıcıyı veya PDF dosyasını siz seçersiniz.",
      privacyHosting: "Siteyi internetten açtığınızda Cloudflare ve Render, sayfayı sunmak ve korumak için IP adresi ve istenen sayfa gibi teknik bağlantı bilgilerini işler. Taş koleksiyonunun kendi analiz veya reklam betiği yoktur.",
      privacyMail: "E-posta bağlantısı kendi e-posta uygulamanızı açar. Mesajınız ve gönderen adresiniz, ancak oradan gönderdiğinizde talebinizi yanıtlayacak şirkete ulaşır. Verileriniz hakkında bilgi almak veya silinmesini istemek için yukarıdaki ticari iletişim adresini kullanabilirsiniz.",
      ftLoc: "Planlanan yer · Dağyaka Mahallesi, Kahramankazan, Ankara, Türkiye (şu an faal üretim yok)",
      ftLegalT: 'Hukuki bilgiler',
      ftLegal1: "Görseller dijital tasarımları ve örnek avlu sahnelerini gösterir. Koleksiyon, proje planlaması için bir önizlemedir.",
      ftLegal2: "Proje teklifinde taşın kimliği, ölçüleri, ağırlığı, üzerinde anlaşılan işçilik ve teslim tarihi yer alır.",
      ftLegal3: "Proje özeti bu cihazda kalır. Site form girdilerini saklamaz veya göndermez.",
      ftLine: 'Konumos · Dağyaka doğal taş koleksiyonu – Her taş kendi biçimini belirler.'
    }
  };

  /* Detail-Route-Inhalte je Entwurf und Sprache */
  var DESIGNS = {
    kiyi: {
      front: 'img/kiyi.png', side: 'img/kiyi-yan.webp',
      de: { title: 'Kıyı', text: "Zwei raue Seitenflächen treffen unter einer flach geneigten Oberseite aufeinander. Für Kıyı wählen wir am konkreten Stein die Ansicht, in der Aderung und natürliche Kanten am besten zur Geltung kommen." },
      en: { title: 'Kıyı', text: "Two rough faces meet beneath a gently sloping top. For Kıyı, we choose the viewing angle of the individual stone to bring out its veining and natural edges." },
      tr: { title: 'Kıyı', text: "Hafif eğimli üst yüzün altında iki pürüzlü yan yüz birleşiyor. Kıyı’da seçilen taşın damarını ve doğal kenarlarını öne çıkaran yönü belirleriz." }
    },
    akis: {
      front: 'img/akis.png', side: 'img/akis-yan.webp',
      de: { title: 'Akış', text: "Akış sieht einen Auslass auf der Oberseite vor. Welchen Weg das Wasser nimmt, hängt vom Gefälle des ausgewählten Steins ab. Für das Projekt prüfen wir den Wasserlauf und planen auf Wunsch ein getrenntes Becken. Pumpe, Tank und Elektronik werden separat geplant." },
      en: { title: 'Akış', text: "Akış has a single outlet on its upper face. The slope of the chosen stone determines where the water runs. We check the flow for the project and can plan a separate basin. The stone quotation excludes the pump, tank and electronics." },
      tr: { title: 'Akış', text: "Akış’ta üst yüzde tek bir çıkış bulunur. Suyun izleyeceği yolu seçilen taşın eğimi belirler. Akışı proje için kontrol eder, istenirse ayrı bir toplama haznesi planlarız. Pompa, tank ve elektronik taş teklifinin dışındadır." }
    },
    sarmal: {
      front: 'img/sarmal.png', side: 'img/sarmal-yan.webp',
      de: { title: 'Sarmal', text: "Das flache Spiralrelief geht auf eine frei gezeichnete Muschelform zurück. Es ist ein eigenständiges Motiv, kein Fossil. Auf dem gewählten Stein richten wir die Spirale so aus, dass die natürliche Aderung sichtbar bleibt." },
      en: { title: 'Sarmal', text: "A freely drawn seashell inspired this shallow spiral relief. The motif is an original design, not a fossil. We position it on the chosen stone so its natural veining remains visible." },
      tr: { title: 'Sarmal', text: "Sığ spiral rölyef, serbest elle yorumlanmış bir deniz kabuğu biçiminden doğdu. Motif özgün bir tasarımdır, gerçek bir fosil değildir. Seçilen taşta spiral, doğal damarlar görünür kalacak şekilde yerleştirilir." }
    }
  };

  var doc = document;
  var currentLang = 'de';
  var snapshot = null; // deutscher Originalzustand

  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }

  function store(key, val) {
    try { window.localStorage.setItem(key, val); } catch (e) { /* file:// o. ä. */ }
  }
  function load(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }

  /* Snapshot der deutschen Originaltexte */
  function takeSnapshot() {
    var snap = { i18n: [], alt: [], aria: [], ph: [], title: doc.title, description: doc.querySelector('meta[name="description"]').content };
    $$('[data-i18n]').forEach(function (el) {
      snap.i18n.push({ el: el, html: el.innerHTML });
    });
    $$('[data-i18n-alt]').forEach(function (el) {
      snap.alt.push({ el: el, val: el.getAttribute('alt') });
    });
    $$('[data-i18n-aria]').forEach(function (el) {
      snap.aria.push({ el: el, val: el.getAttribute('aria-label') });
    });
    $$('[data-i18n-ph]').forEach(function (el) {
      snap.ph.push({ el: el, val: el.getAttribute('placeholder') });
    });
    return snap;
  }

  function applyLang(lang) {
    var dict = I18N[lang];
    if (lang === 'de' && snapshot) {
      snapshot.i18n.forEach(function (r) { r.el.innerHTML = r.html; });
      snapshot.alt.forEach(function (r) { r.el.setAttribute('alt', r.val); });
      snapshot.aria.forEach(function (r) { r.el.setAttribute('aria-label', r.val); });
      snapshot.ph.forEach(function (r) { r.el.setAttribute('placeholder', r.val); });
      doc.title = snapshot.title;
      doc.querySelector('meta[name="description"]').content = snapshot.description;
    } else if (dict) {
      $$('[data-i18n]').forEach(function (el) {
        var k = el.getAttribute('data-i18n');
        if (dict[k] != null) el.innerHTML = dict[k];
      });
      $$('[data-i18n-alt]').forEach(function (el) {
        var k = el.getAttribute('data-i18n-alt');
        if (dict[k] != null) el.setAttribute('alt', dict[k]);
      });
      $$('[data-i18n-aria]').forEach(function (el) {
        var k = el.getAttribute('data-i18n-aria');
        if (dict[k] != null) el.setAttribute('aria-label', dict[k]);
      });
      $$('[data-i18n-ph]').forEach(function (el) {
        var k = el.getAttribute('data-i18n-ph');
        if (dict[k] != null) el.setAttribute('placeholder', dict[k]);
      });
      if (dict._title) doc.title = dict._title;
      doc.querySelector('meta[name="description"]').content = dict._description;
    }
    doc.documentElement.setAttribute('lang', lang);
    $$('.lang-switch button').forEach(function (b) {
      var code = b.getAttribute('data-lang');
      if (b.textContent !== code.toUpperCase()) b.textContent = code.toUpperCase();
      b.setAttribute('aria-pressed', code === lang ? 'true' : 'false');
    });
    currentLang = lang;
    store('konumos-lang', lang);
    // Offenes Overlay und Briefzusammenfassung in der neuen Sprache aktualisieren
    if (openDesign) {
      fillOverlay(openDesign);
      // Adres dili de taşısın: #<lang>/entwurf/<name>
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', '#' + lang + '/entwurf/' + openDesign);
      }
    }
    if (!summaryBox.classList.contains('is-hidden')) buildSummary();
  }

  /* ---------- 2 · Sprachumschalter ---------- */
  $$('.lang-switch button').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
  });

  /* ---------- 3 · Mobile Navigation ---------- */
  var navToggle = $('#navToggle');
  var nav = $('#hauptNav');
  navToggle.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      nav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---------- 4 · Logo-Fallback ---------- */
  var logo = $('#brandLogo');
  var logoFallback = $('#brandFallback');
  function logoFailed() {
    logo.classList.add('is-hidden');
    logoFallback.classList.remove('is-hidden');
  }
  logo.addEventListener('error', logoFailed);
  if (logo.complete && logo.naturalWidth === 0) logoFailed();

  /* ---------- 5 · Detail-Route (#/entwurf/<name>) ---------- */
  var overlay = $('#detailOverlay');
  var overlayTitle = $('#overlayTitle');
  var overlayText = $('#overlayText');
  var overlayImgFront = $('#overlayImgFront');
  var overlayImgSide = $('#overlayImgSide');
  var overlayClose = $('#overlayClose');
  var overlayToBrief = $('#overlayToBrief');
  var openDesign = null;
  var lastFocus = null;
  var sourceLink = null;
  doc.addEventListener('click', function (event) {
    var link = event.target.closest('a[href^="#/entwurf/"]');
    if (link) sourceLink = link;
  });

  function fillOverlay(name) {
    var d = DESIGNS[name];
    if (!d) return;
    var t = d[currentLang] || d.de;
    overlayTitle.textContent = t.title;
    overlayText.textContent = t.text;
    overlayImgFront.src = d.front;
    overlayImgSide.src = d.side;
    var frontCap = (currentLang === 'en') ? 'front view' : (currentLang === 'tr' ? 'ön görünüm' : 'Vorderansicht');
    var sideCap = (currentLang === 'en') ? 'side view' : (currentLang === 'tr' ? 'yan görünüm' : 'Seitenansicht');
    overlayImgFront.alt = 'KN-DEMO-01 · ' + t.title + ' – ' + frontCap;
    overlayImgSide.alt = 'KN-DEMO-01 · ' + t.title + ' – ' + sideCap;
  }

  function showOverlay(name) {
    if (!DESIGNS[name]) return false;
    openDesign = name;
    if (!openDesign || !overlay.contains(doc.activeElement)) lastFocus = sourceLink || doc.activeElement;
    sourceLink = null;
    fillOverlay(name);
    overlay.classList.remove('is-hidden');
    doc.body.classList.add('showing-detail');
    overlayClose.focus();
    return true;
  }

  function hideOverlay(restoreHash) {
    openDesign = null;
    overlay.classList.add('is-hidden');
    doc.body.classList.remove('showing-detail');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    if (restoreHash && window.history && window.history.replaceState) {
      var origin = lastFocus && lastFocus.closest('section[id],main[id]');
      var destination = origin || doc.getElementById('kollektion');
      window.history.replaceState(null, '', '#' + destination.id);
      if (!origin) destination.scrollIntoView();
    }
  }

  function route() {
    var h = window.location.hash || '';
    var legacy = h.match(/^#(de|en|tr)\/(home|collection|stone|process|project|delivery|about|legal)(?:\/(kiyi|akis|sarmal))?$/);
    if (legacy) {
      applyLang(legacy[1]);
      if (legacy[2] === 'stone') {
        // kalıcı kanonik detay adresine taşı
        var name = legacy[3] || 'kiyi';
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '#' + legacy[1] + '/entwurf/' + name);
        }
        showOverlay(name);
        return;
      }
      var sections = {home:'start', collection:'kollektion', process:'ablauf', project:'brief', delivery:'lieferung', about:'ort', legal:'rechtliches'};
      var section = sections[legacy[2]];
      window.history.replaceState(null, '', '#' + section);
      if (section && doc.getElementById(section)) doc.getElementById(section).scrollIntoView();
      if (legacy[2] === 'project' && legacy[3]) $$('input[name="design"]', form).forEach(function (box) {
        box.checked = box.value === legacy[3];
      });
    }
    // Kanonik, dil taşıyan detay adresi: #de|en|tr/entwurf/<name>
    var md = h.match(/^#(de|en|tr)\/entwurf\/(kiyi|akis|sarmal)$/);
    if (md) {
      applyLang(md[1]);
      showOverlay(md[2]);
      return;
    }
    // Eski, dilsiz adres: geçerli dili adrese ekle
    var m = h.match(/^#\/entwurf\/(kiyi|akis|sarmal)$/);
    if (m) {
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', '#' + currentLang + '/entwurf/' + m[1]);
      }
      showOverlay(m[1]);
      return;
    }
    if (openDesign) hideOverlay(false);
  }
  window.addEventListener('hashchange', route);

  overlayClose.addEventListener('click', function () { hideOverlay(true); });
  overlay.addEventListener('click', function (e) { if (e.target === overlay) hideOverlay(true); });
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && openDesign) hideOverlay(true);
    if (e.key === 'Tab' && openDesign) {
      if (e.shiftKey && doc.activeElement === overlayClose) {
        e.preventDefault(); overlayToBrief.focus();
      } else if (!e.shiftKey && doc.activeElement === overlayToBrief) {
        e.preventDefault(); overlayClose.focus();
      }
    }
  });

  // "In den Projektbrief": Overlay schließen, Entwurf vorauswählen
  overlayToBrief.addEventListener('click', function () {
    var name = openDesign;
    hideOverlay(false);
    if (name) {
      var box = { kiyi: '#brKiyi', akis: '#brAkis', sarmal: '#brSarmal' }[name];
      var input = box && $(box);
      if (input) input.checked = true;
    }
  });

  /* ---------- 6 · Projektbrief: lokale Zusammenfassung + Druck ---------- */
  var form = $('#briefForm');
  $$('[data-brief-design]').forEach(function (link) {
    link.addEventListener('click', function () {
      var box = doc.getElementById('br-' + link.getAttribute('data-brief-design'));
      box.checked = true;
      if (!summaryBox.classList.contains('is-hidden')) buildSummary();
    });
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  var summaryBox = $('#briefSummary');
  var summaryList = $('#briefSummaryList');

  function t(key) {
    var dict = I18N[currentLang];
    if (dict && dict[key] != null) return dict[key];
    return key;
  }

  function buildSummary() {
    var dict = I18N[currentLang] || I18N.en;
    var chosen = $$('input[name="design"]:checked', form).map(function (i) {
      return dict.designLabels[i.value] || i.value;
    });
    var typeSel = $('#brType');
    var typeLabel = dict.typeLabels[typeSel.value] || typeSel.value;
    var place = $('#brPlace').value.trim();
    var text = $('#brText').value.trim();
    var rows = [
      [t('sumDesigns'), chosen.length ? chosen.join(', ') : t('sumNone')],
      [t('sumType'), typeLabel],
      [t('sumPlace'), place || '—'],
      [t('sumText'), text || '—']
    ];
    summaryList.innerHTML = '';
    rows.forEach(function (r) {
      var dt = doc.createElement('dt'); dt.textContent = r[0];
      var dd = doc.createElement('dd'); dd.textContent = r[1];
      summaryList.appendChild(dt); summaryList.appendChild(dd);
    });
  }

  $('#briefPreview').addEventListener('click', function () {
    buildSummary();
    summaryBox.classList.remove('is-hidden');
    summaryBox.focus();
  });
  $('#briefPrint').addEventListener('click', function () {
    buildSummary();
    summaryBox.classList.remove('is-hidden');
    window.print();
  });
  form.addEventListener('reset', function () {
    summaryBox.classList.add('is-hidden');
    summaryList.innerHTML = ''; // eski özet metni baskıya sızmasın
  });

  // Ctrl+P dahil her baskı öncesi özeti güncel alanlardan üret
  window.addEventListener('beforeprint', function () {
    buildSummary();
  });

  /* ---------- 7 · Init ---------- */
  snapshot = takeSnapshot();
  var saved = load('konumos-lang');
  if (saved && (saved === 'en' || saved === 'tr')) applyLang(saved);
  route();
})();
