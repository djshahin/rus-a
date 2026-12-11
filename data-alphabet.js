// Alfabe verisi: [büyük, küçük, Latin adı, Türkçe ses, ipucu, örnek Rusça, örnek okunuş, örnek anlam]
// "+" = vurgu (sonraki ünlü vurgulu), [..] = vurgulu hece (Türkçe okunuşta)
window.DATA_ALPHA = [
 ["А","а","a","a","Türkçe a gibi.","м+ама","[ma]-ma","anne"],
 ["Б","б","b","b","Türkçe b gibi. Sözcük sonunda p gibi okunur.","бр+ат","[brat]","erkek kardeş"],
 ["В","в","v","v","DİKKAT: B'ye benzer ama V sesidir. Sözcük sonunda f gibi okunur.","вод+а","va-[da]","su"],
 ["Г","г","g","g","Türkçe g gibi. Sözcük sonunda k gibi okunur.","г+ород","[go]-rat","şehir"],
 ["Д","д","d","d","Türkçe d gibi. Sözcük sonunda t gibi okunur.","д+ом","[dom]","ev"],
 ["Е","е","ye","ye","\"ye\" gibi. Vurgusuz hecede kısa \"i\"ye yaklaşır.","нед+еля","ni-[dye]-lya","hafta"],
 ["Ё","ё","yo","yo","Her zaman vurgulu ve \"yo\" okunur.","реб+ёнок","ri-[byo]-nak","çocuk"],
 ["Ж","ж","zh","j","Fransızca \"jour\"daki j gibi (Türkçe C değil, J). Sonda ş gibi.","жен+а","jı-[na]","eş, karı"],
 ["З","з","z","z","Türkçe z gibi. Sonda s gibi okunur.","зим+а","zi-[ma]","kış"],
 ["И","и","i","i","Türkçe i gibi.","игр+а","ig-[ra]","oyun"],
 ["Й","й","y (kısa i)","y","Kısa \"y\" sesi; hep ünlüden sonra gelir.","чай","[çay]","çay"],
 ["К","к","k","k","Türkçe k gibi.","кот","[kot]","erkek kedi"],
 ["Л","л","l","l","Kalın l: dilin ucu üst dişlerin arkasına değer.","л+ампа","[lam]-pa","lamba"],
 ["М","м","m","m","Türkçe m gibi.","м+ама","[ma]-ma","anne"],
 ["Н","н","n","n","DİKKAT: Latin H'ye benzer ama N sesidir.","нос","[nos]","burun"],
 ["О","о","o","o","Vurgulu hecede o. VURGUSUZ hecede a gibi okunur!","молок+о","ma-la-[ko]","süt"],
 ["П","п","p","p","Türkçe p gibi.","п+апа","[pa]-pa","baba"],
 ["Р","р","r","r","DİKKAT: Latin P'ye benzer ama R sesidir (dil titrer).","рыба","[rı]-ba","balık"],
 ["С","с","s","s","DİKKAT: Latin C'ye benzer ama S sesidir.","сок","[sok]","meyve suyu"],
 ["Т","т","t","t","Türkçe t gibi.","торт","[tort]","pasta"],
 ["У","у","u","u","DİKKAT: Latin Y'ye benzer ama U sesidir.","+утро","[u]-tra","sabah"],
 ["Ф","ф","f","f","Türkçe f gibi.","ф+ото","[fo]-ta","fotoğraf"],
 ["Х","х","kh","h","DİKKAT: Latin X'e benzer ama H sesidir; gırtlaktan, Türkçe h'den biraz sert.","хлеб","[hlyep]","ekmek"],
 ["Ц","ц","ts","ts","Tek ses olarak \"ts\".","цирк","[tsırk]","sirk"],
 ["Ч","ч","ch","ç","Türkçe ç gibi, biraz yumuşak.","чай","[çay]","çay"],
 ["Ш","ш","sh","ş","Türkçe ş ama dil biraz geride, kalın.","шк+ола","ş-[ko]-la","okul"],
 ["Щ","щ","shch","ş’","Uzun ve yumuşak ş (Türkçe yazımda \"şç\" ya da \"ş’\"). ","ещё","yi-[ş’o]","daha, hâlâ"],
 ["Ъ","ъ","sert işareti","—","Kendi sesi yok; ünsüz ile ünlüyü ayırır. Nadir görülür.","подъ+езд","pad-[yest]","bina girişi"],
 ["Ы","ы","y","ı","Türkçe ı (kalın ı). Hiçbir Rusça kelime ı ile başlamaz.","сын","[sın]","oğul"],
 ["Ь","ь","yumuşatma işareti","’","Kendi sesi yok; önceki ünsüzü yumuşatır (dil damağa yaklaşır). Biz ’ ile gösteriyoruz.","день","[dyen’]","gün"],
 ["Э","э","e","e","Açık e (ye değil, düz e).","+это","[e]-ta","bu"],
 ["Ю","ю","yu","yu","\"yu\" gibi.","юг","[yuk]","güney"],
 ["Я","я","ya","ya","\"ya\" gibi. Vurgusuz hecede kısa \"i\"ye yaklaşır.","+яблоко","[ya]-bla-ka","elma"]
];

// Okuma kuralları (alfabe sayfasında gösterilir)
window.DATA_RULES = [
 ["Vurgu her şeydir","Her kelimede bir hece vurgulu. Vurgusuz hecede <b>о → a</b>, <b>е/я → kısa i</b> gibi okunur. Bu yüzden <span class='ru'>молок+о</span> “moloko” değil <span class='tr'>ma-la-[ko]</span> okunur. Uygulamada vurgulu hece BÜYÜK harfle gösterilir."],
 ["Sondaki ünsüz sertleşir","Kelime sonunda <b>б→p, в→f, г→k, д→t, ж→ş, з→s</b> olur. <span class='ru'>друг</span> → <span class='tr'>[druk]</span>, <span class='ru'>муж</span> → <span class='tr'>[muş]</span>, <span class='ru'>хлеб</span> → <span class='tr'>[hlyep]</span>."],
 ["Yumuşak ünsüzler","<b>е, ё, и, ю, я</b> ve <b>ь</b>, kendinden önceki ünsüzü yumuşatır: <span class='ru'>день</span> → <span class='tr'>[dyen’]</span>, <span class='ru'>мать</span> → <span class='tr'>[mat’]</span>. İşaret ’ dil damağa yaklaşsın demektir; Türkçedeki ince l/k/g gibi."],
 ["ж, ш, ц sonrası: и → ı","ж ve ш her zaman sert, ч ve щ her zaman yumuşak okunur. <b>ж, ш, ц harflerinden sonra и, ı gibi okunur</b>: <span class='ru'>жить</span> → <span class='tr'>[jıt’]</span>, <span class='ru'>маш+ина</span> → <span class='tr'>ma-[şı]-na</span>, <span class='ru'>цирк</span> → <span class='tr'>[tsırk]</span>. ж ve ш'den sonra vurgusuz <b>е</b> de ı'ya kayar: <span class='ru'>жен+а</span> → <span class='tr'>jı-[na]</span>. Bu dört harften (ж ш ч щ) sonra ы yazılmaz, yerine и yazılır."],
 ["Birkaç düzensiz okunuş","<b>что</b> → <span class='tr'>[şto]</span>, <b>его</b> → <span class='tr'>ye-[vo]</span> (-ого sonu “-ova”), <b>сегодня</b> → <span class='tr'>si-[vod]-nya</span>, <b>здравствуйте</b> → <span class='tr'>[zdras]-tvuy-tye</span> (в okunmaz). Bunları sadece ezberlemek gerekir."]
];
