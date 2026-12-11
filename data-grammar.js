// Gramer dersleri. Biçim:
//  {{Rusça|Latin|Türkçe okunuş|anlam}}  -> örnek cümle kutusu
//  <<Rusça|Türkçe okunuş>>              -> tablo hücresi (dokununca sesli okur)
window.DATA_GRAMMAR = [
{
 id:"g1", title:"1. Cinsiyet ve “olmak” fiili yok", sub:"Her isim eril, dişil ya da nötr",
 html:`
<p>Rusçada her isim bir <b>cinsiyete</b> sahiptir. Bunu sondan tanırsın:</p>
<table class="gt">
<tr><th>Cinsiyet</th><th>Genelde sonu</th><th>Örnek</th></tr>
<tr><td>Eril</td><td>ünsüz</td><td><<д+ом|[dom]>> ev · <<ст+ол|[stol]>> masa · <<сын|[sın]>> oğul</td></tr>
<tr><td>Dişil</td><td>-а, -я</td><td><<м+ама|[ma]-ma>> anne · <<сестр+а|si-[stra]>> kız kardeş</td></tr>
<tr><td>Nötr</td><td>-о, -е</td><td><<окн+о|ak-[no]>> pencere · <<м+оре|[mo]-rye>> deniz</td></tr>
</table>
<p class="note">İstisna: <b>папа</b>, <b>дедушка</b> -а ile biter ama erildir (erkek oldukları için). <b>день</b> eril, <b>ночь</b> dişildir (-ь ile biten kelimelerin cinsiyetini öğrenmek gerekir).</p>
<h3>Şimdiki zamanda “olmak” söylenmez</h3>
<p>Türkçedeki “-dir / -im” gibi bir ek yok. Sadece iki kelimeyi yan yana koyarsın:</p>
{{Я тур+ок.|Ya turok.|ya tu-[rok].|Ben Türküm.}}
{{Эт+о мой сын.|Eto moy syn.|[e]-ta moy [sın].|Bu benim oğlum.}}
{{Мама д+ома.|Mama doma.|[ma]-ma [do]-ma.|Anne evde.}}
<h3>Sıfat ve “benim” kelimesi isme uyar</h3>
<table class="gt">
<tr><th></th><th>Eril</th><th>Dişil</th><th>Nötr</th><th>Çoğul</th></tr>
<tr><td>benim</td><td><<мой|[moy]>></td><td><<мо+я|ma-[ya]>></td><td><<моё|ma-[yo]>></td><td><<мо+и|ma-[i]>></td></tr>
<tr><td>yeni</td><td><<н+овый|[no]-vıy>></td><td><<н+овая|[no]-va-ya>></td><td><<н+овое|[no]-va-ye>></td><td><<н+овые|[no]-vı-ye>></td></tr>
<tr><td>güzel</td><td><<крас+ивый|kra-[si]-vıy>></td><td><<крас+ивая|kra-[si]-va-ya>></td><td><<крас+ивое|kra-[si]-va-ye>></td><td><<крас+ивые|kra-[si]-vı-ye>></td></tr>
</table>
{{Мой сын хорош+ий.|Moy syn khoroshiy.|[moy] [sın] ha-[ro]-şıy.|Oğlum iyi biridir.}}
{{Моя м+ама крас+ивая.|Moya mama krasivaya.|ma-[ya] [ma]-ma kra-[si]-va-ya.|Annem güzel.}}
`
},
{
 id:"g2", title:"2. Zamanlar ve fiil “görünüşü”", sub:"İngilizcedeki 12 zaman yerine 3 zaman + 2 görünüş",
 html:`
<p><b>Önemli gerçek:</b> Rusçada İngilizcedeki gibi 12-18 zaman yok. Sadece <b>3 zaman</b> var: geçmiş, şimdiki, gelecek. İngilizcedeki “continuous” ve “perfect” ayrımını Rusça <b>fiil görünüşüyle</b> yapar:</p>
<ul>
<li><b>Devam eden / tekrarlanan (NSV)</b>: süreci anlatır. <span class="ru">д+елать</span> — yapmak, yapıyor olmak, alışkanlıkla yapmak.</li>
<li><b>Tamamlanan (SV)</b>: sonucu, bitişi anlatır. <span class="ru">сд+елать</span> — yapıp bitirmek.</li>
</ul>
<p>Her fiilin genelde iki biçimi vardır (çift). Bu yüzden “6 temel kalıp” şöyle:</p>
<table class="gt">
<tr><th>#</th><th>Kalıp</th><th>Örnek</th><th>Anlam</th></tr>
<tr><td>1</td><td>Şimdiki</td><td><<Я чит+аю.|ya çi-[ta]-yu.>></td><td>Okuyorum.</td></tr>
<tr><td>2</td><td>Geçmiş, devam eden</td><td><<Я чит+ал.|ya çi-[tal].>></td><td>Okuyordum / okurdum.</td></tr>
<tr><td>3</td><td>Geçmiş, tamamlanan</td><td><<Я прочит+ал.|ya pra-çi-[tal].>></td><td>Okudum (bitirdim).</td></tr>
<tr><td>4</td><td>Gelecek, devam eden</td><td><<Я б+уду чит+ать.|ya [bu]-du çi-[tat’].>></td><td>Okuyor olacağım.</td></tr>
<tr><td>5</td><td>Gelecek, tamamlanan</td><td><<Я прочит+аю.|ya pra-çi-[ta]-yu.>></td><td>Okuyup bitireceğim.</td></tr>
<tr><td>6</td><td>Emir</td><td><<Чит+ай!|çi-[tay]!>> <<Прочит+ай!|pra-çi-[tay]!>></td><td>Oku! / Oku (bitir)!</td></tr>
</table>
<p class="note"><b>İngilizce “present perfect” (I have done) için ayrı zaman yok.</b> “Yaptım” sonucu önemliyse tamamlanan geçmiş (<span class="ru">я сд+елал</span>) kullanılır. Yani istediğin “şimdiki geçmiş zaman” sorunu Rusçada yok, işin kolay.</p>
<h3>Hangi görünüşü seçmeliyim?</h3>
<p>Pratik ipucu: <b>всегд+а</b> (her zaman), <b>ч+асто</b> (sık sık), <b>к+аждый день</b> (her gün), <b>д+олго</b> (uzun süre) → <b>devam eden</b>. <b>уж+е</b> (artık/çoktan), <b>вдр+уг</b> (birden), <b>наконец</b> (nihayet) ve “bitirdim, oldu” anlamı → <b>tamamlanan</b>.</p>
{{Я к+аждый день игр+аю.|Ya kazhdyy den’ igrayu.|ya [kaj]-dıy dyen’ ig-[ra]-yu.|Her gün oynuyorum.}}
{{Я уж+е сд+елал ур+оки.|Ya uzhe sdelal uroki.|ya u-[je] [zdye]-lal u-[ro]-ki.|Ödevimi çoktan yaptım.}}
<h3>En çok kullanacağın görünüş çiftleri</h3>
<table class="gt">
<tr><th>Devam eden</th><th>Tamamlanan</th><th>Anlam</th></tr>
<tr><td><<д+елать|[dye]-lat’>></td><td><<сд+елать|[zdye]-lat’>></td><td>yapmak</td></tr>
<tr><td><<чит+ать|çi-[tat’]>></td><td><<прочит+ать|pra-çi-[tat’]>></td><td>okumak</td></tr>
<tr><td><<пис+ать|pi-[sat’]>></td><td><<напис+ать|na-pi-[sat’]>></td><td>yazmak</td></tr>
<tr><td><<звон+ить|zva-[nit’]>></td><td><<позвон+ить|paz-va-[nit’]>></td><td>telefon etmek</td></tr>
<tr><td><<смотр+еть|smat-[ryet’]>></td><td><<посмотр+еть|pa-smat-[ryet’]>></td><td>bakmak, izlemek</td></tr>
<tr><td><<говор+ить|ga-va-[rit’]>></td><td><<сказ+ать|ska-[zat’]>></td><td>konuşmak / söylemek</td></tr>
<tr><td><<покуп+ать|pa-ku-[pat’]>></td><td><<куп+ить|ku-[pit’]>></td><td>satın almak</td></tr>
<tr><td><<есть|[yest’]>></td><td><<съесть|[syest’]>></td><td>yemek / yiyip bitirmek</td></tr>
<tr><td><<уч+ить|u-[çit’]>></td><td><<в+ыучить|[vı]-u-çit’>></td><td>öğrenmek / ezberleyip öğrenmek</td></tr>
</table>
`
},
{
 id:"g3", title:"3. Şimdiki zaman çekimi", sub:"Fiil kişiye göre değişir",
 html:`
<p>Mastar (<span class="ru">-ть</span> ile biten hali) kişiye göre değişir. İki ana grup var. İkisini de tablodan ezberle, gerisi bunların kopyası:</p>
<h3>1. grup: <span class="ru">чит+ать</span> (okumak) — -аю, -аешь, -ает…</h3>
<table class="gt">
<tr><td>я</td><td><<чит+аю|çi-[ta]-yu>></td><td>ben okuyorum</td></tr>
<tr><td>ты</td><td><<чит+аешь|çi-[ta]-yiş>></td><td>sen okuyorsun</td></tr>
<tr><td>он / она</td><td><<чит+ает|çi-[ta]-yit>></td><td>o okuyor</td></tr>
<tr><td>мы</td><td><<чит+аем|çi-[ta]-yim>></td><td>biz okuyoruz</td></tr>
<tr><td>вы</td><td><<чит+аете|çi-[ta]-yi-tye>></td><td>siz okuyorsunuz</td></tr>
<tr><td>они</td><td><<чит+ают|çi-[ta]-yut>></td><td>onlar okuyor</td></tr>
</table>
<p>Aynı kalıpla: <span class="ru">д+елать</span> (я д+елаю), <span class="ru">раб+отать</span> (я раб+отаю), <span class="ru">игр+ать</span> (я игр+аю), <span class="ru">зн+ать</span> (я зн+аю), <span class="ru">поним+ать</span> (я поним+аю), <span class="ru">скуч+ать</span> (я скуч+аю).</p>
<h3>2. grup: <span class="ru">говор+ить</span> (konuşmak) — -ю, -ишь, -ит…</h3>
<table class="gt">
<tr><td>я</td><td><<говор+ю|ga-va-[ryu]>></td><td>ben konuşuyorum</td></tr>
<tr><td>ты</td><td><<говор+ишь|ga-va-[riş]>></td><td>sen konuşuyorsun</td></tr>
<tr><td>он / она</td><td><<говор+ит|ga-va-[rit]>></td><td>o konuşuyor</td></tr>
<tr><td>мы</td><td><<говор+им|ga-va-[rim]>></td><td>biz konuşuyoruz</td></tr>
<tr><td>вы</td><td><<говор+ите|ga-va-[ri]-tye>></td><td>siz konuşuyorsunuz</td></tr>
<tr><td>они</td><td><<говор+ят|ga-va-[ryat]>></td><td>onlar konuşuyor</td></tr>
</table>
<h3>En çok kullanacağın düzensiz fiiller</h3>
<table class="gt">
<tr><th></th><th><span class="ru">хот+еть</span> istemek</th><th><span class="ru">мочь</span> -ebilmek</th><th><span class="ru">жить</span> yaşamak</th><th><span class="ru">люб+ить</span> sevmek</th></tr>
<tr><td>я</td><td><<хоч+у|ha-[çu]>></td><td><<мог+у|ma-[gu]>></td><td><<жив+у|jı-[vu]>></td><td><<любл+ю|lyub-[lyu]>></td></tr>
<tr><td>ты</td><td><<х+очешь|[ho]-çiş>></td><td><<м+ожешь|[mo]-jış>></td><td><<жив+ёшь|jı-[vyoş]>></td><td><<л+юбишь|[lyu]-biş>></td></tr>
<tr><td>он/она</td><td><<х+очет|[ho]-çit>></td><td><<м+ожет|[mo]-jıt>></td><td><<жив+ёт|jı-[vyot]>></td><td><<л+юбит|[lyu]-bit>></td></tr>
<tr><td>мы</td><td><<хот+им|ha-[tim]>></td><td><<м+ожем|[mo]-jım>></td><td><<жив+ём|jı-[vyom]>></td><td><<л+юбим|[lyu]-bim>></td></tr>
<tr><td>вы</td><td><<хот+ите|ha-[ti]-tye>></td><td><<м+ожете|[mo]-jı-tye>></td><td><<жив+ёте|jı-[vyo]-tye>></td><td><<л+юбите|[lyu]-bi-tye>></td></tr>
<tr><td>они</td><td><<хот+ят|ha-[tyat]>></td><td><<м+огут|[mo]-gut>></td><td><<жив+ут|jı-[vut]>></td><td><<л+юбят|[lyu]-blyat>></td></tr>
</table>
<h3>Kalıp olarak öğren</h3>
{{Я хоч+у говор+ить по-р+усски.|Ya khochu govorit’ po-russki.|ya ha-[çu] ga-va-[rit’] pa-[rus]-ki.|Rusça konuşmak istiyorum.}}
{{Ты мож+ешь позвон+ить?|Ty mozhesh’ pozvonit’?|tı [mo]-jış paz-va-[nit’]?|Arayabilir misin?}}
{{Я жив+у в Т+урции.|Ya zhivu v Turtsii.|ya jı-[vu] f-[tur]-tsı-i.|Türkiye'de yaşıyorum.}}
<p class="note">Kural: <b>хотеть</b> / <b>мочь</b> + mastar = “istiyorum yapmak / yapabilirim”. İkinci fiil <b>mastar</b> (çekimsiz) kalır.</p>
`
},
{
 id:"g4", title:"4. Geçmiş zaman", sub:"En kolay zaman: kişi yok, cinsiyet var",
 html:`
<p>Geçmiş zamanda kişi ekleri yoktur (ben/sen/o aynı). Mastarın <span class="ru">-ть</span>'sini at, <b>-л / -ла / -ло / -ли</b> ekle. Seçim <b>konuşanın cinsiyetine</b> bağlıdır:</p>
<table class="gt">
<tr><th></th><th>Eril</th><th>Dişil</th><th>Nötr</th><th>Çoğul</th></tr>
<tr><td>çalışmak</td><td><<раб+отал|ra-[bo]-tal>></td><td><<раб+отала|ra-[bo]-ta-la>></td><td><<раб+отало|ra-[bo]-ta-la>></td><td><<раб+отали|ra-[bo]-ta-li>></td></tr>
<tr><td>olmak</td><td><<был|[bıl]>></td><td><<был+а|bı-[la]>></td><td><<б+ыло|[bı]-la>></td><td><<б+ыли|[bı]-li>></td></tr>
<tr><td>gitmek (yaya)</td><td><<шёл|[şol]>></td><td><<шла|[şla]>></td><td><<шло|[şlo]>></td><td><<шли|[şli]>></td></tr>
</table>
<p>Sen erkeksin, bu yüzden <b>-л</b> ile biten eril biçimleri kullanırsın. Oğlun da erkek olduğu için o da <b>-л</b>, annesi ise <b>-ла</b> der.</p>
{{Я раб+отал вчер+а.|Ya rabotal vchera.|ya ra-[bo]-tal fçi-[ra].|Dün çalıştım.}}
{{Я был в шк+оле.|Ya byl v shkole.|ya [bıl] f-[şko]-lye.|Okuldaydım.}}
{{Что ты д+елал?|Chto ty delal?|şto tı [dye]-lal?|Ne yapıyordun?}}
{{Я сд+елал ур+оки.|Ya sdelal uroki.|ya [zdye]-lal u-[ro]-ki.|Ödevimi yaptım.}}
<p class="note">Bir kez bu kalıbı oturtursan, hangi fiille olursa olsun geçmişi söyleyebilirsin. Düzensizler çok az: <span class="ru">идт+и</span> → шёл/шла, <span class="ru">мочь</span> → мог/могл+а.</p>
`
},
{
 id:"g5", title:"5. Gelecek zaman", sub:"“Olacağım” ve “yapacağım”",
 html:`
<p>İki yolu var:</p>
<p><b>A) Devam eden gelecek:</b> <span class="ru">быть</span>'in gelecek çekimi + mastar.</p>
<table class="gt">
<tr><td>я</td><td><<б+уду|[bu]-du>></td><td>ben …yor olacağım</td></tr>
<tr><td>ты</td><td><<б+удешь|[bu]-diş>></td><td></td></tr>
<tr><td>он / она</td><td><<б+удет|[bu]-dit>></td><td></td></tr>
<tr><td>мы</td><td><<б+удем|[bu]-dim>></td><td></td></tr>
<tr><td>вы</td><td><<б+удете|[bu]-di-tye>></td><td></td></tr>
<tr><td>они</td><td><<б+удут|[bu]-dut>></td><td></td></tr>
</table>
{{Я б+уду раб+отать.|Ya budu rabotat’.|ya [bu]-du ra-[bo]-tat’.|Çalışıyor olacağım.}}
{{Мы б+удем игр+ать вм+есте.|My budem igrat’ vmeste.|mı [bu]-dim ig-[rat’] [vmye]-stye.|Birlikte oynayacağız.}}
<p><b>B) Tamamlanan gelecek:</b> tamamlanan (SV) fiili <b>şimdiki zaman gibi çek</b>, anlamı gelecek olur. Kesin yapacağın, biteceği işlerde bunu kullan:</p>
{{Я позвон+ю теб+е з+автра.|Ya pozvonyu tebe zavtra.|ya paz-va-[nyu] ti-[bye] [zaf]-tra.|Yarın seni arayacağım.}}
{{Я напиш+у теб+е.|Ya napishu tebe.|ya na-pi-[şu] ti-[bye].|Sana yazacağım.}}
{{Я при+еду к теб+е.|Ya priyedu k tebe.|ya pri-[ye]-du k ti-[bye].|Sana geleceğim.}}
<p class="note">Özet: “yarın aramak” → <b>позвон+ю</b> (sonuç), “yarın çalışıyor olacağım” → <b>б+уду раб+отать</b> (süreç).</p>
`
},
{
 id:"g6", title:"6. Haller (isim çekimi)", sub:"En zor ama en önemli konu",
 html:`
<p>Rusçada isimler <b>görevine göre sonu değişir</b>. Türkçedeki -i, -e, -de, -le gibi ekler gibi düşün. 6 hal var:</p>
<table class="gt">
<tr><th>Hal</th><th>Soru</th><th>Türkçe karşılığı</th><th>Örnek</th></tr>
<tr><td>Yalın</td><td>кто? что?</td><td>özne</td><td><<м+ама|[ma]-ma>> anne</td></tr>
<tr><td>Tamlayan (род.)</td><td>кого? чего?</td><td>-in, yok</td><td><<н+ет м+амы|nyet [ma]-mı>> anne yok</td></tr>
<tr><td>Yönelme (дат.)</td><td>кому?</td><td>-e (kişiye)</td><td><<Я звон+ю м+аме.|ya zva-[nyu] [ma]-mye.>></td></tr>
<tr><td>Belirtme (вин.)</td><td>кого? что?</td><td>-i</td><td><<Я любл+ю м+аму.|ya lyub-[lyu] [ma]-mu.>></td></tr>
<tr><td>Araç (твор.)</td><td>с кем? с чем?</td><td>-le / ile</td><td><<с м+амой|s [ma]-moy>> anneyle</td></tr>
<tr><td>Bulunma (пред.)</td><td>о ком? где?</td><td>-de</td><td><<в шк+оле|f-[şko]-lye>> okulda</td></tr>
</table>
<h3>Tekil isim sonları</h3>
<table class="gt">
<tr><th>Hal</th><th>Eril (<span class="ru">сын</span>)</th><th>Dişil (<span class="ru">м+ама</span>)</th><th>Nötr (<span class="ru">окн+о</span>)</th></tr>
<tr><td>Yalın</td><td><<сын|[sın]>></td><td><<м+ама|[ma]-ma>></td><td><<окн+о|ak-[no]>></td></tr>
<tr><td>Tamlayan</td><td><<сын+а|sı-[na]>></td><td><<м+амы|[ma]-mı>></td><td><<окн+а|ak-[na]>></td></tr>
<tr><td>Yönelme</td><td><<сын+у|sı-[nu]>></td><td><<м+аме|[ma]-mye>></td><td><<окн+у|ak-[nu]>></td></tr>
<tr><td>Belirtme</td><td><<сын+а|sı-[na]>></td><td><<м+аму|[ma]-mu>></td><td><<окн+о|ak-[no]>></td></tr>
<tr><td>Araç</td><td><<сын+ом|sı-[nom]>></td><td><<м+амой|[ma]-moy>></td><td><<окн+ом|ak-[nom]>></td></tr>
<tr><td>Bulunma</td><td><<сын+е|sı-[nye]>></td><td><<м+аме|[ma]-mye>></td><td><<окн+е|ak-[nye]>></td></tr>
</table>
<p class="note">Eril canlılarda (oğul, baba, kedi…) belirtme hali tamlayan haliyle aynıdır (<span class="ru">Я любл+ю сын+а</span>). Cansızlarda (ev, masa) belirtme hali yalınla aynıdır.</p>
<h3>“Ben, sen, o” çekimi</h3>
<table class="gt">
<tr><th>Yalın</th><th>Tamlayan / Belirtme</th><th>Yönelme</th><th>Araç</th><th>Bulunma</th></tr>
<tr><td><<я|ya>></td><td><<мен+я|mi-[nya]>></td><td><<мн+е|[mnye]>></td><td><<мн+ой|[mnoy]>></td><td>обо мн+е</td></tr>
<tr><td><<ты|[tı]>></td><td><<теб+я|ti-[bya]>></td><td><<теб+е|ti-[bye]>></td><td><<тоб+ой|ta-[boy]>></td><td>о теб+е</td></tr>
<tr><td><<он|[on]>></td><td><<ег+о|ye-[vo]>></td><td><<ем+у|ye-[mu]>></td><td><<им|[im]>></td><td>о нём</td></tr>
<tr><td><<она|a-[na]>></td><td><<её|ye-[yo]>></td><td><<ей|[yey]>></td><td><<ей|[yey]>></td><td>о н+ей</td></tr>
<tr><td><<мы|[mı]>></td><td><<нас|[nas]>></td><td><<нам|[nam]>></td><td><<н+ами|[na]-mi>></td><td>о нас</td></tr>
<tr><td><<вы|[vı]>></td><td><<вас|[vas]>></td><td><<вам|[vam]>></td><td><<в+ами|[va]-mi>></td><td>о вас</td></tr>
<tr><td><<они|a-[ni]>></td><td><<их|[ih]>></td><td><<им|[im]>></td><td><<+ими|[i]-mi>></td><td>о н+их</td></tr>
</table>
<h3>Hemen işine yarayacak kalıplar</h3>
{{Я любл+ю теб+я.|Ya lyublyu tebya.|ya lyub-[lyu] ti-[bya].|Seni seviyorum.}}
{{Я скуч+аю по теб+е.|Ya skuchayu po tebe.|ya sku-[ça]-yu pa ti-[bye].|Seni özlüyorum. (по + bulunma hali)}}
{{Я говор+ю с тоб+ой.|Ya govoryu s toboy.|ya ga-va-[ryu] s ta-[boy].|Seninle konuşuyorum.}}
{{Я игр+аю с тоб+ой.|Ya igrayu s toboy.|ya ig-[ra]-yu s ta-[boy].|Seninle oynuyorum.}}
{{Я ид+у в шк+олу.|Ya idu v shkolu.|ya i-[du] f-[şko]-lu.|Okula gidiyorum. (yön → belirtme hali)}}
{{Я в шк+оле.|Ya v shkole.|ya f-[şko]-lye.|Okuldayım. (yer → bulunma hali)}}
<p class="note">Bu tablolar ilk seferde göz korkutur. Hepsini ezberleme: önce <b>мне, тебе, меня, тебя, мной, тобой</b> ve <b>-е (bulunma)</b> ile başla; kalanı kullandıkça oturur.</p>
`
},
{
 id:"g7", title:"7. “Var / yok”, “yaşım”, “hoşuma gider”", sub:"Rusçanın tersine çalışan kalıpları",
 html:`
<p>Rusçada “sahip olmak” fiili yok; <b>“bende var”</b> denir:</p>
{{У мен+я есть сын.|U menya yest’ syn.|u mi-[nya] yest’ [sın].|Benim oğlum var.}}
{{У теб+я есть телеф+он?|U tebya yest’ telefon?|u ti-[bya] yest’ ti-li-[fon]?|Telefonun var mı?}}
{{У мен+я нет вр+емени.|U menya net vremeni.|u mi-[nya] nyet [vrye]-mi-ni.|Zamanım yok.}}
<p class="note">“Yok” için <b>нет</b> + tamlayan hali kullanılır (<span class="ru">нет вр+емени</span> zamanım yok, <span class="ru">нет д+енег</span> param yok).</p>
<h3>Yaş, beğenme, ihtiyaç: kişi “yönelme” halindedir</h3>
<p>Bu kalıplarda “ben” yerine <b>мне</b> (bana) kullanılır:</p>
{{Мне сорок два г+ода.|Mne sorok dva goda.|mnye [so]-rak dva [go]-da.|Ben 42 yaşındayım. (Yaş: мне … лет/года)}}
{{Мне нр+авится м+узыка.|Mne nravitsya muzyka.|mnye [nra]-vit-sya [mu]-zı-ka.|Müziği seviyorum (hoşuma gidiyor).}}
{{Мне н+ужно идт+и.|Mne nuzhno idti.|mnye [nuj]-na it-[ti].|Gitmem gerek.}}
{{Мне хол+одно.|Mne kholodno.|mnye ha-[lod]-na.|Üşüyorum / hava soğuk.}}
<p>Aynı kalıbı oğluna da sorabilirsin:</p>
{{Ск+олько теб+е лет?|Skol’ko tebe let?|[skol’]-ka ti-[bye] lyet?|Kaç yaşındasın?}}
{{Тебе нр+авится шк+ола?|Tebe nravitsya shkola?|ti-[bye] [nra]-vit-sya ş-[ko]-la?|Okulu seviyor musun?}}
`
},
{
 id:"g8", title:"8. Olumsuz cümle ve soru", sub:"не, нет, ничего",
 html:`
<p><b>Olumsuzluk</b> fiilin önüne <b>не</b> gelir. Cümlede “hiç, asla” varsa Rusça <b>çifte olumsuz</b> kullanır, bu doğrudur:</p>
{{Я не поним+аю.|Ya ne ponimayu.|ya ni pa-ni-[ma]-yu.|Anlamıyorum.}}
{{Я ничег+о не зн+аю.|Ya nichego ne znayu.|ya ni-çi-[vo] ni [zna]-yu.|Hiçbir şey bilmiyorum.}}
{{Я никогд+а не игр+аю.|Ya nikogda ne igrayu.|ya ni-kag-[da] ni ig-[ra]-yu.|Asla oynamam.}}
<p><b>нет</b> bağımsız “hayır” ve “yok” demektir; <b>не</b> fiilden önce gelir.</p>
<h3>Soru yapmak çok kolay</h3>
<p>Kelime sırası değişmez. Sadece <b>sesini yükselterek</b> sorarsın (yazıda “?” yeter):</p>
{{Ты раб+отаешь?|Ty rabotayesh?|tı ra-[bo]-ta-yiş?|Çalışıyor musun?}}
{{Ты хоч+ешь есть?|Ty khochesh’ yest’?|tı [ho]-çiş yest’?|Yemek yemek istiyor musun?}}
{{Где ты?|Gde ty?|[gdye] [tı]?|Neredesin?}}
{{Когд+а ты прид+ёшь?|Kogda ty pridyosh’?|kag-[da] tı pri-[dyoş]?|Ne zaman geleceksin?}}
<p>Soru kelimelerini “Kelimeler → Soru kelimeleri” bölümünden çalış.</p>
`
},
{
 id:"g9", title:"9. Emir, rica ve nezaket", sub:"ты / вы ayrımı da burada",
 html:`
<p><b>ты</b> = samimi “sen” (oğlun, arkadaş, aile). <b>вы</b> = resmi “siz” (yabancı, otel müdürü) ya da “sizler”. Oğluna her zaman <b>ты</b>.</p>
<h3>Emir</h3>
<table class="gt">
<tr><th>Fiil</th><th>ты</th><th>вы</th></tr>
<tr><td>çalış / çalışın</td><td><<раб+отай!|ra-[bo]-tay>></td><td><<раб+отайте!|ra-[bo]-tay-tye>></td></tr>
<tr><td>söyle / söyleyin</td><td><<скаж+и!|ska-[jı]>></td><td><<скаж+ите!|ska-[jı]-tye>></td></tr>
<tr><td>ara / arayın</td><td><<позвон+и!|paz-va-[ni]>></td><td><<позвон+ите!|paz-va-[ni]-tye>></td></tr>
<tr><td>bekle</td><td><<подожд+и!|pa-da-[jdi]>></td><td><<подожд+ите!|pa-da-[jdi]-tye>></td></tr>
</table>
<h3>Çok kullanışlı nezaket kalıpları</h3>
{{Дав+ай!|Davay!|da-[vay]!|Hadi! / Haydi yapalım! (+ biz: давай поиграем = oynayalım)}}
{{М+ожно?|Mozhno?|[mo]-jna?|Olur mu? / Yapabilir miyim?}}
{{Я хот+ел бы…|Ya khotel by…|ya ha-[tyel] bı…|…isterdim.}}
{{Пож+алуйста.|Pozhaluysta.|pa-[ja]-lu-sta.|Lütfen / rica ederim.}}
{{Спас+ибо!|Spasibo!|spa-[si]-ba!|Teşekkürler!}}
`
},
{
 id:"g10", title:"10. “Gitmek” fiilleri", sub:"идти / ехать ve gelmek",
 html:`
<p>Rusçada <b>“gitmek”</b> iki ayrı fiildir: yaya mı, araçla mı?</p>
<table class="gt">
<tr><th></th><th><span class="ru">идт+и</span> (yürüyerek)</th><th><span class="ru">+ехать</span> (araçla)</th></tr>
<tr><td>я</td><td><<ид+у|i-[du]>></td><td><<+еду|[ye]-du>></td></tr>
<tr><td>ты</td><td><<ид+ёшь|i-[dyoş]>></td><td><<+едешь|[ye]-dyiş>></td></tr>
<tr><td>он/она</td><td><<ид+ёт|i-[dyot]>></td><td><<+едет|[ye]-dyit>></td></tr>
<tr><td>мы</td><td><<ид+ём|i-[dyom]>></td><td><<+едем|[ye]-dyim>></td></tr>
<tr><td>вы</td><td><<ид+ёте|i-[dyo]-tye>></td><td><<+едете|[ye]-dyi-tye>></td></tr>
<tr><td>они</td><td><<ид+ут|i-[dut]>></td><td><<+едут|[ye]-dut>></td></tr>
</table>
<p><b>Gelmek</b> için tamamlanan fiiller: <span class="ru">прийт+и</span> (yaya gelmek) ve <span class="ru">приезж+ать/приех+ать</span> (araçla). Pratik olarak şunu bil:</p>
{{Я при+еду к теб+е.|Ya priyedu k tebe.|ya pri-[ye]-du k ti-[bye].|Sana geleceğim (araçla).}}
{{Я +еду в Р+оссию.|Ya yedu v Rossiyu.|ya [ye]-du v ra-[si]-yu.|Rusya'ya gidiyorum.}}
{{Ты ид+ёшь в шк+олу?|Ty idyosh’ v shkolu?|tı i-[dyoş] f-[şko]-lu?|Okula mı gidiyorsun?}}
<p class="note">Yer/yön farkı: <b>в шк+оле</b> (okul<b>da</b>, bulunma hali) ↔ <b>в шк+олу</b> (okul<b>a</b>, belirtme hali). Bu fark Rusçanın en sık hata yapılan yerlerindendir.</p>
`
}
];
