// Genişletilmiş kalıplar ve diyaloglar
window.DATA_PHRASES = window.DATA_PHRASES.concat([
 {id:"telefon", lv:1, name:"Telefon ve görüntülü konuşma", items:[
  ["Ты м+ожешь говор+ить?","Ty mozhesh’ govorit’?","tı [mo]-jış ga-va-[rit’]?","Konuşabilir misin?"],
  ["Я теб+я пл+охо сл+ышу.","Ya tebya plokho slyshu.","ya ti-[bya] [plo]-ha [slı]-şu.","Seni kötü duyuyorum."],
  ["Ты мен+я сл+ышишь?","Ty menya slyshish’?","tı mi-[nya] [slı]-şış?","Beni duyuyor musun?"],
  ["Я теб+я не в+ижу.","Ya tebya ne vizhu.","ya ti-[bya] ni [vi]-ju.","Seni göremiyorum."],
  ["Включ+и к+амеру.","Vklyuchi kameru.","fklyu-[çi] [ka]-mi-ru.","Kamerayı aç."],
  ["Подожд+и мин+уточку.","Podozhdi minutochku.","pa-da-[jdi] mi-[nu]-taç-ku.","Bir dakika bekle."],
  ["Я перезвон+ю.","Ya perezvonyu.","ya pi-ri-zva-[nyu].","Seni geri arayacağım."],
  ["Связь плох+ая.","Svyaz’ plokhaya.","[svyas’] pla-[ha]-ya.","Bağlantı kötü."],
  ["Интерн+ет не раб+отает.","Internet ne rabotayet.","in-tir-[net] ni ra-[bo]-ta-yit.","İnternet çalışmıyor."],
  ["Дав+ай созвон+имся в+ечером.","Davay sozvonimsya vecherom.","da-[vay] saz-va-[ni]-msya [vye]-çi-ram.","Akşam telefonlaşalım."],
  ["Спас+ибо, что позвон+ил.","Spasibo, chto pozvonil.","spa-[si]-ba, şto paz-va-[nil].","Aradığın için teşekkürler."],
  ["Напиш+и мне сообщ+ение.","Napishi mne soobshcheniye.","na-pi-[şı] mnye sa-ab-[ş’ye]-ni-ye.","Bana mesaj yaz."]
 ]},
 {id:"okul2", lv:1, name:"Okul ve ders", items:[
  ["В как+ом ты кл+ассе?","V kakom ty klasse?","f ka-[kom] tı [kla]-sye?","Kaçıncı sınıftasın?"],
  ["Как+ие у теб+я оц+енки?","Kakiye u tebya otsenki?","ka-[ki]-ye u ti-[bya] a-[tsyen]-ki?","Notların nasıl?"],
  ["Ск+олько у теб+я ур+оков сег+одня?","Skol’ko u tebya urokov segodnya?","[skol’]-ka u ti-[bya] u-[ro]-kaf si-[vod]-nya?","Bugün kaç dersin var?"],
  ["Как+ой у теб+я люб+имый предм+ет?","Kakoy u tebya lyubimyy predmet?","ka-[koy] u ti-[bya] lyu-[bi]-mıy prid-[myet]?","En sevdiğin ders hangisi?"],
  ["Что вам зад+али на дом?","Chto vam zadali na dom?","şto vam za-[da]-li na [dom]?","Ev ödevi ne verdiler?"],
  ["Покаж+и дн+евник.","Pokazhi dnevnik.","pa-ka-[jı] [dnyev]-nik.","Ders defterini/karneni göster."],
  ["Ты хорош+о +учишься?","Ty khorosho uchishsya?","tı ha-ra-[şo] [u]-çiş-sya?","İyi öğreniyor musun (okulda başarılı mısın)?"],
  ["Мне тр+удно.","Mne trudno.","mnye [trud]-na.","Bana zor geliyor."],
  ["Эт+о легк+о.","Eto legko.","[e]-ta lih-[ko].","Bu kolay."],
  ["Я сд+елал дом+ашнее зад+ание.","Ya sdelal domashneye zadaniye.","ya [zdye]-lal da-[maş]-ni-ye za-[da]-ni-ye.","Ödevimi yaptım."],
  ["У мен+я з+автра экз+амен.","U menya zavtra ekzamen.","u mi-[nya] [zaf]-tra ig-[za]-min.","Yarın sınavım var."],
  ["Я получ+ил хор+ошую оц+енку.","Ya poluchil khoroshuyu otsenku.","ya pa-lu-[çil] ha-[ro]-şu-yu a-[tsyen]-ku.","İyi bir not aldım."]
 ]},
 {id:"yemek2", lv:1, name:"Yemek ve evde", items:[
  ["Ты г+олоден?","Ty goloden?","tı [go]-la-dyin?","Aç mısın?"],
  ["Х+очешь ч+аю?","Khochesh’ chayu?","[ho]-çiş [ça]-yu?","Çay ister misin?"],
  ["Я приготовл+ю +ужин.","Ya prigotovlyu uzhin.","ya pri-ga-[tov]-lyu [u]-jın.","Akşam yemeği hazırlayacağım."],
  ["Что на об+ед?","Chto na obed?","şto na a-[byet]?","Öğle yemeğinde ne var?"],
  ["При+ятного аппет+ита!","Priyatnogo appetita!","pri-[yat]-na-va a-pi-[ti]-ta!","Afiyet olsun!"],
  ["+Очень вк+усно!","Ochen’ vkusno!","[o]-çin’ [fkus]-na!","Çok lezzetli!"],
  ["Дай мне, пож+алуйста, вод+ы.","Day mne, pozhaluysta, vody.","[day] mnye pa-[ja]-lu-sta va-[dı].","Bana lütfen su ver."],
  ["Я не любл+ю лук.","Ya ne lyublyu luk.","ya ni lyub-[lyu] [luk].","Soğanı sevmem."],
  ["Я сыт.","Ya syt.","ya [sıt].","Doydum."],
  ["Ты в+ымыл р+уки?","Ty vymyl ruki?","tı [vı]-mıl [ru]-ki?","Ellerini yıkadın mı?"],
  ["Убер+и в к+омнате.","Uberi v komnate.","u-bi-[ri] f [kom]-na-tye.","Odanı topla."],
  ["Выключ+и свет.","Vyklyuchi svet.","vıklyu-[çi] [svyet].","Işığı kapat."],
  ["Закр+ой дверь.","Zakroy dver’.","zak-[roy] [dvyer’].","Kapıyı kapat."]
 ]},
 {id:"oyun2", lv:1, name:"Oyun ve eğlence", items:[
  ["Во что ты х+очешь игр+ать?","Vo chto ty khochesh’ igrat’?","va şto tı [ho]-çiş ig-[rat’]?","Ne oynamak istiyorsun?"],
  ["Я в+ыиграл!","Ya vyigral!","ya [vı]-ig-ral!","Kazandım!"],
  ["Ты проигр+ал.","Ty proigral.","tı pra-ig-[ral].","Kaybettin."],
  ["Дав+ай ещё р+аз!","Davay yeshchyo raz!","da-[vay] yi-[ş’o] [ras]!","Bir daha oynayalım!"],
  ["Мо+я +очередь.","Moya ochered’.","ma-[ya] [o]-çi-rit’.","Sıra bende."],
  ["Теп+ерь тво+я +очередь.","Teper’ tvoya ochered’.","ti-[pyer’] tva-[ya] [o]-çi-rit’.","Şimdi sıra sende."],
  ["+Это ч+естно?","Eto chestno?","[e]-ta [çest]-na?","Bu adil mi?"],
  ["Х+очешь посмотр+еть мультф+ильм?","Khochesh’ posmotret’ mul’tfil’m?","[ho]-çiş pa-smat-[ryet’] mul’t-[fil’m]?","Çizgi film izlemek ister misin?"],
  ["Как+ая тво+я люб+имая игр+а?","Kakaya tvoya lyubimaya igra?","ka-[ka]-ya tva-[ya] lyu-[bi]-ma-ya ig-[ra]?","En sevdiğin oyun hangisi?"],
  ["Спой мне п+есню.","Spoy mne pesnyu.","[spoy] mnye [pyes]-nyu.","Bana bir şarkı söyle."],
  ["Дав+ай гул+ять в п+арке.","Davay gulyat’ v parke.","da-[vay] gu-[lyat’] f [par]-kye.","Parkta gezelim."]
 ]},
 {id:"duygu3", lv:2, name:"Duygular ve zor anlar", items:[
  ["Что случ+илось?","Chto sluchilos’?","şto slu-[çi]-las’?","Ne oldu?"],
  ["Тебе гр+устно?","Tebe grustno?","ti-[bye] [grus]-na?","Üzgün müsün?"],
  ["Не зл+ись.","Ne zlis’.","ni [zlis’].","Kızma."],
  ["Я п+онял.","Ya ponyal.","ya [po]-nil.","Anladım."],
  ["Я теб+я поним+аю.","Ya tebya ponimayu.","ya ti-[bya] pa-ni-[ma]-yu.","Seni anlıyorum."],
  ["+Это не тво+я вин+а.","Eto ne tvoya vina.","[e]-ta ni tva-[ya] vi-[na].","Bu senin suçun değil."],
  ["Не расстр+аивайся.","Ne rasstraivaysya.","ni ras-[stra]-i-vay-sya.","Üzülme."],
  ["Мне стр+ашно.","Mne strashno.","mnye [straş]-na.","Korkuyorum."],
  ["Мне ск+учно.","Mne skuchno.","mnye [skuş]-na.","Sıkılıyorum."],
  ["Я рад за теб+я.","Ya rad za tebya.","ya [rat] za ti-[bya].","Senin adına sevindim."],
  ["Я беспок+оюсь за теб+я.","Ya bespokoyus’ za tebya.","ya bis-pa-[ko]-yus’ za ti-[bya].","Senin için endişeleniyorum."],
  ["Я всегд+а с тоб+ой.","Ya vsegda s toboy.","ya fsig-[da] s ta-[boy].","Her zaman seninleyim."],
  ["Ты всё м+ожешь.","Ty vsyo mozhesh’.","tı [fsyo] [mo]-jış.","Her şeyi yapabilirsin."]
 ]},
 {id:"plan2", lv:2, name:"Plan, zaman, yolculuk", items:[
  ["Когд+а мы увид+имся?","Kogda my uvidimsya?","kag-[da] mı u-[vi]-dim-sya?","Ne zaman görüşeceğiz?"],
  ["Я хоч+у приех+ать к теб+е.","Ya khochu priyekhat’ k tebe.","ya ha-[çu] pri-ye-[hat’] k ti-[bye].","Sana gelmek istiyorum."],
  ["Я купл+ю бил+ет.","Ya kuplyu bilet.","ya kup-[lyu] bi-[lyet].","Bilet alacağım."],
  ["Когд+а у теб+я кан+икулы?","Kogda u tebya kanikuly?","kag-[da] u ti-[bya] ka-[ni]-ku-lı?","Tatilin ne zaman?"],
  ["На ск+олько дней?","Na skol’ko dney?","na [skol’]-ka [dnyey]?","Kaç günlüğüne?"],
  ["Я при+еду на нед+елю.","Ya priyedu na nedelyu.","ya pri-[ye]-du na ni-[dye]-lyu.","Bir haftalığına geleceğim."],
  ["Ч+ерез нед+елю.","Cherez nedelyu.","[çye]-ris ni-[dye]-lyu.","Bir hafta sonra."],
  ["Ч+ерез два дня.","Cherez dva dnya.","[çye]-ris dva [dnya].","İki gün sonra."],
  ["На сл+едующей нед+еле.","Na sleduyushchey nedele.","na [slye]-du-yu-ş’ey ni-[dye]-lye.","Gelecek hafta."],
  ["На пр+ошлой нед+еле.","Na proshloy nedele.","na [proş]-lay ni-[dye]-lye.","Geçen hafta."],
  ["Во ск+олько?","Vo skol’ko?","va [skol’]-ka?","Saat kaçta?"],
  ["В пять час+ов.","V pyat’ chasov.","f [pyat’] çi-[sof].","Saat beşte."],
  ["Сейч+ас три час+а.","Seychas tri chasa.","si-[ças] [tri] çi-[sa].","Şimdi saat üç."],
  ["Я б+уду д+ома.","Ya budu doma.","ya [bu]-du [do]-ma.","Evde olacağım."],
  ["Я б+уду на раб+оте.","Ya budu na rabote.","ya [bu]-du na ra-[bo]-tye.","İşte olacağım."],
  ["Позвон+и мне, когд+а прид+ёшь.","Pozvoni mne, kogda pridyosh’.","paz-va-[ni] mnye, kag-[da] pri-[dyoş].","Gelince beni ara."]
 ]},
 {id:"sehir2", lv:2, name:"Yön tarifi ve alışveriş", items:[
  ["Извин+ите, где зд+есь апт+ека?","Izvinite, gde zdes’ apteka?","iz-vi-[ni]-tye, [gdye] [zdyes’] ap-[tye]-ka?","Affedersiniz, burada eczane nerede?"],
  ["Как пройт+и на вокз+ал?","Kak proyti na vokzal?","kak pray-[ti] na vag-[zal]?","Gara nasıl gidebilirim?"],
  ["Ид+ите пр+ямо.","Idite pryamo.","i-[di]-tye [prya]-ma.","Dosdoğru gidin."],
  ["Пот+ом нал+ево.","Potom nalevo.","pa-[tom] na-[lye]-va.","Sonra sola."],
  ["+Это далек+о?","Eto daleko?","[e]-ta da-li-[ko]?","Uzak mı?"],
  ["+Это бл+изко.","Eto blizko.","[e]-ta [blis]-ka.","Yakın."],
  ["Ск+олько +это ст+оит?","Skol’ko eto stoit?","[skol’]-ka [e]-ta [sto]-it?","Bu ne kadar?"],
  ["+Это сл+ишком д+орого.","Eto slishkom dorogo.","[e]-ta [sli]-şkam [do]-ra-ga.","Bu çok pahalı."],
  ["Д+айте, пож+алуйста, в+оду.","Dayte, pozhaluysta, vodu.","[day]-tye pa-[ja]-lu-sta [vo]-du.","Lütfen bana su verin."],
  ["Мне, пож+алуйста, ч+ашку к+офе.","Mne, pozhaluysta, chashku kofe.","mnye pa-[ja]-lu-sta [çaş]-ku [ko]-fye.","Bana lütfen bir fincan kahve."],
  ["Счёт, пож+алуйста.","Schyot, pozhaluysta.","[ş’ot] pa-[ja]-lu-sta.","Hesap lütfen."],
  ["М+ожно к+артой?","Mozhno kartoy?","[mo]-jna [kar]-toy?","Kartla ödeyebilir miyim?"],
  ["Я пр+осто смотр+ю.","Ya prosto smotryu.","ya [pros]-ta smat-[ryu].","Sadece bakıyorum."],
  ["Где тут туал+ет?","Gde tut tualet?","[gdye] [tut] tu-a-[lyet]?","Tuvalet nerede?"]
 ]},
 {id:"saglik2", lv:2, name:"Sağlık", items:[
  ["Я пл+охо себ+я ч+увствую.","Ya plokho sebya chuvstvuyu.","ya [plo]-ha si-[bya] [çus]-tvu-yu.","Kendimi kötü hissediyorum."],
  ["У мен+я бол+ит голов+а.","U menya bolit golova.","u mi-[nya] ba-[lit] ga-la-[va].","Başım ağrıyor."],
  ["У мен+я бол+ит жив+от.","U menya bolit zhivot.","u mi-[nya] ba-[lit] jı-[vot].","Karnım ağrıyor."],
  ["У мен+я температ+ура.","U menya temperatura.","u mi-[nya] tim-pi-ra-[tu]-ra.","Ateşim var."],
  ["Я прост+ыл.","Ya prostyl.","ya pra-[stıl].","Üşüttüm, nezle oldum."],
  ["Я забол+ел.","Ya zabolel.","ya za-ba-[lyel].","Hastalandım."],
  ["Тебе н+ужно к врач+у.","Tebe nuzhno k vrachu.","ti-[bye] [nuj]-na k vra-[çu].","Doktora gitmen gerek."],
  ["Выздор+авливай!","Vyzdoravlivay!","vız-da-[rav]-li-vay!","Çabuk iyileş! (geçmiş olsun)"],
  ["Как ты себ+я ч+увствуешь?","Kak ty sebya chuvstvuyesh’?","kak tı si-[bya] [çus]-tvu-yiş?","Kendini nasıl hissediyorsun?"]
 ]}
]);

