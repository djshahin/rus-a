// Orta seviye gramer dersleri (lv:2)
window.DATA_GRAMMAR = window.DATA_GRAMMAR.concat([
{
 id:"g11", lv:2, title:"11. Çoğul isimler", sub:"-ы / -и / -а ve en sık istisnalar",
 html:`
<p>Çoğul çoğunlukla <b>-ы</b> (sert ünsüzden sonra) ya da <b>-и</b> (г, к, х, ж, ш, ч, щ ve yumuşak ünsüzden sonra) ile yapılır:</p>
<table class="gt">
<tr><th>Tekil</th><th>Çoğul</th><th>Anlam</th></tr>
<tr><td><<ст+ол|[stol]>></td><td><<стол+ы|sta-[lı]>></td><td>masa</td></tr>
<tr><td><<кн+ига|[kni]-ga>></td><td><<кн+иги|[kni]-gi>></td><td>kitap</td></tr>
<tr><td><<игр+ушка|ig-[ruş]-ka>></td><td><<игр+ушки|ig-[ruş]-ki>></td><td>oyuncak</td></tr>
<tr><td><<ур+ок|u-[rok]>></td><td><<ур+оки|u-[ro]-ki>></td><td>ders</td></tr>
<tr><td><<нед+еля|ni-[dye]-lya>></td><td><<нед+ели|ni-[dye]-li>></td><td>hafta</td></tr>
<tr><td><<день|[dyen’]>></td><td><<дни|[dni]>></td><td>gün</td></tr>
<tr><td><<окн+о|ak-[no]>></td><td><<+окна|[ok]-na>></td><td>pencere</td></tr>
<tr><td><<м+оре|[mo]-rye>></td><td><<мор+я|ma-[rya]>></td><td>deniz</td></tr>
</table>
<h3>Düzensiz ama çok sık çoğullar (ezberle)</h3>
<table class="gt">
<tr><th>Tekil</th><th>Çoğul</th><th>Anlam</th></tr>
<tr><td><<д+ом|[dom]>></td><td><<дом+а|da-[ma]>></td><td>ev</td></tr>
<tr><td><<г+ород|[go]-rat>></td><td><<город+а|ga-ra-[da]>></td><td>şehir</td></tr>
<tr><td><<глаз|[glas]>></td><td><<глаз+а|gla-[za]>></td><td>göz</td></tr>
<tr><td><<челов+ек|çi-la-[vyek]>></td><td><<л+юди|[lyu]-di>></td><td>insan</td></tr>
<tr><td><<реб+ёнок|ri-[byo]-nak>></td><td><<д+ети|[dye]-ti>></td><td>çocuk</td></tr>
<tr><td><<друг|[druk]>></td><td><<друзь+я|dru-[zya]>></td><td>arkadaş</td></tr>
<tr><td><<брат|[brat]>></td><td><<бр+атья|[bra]-tya>></td><td>kardeşler (erkek)</td></tr>
<tr><td><<сын|[sın]>></td><td><<сыновь+я|sı-na-[vya]>></td><td>oğullar</td></tr>
<tr><td><<м+ать|[mat’]>> / <<дочь|[doç]>></td><td><<м+атери|[ma]-ti-ri>> / <<д+очери|[do]-çi-ri>></td><td>anneler / kızlar</td></tr>
<tr><td><<уч+итель|u-[çi]-tyil’>></td><td><<учител+я|u-çi-ti-[lya]>></td><td>öğretmen</td></tr>
</table>
{{+Это мо+и друзь+я.|Eto moi druz’ya.|[e]-ta ma-[i] dru-[zya].|Bunlar benim arkadaşlarım.}}
{{Мо+и д+ети л+юбят м+узыку.|Moi deti lyubyat muzyku.|ma-[i] [dye]-ti [lyu]-blyat [mu]-zı-ku.|Çocuklarım müziği sever.}}
<h3>“Çok” ile: tamlayan çoğul</h3>
<p><b>мн+ого</b> (çok), <b>н+есколько</b> (birkaç), <b>ск+олько</b> (kaç) kelimelerinden sonra isim <b>tamlayan çoğul</b> olur: eril -ов/-ей, dişil sıfır sonlu, nötr sıfır sonlu.</p>
<table class="gt">
<tr><th></th><th>Tamlayan çoğul</th></tr>
<tr><td>мн+ого друз+ей</td><td><<мн+ого друз+ей|[mno]-ga dru-[zyey]>> çok arkadaş</td></tr>
<tr><td>мн+ого ур+оков</td><td><<мн+ого ур+оков|[mno]-ga u-[ro]-kaf>> çok ders</td></tr>
<tr><td>мн+ого книг</td><td><<мн+ого книг|[mno]-ga [knik]>> çok kitap</td></tr>
<tr><td>мн+ого игр+ушек</td><td><<мн+ого игр+ушек|[mno]-ga ig-[ru]-şik>> çok oyuncak</td></tr>
<tr><td>мн+ого +окон</td><td><<мн+ого +окон|[mno]-ga [o]-kan>> çok pencere</td></tr>
</table>
`
},
{
 id:"g12", lv:2, title:"12. Sıfat çekimi", sub:"Sıfat ismin cinsiyeti, sayısı ve haline uyar",
 html:`
<p>Sıfat, isimle aynı <b>cinsiyette, sayıda ve halde</b> olur. Örnek sıfat: <span class="ru">н+овый</span> (yeni):</p>
<table class="gt">
<tr><th>Hal</th><th>Eril</th><th>Dişil</th><th>Nötr</th><th>Çoğul</th></tr>
<tr><td>Yalın</td><td><<н+овый|[no]-vıy>></td><td><<н+овая|[no]-va-ya>></td><td><<н+овое|[no]-va-ye>></td><td><<н+овые|[no]-vı-ye>></td></tr>
<tr><td>Tamlayan</td><td><<н+ового|[no]-va-va>></td><td><<н+овой|[no]-vay>></td><td><<н+ового|[no]-va-va>></td><td><<н+овых|[no]-vıh>></td></tr>
<tr><td>Yönelme</td><td><<н+овому|[no]-va-mu>></td><td><<н+овой|[no]-vay>></td><td><<н+овому|[no]-va-mu>></td><td><<н+овым|[no]-vım>></td></tr>
<tr><td>Belirtme</td><td><<н+овый|[no]-vıy>> / <<н+ового|[no]-va-va>></td><td><<н+овую|[no]-vu-yu>></td><td><<н+овое|[no]-va-ye>></td><td><<н+овые|[no]-vı-ye>> / <<н+овых|[no]-vıh>></td></tr>
<tr><td>Araç</td><td><<н+овым|[no]-vım>></td><td><<н+овой|[no]-vay>></td><td><<н+овым|[no]-vım>></td><td><<н+овыми|[no]-vı-mi>></td></tr>
<tr><td>Bulunma</td><td><<н+овом|[no]-vam>></td><td><<н+овой|[no]-vay>></td><td><<н+овом|[no]-vam>></td><td><<н+овых|[no]-vıh>></td></tr>
</table>
<p class="note">Belirtme halinde eril canlıda (kişi, hayvan) tamlayan biçimi, cansızda yalın biçimi kullanılır. Sondan vurgulu sıfatlarda (<span class="ru">больш+ой</span>) ekler -ой, -ого, -ому… diye gider.</p>
<h3>Cümlede</h3>
{{У мен+я н+овая маш+ина.|U menya novaya mashina.|u mi-[nya] [no]-va-ya ma-[şı]-na.|Yeni bir arabam var.}}
{{Я жив+у в больш+ом г+ороде.|Ya zhivu v bol’shom gorode.|ya jı-[vu] v bal’-[şom] [go]-ra-dye.|Büyük bir şehirde yaşıyorum.}}
{{Это д+ом мо+его друг+а.|Eto dom moyego druga.|[e]-ta [dom] ma-ye-[vo] [dru]-ga.|Bu arkadaşımın evi.}}
{{Я говор+ю с хор+ошим человек+ом.|Ya govoryu s khoroshim chelovekom.|ya ga-va-[ryu] s ha-[ro]-şım çi-la-[vye]-kam.|İyi bir insanla konuşuyorum.}}
{{Я любл+ю кр+асную к+ошку.|Ya lyublyu krasnuyu koshku.|ya lyub-[lyu] [kras]-nu-yu [koş]-ku.|Kırmızı kediyi seviyorum.}}
`
},
{
 id:"g13", lv:2, title:"13. Edatlar ve hangi hal gelir", sub:"Edat hangi hali ister? Tek tabloda",
 html:`
<p>Her edat belli bir hal ister. En sık kullanılanlar:</p>
<table class="gt">
<tr><th>İster</th><th>Edatlar</th></tr>
<tr><td><b>Tamlayan</b></td><td>из, от, до, для, без, у, +около, п+осле</td></tr>
<tr><td><b>Yönelme</b></td><td>к, по</td></tr>
<tr><td><b>Araç</b></td><td>с (ile), над, под, п+еред, за (arkasında), м+ежду</td></tr>
<tr><td><b>Bulunma</b></td><td>о (hakkında), при, в / на (yer sorusu: <i>где?</i>)</td></tr>
<tr><td><b>Belirtme</b></td><td>в / на (yön sorusu: <i>куд+а?</i>), ч+ерез, за (uğruna), про</td></tr>
</table>
<h3>в / на: <i>nerede?</i> ↔ <i>nereye?</i></h3>
{{Я в шк+оле.|Ya v shkole.|ya f-[şko]-lye.|Okuldayım. (bulunma)}}
{{Я ид+у в шк+олу.|Ya idu v shkolu.|ya i-[du] f-[şko]-lu.|Okula gidiyorum. (belirtme)}}
{{Он на раб+оте.|On na rabote.|[on] na ra-[bo]-tye.|O işte.}}
{{Он ид+ёт на раб+оту.|On idyot na rabotu.|[on] i-[dyot] na ra-[bo]-tu.|O işe gidiyor.}}
<h3>Diğer örnekler</h3>
{{Я ид+у из шк+олы домой.|Ya idu iz shkoly domoy.|ya i-[du] is [şko]-lı da-[moy].|Okuldan eve gidiyorum.}}
{{+Это п+одарок для теб+я.|Eto podarok dlya tebya.|[e]-ta pa-[da]-rak dlya ti-[bya].|Bu senin için bir hediye.}}
{{Я скуч+аю без теб+я.|Ya skuchayu bez tebya.|ya sku-[ça]-yu byes ti-[bya].|Sensiz özlüyorum (sensiz sıkılıyorum).}}
{{Я ид+у к теб+е.|Ya idu k tebe.|ya i-[du] k ti-[bye].|Sana geliyorum.}}
{{Мы говор+им по телеф+ону.|My govorim po telefonu.|mı ga-va-[rim] pa ti-li-[fo]-nu.|Telefonla konuşuyoruz.}}
{{Я ид+у с м+амой.|Ya idu s mamoy.|ya i-[du] s [ma]-moy.|Annemle gidiyorum.}}
{{Маш+ина п+еред д+омом.|Mashina pered domom.|ma-[şı]-na [pye]-rit [do]-mam.|Araba evin önünde.}}
{{Я д+умаю о теб+е.|Ya dumayu o tebe.|ya [du]-ma-yu a ti-[bye].|Seni düşünüyorum.}}
{{Я при+еду ч+ерез нед+елю.|Ya priyedu cherez nedelyu.|ya pri-[ye]-du [çye]-ris ni-[dye]-lyu.|Bir hafta sonra geleceğim.}}
`
},
{
 id:"g14", lv:2, title:"14. Sayılar ve isim: 1 / 2-4 / 5+", sub:"год–года–лет, день–дня–дней ve “yok”",
 html:`
<p>Sayıdan sonra isim şöyle değişir:</p>
<table class="gt">
<tr><th>Sayı</th><th>İsim</th><th>Örnek</th></tr>
<tr><td>1, 21, 31…</td><td>tekil yalın</td><td><<од+ин д+ень|a-[din] [dyen’]>></td></tr>
<tr><td>2-4, 22-24…</td><td>tekil tamlayan</td><td><<три дня|[tri] [dnya]>></td></tr>
<tr><td>5-20, 25-30…</td><td>çoğul tamlayan</td><td><<пять дней|[pyat’] [dnyey]>></td></tr>
</table>
<h3>Yaş (год–года–лет)</h3>
<table class="gt">
<tr><td>1, 21</td><td><<год|[got]>></td></tr>
<tr><td>2-4, 22-24</td><td><<г+ода|[go]-da>></td></tr>
<tr><td>5-20, 25-30…</td><td><<лет|[lyet]>></td></tr>
</table>
{{Мне двадцать пять лет.|Mne dvadtsat’ pyat’ let.|mnye [dva]-tsat’ [pyat’] [lyet].|Yirmi beş yaşındayım.}}
{{Ему три г+ода.|Yemu tri goda.|ye-[mu] [tri] [go]-da.|O üç yaşında.}}
{{Мне с+орок два г+ода.|Mne sorok dva goda.|mnye [so]-rak dva [go]-da.|Kırk iki yaşındayım.}}
<h3>Eşya sayma</h3>
{{У мен+я два друг+а.|U menya dva druga.|u mi-[nya] [dva] [dru]-ga.|İki arkadaşım var.}}
{{У мен+я пять друз+ей.|U menya pyat’ druzey.|u mi-[nya] [pyat’] dru-[zyey].|Beş arkadaşım var.}}
{{Ч+ерез три дня.|Cherez tri dnya.|[çye]-ris [tri] [dnya].|Üç gün sonra.}}
{{Он живёт зд+есь три г+ода.|On zhivyot zdes’ tri goda.|[on] jı-[vyot] [zdyes’] [tri] [go]-da.|O burada üç yıldır yaşıyor.}}
<h3>Tamlayan hali: <i>нет</i> (yok)</h3>
{{У мен+я нет вр+емени.|U menya net vremeni.|u mi-[nya] [nyet] [vrye]-mi-ni.|Zamanım yok.}}
{{У мен+я нет д+енег.|U menya net deneg.|u mi-[nya] [nyet] [dye]-nik.|Param yok.}}
{{М+амы нет д+ома.|Mamy net doma.|[ma]-mı [nyet] [do]-ma.|Anne evde yok.}}
<p class="note">Tekil tamlayan sonları: eril -а/-я (<span class="ru">сын → сын+а</span>, <span class="ru">день → дня</span>), dişil -ы/-и (<span class="ru">м+ама → м+амы</span>, <span class="ru">нед+еля → нед+ели</span>), nötr -а/-я (<span class="ru">окн+о → +окна</span>). Bazı kelimelerde ünlü düşer: <span class="ru">день → дня</span>, <span class="ru">реб+ёнок → ребёнка</span>.</p>
`
},
{
 id:"g15", lv:2, title:"15. -ся fiilleri ve “gerek / yasak / zorunda”", sub:"учиться, одеваться… ve modal kalıplar",
 html:`
<p>Sonu <b>-ся</b> (ünlüden sonra <b>-сь</b>) olan fiiller “kendine yapma” ya da “olma” anlamı taşır. Çekim aynıdır, sadece sona -ся / -сь eklenir:</p>
<table class="gt">
<tr><th></th><th><span class="ru">уч+иться</span> öğrenmek, okumak</th></tr>
<tr><td>я</td><td><<уч+усь|u-[çus’]>></td></tr>
<tr><td>ты</td><td><<+учишься|[u]-çiş-sya>></td></tr>
<tr><td>он / она</td><td><<+учится|[u]-çit-sya>></td></tr>
<tr><td>мы</td><td><<+учимся|[u]-çim-sya>></td></tr>
<tr><td>вы</td><td><<+учитесь|[u]-çi-tyes’>></td></tr>
<tr><td>они</td><td><<+учатся|[u]-çat-sya>></td></tr>
</table>
<p>Örnekler: <span class="ru">одев+аться</span> giyinmek, <span class="ru">умыв+аться</span> yüz yıkamak, <span class="ru">улыб+аться</span> gülümsemek, <span class="ru">верн+уться</span> geri dönmek, <span class="ru">нр+авиться</span> hoşlanmak, <span class="ru">встреч+аться</span> buluşmak.</p>
{{Я уч+усь в шк+оле.|Ya uchus’ v shkole.|ya u-[çus’] f-[şko]-lye.|Okulda okuyorum (öğreniyorum).}}
{{Мы встр+етимся з+автра.|My vstretimsya zavtra.|mı [fstrye]-tim-sya [zaf]-tra.|Yarın buluşacağız.}}
<h3>Gerek, yasak, izin, zorunluluk</h3>
<table class="gt">
<tr><th>Kalıp</th><th>Anlam</th><th>Örnek</th></tr>
<tr><td>Мне <b>н+ужно / н+адо</b> + mastar</td><td>…meliyim, gerek</td><td><<Мне н+адо идт+и.|mnye [na]-da it-[ti].>></td></tr>
<tr><td>Тебе <b>нельз+я</b> + mastar</td><td>yasak, yapamazsın</td><td><<Тебе нельз+я игр+ать.|ti-[bye] nil’-[zya] ig-[rat’].>></td></tr>
<tr><td><b>М+ожно</b> + mastar?</td><td>yapabilir miyim? serbest mi?</td><td><<М+ожно мне пойт+и?|[mo]-jna mnye pay-[ti]?>></td></tr>
<tr><td>Я <b>д+олжен</b> + mastar</td><td>…meliyim (erkek)</td><td><<Я д+олжен раб+отать.|ya [dol]-jın ra-[bo]-tat’.>></td></tr>
<tr><td>Она <b>должн+а</b> + mastar</td><td>…meli (kadın)</td><td><<Она должн+а уч+иться.|a-[na] dal-[jna] u-[çit’]-sya.>></td></tr>
<tr><td>Я <b>ум+ею</b> + mastar</td><td>…yı becerebiliyorum</td><td><<Я ум+ею пл+авать.|ya u-[mye]-yu [pla]-vat’.>></td></tr>
</table>
<p class="note">“Мне надо / нужно” kişiyi <b>yönelme</b> halinde (мне, тебе) söyler; <b>должен</b> ise kişiyi yalın halde söyler ve cinsiyete göre değişir: должен (e), должна (k), должны (çoğul).</p>
`
},
{
 id:"g16", lv:2, title:"16. Hareket fiilleri ve ön ekler", sub:"ходить / идти, ездить / ехать, при-, у-, вы-, в-",
 html:`
<p>Her hareket fiilinin iki biçimi vardır:</p>
<ul>
<li><b>идти, ехать</b>: şu an tek yöne giderken, belirli bir yere. <i>Я иду в школу</i> = şimdi okula gidiyorum.</li>
<li><b>ходить, ездить</b>: alışkanlık, gidip gelme, genel yetenek. <i>Я хожу в школу каждый день</i> = her gün okula giderim.</li>
</ul>
<table class="gt">
<tr><th></th><th><span class="ru">ход+ить</span> (yaya, alışkanlık)</th><th><span class="ru">+ездить</span> (araçla, alışkanlık)</th></tr>
<tr><td>я</td><td><<хож+у|ha-[ju]>></td><td><<+езжу|[yez]-ju>></td></tr>
<tr><td>ты</td><td><<х+одишь|[ho]-diş>></td><td><<+ездишь|[yez]-diş>></td></tr>
<tr><td>он/она</td><td><<х+одит|[ho]-dit>></td><td><<+ездит|[yez]-dit>></td></tr>
<tr><td>мы</td><td><<х+одим|[ho]-dim>></td><td><<+ездим|[yez]-dim>></td></tr>
<tr><td>вы</td><td><<х+одите|[ho]-di-tye>></td><td><<+ездите|[yez]-di-tye>></td></tr>
<tr><td>они</td><td><<х+одят|[ho]-dyat>></td><td><<+ездят|[yez]-dyat>></td></tr>
</table>
{{Я кажд+ый день хож+у в шк+олу.|Ya kazhdyy den’ khozhu v shkolu.|ya [kaj]-dıy dyen’ ha-[ju] f-[şko]-lu.|Her gün okula gidiyorum.}}
{{Ты куд+а ид+ёшь?|Ty kuda idyosh’?|tı ku-[da] i-[dyoş]?|Nereye gidiyorsun?}}
<h3>Ön ekler yönü verir</h3>
<table class="gt">
<tr><th>Ön ek</th><th>Anlam</th><th>Örnek</th></tr>
<tr><td><b>при-</b></td><td>varmak, gelmek</td><td><<приход+ить / прийт+и|pri-ha-[dit’] / priy-[ti]>></td></tr>
<tr><td><b>у-</b></td><td>ayrılmak</td><td><<уход+ить / уйт+и|u-ha-[dit’] / uy-[ti]>></td></tr>
<tr><td><b>вы-</b></td><td>dışarı çıkmak</td><td><<выход+ить / в+ыйти|vıha-[dit’] / [vıy]-ti>></td></tr>
<tr><td><b>в-</b></td><td>içeri girmek</td><td><<вход+ить / войт+и|fha-[dit’] / vay-[ti]>></td></tr>
<tr><td><b>пере-</b></td><td>karşıya geçmek</td><td><<переход+ить|pi-ri-ha-[dit’]>></td></tr>
</table>
<h3>“Gelmek”: <span class="ru">прийт+и</span> (yaya) ve <span class="ru">при+ехать</span> (araçla), tamamlanan gelecek</h3>
<table class="gt">
<tr><td>я</td><td><<прид+у|pri-[du]>></td><td><<при+еду|pri-[ye]-du>></td></tr>
<tr><td>ты</td><td><<прид+ёшь|pri-[dyoş]>></td><td><<при+едешь|pri-[ye]-diş>></td></tr>
<tr><td>он/она</td><td><<прид+ёт|pri-[dyot]>></td><td><<при+едет|pri-[ye]-dit>></td></tr>
<tr><td>мы</td><td><<прид+ём|pri-[dyom]>></td><td><<при+едем|pri-[ye]-dim>></td></tr>
<tr><td>вы</td><td><<прид+ёте|pri-[dyo]-tye>></td><td><<при+едете|pri-[ye]-di-tye>></td></tr>
<tr><td>они</td><td><<прид+ут|pri-[dut]>></td><td><<при+едут|pri-[ye]-dut>></td></tr>
</table>
<p><b>Geçmiş:</b> прийти → <span class="ru">пришёл / пришл+а / пришл+и</span> (geldi), уйти → <span class="ru">ушёл / ушл+а / ушл+и</span> (gitti).</p>
{{Я прид+у в пять час+ов.|Ya pridu v pyat’ chasov.|ya pri-[du] f [pyat’] çi-[sof].|Saat beşte geleceğim.}}
{{Он пришёл домой.|On prishyol domoy.|[on] pri-[şol] da-[moy].|O eve geldi.}}
{{Она ушл+а на раб+оту.|Ona ushla na rabotu.|a-[na] u-[şla] na ra-[bo]-tu.|O işe gitti.}}
`
},
{
 id:"g17", lv:2, title:"17. Karşılaştırma ve üstünlük", sub:"-ее, больше, лучше, самый",
 html:`
<p><b>Karşılaştırma</b> için sıfata çoğunlukla <b>-ее</b> eklenir (ya da özel biçim kullanılır). “-den” için ya <b>чем</b> ya da <b>tamlayan hali</b>:</p>
<table class="gt">
<tr><th>Sıfat</th><th>Karşılaştırma</th></tr>
<tr><td>б+ыстрый hızlı</td><td><<быстр+ее|bı-[strye]-ye>> daha hızlı</td></tr>
<tr><td>крас+ивый güzel</td><td><<красив+ее|kra-si-[vye]-ye>> daha güzel</td></tr>
<tr><td>тёплый ılık</td><td><<тепл+ее|ti-[plye]-ye>> daha ılık</td></tr>
<tr><td>холодный soğuk</td><td><<холодн+ее|ha-lad-[nye]-ye>> daha soğuk</td></tr>
</table>
<h3>Düzensiz ama çok sık</h3>
<table class="gt">
<tr><td><<хор+оший / л+учше|ha-[ro]-şıy / [luç]-şı>></td><td>iyi → daha iyi</td></tr>
<tr><td><<плох+ой / х+уже|pla-[hoy] / [hu]-jı>></td><td>kötü → daha kötü</td></tr>
<tr><td><<б+ольше|[bol’]-şı>> / <<м+еньше|[myen’]-şı>></td><td>daha çok / daha az</td></tr>
<tr><td><<ст+арше|[star]-şı>> / <<мл+адше|[mlat]-şı>></td><td>yaşça daha büyük / daha küçük</td></tr>
<tr><td><<в+ыше|[vı]-şı>> / <<н+иже|[ni]-jı>></td><td>daha yüksek / daha alçak</td></tr>
<tr><td><<дор+оже|da-[ro]-jı>> / <<деш+евле|di-[şev]-li>></td><td>daha pahalı / daha ucuz</td></tr>
<tr><td><<л+егче|[lyeh]-çi>></td><td>daha kolay</td></tr>
</table>
{{Ты в+ыше мен+я.|Ty vyshe menya.|tı [vı]-şı mi-[nya].|Benden daha uzunsun.}}
{{Он ст+арше мен+я на два г+ода.|On starshe menya na dva goda.|[on] [star]-şı mi-[nya] na [dva] [go]-da.|O benden iki yaş büyük.}}
{{Сег+одня тепл+ее, чем вчер+а.|Segodnya teplee, chem vchera.|si-[vod]-nya ti-[plye]-ye, [çem] fçi-[ra].|Bugün dünden daha ılık.}}
{{Я говор+ю по-р+усски л+учше, чем р+аньше.|Ya govoryu po-russki luchshe, chem ran’she.|ya ga-va-[ryu] pa-[rus]-ki [luç]-şı [çem] [ran’]-şı.|Eskisinden daha iyi Rusça konuşuyorum.}}
<h3>Üstünlük: <span class="ru">с+амый</span> + sıfat</h3>
{{+Это с+амая вк+усная п+ицца.|Eto samaya vkusnaya pitstsa.|[e]-ta [sa]-ma-ya [fkus]-na-ya [pit]-tsa.|Bu en lezzetli pizza.}}
{{Он мой с+амый л+учший друг.|On moy samyy luchshiy drug.|[on] [moy] [sa]-mıy [luç]-şıy [druk].|O benim en iyi arkadaşım.}}
`
},
{
 id:"g18", lv:2, title:"18. Bağlaçlar, “eğer”, “-meli/-sa”, dolaylı anlatım", sub:"что, потому что, если, когда, чтобы, бы, который",
 html:`
<p>Cümleleri bağlayan kelimeler. Rusçada bağlaçtan önce <b>virgül</b> konur:</p>
<table class="gt">
<tr><th>Bağlaç</th><th>Anlam</th></tr>
<tr><td>что</td><td>ki (söylemek, bilmek, düşünmek fiillerinden sonra)</td></tr>
<tr><td>потом+у что</td><td>çünkü</td></tr>
<tr><td>п+оэтому</td><td>bu yüzden</td></tr>
<tr><td>+если</td><td>eğer</td></tr>
<tr><td>когд+а</td><td>-diğinde, -ince</td></tr>
<tr><td>чт+обы</td><td>-mek için; -sın diye</td></tr>
<tr><td>но / а</td><td>ama / ise (karşıtlık)</td></tr>
<tr><td>кот+орый</td><td>ki (ilgi zamiri: –en/-an)</td></tr>
</table>
{{Я зн+аю, что ты рад.|Ya znayu, chto ty rad.|ya [zna]-yu, şto tı [rat].|Mutlu olduğunu biliyorum.}}
{{Я д+умаю, что +это хорош+о.|Ya dumayu, chto eto khorosho.|ya [du]-ma-yu, şto [e]-ta ha-ra-[şo].|Bunun iyi olduğunu düşünüyorum.}}
{{Я не пришёл, потом+у что бол+ел.|Ya ne prishyol, potomu chto bolel.|ya ni pri-[şol], pa-ta-[mu] şta ba-[lyel].|Gelmedim, çünkü hastaydım.}}
{{+Если ты х+очешь, я позвон+ю.|Yesli ty khochesh’, ya pozvonyu.|[ye]-sli tı [ho]-çiş, ya paz-va-[nyu].|İstersen ararım.}}
{{Когд+а ты при+едешь, мы пойд+ём в парк.|Kogda ty priyedesh’, my poydyom v park.|kag-[da] tı pri-[ye]-diş, mı pay-[dyom] f [park].|Geldiğinde parka gideceğiz.}}
{{Я хоч+у, чт+обы ты при+ехал.|Ya khochu, chtoby ty priyekhal.|ya ha-[çu], [şto]-bı tı pri-[ye]-hal.|Gelmeni istiyorum.}}
{{Я уч+у р+усский, чт+обы говор+ить с тоб+ой.|Ya uchu russkiy, chtoby govorit’ s toboy.|ya u-[çu] [rus]-kiy, [şto]-bı ga-va-[rit’] s ta-[boy].|Seninle konuşmak için Rusça öğreniyorum.}}
{{Это друг, кот+орый живёт в Москв+е.|Eto drug, kotoryy zhivyot v Moskve.|[e]-ta [druk], ka-[to]-rıy jı-[vyot] v mas-[kvye].|Bu, Moskova'da yaşayan arkadaşım.}}
<p class="note">Zaman uyumu: Rusça dolaylı anlatımda söylenen zamanı <b>aynen korur</b>. <i>Он сказал, что придёт</i> = “Geleceğini söyledi”.</p>
{{Он сказ+ал, что прид+ёт.|On skazal, chto pridyot.|[on] ska-[zal], şto pri-[dyot].|Geleceğini söyledi.}}
{{Она спрос+ила, где ты.|Ona sprosila, gde ty.|a-[na] spra-[si]-la, [gdye] [tı].|Nerede olduğunu sordu.}}
<h3>“бы”: dilek ve şart</h3>
<p><b>бы</b> + geçmiş zaman biçimi = “-erdim, -sam”. Nazik rica için de kullanılır.</p>
{{Я хот+ел бы по+ехать.|Ya khotel by poyekhat’.|ya ha-[tyel] bı pa-[ye]-hat’.|Gitmek isterdim.}}
{{+Если бы я мог, я бы при+ехал.|Yesli by ya mog, ya by priyekhal.|[ye]-sli bı ya [mok], ya bı pri-[ye]-hal.|Yapabilseydim gelirdim.}}
`
},
{
 id:"g19", lv:2, title:"19. Saat, gün, tarih ve zaman ifadeleri", sub:"в понедельник, через неделю, два дня назад",
 html:`
<h3>Saat</h3>
{{Кот+орый час?|Kotoryy chas?|ka-[to]-rıy [ças]?|Saat kaç?}}
{{Сейч+ас пять часов.|Seychas pyat’ chasov.|si-[ças] [pyat’] çi-[sof].|Şimdi saat beş.}}
{{Сейч+ас три час+а.|Seychas tri chasa.|si-[ças] [tri] çi-[sa].|Şimdi saat üç.}}
{{Сейч+ас час.|Seychas chas.|si-[ças] [ças].|Şimdi saat bir.}}
{{Пол+овина шест+ого.|Polovina shestogo.|pa-la-[vi]-na şıs-[to]-va.|Beş buçuk. (kelimesi kelimesine “altının yarısı”)}}
{{Без пят+и шесть.|Bez pyati shest’.|byes pi-[ti] [şest’].|Altıya beş var (5:55).}}
<p class="note">Saat: 1 → час, 2-4 → часа, 5-12 → часов. “Saat kaçta?” → <b>Во ск+олько?</b>, “saat beşte” → <b>в пять час+ов</b>.</p>
<h3>Günler: “в” ile</h3>
<table class="gt">
<tr><td><<в понед+ельник|f pa-ni-[dyel’]-nik>></td><td><<во вт+орник|va [ftor]-nik>></td><td><<в ср+еду|f [sryed]-du>></td></tr>
<tr><td><<в четв+ерг|f çit-[vyerk]>></td><td><<в п+ятницу|f [pyat]-ni-tsu>></td><td><<в субб+оту|f su-[bo]-tu>></td></tr>
<tr><td colspan="3"><<в воскрес+енье|v vas-kri-[sye]-nye>></td></tr>
</table>
<h3>Tarih</h3>
<p>“Bugün kaçı?” → <b>Кот+орое сег+одня ч+исло?</b> Sıra sayı (nötr) + <b>ay (tamlayan)</b>:</p>
{{Сег+одня одинн+адцатое декабр+я.|Segodnya odinnadtsatoye dekabrya.|si-[vod]-nya a-[din]-na-tsa-ta-ye di-ka-[brya].|Bugün 11 Aralık.}}
<p><b>В</b> + ay <b>bulunma hali</b> = “… ayında”: <span class="ru">в июн+е</span>, <span class="ru">в январ+е</span>, <span class="ru">в авг+усте</span>.</p>
<h3>Zaman kalıpları</h3>
<table class="gt">
<tr><th>Rusça</th><th>Anlam</th></tr>
<tr><td><<два дня наз+ад|[dva] [dnya] na-[zat]>></td><td>iki gün önce</td></tr>
<tr><td><<нед+елю наз+ад|ni-[dye]-lyu na-[zat]>></td><td>bir hafta önce</td></tr>
<tr><td><<ч+ерез нед+елю|[çye]-ris ni-[dye]-lyu>></td><td>bir hafta sonra</td></tr>
<tr><td><<в пр+ошлом год+у|f [proş]-lam ga-[du]>></td><td>geçen yıl</td></tr>
<tr><td><<в +этом год+у|v [e]-tam ga-[du]>></td><td>bu yıl</td></tr>
<tr><td><<на сл+едующей нед+еле|na [slye]-du-yu-ş’ey ni-[dye]-lye>></td><td>gelecek hafta</td></tr>
<tr><td><<кажд+ое +утро|[kaj]-da-ye [u]-tra>></td><td>her sabah</td></tr>
<tr><td><<весн+ой|vis-[noy]>> / <<л+етом|[lye]-tam>> / <<+осенью|[o]-si-nyu>> / <<зим+ой|zi-[moy]>></td><td>ilkbaharda / yazın / sonbaharda / kışın</td></tr>
</table>
`
},
{
 id:"g20", lv:2, title:"20. Sahiplik zamirleri, “bu”, belirsiz zamirler", sub:"мой, свой, этот, кто-то, никто",
 html:`
<h3>мой, твой, наш, ваш: hallerde</h3>
<table class="gt">
<tr><th>Hal</th><th>Eril</th><th>Dişil</th><th>Nötr</th><th>Çoğul</th></tr>
<tr><td>Yalın</td><td><<мой|[moy]>></td><td><<мо+я|ma-[ya]>></td><td><<моё|ma-[yo]>></td><td><<мо+и|ma-[i]>></td></tr>
<tr><td>Tamlayan</td><td><<моег+о|ma-ye-[vo]>></td><td><<мо+ей|ma-[yey]>></td><td><<моег+о|ma-ye-[vo]>></td><td><<мо+их|ma-[ih]>></td></tr>
<tr><td>Yönelme</td><td><<моем+у|ma-ye-[mu]>></td><td><<мо+ей|ma-[yey]>></td><td><<моем+у|ma-ye-[mu]>></td><td><<мо+им|ma-[im]>></td></tr>
<tr><td>Belirtme</td><td><<мой|[moy]>> / <<моег+о|ma-ye-[vo]>></td><td><<мо+ю|ma-[yu]>></td><td><<моё|ma-[yo]>></td><td><<мо+и|ma-[i]>> / <<мо+их|ma-[ih]>></td></tr>
<tr><td>Araç</td><td><<мо+им|ma-[im]>></td><td><<мо+ей|ma-[yey]>></td><td><<мо+им|ma-[im]>></td><td><<мо+ими|ma-[i]-mi>></td></tr>
<tr><td>Bulunma</td><td><<мо+ём|ma-[yom]>></td><td><<мо+ей|ma-[yey]>></td><td><<мо+ём|ma-[yom]>></td><td><<мо+их|ma-[ih]>></td></tr>
</table>
<p>твой, твоя, твоё, твои aynı kalıpla çekilir (<span class="ru">твоег+о, тво+ей</span>…). наш, ваш de benzer: <span class="ru">н+аш, н+аша, н+аше, н+аши</span>.</p>
<h3>свой: “kendi”</h3>
<p>Sahip, cümlenin öznesiyse <b>свой</b> kullanılır:</p>
{{Я любл+ю своег+о сын+а.|Ya lyublyu svoyego syna.|ya lyub-[lyu] sva-ye-[vo] sı-[na].|Oğlumu (kendi oğlumu) seviyorum.}}
{{Он л+юбит сво+ю м+аму.|On lyubit svoyu mamu.|[on] [lyu]-bit sva-[yu] [ma]-mu.|O annesini seviyor.}}
<h3>этот “bu” ve тот “şu / o”</h3>
<table class="gt">
<tr><th></th><th>Eril</th><th>Dişil</th><th>Nötr</th><th>Çoğul</th></tr>
<tr><td>Yalın</td><td><<+этот|[e]-tat>></td><td><<+эта|[e]-ta>></td><td><<+это|[e]-ta>></td><td><<+эти|[e]-ti>></td></tr>
<tr><td>Belirtme</td><td><<+этот|[e]-tat>> / <<+этого|[e]-ta-va>></td><td><<+эту|[e]-tu>></td><td><<+это|[e]-ta>></td><td><<+эти|[e]-ti>> / <<+этих|[e]-tih>></td></tr>
<tr><td>Bulunma</td><td><<+этом|[e]-tam>></td><td><<+этой|[e]-tay>></td><td><<+этом|[e]-tam>></td><td><<+этих|[e]-tih>></td></tr>
</table>
<h3>Belirsiz ve olumsuz zamirler</h3>
<table class="gt">
<tr><th>Soru</th><th>-biri</th><th>-bir şey</th><th>hiç</th></tr>
<tr><td>кто</td><td><<кто-то|[kto]-ta>> birisi</td><td></td><td><<никт+о|nik-[to]>> kimse</td></tr>
<tr><td>что</td><td></td><td><<что-то|[şto]-ta>> bir şey</td><td><<ничег+о|ni-çi-[vo]>> hiçbir şey</td></tr>
<tr><td>где</td><td><<где-то|[gdye]-ta>> bir yerde</td><td></td><td><<нигд+е|ni-[gdye]>> hiçbir yerde</td></tr>
<tr><td>когд+а</td><td><<когд+а-то|kag-[da]-ta>> bir zamanlar</td><td></td><td><<никогд+а|ni-kag-[da]>> asla</td></tr>
</table>
{{Кто-то звон+ит.|Kto-to zvonit.|[kto]-ta zva-[nit].|Birisi arıyor.}}
{{Ты что-нибудь хоч+ешь?|Ty chto-nibud’ khochesh’?|tı şto-ni-[but’] [ho]-çiş?|Bir şey ister misin?}}
{{Никт+о не зн+ает.|Nikto ne znayet.|nik-[to] ni [zna]-yit.|Kimse bilmiyor.}}
{{Я нигд+е его не в+ижу.|Ya nigde yego ne vizhu.|ya ni-[gdye] ye-[vo] ni [vi]-ju.|Onu hiçbir yerde göremiyorum.}}
<p class="note">Rusçada olumsuz zamirle birlikte fiilin önünde mutlaka <b>не</b> gelir: <i>Никто не знает</i>. Türkçedeki gibi bir çifte olumsuzluk hatası değildir, kuraldır.</p>
`
},
{
 id:"g21", lv:2, title:"21. Görünüşü derinleştir", sub:"Olumsuz emir, başlamak/bitirmek, çiftler",
 html:`
<h3>1. Olumsuz emir: devam eden görünüş</h3>
<p>“Yapma!” için çoğunlukla <b>devam eden</b> fiil kullanılır; tamamlanan fiil olumsuz emirde “yanlışlıkla yapma” anlamı verir:</p>
{{Не плачь!|Ne plach’!|ni [plaç]!|Ağlama!}}
{{Не говор+и т+ак.|Ne govori tak.|ni ga-va-[ri] [tak].|Böyle konuşma.}}
{{Не заб+удь позвон+ить.|Ne zabud’ pozvonit’.|ni za-[but’] paz-va-[nit’].|Aramayı unutma. (özel durum: забыть tamamlanan)}}
<h3>2. Başlamak, bitirmek, sevmek + devam eden mastar</h3>
{{Я нач+ал чит+ать.|Ya nachal chitat’.|ya na-[çal] çi-[tat’].|Okumaya başladım.}}
{{Я зак+ончил д+елать ур+оки.|Ya zakonchil delat’ uroki.|ya za-[kon]-çil [dye]-lat’ u-[ro]-ki.|Ödev yapmayı bitirdim.}}
{{Я любл+ю игр+ать.|Ya lyublyu igrat’.|ya lyub-[lyu] ig-[rat’].|Oynamayı severim.}}
<h3>3. уж+е / ещё не</h3>
{{Я уж+е по+ел.|Ya uzhe poyel.|ya u-[je] pa-[yel].|Ben yedim bile.}}
{{Я ещё не по+ел.|Ya yeshchyo ne poyel.|ya yi-[ş’o] ni pa-[yel].|Henüz yemedim.}}
<h3>4. Çift kalıpları</h3>
<table class="gt">
<tr><th>Devam eden</th><th>Tamamlanan</th><th>Anlam</th></tr>
<tr><td><<расск+азывать|ras-[ska]-zı-vat’>></td><td><<расскаж+ать|ras-ska-[zat’]>></td><td>anlatmak</td></tr>
<tr><td><<пок+азывать|pa-[ka]-zı-vat’>></td><td><<показ+ать|pa-ka-[zat’]>></td><td>göstermek</td></tr>
<tr><td><<спр+ашивать|[spra]-şı-vat’>></td><td><<спрос+ить|spra-[sit’]>></td><td>sormak</td></tr>
<tr><td><<откр+ывать|at-krı-[vat’]>></td><td><<откр+ыть|at-[krıt’]>></td><td>açmak</td></tr>
<tr><td><<закр+ывать|zak-rı-[vat’]>></td><td><<закр+ыть|zak-[rıt’]>></td><td>kapatmak</td></tr>
<tr><td><<отвеч+ать|at-vi-[çat’]>></td><td><<отв+етить|at-[vye]-tit’>></td><td>cevaplamak</td></tr>
<tr><td><<встреч+ать|fstri-[çat’]>></td><td><<встр+етить|[fstrye]-tit’>></td><td>karşılamak</td></tr>
<tr><td><<реш+ать|ri-[şat’]>></td><td><<реш+ить|ri-[şıt’]>></td><td>karar vermek, çözmek</td></tr>
</table>
<p class="note">Kural: fiilin sonu <b>-ывать / -ивать / -ать</b> ise çoğunlukla devam eden; <b>-ить / -ть</b> (ön ekli) çoğunlukla tamamlanandır. Kesin bir kural yok; fiilleri çiftleriyle ezberle.</p>
`
},
{
 id:"g22", lv:2, title:"22. Geçmişte ve gelecekte “var / yok”", sub:"был, была, было, были / будет, не было",
 html:`
<p>“Bende vardı / olacak” için <b>быть</b> geçmiş ve gelecek biçimleri, sahip olunan şeyin cinsiyetine uyar:</p>
<table class="gt">
<tr><th></th><th>Eril</th><th>Dişil</th><th>Nötr</th><th>Çoğul</th></tr>
<tr><td>Geçmiş</td><td><<был|[bıl]>></td><td><<был+а|bı-[la]>></td><td><<б+ыло|[bı]-la>></td><td><<б+ыли|[bı]-li>></td></tr>
<tr><td>Gelecek</td><td colspan="2"><<б+удет|[bu]-dit>></td><td></td><td><<б+удут|[bu]-dut>></td></tr>
</table>
{{У мен+я был+а соб+ака.|U menya byla sobaka.|u mi-[nya] bı-[la] sa-[ba]-ka.|Bir köpeğim vardı.}}
{{У мен+я б+удет вр+емя.|U menya budet vremya.|u mi-[nya] [bu]-dit [vrye]-mya.|Zamanım olacak.}}
{{Зд+есь есть магаз+ин?|Zdes’ yest’ magazin?|[zdyes’] yest’ ma-ga-[zin]?|Burada market var mı?}}
<h3>Olumsuz: <i>не было / не будет</i> + tamlayan</h3>
<p>Olumsuzda fiil sabit <b>nötr</b> kalır (<i>не было</i>, <i>не будет</i>) ve isim <b>tamlayan</b> haline geçer:</p>
{{У мен+я не б+ыло вр+емени.|U menya ne bylo vremeni.|u mi-[nya] ni [bı]-la [vrye]-mi-ni.|Zamanım yoktu.}}
{{В субб+оту не б+удет ур+ока.|V subbotu ne budet uroka.|f su-[bo]-tu ni [bu]-dit u-[ro]-ka.|Cumartesi ders olmayacak.}}
<h3>Hava ve durum</h3>
{{Вчер+а б+ыло х+олодно.|Vchera bylo kholodno.|fçi-[ra] [bı]-la [ho]-lad-na.|Dün hava soğuktu.}}
{{З+автра б+удет дождь.|Zavtra budet dozhd’.|[zaf]-tra [bu]-dit [doşt’].|Yarın yağmur yağacak.}}
<h3>“Nerede idin?”</h3>
{{Где ты был?|Gde ty byl?|[gdye] tı [bıl]?|Neredeydin?}}
{{Я был в Москв+е.|Ya byl v Moskve.|ya [bıl] v mas-[kvye].|Moskova'daydım.}}
`
}
]);