window.DATA_DIALOGS = window.DATA_DIALOGS.concat([
 {name:"4. Okul ve arkadaşlar", lv:2, lines:[
  ["S","Как дел+а в шк+оле?","Kak dela v shkole?","kag di-[la] f-[şko]-lye?","Okulda işler nasıl?"],
  ["O","Хорош+о. Сег+одня у мен+я был+а матем+атика.","Khorosho. Segodnya u menya byla matematika.","ha-ra-[şo]. si-[vod]-nya u mi-[nya] bı-[la] ma-ti-[ma]-ti-ka.","İyi. Bugün matematik dersim vardı."],
  ["S","Тебе нр+авится матем+атика?","Tebe nravitsya matematika?","ti-[bye] [nra]-vit-sya ma-ti-[ma]-ti-ka?","Matematiği seviyor musun?"],
  ["O","Да, +это легк+о. А англ+ийский тр+удно.","Da, eto legko. A angliyskiy trudno.","[da], [e]-ta lih-[ko]. a an-[gliy]-skiy [trud]-na.","Evet, kolay. Ama İngilizce zor."],
  ["S","У теб+я есть друзь+я в кл+ассе?","U tebya yest’ druz’ya v klasse?","u ti-[bya] yest’ dru-[zya] f [kla]-sye?","Sınıfta arkadaşların var mı?"],
  ["O","Да, у мен+я мн+ого друз+ей. Мы игр+аем в футб+ол.","Da, u menya mnogo druzey. My igrayem v futbol.","[da], u mi-[nya] [mno]-ga dru-[zyey]. mı ig-[ra]-yim f fud-[bol].","Evet, çok arkadaşım var. Futbol oynuyoruz."],
  ["S","Молод+ец! Я рад.","Molodets! Ya rad.","ma-la-[dyets]! ya [rat].","Aferin! Sevindim."],
  ["O","П+апа, а ты когд+а при+едешь?","Papa, a ty kogda priyedesh’?","[pa]-pa, a tı kag-[da] pri-[ye]-diş?","Baba, sen ne zaman geleceksin?"]
 ]},
 {name:"5. Hastalık: geçmiş olsun", lv:2, lines:[
  ["S","Как ты себ+я ч+увствуешь?","Kak ty sebya chuvstvuyesh’?","kak tı si-[bya] [çus]-tvu-yiş?","Kendini nasıl hissediyorsun?"],
  ["O","Мне пл+охо. У мен+я бол+ит голов+а.","Mne plokho. U menya bolit golova.","mnye [plo]-ha. u mi-[nya] ba-[lit] ga-la-[va].","Kötüyüm. Başım ağrıyor."],
  ["S","У теб+я температ+ура?","U tebya temperatura?","u ti-[bya] tim-pi-ra-[tu]-ra?","Ateşin var mı?"],
  ["O","Да, тр+идцать в+осемь.","Da, tridtsat’ vosem’.","[da], [tri]-tsat’ [vo]-sim’.","Evet, otuz sekiz."],
  ["S","Ты пр+инял лек+арство?","Ty prinyal lekarstvo?","tı [pri]-nil li-[kar]-stva?","İlaç aldın mı?"],
  ["O","Ещё нет.","Yeshchyo net.","yi-[ş’o] [nyet].","Henüz değil."],
  ["S","Прим+и лек+арство и ляг сп+ать.","Primi lekarstvo i lyag spat’.","pri-[mi] li-[kar]-stva i [lyak] [spat’].","İlacı al ve yat uyu."],
  ["S","Выздор+авливай! Я позвон+ю з+автра.","Vyzdoravlivay! Ya pozvonyu zavtra.","vız-da-[rav]-li-vay! ya paz-va-[nyu] [zaf]-tra.","Geçmiş olsun! Yarın arayacağım."]
 ]},
 {name:"6. Kafede (resmi “вы”)", lv:2, lines:[
  ["S","Здр+авствуйте! М+ожно мен+ю?","Zdravstvuyte! Mozhno menyu?","[zdras]-tvuy-tye! [mo]-jna mi-[nyu]?","Merhaba! Menü alabilir miyim?"],
  ["O","Кон+ечно. Что вы б+удете?","Konechno. Chto vy budete?","ka-[nyeş]-na. şto [vı] [bu]-di-tye?","Tabii. Ne alırsınız?"],
  ["S","Мне ч+ай и мор+оженое.","Mne chay i morozhenoye.","mnye [çay] i ma-[ro]-jı-na-ye.","Bana çay ve dondurma."],
  ["O","Что-ниб+удь ещё?","Chto-nibud’ yeshchyo?","şto-ni-[but’] yi-[ş’o]?","Başka bir şey?"],
  ["S","Нет, спас+ибо. Счёт, пож+алуйста.","Net, spasibo. Schyot, pozhaluysta.","[nyet], spa-[si]-ba. [ş’ot] pa-[ja]-lu-sta.","Hayır, teşekkürler. Hesap lütfen."],
  ["O","Сто пятьдес+ят рубл+ей.","Sto pyat’desyat rubley.","[sto] pi-di-[syat] rub-[lyey].","Yüz elli ruble."],
  ["S","Пож+алуйста. Спас+ибо!","Pozhaluysta. Spasibo!","pa-[ja]-lu-sta. spa-[si]-ba!","Buyurun. Teşekkürler!"],
  ["O","Приход+ите ещё!","Prikhodite yeshchyo!","pri-ha-[di]-tye yi-[ş’o]!","Yine bekleriz!"]
 ]},
 {name:"7. Sana geleceğim!", lv:2, lines:[
  ["S","Сын+ок, у мен+я хор+ошая н+овость!","Synok, u menya khoroshaya novost’!","sı-[nok], u mi-[nya] ha-[ro]-şa-ya [no]-vast’!","Oğlum, güzel bir haberim var!"],
  ["O","Как+ая?","Kakaya?","ka-[ka]-ya?","Ne?"],
  ["S","Я при+еду к теб+е в и+юне.","Ya priyedu k tebe v iyune.","ya pri-[ye]-du k ti-[bye] v i-[yu]-nye.","Haziranda sana geleceğim."],
  ["O","Ур+а! Пр+авда?","Ura! Pravda?","u-[ra]! [prav]-da?","Yaşasın! Gerçekten mi?"],
  ["S","Да. Я куп+ил бил+ет.","Da. Ya kupil bilet.","[da]. ya ku-[pil] bi-[lyet].","Evet. Bilet aldım."],
  ["O","Ск+олько дней ты б+удешь?","Skol’ko dney ty budesh’?","[skol’]-ka [dnyey] tı [bu]-diş?","Kaç gün kalacaksın?"],
  ["S","Нед+елю. Мы пойд+ём в парк и в кин+о.","Nedelyu. My poydyom v park i v kino.","ni-[dye]-lyu. mı pay-[dyom] f [park] i f ki-[no].","Bir hafta. Parka ve sinemaya gideceğiz."],
  ["O","Я так жду!","Ya tak zhdu!","ya [tak] [jdu]!","Çok bekliyorum!"],
  ["S","Я т+оже. Я теб+я любл+ю.","Ya tozhe. Ya tebya lyublyu.","ya [to]-jı. ya ti-[bya] lyub-[lyu].","Ben de. Seni seviyorum."]
 ]}
]);
