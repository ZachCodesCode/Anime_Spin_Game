// Add reviewed Descent questions here, seven at a time (five char, two title).
// Each entry needs a unique id, shared semantic conceptId, descent kind, text,
// note, top, and answers [{name, aliases:[], rarity}]. Existing question IDs
// remain in questions.js to preserve published bank and player scores.
(function(root){
'use strict';
// November 27 Descent #8: future-date questions.
const questions=[
  {"id":"timed-v4-descent-8-headband","anime":"mixed","category":"Any anime","text":"Name any anime character who wears a headband.","note":"Documented character trait or relationship","since":"2026-11-27","descent":"char","conceptId":"nov27-headband","top":"Naruto Uzumaki","answers":[
    {"name":"Doma","rarity":25,"aliases":["Bohemian Knight"]},
    {"name":"Squardo","rarity":25,"aliases":["Oo Uzu Gumo (大渦蜘蛛)","Great Whirlpool Spider"]},
    {"name":"Shii","rarity":50},
    {"name":"Suiren","rarity":50},
    {"name":"Ran","rarity":50},
    {"name":"Esdeath no Chichi","rarity":50,"aliases":["Esdeath's father"]},
    {"name":"Mitsuru Ishino","rarity":50,"aliases":["Fever (フィーバー)"]},
    {"name":"Chess Belle","rarity":75,"aliases":["Chesu Beru"]},
    {"name":"Ken Oyanagi","rarity":75,"aliases":["Rock-Paper-Scissors Kid"]},
    {"name":"Squalo","rarity":75},
    {"name":"Tiziano","rarity":75},
    {"name":"Carne","rarity":75},
    {"name":"N'Doul","rarity":75,"aliases":["N'Dool"]},
    {"name":"Kinue Hayase","rarity":75},
    {"name":"Hiei","rarity":50,"aliases":["Hiei of the Evil Eye","Hiei Jaganshi"]},
    {"name":"Kazari Uiharu","rarity":50,"aliases":["Uiharu-n","Goalkeeper"]},
    {"name":"Masahiko Umezawa","rarity":75},
    {"name":"Ayano Minegishi","rarity":75},
    {"name":"Fuyumi Yanagi","rarity":50,"aliases":["Willow"]},
    {"name":"Naruto Uzumaki","rarity":0},
  ]},
  {"id":"timed-v4-descent-8-sibling","anime":"mixed","category":"Any anime","text":"Name any anime character who has a sibling.","note":"Documented character trait or relationship","since":"2026-11-27","descent":"char","conceptId":"nov27-sibling","top":"Tanjiro Kamado","answers":[
    {"name":"Ellie","rarity":25},
    {"name":"Tanjiro Kamado","rarity":0,"aliases":["Tanjirou Kamado","Gonpachiro Kamaboko","Monjiro"]},
    {"name":"Nezuko Kamado","rarity":8},
    {"name":"Sanemi Shinazugawa","rarity":25,"aliases":["Wind Hashira","Wind Pillar"]},
    {"name":"Genya Shinazugawa","rarity":25},
    {"name":"Kanae Kochou","rarity":25},
    {"name":"Shoichi","rarity":25},
    {"name":"Teruko","rarity":25},
    {"name":"Kiyoshi","rarity":25},
    {"name":"Maki Zenin","rarity":25,"aliases":["Miss Zenin"]},
    {"name":"Mai Zenin","rarity":25},
    {"name":"Mei Mei","rarity":25},
    {"name":"Esou","rarity":25,"aliases":["Eso"]},
    {"name":"Kechizu","rarity":25},
    {"name":"Tenya Iida","rarity":25,"aliases":["Tenya Ida","Turbo Hero: Ingenium (ターボヒーロー・インゲニウム)"]},
    {"name":"Kalluto Zoldyck","rarity":25},
    {"name":"Mito Freecss","rarity":25},
    {"name":"Elena","rarity":25},
    {"name":"Eeta","rarity":25},
    {"name":"Alluka Zoldyck","rarity":25,"aliases":["Nanika"]},
    {"name":"Kurt","rarity":25},
    {"name":"Tatsumaki","rarity":25,"aliases":["Terrible Tornado"]},
    {"name":"Fubuki","rarity":25,"aliases":["Hellish Blizzard","Jigoku no Fubuki (地獄のフブキ)"]},
    {"name":"Tanktop Tiger","rarity":25},
    {"name":"Tanktop Black Hole","rarity":25},
    {"name":"Fukegao","rarity":25},
    {"name":"Luffy Monkey","rarity":8,"aliases":["Mugiwara (麦わら)","Straw Hat"]},
    {"name":"Ace Portgas","rarity":25,"aliases":["Fire Fist Ace","Portgaz D. Ace"]},
    {"name":"Arlong","rarity":25,"aliases":["Arlong the Saw"]},
    {"name":"Nojiko","rarity":25},
    {"name":"Bepo","rarity":25},
    {"name":"Shalulia Guu","rarity":25,"aliases":["Saint Shalulia"]},
    {"name":"Saint Charloss","rarity":25},
    {"name":"Sandersonia Boa","rarity":25},
    {"name":"Marigold Boa","rarity":25},
    {"name":"Shoujou","rarity":25,"aliases":["Sonar King"]},
    {"name":"Mozu","rarity":25,"aliases":["Square Sister (スクエアシスターズ)"]},
    {"name":"Kiwi","rarity":25},
    {"name":"Satori","rarity":25,"aliases":["of the Forest"]},
    {"name":"Sabo","rarity":25},
    {"name":"Izou","rarity":25,"aliases":["Izo"]},
    {"name":"Lola","rarity":25,"aliases":["Marriage Proposal Lola"]},
    {"name":"Caribou","rarity":25,"aliases":["Wet-Haired"]},
    {"name":"Coribou","rarity":25,"aliases":["Blood-Splatterer"]},
    {"name":"Campacino Achino","rarity":25},
    {"name":"Brindo Achino","rarity":25},
    {"name":"Sayo","rarity":25},
    {"name":"Lina","rarity":25},
    {"name":"Violet","rarity":25,"aliases":["Viola"]},
    {"name":"Sugar","rarity":25},
    {"name":"Rosinante Donquixote","rarity":25,"aliases":["Corazón","Cora-san"]},
    {"name":"Katakuri Charlotte","rarity":25,"aliases":["Dogtooth"]},
    {"name":"Kikunojou","rarity":25,"aliases":["Kiku","O-Kiku (お菊)"]},
    {"name":"Road","rarity":25,"aliases":["Rodo"]},
    {"name":"Prim Charlotte","rarity":25},
    {"name":"Page One","rarity":25},
    {"name":"Ulti","rarity":25},
    {"name":"Oven Charlotte","rarity":25},
    {"name":"Daifuku Charlotte","rarity":25},
    {"name":"Counter Charlotte","rarity":25},
    {"name":"Cadenza Charlotte","rarity":25},
    {"name":"Cabaletta Charlotte","rarity":25},
    {"name":"Brulee Charlotte","rarity":25},
    {"name":"Galette Charlotte","rarity":25},
    {"name":"Opera Charlotte","rarity":25,"aliases":["Shārotto Opera","Sahne-Minister"]},
    {"name":"Hajrudin","rarity":25},
    {"name":"Nusstorte Charlotte","rarity":25},
    {"name":"Loki","rarity":25,"aliases":["Accursed Prince","Shame of Elbaph"]},
    {"name":"Bjorn","rarity":25},
    {"name":"Ayato Kirishima","rarity":25,"aliases":["Black Rabbit"]},
    {"name":"Edward Elric","rarity":8,"aliases":["Fullmetal Alchemist","Pipsqueak"]},
    {"name":"Alphonse Elric","rarity":8,"aliases":["Armored Alchemist"]},
    {"name":"Scar","rarity":25,"aliases":["Kizu no Otoko (傷の男)","The Scarred Man"]},
    {"name":"Rick","rarity":25},
    {"name":"Kathleen Elle Armstrong","rarity":25,"aliases":["Catherine"]},
    {"name":"Shinri","rarity":25,"aliases":["Truth","God"]},
    {"name":"Sasuke Uchiha","rarity":8,"aliases":["The Uchiha Survivor","The Last Uchiha"]},
    {"name":"Hinata Hyuuga","rarity":25,"aliases":["Byakugan Princess (白眼の姫)","Byakugan no Hime"]},
    {"name":"Neji Hyuuga","rarity":25},
    {"name":"Temari","rarity":25},
    {"name":"Kiba Inuzuka","rarity":25},
    {"name":"Kankuro","rarity":25},
    {"name":"Aoi Rokusho","rarity":25},
    {"name":"Sakon","rarity":25},
    {"name":"Akio","rarity":25},
    {"name":"Hashirama Senju","rarity":25,"aliases":["First Hokage","Shodaime Hokage"]},
    {"name":"Tobirama Senju","rarity":25,"aliases":["Second Hokage","Nidaime Hokage"]},
    {"name":"Yashamaru","rarity":25},
    {"name":"Hana Inuzuka","rarity":25},
    {"name":"Gouzu","rarity":25},
    {"name":"Meizu","rarity":25},
    {"name":"Toki","rarity":25},
    {"name":"Renga","rarity":25},
    {"name":"Nan","rarity":25},
    {"name":"Dan Katou","rarity":25},
    {"name":"Hizashi Hyuuga","rarity":25},
    {"name":"Nawaki","rarity":25},
    {"name":"Uruchi Uchiha","rarity":25},
    {"name":"Sagi","rarity":25},
    {"name":"Ukon","rarity":25},
    {"name":"Miyako Ishida","rarity":25},
    {"name":"Ito Nishimiya","rarity":25},
    {"name":"Ishida no Ane","rarity":25},
    {"name":"Suguha Kirigaya","rarity":8,"aliases":["Leafa","Sugu"]},
    {"name":"Mitsuha Miyamizu","rarity":8},
    {"name":"Yotsuha Miyamizu","rarity":25},
    {"name":"Uri Reiss","rarity":25},
    {"name":"Kuchel Ackerman","rarity":25,"aliases":["Olympia"]},
    {"name":"Tensei Iida","rarity":25,"aliases":["Ingenium"]},
    {"name":"Natsuo Todoroki","rarity":25},
    {"name":"Fuyumi Todoroki","rarity":25},
    {"name":"Falco Grice","rarity":8,"aliases":["Ben (ベン)"]},
    {"name":"Porco Galliard","rarity":25,"aliases":["Pock (ポッコ)"]},
    {"name":"Colt Grice","rarity":25},
    {"name":"Ritsu Kageyama","rarity":25},
    {"name":"Kaito Shiratori","rarity":50},
    {"name":"Daichi Shiratori","rarity":50},
    {"name":"Taiga Okajima","rarity":50,"aliases":["Terminal Perv"]},
    {"name":"Touka Yada","rarity":50},
    {"name":"Rem","rarity":25,"aliases":["Rem-rin"]},
    {"name":"Ram","rarity":25,"aliases":["Ram-chi","Ramu"]},
    {"name":"Frederica Baumann","rarity":50,"aliases":["Frederica Tinsel"]},
    {"name":"Nagi Aiza","rarity":50},
    {"name":"Fay Yeager","rarity":50},
    {"name":"Gross","rarity":50},
    {"name":"Izuna Uchiha","rarity":50},
    {"name":"Killer Bee","rarity":50,"aliases":["Eight-Tails Jinchuuriki","Killer B"]},
    {"name":"Ebizou","rarity":50,"aliases":["Honoured Grandfather"]},
    {"name":"Katazu","rarity":50},
    {"name":"Tsukado","rarity":50},
    {"name":"Kinkaku","rarity":50},
    {"name":"Ginkaku","rarity":50},
    {"name":"Atsui","rarity":50},
    {"name":"Hamura Ootsutsuki","rarity":50},
    {"name":"Indra Ootsutsuki","rarity":50},
    {"name":"Noelle Silva","rarity":25},
    {"name":"Gauche Adlai","rarity":50},
    {"name":"Licht","rarity":50,"aliases":["Licht of Sword Magic"]},
    {"name":"Marie Adlai","rarity":50},
    {"name":"Marco Scarlet","rarity":50},
    {"name":"Tetia","rarity":50},
    {"name":"Roxanne Agrippa","rarity":50},
    {"name":"Kaede Azusagawa","rarity":25},
    {"name":"Saki Kamisato","rarity":50},
    {"name":"Yuuri Briar","rarity":50,"aliases":["Yuri Briar","Second Lieutenant Briar"]},
    {"name":"Chadwick Curtis","rarity":50,"aliases":["SSS Lieutenant","Chad (チャド)"]},
    {"name":"Kei Shirogane","rarity":50},
    {"name":"Kohaku","rarity":25},
    {"name":"Ginrou","rarity":50},
    {"name":"Kinrou","rarity":50},
    {"name":"Thorkell","rarity":50,"aliases":["Thorkell the Tall","Thorkell the Invincible"]},
    {"name":"Gilbert Bougainvillea","rarity":50,"aliases":["Gil","Major Gilbert"]},
    {"name":"Luculia Marlborough","rarity":50},
    {"name":"Honoka Sawada","rarity":50},
    {"name":"Motoko Iura","rarity":50},
    {"name":"Sumire Kanou","rarity":50},
    {"name":"Sakura Kanou","rarity":50},
    {"name":"Akame","rarity":25,"aliases":["Demon Sword Murasame","Honors Student"]},
    {"name":"Kurome","rarity":50},
    {"name":"Sora","rarity":25,"aliases":["Blank"]},
    {"name":"Veronica Liones","rarity":50},
    {"name":"Margaret Liones","rarity":50},
    {"name":"Ellen","rarity":50},
    {"name":"Luigi","rarity":50},
    {"name":"Orihime Inoue","rarity":25,"aliases":["Hime"]},
    {"name":"Kuukaku Shiba","rarity":50},
    {"name":"Ganju Shiba","rarity":50},
    {"name":"Karin Kurosaki","rarity":50},
    {"name":"Keigo Asano","rarity":50},
    {"name":"Kiyone Kotetsu","rarity":50},
    {"name":"Isane Kotetsu","rarity":50},
    {"name":"Jidanbou Ikkanzaka","rarity":50},
    {"name":"Hisana Kuchiki","rarity":50},
    {"name":"Rikichi Yuki","rarity":50},
    {"name":"Jiroubou Ikkanzaka","rarity":50},
    {"name":"Shouta Toyokawa","rarity":50},
    {"name":"Yui Toyokawa","rarity":50},
    {"name":"Senjurou Rengoku","rarity":50},
    {"name":"Lelouch Lamperouge","rarity":25,"aliases":["Lulu","Zero"]},
    {"name":"Kallen Stadtfeld","rarity":25,"aliases":["Red Lotus","Karen Kouzuki (紅月カレン)"]},
    {"name":"Cornelia li Britannia","rarity":50,"aliases":["Witch of Britannia","Goddess of Victory"]},
    {"name":"Euphemia li Britannia","rarity":50,"aliases":["Euphy","Euphie"]},
    {"name":"Odysseus eu Britannia","rarity":50},
    {"name":"Ui Ui","rarity":50},
    {"name":"Arata Nitta","rarity":50},
    {"name":"Touji Suzuhara","rarity":50},
    {"name":"Gyuutarou","rarity":50,"aliases":["Gyutaro","Gyuutarou Shabana"]},
    {"name":"Yoriichi Tsugikuni","rarity":50},
    {"name":"Iris","rarity":25,"aliases":["Sister (シスター)","Tenshi (天使)"]},
    {"name":"Shou Kusakabe","rarity":50},
    {"name":"Poco","rarity":50},
    {"name":"Poco no Ane","rarity":50,"aliases":["Poco's Sister"]},
    {"name":"Zeniba","rarity":50},
    {"name":"Shaft","rarity":50},
    {"name":"Myrd","rarity":50},
    {"name":"Kaijin","rarity":50},
    {"name":"Dord","rarity":50},
    {"name":"Garm","rarity":50},
    {"name":"Geld","rarity":50,"aliases":["Gerd","Barrier Lord"]},
    {"name":"Trya","rarity":50},
    {"name":"Zenko","rarity":50},
    {"name":"Lisa","rarity":50},
    {"name":"Shimada","rarity":50},
    {"name":"Sae Shimada","rarity":50},
    {"name":"Norn Greyrat","rarity":50},
    {"name":"Aisha Greyrat","rarity":50},
    {"name":"Melty Q Melromarc","rarity":50},
    {"name":"Mephisto Pheles","rarity":50,"aliases":["Johann Faust V","Samael"]},
    {"name":"Renzou Shima","rarity":50,"aliases":["Erotic Demon"]},
    {"name":"Jin-U Seong","rarity":25,"aliases":["Sung Jin-Woo","Shun Mizushino (水篠旬)"]},
    {"name":"Kyung-Hye Park","rarity":50,"aliases":["Gyeong-Hye Park"]},
    {"name":"Dong-Suk Hwang","rarity":50,"aliases":["Hayato Ukyou (右京隼人)","Hwang Dong-Seok (황동석)"]},
    {"name":"Shouichi Shinkawa","rarity":50,"aliases":["Red-Eyed XaXa","Death Gun"]},
    {"name":"Kyouji Shinkawa","rarity":50,"aliases":["Spiegel (シュピーゲル)","Richter (リヒター)"]},
    {"name":"Aiko Konno","rarity":50},
    {"name":"Kouhei Katsuragi","rarity":50},
    {"name":"Hinata Tachibana","rarity":50,"aliases":["Hina (ヒナ)","Miss Detective"]},
    {"name":"Manjirou Sano","rarity":25,"aliases":["Mikey (マイキー)","Invincible Mikey"]},
    {"name":"Takashi Mitsuya","rarity":50,"aliases":["Taka","Joker"]},
    {"name":"Hakkai Shiba","rarity":50,"aliases":["Young Master"]},
    {"name":"Naoto Tachibana","rarity":50},
    {"name":"Souya Kawata","rarity":50,"aliases":["Angry"]},
    {"name":"Shinichirou Sano","rarity":50},
    {"name":"Yuzuru Otonashi","rarity":25},
    {"name":"Ayato Naoi","rarity":25},
    {"name":"Hatsune Otonashi","rarity":50},
    {"name":"Sajuna Inui","rarity":50,"aliases":["Juju (ジュジュ)"]},
    {"name":"Shinju Inui","rarity":50},
    {"name":"Misa Kurobane","rarity":50},
    {"name":"Ayumi Otosaka","rarity":25,"aliases":["Ayu","Ayucchi"]},
    {"name":"Takehito Kumagami","rarity":50,"aliases":["Pooh","The Helper"]},
    {"name":"Shunsuke Otosaka","rarity":50,"aliases":["Shun"]},
    {"name":"Kazuki Tomori","rarity":50},
    {"name":"Gou Kazamatsuri","rarity":50},
    {"name":"Junichirou Tanizaki","rarity":50},
    {"name":"Naomi Tanizaki","rarity":50},
    {"name":"Hana Shimura","rarity":50},
    {"name":"Ryuuko Matoi","rarity":25,"aliases":["Ryuko Matoi"]},
    {"name":"Satsuki Kiryuuin","rarity":25,"aliases":["Satsuki Kiryuin","Steel Queen"]},
    {"name":"Kurona Yasuhisa","rarity":50},
    {"name":"Nashiro Yasuhisa","rarity":50},
    {"name":"Mare Bello Fiore","rarity":50},
    {"name":"Aura Bella Fiora","rarity":50},
    {"name":"Nemu Emmot","rarity":50},
    {"name":"Enri Emmot","rarity":50,"aliases":["New Matriarch","General Enri"]},
    {"name":"Nat","rarity":50},
    {"name":"Pilar","rarity":50},
    {"name":"Rebecca","rarity":50},
    {"name":"Takumi Aldini","rarity":50,"aliases":["Takumi-cchi"]},
    {"name":"Isami Aldini","rarity":50,"aliases":["Isami-cchi"]},
    {"name":"Natsume Sendawara","rarity":50},
    {"name":"Orie Sendawara","rarity":50},
    {"name":"Saeko Tanaka","rarity":50},
    {"name":"Tiona Hiryute","rarity":50,"aliases":["Amazon","Crusher"]},
    {"name":"Anya Fromel","rarity":50,"aliases":["Vana Alfi"]},
    {"name":"Tsubaki Nakatsukasa","rarity":25},
    {"name":"Patricia Thompson","rarity":25,"aliases":["Patty"]},
    {"name":"Elizabeth Thompson","rarity":25,"aliases":["Liz"]},
    {"name":"Asura","rarity":50,"aliases":["Kishin"]},
    {"name":"Meiko Honma","rarity":25,"aliases":["Menma"]},
    {"name":"Sanae Mizuno","rarity":50},
    {"name":"Tomoko Inose","rarity":50},
    {"name":"Yumi Ogura","rarity":50},
    {"name":"Komachi Hikigaya","rarity":50},
    {"name":"Saki Kawasaki","rarity":50},
    {"name":"Taishi Kawasaki","rarity":50},
    {"name":"Natsu Dragneel","rarity":25,"aliases":["Salamander (サラマンダー)","Dragon Slayer"]},
    {"name":"Mirajane Strauss","rarity":50,"aliases":["The Demon","Mira"]},
    {"name":"Elfman Strauss","rarity":50,"aliases":["Beast Arm Elfman"]},
    {"name":"Lisanna Strauss","rarity":50},
    {"name":"Elfman (Edolas)","rarity":50},
    {"name":"Kokushibo","rarity":50,"aliases":["Upper Moon One"]},
    {"name":"Yuuichirou Tokitou","rarity":50},
    {"name":"Tahoumaru Daigo","rarity":50},
    {"name":"Osushi Niki","rarity":50,"aliases":["Misaki"]},
    {"name":"Touma","rarity":75,"aliases":["Yamada Asaemon Touma (山田浅ェ門桐馬)","Toma"]},
    {"name":"Yuzuriha","rarity":75,"aliases":["Keishu no Yuzuriha (傾主の杠)","Yuzuriha of the Keishu"]},
    {"name":"Rolo Lamperouge","rarity":75,"aliases":["Rolo Haliburton"]},
    {"name":"Luciano Bradley","rarity":75,"aliases":["Vampire of Britannia"]},
    {"name":"Marika Soresi","rarity":75},
    {"name":"Guinevere su Britannia","rarity":75},
    {"name":"Sophie Hatter","rarity":50},
    {"name":"Kusuke Saiki","rarity":75},
    {"name":"Hina Amano","rarity":50,"aliases":["100% Sunshine Girl"]},
    {"name":"Rikka Takanashi","rarity":50,"aliases":["Jaou Shingan (邪王真眼)","Tyrant's Eye"]},
    {"name":"Kuzuha Togashi","rarity":75},
    {"name":"Houtarou Oreki","rarity":50},
    {"name":"Tomoe Oreki","rarity":75},
    {"name":"Rie Zenna","rarity":75},
    {"name":"Kayo Zenna","rarity":75},
    {"name":"Sakura Matou","rarity":75},
    {"name":"Zouken Matou","rarity":75,"aliases":["Zouken Makiri","Makiri Zolgen"]},
    {"name":"Sola-Ui Nuada-Re Sophia-Ri","rarity":75},
    {"name":"Jean-Pierre Polnareff","rarity":50},
    {"name":"Boingo","rarity":75,"aliases":["Mondatta","Voing"]},
    {"name":"Johan Liebert","rarity":50,"aliases":["Liebheart","Johann"]},
    {"name":"Anna Liebert","rarity":50,"aliases":["Nina Fortner (ニナ・フォルトナー)"]},
    {"name":"Tsukihi Araragi","rarity":75,"aliases":["Rara-chan"]},
    {"name":"Koutei","rarity":75,"aliases":["Emperor"]},
    {"name":"Guen","rarity":75,"aliases":["Quack Doctor"]},
    {"name":"Mirai Shishiou","rarity":75},
    {"name":"Ruby Hoshino","rarity":50},
    {"name":"Aquamarine Hoshino","rarity":50,"aliases":["Aqua","Prodigy Baby"]},
    {"name":"Frill Shiranui","rarity":75},
    {"name":"Demetrius Desmond","rarity":75},
    {"name":"Rin Itoshi","rarity":75,"aliases":["Eyelashes"]},
    {"name":"Junichi Wanima","rarity":75},
    {"name":"Keisuke Wanima","rarity":75},
    {"name":"Shinoa Hiiragi","rarity":50},
    {"name":"Yoichi Saotome","rarity":50},
    {"name":"Mitsuba Sanguu","rarity":50},
    {"name":"Zanoba Shirone","rarity":75,"aliases":["Doll Loving Prince"]},
    {"name":"Tersena Adoldia","rarity":75},
    {"name":"Vierra","rarity":75},
    {"name":"Shierra","rarity":75},
    {"name":"Grabell Zafin Asura","rarity":75},
    {"name":"Georgie Saikawa","rarity":75,"aliases":["Nae Saikawa (才川苗)"]},
    {"name":"Naoya Nifuji","rarity":75,"aliases":["Nao"]},
    {"name":"Ichika Nakano","rarity":50},
    {"name":"Nino Nakano","rarity":50},
    {"name":"Miku Nakano","rarity":50},
    {"name":"Yotsuba Nakano","rarity":50},
    {"name":"Itsuki Nakano","rarity":50},
    {"name":"Shousuke Komi","rarity":75},
    {"name":"Hitomi Tadano","rarity":75},
    {"name":"Claire Kagenou","rarity":75},
    {"name":"Alexia Midgar","rarity":75},
    {"name":"Iris Midgar","rarity":75},
    {"name":"Peter Ratri","rarity":75},
    {"name":"Okuyasu Nijimura","rarity":50},
    {"name":"Ayana Hirose","rarity":75},
    {"name":"Rias Gremory","rarity":50,"aliases":["Buchou (部長)","President"]},
    {"name":"Asia Argento","rarity":50},
    {"name":"Koneko Toujou","rarity":50,"aliases":["Shirone"]},
    {"name":"Sirzechs Lucifer","rarity":75,"aliases":["Crimson Satan"]},
    {"name":"Momiji Souma","rarity":75,"aliases":["Momiji Soma","Momicchi"]},
    {"name":"Saki Hanajima","rarity":75,"aliases":["Hana-chan"]},
    {"name":"Kakeru Manabe","rarity":75},
    {"name":"Machi Kuragi","rarity":75},
    {"name":"Momo Souma","rarity":75,"aliases":["Momo Soma"]},
    {"name":"Megumi Hanajima","rarity":75},
    {"name":"Sing Soo-Ling","rarity":75},
    {"name":"Abraham Dawson","rarity":75},
    {"name":"Goblin Slayer","rarity":50,"aliases":["Orcbolg","Beard-cutter"]},
    {"name":"Ushikai Musume no Oji","rarity":75,"aliases":["Cow Girl's Uncle"]},
    {"name":"Fuuko Ibuki","rarity":50,"aliases":["Fuko","Fuu-chan"]},
    {"name":"Tomoyo Sakagami","rarity":50,"aliases":["Tomo-pyon"]},
    {"name":"Yukine Miyazawa","rarity":75,"aliases":["Yuki-nee"]},
    {"name":"Ryou Fujibayashi","rarity":50},
    {"name":"Youhei Sunohara","rarity":50,"aliases":["Baby Sunohara","'Kazuto Miyazawa'"]},
    {"name":"Mei Sunohara","rarity":75},
    {"name":"Mitsui","rarity":75},
    {"name":"Botan","rarity":75,"aliases":["Button"]},
    {"name":"Kagura","rarity":50,"aliases":["Gura","China Girl"]},
    {"name":"Tae Shimura","rarity":75,"aliases":["Otae","Anego"]},
    {"name":"Shigeshige Tokugawa","rarity":75,"aliases":["Sho-chan","Shogun-sama"]},
    {"name":"Kamui","rarity":75,"aliases":["Admiral idiot","Baka Teitoku"]},
    {"name":"Mitsuba Okita","rarity":75},
    {"name":"Tetsuko Murata","rarity":75},
    {"name":"Seimei Ketsuno","rarity":75},
    {"name":"Soyo Tokugawa","rarity":75,"aliases":["Princess"]},
    {"name":"Urara","rarity":75},
    {"name":"Kirara","rarity":75},
    {"name":"Tetsuya Murata","rarity":75},
    {"name":"Lance Crown","rarity":50},
    {"name":"Finn Ames","rarity":50},
    {"name":"Rain Ames","rarity":75,"aliases":["Rayne Ames"]},
    {"name":"Wirth Mádl","rarity":75},
    {"name":"Atsumu Miya","rarity":75,"aliases":["Tsumu"]},
    {"name":"Osamu Miya","rarity":75,"aliases":["Samu","Kusosamu"]},
    {"name":"Kourai Hoshiumi","rarity":75,"aliases":["The New Little Giant"]},
    {"name":"Shizuo Heiwajima","rarity":50,"aliases":["Shizu-chan"]},
    {"name":"Seiji Yagiri","rarity":75},
    {"name":"Namie Yagiri","rarity":75},
    {"name":"Mika Harima","rarity":75},
    {"name":"Mairu Orihara","rarity":75,"aliases":["Mai"]},
    {"name":"Kururi Orihara","rarity":75,"aliases":["Kyo","Kuru-nee"]},
    {"name":"Ran Izumii","rarity":75},
    {"name":"Oingo","rarity":75,"aliases":["Oing","Zenyatta"]},
    {"name":"Selka Zuberg","rarity":75},
    {"name":"Takiguri","rarity":75},
    {"name":"Amayori","rarity":75},
    {"name":"Misaki Ayuzawa","rarity":50,"aliases":["Kaichou","Misa"]},
    {"name":"Shizuko Kaga","rarity":75},
    {"name":"Nagisa Tsuwamono","rarity":75},
    {"name":"Denzel Liones","rarity":75},
    {"name":"Jenna","rarity":75},
    {"name":"Zaneri","rarity":75},
    {"name":"Rosa","rarity":75},
    {"name":"Neiru Aonuma","rarity":50},
    {"name":"Nekobasu","rarity":75,"aliases":["Cat Bus"]},
    {"name":"Ui Hirasawa","rarity":75},
    {"name":"Satoshi Tainaka","rarity":75},
    {"name":"Jun Suzuki","rarity":75},
    {"name":"Thorgil","rarity":75},
    {"name":"Hiroomi Nase","rarity":50},
    {"name":"Sakura Inami","rarity":75},
    {"name":"Keika Kawasaki","rarity":75},
    {"name":"Yuuko Kanda","rarity":75},
    {"name":"Fuuka Kamiigusa","rarity":75},
    {"name":"Iori Himemiya","rarity":75},
    {"name":"Kanae","rarity":75},
    {"name":"Ogi Zenin","rarity":75},
    {"name":"Pilemon Notos Greyrat","rarity":75},
    {"name":"Nijika Ijichi","rarity":50,"aliases":["Shimokitazawa no Daitenshi (下北沢の大天使)","Archangel of Shimokitazawa"]},
    {"name":"Zepes Indu","rarity":75},
    {"name":"Leorig Indu","rarity":75},
    {"name":"Sasha Necron","rarity":50,"aliases":["Witch of Destruction"]},
    {"name":"Renner Theiere Chardelon Ryle Vaiself","rarity":75,"aliases":["Golden Princess"]},
    {"name":"Zaryusu Shasha","rarity":75},
    {"name":"Shasuryu Shasha","rarity":75},
    {"name":"Tina","rarity":75},
    {"name":"Tuareninya Veyron","rarity":75},
    {"name":"Tia","rarity":75},
    {"name":"Zanac Valleon Igana Ryle Vaiself","rarity":75},
    {"name":"The Exile","rarity":75},
    {"name":"Leo","rarity":75,"aliases":["Rio"]},
    {"name":"Fletcher Tringham","rarity":75},
    {"name":"Shinji Matou","rarity":75,"aliases":["Seaweed"]},
    {"name":"Issei Ryuudou","rarity":75},
    {"name":"Yuuzan Yoshida","rarity":75},
    {"name":"Vincent Phantomhive","rarity":75,"aliases":["Queen's Watchdog"]},
    {"name":"Rachel Phantomhive","rarity":75},
    {"name":"Ran Mao","rarity":75},
    {"name":"Kazuomi Ooga","rarity":50,"aliases":["Oga","Kazu"]},
    {"name":"Tao Pai Pai","rarity":75,"aliases":["Mercenary Tao","General Tao"]},
    {"name":"Jinzouningen 17-gou","rarity":75,"aliases":["No. 17 (Juunana-gou)","Lapis"]},
    {"name":"Goten Son","rarity":75},
    {"name":"Bra","rarity":75,"aliases":["Bulla","Bura"]},
    {"name":"Jinzouningen 18-gou","rarity":75,"aliases":["Lazuli","Android 18"]},
    {"name":"Raditz","rarity":75,"aliases":["Radish"]},
    {"name":"Piccolo Daimaou","rarity":75,"aliases":["King Piccolo","Piccolo Dai-Ma-Ku"]},
    {"name":"Miyuki Shiba","rarity":50,"aliases":["Snow Queen"]},
    {"name":"Tatsuya Shiba","rarity":50,"aliases":["Onii-sama","Ooguro Ryuuya"]},
    {"name":"Maya Yotsuba","rarity":75},
    {"name":"Subaru Mimasaka","rarity":75},
    {"name":"Fuyumi Ootori","rarity":75},
    {"name":"Kirimi Nekozawa","rarity":75},
    {"name":"Yasuchika Haninozuka","rarity":75,"aliases":["Chika"]},
    {"name":"Mika Iwakura","rarity":75},
    {"name":"Alisa Haiba","rarity":75},
    {"name":"Akane Yamamoto","rarity":75},
    {"name":"Kanae Sumida","rarity":50},
    {"name":"You Takami","rarity":50,"aliases":["Yoh Takami"]},
    {"name":"Minatsuki Takami","rarity":75,"aliases":["Hummingbird"]},
    {"name":"Mari Kurihara","rarity":75},
    {"name":"Chitose Kaginoji","rarity":75,"aliases":["Chii-chan"]},
    {"name":"Kotori Itsuka","rarity":50,"aliases":["Commander"]},
    {"name":"Mana Takamiya","rarity":75},
    {"name":"Ureirika","rarity":75},
    {"name":"Barbro Andrean Ierudo Ryle Vaiself","rarity":75},
    {"name":"Shizuku Kurogane","rarity":50,"aliases":["Lorelei"]},
    {"name":"Ethan Barklem","rarity":75},
    {"name":"Fumiki Hatori","rarity":75},
    {"name":"Stella Barklem","rarity":75},
    {"name":"Chinatsu Hayase","rarity":75},
    {"name":"Kanetsugu Gasou","rarity":75,"aliases":["Kanetsugu Gasou the 17th"]},
    {"name":"Allen Fromel","rarity":75,"aliases":["Vana Freya"]},
    {"name":"Yahiro Samukawa","rarity":75},
    {"name":"Mana Ouma","rarity":75},
    {"name":"Kurosu Ouma","rarity":75},
    {"name":"Tsukasa Yugi","rarity":75,"aliases":["Runt (チビ)"]},
    {"name":"Hikari Kirishima","rarity":75},
    {"name":"Nanaka Kotegawa","rarity":75},
    {"name":"Kanako Iida","rarity":75},
    {"name":"Tsurusen'nin","rarity":75,"aliases":["Crane Sage","Master Shen"]},
    {"name":"Junko Enoshima","rarity":50,"aliases":["Chou Koukou Kyuu no Gal (超高校級のギャル)","Super High School Level Gal"]},
    {"name":"Mondo Oowada","rarity":50,"aliases":["Owada","Ultimate Biker Gang Leader"]},
    {"name":"Mukuro Ikusaba","rarity":75,"aliases":["Ultimate Soldier"]},
    {"name":"Komaru Naegi","rarity":75,"aliases":["Omaru","Dekomaru"]},
    {"name":"Daiya Oowada","rarity":75},
    {"name":"Cassim","rarity":75,"aliases":["Kashim","Qasim"]},
    {"name":"Hakuryuu Ren","rarity":75},
    {"name":"Spartos Leoxses","rarity":75},
    {"name":"Mariam","rarity":75},
    {"name":"Mari Katsuki","rarity":75},
    {"name":"Michele Crispino","rarity":75,"aliases":["Mickey"]},
    {"name":"Mary Macbeth","rarity":75,"aliases":["White"]},
    {"name":"Leonardo Watch","rarity":50},
    {"name":"William Macbeth","rarity":75,"aliases":["Black","Will"]},
    {"name":"Michella Watch","rarity":75,"aliases":["Michella McLachlan Watch"]},
    {"name":"Falin Thorden","rarity":75,"aliases":["Farin","Falyn"]},
    {"name":"Kiki Floke","rarity":75},
    {"name":"Kaka Floke","rarity":75},
    {"name":"Leed","rarity":75},
    {"name":"Couronna Dola","rarity":50,"aliases":["Couron"]},
    {"name":"Mio Kofune","rarity":50},
    {"name":"Ryuunosuke Nagumo","rarity":75},
    {"name":"Natsuki Seba","rarity":75},
    {"name":"Daida","rarity":75},
    {"name":"Desha","rarity":75},
    {"name":"Daemon","rarity":75},
    {"name":"Ushio Okazaki","rarity":50,"aliases":["Shio"]},
    {"name":"Yuu","rarity":75},
    {"name":"Hina Tachibana","rarity":50,"aliases":["Hina-sensei","Nee"]},
    {"name":"Rui Tachibana","rarity":50},
    {"name":"Caulifla","rarity":75,"aliases":["Sis"]},
    {"name":"Vados","rarity":75,"aliases":["Universe 6 Angel"]},
    {"name":"Tights","rarity":75,"aliases":["Tights Briefs"]},
    {"name":"Bergamo","rarity":75,"aliases":["The Crusher"]},
    {"name":"Lavender","rarity":75},
    {"name":"Rensou","rarity":75},
    {"name":"Fuji Shikimori","rarity":75},
    {"name":"Edward Mason","rarity":75,"aliases":["Eddie (エディ)"]},
    {"name":"Ayla","rarity":75},
    {"name":"Aylin","rarity":75},
    {"name":"Royd Lloyd","rarity":75,"aliases":["The Yourself"]},
    {"name":"Alisa Kujou","rarity":50,"aliases":["Alya (アーリャ)"]},
    {"name":"Yuki Suou","rarity":75,"aliases":["Noble Princess"]},
    {"name":"Mariya Kujou","rarity":75,"aliases":["Masha (マーシャ)"]},
    {"name":"Dominique de Sade","rarity":75,"aliases":["Domi"]},
    {"name":"Nox","rarity":75},
    {"name":"Manet","rarity":75},
    {"name":"Veronica de Sade","rarity":75},
    {"name":"Ritsuka Uenoyama","rarity":50,"aliases":["Rikka","Uecchi"]},
    {"name":"Runa Sasaki","rarity":75},
    {"name":"Eita Sasaki","rarity":75},
    {"name":"Takumi Ichinose","rarity":75},
    {"name":"Nami Komatsu","rarity":75},
    {"name":"Naota Nandaba","rarity":50,"aliases":["Takkun"]},
    {"name":"Keera L. Greenwood","rarity":75},
    {"name":"Megumi Kobayashi","rarity":75},
    {"name":"Seita","rarity":50},
    {"name":"Setsuko","rarity":50},
    {"name":"Roy Alphard","rarity":75},
    {"name":"Joshua Euclius","rarity":75,"aliases":["Joshua Juukulius"]},
    {"name":"Nadja Liones","rarity":75},
    {"name":"Re=L Rayford","rarity":75,"aliases":["The Chariot"]},
    {"name":"Sion Rayford","rarity":75},
    {"name":"Kyon no Imouto","rarity":75,"aliases":["Kyon's Sister"]},
    {"name":"Shamisen","rarity":75,"aliases":["Shami"]},
    {"name":"Nina Rantz","rarity":75},
    {"name":"Natsu","rarity":75},
    {"name":"Nanami Kuribayashi","rarity":75},
    {"name":"Selina Sherlock","rarity":75},
    {"name":"Lieselotte Sherlock","rarity":50},
    {"name":"Aoi Sanguu","rarity":75},
    {"name":"Ikoma","rarity":50},
    {"name":"Hatsune","rarity":75},
    {"name":"Serafall Leviathan","rarity":75},
    {"name":"Hotaru Furuya","rarity":75},
    {"name":"Hermes Costello","rarity":50},
    {"name":"Enrico Pucci","rarity":50,"aliases":["Emilio Pucci","Father Pucci"]},
    {"name":"Yuzuki Katagiri","rarity":75},
    {"name":"Tamaki Katagiri","rarity":75},
    {"name":"Kuon Amane","rarity":75,"aliases":["Orcelott (オルスロット)"]},
    {"name":"Miharu","rarity":75},
    {"name":"Suzu","rarity":75},
    {"name":"Ito","rarity":75},
    {"name":"Aya","rarity":75},
    {"name":"Kai","rarity":75},
    {"name":"Tadakuni","rarity":50},
    {"name":"Hidenori Tabata","rarity":50,"aliases":["Jack","Depp"]},
    {"name":"Yoshitake Tanaka","rarity":50,"aliases":["Markovich"]},
    {"name":"Motoharu","rarity":75},
    {"name":"Habara","rarity":75,"aliases":["Archdemon","Flat Chest"]},
    {"name":"Yoshitake no Ane","rarity":75,"aliases":["Yoshitake's Sister","Tanaka"]},
    {"name":"Kiyotaka no Imouto","rarity":75,"aliases":["Kiyotaka's Little Sister"]},
    {"name":"Ame","rarity":50},
    {"name":"Louis Valentin","rarity":75},
    {"name":"Edward","rarity":75},
    {"name":"Yumi Hinode","rarity":75},
    {"name":"Suss","rarity":75},
    {"name":"Maika Tsuchimikado","rarity":75},
    {"name":"Taichi Yaegashi","rarity":50},
    {"name":"Rina Yaegashi","rarity":75},
    {"name":"Tatsumi Yamada","rarity":75},
    {"name":"Leona Miyamura","rarity":75},
    {"name":"Katsuma Shimano","rarity":75},
    {"name":"Mahoro Shimano","rarity":75},
    {"name":"Eve Genoard","rarity":75},
    {"name":"Maiza Avaro","rarity":50},
    {"name":"Tick Jefferson","rarity":75,"aliases":["Chick"]},
    {"name":"Tim","rarity":75},
    {"name":"Lia Lin-Shan","rarity":75},
    {"name":"Elean Duga","rarity":75},
    {"name":"Sayu Ogiwara","rarity":50},
    {"name":"Issa Ogiwara","rarity":75},
    {"name":"Luke Valentine","rarity":75},
    {"name":"Arthur Hellsing","rarity":75},
    {"name":"Tron Morceau","rarity":75},
    {"name":"Cello Morceau","rarity":75},
    {"name":"May von Earlshide","rarity":75},
    {"name":"Kyousuke Kousaka","rarity":75,"aliases":["Kyou-chan"]},
    {"name":"Kirino Kousaka","rarity":75,"aliases":["Kiririn"]},
    {"name":"Ruri Gokou","rarity":75,"aliases":["Kuroneko","Shironeko"]},
    {"name":"Saori Makishima","rarity":75,"aliases":["Saori Bajeena (沙織・バジーナ)"]},
    {"name":"Hinata Gokou","rarity":75},
    {"name":"Tatsuya Himuro","rarity":75},
    {"name":"Zen Wistaria","rarity":50,"aliases":["Zen Wistalia"]},
    {"name":"Gou Matsuoka","rarity":50,"aliases":["Kou"]},
    {"name":"Nigredo","rarity":75},
    {"name":"Aika Sakuranomiya","rarity":75},
    {"name":"Kouichi Sakuranomiya","rarity":75},
    {"name":"Isuzu","rarity":75,"aliases":["Yamada Asaemon Isuzu (山田浅ェ門威鈴)"]},
    {"name":"Saya","rarity":75},
    {"name":"Iori Hashima","rarity":75},
    {"name":"Kinzou Shima","rarity":75,"aliases":["Kin-nii"]},
    {"name":"Satoshi Houjou","rarity":75,"aliases":["Nii-Nii"]},
    {"name":"Kuroka","rarity":75},
    {"name":"Venelana Gremory","rarity":75,"aliases":["Venelana Bael"]},
    {"name":"Amber","rarity":75,"aliases":["February"]},
    {"name":"Hinata Souma","rarity":75},
    {"name":"Toa","rarity":75},
    {"name":"Ryuuji Danma","rarity":75},
    {"name":"Azusa Fuyutsuki","rarity":50},
    {"name":"Nao Kadena","rarity":75},
    {"name":"Atoferatofe Raibaku","rarity":75,"aliases":["Atofe","Immortal Demon King"]},
    {"name":"Keita Amano","rarity":50,"aliases":["Tsucchie","Yama-san"]},
    {"name":"Konoha Hoshinomori","rarity":50},
    {"name":"Riki Misumi","rarity":75},
    {"name":"Mari Inuyashiki","rarity":75},
    {"name":"Takeshi Inuyashiki","rarity":75},
    {"name":"Inuyasha","rarity":50},
    {"name":"Sango","rarity":50},
    {"name":"Sesshoumaru","rarity":75},
    {"name":"Kikyou","rarity":75,"aliases":["Miko"]},
    {"name":"Kaede","rarity":75},
    {"name":"Gatenmaru","rarity":75},
    {"name":"Hiten Raijou","rarity":75},
    {"name":"Manten Raijou","rarity":75},
    {"name":"Sara Asano","rarity":75},
    {"name":"Souta Higurashi","rarity":75},
    {"name":"Mayu Ikeda","rarity":75},
    {"name":"Umaru Doma","rarity":50,"aliases":["Komaru","UMR"]},
    {"name":"Taihei Doma","rarity":50},
    {"name":"Takeshi Motoba","rarity":75,"aliases":["Bomber"]},
    {"name":"Alex Tachibana","rarity":75},
    {"name":"Izuko Gaen","rarity":75},
    {"name":"Kasegi","rarity":75,"aliases":["The Director"]},
    {"name":"Marilyn Nebraska","rarity":75,"aliases":["Maririn"]},
    {"name":"Ranran Valac","rarity":75},
    {"name":"Sinsin Valac","rarity":75},
    {"name":"Keebow Valac","rarity":75},
    {"name":"Konchie Valac","rarity":75},
    {"name":"Mal","rarity":75},
    {"name":"Sylvia Sabnock","rarity":75},
    {"name":"March Marbas","rarity":75},
    {"name":"Myron Alexius","rarity":75},
    {"name":"Kyouko Shimizu","rarity":75},
    {"name":"Mifuyu Matsumoto","rarity":75},
    {"name":"Bernadette Cavendish","rarity":75},
    {"name":"Kodaka Hasegawa","rarity":50,"aliases":["Pudding Head"]},
    {"name":"Kobato Hasegawa","rarity":75,"aliases":["Leysis Vi Felicity Sumeragi"]},
    {"name":"Maria Takayama","rarity":75},
    {"name":"Sakura Kagamihara","rarity":75},
    {"name":"Minami Toba","rarity":75},
    {"name":"Akari Inuyama","rarity":75},
    {"name":"Haru Onodera","rarity":75},
    {"name":"Yuuya Miyaji","rarity":75},
    {"name":"Akane Koganei","rarity":75},
    {"name":"Yuuichirou Saitou","rarity":75},
    {"name":"Kurumi Nonaka","rarity":75},
    {"name":"Diamond","rarity":75,"aliases":["Dia","Didi"]},
    {"name":"Yukina","rarity":75},
    {"name":"Touya","rarity":75},
    {"name":"Shizuru Kuwabara","rarity":75},
    {"name":"Toguro Ani","rarity":75,"aliases":["Elder Toguro"]},
    {"name":"Natsume","rarity":75},
    {"name":"Kujo","rarity":75},
    {"name":"Souichirou Hoshina","rarity":75},
    {"name":"William Moriarty","rarity":50,"aliases":["Liam"]},
    {"name":"Mycroft Holmes","rarity":75},
    {"name":"Linze Silhoueska","rarity":50},
    {"name":"Alma Strand","rarity":75},
    {"name":"Juutarou Kokonoe","rarity":75},
    {"name":"Origa Strand","rarity":75,"aliases":["Olga Strand"]},
    {"name":"Alfred Urnea Ortlinde","rarity":75},
    {"name":"Alm-Onji","rarity":75},
    {"name":"Ai Sunakawa","rarity":75},
    {"name":"Ayato Amagiri","rarity":50},
    {"name":"Priscilla Urzaiz","rarity":75},
    {"name":"Irene Urzaiz","rarity":75},
    {"name":"Henrietta de Tristain","rarity":75,"aliases":["Rietta"]},
    {"name":"Shuuji Yusa","rarity":75},
    {"name":"Ayame Moriya","rarity":75},
    {"name":"Maki Kuwana","rarity":75},
    {"name":"Suresia Analeit","rarity":75,"aliases":["Sue"]},
    {"name":"Schlain Zagan Analeit","rarity":50,"aliases":["Shunsuke Yamada (山田俊輔)"]},
    {"name":"Balto Phthalo","rarity":75},
    {"name":"Bloe Phthalo","rarity":75},
    {"name":"Nagisa Kurosawa","rarity":75,"aliases":["Nagi","Koharu"]},
    {"name":"Tomoko Kuroki","rarity":50,"aliases":["Mokocchi","Kuro"]},
    {"name":"Akihiko Arai","rarity":75,"aliases":["Akki"]},
    {"name":"Kohaku Kawashima","rarity":75},
    {"name":"Tsubame Kamaya","rarity":75},
    {"name":"Atla","rarity":75},
    {"name":"Fohl","rarity":75},
    {"name":"Mikado Shijo","rarity":75,"aliases":["Boyfucker Mikado (ボーイファッカー帝)"]},
    {"name":"Jigi","rarity":75,"aliases":["Rudy"]},
    {"name":"Isao","rarity":75,"aliases":["Mateo"]},
    {"name":"Kentarou Honda","rarity":75,"aliases":["Ken-Chan"]},
    {"name":"Mareyo Oomaeda","rarity":75},
    {"name":"Niko Kuna","rarity":75},
    {"name":"Naoki Azuma","rarity":50},
    {"name":"Alan Stuart","rarity":50,"aliases":["Prince Alan"]},
    {"name":"Sophia Ascart","rarity":50},
    {"name":"Lang","rarity":75},
    {"name":"Ryou Mashiba","rarity":75,"aliases":["Shinigami","The Executioner"]},
    {"name":"Kumi Mashiba","rarity":75},
    {"name":"Baobhan Sith","rarity":75,"aliases":["Laura Hellsing"]},
    {"name":"Tamaki Gokou","rarity":75},
    {"name":"Miyabi","rarity":75},
    {"name":"Rinko","rarity":75},
    {"name":"Kurara Hoshino","rarity":75},
    {"name":"Taylor Bartlett","rarity":50},
    {"name":"Koyuki Chigiri","rarity":75},
    {"name":"Tsukasa Hiiragi","rarity":50},
    {"name":"Kagami Hiiragi","rarity":50,"aliases":["Kagamin"]},
    {"name":"Inori Hiiragi","rarity":75},
    {"name":"Hikage Miyakawa","rarity":75},
    {"name":"Kaya Saimori","rarity":75},
    {"name":"Hazuki Kudou","rarity":75},
    {"name":"Yuzuha Shiba","rarity":75},
    {"name":"Luna Mitsuya","rarity":75,"aliases":["Runa Mitsuya"]},
    {"name":"Yuru","rarity":50},
    {"name":"Iori Shingou","rarity":75},
    {"name":"Yuzu Aihara","rarity":50,"aliases":["Okogi Yuzu (小此木柚子)","Yuzupon (ゆずポン)"]},
    {"name":"Tomozaki no Imouto","rarity":75,"aliases":["Tomozaki's Little Sister","Little Sister Tomozaki"]},
    {"name":"Flora Beltrum","rarity":75},
    {"name":"Aki Sendou","rarity":75},
    {"name":"Masato Sendou","rarity":75},
    {"name":"Vanessa Emerle","rarity":75},
    {"name":"Jeanne Euphoria","rarity":75},
    {"name":"Roroa Amidonia","rarity":75},
    {"name":"Julius Amidonia","rarity":75,"aliases":["Julius Lastania"]},
    {"name":"Rito Yuuki","rarity":50,"aliases":["Riko Yuusaki"]},
    {"name":"Haruna Sairenji","rarity":50},
    {"name":"Mikan Yuuki","rarity":75},
    {"name":"Akiho Sairenji","rarity":75},
    {"name":"Natsu no Chichi Dragneel","rarity":75},
    {"name":"Natsu no Haha Dragneel","rarity":75,"aliases":["Natsu's Mother"]},
    {"name":"Baki Hanma","rarity":50,"aliases":["Champion","Chijō Saikyō no Gaki"]},
    {"name":"Koushou Shinogi","rarity":75,"aliases":["The Cord Cutter"]},
    {"name":"Kureha Shinogi","rarity":75},
    {"name":"Youhei Nikaidou","rarity":75},
    {"name":"Kouhei Nikaidou","rarity":75},
    {"name":"Makanakkuru","rarity":75},
    {"name":"Staz Blood","rarity":50,"aliases":["Cherry-Blood"]},
    {"name":"Braz D. Blood","rarity":50},
    {"name":"Wild","rarity":75},
    {"name":"Rody Soul","rarity":75},
    {"name":"Mikio Shirato","rarity":75},
    {"name":"Battler Ushiromiya","rarity":80},
    {"name":"Gabiru","rarity":80},
    {"name":"Airi Kashii","rarity":80},
    {"name":"Kagetsu Hakamada","rarity":80},
    {"name":"Nayu Hasegawa","rarity":80},
    {"name":"Natsuhi Takenaka","rarity":80},
    {"name":"Manaka Nobidome","rarity":80},
    {"name":"Hatsue Nobidome","rarity":80},
    {"name":"Tsubaki Takenaka","rarity":80},
    {"name":"Hiiragi Takenaka","rarity":80},
    {"name":"Banri Kashii","rarity":80},
    {"name":"Pax Shirone","rarity":80},
    {"name":"Pirica Usui","rarity":80},
    {"name":"Gin Nanami","rarity":80},
    {"name":"Karen Nora Mathers","rarity":80},
    {"name":"Dabura","rarity":80},
    {"name":"Kazuya Uesugi","rarity":80},
    {"name":"Tatsuya Uesugi","rarity":80},
    {"name":"Eugene Rantz","rarity":80},
    {"name":"Shourei Nouzen","rarity":80},
    {"name":"Gyes Dedoldia","rarity":80},
    {"name":"Minitona Dedoldia","rarity":80},
    {"name":"Koji Kabuto","rarity":80},
    {"name":"Mona Narumi","rarity":80},
    {"name":"Satoshi Mochida","rarity":80},
    {"name":"Yuka Mochida","rarity":80},
    {"name":"Sena Narumi","rarity":80},
    {"name":"Yū Setoguchi","rarity":80},
    {"name":"Chiaki Serizawa","rarity":80},
    {"name":"Kōji","rarity":80},
    {"name":"Kyon-Kyon","rarity":80},
    {"name":"Ran-Ran","rarity":80},
    {"name":"Shino Madarame","rarity":80},
    {"name":"Kanna Ogata","rarity":80},
    {"name":"Yanagi Uzaki","rarity":80},
    {"name":"Kiri Uzaki","rarity":80},
    {"name":"Aza Chōbei","rarity":80},
    {"name":"Aza Tōma","rarity":80},
    {"name":"Futari Gotō","rarity":80},
    {"name":"Murdock","rarity":80},
    {"name":"Linia Dedoldia","rarity":80},
    {"name":"Pursena Adoldia","rarity":80},
    {"name":"Therese Latreia","rarity":80},
    {"name":"Shannon Sherwood","rarity":80},
    {"name":"Honami Konohoshi","rarity":80},
    {"name":"Erhart Hawke","rarity":80},
    {"name":"Kyle Salutania","rarity":80},
    {"name":"Rayne Salutania","rarity":80},
    {"name":"Elise Littstein","rarity":80},
    {"name":"Lambert Aurousseau","rarity":80},
    {"name":"Laios Touden","rarity":80},
    {"name":"Roy Valentine","rarity":80},
    {"name":"Marina Akitsuki","rarity":80},
    {"name":"Calca Bessarez","rarity":80},
    {"name":"Kō no Moronao","rarity":80},
    {"name":"Kō no Moroyasu","rarity":80},
    {"name":"Ashikaga Tadayoshi","rarity":80},
    {"name":"Yuuna Matsumoto","rarity":80},
    {"name":"Haruna Amaori","rarity":80},
    {"name":"Ravel Phenex","rarity":80},
    {"name":"Koku-u","rarity":80},
    {"name":"Haku-u","rarity":80},
    {"name":"Seki-u","rarity":80},
    {"name":"Leivinia Birdway","rarity":80},
    {"name":"Seria Kumokawa","rarity":80},
    {"name":"Carissa","rarity":80},
    {"name":"Riméa","rarity":80},
    {"name":"Elizalina","rarity":80},
    {"name":"Maiden of Versailles","rarity":80},
    {"name":"Villian","rarity":80},
    {"name":"Fremea Seivelun","rarity":80},
    {"name":"Kuuderika","rarity":80},
    {"name":"Ange Ushiromiya","rarity":80},
    {"name":"Kuriru Wakasagi","rarity":80},
    {"name":"Moruda Wakasagi","rarity":80},
    {"name":"Kiri Ichidou","rarity":80},
    {"name":"Ippei Kawa","rarity":80},
    {"name":"Kiyoi Shusse","rarity":80},
    {"name":"Mei Undou","rarity":80},
    {"name":"Hayate Hisakawa","rarity":80},
    {"name":"Nagi Hisakawa","rarity":80},
    {"name":"Ralph","rarity":80},
    {"name":"Zasha","rarity":80},
    {"name":"Mash","rarity":80},
    {"name":"Silvia Sabnock","rarity":80},
    {"name":"Urara Valac","rarity":80},
    {"name":"Yoichi Shigaraki","rarity":80},
    {"name":"Hiroe Atago","rarity":80},
    {"name":"Kinue Atago","rarity":80},
    {"name":"Ayako Kuroba","rarity":80},
    {"name":"Fumiya Kuroba","rarity":80},
    {"name":"Kanata Tsutsumi","rarity":80},
    {"name":"Kotona Tsutsumi","rarity":80},
    {"name":"Horokeu Usui","rarity":80},
    {"name":"Pingu","rarity":80},
    {"name":"Beerus","rarity":80},
    {"name":"Champa","rarity":80},
    {"name":"Cooler","rarity":80},
    {"name":"Kami","rarity":80},
    {"name":"Takeru Takaishi","rarity":80},
    {"name":"Phoenix Ikki","rarity":80},
    {"name":"Andromeda Shun","rarity":80},
    {"name":"Suigetsu Hōzuki","rarity":80},
    {"name":"Marin Eagle","rarity":80},
    {"name":"Remilia Scarlet","rarity":80},
    {"name":"Flandre Scarlet","rarity":80},
    {"name":"Akio Nitta","rarity":80},
    {"name":"Yuka Nitta","rarity":80},
    {"name":"Drum","rarity":80},
    {"name":"Jessica","rarity":80},
    {"name":"Nakoruru","rarity":80},
    {"name":"Kōichi Sakuranomiya","rarity":80},
    {"name":"Frieza","rarity":80},
    {"name":"Goten","rarity":80},
    {"name":"Celeste","rarity":80},
    {"name":"Moeha Fujiwara","rarity":80},
    {"name":"Edmaris Falmuth","rarity":80},
    {"name":"Doreth","rarity":80},
    {"name":"Narino Koiwai","rarity":80},
    {"name":"Akiko Hoshi","rarity":80},
    {"name":"Gwyn Sherwood","rarity":80},
    {"name":"Campacino","rarity":80},
    {"name":"Louis Valentine","rarity":80},
    {"name":"Kelart Custodio","rarity":80},
    {"name":"Carmine","rarity":80},
    {"name":"Kieran","rarity":80},
    {"name":"Sōtarō Tsumugi","rarity":80},
    {"name":"Franka","rarity":80},
    {"name":"Sieg","rarity":80},
    {"name":"Nekoryū","rarity":80},
    {"name":"Jinichi Zen'in","rarity":80},
    {"name":"Catwoman","rarity":80},
    {"name":"Wolverine","rarity":80},
    {"name":"Elena Miyano","rarity":80},
    {"name":"Hiromitsu Morofushi","rarity":80},
    {"name":"Captain Falcon","rarity":80},
    {"name":"Mariko Yashida","rarity":80},
    {"name":"Mizar Zeta Syd","rarity":80},
    {"name":"The Big","rarity":80},
    {"name":"The Cloud","rarity":80},
    {"name":"The Little","rarity":80},
    {"name":"The Rain","rarity":80},
    {"name":"Jean Grey","rarity":80},
    {"name":"Kinjiro Ryotsu","rarity":80},
    {"name":"Asbel","rarity":80},
    {"name":"Rastel","rarity":80},
    {"name":"Takaaki Morofushi","rarity":80},
    {"name":"Cyclops","rarity":80},
    {"name":"Pelly","rarity":80},
    {"name":"Phyllis","rarity":80},
  ]},
  {"id":"timed-v4-descent-8-school","anime":"mixed","category":"Any anime","text":"Name any anime set primarily at a school.","note":"School is the primary setting","since":"2026-11-27","descent":"title","conceptId":"nov27-school","top":"My Hero Academia","answers":[
    {"name":"My Hero Academia","rarity":0,"aliases":["Boku no Hero Academia"]},
    {"name":"Assassination Classroom","rarity":25,"aliases":["Ansatsu Kyoushitsu"]},
    {"name":"HAIKYU!!","rarity":25,"aliases":["Haikyuu!!"]},
    {"name":"Kaguya-sama: Love is War","rarity":25,"aliases":["Kaguya-sama wa Kokurasetai: Tensaitachi no Renai Zunousen"]},
    {"name":"Horimiya","rarity":25},
    {"name":"Toradora!","rarity":25},
    {"name":"My Hero Academia Season 4","rarity":25,"aliases":["Boku no Hero Academia 4"]},
    {"name":"Kakegurui","rarity":25},
    {"name":"Classroom of the Elite","rarity":25,"aliases":["Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e"]},
    {"name":"Charlotte","rarity":25},
    {"name":"Food Wars!","rarity":25,"aliases":["Shokugeki no Souma"]},
    {"name":"Soul Eater","rarity":25},
    {"name":"Another","rarity":25},
    {"name":"My Teen Romantic Comedy SNAFU","rarity":25,"aliases":["Yahari Ore no Seishun Love Come wa Machigatteiru."]},
    {"name":"Assassination Classroom Second Season","rarity":50,"aliases":["Ansatsu Kyoushitsu 2nd Season"]},
    {"name":"The Disastrous Life of Saiki K.","rarity":50,"aliases":["Saiki Kusuo no Ψ-nan"]},
    {"name":"Hyouka","rarity":50},
    {"name":"The Quintessential Quintuplets","rarity":50,"aliases":["Go-toubun no Hanayome"]},
    {"name":"Komi Can’t Communicate","rarity":50,"aliases":["Komi-san wa, Komyushou desu."]},
    {"name":"Clannad","rarity":50},
    {"name":"MASHLE: MAGIC AND MUSCLES","rarity":50,"aliases":["MASHLE"]},
    {"name":"Kaguya-sama: Love is War -Ultra Romantic-","rarity":50,"aliases":["Kaguya-sama wa Kokurasetai: Ultra Romantic"]},
    {"name":"Maid-Sama!","rarity":50,"aliases":["Kaichou wa Maid-sama!"]},
    {"name":"Kuroko's Basketball","rarity":50,"aliases":["Kuroko no Basket"]},
    {"name":"K-ON!","rarity":50},
    {"name":"My Teen Romantic Comedy SNAFU TOO!","rarity":50,"aliases":["Yahari Ore no Seishun Love Come wa Machigatteiru. Zoku"]},
    {"name":"The Pet Girl of Sakurasou","rarity":50,"aliases":["Sakurasou no Pet na Kanojo"]},
    {"name":"The Misfit of Demon King Academy: History’s Strongest Demon King Reincarnates and Goes to School with His Descendants","rarity":50,"aliases":["Maou Gakuin no Futekigousha: Shijou Saikyou no Maou no Shiso, Tensei shite Shison-tachi no Gakkou e Kayou"]},
    {"name":"Nisekoi","rarity":50},
    {"name":"DON'T TOY WITH ME, MISS NAGATORO","rarity":50,"aliases":["Ijiranaide, Nagatoro-san"]},
    {"name":"Classroom of the Elite Season 2","rarity":50,"aliases":["Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e 2nd Season"]},
    {"name":"My Little Monster","rarity":50,"aliases":["Tonari no Kaibutsu-kun"]},
    {"name":"ReLIFE","rarity":50},
    {"name":"The Irregular at Magic High School","rarity":50,"aliases":["Mahouka Koukou no Rettousei"]},
    {"name":"Ouran High School Host Club","rarity":50,"aliases":["Ouran Koukou Host Club"]},
    {"name":"BEASTARS","rarity":50},
    {"name":"Kimi ni Todoke: From Me to You","rarity":50,"aliases":["Kimi ni Todoke"]},
    {"name":"Prison School","rarity":50},
    {"name":"Chivalry of a Failed Knight","rarity":50,"aliases":["Rakudai Kishi no Cavalry"]},
    {"name":"Masamune-kun's Revenge","rarity":50,"aliases":["Masamune-kun no Revenge"]},
    {"name":"Blue Spring Ride","rarity":50,"aliases":["Ao Haru Ride"]},
    {"name":"Nichijou - My Ordinary Life","rarity":50,"aliases":["Nichijou"]},
    {"name":"Toilet-bound Hanako-kun","rarity":50,"aliases":["Jibaku Shounen Hanako-kun"]},
    {"name":"Kakegurui xx","rarity":50},
    {"name":"Orange","rarity":50},
    {"name":"My Teen Romantic Comedy SNAFU Climax!","rarity":50,"aliases":["Yahari Ore no Seishun Love Come wa Machigatteiru. Kan"]},
    {"name":"The Fragrant Flower Blooms With Dignity","rarity":50,"aliases":["Kaoru Hana wa Rin to Saku"]},
    {"name":"Alya Sometimes Hides Her Feelings in Russian","rarity":50,"aliases":["Tokidoki Bosotto Rossiya-go de Dereru Tonari no Alya-san"]},
    {"name":"SHIMONETA: A Boring World Where the Concept of Dirty Jokes Doesn’t Exist","rarity":50,"aliases":["Shimoneta to Iu Gainen ga Sonzai Shinai Taikutsu na Sekai"]},
    {"name":"Akashic Records of Bastard Magic Instructor","rarity":50,"aliases":["Rokudenashi Majutsu Koushi to Akashic Records"]},
    {"name":"The Melancholy of Haruhi Suzumiya","rarity":50,"aliases":["Suzumiya Haruhi no Yuuutsu"]},
    {"name":"Tsuredure Children","rarity":50,"aliases":["Tsurezure Children"]},
    {"name":"WIND BREAKER","rarity":50},
    {"name":"Daily Lives of High School Boys","rarity":50,"aliases":["Danshi Koukousei no Nichijou"]},
    {"name":"Classroom of the Elite Season 3","rarity":50,"aliases":["Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e 3rd Season"]},
    {"name":"Haven't You Heard? I'm Sakamoto","rarity":50,"aliases":["Sakamoto desu ga?"]},
    {"name":"Kokoro Connect","rarity":50},
    {"name":"Yamada and the Seven Witches","rarity":50,"aliases":["Yamada-kun to 7-nin no Majo"]},
    {"name":"Love, Chunibyo & Other Delusions - Heart Throb -","rarity":50,"aliases":["Chuunibyou demo Koi ga Shitai! Ren"]},
    {"name":"Wistoria: Wand and Sword","rarity":50,"aliases":["Tsue to Tsurugi no Wistoria"]},
    {"name":"Tomo-chan Is a Girl!","rarity":50,"aliases":["Tomo-chan wa Onnanoko!"]},
    {"name":"GTO: Great Teacher Onizuka","rarity":50,"aliases":["GTO"]},
    {"name":"More than a Married Couple, but Not Lovers.","rarity":50,"aliases":["Fuufu Ijou, Koibito Miman."]},
    {"name":"Welcome to Demon School! Iruma-kun","rarity":50,"aliases":["Mairimashita! Iruma-kun"]},
    {"name":"Komi Can't Communicate Part 2","rarity":50,"aliases":["Komi-san wa, Komyushou desu. 2"]},
    {"name":"Horimiya: The Missing Pieces","rarity":50,"aliases":["Horimiya: piece"]},
    {"name":"K-ON! Season 2","rarity":50},
    {"name":"Little Witch Academia (TV)","rarity":50},
    {"name":"Haganai","rarity":50,"aliases":["Boku wa Tomodachi ga Sukunai"]},
    {"name":"The Dangers in My Heart","rarity":50,"aliases":["Boku no Kokoro no Yabai Yatsu"]},
    {"name":"Tsukigakirei","rarity":50},
    {"name":"Say \"I love you\".","rarity":50,"aliases":["Sukitte Ii na yo."]},
    {"name":"Sound! Euphonium","rarity":50,"aliases":["Hibike! Euphonium"]},
    {"name":"Kaguya-sama: Love is War -The First Kiss That Never Ends-","rarity":50,"aliases":["Kaguya-sama wa Kokurasetai: First Kiss wa Owaranai"]},
    {"name":"Lucky☆Star","rarity":50},
    {"name":"The Fruit of Grisaia","rarity":50,"aliases":["Grisaia no Kajitsu"]},
    {"name":"The Daily Life of the Immortal King","rarity":50,"aliases":["Xian Wang De Richang Shenghuo"]},
    {"name":"ORESUKI: Are you the only one who loves me?","rarity":50,"aliases":["Ore wo Suki nano wa Omae dake ka yo"]},
    {"name":"BEASTARS Season 2","rarity":50,"aliases":["BEASTARS 2nd Season"]},
    {"name":"The Misfit of Demon King Academy Ⅱ: History's Strongest Demon King Reincarnates and Goes to School with His Descendants","rarity":50,"aliases":["Maou Gakuin no Futekigousha: Shijou Saikyou no Maou no Shiso, Tensei shite Shison-tachi no Gakkou e Kayou II"]},
    {"name":"Lovely Complex","rarity":50},
    {"name":"Rosario + Vampire","rarity":80,"aliases":["Rosario to Vampire"]},
    {"name":"Isekai Quartet","rarity":80},
    {"name":"Interviews with Monster Girls","rarity":80,"aliases":["Demi-chan wa Kataritai"]},
    {"name":"Vampire Knight","rarity":80},
    {"name":"Rosario + Vampire Capu2","rarity":80,"aliases":["Rosario to Vampire Capu2"]},
    {"name":"Actually, I Am","rarity":80,"aliases":["Jitsu wa Watashi wa"]},
    {"name":"Valvrave the Liberator","rarity":80,"aliases":["Kakumeiki Valvrave"]},
    {"name":"Karin: Chibi Vampire","rarity":80,"aliases":["Karin"]},
    {"name":"FORTUNE ARTERIAL: Akai Yakusoku","rarity":80},
    {"name":"Vermeil in Gold","rarity":80,"aliases":["Kinsou no Vermeil: Gakeppuchi Majutsushi wa Saikyou no Yakusai to Mahou Sekai wo Tsukisusumu"]},
    {"name":"My Deer Friend Nokotan","rarity":80,"aliases":["Shikanoko Nokonoko Koshitantan"]},
    {"name":"Welcome to Demon School! Iruma-kun Season 2","rarity":80,"aliases":["Mairimashita! Iruma-kun 2"]},
    {"name":"To Love Ru Darkness","rarity":80},
    {"name":"Welcome to Demon School! Iruma-kun Season 3","rarity":80,"aliases":["Mairimashita! Iruma-kun 3"]},
    {"name":"Motto To Love Ru","rarity":80},
    {"name":"The Fruit of Evolution: Before I Knew It, My Life Had It Made Season 2","rarity":80,"aliases":["Shin Shinka no Mi: Shiranai Uchi ni Kachigumi Jinsei"]},
    {"name":"Welcome to Demon School! Iruma-kun Season 4","rarity":80,"aliases":["Mairimashita! Iruma-kun 4"]},
    {"name":"Mysteria Friends","rarity":80,"aliases":["Manaria Friends"]},
    {"name":"A Centaur's Life","rarity":80,"aliases":["Centaur no Nayami"]},
    {"name":"A Terrified Teacher at Ghoul School!","rarity":80,"aliases":["Youkai Gakkou no Sensei Hajimemashita!"]},
    {"name":"Aharen-san wa Hakarenai","rarity":80},
    {"name":"SCHOOL-LIVE!","rarity":80,"aliases":["Gakkou Gurashi!"]},
    {"name":"Ghost Stories","rarity":80,"aliases":["Gakkou no Kaidan"]},
    {"name":"Blade Dance of the Elementalers","rarity":80,"aliases":["Seirei Tsukai no Blade Dance"]},
    {"name":"Urusei Yatsura (2022) Seasons 1 & 2","rarity":80,"aliases":["Urusei Yatsura (2022)"]},
    {"name":"Reign of the Seven Spellblades","rarity":80,"aliases":["Nanatsu no Maken ga Shihai Suru"]},
    {"name":"Silver Spoon","rarity":80,"aliases":["Gin no Saji"]},
    {"name":"S.A: Special A","rarity":80,"aliases":["Special A"]},
    {"name":"Seton Academy: Join the Pack!","rarity":80,"aliases":["Murenase! Seton Gakuen"]},
    {"name":"Cromartie High School","rarity":80,"aliases":["Sakigake!! Cromartie Koukou"]},
    {"name":"Go For It, Nakamura-kun!!","rarity":80,"aliases":["Ganbare! Nakamura-kun!!"]},
    {"name":"Silver Spoon Season 2","rarity":80,"aliases":["Gin no Saji 2"]},
    {"name":"Umamusume: Pretty Derby Season 3","rarity":80},
    {"name":"Teasing Master Takagi-san: The Movie","rarity":80,"aliases":["Karakai Jouzu no Takagi-san Movie"]},
    {"name":"Mashiroiro Symphony","rarity":80,"aliases":["Mashiroiro Symphony: The color of lovers"]},
    {"name":"Disney Twisted-Wonderland: The Animation","rarity":80,"aliases":["Disney Twisted-Wonderland: THE ANIMATION - Season 1: EPISODE of HEARTSLABYUL"]},
    {"name":"Bloom Into You","rarity":80,"aliases":["Yagate Kimi ni Naru"]},
    {"name":"Makeine: Too Many Losing Heroines!","rarity":80,"aliases":["Make Heroine ga Oosugiru!"]},
    {"name":"Skip and Loafer","rarity":80,"aliases":["Skip to Loafer"]},
    {"name":"You and I Are Polar Opposites","rarity":80,"aliases":["Seihantai na Kimi to Boku"]},
    {"name":"Gabriel DropOut","rarity":80},
    {"name":"Kimi ni Todoke: From Me to You Season 2","rarity":80,"aliases":["Kimi ni Todoke 2ND SEASON"]},
    {"name":"The Melancholy of Haruhi Suzumiya (2009)","rarity":80,"aliases":["Suzumiya Haruhi no Yuuutsu (2009)"]},
    {"name":"Love Live! School Idol Project","rarity":80},
    {"name":"Azumanga Daioh","rarity":80,"aliases":["Azumanga Daiou THE ANIMATION"]},
    {"name":"O Maidens in Your Savage Season","rarity":80,"aliases":["Araburu Kisetsu no Otome-domo yo."]},
    {"name":"ReLIFE: Final Arc","rarity":80,"aliases":["ReLIFE: Kanketsu-hen"]},
    {"name":"Why the hell are you here, Teacher!?","rarity":80,"aliases":["Nande Koko ni Sensei ga!?"]},
    {"name":"My Stepmom's Daughter is My Ex","rarity":80,"aliases":["Mamahaha no Tsurego ga Motokano datta"]},
    {"name":"The Dangers in My Heart Season 2","rarity":80,"aliases":["Boku no Kokoro no Yabai Yatsu 2nd Season"]},
    {"name":"I Made Friends with the Second Prettiest Girl in My Class","rarity":80,"aliases":["Class de 2-banme ni Kawaii Onnanoko to Tomodachi ni Natta"]},
    {"name":"DON'T TOY WITH ME, MISS NAGATORO 2nd Attack","rarity":80,"aliases":["Ijiranaide, Nagatoro-san 2nd Attack"]},
    {"name":"Little Witch Academia","rarity":80},
    {"name":"Secrets of the Silent Witch","rarity":80,"aliases":["Silent Witch: Chinmoku no Majo no Kakushigoto"]},
    {"name":"Pseudo Harem","rarity":80,"aliases":["Giji Harem"]},
    {"name":"Kaguya-sama wa Kokurasetai: Tensaitachi no Renai Zunousen OVA","rarity":80},
    {"name":"Teasing Master Takagi-san Season 2","rarity":80,"aliases":["Karakai Jouzu no Takagi-san 2"]},
    {"name":"The Ramparts of Ice","rarity":80,"aliases":["Koori no Jouheki"]},
    {"name":"Danganronpa 3: The End of Hope’s Peak High School - Despair Arc","rarity":80,"aliases":["Danganronpa 3: The End of Kibougamine Gakuen - Zetsubou-hen"]},
    {"name":"Just Because!","rarity":80},
    {"name":"YuruYuri","rarity":80},
    {"name":"Mysterious Girlfriend X","rarity":80,"aliases":["Nazo no Kanojo X"]},
    {"name":"Ao-chan Can't Study!","rarity":80,"aliases":["Midara na Ao-chan wa Benkyou ga Dekinai"]},
    {"name":"This Art Club Has a Problem!","rarity":80,"aliases":["Kono Bijutsu-bu ni wa Mondai ga Aru!"]},
    {"name":"The Troubled Life of Miss Kotoura","rarity":80,"aliases":["Kotoura-san"]},
    {"name":"My Girlfriend is Shobitch","rarity":80,"aliases":["Boku no Kanojo ga Majime Sugiru Shoujo Bitch na Ken"]},
    {"name":"Aria the Scarlet Ammo","rarity":80,"aliases":["Hidan no Aria"]},
    {"name":"Akebi’s Sailor Uniform","rarity":80,"aliases":["Akebi-chan no Sailor Fuku"]},
    {"name":"Mobile Suit Gundam: The Witch from Mercury","rarity":80,"aliases":["Kidou Senshi Gundam: Suisei no Majo"]},
    {"name":"Hitoribocchi no Marumaruseikatsu","rarity":80,"aliases":["Hitoribocchi no ○○ Seikatsu"]},
    {"name":"You and I Are Polar Opposites Season 2","rarity":80,"aliases":["Seihantai na Kimi to Boku 2nd Season"]},
    {"name":"Sakura Trick","rarity":80},
    {"name":"Yamada's First Time: B Gata H Kei","rarity":80,"aliases":["B Gata H Kei"]},
    {"name":"I've Always Liked You","rarity":80,"aliases":["Zutto Mae kara Suki deshita.: Kokuhaku Jikkou Iinkai"]},
    {"name":"When Will Ayumu Make His Move?","rarity":80,"aliases":["Soredemo Ayumu wa Yosetekuru"]},
    {"name":"Tokyo Ravens","rarity":80},
    {"name":"Demon King Daimao","rarity":80,"aliases":["Ichiban Ushiro no Daimaou"]},
    {"name":"Aesthetica of a Rogue Hero","rarity":80,"aliases":["Hagure Yuusha no Estetica"]},
    {"name":"The World God Only Knows II","rarity":80,"aliases":["Kami nomi zo Shiru Sekai II"]},
    {"name":"A Returner's Magic Should Be Special","rarity":80,"aliases":["Kikansha no Mahou wa Tokubetsu desu"]},
    {"name":"Anti-Magic Academy: The 35th Test Platoon","rarity":80,"aliases":["Taimadou Gakuen 35 Shiken Shoutai"]},
    {"name":"The Misfit of Demon King Academy II (Cour 2)","rarity":80,"aliases":["Maou Gakuin no Futekigousha: Shijou Saikyou no Maou no Shiso, Tensei shite Shison-tachi no Gakkou e Kayou II Part 2"]},
    {"name":"From Overshadowed to Overpowered: Second Reincarnation of a Talentless Sage","rarity":80,"aliases":["Rakudai Kenja no Gakuin Musou: Nidome no Tensei, S-Rank Cheat Majutsushi Bouken-roku"]},
    {"name":"The 100 Girlfriends Who Really, Really, Really, Really, REALLY Love You","rarity":80,"aliases":["Kimi no Koto ga Dai Dai Dai Dai Daisuki na 100-nin no Kanojo"]},
    {"name":"Oreshura","rarity":80,"aliases":["Ore no Kanojo to Osananajimi ga Shuraba Sugiru"]},
    {"name":"We Never Learn: BOKUBEN","rarity":80,"aliases":["Bokutachi wa Benkyou ga Dekinai"]},
    {"name":"School Days (TV)","rarity":80},
    {"name":"Tanaka-kun is Always Listless","rarity":80,"aliases":["Tanaka-kun wa Itsumo Kedaruge"]},
    {"name":"Classroom of the Elite 4th Season: Second Year, First Semester","rarity":80,"aliases":["Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e 4th Season 2-nensei-hen Ichi Gakki"]},
    {"name":"Absolute Duo","rarity":80},
    {"name":"Baka and Test - Summon the Beasts","rarity":80,"aliases":["Baka to Test to Shoukanjuu"]},
    {"name":"Boarding School Juliet","rarity":80,"aliases":["Kishuku Gakkou no Juliet"]},
    {"name":"Seitokai Yakuindomo","rarity":80},
    {"name":"When Supernatural Battles Became Commonplace","rarity":80,"aliases":["Inou-Battle wa Nichijou-kei no Naka de"]},
    {"name":"School Babysitters","rarity":80,"aliases":["Gakuen Babysitters"]},
    {"name":"Mayo Chiki!","rarity":80},
    {"name":"Armed Girl's Machiavellism","rarity":80,"aliases":["Busou Shoujo Machiavellianism"]},
    {"name":"Kubo Won't Let Me Be Invisible","rarity":80,"aliases":["Kubo-san wa Mob wo Yurusanai"]},
    {"name":"The Disastrous Life of Saiki K. Season 3","rarity":80,"aliases":["Saiki Kusuo no Ψ-nan: Kanketsu-hen"]},
    {"name":"The Girl I Like Forgot Her Glasses","rarity":80,"aliases":["Suki na Ko ga Megane wo Wasureta"]},
    {"name":"The Dreaming Boy is a Realist","rarity":80,"aliases":["Yumemiru Danshi wa Genjitsushugisha"]},
    {"name":"My Mental Choices Are Completely Interfering With My School Romantic Comedy","rarity":80,"aliases":["Ore no Nounai Sentakushi ga, Gakuen Love Comedy wo Zenryoku de Jama Shiteiru"]},
    {"name":"Amagami SS","rarity":80},
    {"name":"D-Frag!","rarity":80},
    {"name":"Osamake: Romcom Where The Childhood Friend Won't Lose","rarity":80,"aliases":["Osananajimi ga Zettai ni Makenai Love Kome"]},
    {"name":"Witch on the Holy Night","rarity":80,"aliases":["Mahoutsukai no Yoru"]},
    {"name":"Mobile Suit Gundam: The Witch from Mercury Season 2","rarity":80,"aliases":["Kidou Senshi Gundam: Suisei no Majo Season 2"]},
    {"name":"RWBY: Ice Queendom","rarity":80,"aliases":["RWBY: Hyousetsu Teikoku"]},
    {"name":"Blue Archive The Animation","rarity":80},
    {"name":"Anne-Happy","rarity":80},
    {"name":"My-HiME","rarity":80,"aliases":["Mai-HiME"]},
    {"name":"Pani Poni Dash!","rarity":80},
    {"name":"Kakegurui Twin","rarity":80},
    {"name":"Here is Greenwood","rarity":80,"aliases":["Koko wa Green Wood"]},
    {"name":"Seiren","rarity":80},
    {"name":"There's No Freaking Way I'll Be Your Lover! Unless…","rarity":80,"aliases":["Watashi ga Koibito ni Nareru Wake Nai jan, Muri Muri! (※Muri ja Nakatta!?)"]},
    {"name":"Bottom-Tier Character Tomozaki 2nd Stage","rarity":80,"aliases":["Jaku-Chara Tomozaki-kun 2nd STAGE"]},
    {"name":"SKET Dance","rarity":80},
    {"name":"Student Council's Discretion","rarity":80,"aliases":["Seitokai no Ichizon"]},
    {"name":"A Misanthrope Teaches a Class for Demi-Humans","rarity":80,"aliases":["Jingai Kyoushitsu no Ningengirai Kyoushi"]},
    {"name":"Isekai Quartet 3","rarity":80},
    {"name":"Ichijyoma Mankitsu Gurashi!","rarity":80,"aliases":["Ichijouma Mankitsu-gurashi!"]},
    {"name":"Slam Dunk","rarity":80},
    {"name":"Ahiru no Sora","rarity":80},
    {"name":"2.43: Seiin High School Boys Volleyball Team","rarity":80,"aliases":["2.43: Seiin Koukou Danshi Volley-bu"]},
    {"name":"HAIKYU!!: VS Failing Marks","rarity":80,"aliases":["Haikyuu!!: VS Akaten"]},
    {"name":"Eyeshield 21","rarity":80},
    {"name":"Girls und Panzer der Film","rarity":80,"aliases":["Girls und Panzer Movie"]},
    {"name":"High Speed! -Free! Starting Days-","rarity":80},
    {"name":"Wandance","rarity":80},
    {"name":"TAMAYOMI: The Baseball Girls","rarity":80,"aliases":["Tamayomi"]},
    {"name":"Touch","rarity":80},
  ]},
  {"id":"timed-v4-descent-8-wings","anime":"mixed","category":"Any anime","text":"Name any anime character who has wings.","note":"Documented character trait or relationship","since":"2026-11-27","descent":"char","conceptId":"nov27-wings","top":"Hawks","answers":[
    {"name":"Ryuuko Tatsuma","rarity":50,"aliases":["Ryuko Tatsuma","Dragoon Hero: Ryuukyuu"]},
    {"name":"Ulquiorra Cifer","rarity":50,"aliases":["Schiffer"]},
    {"name":"Shagotte","rarity":50,"aliases":["Queen"]},
    {"name":"Aleksai Amigochaz","rarity":75},
    {"name":"Urouge","rarity":25},
    {"name":"Pierre","rarity":25},
    {"name":"Batman","rarity":25},
    {"name":"Hetare","rarity":25},
    {"name":"Konan","rarity":50},
    {"name":"Azriel","rarity":50},
    {"name":"Hawks","rarity":0,"aliases":["Keigo Takami"]},
    {"name":"Shrieker","rarity":50},
    {"name":"Hyourinmaru","rarity":50},
    {"name":"Ruri'iro Kujaku","rarity":50},
    {"name":"Albedo","rarity":50},
    {"name":"Lucifer","rarity":25},
    {"name":"Happy","rarity":25},
    {"name":"Jose Porla","rarity":50},
    {"name":"Chomusuke","rarity":50},
    {"name":"Ryou Asuka","rarity":50},
    {"name":"Dohnaseek","rarity":75},
    {"name":"Hana Kurusu","rarity":75},
    {"name":"Victim","rarity":75},
    {"name":"Gajira Norimaki","rarity":75},
    {"name":"Raphael","rarity":75},
    {"name":"Artosh","rarity":75},
    {"name":"Gros","rarity":75},
    {"name":"Zodd","rarity":75},
    {"name":"Slan","rarity":75},
    {"name":"Lilith","rarity":75},
    {"name":"Kalego Naberius","rarity":75},
    {"name":"Monad Proxy","rarity":75},
    {"name":"Kairyu","rarity":75},
    {"name":"Heracros","rarity":75},
    {"name":"Yorunozuku","rarity":75},
    {"name":"Lizardon","rarity":75},
    {"name":"Butterfree","rarity":75},
    {"name":"Crobat","rarity":75},
  ]},
  {"id":"timed-v4-descent-8-fly","anime":"mixed","category":"Any anime","text":"Name any anime character who can fly.","note":"Documented character trait or relationship","since":"2026-11-27","descent":"char","conceptId":"nov27-fly","top":"Goku","answers":[
    {"name":"Pell","rarity":25,"aliases":["Peregrine Falcon","Peru"]},
    {"name":"Happy","rarity":25},
    {"name":"Bra","rarity":75,"aliases":["Bulla","Bura"]},
    {"name":"Zodd","rarity":75,"aliases":["Nosferatu Zodd (不死のゾッド)","Zodd the Immortal"]},
    {"name":"Shippo","rarity":50},
    {"name":"Crobat","rarity":75,"aliases":["Nostenfer","Iksbat"]},
    {"name":"Konan","rarity":50},
    {"name":"Keigo Takami","rarity":50},
    {"name":"Kiki","rarity":50},
    {"name":"Kairyu","rarity":75},
    {"name":"Lizardon","rarity":75},
    {"name":"Butterfree","rarity":75},
    {"name":"Cream the Rabbit","rarity":80},
    {"name":"Selene","rarity":80},
    {"name":"BooGoo","rarity":80},
    {"name":"Babidi","rarity":80},
    {"name":"Peggy","rarity":80},
    {"name":"Igneel","rarity":80},
    {"name":"Ace","rarity":80},
    {"name":"Chomei","rarity":80},
    {"name":"Jean Grey","rarity":80},
    {"name":"Storm","rarity":80},
    {"name":"Captain Celebrity","rarity":80},
    {"name":"Goku","rarity":0},
  ]},
  {"id":"timed-v4-descent-8-games","anime":"mixed","category":"Any anime","text":"Name any anime where games or competitions are central to the story.","note":"Games or structured competitions are central","since":"2026-11-27","descent":"title","conceptId":"nov27-games","top":"Yu-Gi-Oh!","answers":[
    {"name":"Sword Art Online","rarity":8},
    {"name":"HAIKYU!!","rarity":25,"aliases":["Haikyuu!!"]},
    {"name":"No Game, No Life","rarity":25},
    {"name":"Kakegurui","rarity":25},
    {"name":"Sword Art Online II","rarity":25},
    {"name":"The Future Diary","rarity":25,"aliases":["Mirai Nikki"]},
    {"name":"HAIKYU!! 2nd Season","rarity":25,"aliases":["Haikyuu!! 2nd Season"]},
    {"name":"HAIKYU!! 3rd Season","rarity":50,"aliases":["Haikyuu!!: Karasuno Koukou VS Shiratorizawa Gakuen Koukou"]},
    {"name":"Fate/Zero","rarity":50},
    {"name":"BLUE LOCK","rarity":50},
    {"name":"HAIKYU!! TO THE TOP","rarity":50,"aliases":["Haikyuu!! TO THE TOP"]},
    {"name":"Kuroko's Basketball","rarity":50,"aliases":["Kuroko no Basket"]},
    {"name":"JUJUTSU KAISEN Season 3: The Culling Game Part 1","rarity":50,"aliases":["Jujutsu Kaisen: Shimetsu Kaiyuu - Zenpen"]},
    {"name":"HAIKYU!! TO THE TOP Part 2","rarity":50,"aliases":["Haikyuu!! TO THE TOP 2"]},
    {"name":"Log Horizon","rarity":50},
    {"name":"SK8 the Infinity","rarity":50},
    {"name":"Yuri!!! on ICE","rarity":50,"aliases":["Yuuri!!! on ICE"]},
    {"name":"No Game, No Life Zero","rarity":50},
    {"name":"My Love Story with Yamada-kun at Lv999","rarity":50,"aliases":["Yamada-kun to Lv999 no Koi wo Suru"]},
    {"name":"Sword Art Online the Movie: Ordinal Scale","rarity":50,"aliases":["Sword Art Online: Ordinal Scale"]},
    {"name":"Shangri-La Frontier","rarity":50},
    {"name":"Fate/stay night","rarity":50},
    {"name":"BOFURI: I Don't Want to Get Hurt, so I'll Max Out My Defense.","rarity":50,"aliases":["Itai no wa Iya nano de Bougyoryoku ni Kyokufuri Shitai to Omoimasu."]},
    {"name":"Kuroko's Basketball 2","rarity":50,"aliases":["Kuroko no Basket 2nd SEASON"]},
    {"name":"Free! -Iwatobi Swim Club-","rarity":50,"aliases":["Free!"]},
    {"name":"GAMERS!","rarity":50},
    {"name":"Darwin's Game","rarity":50},
    {"name":"Tomodachi Game","rarity":50},
    {"name":"Sword Art Online Alternative: Gun Gale Online","rarity":50},
    {"name":"BTOOOM!","rarity":50},
    {"name":"Kuroko's Basketball 3","rarity":50,"aliases":["Kuroko no Basket 3rd SEASON"]},
    {"name":"Blue Box","rarity":50,"aliases":["Ao no Hako"]},
    {"name":"BLUE LOCK Season 2","rarity":50,"aliases":["Blue Lock VS. U-20 JAPAN"]},
    {"name":"Megalobox","rarity":50},
    {"name":"Akagi","rarity":80,"aliases":["Touhai Densetsu Akagi: Yami ni Maiorita Tensai"]},
    {"name":"JUNI TAISEN：ZODIAC WAR","rarity":80,"aliases":["Juuni Taisen"]},
    {"name":"Killing Bites","rarity":80},
    {"name":"Shangri-La Frontier Season 2","rarity":80,"aliases":["Shangri-La Frontier 2nd Season"]},
    {"name":"Umamusume: Pretty Derby","rarity":80},
    {"name":"From Bureaucrat to Villainess: Dad's Been Reincarnated!","rarity":80,"aliases":["Akuyaku Reijou Tensei Oji-san"]},
    {"name":"Umamusume: Pretty Derby Season 3","rarity":80},
    {"name":"Umamusume: Cinderella Gray 2nd Cour","rarity":80,"aliases":["Uma Musume: Cinderella Gray Part 2"]},
    {"name":"Walkure Romanze","rarity":80},
    {"name":"Recovery of an MMO Junkie","rarity":80,"aliases":["Net-juu no Susume"]},
    {"name":"NEW GAME!","rarity":80},
    {"name":"Redline","rarity":80},
    {"name":"Keijo!!!!!!!!","rarity":80},
    {"name":"Sword Art Online the Movie -Progressive- Aria of a Starless Night","rarity":80,"aliases":["Sword Art Online: Progressive - Hoshinaki Yoru no Aria"]},
    {"name":"Bubble","rarity":80},
    {"name":"Girls und Panzer","rarity":80},
    {"name":"Do You Love Your Mom and Her Two-Hit Multi-Target Attacks?","rarity":80,"aliases":["Tsuujou Kougeki ga Zentai Kougeki de Ni-kai Kougeki no Okaasan wa Suki desu ka?"]},
    {"name":"Hikaru no Go","rarity":80},
    {"name":"After School Dice Club","rarity":80,"aliases":["Houkago Saikoro Club"]},
    {"name":"Saki: The Nationals","rarity":80,"aliases":["Saki: Zenkoku-hen"]},
    {"name":"Saki - Episode of Side A","rarity":80,"aliases":["Saki: Achiga-hen - episode of side-A"]},
    {"name":"Shion no Ou: The Flowers of Hard Blood","rarity":80},
    {"name":"Usagi ga Kowai","rarity":80},
    {"name":"Shogi Hour","rarity":80},
    {"name":"The World Hasn’t Even Started Yet","rarity":80,"aliases":["Sekai wa Mada Hajimatte sura Inai"]},
    {"name":"I'm Standing on a Million Lives","rarity":80,"aliases":["100-man no Inochi no Ue ni Ore wa Tatteiru"]},
    {"name":"Aoashi","rarity":80},
    {"name":"Kuroko's Basketball: Last Game","rarity":80,"aliases":["Kuroko no Basket: Last Game"]},
    {"name":"Danganronpa 3: The End of Hope’s Peak High School - Future Arc","rarity":80,"aliases":["Danganronpa 3: The End of Kibougamine Gakuen - Mirai-hen"]},
    {"name":"Magical Girl Raising Project","rarity":80,"aliases":["Mahou Shoujo Ikusei Keikaku"]},
    {"name":"Inazuma Eleven GO: Chrono Stone","rarity":80},
    {"name":"Angelic Layer","rarity":80,"aliases":["Kidou Tenshi Angelic Layer"]},
    {"name":"Liar, Liar","rarity":80},
    {"name":"Death Billiards","rarity":80},
    {"name":"One Outs","rarity":80},
    {"name":"Kakegurui Twin","rarity":80},
    {"name":"LIAR GAME","rarity":80},
    {"name":"The Ones Within","rarity":80,"aliases":["Naka no Hito Genome [Jikkyouchuu]"]},
    {"name":"One Piece The Movie: The Dead End Adventure","rarity":80,"aliases":["ONE PIECE THE MOVIE: Dead End no Bouken"]},
    {"name":"FX Fighter Kurumi-chan","rarity":80,"aliases":["FX Senshi Kurumi-chan"]},
    {"name":"BUS GAMER","rarity":80},
    {"name":"Gambler Densetsu Tetsuya","rarity":80},
    {"name":"The Prince of Tennis: Two Samurais, The First Game","rarity":80,"aliases":["Tennis no Ouji-sama: Futari no Samurai - The First Game"]},
    {"name":"Hanabichan ~The girl who popped out of the game world~","rarity":80,"aliases":["Hanabi-chan wa Okure-gachi"]},
    {"name":"Log Horizon 2","rarity":80},
    {"name":"The King's Avatar","rarity":80,"aliases":["Quanzhi Gaoshou"]},
    {"name":"Full Dive: This Ultimate Next-Gen Full Dive RPG Is Even Shittier than Real Life!","rarity":80,"aliases":["Kyuukyoku Shinka Shita Full Dive RPG ga Genjitsu yori mo Kusogee Dattara"]},
    {"name":"Overgeared","rarity":80,"aliases":["Tempal: Item no Chikara"]},
    {"name":"Sword Art Online the Movie -Progressive- Scherzo of Deep Night","rarity":80,"aliases":["Sword Art Online: Progressive - Kuraki Yuuyami no Scherzo"]},
    {"name":"In the Land of Leadale","rarity":80,"aliases":["Leadale no Daichi nite"]},
    {"name":"Infinite Dendrogram","rarity":80},
    {"name":"Apocalypse Bringer Mynoghra: World Conquest Starts with the Civilization of Ruin","rarity":80,"aliases":["Isekai Mokushiroku Mynoghra: Hametsu no Bunmei de Hajimeru Sekai Seifuku"]},
    {"name":"Sword Art Online Alternative: Gun Gale Online II","rarity":80},
    {"name":"Seven Senses of the Re'Union","rarity":80,"aliases":["Shichisei no Subaru"]},
    {"name":"HAIKYU!!: Lev Appears!","rarity":80,"aliases":["Haikyuu!!: Lev Kenzan!"]},
    {"name":"Endo and Kobayashi Live! The Latest on Tsundere Villainess Lieselotte","rarity":80,"aliases":["Tsundere Akuyaku Reijou Liselotte to Jikkyou no Endou-kun to Kaisetsu no Kobayashi-san"]},
    {"name":"Hyperdimension Neptunia","rarity":80,"aliases":["Choujigen Game Neptune THE ANIMATION"]},
    {"name":"A Playthrough of a Certain Dude's VRMMO Life","rarity":80,"aliases":["Toaru Ossan no VRMMO Katsudouki"]},
    {"name":"Hi Score Girl II","rarity":80},
    {"name":".hack//SIGN","rarity":80},
    {"name":"HUNTER×HUNTER: Greed Island","rarity":80},
    {"name":"The King's Avatar S2","rarity":80,"aliases":["Quanzhi Gaoshou 2"]},
    {"name":"Young Ladies Don't Play Fighting Games","rarity":80,"aliases":["Tai-Ari deshita.: Ojou-sama wa Kakutou Game nante Shinai"]},
    {"name":"GOOD NIGHT WORLD","rarity":80},
    {"name":"Quanzhi Gaoshou Specials","rarity":80},
    {"name":"16bit Sensation: Another Layer","rarity":80},
    {"name":"Protocol: Rain","rarity":80,"aliases":["Bokura no Ameiro Protocol"]},
    {"name":"The King's Avatar: For the Glory","rarity":80,"aliases":["Quanzhi Gaoshou: Dianfeng Rongyao"]},
    {"name":"Detective Conan: The Phantom of Baker Street","rarity":80,"aliases":["Meitantei Conan: Baker Street no Bourei"]},
    {"name":"Magic of Stella","rarity":80,"aliases":["Stella no Mahou"]},
    {"name":".hack//Roots","rarity":80},
    {"name":"Shadowverse","rarity":80},
    {"name":"Necronomico and the Cosmic Horror Show","rarity":80,"aliases":["Necronomico no Cosmic Horror Show"]},
    {"name":"Circlet Princess","rarity":80},
    {"name":"HAIKYU!! LAND VS. AIR","rarity":80,"aliases":["Haikyuu!! Riku VS Kuu"]},
    {"name":"HAIKYU!! The Dumpster Battle","rarity":80,"aliases":["Haikyuu!!: Gomi Suteba no Kessen"]},
    {"name":"STEEL BALL RUN JoJo's Bizarre Adventure 1st STAGE","rarity":80,"aliases":["JoJo no Kimyou na Bouken: Steel Ball Run - 1st STAGE"]},
    {"name":"Stars Align","rarity":80,"aliases":["Hoshiai no Sora"]},
    {"name":"Ace of the Diamond","rarity":80,"aliases":["Diamond no Ace"]},
    {"name":"Inazuma Eleven","rarity":80},
    {"name":"Initial D 2nd Stage","rarity":80,"aliases":["Initial D SECOND STAGE"]},
    {"name":"Tsurune","rarity":80,"aliases":["Tsurune: Kazemai Koukou Kyuudou-bu"]},
    {"name":"Ahiru no Sora","rarity":80},
    {"name":"MEGALOBOX 2: NOMAD","rarity":80,"aliases":["NOMAD: Megalo Box 2"]},
    {"name":"Chihayafuru 2","rarity":80},
    {"name":"Baki: The Great Raitai Tournament Saga","rarity":80,"aliases":["Baki: Dai Raitaisai-hen"]},
    {"name":"Blue Box Season 2","rarity":80,"aliases":["Ao no Hako Season 2"]},
    {"name":"Initial D 3rd Stage","rarity":80,"aliases":["Initial D THIRD STAGE"]},
    {"name":"Initial D 4th Stage","rarity":80,"aliases":["Initial D FOURTH STAGE"]},
    {"name":"RE-MAIN","rarity":80},
    {"name":"100 METERS","rarity":80,"aliases":["Hyakuemu."]},
    {"name":"2.43: Seiin High School Boys Volleyball Team","rarity":80,"aliases":["2.43: Seiin Koukou Danshi Volley-bu"]},
    {"name":"Chihayafuru 3","rarity":80},
    {"name":"Aoharu x Machinegun","rarity":80,"aliases":["Aoharu × Kikanjuu"]},
    {"name":"Backflip!!","rarity":80,"aliases":["Bakuten!!"]},
    {"name":"Initial D Final Stage","rarity":80},
    {"name":"Harukana Receive","rarity":80},
    {"name":"Prince of Stride: Alternative","rarity":80},
    {"name":"Burning Kabaddi","rarity":80,"aliases":["Shakunetsu Kabaddi"]},
    {"name":"AOKANA: Four Rhythm Across the Blue","rarity":80,"aliases":["Ao no Kanata no Four Rhythm"]},
    {"name":"MF GHOST","rarity":80},
    {"name":"Eyeshield 21","rarity":80},
    {"name":"Iwakakeru -Sport Climbing Girls-","rarity":80},
    {"name":"Umamusume: Pretty Derby - Beginning of a New Era","rarity":80,"aliases":["Uma Musume: Pretty Derby - Shin Jidai no Tobira"]},
    {"name":"THE FIRST SLAM DUNK","rarity":80},
    {"name":"KENGAN ASHURA Part II","rarity":80,"aliases":["Kengan Ashura Part 2"]},
    {"name":"Ace of the Diamond Second Season","rarity":80,"aliases":["Diamond no Ace: Second Season"]},
    {"name":"Girls und Panzer der Film","rarity":80,"aliases":["Girls und Panzer Movie"]},
    {"name":"Hinomaru Sumo","rarity":80,"aliases":["Hinomaru-Zumou"]},
    {"name":"Haikyu!! The Movie: Battle of Concepts","rarity":80,"aliases":["Haikyuu!!: Concept no Tatakai"]},
    {"name":"Hajime no Ippo: The Fighting! - Mashiba vs Kimura","rarity":80,"aliases":["Hajime no Ippo: Mashiba vs Kimura - Shikei Shikkou"]},
    {"name":"Aoashi Season 2","rarity":80,"aliases":["Aoashi 2nd Season"]},
    {"name":"Haikyu!! The Movie: Talent and Sense","rarity":80,"aliases":["Haikyuu!!: Sainou to Sense"]},
    {"name":"Salaryman's Club","rarity":80,"aliases":["Ryman's Club"]},
    {"name":"OVERTAKE!","rarity":80},
    {"name":"Yowamushi Pedal: Grande Road","rarity":80},
    {"name":"Beyblade","rarity":80,"aliases":["Bakuten Shoot Beyblade"]},
    {"name":"Ace of the Diamond act II","rarity":80,"aliases":["Diamond no Ace act II"]},
    {"name":"Kuroko's Basketball: Tip Off","rarity":80,"aliases":["Kuroko no Basket: Tip Off"]},
    {"name":"SK8 the Infinity EXTRA PART","rarity":80,"aliases":["SK∞ Extra Part"]},
    {"name":"Grappler Baki Maximum Tournament","rarity":80,"aliases":["Grappler Baki: Saidai Tournament-hen"]},
    {"name":"Teekyuu","rarity":80},
    {"name":"The Gymnastics Samurai","rarity":80,"aliases":["Taisou Zamurai"]},
    {"name":"Big Windup!","rarity":80,"aliases":["Ookiku Furikabutte"]},
    {"name":"number24","rarity":80},
    {"name":"Suzuka","rarity":80},
    {"name":"My Hero Academia Season 5 OVA","rarity":80,"aliases":["Boku no Hero Academia 5 (ONA)"]},
    {"name":"Girls und Panzer das Finale - Part 1","rarity":80,"aliases":["Girls und Panzer: Saishuushou 1"]},
    {"name":"Ro-Kyu-Bu ~ Fast Break!","rarity":80,"aliases":["Ro-Kyu-Bu!"]},
    {"name":"Medalist Season 2","rarity":80,"aliases":["Medalist 2nd Season"]},
    {"name":"Tsurune - The Linking Shot -","rarity":80,"aliases":["Tsurune: Tsunagari no Issha"]},
    {"name":"Beyblade: Metal Masters","rarity":80,"aliases":["Metal Fight Beyblade: Baku"]},
    {"name":"MF GHOST Season 2","rarity":80,"aliases":["MF Ghost 2nd Season"]},
    {"name":"Bamboo Blade","rarity":80},
    {"name":"Yowamushi Pedal New Generation","rarity":80},
    {"name":"Girls und Panzer: This is the Real Anzio Battle!","rarity":80,"aliases":["Girls und Panzer: Kore ga Hontou no Anzio-sen Desu!"]},
    {"name":"Initial D Extra Stage","rarity":80},
    {"name":"Narenare -Cheer for you!-","rarity":80,"aliases":["Na-Nare Hana-Nare"]},
    {"name":"Farewell, My Dear Cramer","rarity":80,"aliases":["Sayonara Watashi no Cramer"]},
    {"name":"Kandagawa Jet Girls","rarity":80},
    {"name":"Girls und Panzer das Finale - Part 2","rarity":80,"aliases":["Girls und Panzer: Saishuushou 2"]},
    {"name":"Inazuma Eleven Go: Galaxy","rarity":80},
    {"name":"Skate-Leading Stars","rarity":80},
    {"name":"WAVE!! Surfing Yappe!!","rarity":80},
    {"name":"BIRDIE WING -Golf Girls’ Story- Season 2","rarity":80},
    {"name":"Giant Killing","rarity":80},
    {"name":"Girls und Panzer OVA Series","rarity":80,"aliases":["Girls und Panzer Specials"]},
    {"name":"MF GHOST Season 3","rarity":80,"aliases":["MF Ghost 3rd Season"]},
    {"name":"Love All Play","rarity":80},
    {"name":"Chidori RSC","rarity":80,"aliases":["Rifle Is Beautiful"]},
    {"name":"Major S3","rarity":80},
    {"name":"Inazuma Eleven Ares","rarity":80,"aliases":["Inazuma Eleven: Ares no Tenbin"]},
    {"name":"TAMAYOMI: The Baseball Girls","rarity":80,"aliases":["Tamayomi"]},
    {"name":"Major S4","rarity":80},
    {"name":"Initial D Legend 1: Awakening","rarity":80,"aliases":["New Initial D Movie: Legend 1 - Kakusei"]},
    {"name":"Dive!!","rarity":80},
    {"name":"Major S6","rarity":80},
    {"name":"Touch","rarity":80},
    {"name":"Beyblade Burst","rarity":80},
    {"name":"The Prince of Tennis II","rarity":80,"aliases":["Shin Tennis no Ouji-sama"]},
    {"name":"KENGAN ASHURA Season 2 Part.2","rarity":80},
    {"name":"Beyblade G Revolution","rarity":80,"aliases":["Bakuten Shoot Beyblade G Revolution"]},
    {"name":"Tekken: Bloodline","rarity":80},
    {"name":"WAVE!! -Let's go surfing!!- (TV)","rarity":80,"aliases":["WAVE!! Surfing Yappe!! (TV)"]},
    {"name":"PuraOre! ~Pride of Orange~","rarity":80},
    {"name":"Turkey! Time to Strike","rarity":80,"aliases":["Turkey!"]},
    {"name":"Inazuma Eleven: The Seal of Orion","rarity":80,"aliases":["Inazuma Eleven: Orion no Kokuin"]},
    {"name":"Initial D Legend 2: Racer","rarity":80,"aliases":["New Initial D Movie: Legend 2 - Dokusou"]},
    {"name":"Rising Impact","rarity":80},
    {"name":"Inazuma Eleven: Saikyou Gundan Ogre Shuurai","rarity":80},
    {"name":"Girls und Panzer das Finale - Part 4","rarity":80,"aliases":["Girls und Panzer: Saishuushou 4"]},
    {"name":"Ippon! again","rarity":80,"aliases":["Mou Ippon!"]},
    {"name":"Cinderella Nine","rarity":80,"aliases":["Hachigatsu no Cinderella Nine"]},
    {"name":"Initial D Legend 3: Dream","rarity":80,"aliases":["New Initial D Movie: Legend 3 - Mugen"]},
    {"name":"Ro-Kyu-Bu! SS","rarity":80},
    {"name":"MAJOR 2nd","rarity":80},
    {"name":"BASQUASH!","rarity":80},
    {"name":"Yowamushi Pedal: The Movie","rarity":80,"aliases":["Yowamushi Pedal (Movie)"]},
    {"name":"Big Windup! 2","rarity":80,"aliases":["Ookiku Furikabutte: Natsu no Taikai-hen"]},
    {"name":"Long Riders!","rarity":80},
    {"name":"Umamusume: Pretty Derby - 1st Anniversary Special Animation","rarity":80},
    {"name":"MIX","rarity":80,"aliases":["MIX: MEISEI STORY"]},
    {"name":"Winter Cup Highlights Episode 1 – Winter Cup Highlights -Shadow and Light-","rarity":80,"aliases":["Kuroko no Basket: Winter Cup Soushuuhen - Kage to Hikari"]},
    {"name":"Backflip!! The Movie","rarity":80,"aliases":["Bakuten!! Movie"]},
    {"name":"Yowamushi Pedal Limit Break","rarity":80},
    {"name":"Skating Rink Kaleidoscope","rarity":80,"aliases":["Ginban Kaleidoscope"]},
    {"name":"TWOCAR","rarity":80},
    {"name":"Aoharu x Machinegun: This is a Battlefield for Beasts!","rarity":80,"aliases":["Aoharu × Kikanjuu: Kemono-tachi no Senjou da na!"]},
    {"name":"Winter Cup Highlights Episode 3 – Winter Cup Highlights -Crossing the Door-","rarity":80,"aliases":["Kuroko no Basket: Winter Cup Soushuuhen - Tobira no Mukou"]},
    {"name":"Beyblade Burst Evolution","rarity":80,"aliases":["Beyblade Burst God"]},
    {"name":"Tennis no Ouji-sama: Zenkoku Taikai-hen","rarity":80},
    {"name":"HIGHSPEED Étoile","rarity":80},
    {"name":"Over Drive","rarity":80},
    {"name":"Grappler Baki: The Ultimate Fighter","rarity":80,"aliases":["Grappler Baki"]},
    {"name":"capeta","rarity":80},
    {"name":"Tennis no Ouji-sama: Zenkoku Taikai-hen Semifinal","rarity":80},
    {"name":"Tennis no Ouji-sama: Zenkoku Taikai-hen Final","rarity":80},
    {"name":"Inazuma Eleven GO the Movie: The Ultimate Bonds Gryphon","rarity":80,"aliases":["Inazuma Eleven GO: Kyuukyoku no Kizuna Gryphon"]},
    {"name":"MAJOR SECOND Season 2","rarity":80,"aliases":["Major 2nd Season 2"]},
    {"name":"Idaten Jump","rarity":80},
    {"name":"Softenni","rarity":80},
    {"name":"Taisho Baseball Girls","rarity":80,"aliases":["Taishou Yakyuu Musume."]},
    {"name":"DAYS: Touin Gakuen-sen!","rarity":80},
    {"name":"Slam Dunk Movie 1","rarity":80,"aliases":["SLAM DUNK (Movie)"]},
    {"name":"Galaxy Kickoff!!","rarity":80,"aliases":["Ginga e Kickoff!!"]},
    {"name":"Captain Tsubasa J","rarity":80},
    {"name":"Try Knights","rarity":80},
    {"name":"Shoot! Goal to the Future","rarity":80},
    {"name":"Left-Hand Layup!","rarity":80,"aliases":["Zuoshou Shanglan"]},
    {"name":"Drucker in the Dugout","rarity":80,"aliases":["Moshidora"]},
    {"name":"Inazuma Eleven: Choujigen Dream Match","rarity":80},
    {"name":"Zoids New Century/Zero","rarity":80,"aliases":["Zoids Shin Seiki/Zero"]},
    {"name":"Beyblade: Shogun Steel","rarity":80,"aliases":["Metal Fight Beyblade ZERO G"]},
    {"name":"Captain Tsubasa: Junior Youth Arc","rarity":80,"aliases":["Captain Tsubasa: Season 2 - Junior Youth-hen"]},
    {"name":"The Prince of Tennis II U-17 World Cup","rarity":80,"aliases":["Shin Tennis no Ouji-sama: U-17 WORLD CUP"]},
    {"name":"IGPX","rarity":80,"aliases":["IGPX Immortal Grand Prix"]},
    {"name":"Haikyuu!! Ningyou Anime","rarity":80},
    {"name":"BEYBLADE X","rarity":80},
    {"name":"Hungry Heart: Wild Striker","rarity":80},
    {"name":"Speed Racer","rarity":80,"aliases":["Mach GoGoGo"]},
    {"name":"Slam Dunk: Shohoku Maximum Crisis! Burn Sakuragi Hanamichi","rarity":80,"aliases":["SLAM DUNK: Shouhoku Saidai no Kiki! Moero Sakuragi Hanamichi"]},
    {"name":"Hikaru no Go: Hokuto Hai e no Michi","rarity":80},
    {"name":"Inazuma Eleven GO vs Danball Senki W","rarity":80},
    {"name":"Rising Impact Season 2","rarity":80},
    {"name":"The Ping-Pong Club","rarity":80,"aliases":["Ike! Ina-chuu Takkyuubu"]},
    {"name":"Nasu: Summer in Andalusia","rarity":80,"aliases":["Nasu: Andalusia no Natsu"]},
    {"name":"Rinkai!","rarity":80},
    {"name":"Hoop Days","rarity":80,"aliases":["DEAR BOYS"]},
    {"name":"Future GPX Cyber Formula","rarity":80,"aliases":["Shin Seiki GPX Cyber Formula"]},
    {"name":"Princess Nine","rarity":80,"aliases":["Princess Nine: Kisaragi Joshikou Yakyuu-bu"]},
    {"name":"LOS ANGELES LAKERS x ONE PIECE","rarity":80},
    {"name":"Gurazeni: Money Pitch","rarity":80,"aliases":["Gurazeni"]},
    {"name":"Shin Captain Tsubasa","rarity":80},
    {"name":"Tekken: The Motion Picture","rarity":80,"aliases":["Tekken"]},
    {"name":"BUZZER BEATER","rarity":80},
    {"name":"Attack No.1","rarity":80},
    {"name":"Initial D BATTLE STAGE 3","rarity":80},
    {"name":"Yu-Gi-Oh!","rarity":0},
  ]},
  {"id":"timed-v4-descent-8-parent","anime":"mixed","category":"Any anime","text":"Name any anime character who is a parent.","note":"Documented character trait or relationship","since":"2026-11-27","descent":"char","conceptId":"nov27-parent","top":"Goku","answers":[
    {"name":"Grisha Yeager","rarity":25,"aliases":["Grisha Jaeger"]},
    {"name":"Petra no Chichi","rarity":25},
    {"name":"Tanjurou Kamado","rarity":25},
    {"name":"Nagi Yoshino","rarity":25},
    {"name":"Shuuichi Aizawa","rarity":25,"aliases":["Shuichi Aizawa"]},
    {"name":"Sachiko Yagami","rarity":25},
    {"name":"Eriko Aizawa","rarity":25},
    {"name":"Ging Freecss","rarity":25},
    {"name":"Light Nostrade","rarity":25},
    {"name":"Razor","rarity":25},
    {"name":"Dragon","rarity":25},
    {"name":"Garp","rarity":25,"aliases":["The Fist","Hero of the Marines"]},
    {"name":"Yasopp","rarity":25},
    {"name":"Spandine","rarity":25},
    {"name":"Roswald Sei","rarity":25,"aliases":["Saint Roswald"]},
    {"name":"Ririka","rarity":25},
    {"name":"Olvia Nico","rarity":25},
    {"name":"Stool","rarity":25},
    {"name":"Dadan Curly","rarity":25},
    {"name":"Mekao","rarity":25,"aliases":["Mechao"]},
    {"name":"Sabo no Chichi","rarity":25,"aliases":["Sabo's Father","Outlook III"]},
    {"name":"Sabo no Haha","rarity":25,"aliases":["Sabo's Mother"]},
    {"name":"Neptune","rarity":25,"aliases":["God of the Sea","Great Knight of the Sea"]},
    {"name":"Otohime","rarity":25,"aliases":["Queen","Incarnation of Love"]},
    {"name":"Kinemon","rarity":25,"aliases":["Foxfire"]},
    {"name":"Vergo","rarity":25,"aliases":["Demon Bamboo","Corazon"]},
    {"name":"Kyros","rarity":25,"aliases":["Thunder Soldier of Rage","The Angry Lightning Soldier"]},
    {"name":"Toki Kouzuki","rarity":25,"aliases":["Amatsuki Toki","Toki Kozuki"]},
    {"name":"Sukiyaki Kouzuki","rarity":25,"aliases":["Kozuki Sukiyaki"]},
    {"name":"Sora Vinsmoke","rarity":25},
    {"name":"Yasuie Shimotsuki","rarity":25,"aliases":["Hedgehog","Tonoyasu"]},
    {"name":"Señor Pink","rarity":25},
    {"name":"Oden Kouzuki","rarity":25,"aliases":["Idiot Lord","Kozuki Oden"]},
    {"name":"Scopper Gaban","rarity":25},
    {"name":"Pound","rarity":25},
    {"name":"Chiffon Charlotte","rarity":25},
    {"name":"Riku Doldo III","rarity":25,"aliases":["Ricky"]},
    {"name":"Bakkin","rarity":25,"aliases":["Miss Bakkin"]},
    {"name":"Ginny","rarity":25},
    {"name":"Figarland Garling Sei","rarity":25,"aliases":["Saint Figarland Garling"]},
    {"name":"Arata Kirishima","rarity":25,"aliases":["Corpse Collector"]},
    {"name":"Artur Blouse","rarity":25,"aliases":["Artur Braus"]},
    {"name":"Kaya no Haha","rarity":25,"aliases":["Kaya’s Mom"]},
    {"name":"Conny no Haha","rarity":25},
    {"name":"Izumi Curtis","rarity":25,"aliases":["Izumi Harnet","Auntie"]},
    {"name":"Greed","rarity":25,"aliases":["Ultimate Shield","Mightiest Shield"]},
    {"name":"Shou Tucker","rarity":25,"aliases":["Sewing-Life Alchemist"]},
    {"name":"King Bradley","rarity":25},
    {"name":"Rosé Tomas","rarity":25,"aliases":["Rose"]},
    {"name":"Van Hohenheim","rarity":25,"aliases":["Hohenheim of Light","The Light"]},
    {"name":"Trisha Elric","rarity":25},
    {"name":"Paninya","rarity":25},
    {"name":"Berthold Hawkeye","rarity":25},
    {"name":"Gamabunta","rarity":25},
    {"name":"Hiruzen Sarutobi","rarity":25,"aliases":["Third","Sandaime"]},
    {"name":"Menma","rarity":25},
    {"name":"Shibi Aburame","rarity":25},
    {"name":"Chouza Akimichi","rarity":25},
    {"name":"Inoichi Yamanaka","rarity":25},
    {"name":"Tsume Inuzuka","rarity":25},
    {"name":"Tsunami","rarity":25},
    {"name":"Fugaku Uchiha","rarity":25},
    {"name":"Teuchi","rarity":25},
    {"name":"Shikaku Nara","rarity":25},
    {"name":"Mikoto Uchiha","rarity":25},
    {"name":"Yoshino Nara","rarity":25},
    {"name":"Hizashi Hyuuga","rarity":25},
    {"name":"Rasa","rarity":25,"aliases":["Yondaime Kazekage (四代目風影)","Fourth Kazekage"]},
    {"name":"Mebuki Haruno","rarity":25},
    {"name":"Miyako Ishida","rarity":25},
    {"name":"Yaeko Nishimiya","rarity":25},
    {"name":"Yui","rarity":25},
    {"name":"Futaba Miyamizu","rarity":25},
    {"name":"Alma","rarity":25},
    {"name":"Enji Todoroki","rarity":25,"aliases":["Endeavor (エンデヴァー)"]},
    {"name":"Rei Todoroki","rarity":25},
    {"name":"Dina Fritz","rarity":25},
    {"name":"Lisa Blouse","rarity":25},
    {"name":"Grisha no Chichi Yeager","rarity":25,"aliases":["Grisha's Father Yeager","Mr. Yeager"]},
    {"name":"Grisha no Haha Yeager","rarity":25,"aliases":["Grisha's Mother Yeager"]},
    {"name":"Karina Braun","rarity":25},
    {"name":"Reiner Chichi","rarity":25,"aliases":["Reiner's Father"]},
    {"name":"Denji no Chichi","rarity":25,"aliases":["Denji's Father"]},
    {"name":"Gross","rarity":50},
    {"name":"Furido","rarity":50,"aliases":["Kazuma"]},
    {"name":"Sakumo Hatake","rarity":50,"aliases":["Konoha's White Fang"]},
    {"name":"Karura","rarity":50},
    {"name":"Torune Aburame","rarity":50},
    {"name":"Katazu","rarity":50},
    {"name":"Sukune","rarity":50},
    {"name":"Yone","rarity":50},
    {"name":"Kizashi Haruno","rarity":50},
    {"name":"Chouji no Haha","rarity":50,"aliases":["Chouji's Mother"]},
    {"name":"Ino no Haha","rarity":50,"aliases":["Ino's Mother"]},
    {"name":"Kaguya Ootsutsuki","rarity":50},
    {"name":"Sachiko Fujinuma","rarity":50},
    {"name":"Gaku Yashiro","rarity":50},
    {"name":"Akemi Hinazuki","rarity":50},
    {"name":"Inasa Yoarashi","rarity":50,"aliases":["Gale Force","Baldy"]},
    {"name":"Mika Jirou","rarity":50},
    {"name":"Yuugo Tennouji","rarity":50,"aliases":["Tennoji","Mr. Braun"]},
    {"name":"Dr. Nakabachi","rarity":50,"aliases":["Hakase","Professor"]},
    {"name":"Zara Ideale","rarity":50},
    {"name":"Orsi Ofai","rarity":50,"aliases":["Shinpu (神父)","Father"]},
    {"name":"Acier Silva","rarity":50,"aliases":["Ashie Shiruva"]},
    {"name":"Majo Ou","rarity":50,"aliases":["Queen of Witches"]},
    {"name":"Liliane Vaude","rarity":50},
    {"name":"Ledior Vaude","rarity":50},
    {"name":"Licita","rarity":50,"aliases":["Richita"]},
    {"name":"Loyce Grinberryall","rarity":50},
    {"name":"Jonna Agrippa","rarity":50},
    {"name":"Mai no Haha","rarity":50,"aliases":["Mai's Mother"]},
    {"name":"Nodoka no Haha","rarity":50,"aliases":["Nodoka's Mother"]},
    {"name":"Edgar","rarity":50},
    {"name":"Shirogane no Chichi","rarity":50,"aliases":["Papa Shirogane","Father Shirogane"]},
    {"name":"Ryokan Kurita","rarity":50,"aliases":["Damn Fatass"]},
    {"name":"Kokuyo","rarity":50},
    {"name":"Sagan","rarity":50},
    {"name":"Natri","rarity":50},
    {"name":"Alumi","rarity":50},
    {"name":"Alabaster","rarity":50},
    {"name":"Askeladd","rarity":25},
    {"name":"Thors Snorresson","rarity":50,"aliases":["The Troll of Jom","Jomstrollet"]},
    {"name":"Thorkell","rarity":50,"aliases":["Thorkell the Tall","Thorkell the Invincible"]},
    {"name":"Sweyn","rarity":50,"aliases":["Sweyn Forkbeard","King Sweyn"]},
    {"name":"Ari","rarity":50,"aliases":["Little Rat"]},
    {"name":"Helga","rarity":50},
    {"name":"Olaf","rarity":50},
    {"name":"Tiffany Evergarden","rarity":50},
    {"name":"Oscar Webster","rarity":50},
    {"name":"Clara Magnolia","rarity":50},
    {"name":"Yuriko Hori","rarity":50,"aliases":["Yuriko Koyanagi (小柳百合子)"]},
    {"name":"Iori Miyamura","rarity":50},
    {"name":"Yasuko Takasu","rarity":50,"aliases":["Mirano","Ya-chan"]},
    {"name":"Bors","rarity":50,"aliases":["Bols"]},
    {"name":"Chouri","rarity":50},
    {"name":"Zaratras","rarity":50,"aliases":["Silver"]},
    {"name":"Bartra Liones","rarity":50},
    {"name":"Golgius","rarity":50},
    {"name":"Dale","rarity":50},
    {"name":"Dana","rarity":50},
    {"name":"Orihime Inoue","rarity":25,"aliases":["Hime"]},
    {"name":"Isshin Kurosaki","rarity":50},
    {"name":"Nelliel Tu Oderschvank","rarity":50,"aliases":["Nel Tu"]},
    {"name":"Masaki Kurosaki","rarity":50},
    {"name":"Shrieker","rarity":50},
    {"name":"Sougyo no Kotowari","rarity":50},
    {"name":"Shin'etsu Kisaragi","rarity":50},
    {"name":"Shinjurou Rengoku","rarity":50},
    {"name":"Amane Ubuyashiki","rarity":50,"aliases":["Amane Himorogi"]},
    {"name":"Marianne vi Britannia","rarity":50,"aliases":["The Flash","The Soul"]},
    {"name":"Charles zi Britannia","rarity":50,"aliases":["Absolute Emperor"]},
    {"name":"Kallen no Haha","rarity":50,"aliases":["Kallen's Mother"]},
    {"name":"Mitsuru","rarity":25,"aliases":["Code:326"]},
    {"name":"Touji Fushiguro","rarity":50,"aliases":["Sorcerer Killer","Toji Fushiguro"]},
    {"name":"Asuka Langley Souryuu","rarity":25,"aliases":["Second Child","Asuka Langley Shikinami"]},
    {"name":"Gendou Ikari","rarity":50,"aliases":["Gendoh Ikari"]},
    {"name":"Kyouko Zeppelin Souryuu","rarity":50},
    {"name":"Joutarou Kuujou","rarity":50,"aliases":["JoJo","Qtaro"]},
    {"name":"Jonathan Joestar","rarity":25},
    {"name":"Will A. Zeppeli","rarity":50,"aliases":["Baron Zeppeli"]},
    {"name":"Suzie Q","rarity":50,"aliases":["Suzie Quatro"]},
    {"name":"Dario Brando","rarity":50},
    {"name":"Holly Kuujou","rarity":50,"aliases":["Holly Joestar","Seiko"]},
    {"name":"Mary Joestar","rarity":50},
    {"name":"George II Joestar","rarity":50,"aliases":["Jorge Joestar"]},
    {"name":"Bull","rarity":50,"aliases":["Laughing Bull"]},
    {"name":"Amahare","rarity":50},
    {"name":"Zanbai","rarity":50},
    {"name":"Mukade Kouhai","rarity":50,"aliases":["Junior Centipede"]},
    {"name":"Sylphiette","rarity":25,"aliases":["Sylphy"]},
    {"name":"Paul Greyrat","rarity":50},
    {"name":"Eris Boreas Greyrat","rarity":25,"aliases":["Mad Dog"]},
    {"name":"Roxy Migurdia","rarity":25},
    {"name":"Ruijerd Superdia","rarity":25,"aliases":["Watch Dog","Dead End"]},
    {"name":"Lilia","rarity":50},
    {"name":"Zenith Greyrat","rarity":50},
    {"name":"Philip Boreas Greyrat","rarity":50},
    {"name":"Hilda Boreas Greyrat","rarity":50},
    {"name":"Aultcray Melromarc XXXII","rarity":50,"aliases":["Trash","Luge Lancarose"]},
    {"name":"Kyung-Hye Park","rarity":50,"aliases":["Gyeong-Hye Park"]},
    {"name":"Kyouko Yuuki","rarity":50},
    {"name":"Masashi Asagiri","rarity":50},
    {"name":"Ryouko Tachibana","rarity":50},
    {"name":"Ymir Fritz","rarity":50},
    {"name":"Daichi Fujiwara","rarity":50},
    {"name":"Rea Amano","rarity":50},
    {"name":"Kurou Amano","rarity":50},
    {"name":"Karyuudo Tsukishima","rarity":50,"aliases":["Tenth"]},
    {"name":"Saika Gasai","rarity":50},
    {"name":"Ushio Gasai","rarity":50},
    {"name":"Kotarou Shimura","rarity":50},
    {"name":"Nao Shimura","rarity":50},
    {"name":"Gloria Martinez","rarity":50},
    {"name":"Senzaemon Nakiri","rarity":50},
    {"name":"Jouichirou Yukihira","rarity":50,"aliases":["Jouichirou Saiba","Asura"]},
    {"name":"Tadokoro no Haha","rarity":50,"aliases":["Tadokoro's Mother"]},
    {"name":"Madoka Yachi","rarity":50},
    {"name":"Tsukishima no haha","rarity":50,"aliases":["Tsukishima's Mother"]},
    {"name":"Hephaestus","rarity":50,"aliases":["Hephaistos","Divine Smith"]},
    {"name":"Demeter","rarity":50},
    {"name":"Tsubaki Nakatsukasa","rarity":25},
    {"name":"Shinigami","rarity":50,"aliases":["Lord Death"]},
    {"name":"Spirit Albarn","rarity":50,"aliases":["Death Scythe","Papa"]},
    {"name":"Medusa Gorgon","rarity":50},
    {"name":"Marie Mjolnir","rarity":50,"aliases":["Crushing Weapon Marie"]},
    {"name":"White☆Star","rarity":50},
    {"name":"Penny Chinkosu","rarity":50,"aliases":["Dover Demon (ドーバーデーモン)","Gig Worker (ギグワーカー)"]},
    {"name":"Kenichi Natsuki","rarity":50},
    {"name":"Zekua Melon","rarity":50,"aliases":["Kemu Zaleon"]},
    {"name":"Ivan Dreyar","rarity":50},
    {"name":"Jude Heartfilia","rarity":50},
    {"name":"Layla Heartfilia","rarity":50},
    {"name":"Grandine","rarity":50},
    {"name":"Igneel","rarity":50,"aliases":["Salamander"]},
    {"name":"Balsamico Hakushaku","rarity":50},
    {"name":"Sakura no Haha","rarity":50,"aliases":["Sakura's Mother"]},
    {"name":"Kyougo Shinazugawa","rarity":50},
    {"name":"Ignis Dustiness Ford","rarity":50},
    {"name":"Kagemitsu Daigo","rarity":50},
    {"name":"Nuinokata","rarity":50},
    {"name":"Ojiya","rarity":50},
    {"name":"Hibukuro","rarity":50},
    {"name":"Munetsuna","rarity":50},
    {"name":"Osa","rarity":75,"aliases":["Sato no Naga (里の長)","Village Chief"]},
    {"name":"Kichiji","rarity":75,"aliases":["Yamada Asaemon Kichiji (山田浅工門吉次)","Sagiri no Chichi (佐切の父)"]},
    {"name":"Tomi","rarity":75},
    {"name":"Kuniharu Saiki","rarity":75},
    {"name":"Kumagoro Saiki","rarity":75},
    {"name":"Tomomi Masaoka","rarity":75},
    {"name":"Noel Makimura","rarity":75,"aliases":["Kousaku Makimura (牧村耕作)"]},
    {"name":"Irisviel von Einzbern","rarity":50,"aliases":["Iri"]},
    {"name":"Tokiomi Toosaka","rarity":50,"aliases":["Tokiomi Tohsaka"]},
    {"name":"Aoi Tohsaka","rarity":75},
    {"name":"Maiya Hisau","rarity":75},
    {"name":"Risei Kotomine","rarity":75},
    {"name":"Enya Geil","rarity":75,"aliases":["N-Yah Gail","Enyaba"]},
    {"name":"Karl Neumann","rarity":75,"aliases":["Neuman","Karl Shubert (カール・シューバルト)"]},
    {"name":"Herbert Knaup","rarity":75},
    {"name":"Viera Černá","rarity":75,"aliases":["Anna"]},
    {"name":"Senjougahara no Chichi","rarity":75,"aliases":["Senjougahara's Father"]},
    {"name":"Aaduo","rarity":75,"aliases":["Pure Consort","Ah Duo"]},
    {"name":"Lakan","rarity":75,"aliases":["Luohan","Rakan"]},
    {"name":"Anaak-ui Eomma","rarity":75,"aliases":["Anaak's mother アナクの母親"]},
    {"name":"Taishi no Haha","rarity":75,"aliases":["Taishi's Mother","Gotanda's Mother"]},
    {"name":"Akane no Haha","rarity":75,"aliases":["Akane's Mother"]},
    {"name":"Kana no Haha","rarity":75},
    {"name":"Airi Himekawa","rarity":75},
    {"name":"George no chichi","rarity":75,"aliases":["Jack Glooman"]},
    {"name":"Issei Isagi","rarity":75,"aliases":["Isagi's Father"]},
    {"name":"Iyo Isagi","rarity":75,"aliases":["Isagi's Mother"]},
    {"name":"Yuu Bachira","rarity":75,"aliases":["Bachira's Mom"]},
    {"name":"Damocles","rarity":75,"aliases":["Shuuen-tei (終焉帝)","Emperor of Demise"]},
    {"name":"Junko Kaname","rarity":75},
    {"name":"Nino Nakano","rarity":50},
    {"name":"Isanari Uesugi","rarity":75},
    {"name":"Oda","rarity":75,"aliases":["Hige no Ojisan (ヒゲのおじさん)"]},
    {"name":"Masayoshi Komi","rarity":75},
    {"name":"Shuuko Komi","rarity":75,"aliases":["Shuuko Niimi"]},
    {"name":"Cid no Haha","rarity":75,"aliases":["Cid's Mother"]},
    {"name":"Midgar Kokuou","rarity":75,"aliases":["King of Midgar"]},
    {"name":"Igoss Cropp","rarity":75},
    {"name":"Tomoko Higashikata","rarity":75},
    {"name":"Ryouhei Higashikata","rarity":75},
    {"name":"Kouichi Haha","rarity":75,"aliases":["Kouichi's Mother"]},
    {"name":"Sirzechs Lucifer","rarity":75,"aliases":["Crimson Satan"]},
    {"name":"Reshia Tinzel","rarity":75,"aliases":["Reala Thompson (リアラ・トンプソン)"]},
    {"name":"Framir Suewen","rarity":75},
    {"name":"Mazeran Suewen","rarity":75},
    {"name":"Max Lobo","rarity":75,"aliases":["Max Glenreed"]},
    {"name":"Jessica Randy","rarity":75},
    {"name":"Mirumo Tsukiyama","rarity":75,"aliases":["Croque Monsieur"]},
    {"name":"Paolo Bucciarati","rarity":75},
    {"name":"Donatella Una","rarity":75,"aliases":["Donatella Versace"]},
    {"name":"Madoka Oze","rarity":75},
    {"name":"Garakuta no Ningyou","rarity":75,"aliases":["Garbage Doll"]},
    {"name":"Naoyuki Okazaki","rarity":75},
    {"name":"Katakuriko Matsudaira","rarity":75,"aliases":["God of Destruction"]},
    {"name":"Tama","rarity":75,"aliases":["Fuyou No. 0","Hayashi Fuyou"]},
    {"name":"Ken Katou","rarity":75},
    {"name":"Hinowa","rarity":75,"aliases":["The Sun of Yoshiwara","Yoshiwara no Taiyou (吉原の太陽)"]},
    {"name":"Tokumori Saigou","rarity":75,"aliases":["Mademoiselle Saigou"]},
    {"name":"Kaguzou Mashiroi","rarity":75},
    {"name":"Tsuu no Chichioya","rarity":75,"aliases":["Tsuu's Father","Jimon (寺門)"]},
    {"name":"Fusa","rarity":75,"aliases":["Ofusa"]},
    {"name":"Hana","rarity":75},
    {"name":"Shuji Niekawa","rarity":75},
    {"name":"Gasupht Zuberg","rarity":75},
    {"name":"Isao Shinomiya","rarity":75,"aliases":["Director General Shinomiya"]},
    {"name":"Kagetora Aida","rarity":75},
    {"name":"Rei Miyamoto","rarity":50},
    {"name":"Yuriko Takagi","rarity":75},
    {"name":"Souichirou Takagi","rarity":75},
    {"name":"Majin Ou","rarity":75,"aliases":["Demon King"]},
    {"name":"Tae Ooto","rarity":75,"aliases":["Tae Ohto"]},
    {"name":"Daigorou","rarity":75},
    {"name":"Sousuke Kawara","rarity":75},
    {"name":"Nagamitsu Sakonshougen","rarity":75},
    {"name":"Sara","rarity":75},
    {"name":"Ketil","rarity":75},
    {"name":"Sverkell","rarity":75},
    {"name":"Nana","rarity":50,"aliases":["Number 7"]},
    {"name":"Mariko Kurama","rarity":75,"aliases":["35番 (Number 35)"]},
    {"name":"Kurama","rarity":75},
    {"name":"Arakawa","rarity":75},
    {"name":"Kakuzawa Choukan","rarity":75,"aliases":["Chief Kakuzawa"]},
    {"name":"Hiromi Kurama","rarity":75},
    {"name":"Tomie Takami","rarity":75,"aliases":["Hawks no Haha (ホークスの母)","Hawk's Mother"]},
    {"name":"Rei no Chichi","rarity":75,"aliases":["Himura (氷叢)"]},
    {"name":"Ogi Zenin","rarity":75},
    {"name":"Jin Itadori","rarity":75},
    {"name":"Kaori Itadori","rarity":75},
    {"name":"Juliette","rarity":75,"aliases":["Julie"]},
    {"name":"Pilemon Notos Greyrat","rarity":75},
    {"name":"Izabella","rarity":75},
    {"name":"Gusta Raizeo","rarity":75},
    {"name":"Elio Ludowell","rarity":75},
    {"name":"Adelt Wogner Kirisaki","rarity":75,"aliases":["Adel"]},
    {"name":"Gen Tachibana","rarity":75},
    {"name":"Nanako Onodera","rarity":75},
    {"name":"Issei Ichijou","rarity":75},
    {"name":"Zaryusu Shasha","rarity":75},
    {"name":"Crusch Lulu","rarity":75},
    {"name":"Elias Brandt Dale Raeven","rarity":75},
    {"name":"Ramposa III","rarity":75},
    {"name":"Amo no Haha","rarity":75,"aliases":["Amo's Mother"]},
    {"name":"Narumori Sakayanagi","rarity":75,"aliases":["Chairman"]},
    {"name":"Vincent Phantomhive","rarity":75,"aliases":["Queen's Watchdog"]},
    {"name":"Bora","rarity":75},
    {"name":"Chi-Chi","rarity":75},
    {"name":"Briefs Hakase","rarity":75,"aliases":["Dr. Brief","Dr. Briefs"]},
    {"name":"Bulma no Mama","rarity":75,"aliases":["Mam","Mom"]},
    {"name":"Bra","rarity":75,"aliases":["Bulla","Bura"]},
    {"name":"Freeza","rarity":75,"aliases":["Frieza","Freezer"]},
    {"name":"Zarbon","rarity":75},
    {"name":"Bardock","rarity":75,"aliases":["Burdock"]},
    {"name":"Dodoria","rarity":75},
    {"name":"Bibidi","rarity":75},
    {"name":"Mister Satan","rarity":75,"aliases":["Hercule"]},
    {"name":"Cold Daiou","rarity":75,"aliases":["King Cold"]},
    {"name":"Tatsurou Shiba","rarity":75,"aliases":["Shiibara Tatsurou"]},
    {"name":"Leonora Nakiri","rarity":75},
    {"name":"Yoshio Ootori","rarity":75},
    {"name":"Yuzuru Suoh","rarity":75,"aliases":["Director"]},
    {"name":"Yabu","rarity":75},
    {"name":"Yasuo Iwakura","rarity":75},
    {"name":"Pieck Chichi","rarity":75,"aliases":["Finger (フィンガー)"]},
    {"name":"Roberta Cisneros","rarity":75},
    {"name":"Kageyama","rarity":75},
    {"name":"Nagi Kengamine","rarity":75,"aliases":["Owl"]},
    {"name":"Kurihara","rarity":75},
    {"name":"Arisugawa","rarity":75,"aliases":["Arisugawa haha (有栖川母)"]},
    {"name":"Chika Hatori","rarity":75},
    {"name":"Yuuki Hatori","rarity":75},
    {"name":"Fuyu no Megami","rarity":75,"aliases":["Winter Goddess","Dark Lady (ダークレディ)"]},
    {"name":"David Barley","rarity":75},
    {"name":"Kinue Hayase","rarity":75},
    {"name":"Teruo Tendou","rarity":75},
    {"name":"Akiko Tendou","rarity":75},
    {"name":"Yuiyui","rarity":75},
    {"name":"Byakuya Matou","rarity":75},
    {"name":"Noritaka Emiya","rarity":75},
    {"name":"Kikimimi-kun","rarity":75,"aliases":["Snoops","Jouhouya (情報屋)"]},
    {"name":"Gram Gretcher Sr.","rarity":75,"aliases":["Olka Gretcher no Chichi (オルカ・グレッチャーの父)"]},
    {"name":"Haruka Ouma","rarity":75},
    {"name":"Major General Yan","rarity":75},
    {"name":"Kurosu Ouma","rarity":75},
    {"name":"Hikari Kirishima","rarity":75},
    {"name":"Sherman Priest","rarity":75,"aliases":["Axe-Wielding Old Man"]},
    {"name":"Itsutsuko no Sofu","rarity":75,"aliases":["Quintuplets' Grandfather"]},
    {"name":"Nanako Hasegawa","rarity":75},
    {"name":"Masae Kyan","rarity":75},
    {"name":"Rashid Saluja","rarity":75},
    {"name":"Christina","rarity":75,"aliases":["Chris"]},
    {"name":"Miki Edamura","rarity":75},
    {"name":"Hiroko Katsuki","rarity":75},
    {"name":"Toshiya Katsuki","rarity":75},
    {"name":"Benjamin Macbeth","rarity":75},
    {"name":"Emma Macbeth","rarity":75},
    {"name":"Freinag","rarity":75},
    {"name":"Haine","rarity":75},
    {"name":"Seidou Hishigata","rarity":75},
    {"name":"Ryuunosuke Nagumo","rarity":75},
    {"name":"Alain Kofune","rarity":75},
    {"name":"Chitose Hishigata","rarity":75},
    {"name":"Asako Kobayakawa","rarity":75},
    {"name":"Tatsuo Kobayakawa","rarity":75},
    {"name":"Azami Nakiri","rarity":75,"aliases":["Azami Nakamura"]},
    {"name":"Aoi Sakamoto","rarity":75},
    {"name":"Yukino no Haha","rarity":75,"aliases":["Mother Yukinoshita"]},
    {"name":"Sheena","rarity":75},
    {"name":"Kinshiki Ootsutsuki","rarity":75},
    {"name":"Gojou","rarity":75},
    {"name":"Ushio Okazaki","rarity":50,"aliases":["Shio"]},
    {"name":"Tsukiko Tachibana","rarity":75},
    {"name":"Akihito Fujii","rarity":75},
    {"name":"David Shield","rarity":50,"aliases":["Dave"]},
    {"name":"Daishinkan","rarity":75,"aliases":["Grand Priest","Grand Minister"]},
    {"name":"Akisada Izumi","rarity":75},
    {"name":"Motoko Izumi","rarity":75},
    {"name":"Miyabi Shikimori","rarity":75,"aliases":["Shikimori no Haha (式守の母)","Shikimori's Mother"]},
    {"name":"Jun-gi An","rarity":75},
    {"name":"Soo-jin Kan","rarity":75},
    {"name":"Masachika Kouda","rarity":75},
    {"name":"Izumi Ishida","rarity":75},
    {"name":"Keisuke Onigashira","rarity":75},
    {"name":"Shizue Satou","rarity":75},
    {"name":"Heinkel Astrea","rarity":75},
    {"name":"Daisy Haha","rarity":75,"aliases":["Daisy's Mother"]},
    {"name":"Casel El Tiberius","rarity":75,"aliases":["Kazeru Koushaku","Marquis Casel"]},
    {"name":"Kenshou Yomogawa","rarity":75},
    {"name":"Tetsuhiro Shigemura","rarity":75},
    {"name":"Kisuke","rarity":75},
    {"name":"Isana","rarity":75},
    {"name":"Natalie Beriam","rarity":75},
    {"name":"Arthur Hellsing","rarity":75},
    {"name":"Ayame soshite Yuki no Haha","rarity":75,"aliases":["Yuki and Ayame's mother"]},
    {"name":"Satsuki Souma","rarity":75},
    {"name":"Metalicana","rarity":75,"aliases":["The Iron Dragon"]},
    {"name":"Weisslogia","rarity":75},
    {"name":"Skiadrum","rarity":75},
    {"name":"Yuri Dreyar","rarity":75},
    {"name":"Deishuu Kaiki","rarity":75,"aliases":["Suzuki"]},
    {"name":"Hikaru Kamiki","rarity":75},
    {"name":"Akane no Chichi","rarity":75,"aliases":["Akane's Father"]},
    {"name":"Seijuurou Uehara","rarity":75},
    {"name":"Ferris Olston","rarity":75},
    {"name":"Shuuto Fujimiya","rarity":75},
    {"name":"Sayo Shiina","rarity":75},
    {"name":"Mamoru Itou","rarity":50},
    {"name":"Yaozou Shima","rarity":75},
    {"name":"Venelana Gremory","rarity":75,"aliases":["Venelana Bael"]},
    {"name":"Akira Souma","rarity":75,"aliases":["Akira Soma"]},
    {"name":"Kunio Murai","rarity":50},
    {"name":"Anko Uehara","rarity":75,"aliases":["An-chan"]},
    {"name":"Mizuki Nanako no Chichi","rarity":75,"aliases":["Mizuki Nanako's Father"]},
    {"name":"Mizuki Nanako no Haha","rarity":75,"aliases":["Mizuki Nanako's Mother"]},
    {"name":"Nomura Tomoko no Chichi","rarity":75,"aliases":["Nomura Tomoko's Father"]},
    {"name":"Chizuru Oota","rarity":75},
    {"name":"Kizaki","rarity":75,"aliases":["Hitomi's father"]},
    {"name":"Kotaro Aizawa","rarity":75},
    {"name":"Masayo Aizawa","rarity":75},
    {"name":"Yuuko Shishigami","rarity":75},
    {"name":"Ichirou Hiiragi","rarity":75,"aliases":["The Florist"]},
    {"name":"Miroku","rarity":50,"aliases":["Houshi","Monk"]},
    {"name":"Sara Asano","rarity":75,"aliases":["Princess"]},
    {"name":"Izayoi","rarity":75,"aliases":["Inuyasha's mother"]},
    {"name":"Koharu","rarity":75},
    {"name":"Mama","rarity":75},
    {"name":"Nagasaki Hitomi","rarity":75},
    {"name":"Soue Nakiri","rarity":75,"aliases":["Sōe Nakiri"]},
    {"name":"Araragi no Haha","rarity":75,"aliases":["Araragi Matriarch","Mother Araragi"]},
    {"name":"Tsunade","rarity":75,"aliases":["Mayoi no Haha"]},
    {"name":"Mayoi no Chichi","rarity":75},
    {"name":"Nadeko no Chichi","rarity":75,"aliases":["Nadeko's Father"]},
    {"name":"Nadeko no Haha","rarity":75},
    {"name":"Mother Valac","rarity":75,"aliases":["Mommy"]},
    {"name":"Amuryllis Asmodeus","rarity":75,"aliases":["Head of Lust"]},
    {"name":"Wataru Sawaragi","rarity":75},
    {"name":"Yutaka Mikasa","rarity":75},
    {"name":"Mira Dianus Artemina","rarity":75},
    {"name":"Tamiko Shiraishi","rarity":75},
    {"name":"Takako Kobuchizawa","rarity":75},
    {"name":"Daryl Cavendish","rarity":75},
    {"name":"Pegasus Kashiwazaki","rarity":75,"aliases":["Tenma"]},
    {"name":"Shizuka Kagamihara","rarity":75},
    {"name":"Shuuichirou Kagamihara","rarity":75},
    {"name":"Hana Kirisaki","rarity":75,"aliases":["Madam Flower"]},
    {"name":"Macaron","rarity":75},
    {"name":"Sanae Yamada","rarity":75,"aliases":["Yamada's Mother","Yamada Haha (山田母)"]},
    {"name":"Ichikawa Haha","rarity":75,"aliases":["Ichikawa's Mother"]},
    {"name":"Yoshihisa Kira","rarity":75},
    {"name":"Touko Yotsuya","rarity":75,"aliases":["Miko no Haha (みこの母)","Miko's Mother"]},
    {"name":"Mamoru Yotsuya","rarity":75,"aliases":["Miko's Father (みこの父)"]},
    {"name":"Jin Toujou","rarity":75,"aliases":["War God"]},
    {"name":"Atsuko Urameshi","rarity":75},
    {"name":"Shiori Minamino","rarity":75},
    {"name":"Enma Daiou","rarity":75},
    {"name":"Hina","rarity":75},
    {"name":"Woman","rarity":75,"aliases":["Kudakusushi"]},
    {"name":"Hikari Shinomiya","rarity":75,"aliases":["Captain Shinomiya"]},
    {"name":"Quinn","rarity":75},
    {"name":"Leon Blitz","rarity":75},
    {"name":"Alm-Onji","rarity":75},
    {"name":"Yuriko Gouda","rarity":75},
    {"name":"Ernesta Kuhne","rarity":75},
    {"name":"Yukiko Inomata","rarity":75,"aliases":["Taiki no Haha (大喜の母)"]},
    {"name":"Seras Keren","rarity":75},
    {"name":"Mei no Chichi","rarity":75,"aliases":["Mei's Father"]},
    {"name":"Kurosawa no Haha","rarity":75,"aliases":["Kurosawa's Mother"]},
    {"name":"Tomoko no Chichi","rarity":75,"aliases":["Chichioya"]},
    {"name":"Tomoko no Haha","rarity":75,"aliases":["Tomoko's Mom","Hahaoya"]},
    {"name":"Reiko Amabuki","rarity":75,"aliases":["Dorami Shodai Souchou (怒羅美初代総長)","Dorami‘s First Boss"]},
    {"name":"Emi Handa","rarity":75},
    {"name":"Seimei Handa","rarity":75},
    {"name":"Akiko Oumae","rarity":75},
    {"name":"Tsuki Uzaki","rarity":75},
    {"name":"Sakaki","rarity":75,"aliases":["Giovanni"]},
    {"name":"Kyou","rarity":75,"aliases":["Koga"]},
    {"name":"Ruriko","rarity":75,"aliases":["Luana"]},
    {"name":"Anoki","rarity":75,"aliases":["Anthony"]},
    {"name":"Hanako","rarity":75,"aliases":["Delia Ketchum"]},
    {"name":"Nanako no Chichi","rarity":75,"aliases":["Nanako's Father"]},
    {"name":"Dan Ascart","rarity":75},
    {"name":"Gaia","rarity":75},
    {"name":"Eiji Date","rarity":75},
    {"name":"Mikami","rarity":75},
    {"name":"Mother Kimura","rarity":75},
    {"name":"Tatsuya Chichi","rarity":75,"aliases":["Tatsuya's Father","Kimura Chichi (木村父)"]},
    {"name":"Ako no Haha","rarity":75,"aliases":["Ako's Mother"]},
    {"name":"Yoshino Kousaka","rarity":75},
    {"name":"Daisuke Kousaka","rarity":75},
    {"name":"Neneko Chigiri","rarity":75},
    {"name":"Soujirou Izumi","rarity":75},
    {"name":"Yukari Takara","rarity":75},
    {"name":"Miki Hiiragi","rarity":75},
    {"name":"Tadao Hiiragi","rarity":75},
    {"name":"Mine","rarity":75},
    {"name":"Gonzo Kagemori","rarity":75},
    {"name":"Roei Tadera","rarity":75},
    {"name":"Ume Aihara","rarity":75},
    {"name":"Tsukina Farrow","rarity":75},
    {"name":"Yuba","rarity":75},
    {"name":"Gustave Huguenot","rarity":75},
    {"name":"Toushu","rarity":75,"aliases":["Head of the Petrification Kingdom"]},
    {"name":"Kazuya Souma","rarity":50},
    {"name":"Glaive Magna","rarity":75},
    {"name":"Gid Lucion Deviluke","rarity":75},
    {"name":"Irene Belserion","rarity":75,"aliases":["Scarlet Despair","Queen of Dragons"]},
    {"name":"Grammi","rarity":75},
    {"name":"Natsu no Chichi Dragneel","rarity":75},
    {"name":"Natsu no Haha Dragneel","rarity":75,"aliases":["Natsu's Mother"]},
    {"name":"Rita Dreyar","rarity":75},
    {"name":"Rung","rarity":75},
    {"name":"Yuujirou Hanma","rarity":75,"aliases":["The King","The Ogre"]},
    {"name":"Doppo Orochi","rarity":75,"aliases":["God of War"]},
    {"name":"Mohammad Alai","rarity":75},
    {"name":"Heads Hydra","rarity":75},
    {"name":"Nousgalia","rarity":75},
    {"name":"Luna","rarity":80},
    {"name":"Nayu Hasegawa","rarity":80},
    {"name":"Kaori Minato","rarity":80},
    {"name":"Ginga Hasegawa","rarity":80},
    {"name":"Shinobu Minato","rarity":80},
    {"name":"Fuuga Misawa","rarity":80},
    {"name":"Sauros Boreas Greyrat","rarity":80},
    {"name":"Jūbei","rarity":80},
    {"name":"Rowin Migurdia","rarity":80},
    {"name":"Rokari Migurdia","rarity":80},
    {"name":"Erald Grimwald","rarity":80},
    {"name":"Gyes Dedoldia","rarity":80},
    {"name":"Gustav Dedoldia","rarity":80},
    {"name":"Sato Akebi","rarity":80},
    {"name":"Hyoizaburoo","rarity":80},
    {"name":"Yuni Irido","rarity":80},
    {"name":"Mineaki Irido","rarity":80},
    {"name":"Deling Rembran","rarity":80},
    {"name":"Persephone I","rarity":80},
    {"name":"Fujio Uzaki","rarity":80},
    {"name":"Amaryllis Asmodeus","rarity":80},
    {"name":"Henri Azazel","rarity":80},
    {"name":"Michiyo Gotō","rarity":80},
    {"name":"Naoki Gotō","rarity":80},
    {"name":"Hiropon","rarity":80},
    {"name":"Chloe Halford","rarity":80},
    {"name":"Theodore McFarlane","rarity":80},
    {"name":"Gal Farion","rarity":80},
    {"name":"Siegfried Salutania","rarity":80},
    {"name":"Dominic Goltz","rarity":80},
    {"name":"Raphael Oriana","rarity":80},
    {"name":"L'Ausseil Bauer","rarity":80},
    {"name":"Tōe Gaen","rarity":80},
    {"name":"Diana","rarity":80},
    {"name":"Lucca","rarity":80},
    {"name":"Alex","rarity":80},
    {"name":"Kaede","rarity":80},
    {"name":"Cervantis","rarity":80},
    {"name":"Shenmei","rarity":80},
    {"name":"Aleister Crowley","rarity":80},
    {"name":"Toya Kamijo","rarity":80},
    {"name":"Elizard","rarity":80},
    {"name":"Monaka Oyafune","rarity":80},
    {"name":"Oliver Baker","rarity":80},
    {"name":"Munuinia Ilyslym","rarity":80},
    {"name":"Kilistran Denshusha","rarity":80},
    {"name":"Kyōko Tsumugi","rarity":80},
    {"name":"Keiichirō Tsumugi","rarity":80},
    {"name":"Takuseki Ichidou","rarity":80},
    {"name":"Naori Ichidou","rarity":80},
    {"name":"Itazou Kawa","rarity":80},
    {"name":"Puutarou Reietsu","rarity":80},
    {"name":"Ayato Matsumae","rarity":80},
    {"name":"Karla","rarity":80},
    {"name":"Bierce","rarity":80},
    {"name":"Gloria","rarity":80},
    {"name":"Kunishige Rokuhira","rarity":80},
    {"name":"Danpei Ichigeki","rarity":80},
    {"name":"Chin'nen Kobotoke","rarity":80},
    {"name":"Ataru's Mother","rarity":80},
    {"name":"Ataru's Father","rarity":80},
    {"name":"Fubuki Azuma","rarity":80},
    {"name":"Professor Hiiragi","rarity":80},
    {"name":"Mitsugu Kuroba","rarity":80},
    {"name":"Father Wolf","rarity":80},
    {"name":"Akane Miyoshi","rarity":80},
    {"name":"Kaguya Ōtsutsuki","rarity":80},
    {"name":"Mavis Vermillion","rarity":80},
    {"name":"Artemis","rarity":80},
    {"name":"Toshio Asakura","rarity":80},
    {"name":"Paragus","rarity":80},
    {"name":"Tsurara Shirayuki","rarity":80},
    {"name":"Takashi Hinatsuru","rarity":80},
    {"name":"Vanilla the Rabbit","rarity":80},
    {"name":"Abiru","rarity":80},
    {"name":"Laws","rarity":80},
    {"name":"Edmaris Falmuth","rarity":80},
    {"name":"Dagruel","rarity":80},
    {"name":"Václav Milizé","rarity":80},
    {"name":"Yugi's mother","rarity":80},
    {"name":"Maximilian Jenius","rarity":80},
    {"name":"Ittetsu Hoshi","rarity":80},
    {"name":"Arman Gandesblood","rarity":80},
    {"name":"Sayoko Koganei","rarity":80},
    {"name":"Klaus Midgar","rarity":80},
    {"name":"Garek Thompson","rarity":80},
    {"name":"Tesoro's mother","rarity":80},
    {"name":"Lucius","rarity":80},
    {"name":"Rystal","rarity":80},
    {"name":"Leila","rarity":80},
    {"name":"Gramma","rarity":80},
    {"name":"Tamaki Yuzuriha","rarity":80},
    {"name":"Pabel Baraja","rarity":80},
    {"name":"Johanna","rarity":80},
    {"name":"Sasuke Sarutobi","rarity":80},
    {"name":"Sir Furt","rarity":80},
    {"name":"Baron Montserrat","rarity":80},
    {"name":"Lord Takeribi","rarity":80},
    {"name":"Lady Toyohana","rarity":80},
    {"name":"Franka","rarity":80},
    {"name":"Deid","rarity":80},
    {"name":"Mama-nyan","rarity":80},
    {"name":"Ikuo Fukuga","rarity":80},
    {"name":"Kozue Fukuga","rarity":80},
    {"name":"Catwoman","rarity":80},
    {"name":"Yoshi Miyoshi","rarity":80},
    {"name":"Milia Fallyna Jenius","rarity":80},
    {"name":"Wolverine","rarity":80},
    {"name":"Elena Miyano","rarity":80},
    {"name":"Atsushi Miyano","rarity":80},
    {"name":"Leira","rarity":80},
    {"name":"Mariko Yashida","rarity":80},
    {"name":"Guru","rarity":80},
    {"name":"Jean Grey","rarity":80},
    {"name":"Regis Lucis Caelum","rarity":80},
    {"name":"Ginji Ryotsu","rarity":80},
    {"name":"Yone Ryotsu","rarity":80},
    {"name":"Mizore's father","rarity":80},
    {"name":"Jhil","rarity":80},
    {"name":"Rastel's mother","rarity":80},
    {"name":"Pejite mayor","rarity":80},
    {"name":"Halvar","rarity":80},
    {"name":"Ylva","rarity":80},
    {"name":"Yukio","rarity":80},
    {"name":"Cyclops","rarity":80},
    {"name":"Kapp'n","rarity":80},
    {"name":"Kaitlin","rarity":80},
    {"name":"Goku","rarity":0},
  ]},
];
// BEGIN NOV27 APPROVED CSV EXPANSION
// Source: user-approved November 27 CSVs. Existing rarity inputs and Top Answers remain unchanged.
{
 const q=questions.find(x=>x.id==="timed-v4-descent-8-fly");if(!q)throw Error("Missing November 27 question timed-v4-descent-8-fly");
 {const a=q.answers.find(x=>x.name==="Kairyu");if(!a)throw Error("Missing canonical answer Kairyu");a.aliases=a.aliases||[];
  a.aliases.push("Dragonite");
 }
 {const a=q.answers.find(x=>x.name==="Lizardon");if(!a)throw Error("Missing canonical answer Lizardon");a.aliases=a.aliases||[];
  a.aliases.push("Charizard");
 }
 q.answers.push({"name":"Android 17","rarity":30,"aliases":[]});
 q.answers.push({"name":"Android 18","rarity":30,"aliases":[]});
 q.answers.push({"name":"Beerus","rarity":30,"aliases":[]});
 q.answers.push({"name":"Broly","rarity":30,"aliases":[]});
 q.answers.push({"name":"Burter","rarity":30,"aliases":[]});
 q.answers.push({"name":"Cabba","rarity":30,"aliases":[]});
 q.answers.push({"name":"Captain Ginyu","rarity":30,"aliases":[]});
 q.answers.push({"name":"Caulifla","rarity":30,"aliases":[]});
 q.answers.push({"name":"Cell","rarity":30,"aliases":[]});
 q.answers.push({"name":"Chiaotzu","rarity":30,"aliases":[]});
 q.answers.push({"name":"Dodoria","rarity":30,"aliases":[]});
 q.answers.push({"name":"Frieren","rarity":30,"aliases":[]});
 q.answers.push({"name":"Frieza","rarity":30,"aliases":[]});
 q.answers.push({"name":"Gogeta","rarity":30,"aliases":[]});
 q.answers.push({"name":"Gohan","rarity":30,"aliases":[]});
 q.answers.push({"name":"Goku Black","rarity":30,"aliases":[]});
 q.answers.push({"name":"Goten","rarity":30,"aliases":[]});
 q.answers.push({"name":"Gotenks","rarity":30,"aliases":[]});
 q.answers.push({"name":"Guldo","rarity":30,"aliases":[]});
 q.answers.push({"name":"Hawks","rarity":30,"aliases":[]});
 q.answers.push({"name":"Hit","rarity":30,"aliases":[]});
 q.answers.push({"name":"Jeice","rarity":30,"aliases":[]});
 q.answers.push({"name":"Jiren","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kale","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kefla","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kibito","rarity":30,"aliases":[]});
 q.answers.push({"name":"King Kai","rarity":30,"aliases":[]});
 q.answers.push({"name":"Krillin","rarity":30,"aliases":[]});
 q.answers.push({"name":"Majin Buu","rarity":30,"aliases":[]});
 q.answers.push({"name":"Nappa","rarity":30,"aliases":[]});
 q.answers.push({"name":"Pan","rarity":30,"aliases":[]});
 q.answers.push({"name":"Piccolo","rarity":30,"aliases":[]});
 q.answers.push({"name":"Pikkon","rarity":30,"aliases":[]});
 q.answers.push({"name":"Raditz","rarity":30,"aliases":[]});
 q.answers.push({"name":"Recoome","rarity":30,"aliases":[]});
 q.answers.push({"name":"Ryuk","rarity":30,"aliases":[]});
 q.answers.push({"name":"Shin","rarity":30,"aliases":[]});
 q.answers.push({"name":"Super Buu","rarity":30,"aliases":[]});
 q.answers.push({"name":"Tatsumaki","rarity":30,"aliases":[]});
 q.answers.push({"name":"Tien Shinhan","rarity":30,"aliases":[]});
 q.answers.push({"name":"Toppo","rarity":30,"aliases":[]});
 q.answers.push({"name":"Trunks","rarity":30,"aliases":[]});
 q.answers.push({"name":"Vados","rarity":30,"aliases":[]});
 q.answers.push({"name":"Vegeta","rarity":30,"aliases":[]});
 q.answers.push({"name":"Vegito","rarity":30,"aliases":[]});
 q.answers.push({"name":"Videl","rarity":30,"aliases":[]});
 q.answers.push({"name":"Whis","rarity":30,"aliases":[]});
 q.answers.push({"name":"Yamcha","rarity":30,"aliases":[]});
 q.answers.push({"name":"Zamasu","rarity":30,"aliases":[]});
 q.answers.push({"name":"Zarbon","rarity":30,"aliases":[]});
 q.answers.push({"name":"Acnologia","rarity":55,"aliases":[]});
 q.answers.push({"name":"Aerodactyl","rarity":55,"aliases":[]});
 q.answers.push({"name":"Ainz Ooal Gown","rarity":55,"aliases":[]});
 q.answers.push({"name":"Akeno Himejima","rarity":55,"aliases":[]});
 q.answers.push({"name":"Albedo","rarity":55,"aliases":[]});
 q.answers.push({"name":"Altaria","rarity":55,"aliases":[]});
 q.answers.push({"name":"Arceus","rarity":55,"aliases":[]});
 q.answers.push({"name":"Articuno","rarity":55,"aliases":[]});
 q.answers.push({"name":"Asia Argento","rarity":55,"aliases":[]});
 q.answers.push({"name":"Asta","rarity":55,"aliases":[]});
 q.answers.push({"name":"Azazel","rarity":55,"aliases":[]});
 q.answers.push({"name":"Azriel","rarity":55,"aliases":[]});
 q.answers.push({"name":"Beedrill","rarity":55,"aliases":[]});
 q.answers.push({"name":"Boros","rarity":55,"aliases":[]});
 q.answers.push({"name":"Braviary","rarity":55,"aliases":[]});
 q.answers.push({"name":"Carla","rarity":55,"aliases":[]});
 q.answers.push({"name":"Celebi","rarity":55,"aliases":[]});
 q.answers.push({"name":"Corviknight","rarity":55,"aliases":[]});
 q.answers.push({"name":"Demiurge","rarity":55,"aliases":[]});
 q.answers.push({"name":"Deoxys","rarity":55,"aliases":[]});
 q.answers.push({"name":"Diablo","rarity":55,"aliases":[]});
 q.answers.push({"name":"Elaine","rarity":55,"aliases":[]});
 q.answers.push({"name":"Elizabeth Liones","rarity":55,"aliases":[]});
 q.answers.push({"name":"Endeavor","rarity":55,"aliases":[]});
 q.answers.push({"name":"Enel","rarity":55,"aliases":[]});
 q.answers.push({"name":"Fearow","rarity":55,"aliases":[]});
 q.answers.push({"name":"Fern","rarity":55,"aliases":[]});
 q.answers.push({"name":"Flygon","rarity":55,"aliases":[]});
 q.answers.push({"name":"Fubuki","rarity":55,"aliases":[]});
 q.answers.push({"name":"Genos","rarity":55,"aliases":[]});
 q.answers.push({"name":"Gloxinia","rarity":55,"aliases":[]});
 q.answers.push({"name":"Golbat","rarity":55,"aliases":[]});
 q.answers.push({"name":"Gran Torino","rarity":55,"aliases":[]});
 q.answers.push({"name":"Grandeeney","rarity":55,"aliases":[]});
 q.answers.push({"name":"Ho-Oh","rarity":55,"aliases":[]});
 q.answers.push({"name":"Honchkrow","rarity":55,"aliases":[]});
 q.answers.push({"name":"Inasa Yoarashi","rarity":55,"aliases":[]});
 q.answers.push({"name":"Issei Hyoudou","rarity":55,"aliases":[]});
 q.answers.push({"name":"Izuku Midoriya","rarity":55,"aliases":[]});
 q.answers.push({"name":"Jibril","rarity":55,"aliases":[]});
 q.answers.push({"name":"Jirachi","rarity":55,"aliases":[]});
 q.answers.push({"name":"Kaguya Otsutsuki","rarity":55,"aliases":[]});
 q.answers.push({"name":"Kaido","rarity":55,"aliases":[]});
 q.answers.push({"name":"Katsuki Bakugo","rarity":55,"aliases":[]});
 q.answers.push({"name":"Kiba Yuuto","rarity":55,"aliases":[]});
 q.answers.push({"name":"King","rarity":55,"aliases":[]});
 q.answers.push({"name":"Kozuki Momonosuke","rarity":55,"aliases":[]});
 q.answers.push({"name":"Kusuo Saiki","rarity":55,"aliases":[]});
 q.answers.push({"name":"Lafitte","rarity":55,"aliases":[]});
 q.answers.push({"name":"Landorus","rarity":55,"aliases":[]});
 q.answers.push({"name":"Latias","rarity":55,"aliases":[]});
 q.answers.push({"name":"Latios","rarity":55,"aliases":[]});
 q.answers.push({"name":"Liebe","rarity":55,"aliases":[]});
 q.answers.push({"name":"Ludociel","rarity":55,"aliases":[]});
 q.answers.push({"name":"Lugia","rarity":55,"aliases":[]});
 q.answers.push({"name":"Lunala","rarity":55,"aliases":[]});
 q.answers.push({"name":"Madara Uchiha","rarity":55,"aliases":[]});
 q.answers.push({"name":"Mael","rarity":55,"aliases":[]});
 q.answers.push({"name":"Marco","rarity":55,"aliases":[]});
 q.answers.push({"name":"Metalicana","rarity":55,"aliases":[]});
 q.answers.push({"name":"Mew","rarity":55,"aliases":[]});
 q.answers.push({"name":"Mewtwo","rarity":55,"aliases":[]});
 q.answers.push({"name":"Milim Nava","rarity":55,"aliases":[]});
 q.answers.push({"name":"Moltres","rarity":55,"aliases":[]});
 q.answers.push({"name":"Momoshiki Otsutsuki","rarity":55,"aliases":[]});
 q.answers.push({"name":"Monet","rarity":55,"aliases":[]});
 q.answers.push({"name":"Monkey D. Luffy","rarity":55,"aliases":[]});
 q.answers.push({"name":"Mu","rarity":55,"aliases":[]});
 q.answers.push({"name":"Naganadel","rarity":55,"aliases":[]});
 q.answers.push({"name":"Naruto Uzumaki","rarity":55,"aliases":[]});
 q.answers.push({"name":"Nejire Hado","rarity":55,"aliases":[]});
 q.answers.push({"name":"Noctowl","rarity":55,"aliases":[]});
 q.answers.push({"name":"Noivern","rarity":55,"aliases":[]});
 q.answers.push({"name":"Obito Uchiha","rarity":55,"aliases":[]});
 q.answers.push({"name":"Onoki","rarity":55,"aliases":[]});
 q.answers.push({"name":"Oricorio","rarity":55,"aliases":[]});
 q.answers.push({"name":"Panther Lily","rarity":55,"aliases":[]});
 q.answers.push({"name":"Pelipper","rarity":55,"aliases":[]});
 q.answers.push({"name":"Pidgeot","rarity":55,"aliases":[]});
 q.answers.push({"name":"Pidgeotto","rarity":55,"aliases":[]});
 q.answers.push({"name":"Ravel Phenex","rarity":55,"aliases":[]});
 q.answers.push({"name":"Rayquaza","rarity":55,"aliases":[]});
 q.answers.push({"name":"Rem","rarity":55,"aliases":[]});
 q.answers.push({"name":"Reshiram","rarity":55,"aliases":[]});
 q.answers.push({"name":"Rias Gremory","rarity":55,"aliases":[]});
 q.answers.push({"name":"Rimuru Tempest","rarity":55,"aliases":[]});
 q.answers.push({"name":"Ryukyu","rarity":55,"aliases":[]});
 q.answers.push({"name":"Sanji","rarity":55,"aliases":[]});
 q.answers.push({"name":"Sariel","rarity":55,"aliases":[]});
 q.answers.push({"name":"Satoru Gojo","rarity":55,"aliases":[]});
 q.answers.push({"name":"Serie","rarity":55,"aliases":[]});
 q.answers.push({"name":"Shalltear Bloodfallen","rarity":55,"aliases":[]});
 q.answers.push({"name":"Shigeo Kageyama","rarity":55,"aliases":[]});
 q.answers.push({"name":"Sidoh","rarity":55,"aliases":[]});
 q.answers.push({"name":"Sirzechs Lucifer","rarity":55,"aliases":[]});
 q.answers.push({"name":"Skarmory","rarity":55,"aliases":[]});
 q.answers.push({"name":"Spearow","rarity":55,"aliases":[]});
 q.answers.push({"name":"Staraptor","rarity":55,"aliases":[]});
 q.answers.push({"name":"Swellow","rarity":55,"aliases":[]});
 q.answers.push({"name":"Talonflame","rarity":55,"aliases":[]});
 q.answers.push({"name":"Tamaki Amajiki","rarity":55,"aliases":[]});
 q.answers.push({"name":"Tarmiel","rarity":55,"aliases":[]});
 q.answers.push({"name":"Teruki Hanazawa","rarity":55,"aliases":[]});
 q.answers.push({"name":"Thundurus","rarity":55,"aliases":[]});
 q.answers.push({"name":"Togekiss","rarity":55,"aliases":[]});
 q.answers.push({"name":"Toichiro Suzuki","rarity":55,"aliases":[]});
 q.answers.push({"name":"Toneri Otsutsuki","rarity":55,"aliases":[]});
 q.answers.push({"name":"Tornadus","rarity":55,"aliases":[]});
 q.answers.push({"name":"Toucannon","rarity":55,"aliases":[]});
 q.answers.push({"name":"Unfezant","rarity":55,"aliases":[]});
 q.answers.push({"name":"Vali Lucifer","rarity":55,"aliases":[]});
 q.answers.push({"name":"Veldora Tempest","rarity":55,"aliases":[]});
 q.answers.push({"name":"Vespiquen","rarity":55,"aliases":[]});
 q.answers.push({"name":"Vivillon","rarity":55,"aliases":[]});
 q.answers.push({"name":"Volcarona","rarity":55,"aliases":[]});
 q.answers.push({"name":"Wingull","rarity":55,"aliases":[]});
 q.answers.push({"name":"Xenovia Quarta","rarity":55,"aliases":[]});
 q.answers.push({"name":"Yanmega","rarity":55,"aliases":[]});
 q.answers.push({"name":"Yuno Grinberryall","rarity":55,"aliases":[]});
 q.answers.push({"name":"Yveltal","rarity":55,"aliases":[]});
 q.answers.push({"name":"Zapdos","rarity":55,"aliases":[]});
 q.answers.push({"name":"Zekrom","rarity":55,"aliases":[]});
 q.answers.push({"name":"Zubat","rarity":55,"aliases":[]});
}
{
 const q=questions.find(x=>x.id==="timed-v4-descent-8-games");if(!q)throw Error("Missing November 27 question timed-v4-descent-8-games");
 q.answers.push({"name":"Aikatsu Planet!","rarity":55,"aliases":[]});
 q.answers.push({"name":"Air Gear","rarity":55,"aliases":[]});
 q.answers.push({"name":"Ashita e Free Kick","rarity":55,"aliases":[]});
 q.answers.push({"name":"B-Daman Crossfire","rarity":55,"aliases":[]});
 q.answers.push({"name":"Bakusou Kyoudai Let’s & Go!!","rarity":55,"aliases":[]});
 q.answers.push({"name":"Battle Athletes Victory","rarity":55,"aliases":[]});
 q.answers.push({"name":"Battle Athletes Victory ReSTART!","rarity":55,"aliases":[]});
 q.answers.push({"name":"Battle B-Daman","rarity":55,"aliases":[]});
 q.answers.push({"name":"Battle Spirits: Brave","rarity":55,"aliases":[]});
 q.answers.push({"name":"Beyblade Burst QuadDrive","rarity":55,"aliases":[]});
 q.answers.push({"name":"Cardfight!! Vanguard Divinez","rarity":55,"aliases":[]});
 q.answers.push({"name":"Crush Gear Turbo","rarity":55,"aliases":[]});
 q.answers.push({"name":"Danball Senki","rarity":55,"aliases":[]});
 q.answers.push({"name":"Dash! Yonkuro","rarity":55,"aliases":[]});
 q.answers.push({"name":"Extreme Hearts","rarity":55,"aliases":[]});
 q.answers.push({"name":"Fanfare of Adolescence","rarity":55,"aliases":[]});
 q.answers.push({"name":"Idol Time PriPara","rarity":55,"aliases":[]});
 q.answers.push({"name":"Inazuma Eleven GO","rarity":55,"aliases":[]});
 q.answers.push({"name":"Inazuma Eleven Orion","rarity":55,"aliases":[]});
 q.answers.push({"name":"Kiratto Pri Chan","rarity":55,"aliases":[]});
 q.answers.push({"name":"Medabots","rarity":55,"aliases":[]});
 q.answers.push({"name":"Medabots Damashii","rarity":55,"aliases":[]});
 q.answers.push({"name":"Oban Star-Racers","rarity":55,"aliases":[]});
 q.answers.push({"name":"Pretty Rhythm: Aurora Dream","rarity":55,"aliases":[]});
 q.answers.push({"name":"Pretty Rhythm: Dear My Future","rarity":55,"aliases":[]});
 q.answers.push({"name":"Pretty Rhythm: Rainbow Live","rarity":55,"aliases":[]});
 q.answers.push({"name":"PriPara","rarity":55,"aliases":[]});
 q.answers.push({"name":"Scan2Go","rarity":55,"aliases":[]});
 q.answers.push({"name":"Shadowverse Flame: Seven Shadows Arc","rarity":55,"aliases":[]});
 q.answers.push({"name":"Shakunetsu no Takkyuu Musume","rarity":55,"aliases":[]});
 q.answers.push({"name":"Shining Star","rarity":55,"aliases":[]});
 q.answers.push({"name":"Sorairo Utility","rarity":55,"aliases":[]});
 q.answers.push({"name":"Tribe Nine","rarity":55,"aliases":[]});
 q.answers.push({"name":"Uma Musume: Pretty Derby — Road to the Top","rarity":55,"aliases":[]});
 q.answers.push({"name":"Victory Kickoff!!","rarity":55,"aliases":[]});
 q.answers.push({"name":"Waccha PriMagi!","rarity":55,"aliases":[]});
 q.answers.push({"name":"Wangan Midnight","rarity":55,"aliases":[]});
 q.answers.push({"name":"Yumeiro Patissiere","rarity":55,"aliases":[]});
}
{
 const q=questions.find(x=>x.id==="timed-v4-descent-8-headband");if(!q)throw Error("Missing November 27 question timed-v4-descent-8-headband");
 q.answers.push({"name":"Akatsuchi","rarity":30,"aliases":[]});
 q.answers.push({"name":"Anko Mitarashi","rarity":30,"aliases":[]});
 q.answers.push({"name":"Ao","rarity":30,"aliases":[]});
 q.answers.push({"name":"Asuma Sarutobi","rarity":30,"aliases":[]});
 q.answers.push({"name":"Baki","rarity":30,"aliases":[]});
 q.answers.push({"name":"Choji Akimichi","rarity":30,"aliases":[]});
 q.answers.push({"name":"Chojuro","rarity":30,"aliases":[]});
 q.answers.push({"name":"Darui","rarity":30,"aliases":[]});
 q.answers.push({"name":"Deidara","rarity":30,"aliases":[]});
 q.answers.push({"name":"Fuu","rarity":30,"aliases":[]});
 q.answers.push({"name":"Gaara","rarity":30,"aliases":[]});
 q.answers.push({"name":"Genma Shiranui","rarity":30,"aliases":[]});
 q.answers.push({"name":"Han","rarity":30,"aliases":[]});
 q.answers.push({"name":"Hayate Gekko","rarity":30,"aliases":[]});
 q.answers.push({"name":"Hidan","rarity":30,"aliases":[]});
 q.answers.push({"name":"Hinata Hyuga","rarity":30,"aliases":[]});
 q.answers.push({"name":"Ibiki Morino","rarity":30,"aliases":[]});
 q.answers.push({"name":"Ino Yamanaka","rarity":30,"aliases":[]});
 q.answers.push({"name":"Iruka Umino","rarity":30,"aliases":[]});
 q.answers.push({"name":"Itachi Uchiha","rarity":30,"aliases":[]});
 q.answers.push({"name":"Izumo Kamizuki","rarity":30,"aliases":[]});
 q.answers.push({"name":"Jiraiya","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kabuto Yakushi","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kakashi Hatake","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kakuzu","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kankuro","rarity":30,"aliases":[]});
 q.answers.push({"name":"Karui","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kiba Inuzuka","rarity":30,"aliases":[]});
 q.answers.push({"name":"Killer Bee","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kisame Hoshigaki","rarity":30,"aliases":[]});
 q.answers.push({"name":"Konan","rarity":30,"aliases":[]});
 q.answers.push({"name":"Konohamaru Sarutobi","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kotetsu Hagane","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kurenai Yuhi","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kurotsuchi","rarity":30,"aliases":[]});
 q.answers.push({"name":"Mei Terumi","rarity":30,"aliases":[]});
 q.answers.push({"name":"Might Guy","rarity":30,"aliases":[]});
 q.answers.push({"name":"Minato Namikaze","rarity":30,"aliases":[]});
 q.answers.push({"name":"Neji Hyuga","rarity":30,"aliases":[]});
 q.answers.push({"name":"Obito Uchiha","rarity":30,"aliases":[]});
 q.answers.push({"name":"Omoi","rarity":30,"aliases":[]});
 q.answers.push({"name":"Onoki","rarity":30,"aliases":[]});
 q.answers.push({"name":"Pain","rarity":30,"aliases":[]});
 q.answers.push({"name":"Rin Nohara","rarity":30,"aliases":[]});
 q.answers.push({"name":"Rock Lee","rarity":30,"aliases":[]});
 q.answers.push({"name":"Roshi","rarity":30,"aliases":[]});
 q.answers.push({"name":"Sai","rarity":30,"aliases":[]});
 q.answers.push({"name":"Sakura Haruno","rarity":30,"aliases":[]});
 q.answers.push({"name":"Sasuke Uchiha","rarity":30,"aliases":[]});
 q.answers.push({"name":"Shikamaru Nara","rarity":30,"aliases":[]});
 q.answers.push({"name":"Shino Aburame","rarity":30,"aliases":[]});
 q.answers.push({"name":"Temari","rarity":30,"aliases":[]});
 q.answers.push({"name":"Tenten","rarity":30,"aliases":[]});
 q.answers.push({"name":"Utakata","rarity":30,"aliases":[]});
 q.answers.push({"name":"Yagura Karatachi","rarity":30,"aliases":[]});
 q.answers.push({"name":"Yamato","rarity":30,"aliases":[]});
 q.answers.push({"name":"Yugao Uzuki","rarity":30,"aliases":[]});
 q.answers.push({"name":"Yugito Nii","rarity":30,"aliases":[]});
 q.answers.push({"name":"Zabuza Momochi","rarity":30,"aliases":[]});
 q.answers.push({"name":"Adlet Mayer","rarity":55,"aliases":[]});
 q.answers.push({"name":"Araya","rarity":55,"aliases":[]});
 q.answers.push({"name":"Asta","rarity":55,"aliases":[]});
 q.answers.push({"name":"Bandana Waddle Dee","rarity":55,"aliases":[]});
 q.answers.push({"name":"Bardock","rarity":55,"aliases":[]});
 q.answers.push({"name":"Boruto Uzumaki","rarity":55,"aliases":[]});
 q.answers.push({"name":"Chocho Akimichi","rarity":55,"aliases":[]});
 q.answers.push({"name":"Denki Kaminarimon","rarity":55,"aliases":[]});
 q.answers.push({"name":"Houki Taketori","rarity":55,"aliases":[]});
 q.answers.push({"name":"Inojin Yamanaka","rarity":55,"aliases":[]});
 q.answers.push({"name":"Iwabee Yuino","rarity":55,"aliases":[]});
 q.answers.push({"name":"Keishin Ukai","rarity":55,"aliases":[]});
 q.answers.push({"name":"Kohaku","rarity":55,"aliases":[]});
 q.answers.push({"name":"Korrina","rarity":55,"aliases":[]});
 q.answers.push({"name":"Mamoru Endou","rarity":55,"aliases":[]});
 q.answers.push({"name":"Mayoi Hachikuji","rarity":55,"aliases":[]});
 q.answers.push({"name":"Metal Lee","rarity":55,"aliases":[]});
 q.answers.push({"name":"Mirai Sarutobi","rarity":55,"aliases":[]});
 q.answers.push({"name":"Mitsuki","rarity":55,"aliases":[]});
 q.answers.push({"name":"Namida Suzumeno","rarity":55,"aliases":[]});
 q.answers.push({"name":"Ram","rarity":55,"aliases":[]});
 q.answers.push({"name":"Rem","rarity":55,"aliases":[]});
 q.answers.push({"name":"Roronoa Zoro","rarity":55,"aliases":[]});
 q.answers.push({"name":"Sarada Uchiha","rarity":55,"aliases":[]});
 q.answers.push({"name":"Shikadai Nara","rarity":55,"aliases":[]});
 q.answers.push({"name":"Shinki","rarity":55,"aliases":[]});
 q.answers.push({"name":"Sumire Kakei","rarity":55,"aliases":[]});
 q.answers.push({"name":"Tengen Uzui","rarity":55,"aliases":[]});
 q.answers.push({"name":"Tomoyo Daidouji","rarity":55,"aliases":[]});
 q.answers.push({"name":"Tomoyo Sakagami","rarity":55,"aliases":[]});
 q.answers.push({"name":"Victorique de Blois","rarity":55,"aliases":[]});
 q.answers.push({"name":"Wasabi Izuno","rarity":55,"aliases":[]});
 q.answers.push({"name":"Wendy Marvell","rarity":55,"aliases":[]});
 q.answers.push({"name":"Yodo","rarity":55,"aliases":[]});
}
{
 const q=questions.find(x=>x.id==="timed-v4-descent-8-parent");if(!q)throw Error("Missing November 27 question timed-v4-descent-8-parent");
 q.answers.push({"name":"Banchina","rarity":30,"aliases":[]});
 q.answers.push({"name":"Bulma","rarity":30,"aliases":[]});
 q.answers.push({"name":"Carla Yeager","rarity":30,"aliases":[]});
 q.answers.push({"name":"Caroline","rarity":30,"aliases":[]});
 q.answers.push({"name":"Charlotte Linlin","rarity":30,"aliases":[]});
 q.answers.push({"name":"Choji Akimichi","rarity":30,"aliases":[]});
 q.answers.push({"name":"Gaara","rarity":30,"aliases":[]});
 q.answers.push({"name":"Gohan","rarity":30,"aliases":[]});
 q.answers.push({"name":"Grace","rarity":30,"aliases":[]});
 q.answers.push({"name":"Gracia Hughes","rarity":30,"aliases":[]});
 q.answers.push({"name":"Hiashi Hyuga","rarity":30,"aliases":[]});
 q.answers.push({"name":"Hinata Uzumaki","rarity":30,"aliases":[]});
 q.answers.push({"name":"Ichigo Kurosaki","rarity":30,"aliases":[]});
 q.answers.push({"name":"Ino Yamanaka","rarity":30,"aliases":[]});
 q.answers.push({"name":"Inuyasha","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kagaya Ubuyashiki","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kagome Higurashi","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kaido","rarity":30,"aliases":[]});
 q.answers.push({"name":"Karui Akimichi","rarity":30,"aliases":[]});
 q.answers.push({"name":"Katsuya Honda","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kie Kamado","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kokiri","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kozuki Toki","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kushina Uzumaki","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kyoko Honda","rarity":30,"aliases":[]});
 q.answers.push({"name":"Loid Forger","rarity":30,"aliases":[]});
 q.answers.push({"name":"Lusamine","rarity":30,"aliases":[]});
 q.answers.push({"name":"Maes Hughes","rarity":30,"aliases":[]});
 q.answers.push({"name":"Mamoru Chiba","rarity":30,"aliases":[]});
 q.answers.push({"name":"Minato Namikaze","rarity":30,"aliases":[]});
 q.answers.push({"name":"Mohn","rarity":30,"aliases":[]});
 q.answers.push({"name":"Naruto Uzumaki","rarity":30,"aliases":[]});
 q.answers.push({"name":"Nefertari Cobra","rarity":30,"aliases":[]});
 q.answers.push({"name":"Norman","rarity":30,"aliases":[]});
 q.answers.push({"name":"Okino","rarity":30,"aliases":[]});
 q.answers.push({"name":"Orochimaru","rarity":30,"aliases":[]});
 q.answers.push({"name":"Professor Burnet","rarity":30,"aliases":[]});
 q.answers.push({"name":"Professor Kukui","rarity":30,"aliases":[]});
 q.answers.push({"name":"Renji Abarai","rarity":30,"aliases":[]});
 q.answers.push({"name":"Rock Lee","rarity":30,"aliases":[]});
 q.answers.push({"name":"Rod Reiss","rarity":30,"aliases":[]});
 q.answers.push({"name":"Ruka Rengoku","rarity":30,"aliases":[]});
 q.answers.push({"name":"Rukia Kuchiki","rarity":30,"aliases":[]});
 q.answers.push({"name":"Sai","rarity":30,"aliases":[]});
 q.answers.push({"name":"Sakura Haruno","rarity":30,"aliases":[]});
 q.answers.push({"name":"Sasuke Uchiha","rarity":30,"aliases":[]});
 q.answers.push({"name":"Sesshomaru","rarity":30,"aliases":[]});
 q.answers.push({"name":"Shikamaru Nara","rarity":30,"aliases":[]});
 q.answers.push({"name":"Shinjuro Rengoku","rarity":30,"aliases":[]});
 q.answers.push({"name":"Tanjuro Kamado","rarity":30,"aliases":[]});
 q.answers.push({"name":"Temari Nara","rarity":30,"aliases":[]});
 q.answers.push({"name":"Usagi Tsukino","rarity":30,"aliases":[]});
 q.answers.push({"name":"Vegeta","rarity":30,"aliases":[]});
 q.answers.push({"name":"Videl","rarity":30,"aliases":[]});
 q.answers.push({"name":"Vinsmoke Judge","rarity":30,"aliases":[]});
 q.answers.push({"name":"Vinsmoke Sora","rarity":30,"aliases":[]});
 q.answers.push({"name":"Yor Forger","rarity":30,"aliases":[]});
}
{
 const q=questions.find(x=>x.id==="timed-v4-descent-8-school");if(!q)throw Error("Missing November 27 question timed-v4-descent-8-school");
 q.answers.push({"name":"A Condition Called Love","rarity":55,"aliases":[]});
 q.answers.push({"name":"And You Thought There Is Never a Girl Online?","rarity":55,"aliases":[]});
 q.answers.push({"name":"Aokana: Four Rhythm Across the Blue","rarity":55,"aliases":[]});
 q.answers.push({"name":"Bottom-Tier Character Tomozaki","rarity":55,"aliases":[]});
 q.answers.push({"name":"Chronicles of the Going Home Club","rarity":55,"aliases":[]});
 q.answers.push({"name":"Classroom for Heroes","rarity":55,"aliases":[]});
 q.answers.push({"name":"D4DJ First Mix","rarity":55,"aliases":[]});
 q.answers.push({"name":"Do It Yourself!!","rarity":55,"aliases":[]});
 q.answers.push({"name":"Domestic Girlfriend","rarity":55,"aliases":[]});
 q.answers.push({"name":"Fruits Basket (2019)","rarity":55,"aliases":[]});
 q.answers.push({"name":"Gamers!","rarity":55,"aliases":[]});
 q.answers.push({"name":"GJ Club","rarity":55,"aliases":[]});
 q.answers.push({"name":"Hidamari Sketch","rarity":55,"aliases":[]});
 q.answers.push({"name":"Hokkaido Gals Are Super Adorable!","rarity":55,"aliases":[]});
 q.answers.push({"name":"Hoshikuzu Telepath","rarity":55,"aliases":[]});
 q.answers.push({"name":"I’m in Love with the Villainess","rarity":55,"aliases":[]});
 q.answers.push({"name":"Kaginado","rarity":55,"aliases":[]});
 q.answers.push({"name":"KimiKiss: Pure Rouge","rarity":55,"aliases":[]});
 q.answers.push({"name":"Love Lab","rarity":55,"aliases":[]});
 q.answers.push({"name":"Love Live! Superstar!! Season 2","rarity":55,"aliases":[]});
 q.answers.push({"name":"Love Me, Love Me Not","rarity":55,"aliases":[]});
 q.answers.push({"name":"MagiKano","rarity":55,"aliases":[]});
 q.answers.push({"name":"Medaka Kuroiwa Is Impervious to My Charms","rarity":55,"aliases":[]});
 q.answers.push({"name":"Mieruko-chan","rarity":55,"aliases":[]});
 q.answers.push({"name":"My Clueless First Friend","rarity":55,"aliases":[]});
 q.answers.push({"name":"My First Girlfriend Is a Gal","rarity":55,"aliases":[]});
 q.answers.push({"name":"My Love Story!!","rarity":55,"aliases":[]});
 q.answers.push({"name":"My Wife Is the Student Council President","rarity":55,"aliases":[]});
 q.answers.push({"name":"Nijiiro Days","rarity":55,"aliases":[]});
 q.answers.push({"name":"OniAi","rarity":55,"aliases":[]});
 q.answers.push({"name":"Plastic Nee-san","rarity":55,"aliases":[]});
 q.answers.push({"name":"Re:Stage! Dream Days","rarity":55,"aliases":[]});
 q.answers.push({"name":"Senryu Girl","rarity":55,"aliases":[]});
 q.answers.push({"name":"Slow Start","rarity":55,"aliases":[]});
 q.answers.push({"name":"Softenni","rarity":55,"aliases":[]});
 q.answers.push({"name":"Super Cub","rarity":55,"aliases":[]});
 q.answers.push({"name":"The Student Council President Is My Wife","rarity":55,"aliases":[]});
 q.answers.push({"name":"The World God Only Knows","rarity":55,"aliases":[]});
 q.answers.push({"name":"Yuyushiki","rarity":55,"aliases":[]});
}
{
 const q=questions.find(x=>x.id==="timed-v4-descent-8-sibling");if(!q)throw Error("Missing November 27 question timed-v4-descent-8-sibling");
 q.answers.push({"name":"Akiteru Tsukishima","rarity":30,"aliases":[]});
 q.answers.push({"name":"Aqua Hoshino","rarity":30,"aliases":[]});
 q.answers.push({"name":"Ayame Sohma","rarity":30,"aliases":[]});
 q.answers.push({"name":"Emma Sano","rarity":30,"aliases":[]});
 q.answers.push({"name":"Eren Yeager","rarity":30,"aliases":[]});
 q.answers.push({"name":"Futari Gotoh","rarity":30,"aliases":[]});
 q.answers.push({"name":"Hanabi Hyuga","rarity":30,"aliases":[]});
 q.answers.push({"name":"Hikaru Hitachiin","rarity":30,"aliases":[]});
 q.answers.push({"name":"Hinata Hyuga","rarity":30,"aliases":[]});
 q.answers.push({"name":"Hitori Gotoh","rarity":30,"aliases":[]});
 q.answers.push({"name":"Ichiji Vinsmoke","rarity":30,"aliases":[]});
 q.answers.push({"name":"Itachi Uchiha","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kaoru Hitachiin","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kei Tsukishima","rarity":30,"aliases":[]});
 q.answers.push({"name":"Komekko","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kusuo Saiki","rarity":30,"aliases":[]});
 q.answers.push({"name":"Kyojuro Rengoku","rarity":30,"aliases":[]});
 q.answers.push({"name":"Manjiro Sano","rarity":30,"aliases":[]});
 q.answers.push({"name":"Megumin","rarity":30,"aliases":[]});
 q.answers.push({"name":"Meliodas","rarity":30,"aliases":[]});
 q.answers.push({"name":"Miwa Kageyama","rarity":30,"aliases":[]});
 q.answers.push({"name":"Muichiro Tokito","rarity":30,"aliases":[]});
 q.answers.push({"name":"Natsu Hinata","rarity":30,"aliases":[]});
 q.answers.push({"name":"Niji Vinsmoke","rarity":30,"aliases":[]});
 q.answers.push({"name":"Nunnally Lamperouge","rarity":30,"aliases":[]});
 q.answers.push({"name":"Reiju Vinsmoke","rarity":30,"aliases":[]});
 q.answers.push({"name":"Rudeus Greyrat","rarity":30,"aliases":[]});
 q.answers.push({"name":"Sae Itoshi","rarity":30,"aliases":[]});
 q.answers.push({"name":"Sakuta Azusagawa","rarity":30,"aliases":[]});
 q.answers.push({"name":"Sanji","rarity":30,"aliases":[]});
 q.answers.push({"name":"Schneizel el Britannia","rarity":30,"aliases":[]});
 q.answers.push({"name":"Senjuro Rengoku","rarity":30,"aliases":[]});
 q.answers.push({"name":"Shingo Tsukino","rarity":30,"aliases":[]});
 q.answers.push({"name":"Shinichiro Sano","rarity":30,"aliases":[]});
 q.answers.push({"name":"Shoto Todoroki","rarity":30,"aliases":[]});
 q.answers.push({"name":"Shoyo Hinata","rarity":30,"aliases":[]});
 q.answers.push({"name":"Sung Jinah","rarity":30,"aliases":[]});
 q.answers.push({"name":"Tobio Kageyama","rarity":30,"aliases":[]});
 q.answers.push({"name":"Toya Todoroki","rarity":30,"aliases":[]});
 q.answers.push({"name":"Usagi Tsukino","rarity":30,"aliases":[]});
 q.answers.push({"name":"Yonji Vinsmoke","rarity":30,"aliases":[]});
 q.answers.push({"name":"Yor Forger","rarity":30,"aliases":[]});
 q.answers.push({"name":"Yuichiro Tokito","rarity":30,"aliases":[]});
 q.answers.push({"name":"Yuki Sohma","rarity":30,"aliases":[]});
 q.answers.push({"name":"Zeke Yeager","rarity":30,"aliases":[]});
 q.answers.push({"name":"Zeldris","rarity":30,"aliases":[]});
}
{
 const q=questions.find(x=>x.id==="timed-v4-descent-8-wings");if(!q)throw Error("Missing November 27 question timed-v4-descent-8-wings");
 {const a=q.answers.find(x=>x.name==="Yorunozuku");if(!a)throw Error("Missing canonical answer Yorunozuku");a.aliases=a.aliases||[];
  a.aliases.push("Noctowl");
 }
 q.answers.push({"name":"Angel Devil","rarity":30,"aliases":[]});
 q.answers.push({"name":"Asta","rarity":30,"aliases":[]});
 q.answers.push({"name":"King","rarity":30,"aliases":[]});
 q.answers.push({"name":"Marco","rarity":30,"aliases":[]});
 q.answers.push({"name":"Milim Nava","rarity":30,"aliases":[]});
 q.answers.push({"name":"Rimuru Tempest","rarity":30,"aliases":[]});
 q.answers.push({"name":"Ryuk","rarity":30,"aliases":[]});
 q.answers.push({"name":"Acnologia","rarity":55,"aliases":[]});
 q.answers.push({"name":"Aerodactyl","rarity":55,"aliases":[]});
 q.answers.push({"name":"Aisa","rarity":55,"aliases":[]});
 q.answers.push({"name":"Akeno Himejima","rarity":55,"aliases":[]});
 q.answers.push({"name":"Altaria","rarity":55,"aliases":[]});
 q.answers.push({"name":"Archen","rarity":55,"aliases":[]});
 q.answers.push({"name":"Archeops","rarity":55,"aliases":[]});
 q.answers.push({"name":"Articuno","rarity":55,"aliases":[]});
 q.answers.push({"name":"Asia Argento","rarity":55,"aliases":[]});
 q.answers.push({"name":"Azazel","rarity":55,"aliases":[]});
 q.answers.push({"name":"Beautifly","rarity":55,"aliases":[]});
 q.answers.push({"name":"Beedrill","rarity":55,"aliases":[]});
 q.answers.push({"name":"Bombirdier","rarity":55,"aliases":[]});
 q.answers.push({"name":"Braham","rarity":55,"aliases":[]});
 q.answers.push({"name":"Braviary","rarity":55,"aliases":[]});
 q.answers.push({"name":"Carla","rarity":55,"aliases":[]});
 q.answers.push({"name":"Chatot","rarity":55,"aliases":[]});
 q.answers.push({"name":"Conis","rarity":55,"aliases":[]});
 q.answers.push({"name":"Corviknight","rarity":55,"aliases":[]});
 q.answers.push({"name":"Corvisquire","rarity":55,"aliases":[]});
 q.answers.push({"name":"Cramorant","rarity":55,"aliases":[]});
 q.answers.push({"name":"Dartrix","rarity":55,"aliases":[]});
 q.answers.push({"name":"Decidueye","rarity":55,"aliases":[]});
 q.answers.push({"name":"Delibird","rarity":55,"aliases":[]});
 q.answers.push({"name":"Demiurge","rarity":55,"aliases":[]});
 q.answers.push({"name":"Ducklett","rarity":55,"aliases":[]});
 q.answers.push({"name":"Dustox","rarity":55,"aliases":[]});
 q.answers.push({"name":"Elaine","rarity":55,"aliases":[]});
 q.answers.push({"name":"Elizabeth Liones","rarity":55,"aliases":[]});
 q.answers.push({"name":"Falco Grice","rarity":55,"aliases":[]});
 q.answers.push({"name":"Farfetch'd","rarity":55,"aliases":[]});
 q.answers.push({"name":"Fearow","rarity":55,"aliases":[]});
 q.answers.push({"name":"Fezandipiti","rarity":55,"aliases":[]});
 q.answers.push({"name":"Filo","rarity":55,"aliases":[]});
 q.answers.push({"name":"Fitoria","rarity":55,"aliases":[]});
 q.answers.push({"name":"Flamigo","rarity":55,"aliases":[]});
 q.answers.push({"name":"Flapple","rarity":55,"aliases":[]});
 q.answers.push({"name":"Fletchinder","rarity":55,"aliases":[]});
 q.answers.push({"name":"Fletchling","rarity":55,"aliases":[]});
 q.answers.push({"name":"Flygon","rarity":55,"aliases":[]});
 q.answers.push({"name":"Frosmoth","rarity":55,"aliases":[]});
 q.answers.push({"name":"Fumikage Tokoyami","rarity":55,"aliases":[]});
 q.answers.push({"name":"Gabriel","rarity":55,"aliases":[]});
 q.answers.push({"name":"Gabriel Tenma White","rarity":55,"aliases":[]});
 q.answers.push({"name":"Gedatsu","rarity":55,"aliases":[]});
 q.answers.push({"name":"Gelus","rarity":55,"aliases":[]});
 q.answers.push({"name":"Genbo","rarity":55,"aliases":[]});
 q.answers.push({"name":"Gerheade","rarity":55,"aliases":[]});
 q.answers.push({"name":"Gligar","rarity":55,"aliases":[]});
 q.answers.push({"name":"Gliscor","rarity":55,"aliases":[]});
 q.answers.push({"name":"Gloxinia","rarity":55,"aliases":[]});
 q.answers.push({"name":"Golbat","rarity":55,"aliases":[]});
 q.answers.push({"name":"Grandeeney","rarity":55,"aliases":[]});
 q.answers.push({"name":"Hikari","rarity":55,"aliases":[]});
 q.answers.push({"name":"Ho-Oh","rarity":55,"aliases":[]});
 q.answers.push({"name":"Honchkrow","rarity":55,"aliases":[]});
 q.answers.push({"name":"Hoothoot","rarity":55,"aliases":[]});
 q.answers.push({"name":"Igneel","rarity":55,"aliases":[]});
 q.answers.push({"name":"Iron Moth","rarity":55,"aliases":[]});
 q.answers.push({"name":"Issei Hyoudou","rarity":55,"aliases":[]});
 q.answers.push({"name":"Jibril","rarity":55,"aliases":[]});
 q.answers.push({"name":"Kalgara","rarity":55,"aliases":[]});
 q.answers.push({"name":"Kamakiri","rarity":55,"aliases":[]});
 q.answers.push({"name":"Kana","rarity":55,"aliases":[]});
 q.answers.push({"name":"Kanade Tachibana","rarity":55,"aliases":[]});
 q.answers.push({"name":"Kilowattrel","rarity":55,"aliases":[]});
 q.answers.push({"name":"Kleavor","rarity":55,"aliases":[]});
 q.answers.push({"name":"Koneko Toujou","rarity":55,"aliases":[]});
 q.answers.push({"name":"Kricketune","rarity":55,"aliases":[]});
 q.answers.push({"name":"Kuroka","rarity":55,"aliases":[]});
 q.answers.push({"name":"Kuu","rarity":55,"aliases":[]});
 q.answers.push({"name":"Lafitte","rarity":55,"aliases":[]});
 q.answers.push({"name":"Latias","rarity":55,"aliases":[]});
 q.answers.push({"name":"Latios","rarity":55,"aliases":[]});
 q.answers.push({"name":"Ledian","rarity":55,"aliases":[]});
 q.answers.push({"name":"Ledyba","rarity":55,"aliases":[]});
 q.answers.push({"name":"Liebe","rarity":55,"aliases":[]});
 q.answers.push({"name":"Ludociel","rarity":55,"aliases":[]});
 q.answers.push({"name":"Lugia","rarity":55,"aliases":[]});
 q.answers.push({"name":"Lunala","rarity":55,"aliases":[]});
 q.answers.push({"name":"Mael","rarity":55,"aliases":[]});
 q.answers.push({"name":"Mandibuzz","rarity":55,"aliases":[]});
 q.answers.push({"name":"Mantine","rarity":55,"aliases":[]});
 q.answers.push({"name":"Mantyke","rarity":55,"aliases":[]});
 q.answers.push({"name":"Masquerain","rarity":55,"aliases":[]});
 q.answers.push({"name":"McKinley","rarity":55,"aliases":[]});
 q.answers.push({"name":"Meruem","rarity":55,"aliases":[]});
 q.answers.push({"name":"Metalicana","rarity":55,"aliases":[]});
 q.answers.push({"name":"Michael","rarity":55,"aliases":[]});
 q.answers.push({"name":"Midori","rarity":55,"aliases":[]});
 q.answers.push({"name":"Mirajane Strauss","rarity":55,"aliases":[]});
 q.answers.push({"name":"Moltres","rarity":55,"aliases":[]});
 q.answers.push({"name":"Monet","rarity":55,"aliases":[]});
 q.answers.push({"name":"Mothim","rarity":55,"aliases":[]});
 q.answers.push({"name":"Murkrow","rarity":55,"aliases":[]});
 q.answers.push({"name":"Naganadel","rarity":55,"aliases":[]});
 q.answers.push({"name":"Natu","rarity":55,"aliases":[]});
 q.answers.push({"name":"Nemu","rarity":55,"aliases":[]});
 q.answers.push({"name":"Ninjask","rarity":55,"aliases":[]});
 q.answers.push({"name":"Noibat","rarity":55,"aliases":[]});
 q.answers.push({"name":"Noivern","rarity":55,"aliases":[]});
 q.answers.push({"name":"Ohm","rarity":55,"aliases":[]});
 q.answers.push({"name":"Orbeetle","rarity":55,"aliases":[]});
 q.answers.push({"name":"Oricorio","rarity":55,"aliases":[]});
 q.answers.push({"name":"Pagaya","rarity":55,"aliases":[]});
 q.answers.push({"name":"Panther Lily","rarity":55,"aliases":[]});
 q.answers.push({"name":"Pelipper","rarity":55,"aliases":[]});
 q.answers.push({"name":"Pell","rarity":55,"aliases":[]});
 q.answers.push({"name":"Pidgeot","rarity":55,"aliases":[]});
 q.answers.push({"name":"Pidgeotto","rarity":55,"aliases":[]});
 q.answers.push({"name":"Pidgey","rarity":55,"aliases":[]});
 q.answers.push({"name":"Pidove","rarity":55,"aliases":[]});
 q.answers.push({"name":"Pikipek","rarity":55,"aliases":[]});
 q.answers.push({"name":"Pinsir","rarity":55,"aliases":[]});
 q.answers.push({"name":"Raki","rarity":55,"aliases":[]});
 q.answers.push({"name":"Rakka","rarity":55,"aliases":[]});
 q.answers.push({"name":"Raphiel Ainsworth Shiraha","rarity":55,"aliases":[]});
 q.answers.push({"name":"Ravel Phenex","rarity":55,"aliases":[]});
 q.answers.push({"name":"Raynare","rarity":55,"aliases":[]});
 q.answers.push({"name":"Reki","rarity":55,"aliases":[]});
 q.answers.push({"name":"Rem","rarity":55,"aliases":[]});
 q.answers.push({"name":"Reshiram","rarity":55,"aliases":[]});
 q.answers.push({"name":"Rias Gremory","rarity":55,"aliases":[]});
 q.answers.push({"name":"Ribombee","rarity":55,"aliases":[]});
 q.answers.push({"name":"Riser Phenex","rarity":55,"aliases":[]});
 q.answers.push({"name":"Rookidee","rarity":55,"aliases":[]});
 q.answers.push({"name":"Rowlet","rarity":55,"aliases":[]});
 q.answers.push({"name":"Rufflet","rarity":55,"aliases":[]});
 q.answers.push({"name":"Ryukyu","rarity":55,"aliases":[]});
 q.answers.push({"name":"Sariel","rarity":55,"aliases":[]});
 q.answers.push({"name":"Sasuke Uchiha","rarity":55,"aliases":[]});
 q.answers.push({"name":"Satanichia McDowell Kurumizawa","rarity":55,"aliases":[]});
 q.answers.push({"name":"Satori","rarity":55,"aliases":[]});
 q.answers.push({"name":"Scizor","rarity":55,"aliases":[]});
 q.answers.push({"name":"Scyther","rarity":55,"aliases":[]});
 q.answers.push({"name":"Secre Swallowtail","rarity":55,"aliases":[]});
 q.answers.push({"name":"Shalltear Bloodfallen","rarity":55,"aliases":[]});
 q.answers.push({"name":"Shura","rarity":55,"aliases":[]});
 q.answers.push({"name":"Sidoh","rarity":55,"aliases":[]});
 q.answers.push({"name":"Sigilyph","rarity":55,"aliases":[]});
 q.answers.push({"name":"Sirfetch'd","rarity":55,"aliases":[]});
 q.answers.push({"name":"Sirzechs Lucifer","rarity":55,"aliases":[]});
 q.answers.push({"name":"Skarmory","rarity":55,"aliases":[]});
 q.answers.push({"name":"Sona Sitri","rarity":55,"aliases":[]});
 q.answers.push({"name":"Spearow","rarity":55,"aliases":[]});
 q.answers.push({"name":"Squawkabilly","rarity":55,"aliases":[]});
 q.answers.push({"name":"Staraptor","rarity":55,"aliases":[]});
 q.answers.push({"name":"Staravia","rarity":55,"aliases":[]});
 q.answers.push({"name":"Starly","rarity":55,"aliases":[]});
 q.answers.push({"name":"Swablu","rarity":55,"aliases":[]});
 q.answers.push({"name":"Swanna","rarity":55,"aliases":[]});
 q.answers.push({"name":"Swellow","rarity":55,"aliases":[]});
 q.answers.push({"name":"Swoobat","rarity":55,"aliases":[]});
 q.answers.push({"name":"Taillow","rarity":55,"aliases":[]});
 q.answers.push({"name":"Talonflame","rarity":55,"aliases":[]});
 q.answers.push({"name":"Tamaki Amajiki","rarity":55,"aliases":[]});
 q.answers.push({"name":"Tarmiel","rarity":55,"aliases":[]});
 q.answers.push({"name":"Togekiss","rarity":55,"aliases":[]});
 q.answers.push({"name":"Toucannon","rarity":55,"aliases":[]});
 q.answers.push({"name":"Tranquill","rarity":55,"aliases":[]});
 q.answers.push({"name":"Trumbeak","rarity":55,"aliases":[]});
 q.answers.push({"name":"Unfezant","rarity":55,"aliases":[]});
 q.answers.push({"name":"Urogi","rarity":55,"aliases":[]});
 q.answers.push({"name":"Vali Lucifer","rarity":55,"aliases":[]});
 q.answers.push({"name":"Veldora Tempest","rarity":55,"aliases":[]});
 q.answers.push({"name":"Venomoth","rarity":55,"aliases":[]});
 q.answers.push({"name":"Vespiquen","rarity":55,"aliases":[]});
 q.answers.push({"name":"Vibrava","rarity":55,"aliases":[]});
 q.answers.push({"name":"Vignette April Tsukinose","rarity":55,"aliases":[]});
 q.answers.push({"name":"Vivillon","rarity":55,"aliases":[]});
 q.answers.push({"name":"Volcarona","rarity":55,"aliases":[]});
 q.answers.push({"name":"Vullaby","rarity":55,"aliases":[]});
 q.answers.push({"name":"Wattrel","rarity":55,"aliases":[]});
 q.answers.push({"name":"Wingull","rarity":55,"aliases":[]});
 q.answers.push({"name":"Woobat","rarity":55,"aliases":[]});
 q.answers.push({"name":"Wyper","rarity":55,"aliases":[]});
 q.answers.push({"name":"Xatu","rarity":55,"aliases":[]});
 q.answers.push({"name":"Xenovia Quarta","rarity":55,"aliases":[]});
 q.answers.push({"name":"Yama","rarity":55,"aliases":[]});
 q.answers.push({"name":"Yanma","rarity":55,"aliases":[]});
 q.answers.push({"name":"Yanmega","rarity":55,"aliases":[]});
 q.answers.push({"name":"Yuno Grinberryall","rarity":55,"aliases":[]});
 q.answers.push({"name":"Yuuto Kiba","rarity":55,"aliases":[]});
 q.answers.push({"name":"Yveltal","rarity":55,"aliases":[]});
 q.answers.push({"name":"Zapdos","rarity":55,"aliases":[]});
 q.answers.push({"name":"Zubat","rarity":55,"aliases":[]});
}
// END NOV27 APPROVED CSV EXPANSION
// Own review of Descent #8 (Nov 27 2026), done the day before release: clearer hints, obvious answers players will reach for,
// and short franchise names for title answers that were only listed season by season. Source scores (low = common);
// D.bank flips them. Top Answers are unchanged.
{
 const key27=v=>String(v).normalize('NFKD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
 const d27=(name,rarity,...aliases)=>({name,rarity,aliases});
 const Q27=id=>{const q=questions.find(x=>x.id==='timed-v4-descent-8-'+id);if(!q)throw Error('Unknown Nov 27 Descent question: '+id);return q;};
 const NOTES27={headband:'Headbands, hairbands and ninja forehead protectors',sibling:'A brother or sister, including half- and step-siblings',school:'Most of the story takes place at a school',
  wings:'Natural wings, or wings from a power or transformation',fly:'Flying by their own power, magic or technique',games:'Games, sports or other competitions drive the story',parent:'Has a child, by birth or adoption'};
 for(const [id,note] of Object.entries(NOTES27))Q27(id).note=note;
 Q27('games').text='Name any anime built around games or competitions.';
 const ALIAS27={
  sibling:{"Maki Zenin":["Maki"],"Ayato Kirishima":["Ayato"],"Yotsuba Nakano":["Yotsuba"]},
  school:{"Kaguya-sama: Love is War":["Kaguya-sama","Kaguya sama"],"The Melancholy of Haruhi Suzumiya":["Haruhi","Haruhi Suzumiya"],"Love Live! School Idol Project":["Love Live"],
   "DON'T TOY WITH ME, MISS NAGATORO":["Nagatoro","Miss Nagatoro"]},
  parent:{"Minato Namikaze":["Minato"],"Sasuke Uchiha":["Sasuke"],"Sakura Haruno":["Sakura"]}};
 const MORE27={
  headband:[d27("Haruhi Suzumiya",30,"Haruhi"),d27("Usopp",30,"Sogeking"),d27("Ryu",50)],
  sibling:[d27("Killua Zoldyck",10,"Killua"),d27("Ichigo Kurosaki",10,"Ichigo"),d27("Son Goku",10,"Goku","Kakarot"),d27("Son Gohan",15,"Gohan"),d27("Rukia Kuchiki",15,"Rukia"),
   d27("Kirito",15,"Kazuto Kirigaya"),d27("Rin Okumura",15,"Rin"),d27("Shinobu Kocho",15,"Shinobu","Shinobu Kochou"),d27("Shigeo Kageyama",15,"Mob"),
   d27("Megumi Fushiguro",20,"Megumi"),d27("Trunks",20),d27("Yukio Okumura",20,"Yukio"),d27("Zeref Dragneel",20,"Zeref"),d27("Dabi",20,"Toya Todoroki"),
   d27("Yuji Itadori",25,"Yuji","Itadori"),d27("Choso",25),d27("Light Yagami",25,"Light"),d27("Vegeta",25),d27("Byakuya Kuchiki",25,"Byakuya"),d27("Boa Hancock",25,"Hancock"),
   d27("Historia Reiss",40,"Historia","Krista Lenz")],
  school:[d27("The Disastrous Life of Saiki K.",15,"Saiki K","Saiki Kusuo no Psi Nan"),d27("Jujutsu Kaisen",20,"JJK"),d27("Teasing Master Takagi-san",20,"Takagi-san","Karakai Jouzu no Takagi-san"),
   d27("Blue Exorcist",25,"Ao no Exorcist"),d27("Your Lie in April",30,"Shigatsu wa Kimi no Uso"),d27("My Teen Romantic Comedy SNAFU",30,"Oregairu","SNAFU"),
   d27("Rascal Does Not Dream of Bunny Girl Senpai",30,"Bunny Girl Senpai"),d27("Angel Beats!",30,"Angel Beats"),d27("High School DxD",30,"Highschool DxD"),
   d27("Beelzebub",50),d27("Shikimori's Not Just a Cutie",50,"Shikimori")],
  wings:[d27("Tohru",25),d27("Madoka Kaname",30,"Madoka"),d27("Cell",30),d27("Homura Akemi",35,"Homura"),d27("Sosuke Aizen",35,"Aizen"),d27("Kirito",35,"Kazuto Kirigaya"),
   d27("Leafa",40,"Suguha Kirigaya"),d27("Asuna",40,"Asuna Yuuki"),d27("Sebastian Michaelis",40,"Sebastian"),d27("Nico Robin",45,"Robin"),d27("Ikaros",45),
   d27("Belldandy",50),d27("Nymph",55)],
  fly:[d27("Shigeo Kageyama",25,"Mob"),d27("Deidara",30),d27("Gaara",30),d27("Howl",30,"Howl Pendragon"),d27("Tohru",30),d27("Izuku Midoriya",30,"Deku","Izuku"),
   d27("Ochaco Uraraka",35,"Uraraka","Ochaco"),d27("Sesshomaru",35),d27("Haku",35,"Kohaku River"),d27("Kirito",40,"Kazuto Kirigaya"),d27("Leafa",40,"Suguha Kirigaya"),
   d27("Nausicaä",40,"Nausicaa"),d27("Kagura",45),d27("Shiki",45,"Golden Lion"),d27("Sosuke Aizen",45,"Aizen"),d27("Ulquiorra Cifer",45,"Ulquiorra"),d27("Angel Devil",50)],
  games:[d27("Pokémon",10,"Pokemon"),d27("Kaiji",20,"Gyakkyou Burai Kaiji"),d27("Food Wars!",25,"Food Wars","Shokugeki no Soma"),d27("Slam Dunk",25),d27("Hajime no Ippo",25,"Fighting Spirit"),
   d27("Initial D",30),d27("March Comes in Like a Lion",30,"3-gatsu no Lion"),d27("Death Parade",30),d27("The Prince of Tennis",30,"Prince of Tennis"),d27("Chihayafuru",30),
   d27("Captain Tsubasa",30),d27("Bakugan Battle Brawlers",35,"Bakugan"),d27("Baki",35,"Baki the Grappler","Grappler Baki"),d27("Yowamushi Pedal",35),
   d27("Uma Musume: Pretty Derby",35,"Uma Musume","Umamusume"),d27("Overlord",40),d27("Hunter x Hunter",40,"HxH","Greed Island"),d27("Gantz",40),d27("Kengan Ashura",40),
   d27("The Gamers!",50,"Gamers!"),d27("Love Live! School Idol Project",40,"Love Live"),d27("Saki",50)],
  parent:[d27("Gol D. Roger",15,"Roger","Gold Roger"),d27("Charlotte Linlin",20,"Big Mom"),d27("Gendo Ikari",20,"Gendo"),d27("Monkey D. Dragon",25,"Dragon"),
   d27("Inko Midoriya",25,"Inko"),d27("Whitebeard",30,"Edward Newgate"),d27("Bell-mère",30,"Bellemere","Bellmere"),d27("Soichiro Yagami",30,"Soichiro"),d27("Krillin",30),
   d27("Android 18",30,"Lazuli"),d27("Mr. Satan",30,"Hercule"),d27("Mitsuki Bakugo",35,"Mitsuki"),d27("Silva Zoldyck",35,"Silva"),d27("King Vegeta",40),d27("Ox-King",40,"Gyumao"),
   d27("Yui Ikari",40),d27("Rudeus Greyrat",40,"Rudeus"),d27("Shanks",40),d27("Kikyo Zoldyck",45),d27("Gine",45),d27("Ryuken Ishida",45,"Ryuken"),
   d27("Ken Kaneki",45,"Kaneki"),d27("Touka Kirishima",45,"Touka")],
 };
 for(const [id,map] of Object.entries(ALIAS27)){const q=Q27(id);const seen=new Set(q.answers.flatMap(y=>[y.name,...(y.aliases||[])]).map(key27));
  for(const [n,als] of Object.entries(map)){const x=q.answers.find(y=>y.name===n);if(!x)throw Error('Missing '+n+' in '+id);for(const al of als){if(seen.has(key27(al)))continue;seen.add(key27(al));x.aliases=[...(x.aliases||[]),al];}}}
 for(const [id,extra] of Object.entries(MORE27)){const q=Q27(id);const seen=new Set(q.answers.flatMap(y=>[y.name,...(y.aliases||[])]).map(key27));
  for(const e of extra){const same=q.answers.find(y=>key27(y.name)===key27(e.name));if(same){for(const al of e.aliases)if(!seen.has(key27(al))){seen.add(key27(al));same.aliases=[...(same.aliases||[]),al];}continue;}const keep=[];for(const f of [e.name,...e.aliases])if(!seen.has(key27(f))){seen.add(key27(f));keep.push(f);}q.answers.push({name:e.name,rarity:e.rarity,aliases:keep.slice(1)});}}
}
// November 28 Descent #9: imported from the submitted CSV (anime_descent_nov28_2026_expanded_v3.csv); duplicates merged.
// Source scores as submitted (low = common); D.bank flips them.
questions.push(...[
 {"id":"timed-v4-descent-9-hats","anime":"mixed","category":"Any anime","text":"Name any anime character who wears a hat or cap.","note":"A hat or cap they are known for wearing","since":"2026-11-28","descent":"char","conceptId":"nov28-hats","top":"Monkey D. Luffy","answers":[{"name":"A","rarity":55,"aliases":["A (Fourth Raikage)"]},{"name":"Akiko Ogasawara","rarity":80,"aliases":[]},{"name":"Akio Nitta","rarity":80,"aliases":[]},{"name":"Akira Nagao","rarity":80,"aliases":[]},{"name":"Akira Nishina","rarity":80,"aliases":[]},{"name":"Alucard","rarity":82,"aliases":[]},{"name":"Alvida","rarity":55,"aliases":[]},{"name":"Anita Kabashima","rarity":80,"aliases":[]},{"name":"Anna Sasaki","rarity":80,"aliases":[]},{"name":"Anya Forger","rarity":80,"aliases":[]},{"name":"Aoba Tsukishima","rarity":80,"aliases":[]},{"name":"Arachne Gorgon","rarity":80,"aliases":[]},{"name":"Arrietty","rarity":80,"aliases":[]},{"name":"Ashitaka","rarity":80,"aliases":[]},{"name":"Ash Ketchum","rarity":10,"aliases":["Satoshi"]},{"name":"Ayato Naoi","rarity":55,"aliases":[]},{"name":"Azusa Hanai","rarity":80,"aliases":[]},{"name":"Basil Hawkins","rarity":55,"aliases":[]},{"name":"Benn Beckman","rarity":55,"aliases":[]},{"name":"Bentham","rarity":55,"aliases":[]},{"name":"Bepo","rarity":55,"aliases":[]},{"name":"Best Jeanist","rarity":80,"aliases":[]},{"name":"Bickslow","rarity":80,"aliases":[]},{"name":"Biscuit Krueger","rarity":80,"aliases":[]},{"name":"Blackbeard","rarity":55,"aliases":[]},{"name":"Blair","rarity":80,"aliases":["Blair (Soul Eater)"]},{"name":"Bonney Jewelry","rarity":30,"aliases":["Jewelry Bonney"]},{"name":"Bonnie","rarity":80,"aliases":["Bonnie (Pokémon)"]},{"name":"Borsalino","rarity":55,"aliases":["Borsalino (Kizaru)"]},{"name":"Brendan","rarity":80,"aliases":["Brendan (Pokémon)"]},{"name":"Brook","rarity":30,"aliases":[]},{"name":"Buggy","rarity":48,"aliases":[]},{"name":"Bulma","rarity":48,"aliases":[]},{"name":"Byakuran","rarity":80,"aliases":[]},{"name":"Caesar Anthonio Zeppeli","rarity":55,"aliases":[]},{"name":"Cameron","rarity":80,"aliases":["Cameron (Pokémon)"]},{"name":"Capone Bege","rarity":48,"aliases":[]},{"name":"Carlos Toshiki Kamiya","rarity":80,"aliases":[]},{"name":"Carrot","rarity":55,"aliases":["Carrot (One Piece)"]},{"name":"Cavendish","rarity":48,"aliases":[]},{"name":"Cementoss","rarity":80,"aliases":[]},{"name":"Charlotte Brulee","rarity":55,"aliases":[]},{"name":"Charlotte Cracker","rarity":55,"aliases":[]},{"name":"Charlotte Daifuku","rarity":55,"aliases":[]},{"name":"Charlotte Linlin","rarity":48,"aliases":["Big Mom"]},{"name":"Charlotte Oven","rarity":55,"aliases":[]},{"name":"Charlotte Perospero","rarity":55,"aliases":[]},{"name":"Charlotte Pudding","rarity":55,"aliases":[]},{"name":"Charlotte Smoothie","rarity":55,"aliases":[]},{"name":"Chisato Fujii","rarity":80,"aliases":[]},{"name":"Chloe Cerise","rarity":80,"aliases":[]},{"name":"Chuuya Nakahara","rarity":55,"aliases":[]},{"name":"Clemont","rarity":80,"aliases":[]},{"name":"Colonello","rarity":80,"aliases":[]},{"name":"Crocus","rarity":55,"aliases":[]},{"name":"Cynthia","rarity":80,"aliases":["Cynthia (Pokémon)"]},{"name":"Daigo Shigeno","rarity":80,"aliases":[]},{"name":"Dawn","rarity":65,"aliases":["Hikari"]},{"name":"Death the Kid","rarity":80,"aliases":[]},{"name":"Deidara","rarity":30,"aliases":[]},{"name":"Denjiro","rarity":55,"aliases":[]},{"name":"Dennis Johnson","rarity":80,"aliases":["Dennis Johnson (One Outs)"]},{"name":"Doc Q","rarity":55,"aliases":[]},{"name":"Dola","rarity":80,"aliases":["Dola (Castle in the Sky)"]},{"name":"Don Kanonji","rarity":62,"aliases":[]},{"name":"Don Krieg","rarity":55,"aliases":[]},{"name":"Doppio Vinegar","rarity":80,"aliases":[]},{"name":"Dot","rarity":80,"aliases":["Dot (Pokémon Horizons)"]},{"name":"Dracule Mihawk","rarity":30,"aliases":["Mihawk"]},{"name":"Dr. Hiriluk","rarity":55,"aliases":[]},{"name":"Edgeshot","rarity":80,"aliases":[]},{"name":"Eijun Sawamura","rarity":80,"aliases":[]},{"name":"Elizabeth Thompson","rarity":55,"aliases":[]},{"name":"Emperor Pilaf","rarity":48,"aliases":["Pilaf"]},{"name":"Emporio Alnino","rarity":65,"aliases":[]},{"name":"Enrico Pucci","rarity":80,"aliases":[]},{"name":"Eruka Frog","rarity":80,"aliases":[]},{"name":"Esidisi","rarity":80,"aliases":[]},{"name":"Excalibur","rarity":55,"aliases":["Excalibur (Soul Eater)"]},{"name":"Fat Gum","rarity":80,"aliases":[]},{"name":"Feitan Portor","rarity":80,"aliases":[]},{"name":"Finnian","rarity":55,"aliases":[]},{"name":"Fiona Frost","rarity":80,"aliases":[]},{"name":"Fio Piccolo","rarity":80,"aliases":[]},{"name":"Fon","rarity":80,"aliases":[]},{"name":"Foxy","rarity":55,"aliases":[]},{"name":"Fran","rarity":80,"aliases":["Fran (Katekyo Hitman Reborn)"]},{"name":"Franky Franklin","rarity":80,"aliases":[]},{"name":"Free","rarity":80,"aliases":["Free (Soul Eater)"]},{"name":"Friede","rarity":65,"aliases":[]},{"name":"Fumiki Mizutani","rarity":80,"aliases":[]},{"name":"Fyodor Dostoevsky","rarity":55,"aliases":[]},{"name":"Gaara","rarity":65,"aliases":["Kazekage"]},{"name":"Gary Oak","rarity":80,"aliases":[]},{"name":"Gengetsu Hozuki","rarity":55,"aliases":["Gengetsu Hozuki (Mizukage)"]},{"name":"Genjirou Tanigaki","rarity":82,"aliases":[]},{"name":"Gentle Criminal","rarity":80,"aliases":[]},{"name":"Gina","rarity":80,"aliases":["Gina (Porco Rosso)"]},{"name":"Gin","rarity":55,"aliases":["Gin (Detective Conan)"]},{"name":"Ging Freecss","rarity":82,"aliases":[]},{"name":"Gladion","rarity":80,"aliases":["Gladion (Pokémon)"]},{"name":"Goh","rarity":80,"aliases":[]},{"name":"Gokudera Hayato","rarity":80,"aliases":[]},{"name":"Gol D. Roger","rarity":28,"aliases":[]},{"name":"Goro Shigeno","rarity":80,"aliases":[]},{"name":"Gou Nagakura","rarity":80,"aliases":[]},{"name":"Gran Torino","rarity":80,"aliases":[]},{"name":"Guido Mista","rarity":30,"aliases":[]},{"name":"Gyro Zeppeli","rarity":55,"aliases":[]},{"name":"Hanako-kun","rarity":55,"aliases":[]},{"name":"Happy","rarity":80,"aliases":["Happy (Fairy Tail)"]},{"name":"Harrison","rarity":80,"aliases":["Harrison (Pokémon)"]},{"name":"Haruichi Kominato","rarity":80,"aliases":[]},{"name":"Haruka Ooyama","rarity":80,"aliases":[]},{"name":"Haruna Motoki","rarity":80,"aliases":[]},{"name":"Hashirama Senju","rarity":65,"aliases":[]},{"name":"Heiji Hattori","rarity":55,"aliases":[]},{"name":"Henry Henderson","rarity":80,"aliases":[]},{"name":"Hidan","rarity":30,"aliases":[]},{"name":"Hideaki Tojo","rarity":80,"aliases":[]},{"name":"Hideki Shigeno","rarity":80,"aliases":[]},{"name":"Hideo Saionji","rarity":80,"aliases":[]},{"name":"Hikaru Sato","rarity":80,"aliases":[]},{"name":"Hikaru Yoshimoto","rarity":80,"aliases":[]},{"name":"Hirofumi Asada","rarity":80,"aliases":[]},{"name":"Hiromichi Kojima","rarity":80,"aliases":[]},{"name":"Hiruzen Sarutobi","rarity":65,"aliases":["Third Hokage"]},{"name":"Hol Horse","rarity":55,"aliases":[]},{"name":"Hop","rarity":80,"aliases":["Hop (Pokémon)"]},{"name":"Howl Jenkins Pendragon","rarity":80,"aliases":[]},{"name":"Hyakunosuke Ogata","rarity":82,"aliases":[]},{"name":"Ichiya Vandalay Kotobuki","rarity":82,"aliases":[]},{"name":"Iris","rarity":80,"aliases":["Iris (Pokémon)"]},{"name":"Itachi Uchiha","rarity":55,"aliases":[]},{"name":"Itsuki Tadano","rarity":80,"aliases":[]},{"name":"Itsuki Takami","rarity":80,"aliases":[]},{"name":"Izumi Himuro","rarity":80,"aliases":[]},{"name":"Jack","rarity":55,"aliases":["Jack (One Piece)"]},{"name":"Jango","rarity":55,"aliases":[]},{"name":"Jean Bart","rarity":55,"aliases":[]},{"name":"Jesus Burgess","rarity":55,"aliases":[]},{"name":"Jimmy","rarity":80,"aliases":["Jimmy (Pokémon Chronicles)"]},{"name":"Jirokichi Suzuki","rarity":82,"aliases":[]},{"name":"Joe Gibson","rarity":80,"aliases":[]},{"name":"Joe Gibson Jr.","rarity":80,"aliases":[]},{"name":"Joseph Joestar","rarity":65,"aliases":[]},{"name":"Jotaro Kujo","rarity":30,"aliases":[]},{"name":"Julius Novachrono","rarity":82,"aliases":[]},{"name":"Jun Isashiki","rarity":80,"aliases":[]},{"name":"Juvia Lockser","rarity":82,"aliases":["Juvia Loxar"]},{"name":"Juzo Megure","rarity":55,"aliases":[]},{"name":"Kaito Kid","rarity":30,"aliases":["Kaitou Kid"]},{"name":"Kakashi","rarity":30,"aliases":["Kakashi (Hokage)","Kakashi Hatake"]},{"name":"Kakuzu","rarity":30,"aliases":[]},{"name":"Kamui Woods","rarity":80,"aliases":[]},{"name":"Kanako Mita","rarity":80,"aliases":[]},{"name":"Kanjuro","rarity":55,"aliases":[]},{"name":"Kaoru Shimizu","rarity":80,"aliases":[]},{"name":"Kaoru Yui","rarity":80,"aliases":[]},{"name":"Kazuma Mishima","rarity":80,"aliases":[]},{"name":"Kazuya Miyuki","rarity":80,"aliases":[]},{"name":"Kazuya Uesugi","rarity":80,"aliases":[]},{"name":"Kenji Miyazawa","rarity":55,"aliases":["Kenji Miyazawa (Bungo Stray Dogs)"]},{"name":"Kiawe","rarity":80,"aliases":["Kiawe (Pokémon)"]},{"name":"Kikunojo","rarity":55,"aliases":[]},{"name":"Kinemon","rarity":55,"aliases":[]},{"name":"King Bradley","rarity":82,"aliases":[]},{"name":"King","rarity":55,"aliases":["King (One Piece)"]},{"name":"Kisame Hoshigaki","rarity":55,"aliases":[]},{"name":"Kisuke Urahara","rarity":30,"aliases":["Urahara"]},{"name":"Kite","rarity":80,"aliases":["Kite (Hunter x Hunter)"]},{"name":"Knov","rarity":80,"aliases":[]},{"name":"Koby","rarity":55,"aliases":[]},{"name":"Koharu Hotta","rarity":80,"aliases":[]},{"name":"Koichiro Tanba","rarity":80,"aliases":[]},{"name":"Ko Kitamura","rarity":80,"aliases":[]},{"name":"Koma Nagasawa","rarity":80,"aliases":[]},{"name":"Konan","rarity":30,"aliases":[]},{"name":"Korn","rarity":55,"aliases":["Korn (Detective Conan)"]},{"name":"Koro-sensei","rarity":55,"aliases":[]},{"name":"Kosei Amahisa","rarity":80,"aliases":[]},{"name":"Koshu Okumura","rarity":80,"aliases":[]},{"name":"Koume Suzukawa","rarity":80,"aliases":[]},{"name":"Kousuke Izumi","rarity":80,"aliases":[]},{"name":"Koutarou Matsudaira","rarity":80,"aliases":[]},{"name":"Kozuki Oden","rarity":55,"aliases":[]},{"name":"Kureha","rarity":55,"aliases":[]},{"name":"Kuzan","rarity":55,"aliases":["Kuzan (Aokiji)"]},{"name":"Kyohei Nishihiro","rarity":80,"aliases":[]},{"name":"Kyouko Sakurami","rarity":80,"aliases":[]},{"name":"Lady Nagant","rarity":80,"aliases":[]},{"name":"Lafitte","rarity":55,"aliases":[]},{"name":"Lal Mirch","rarity":80,"aliases":[]},{"name":"Lana","rarity":80,"aliases":["Lana (Pokémon)"]},{"name":"Leon","rarity":65,"aliases":["Dande","Leon (Pokémon)"]},{"name":"Liko","rarity":80,"aliases":["Liko (Pokémon Horizons)"]},{"name":"Lillie","rarity":80,"aliases":["Lillie (Pokémon)"]},{"name":"Lin","rarity":80,"aliases":["Lin (Spirited Away)"]},{"name":"Lisa Lisa","rarity":80,"aliases":[]},{"name":"Loid Forger","rarity":65,"aliases":["Twilight"]},{"name":"Lucas","rarity":80,"aliases":["Lucas (Pokémon)"]},{"name":"Lucky Roux","rarity":55,"aliases":[]},{"name":"Lyra","rarity":80,"aliases":["Lyra (Pokémon)"]},{"name":"Maes Hughes","rarity":82,"aliases":[]},{"name":"Makarov Dreyar","rarity":82,"aliases":[]},{"name":"Mallow","rarity":80,"aliases":["Mallow (Pokémon)"]},{"name":"Mao Daidoji","rarity":80,"aliases":[]},{"name":"Marina","rarity":80,"aliases":["Marina (Pokémon Chronicles)"]},{"name":"Markl","rarity":80,"aliases":[]},{"name":"Marnie (Pokémon)","rarity":80,"aliases":["Marnie"]},{"name":"Marnie (When Marnie Was There)","rarity":80,"aliases":[]},{"name":"Masatoshi Harada","rarity":80,"aliases":[]},{"name":"Master Roshi","rarity":48,"aliases":["Kame Sennin"]},{"name":"Masumi Sera","rarity":55,"aliases":[]},{"name":"May","rarity":65,"aliases":["Haruka"]},{"name":"Mayuri Kurotsuchi","rarity":48,"aliases":[]},{"name":"Mayuri Shiina","rarity":55,"aliases":[]},{"name":"Medusa Gorgon","rarity":80,"aliases":[]},{"name":"Megumin","rarity":30,"aliases":[]},{"name":"Mei Narumiya","rarity":80,"aliases":[]},{"name":"Mephisto Pheles","rarity":55,"aliases":[]},{"name":"Mest Gryder","rarity":80,"aliases":[]},{"name":"Michiru Mayumura","rarity":80,"aliases":[]},{"name":"Minato Namikaze","rarity":65,"aliases":["Fourth Hokage"]},{"name":"Mizugaki Shunji","rarity":80,"aliases":[]},{"name":"Momiji Tsukishima","rarity":80,"aliases":[]},{"name":"Monkey D. Garp","rarity":55,"aliases":[]},{"name":"Monkey D. Luffy","rarity":0,"aliases":["Luffy"]},{"name":"Morel Mackernasey","rarity":80,"aliases":[]},{"name":"Morrison","rarity":80,"aliases":["Morrison (Pokémon)"]},{"name":"Mr. 2 Bon Clay","rarity":55,"aliases":[]},{"name":"Mr. 3","rarity":55,"aliases":["Mr. 3 (Galdino)"]},{"name":"Mr. Compress","rarity":80,"aliases":[]},{"name":"Mutsuko Sakura","rarity":80,"aliases":[]},{"name":"Muzan Kibutsuji","rarity":48,"aliases":[]},{"name":"N","rarity":65,"aliases":["Natural Harmonia Gropius","N (Pokémon)"]},{"name":"Nakanishi","rarity":80,"aliases":["Nakanishi (Cross Game)"]},{"name":"Naruto Uzumaki","rarity":10,"aliases":["Seventh Hokage"]},{"name":"Nemona","rarity":80,"aliases":["Nemona (Pokémon)"]},{"name":"Nene Mori","rarity":80,"aliases":[]},{"name":"Nicholas D. Wolfwood","rarity":82,"aliases":[]},{"name":"Nico Robin","rarity":48,"aliases":[]},{"name":"Nikolai Gogol","rarity":55,"aliases":[]},{"name":"Norifumi Kawakami","rarity":80,"aliases":[]},{"name":"Olivier Mira Armstrong","rarity":82,"aliases":[]},{"name":"Onoki","rarity":30,"aliases":["Ohnoki","Onoki (Tsuchikage)"]},{"name":"Oolong","rarity":48,"aliases":[]},{"name":"Osono","rarity":80,"aliases":[]},{"name":"Otto Suwen","rarity":82,"aliases":[]},{"name":"Pain","rarity":30,"aliases":["Pain (Nagato)"]},{"name":"Patricia Thompson","rarity":55,"aliases":[]},{"name":"Pazu","rarity":80,"aliases":["Pazu (Castle in the Sky)"]},{"name":"Pedro","rarity":55,"aliases":["Pedro (One Piece)"]},{"name":"Pekoms","rarity":55,"aliases":[]},{"name":"Penguin","rarity":55,"aliases":["Penguin (One Piece)"]},{"name":"Perona","rarity":48,"aliases":[]},{"name":"Porco Rosso","rarity":80,"aliases":[]},{"name":"Portgas D. Ace","rarity":28,"aliases":["Ace"]},{"name":"Queen","rarity":55,"aliases":["Queen (One Piece)"]},{"name":"Raichi Todoroki","rarity":80,"aliases":[]},{"name":"Raihan","rarity":80,"aliases":["Raihan (Pokémon)"]},{"name":"Raizo","rarity":55,"aliases":[]},{"name":"Ranpo Edogawa","rarity":55,"aliases":[]},{"name":"Rasa","rarity":55,"aliases":[]},{"name":"Reborn","rarity":80,"aliases":[]},{"name":"Recovery Girl","rarity":80,"aliases":[]},{"name":"Red","rarity":65,"aliases":["Red (Pokémon Origins)"]},{"name":"Ren Mihashi","rarity":80,"aliases":[]},{"name":"Risotto Nero","rarity":55,"aliases":[]},{"name":"Ritchie","rarity":65,"aliases":["Hiroshi"]},{"name":"Robert E. O. Speedwagon","rarity":65,"aliases":["Speedwagon"]},{"name":"Roswaal L. Mathers","rarity":82,"aliases":[]},{"name":"Roy","rarity":65,"aliases":[]},{"name":"Roy Mustang","rarity":82,"aliases":[]},{"name":"Ryo Akai","rarity":80,"aliases":[]},{"name":"Ryo Hayakawa","rarity":80,"aliases":[]},{"name":"Ryohei Sasagawa","rarity":80,"aliases":[]},{"name":"Ryosuke Kominato","rarity":80,"aliases":[]},{"name":"Ryusui Nanami","rarity":82,"aliases":[]},{"name":"Sabo","rarity":28,"aliases":[]},{"name":"Saichi Sugimoto","rarity":82,"aliases":["Immortal Sugimoto"]},{"name":"Sakazuki","rarity":55,"aliases":["Sakazuki (Akainu)"]},{"name":"Sanjuan Wolf","rarity":55,"aliases":[]},{"name":"Sasori","rarity":30,"aliases":[]},{"name":"Satoru Furuya","rarity":80,"aliases":[]},{"name":"Satoshi Ideguchi","rarity":80,"aliases":[]},{"name":"Sawyer","rarity":80,"aliases":["Sawyer (Pokémon)"]},{"name":"Scratchmen Apoo","rarity":55,"aliases":[]},{"name":"Seira Morimura","rarity":80,"aliases":[]},{"name":"Senda","rarity":80,"aliases":["Senda (Cross Game)"]},{"name":"Serena","rarity":65,"aliases":["Serena (Pokémon)"]},{"name":"Shachi","rarity":55,"aliases":["Shachi (One Piece)"]},{"name":"Shanks","rarity":28,"aliases":[]},{"name":"Shauna","rarity":80,"aliases":["Shauna (Pokémon)"]},{"name":"Shawn","rarity":80,"aliases":["Shawn (The Secret World of Arrietty)"]},{"name":"Sheeta","rarity":80,"aliases":[]},{"name":"Shigeharu Honda","rarity":80,"aliases":[]},{"name":"Shinichi Kudo","rarity":55,"aliases":[]},{"name":"Shinji Kanemaru","rarity":80,"aliases":[]},{"name":"Shintarou Oki","rarity":80,"aliases":[]},{"name":"Shin Uchiha","rarity":55,"aliases":[]},{"name":"Shirahoshi","rarity":55,"aliases":[]},{"name":"Shirasu Kenjiro","rarity":80,"aliases":[]},{"name":"Shizuka Tsukubae","rarity":80,"aliases":[]},{"name":"Shouji Suyama","rarity":80,"aliases":[]},{"name":"Shuichi Akai","rarity":82,"aliases":["Akai Shuichi"]},{"name":"Shungo Kadowaki","rarity":80,"aliases":[]},{"name":"Shunpei Sanada","rarity":80,"aliases":[]},{"name":"Shunshin You","rarity":80,"aliases":[]},{"name":"Shunsui Kyoraku","rarity":48,"aliases":["Shunsui Kyouraku"]},{"name":"Sid Barrett","rarity":80,"aliases":[]},{"name":"Skull","rarity":80,"aliases":["Skull (Reborn)"]},{"name":"Snipe","rarity":80,"aliases":["Snipe (My Hero Academia)"]},{"name":"Sophie Hatter","rarity":82,"aliases":[]},{"name":"Sophocles","rarity":80,"aliases":["Sophocles (Pokémon)"]},{"name":"Sosuke","rarity":80,"aliases":["Sosuke (Ponyo)"]},{"name":"Souichiro Ichihara","rarity":80,"aliases":[]},{"name":"Souichirou Tachibana","rarity":80,"aliases":[]},{"name":"Squalo","rarity":80,"aliases":[]},{"name":"Stephan","rarity":80,"aliases":["Stephan (Pokémon)"]},{"name":"Steven Stone","rarity":80,"aliases":["Steven Stone (Pokémon)"]},{"name":"Sylvia Sherwood","rarity":80,"aliases":[]},{"name":"Tadashi Yamaoka","rarity":80,"aliases":[]},{"name":"Taiga Shimizu","rarity":80,"aliases":[]},{"name":"Takaya Abe","rarity":80,"aliases":[]},{"name":"Takeshi Yamamoto","rarity":80,"aliases":[]},{"name":"Takeshi Yuki","rarity":80,"aliases":[]},{"name":"Takumi Harada","rarity":80,"aliases":[]},{"name":"Takuya Aoyama","rarity":80,"aliases":[]},{"name":"Tamago","rarity":55,"aliases":[]},{"name":"Tamaki Ishigaki","rarity":80,"aliases":[]},{"name":"Tao Aihara","rarity":80,"aliases":[]},{"name":"Tatsuya Uesugi","rarity":80,"aliases":[]},{"name":"Tetsushin Kataoka","rarity":80,"aliases":[]},{"name":"Tetsuya Yuki","rarity":80,"aliases":[]},{"name":"Thirteen","rarity":80,"aliases":[]},{"name":"Tierno","rarity":80,"aliases":["Tierno (Pokémon)"]},{"name":"Tobias","rarity":80,"aliases":["Tobias (Pokémon)"]},{"name":"Tobi","rarity":30,"aliases":["Tobi (Obito Uchiha)"]},{"name":"Tobirama Senju","rarity":65,"aliases":[]},{"name":"Tomoe Tsukubae","rarity":80,"aliases":[]},{"name":"Tony Tony Chopper","rarity":10,"aliases":["Chopper"]},{"name":"Toru Masuko","rarity":80,"aliases":[]},{"name":"Toshiya Sato","rarity":80,"aliases":[]},{"name":"Toshizou Hijikata","rarity":82,"aliases":[]},{"name":"Toua Tokuchi","rarity":80,"aliases":[]},{"name":"Touma Tachibana","rarity":80,"aliases":[]},{"name":"Trafalgar D. Water Law","rarity":28,"aliases":["Trafalgar Law"]},{"name":"Trevor","rarity":80,"aliases":["Trevor (Pokémon)"]},{"name":"Trip","rarity":80,"aliases":["Trip (Pokémon)"]},{"name":"Tsubaki Nakatsukasa","rarity":80,"aliases":[]},{"name":"Tsunade","rarity":30,"aliases":["Fifth Hokage"]},{"name":"Tsuneo Mihara","rarity":80,"aliases":[]},{"name":"Turnip Head","rarity":80,"aliases":[]},{"name":"Tyson","rarity":80,"aliases":["Tyson (Pokémon)"]},{"name":"Ukyo Saionji","rarity":82,"aliases":["Ukyou Saionji"]},{"name":"Undertaker","rarity":55,"aliases":["Undertaker (Black Butler)"]},{"name":"Urouge","rarity":55,"aliases":[]},{"name":"Ursula","rarity":80,"aliases":["Ursula (Kiki's Delivery Service)"]},{"name":"Usopp","rarity":28,"aliases":[]},{"name":"Van Augur","rarity":55,"aliases":[]},{"name":"Vasco Shot","rarity":55,"aliases":[]},{"name":"Verde","rarity":80,"aliases":["Verde (Reborn)"]},{"name":"Viper","rarity":80,"aliases":["Viper (Mammon)"]},{"name":"Vodka","rarity":55,"aliases":["Vodka (Detective Conan)"]},{"name":"Wamuu","rarity":80,"aliases":[]},{"name":"Wapol","rarity":55,"aliases":[]},{"name":"Will A. Zeppeli","rarity":65,"aliases":[]},{"name":"Xanxus","rarity":80,"aliases":[]},{"name":"X Drake","rarity":55,"aliases":[]},{"name":"Yagura","rarity":55,"aliases":["Yagura (Mizukage)"]},{"name":"Yamato","rarity":55,"aliases":["Yamato (One Piece)"]},{"name":"Yasopp","rarity":55,"aliases":[]},{"name":"Yayoi Sawa","rarity":80,"aliases":[]},{"name":"Yoichi Kuramochi","rarity":80,"aliases":[]},{"name":"Yoshida","rarity":80,"aliases":["Yoshida (One Outs)"]},{"name":"Yoshiro Hamada","rarity":80,"aliases":[]},{"name":"Yubaba","rarity":80,"aliases":[]},{"name":"Yuhei Azuma","rarity":80,"aliases":[]},{"name":"Yuichiro Tajima","rarity":80,"aliases":[]},{"name":"Yuki Azuma","rarity":80,"aliases":[]},{"name":"Yukiko Kudo","rarity":55,"aliases":[]},{"name":"Yuki Souya","rarity":80,"aliases":[]},{"name":"Yuuto Sakaeguchi","rarity":80,"aliases":[]},{"name":"Zeniba","rarity":80,"aliases":[]},{"name":"Zetsu","rarity":30,"aliases":[]},{"name":"Daisuke Jigen","rarity":25,"aliases":["Jigen"]},{"name":"Rob Lucci","rarity":30,"aliases":["Lucci"]},{"name":"Sengoku","rarity":30,"aliases":[]}]},
 {"id":"timed-v4-descent-9-martial-arts","anime":"mixed","category":"Any anime","text":"Name any anime character who mainly fights with martial arts or their fists.","note":"Hand-to-hand fighters: martial artists, boxers and brawlers","since":"2026-11-28","descent":"char","conceptId":"nov28-martial-arts","top":"Goku","answers":[{"name":"Adam Dudley","rarity":82,"aliases":[]},{"name":"A","rarity":63,"aliases":["A (Fourth Raikage)"]},{"name":"Kanoh Agito","rarity":55,"aliases":["Agito Kanoh"]},{"name":"Akane Tendo","rarity":55,"aliases":[]},{"name":"Akaza","rarity":30,"aliases":[]},{"name":"Akisame Koetsuji","rarity":82,"aliases":[]},{"name":"Alexander Volg Zangief","rarity":82,"aliases":[]},{"name":"All Might","rarity":30,"aliases":["Toshinori Yagi"]},{"name":"Android 16","rarity":48,"aliases":[]},{"name":"Android 17","rarity":10,"aliases":[]},{"name":"Android 18","rarity":10,"aliases":[]},{"name":"Antonio Guevara","rarity":55,"aliases":[]},{"name":"Aoi Todo","rarity":30,"aliases":["Aoi Toudou"]},{"name":"Apachai Hopachai","rarity":82,"aliases":[]},{"name":"Arnie Gregory","rarity":55,"aliases":[]},{"name":"Atsushi Suedo","rarity":82,"aliases":[]},{"name":"Baek Seungchul","rarity":82,"aliases":[]},{"name":"Baki Hanma","rarity":15,"aliases":[]},{"name":"Bando Yohei","rarity":55,"aliases":[]},{"name":"Bang","rarity":30,"aliases":["Silver Fang"]},{"name":"Bardock","rarity":65,"aliases":[]},{"name":"Bartholomew Kuma","rarity":82,"aliases":[]},{"name":"Beerus","rarity":65,"aliases":[]},{"name":"Bellamy","rarity":82,"aliases":[]},{"name":"Big Mom","rarity":82,"aliases":["Charlotte Linlin"]},{"name":"Biscuit Krueger","rarity":30,"aliases":["Bisky"]},{"name":"Biscuit Oliva","rarity":82,"aliases":[]},{"name":"Boa Hancock","rarity":82,"aliases":[]},{"name":"Bomb","rarity":82,"aliases":[]},{"name":"Boruto Uzumaki","rarity":63,"aliases":[]},{"name":"Broly","rarity":48,"aliases":[]},{"name":"Bryan Hawk","rarity":55,"aliases":[]},{"name":"Burgess Jesus","rarity":82,"aliases":["Jesus Burgess"]},{"name":"Cabba","rarity":65,"aliases":[]},{"name":"Carlos Rivera","rarity":60,"aliases":[]},{"name":"Caulifla","rarity":65,"aliases":[]},{"name":"Cell","rarity":48,"aliases":[]},{"name":"Charlotte Katakuri","rarity":82,"aliases":[]},{"name":"Chiba Takayuki","rarity":55,"aliases":[]},{"name":"Chi-Chi","rarity":48,"aliases":[]},{"name":"Chief","rarity":60,"aliases":["Chief (Nomad)"]},{"name":"Chiharu Shiba","rarity":82,"aliases":[]},{"name":"Choji Akimichi","rarity":65,"aliases":["Chouji Akimichi"]},{"name":"Chu","rarity":82,"aliases":["Chuu"]},{"name":"Cologne","rarity":55,"aliases":["Cologne (Ranma 1/2)"]},{"name":"Cosmo Imai","rarity":82,"aliases":[]},{"name":"Danpei Tange","rarity":60,"aliases":[]},{"name":"David Eagle","rarity":55,"aliases":[]},{"name":"Don Chinjao","rarity":82,"aliases":[]},{"name":"Doppo Orochi","rarity":82,"aliases":[]},{"name":"Dorian","rarity":82,"aliases":[]},{"name":"Eiji Date","rarity":82,"aliases":[]},{"name":"Eijiro Kirishima","rarity":30,"aliases":["Kirishima"]},{"name":"Elliot","rarity":55,"aliases":["Elliot (Hajime no Ippo)"]},{"name":"Fat Gum","rarity":82,"aliases":["Taishiro Toyomitsu"]},{"name":"Franky","rarity":82,"aliases":[]},{"name":"Frieza","rarity":10,"aliases":["Freeza"]},{"name":"Future Trunks","rarity":48,"aliases":[]},{"name":"Gaia","rarity":82,"aliases":[]},{"name":"Gaolang Wongsawat","rarity":82,"aliases":[]},{"name":"Garou","rarity":30,"aliases":[]},{"name":"Garp","rarity":30,"aliases":["Monkey D. Garp"]},{"name":"Genji Kamogawa","rarity":55,"aliases":[]},{"name":"Genma Saotome","rarity":55,"aliases":[]},{"name":"Genos","rarity":30,"aliases":[]},{"name":"Gohan","rarity":28,"aliases":["Son Gohan"]},{"name":"Goki Shibukawa","rarity":82,"aliases":["Gouki Shibukawa"]},{"name":"Goku","rarity":0,"aliases":["Son Goku"]},{"name":"Goku Black","rarity":65,"aliases":[]},{"name":"Gon Freecss","rarity":55,"aliases":[]},{"name":"Goten","rarity":48,"aliases":[]},{"name":"Gran Torino","rarity":82,"aliases":["Sorahiko Torino"]},{"name":"Grimmjow Jaegerjaquez","rarity":82,"aliases":[]},{"name":"Hack","rarity":82,"aliases":[]},{"name":"Hanabi Hyuga","rarity":65,"aliases":[]},{"name":"Hanafusa Hajime","rarity":55,"aliases":[]},{"name":"Han Daewi","rarity":82,"aliases":["Daewi Han"]},{"name":"Happosai","rarity":55,"aliases":[]},{"name":"Harimau","rarity":60,"aliases":[]},{"name":"Haruo Kono","rarity":82,"aliases":[]},{"name":"Hatsumi Sen","rarity":82,"aliases":[]},{"name":"Hayato Furinji","rarity":82,"aliases":[]},{"name":"Hector Doyle","rarity":55,"aliases":[]},{"name":"Herb","rarity":55,"aliases":["Herb (Ranma 1/2)"]},{"name":"Hiashi Hyuga","rarity":65,"aliases":[]},{"name":"Hinako Ninomiya","rarity":55,"aliases":[]},{"name":"Hinata Hyuga","rarity":65,"aliases":["Hinata Hyuuga"]},{"name":"Hit","rarity":48,"aliases":[]},{"name":"Ichiro Miyata","rarity":82,"aliases":["Ichirou Miyata"]},{"name":"Inaba Ryo","rarity":55,"aliases":[]},{"name":"Ippo Makunouchi","rarity":15,"aliases":["Ippo","Makunouchi Ippo"]},{"name":"Isaac Netero","rarity":55,"aliases":[]},{"name":"Iwao Shimabukuro","rarity":55,"aliases":[]},{"name":"Izuku Midoriya","rarity":10,"aliases":["Deku"]},{"name":"Jack Hanma","rarity":82,"aliases":[]},{"name":"Jaku Kaioh","rarity":82,"aliases":[]},{"name":"Jason Ozuma","rarity":55,"aliases":[]},{"name":"Jimmy Sispha","rarity":55,"aliases":[]},{"name":"Jin","rarity":82,"aliases":[]},{"name":"Jinbe","rarity":30,"aliases":["Jimbei"]},{"name":"Jin Mori","rarity":82,"aliases":["Mori Jin"]},{"name":"Jiraiya","rarity":63,"aliases":[]},{"name":"Jiren","rarity":48,"aliases":[]},{"name":"Joe","rarity":30,"aliases":["Joe (Megalo Box)"]},{"name":"Joe Yabuki","rarity":30,"aliases":[]},{"name":"Jonathan Joestar","rarity":82,"aliases":[]},{"name":"Jose Mendoza","rarity":60,"aliases":[]},{"name":"Joseph Joestar","rarity":82,"aliases":[]},{"name":"Jugo","rarity":63,"aliases":[]},{"name":"Julius Reinhold","rarity":82,"aliases":[]},{"name":"Jun Guevaru","rarity":55,"aliases":["Jun Guevara","Jun Gebaru"]},{"name":"Sekibayashi Jun","rarity":55,"aliases":["Jun Sekibayashi"]},{"name":"Kaido","rarity":82,"aliases":["Kaidou"]},{"name":"Kaku","rarity":30,"aliases":[]},{"name":"Kaku Kaioh","rarity":82,"aliases":[]},{"name":"Kale","rarity":65,"aliases":[]},{"name":"Kaneda Suekichi","rarity":82,"aliases":[]},{"name":"Kang Manseok","rarity":82,"aliases":[]},{"name":"Kaoru Hanayama","rarity":82,"aliases":[]},{"name":"Kastro","rarity":82,"aliases":[]},{"name":"Katsuki Bakugo","rarity":82,"aliases":["Bakugou"]},{"name":"Katsumi Orochi","rarity":82,"aliases":[]},{"name":"Kawaki","rarity":63,"aliases":[]},{"name":"Kazuki Sanada","rarity":82,"aliases":[]},{"name":"Kazuma Kuwabara","rarity":82,"aliases":[]},{"name":"Kehaya","rarity":55,"aliases":[]},{"name":"Keichi Hayami","rarity":55,"aliases":[]},{"name":"Kenichi Shirahama","rarity":30,"aliases":[]},{"name":"Kensei Ma","rarity":82,"aliases":[]},{"name":"Kensei Muguruma","rarity":82,"aliases":[]},{"name":"Kenta Kobashi","rarity":82,"aliases":[]},{"name":"Kiba Inuzuka","rarity":65,"aliases":[]},{"name":"Killer B","rarity":63,"aliases":[]},{"name":"Killua Zoldyck","rarity":55,"aliases":[]},{"name":"Kimimaro","rarity":63,"aliases":[]},{"name":"Kim Yong-bi","rarity":60,"aliases":[]},{"name":"Kinji Hakari","rarity":65,"aliases":[]},{"name":"Kiozan Takeru","rarity":82,"aliases":[]},{"name":"Kiryu Setsuna","rarity":55,"aliases":["Setsuna Kiryu"]},{"name":"Knuckle Bine","rarity":82,"aliases":[]},{"name":"Knuckleduster","rarity":82,"aliases":[]},{"name":"Koala","rarity":82,"aliases":[]},{"name":"Kodachi Kuno","rarity":55,"aliases":[]},{"name":"Kokichi Muta","rarity":65,"aliases":[]},{"name":"Kouji Nanjo","rarity":60,"aliases":[]},{"name":"Krillin","rarity":28,"aliases":["Kuririn"]},{"name":"Kure Erioh","rarity":55,"aliases":[]},{"name":"Kure Karla","rarity":55,"aliases":[]},{"name":"Kuroki Gensai","rarity":82,"aliases":[]},{"name":"Lao G","rarity":82,"aliases":[]},{"name":"Liu","rarity":60,"aliases":["Liu (Megalo Box)"]},{"name":"Mac","rarity":60,"aliases":["Mac (Megalo Box)"]},{"name":"Madara Uchiha","rarity":63,"aliases":[]},{"name":"Mahito","rarity":30,"aliases":[]},{"name":"Majin Buu","rarity":48,"aliases":[]},{"name":"Maki Zenin","rarity":65,"aliases":[]},{"name":"Mamoru Takamura","rarity":82,"aliases":[]},{"name":"Manabu Itagaki","rarity":82,"aliases":[]},{"name":"Marco","rarity":82,"aliases":[]},{"name":"Masaru Aoki","rarity":82,"aliases":[]},{"name":"Mashirao Ojiro","rarity":82,"aliases":["Tailman"]},{"name":"Mashiro Kuna","rarity":82,"aliases":[]},{"name":"Master Roshi","rarity":28,"aliases":["Kame Sennin"]},{"name":"Megumi Fushiguro","rarity":65,"aliases":[]},{"name":"Meguro Masaki","rarity":55,"aliases":[]},{"name":"Metal Lee","rarity":65,"aliases":[]},{"name":"Might Guy","rarity":15,"aliases":["Maito Gai"]},{"name":"Miguel","rarity":65,"aliases":[]},{"name":"Mikazuchi Rei","rarity":82,"aliases":[]},{"name":"Mirio Togata","rarity":55,"aliases":["Lemillion"]},{"name":"Mirko","rarity":30,"aliases":["Rumi Usagiyama"]},{"name":"Miu Furinji","rarity":82,"aliases":[]},{"name":"Mohammad Alai Jr.","rarity":82,"aliases":[]},{"name":"Mokichi Robinson","rarity":82,"aliases":[]},{"name":"Monkey D. Luffy","rarity":10,"aliases":["Luffy"]},{"name":"Motobe Izou","rarity":55,"aliases":[]},{"name":"Mousse","rarity":55,"aliases":[]},{"name":"Muscular","rarity":82,"aliases":[]},{"name":"Muteba Gizenga","rarity":82,"aliases":[]},{"name":"Nana Shimura","rarity":82,"aliases":[]},{"name":"Naobito Zenin","rarity":82,"aliases":[]},{"name":"Naomichi Yamada","rarity":82,"aliases":[]},{"name":"Naoto Date","rarity":60,"aliases":[]},{"name":"Naoya Zenin","rarity":65,"aliases":[]},{"name":"Nappa","rarity":65,"aliases":[]},{"name":"Naruto Uzumaki","rarity":10,"aliases":[]},{"name":"Natsu Tanimoto","rarity":82,"aliases":["Hermit"]},{"name":"Neji Hyuga","rarity":65,"aliases":["Neji Hyuuga"]},{"name":"Nezuko Kamado","rarity":82,"aliases":[]},{"name":"Nezu Masami","rarity":55,"aliases":[]},{"name":"Nikaido Ren","rarity":55,"aliases":[]},{"name":"Nishi Kanichi","rarity":60,"aliases":[]},{"name":"Noro Mamoru","rarity":60,"aliases":[]},{"name":"Ohma Tokita","rarity":30,"aliases":["Tokita Ohma"]},{"name":"Pain","rarity":63,"aliases":[]},{"name":"Pan","rarity":48,"aliases":[]},{"name":"Panda","rarity":82,"aliases":[]},{"name":"Pantsu Taro","rarity":55,"aliases":[]},{"name":"Park Ilpyo","rarity":82,"aliases":["Ilpyo Park"]},{"name":"Phinks Magcub","rarity":82,"aliases":[]},{"name":"Piccolo","rarity":28,"aliases":[]},{"name":"Pickle","rarity":82,"aliases":[]},{"name":"Ponchai Chuwatana","rarity":55,"aliases":[]},{"name":"Puri-Puri Prisoner","rarity":82,"aliases":[]},{"name":"Raditz","rarity":65,"aliases":[]},{"name":"Raian Kure","rarity":82,"aliases":[]},{"name":"Rando","rarity":82,"aliases":[]},{"name":"Randy Boy Jr.","rarity":82,"aliases":[]},{"name":"Ranma Saotome","rarity":30,"aliases":["Ranma"]},{"name":"Rappa Kendo","rarity":82,"aliases":["Kendo Rappa"]},{"name":"Retsu Kaioh","rarity":82,"aliases":[]},{"name":"Ricardo Martinez","rarity":82,"aliases":[]},{"name":"Rihito","rarity":82,"aliases":["Lihito"]},{"name":"Rinku","rarity":82,"aliases":[]},{"name":"Rob Lucci","rarity":82,"aliases":[]},{"name":"Rock Lee","rarity":15,"aliases":[]},{"name":"Ryoga Hibiki","rarity":55,"aliases":[]},{"name":"Ryo Mashiba","rarity":82,"aliases":["Ryou Mashiba"]},{"name":"Ryu Kaioh","rarity":55,"aliases":[]},{"name":"Ryukou Yanagi","rarity":55,"aliases":["Ryuukou Yanagi"]},{"name":"Ryu Kumon","rarity":55,"aliases":[]},{"name":"Ryuto Asamiya","rarity":82,"aliases":["Odin"]},{"name":"Sabo","rarity":82,"aliases":[]},{"name":"Sai","rarity":82,"aliases":[]},{"name":"Saitama","rarity":10,"aliases":[]},{"name":"Sakura Haruno","rarity":30,"aliases":[]},{"name":"Sanji Vinsmoke","rarity":30,"aliases":["Sanji"]},{"name":"Sarada Uchiha","rarity":63,"aliases":[]},{"name":"Satoru Gojo","rarity":82,"aliases":[]},{"name":"Saw Paing Yoroizuka","rarity":55,"aliases":["Yoroizuka Saw Paing","Saw Paing"]},{"name":"Seishu Akoya","rarity":82,"aliases":["Akoya Seishu"]},{"name":"Sensui Shinobu","rarity":82,"aliases":[]},{"name":"Sentomaru","rarity":82,"aliases":[]},{"name":"Shampoo","rarity":30,"aliases":[]},{"name":"Shigeta Akira","rarity":82,"aliases":[]},{"name":"Shinogi Kosho","rarity":55,"aliases":[]},{"name":"Shinogi Kureha","rarity":55,"aliases":[]},{"name":"Shio Sakaki","rarity":82,"aliases":[]},{"name":"Shira","rarity":65,"aliases":[]},{"name":"Shogo Kitsukawa","rarity":82,"aliases":["Berserker"]},{"name":"Sikorsky","rarity":82,"aliases":[]},{"name":"Silva Zoldyck","rarity":82,"aliases":[]},{"name":"Soi Fon","rarity":30,"aliases":["Sui-Feng"]},{"name":"Soun Tendo","rarity":55,"aliases":[]},{"name":"Spec","rarity":82,"aliases":[]},{"name":"Speed-o'-Sound Sonic","rarity":82,"aliases":[]},{"name":"Spider Demon Father","rarity":82,"aliases":["Father Spider Demon"]},{"name":"Suguru Geto","rarity":65,"aliases":[]},{"name":"Suiryu","rarity":30,"aliases":[]},{"name":"Sukuna","rarity":30,"aliases":["Ryomen Sukuna"]},{"name":"Sukune","rarity":55,"aliases":[]},{"name":"Superalloy Darkshine","rarity":82,"aliases":[]},{"name":"Takeshi Sendo","rarity":82,"aliases":[]},{"name":"Takuma Saeki","rarity":55,"aliases":[]},{"name":"Tanktop Master","rarity":82,"aliases":[]},{"name":"Tatewaki Kuno","rarity":55,"aliases":[]},{"name":"Tatsuya Himekawa","rarity":60,"aliases":[]},{"name":"Tatsuya Kimura","rarity":82,"aliases":[]},{"name":"Tatsuya Okita","rarity":82,"aliases":[]},{"name":"Tenya Iida","rarity":82,"aliases":["Ingenium"]},{"name":"Tetsutetsu Tetsutetsu","rarity":82,"aliases":[]},{"name":"Tien Shinhan","rarity":28,"aliases":["Tenshinhan"]},{"name":"Toguro Younger","rarity":82,"aliases":["Younger Toguro"]},{"name":"Toji Fushiguro","rarity":65,"aliases":[]},{"name":"Toppo","rarity":48,"aliases":[]},{"name":"Toru Rikiishi","rarity":60,"aliases":[]},{"name":"Trunks","rarity":48,"aliases":[]},{"name":"Tsunade","rarity":30,"aliases":[]},{"name":"Ukyo Kuonji","rarity":55,"aliases":[]},{"name":"Urouge","rarity":82,"aliases":[]},{"name":"Uub","rarity":48,"aliases":[]},{"name":"Uvogin","rarity":30,"aliases":[]},{"name":"Vegeta","rarity":10,"aliases":[]},{"name":"Videl","rarity":48,"aliases":[]},{"name":"Wakatsuki Takeshi","rarity":82,"aliases":["Takeshi Wakatsuki"]},{"name":"Wally","rarity":55,"aliases":["Wally (Hajime no Ippo)"]},{"name":"Whis","rarity":65,"aliases":[]},{"name":"Wing","rarity":82,"aliases":[]},{"name":"Wolf Kanagushi","rarity":60,"aliases":[]},{"name":"Yamato Nekomata","rarity":55,"aliases":[]},{"name":"Yamcha","rarity":28,"aliases":[]},{"name":"Yasha Ape","rarity":55,"aliases":[]},{"name":"Yasutora Sado","rarity":30,"aliases":["Chad"]},{"name":"Yoruichi Shihouin","rarity":30,"aliases":["Yoruichi Shihoin"]},{"name":"Yuji Itadori","rarity":30,"aliases":["Yuuji Itadori"]},{"name":"Yujiro Hanma","rarity":30,"aliases":["Yuujirou Hanma"]},{"name":"Yuri","rarity":60,"aliases":["Yuri (Megalo Box)"]},{"name":"Yusuke Oda","rarity":55,"aliases":[]},{"name":"Yusuke Urameshi","rarity":30,"aliases":["Yusuke"]},{"name":"Zamasu","rarity":65,"aliases":[]},{"name":"Zeno Zoldyck","rarity":82,"aliases":[]},{"name":"Zushi","rarity":82,"aliases":[]},{"name":"Kenshiro","rarity":15,"aliases":[]},{"name":"Manjiro Sano","rarity":20,"aliases":["Mikey"]},{"name":"Raoh","rarity":30,"aliases":[]},{"name":"Ken Ryuguji","rarity":30,"aliases":["Draken"]},{"name":"Jotaro Kujo","rarity":35,"aliases":["Jotaro"]},{"name":"Chun-Li","rarity":40,"aliases":[]},{"name":"Koby","rarity":30,"aliases":["Coby"]},{"name":"Ken Masters","rarity":50,"aliases":[]}]},
 {"id":"timed-v4-descent-9-fantasy-world","anime":"mixed","category":"Any anime","text":"Name any anime set mainly in a fantasy world.","note":"Most of the story takes place in a fantasy world","since":"2026-11-28","descent":"title","conceptId":"nov28-fantasy-world","top":"Frieren: Beyond Journey's End","answers":[{"name":"7th Time Loop: The Villainess Enjoys a Carefree Life Married to Her Worst Enemy!","rarity":82,"aliases":[]},{"name":"Akame ga Kill!","rarity":30,"aliases":[]},{"name":"Am I Actually the Strongest?","rarity":65,"aliases":[]},{"name":"Arifureta Season 2","rarity":65,"aliases":[]},{"name":"Arifureta Season 3","rarity":65,"aliases":[]},{"name":"Ascendance of a Bookworm","rarity":82,"aliases":[]},{"name":"Ascendance of a Bookworm Season 2","rarity":82,"aliases":[]},{"name":"Ascendance of a Bookworm Season 3","rarity":82,"aliases":[]},{"name":"Attack on Titan","rarity":30,"aliases":[]},{"name":"Attack on Titan Season 2","rarity":82,"aliases":[]},{"name":"Attack on Titan Season 3","rarity":82,"aliases":[]},{"name":"Attack on Titan: The Final Season","rarity":82,"aliases":[]},{"name":"Banished from the Hero's Party, I Decided to Live a Quiet Life in the Countryside","rarity":82,"aliases":[]},{"name":"Banished from the Hero's Party, I Decided to Live a Quiet Life in the Countryside Season 2","rarity":82,"aliases":[]},{"name":"Beast Tamer","rarity":82,"aliases":[]},{"name":"Berserk","rarity":30,"aliases":["Berserk (2016)","Berserk (2017)"]},{"name":"Berserk: The Golden Age Arc III - The Advent","rarity":82,"aliases":[]},{"name":"Berserk: The Golden Age Arc II - The Battle for Doldrey","rarity":82,"aliases":[]},{"name":"Berserk: The Golden Age Arc I - The Egg of the King","rarity":82,"aliases":[]},{"name":"Black Clover","rarity":30,"aliases":[]},{"name":"Black Clover: Sword of the Wizard King","rarity":82,"aliases":[]},{"name":"Boruto: Naruto Next Generations","rarity":82,"aliases":[]},{"name":"By the Grace of the Gods","rarity":82,"aliases":[]},{"name":"By the Grace of the Gods Season 2","rarity":82,"aliases":[]},{"name":"Campfire Cooking in Another World with My Absurd Skill","rarity":82,"aliases":[]},{"name":"Campfire Cooking in Another World with My Absurd Skill Season 2","rarity":82,"aliases":[]},{"name":"Castle in the Sky","rarity":30,"aliases":[]},{"name":"Cautious Hero: The Hero Is Overpowered but Overly Cautious","rarity":82,"aliases":[]},{"name":"Chaika - The Coffin Princess","rarity":82,"aliases":[]},{"name":"Chaika - The Coffin Princess: Avenging Battle","rarity":82,"aliases":[]},{"name":"Children of the Whales","rarity":65,"aliases":[]},{"name":"Children Who Chase Lost Voices","rarity":82,"aliases":[]},{"name":"Chillin' in Another World Level 2 Super Cheat Powers","rarity":82,"aliases":[]},{"name":"Claymore","rarity":82,"aliases":[]},{"name":"Death March to the Parallel World Rhapsody","rarity":82,"aliases":[]},{"name":"Didn't I Say to Make My Abilities Average in the Next Life?!","rarity":82,"aliases":[]},{"name":"Doctor Elise: The Royal Lady with the Lamp","rarity":82,"aliases":[]},{"name":"Dragon Crisis!","rarity":65,"aliases":[]},{"name":"Dragon Quest: Legend of the Hero Abel","rarity":82,"aliases":[]},{"name":"Dragon Quest: The Adventure of Dai","rarity":30,"aliases":["Dragon Quest: The Adventure of Dai (1991)","Dragon Quest: The Adventure of Dai (2020)","Dragon Quest","Dai no Daibouken"]},{"name":"Dragon Quest: The Legend of Abel","rarity":65,"aliases":[]},{"name":"Dragon Quest: Your Story","rarity":82,"aliases":[]},{"name":"Dungeon Meshi","rarity":34,"aliases":["Delicious in Dungeon"]},{"name":"Escaflowne: The Movie","rarity":65,"aliases":[]},{"name":"Fairy Tail","rarity":30,"aliases":["Fairy Tail (2014)"]},{"name":"Fairy Tail: 100 Years Quest","rarity":82,"aliases":[]},{"name":"Fairy Tail: Dragon Cry","rarity":82,"aliases":[]},{"name":"Fairy Tail: Final Series","rarity":82,"aliases":[]},{"name":"Fairy Tail: Phoenix Priestess","rarity":82,"aliases":[]},{"name":"Farming Life in Another World","rarity":82,"aliases":[]},{"name":"Four Knights of the Apocalypse","rarity":82,"aliases":[]},{"name":"Four Knights of the Apocalypse Season 2","rarity":82,"aliases":[]},{"name":"Frieren: Beyond Journey's End","rarity":0,"aliases":["Sousou no Frieren"]},{"name":"Fullmetal Alchemist","rarity":30,"aliases":[]},{"name":"Fullmetal Alchemist: Brotherhood","rarity":30,"aliases":[]},{"name":"Fullmetal Alchemist: The Sacred Star of Milos","rarity":82,"aliases":[]},{"name":"Goblin Slayer","rarity":30,"aliases":[]},{"name":"Goblin Slayer: Goblin's Crown","rarity":82,"aliases":[]},{"name":"Goblin Slayer II","rarity":82,"aliases":[]},{"name":"Granblue Fantasy The Animation","rarity":82,"aliases":["Granblue Fantasy"]},{"name":"Granblue Fantasy The Animation: Extra 2","rarity":82,"aliases":[]},{"name":"Granblue Fantasy The Animation Season 2","rarity":82,"aliases":[]},{"name":"Grimgar: Ashes and Illusions","rarity":65,"aliases":["Hai to Gensou no Grimgar"]},{"name":"Grimoire of Zero","rarity":82,"aliases":[]},{"name":"Guin Saga","rarity":65,"aliases":[]},{"name":"Hakumei and Mikochi","rarity":82,"aliases":[]},{"name":"Howl's Moving Castle","rarity":30,"aliases":[]},{"name":"How Not to Summon a Demon Lord","rarity":82,"aliases":[]},{"name":"I'm in Love with the Villainess","rarity":82,"aliases":[]},{"name":"I'm the Villainess, So I'm Taming the Final Boss","rarity":82,"aliases":[]},{"name":"In Another World With My Smartphone","rarity":82,"aliases":[]},{"name":"In Another World With My Smartphone 2","rarity":82,"aliases":[]},{"name":"In the Land of Leadale","rarity":82,"aliases":[]},{"name":"Isekai Cheat Magician","rarity":65,"aliases":[]},{"name":"I Shall Survive Using Potions!","rarity":65,"aliases":[]},{"name":"Is It Wrong to Try to Pick Up Girls in a Dungeon?","rarity":30,"aliases":["DanMachi"]},{"name":"Is It Wrong to Try to Pick Up Girls in a Dungeon? II","rarity":82,"aliases":[]},{"name":"Is It Wrong to Try to Pick Up Girls in a Dungeon? III","rarity":82,"aliases":[]},{"name":"Is It Wrong to Try to Pick Up Girls in a Dungeon? IV","rarity":82,"aliases":[]},{"name":"I've Been Killing Slimes for 300 Years and Maxed Out My Level","rarity":82,"aliases":[]},{"name":"I've Been Killing Slimes for 300 Years and Maxed Out My Level Season 2","rarity":82,"aliases":[]},{"name":"KonoSuba: An Explosion on This Wonderful World!","rarity":53,"aliases":[]},{"name":"KonoSuba: God's Blessing on This Wonderful World!","rarity":30,"aliases":["Konosuba"]},{"name":"KonoSuba: God's Blessing on This Wonderful World! 2","rarity":53,"aliases":[]},{"name":"KonoSuba: God's Blessing on This Wonderful World! 3","rarity":53,"aliases":[]},{"name":"KonoSuba: Legend of Crimson","rarity":53,"aliases":[]},{"name":"Little Witch Academia","rarity":82,"aliases":["Little Witch Academia (TV)"]},{"name":"Log Horizon","rarity":30,"aliases":[]},{"name":"Log Horizon 2","rarity":65,"aliases":[]},{"name":"Log Horizon: Destruction of the Round Table","rarity":65,"aliases":[]},{"name":"Made in Abyss","rarity":34,"aliases":[]},{"name":"Made in Abyss: Dawn of the Deep Soul","rarity":34,"aliases":[]},{"name":"Made in Abyss: The Golden City of the Scorching Sun","rarity":34,"aliases":[]},{"name":"Magi: Adventure of Sinbad","rarity":82,"aliases":[]},{"name":"Magi: The Kingdom of Magic","rarity":82,"aliases":[]},{"name":"Magi: The Labyrinth of Magic","rarity":30,"aliases":["Magi"]},{"name":"Mary and the Witch's Flower","rarity":82,"aliases":[]},{"name":"Moribito: Guardian of the Spirit","rarity":65,"aliases":["Seirei no Moribito"]},{"name":"Mushoku Tensei: Jobless Reincarnation","rarity":34,"aliases":["Mushoku Tensei","Jobless Reincarnation"]},{"name":"Mushoku Tensei: Jobless Reincarnation Part 2","rarity":53,"aliases":[]},{"name":"Mushoku Tensei: Jobless Reincarnation Season 2","rarity":53,"aliases":[]},{"name":"Mushoku Tensei: Jobless Reincarnation Season 2 Part 2","rarity":53,"aliases":[]},{"name":"My Next Life as a Villainess: All Routes Lead to Doom!","rarity":82,"aliases":[]},{"name":"My Next Life as a Villainess: All Routes Lead to Doom! X","rarity":82,"aliases":[]},{"name":"Naruto","rarity":30,"aliases":[]},{"name":"Naruto Shippuden","rarity":82,"aliases":[]},{"name":"No Game No Life","rarity":30,"aliases":[]},{"name":"No Game No Life: Zero","rarity":65,"aliases":[]},{"name":"One Piece","rarity":30,"aliases":[]},{"name":"One Piece Film: Red","rarity":82,"aliases":[]},{"name":"One Piece Film: Strong World","rarity":82,"aliases":[]},{"name":"One Piece Film: Z","rarity":82,"aliases":[]},{"name":"One Piece: Stampede","rarity":82,"aliases":[]},{"name":"Overlord","rarity":30,"aliases":[]},{"name":"Overlord II","rarity":65,"aliases":[]},{"name":"Overlord III","rarity":65,"aliases":[]},{"name":"Overlord IV","rarity":65,"aliases":[]},{"name":"Overlord: The Sacred Kingdom","rarity":65,"aliases":[]},{"name":"Parallel World Pharmacy","rarity":82,"aliases":[]},{"name":"Pokémon","rarity":30,"aliases":[]},{"name":"Pokémon Advanced Generation","rarity":82,"aliases":[]},{"name":"Pokémon Best Wishes!","rarity":82,"aliases":[]},{"name":"Pokémon Diamond and Pearl","rarity":82,"aliases":[]},{"name":"Pokémon Horizons","rarity":82,"aliases":[]},{"name":"Pokémon Journeys","rarity":82,"aliases":[]},{"name":"Pokémon Sun & Moon","rarity":82,"aliases":[]},{"name":"Pokémon XY","rarity":82,"aliases":[]},{"name":"Princess Connect! Re:Dive","rarity":82,"aliases":[]},{"name":"Princess Connect! Re:Dive Season 2","rarity":82,"aliases":[]},{"name":"Princess Mononoke","rarity":30,"aliases":[]},{"name":"Rage of Bahamut: Genesis","rarity":82,"aliases":["Shingeki no Bahamut Genesis"]},{"name":"Rage of Bahamut: Virgin Soul","rarity":82,"aliases":[]},{"name":"Reborn as a Vending Machine, I Now Wander the Dungeon","rarity":82,"aliases":[]},{"name":"Reborn as a Vending Machine, I Now Wander the Dungeon Season 2","rarity":82,"aliases":[]},{"name":"Record of Grancrest War","rarity":65,"aliases":[]},{"name":"Record of Lodoss War","rarity":82,"aliases":[]},{"name":"Record of Lodoss War: Chronicles of the Heroic Knight","rarity":82,"aliases":[]},{"name":"Reincarnated as a Sword","rarity":82,"aliases":[]},{"name":"Re:Monster","rarity":82,"aliases":[]},{"name":"Re:Zero - Starting Life in Another World","rarity":10,"aliases":["Re:Zero"]},{"name":"Re:Zero - Starting Life in Another World: Memory Snow","rarity":53,"aliases":[]},{"name":"Re:Zero - Starting Life in Another World Season 2","rarity":53,"aliases":[]},{"name":"Re:Zero - Starting Life in Another World Season 2 Part 2","rarity":53,"aliases":[]},{"name":"Re:Zero - Starting Life in Another World Season 3","rarity":53,"aliases":[]},{"name":"Re:Zero - Starting Life in Another World: The Frozen Bond","rarity":53,"aliases":[]},{"name":"Rokka: Braves of the Six Flowers","rarity":82,"aliases":[]},{"name":"Romeo x Juliet","rarity":82,"aliases":[]},{"name":"Rune Soldier Louie","rarity":82,"aliases":["Mahou Senshi Louie"]},{"name":"Saving 80,000 Gold in Another World for My Retirement","rarity":65,"aliases":[]},{"name":"Scrapped Princess","rarity":82,"aliases":[]},{"name":"Skeleton Knight in Another World","rarity":65,"aliases":[]},{"name":"Slayers","rarity":82,"aliases":[]},{"name":"Slayers Evolution-R","rarity":82,"aliases":[]},{"name":"Slayers Excellent","rarity":65,"aliases":[]},{"name":"Slayers Gorgeous","rarity":65,"aliases":[]},{"name":"Slayers Great","rarity":65,"aliases":[]},{"name":"Slayers Next","rarity":82,"aliases":[]},{"name":"Slayers Premium","rarity":65,"aliases":[]},{"name":"Slayers Revolution","rarity":82,"aliases":[]},{"name":"Slayers Try","rarity":82,"aliases":[]},{"name":"Snow White with the Red Hair","rarity":82,"aliases":["Akagami no Shirayuki-hime"]},{"name":"Snow White with the Red Hair Season 2","rarity":82,"aliases":[]},{"name":"Somali and the Forest Spirit","rarity":82,"aliases":[]},{"name":"Sorcerous Stabber Orphen","rarity":82,"aliases":[]},{"name":"Sorcerous Stabber Orphen: Battle of Kimluck","rarity":82,"aliases":[]},{"name":"Sorcerous Stabber Orphen: Chaos in Urbanrama","rarity":82,"aliases":[]},{"name":"Spirited Away","rarity":30,"aliases":[]},{"name":"Sunday Without God","rarity":65,"aliases":[]},{"name":"Suppose a Kid from the Last Dungeon Boonies Moved to a Starter Town","rarity":82,"aliases":[]},{"name":"Sword Art Online: Alicization","rarity":65,"aliases":[]},{"name":"Sword Art Online: Alicization - War of Underworld","rarity":65,"aliases":[]},{"name":"Sword Art Online: Alicization - War of Underworld Part 2","rarity":65,"aliases":[]},{"name":"Sword Art Online: Progressive - Aria of a Starless Night","rarity":65,"aliases":[]},{"name":"Sword Art Online: Progressive - Scherzo of Deep Night","rarity":65,"aliases":[]},{"name":"Sword Oratoria","rarity":82,"aliases":[]},{"name":"Tales of Eternia","rarity":65,"aliases":[]},{"name":"Tales of Phantasia: The Animation","rarity":65,"aliases":[]},{"name":"Tales of Symphonia the Animation","rarity":65,"aliases":[]},{"name":"Tales of the Abyss","rarity":65,"aliases":[]},{"name":"Tales of Vesperia: The First Strike","rarity":65,"aliases":[]},{"name":"Tales of Zestiria the X","rarity":65,"aliases":[]},{"name":"Tales of Zestiria the X Season 2","rarity":65,"aliases":[]},{"name":"Tearmoon Empire","rarity":82,"aliases":[]},{"name":"That Time I Got Reincarnated as a Slime","rarity":30,"aliases":[]},{"name":"That Time I Got Reincarnated as a Slime: Scarlet Bond","rarity":65,"aliases":[]},{"name":"That Time I Got Reincarnated as a Slime Season 2","rarity":65,"aliases":[]},{"name":"That Time I Got Reincarnated as a Slime Season 2 Part 2","rarity":65,"aliases":[]},{"name":"That Time I Got Reincarnated as a Slime Season 3","rarity":65,"aliases":[]},{"name":"The 8th Son? Are You Kidding Me?","rarity":82,"aliases":[]},{"name":"The Ancient Magus' Bride","rarity":30,"aliases":["Ancient Magus Bride","Mahoutsukai no Yome"]},{"name":"The Ancient Magus' Bride Season 2","rarity":82,"aliases":[]},{"name":"The Ancient Magus' Bride Season 2 Part 2","rarity":82,"aliases":[]},{"name":"The Ancient Magus' Bride: Those Awaiting a Star","rarity":82,"aliases":[]},{"name":"The Aristocrat's Otherworldly Adventure","rarity":65,"aliases":[]},{"name":"The Aristocrat's Otherworldly Adventure: Serving Gods Who Go Too Far","rarity":82,"aliases":[]},{"name":"The Banished Former Hero Lives as He Pleases","rarity":82,"aliases":[]},{"name":"The Beast Player Erin","rarity":82,"aliases":[]},{"name":"The Boy and the Beast","rarity":82,"aliases":[]},{"name":"The Chaika: The Coffin Princess","rarity":65,"aliases":[]},{"name":"The Dawn of the Witch","rarity":82,"aliases":[]},{"name":"The Demon Sword Master of Excalibur Academy","rarity":82,"aliases":[]},{"name":"The Do-Over Damsel Conquers the Dragon Emperor","rarity":82,"aliases":[]},{"name":"The Eminence in Shadow","rarity":82,"aliases":[]},{"name":"The Eminence in Shadow 2nd Season","rarity":82,"aliases":[]},{"name":"The Executioner and Her Way of Life","rarity":82,"aliases":[]},{"name":"The Familiar of Zero","rarity":82,"aliases":[]},{"name":"The Familiar of Zero F","rarity":82,"aliases":[]},{"name":"The Familiar of Zero: Knight of the Twin Moons","rarity":82,"aliases":[]},{"name":"The Familiar of Zero: Princesses no Rondo","rarity":82,"aliases":[]},{"name":"The Familiar of Zero Season 2","rarity":65,"aliases":[]},{"name":"The Familiar of Zero Season 3","rarity":65,"aliases":[]},{"name":"The Familiar of Zero Season 4","rarity":65,"aliases":[]},{"name":"The Faraway Paladin","rarity":82,"aliases":[]},{"name":"The Faraway Paladin Season 2","rarity":65,"aliases":[]},{"name":"The Faraway Paladin: The Lord of Rust Mountains","rarity":82,"aliases":[]},{"name":"The Fruit of Evolution: Before I Knew It, My Life Had It Made","rarity":82,"aliases":[]},{"name":"The Fruit of Evolution Season 2","rarity":82,"aliases":[]},{"name":"The Genius Prince's Guide to Raising a Nation Out of Debt","rarity":82,"aliases":[]},{"name":"The Great Cleric","rarity":82,"aliases":[]},{"name":"The Healing Magic in Another World","rarity":65,"aliases":[]},{"name":"The Heroic Legend of Arslan","rarity":82,"aliases":["Arslan Senki"]},{"name":"The Heroic Legend of Arslan: Dust Storm Dance","rarity":82,"aliases":[]},{"name":"The Hidden Dungeon Only I Can Enter","rarity":65,"aliases":[]},{"name":"The Iceblade Sorcerer Shall Rule the World","rarity":65,"aliases":[]},{"name":"The Legend of the Legendary Heroes","rarity":82,"aliases":["Densetsu no Yuusha no Densetsu"]},{"name":"The Magical Revolution of the Reincarnated Princess and the Genius Young Lady","rarity":82,"aliases":[]},{"name":"The Master of Ragnarok & Blesser of Einherjar","rarity":82,"aliases":[]},{"name":"The Most Heretical Last Boss Queen: From Villainess to Savior","rarity":82,"aliases":[]},{"name":"The New Gate","rarity":82,"aliases":[]},{"name":"The Reincarnation of the Strongest Exorcist in Another World","rarity":82,"aliases":[]},{"name":"The Rising of the Shield Hero","rarity":30,"aliases":["Shield Hero","Rising of the Shield Hero"]},{"name":"The Rising of the Shield Hero Season 2","rarity":65,"aliases":[]},{"name":"The Rising of the Shield Hero Season 3","rarity":65,"aliases":[]},{"name":"The Rising of the Shield Hero Season 4","rarity":65,"aliases":[]},{"name":"The Sacred Blacksmith","rarity":82,"aliases":[]},{"name":"The Saint's Magic Power Is Omnipotent","rarity":82,"aliases":[]},{"name":"The Saint's Magic Power Is Omnipotent Season 2","rarity":82,"aliases":[]},{"name":"The Seven Deadly Sins","rarity":30,"aliases":["Seven Deadly Sins","Nanatsu no Taizai"]},{"name":"The Seven Deadly Sins: Cursed by Light","rarity":82,"aliases":[]},{"name":"The Seven Deadly Sins: Dragon's Judgement","rarity":82,"aliases":[]},{"name":"The Seven Deadly Sins: Prisoners of the Sky","rarity":82,"aliases":[]},{"name":"The Seven Deadly Sins: Revival of the Commandments","rarity":82,"aliases":[]},{"name":"The Seven Deadly Sins: Wrath of the Gods","rarity":82,"aliases":[]},{"name":"The Slime Diaries","rarity":65,"aliases":[]},{"name":"The Story of Saiunkoku","rarity":82,"aliases":["Saiunkoku Monogatari"]},{"name":"The Story of Saiunkoku Second Series","rarity":82,"aliases":[]},{"name":"The Strongest Sage with the Weakest Crest","rarity":65,"aliases":[]},{"name":"The Strongest Tank's Labyrinth Raids","rarity":82,"aliases":[]},{"name":"The Tower of Druaga: The Aegis of Uruk","rarity":65,"aliases":[]},{"name":"The Tower of Druaga: The Sword of Uruk","rarity":65,"aliases":[]},{"name":"The Twelve Kingdoms","rarity":65,"aliases":["Juuni Kokuki"]},{"name":"The Unwanted Undead Adventurer","rarity":82,"aliases":[]},{"name":"The Vexations of a Shut-In Vampire Princess","rarity":65,"aliases":[]},{"name":"The Vision of Escaflowne","rarity":65,"aliases":["Tenkuu no Escaflowne"]},{"name":"The Weakest Tamer Began a Journey to Pick Up Trash","rarity":82,"aliases":[]},{"name":"The World is Still Beautiful","rarity":65,"aliases":[]},{"name":"The World's Finest Assassin Gets Reincarnated in Another World as an Aristocrat","rarity":82,"aliases":[]},{"name":"The Wrong Way to Use Healing Magic","rarity":82,"aliases":[]},{"name":"Villainess Level 99: I May Be the Hidden Boss but I'm Not the Demon Lord","rarity":82,"aliases":[]},{"name":"Wandering Witch: The Journey of Elaina","rarity":82,"aliases":[]},{"name":"Why Raeliana Ended Up at the Duke's Mansion","rarity":82,"aliases":[]},{"name":"Wise Man's Grandchild","rarity":82,"aliases":["Kenja no Mago"]},{"name":"Yona of the Dawn","rarity":30,"aliases":["Akatsuki no Yona"]},{"name":"Ranking of Kings","rarity":25,"aliases":["Ousama Ranking"]},{"name":"Sword Art Online","rarity":30,"aliases":["SAO"]},{"name":"Spice and Wolf","rarity":30,"aliases":[]},{"name":"Nausicaä of the Valley of the Wind","rarity":30,"aliases":["Nausicaa"]},{"name":"Mashle: Magic and Muscles","rarity":30,"aliases":["Mashle"]},{"name":"Tower of God","rarity":30,"aliases":["Kami no Tou"]},{"name":"Arifureta: From Commonplace to World's Strongest","rarity":40,"aliases":["Arifureta"]},{"name":"Tsukimichi -Moonlit Fantasy-","rarity":45,"aliases":["Tsukimichi"]},{"name":"Helck","rarity":50,"aliases":[]}]},
 {"id":"timed-v4-descent-9-medical-professionals","anime":"mixed","category":"Any anime","text":"Name any anime character who is a doctor or medical professional.","note":"Doctors, nurses, surgeons and other medical professionals","since":"2026-11-28","descent":"char","conceptId":"nov28-medical-professionals","top":"Tony Tony Chopper","answers":[{"name":"Akiko Yosano","rarity":74,"aliases":[]},{"name":"Akira Saitou","rarity":72,"aliases":["Akira Saitou (Ameku)"]},{"name":"Aladine","rarity":48,"aliases":["Aladdin"]},{"name":"Alpha","rarity":55,"aliases":["Alpha (One Piece)"]},{"name":"Ameku Takao","rarity":72,"aliases":["Dr. Ameku Takao"]},{"name":"Aoi Kanzaki","rarity":65,"aliases":[]},{"name":"Atago Niina","rarity":55,"aliases":[]},{"name":"Belladonna","rarity":55,"aliases":[]},{"name":"Biwako Sarutobi","rarity":55,"aliases":[]},{"name":"Black Jack","rarity":15,"aliases":["Kuroo Hazama","Doctor Kuroo Hazama"]},{"name":"Brock","rarity":30,"aliases":["Takeshi"]},{"name":"Bruno de Médicis","rarity":82,"aliases":[]},{"name":"Cassandra","rarity":55,"aliases":["Cassandra (One Piece)"]},{"name":"Chiyo","rarity":48,"aliases":[]},{"name":"Crocus","rarity":28,"aliases":[]},{"name":"Dieter","rarity":55,"aliases":["Dieter (Monster)"]},{"name":"Doc Q","rarity":28,"aliases":[]},{"name":"Doctor Hunt","rarity":55,"aliases":[]},{"name":"Dr. Akiba","rarity":72,"aliases":[]},{"name":"Dr. Becker","rarity":55,"aliases":[]},{"name":"Dr. Boyer","rarity":82,"aliases":[]},{"name":"Dr. Chin","rarity":55,"aliases":[]},{"name":"Dr. Chubachi","rarity":55,"aliases":[]},{"name":"Dr. Fujimiya","rarity":55,"aliases":[]},{"name":"Dr. Fuji","rarity":72,"aliases":["Dr. Fuji (Pokémon)"]},{"name":"Dr. Furumachi","rarity":55,"aliases":[]},{"name":"Dr. Gillen","rarity":55,"aliases":[]},{"name":"Dr. Hanamoto","rarity":55,"aliases":[]},{"name":"Dr. Heinemann","rarity":65,"aliases":[]},{"name":"Dr. Hesse","rarity":55,"aliases":["Dr. Hesse (Monster)"]},{"name":"Dr. Honma","rarity":65,"aliases":["Dr. Jotaro Honma"]},{"name":"Dr. Kanemaru","rarity":55,"aliases":[]},{"name":"Dr. Kazama","rarity":74,"aliases":[]},{"name":"Dr. Kiriko","rarity":65,"aliases":[]},{"name":"Dr. Mochizuki","rarity":55,"aliases":[]},{"name":"Dr. Nakayama","rarity":74,"aliases":[]},{"name":"Dr. Nishi","rarity":74,"aliases":[]},{"name":"Dr. Nishiyama","rarity":55,"aliases":[]},{"name":"Dr. Ohtsuka","rarity":55,"aliases":[]},{"name":"Dr. Proctor","rarity":65,"aliases":[]},{"name":"Dr. Robert","rarity":55,"aliases":["Dr. Robert (Monster)"]},{"name":"Dr. Sagawa","rarity":55,"aliases":[]},{"name":"Dr. Saruta","rarity":74,"aliases":[]},{"name":"Dr. Schuwald","rarity":55,"aliases":[]},{"name":"Dr. Takashi","rarity":55,"aliases":[]},{"name":"Dr. Takeuchi","rarity":55,"aliases":[]},{"name":"Dr. Tamotsu","rarity":72,"aliases":[]},{"name":"Dr. Uzaki","rarity":55,"aliases":[]},{"name":"Dr. Wolf","rarity":55,"aliases":["Dr. Wolf (Monster)"]},{"name":"Dr. Yamamoto","rarity":55,"aliases":[]},{"name":"Dwanger","rarity":55,"aliases":[]},{"name":"Eléonore Bonnefoi","rarity":82,"aliases":["Elen"]},{"name":"Elise de Clorance","rarity":72,"aliases":[]},{"name":"Époni","rarity":55,"aliases":[]},{"name":"Eva Heinemann","rarity":55,"aliases":[]},{"name":"Farma de Médicis","rarity":82,"aliases":[]},{"name":"Fumiko Yamaguchi","rarity":72,"aliases":[]},{"name":"Gerd","rarity":55,"aliases":["Gerd (One Piece)"]},{"name":"Gold-Toothed Doctor","rarity":65,"aliases":[]},{"name":"Graham de Fallon","rarity":72,"aliases":[]},{"name":"Grisha Yeager","rarity":65,"aliases":["Grisha Jaeger"]},{"name":"Hachigen Ushoda","rarity":55,"aliases":[]},{"name":"Hana Kurusu","rarity":55,"aliases":["Hana Kurusu (JJK)"]},{"name":"Hanataro Yamada","rarity":55,"aliases":["Hanatarou Yamada","Hanataro Yamada (4th Division)"]},{"name":"Hibiki Morishima","rarity":82,"aliases":[]},{"name":"Hiriluk","rarity":28,"aliases":["Dr. Hiriluk","Hiluluk","Dr. Hiluluk"]},{"name":"Hiroshi Irabu","rarity":72,"aliases":[]},{"name":"Hiroshi Suzuya","rarity":72,"aliases":[]},{"name":"Hogback","rarity":28,"aliases":["Dr. Hogback"]},{"name":"Homey","rarity":55,"aliases":[]},{"name":"Hongo","rarity":48,"aliases":[]},{"name":"Honner","rarity":55,"aliases":[]},{"name":"Ho","rarity":55,"aliases":["Ho (One Piece)"]},{"name":"Ino Yamanaka","rarity":48,"aliases":[]},{"name":"Isane Kotetsu","rarity":55,"aliases":["Isane Kotetsu (4th Division)"]},{"name":"Julius Reichwein","rarity":65,"aliases":["Dr. Reichwein"]},{"name":"Kabuto Yakushi","rarity":48,"aliases":[]},{"name":"Kanae Kocho","rarity":80,"aliases":[]},{"name":"Kana Fujii","rarity":82,"aliases":[]},{"name":"Karin Uzumaki","rarity":48,"aliases":[]},{"name":"Kenzo Tenma","rarity":30,"aliases":["Dr. Tenma"]},{"name":"Kiruko","rarity":55,"aliases":[]},{"name":"Kiyone Kotetsu","rarity":55,"aliases":[]},{"name":"Kiyo Terauchi","rarity":55,"aliases":[]},{"name":"Knox","rarity":65,"aliases":["Dr. Knox"]},{"name":"Kobato","rarity":48,"aliases":[]},{"name":"Kureha","rarity":28,"aliases":["Dr. Kureha"]},{"name":"Kurotsuru","rarity":55,"aliases":[]},{"name":"Kyudai Garaki","rarity":65,"aliases":["Daruma Ujiko"]},{"name":"Kyukyu","rarity":48,"aliases":[]},{"name":"Loid Forger","rarity":65,"aliases":["Twilight"]},{"name":"Luomen","rarity":82,"aliases":[]},{"name":"Maomao","rarity":30,"aliases":[]},{"name":"Marco","rarity":28,"aliases":[]},{"name":"Masked Deuce","rarity":55,"aliases":[]},{"name":"Mayumi","rarity":72,"aliases":["Mayumi (Kuuchuu Buranko)"]},{"name":"Mikhail","rarity":72,"aliases":["Mikhail (Doctor Elise)"]},{"name":"Miyagi","rarity":48,"aliases":[]},{"name":"Mr. Jaeger","rarity":65,"aliases":["Dr. Jaeger"]},{"name":"Muchana","rarity":55,"aliases":[]},{"name":"Muret","rarity":55,"aliases":[]},{"name":"Nafk","rarity":55,"aliases":[]},{"name":"Naho Takada","rarity":55,"aliases":[]},{"name":"Nako","rarity":55,"aliases":[]},{"name":"Nemu Kurotsuchi","rarity":55,"aliases":[]},{"name":"Nightin","rarity":55,"aliases":[]},{"name":"Nono Yakushi","rarity":48,"aliases":["Yakushi Nono"]},{"name":"Nurse Joy","rarity":30,"aliases":["Joy","Nurse Joy (Orange Islands)"]},{"name":"Orihime Inoue","rarity":55,"aliases":[]},{"name":"Pierre","rarity":82,"aliases":[]},{"name":"Pinoko","rarity":55,"aliases":["Pinoko (Black Jack)"]},{"name":"Potsun","rarity":48,"aliases":[]},{"name":"Ramune","rarity":82,"aliases":[]},{"name":"Recovery Girl","rarity":30,"aliases":["Chiyo Shuzenji"]},{"name":"Reimi Itsushiro","rarity":82,"aliases":[]},{"name":"Retsu Unohana","rarity":30,"aliases":["Yachiru Unohana","Retsu Unohana (healer)"]},{"name":"Ria Karasuma","rarity":82,"aliases":[]},{"name":"Rin Nohara","rarity":48,"aliases":[]},{"name":"Sakura Haruno","rarity":20,"aliases":[]},{"name":"Sarbay","rarity":55,"aliases":[]},{"name":"Seinosuke Yamada","rarity":55,"aliases":[]},{"name":"Shinobu Kocho","rarity":25,"aliases":["Shinobu Kochou"]},{"name":"Shizune","rarity":30,"aliases":[]},{"name":"Shoko Ieiri","rarity":30,"aliases":[]},{"name":"Suirei","rarity":82,"aliases":[]},{"name":"Sumi Nakahara","rarity":55,"aliases":[]},{"name":"Tamayo","rarity":30,"aliases":["Tamayo (Demon Slayer)"]},{"name":"Tate","rarity":55,"aliases":["Tate (One Piece)"]},{"name":"Tegata Ringana","rarity":55,"aliases":[]},{"name":"Tenjiro Kirinji","rarity":55,"aliases":["Tenjirou Kirinji","Tenjiro Kirinji (hot spring healer)"]},{"name":"Tim Marcoh","rarity":30,"aliases":["Dr. Marcoh"]},{"name":"Tonton","rarity":55,"aliases":["Tonton (Naruto)"]},{"name":"Tony Tony Chopper","rarity":0,"aliases":["Chopper"]},{"name":"Trafalgar D. Water Law","rarity":20,"aliases":["Trafalgar Law"]},{"name":"Tristan","rarity":48,"aliases":[]},{"name":"Tsunade","rarity":15,"aliases":[]},{"name":"Uryu Ishida","rarity":55,"aliases":[]},{"name":"Whitejack","rarity":55,"aliases":[]},{"name":"Yokan","rarity":55,"aliases":["Yokan (One Piece)"]},{"name":"Yulien Childe","rarity":72,"aliases":[]},{"name":"Yushiro","rarity":30,"aliases":["Yushirou","Yushiro (Demon Slayer)"]},{"name":"Yuu Takanashi","rarity":74,"aliases":[]},{"name":"Zabal","rarity":55,"aliases":[]},{"name":"Leorio Paradinight","rarity":20,"aliases":["Leorio"]},{"name":"Franken Stein","rarity":30,"aliases":["Stein","Dr. Stein"]},{"name":"Cheadle Yorkshire","rarity":40,"aliases":["Cheadle"]},{"name":"Faust VIII","rarity":40,"aliases":["Faust"]}]},
 {"id":"timed-v4-descent-9-superhuman-strength","anime":"mixed","category":"Any anime","text":"Name any anime character with superhuman strength.","note":"Physically far stronger than any normal human","since":"2026-11-28","descent":"char","conceptId":"nov28-superhuman-strength","top":"Saitama","answers":[{"name":"Achilles","rarity":82,"aliases":[]},{"name":"Acnologia","rarity":82,"aliases":[]},{"name":"Adam Dudley","rarity":82,"aliases":[]},{"name":"Agito Kanoh","rarity":82,"aliases":[]},{"name":"Ainz Ooal Gown","rarity":82,"aliases":[]},{"name":"Akaza","rarity":30,"aliases":[]},{"name":"Choji Akimichi","rarity":65,"aliases":["Akimichi Choji","Chouji Akimichi"]},{"name":"Akimichi Choza","rarity":82,"aliases":["Chouza Akimichi"]},{"name":"Akisame Koetsuji","rarity":82,"aliases":[]},{"name":"Albedo","rarity":30,"aliases":[]},{"name":"Alex Louis Armstrong","rarity":82,"aliases":[]},{"name":"All For One","rarity":68,"aliases":[]},{"name":"All Might","rarity":30,"aliases":["Toshinori Yagi"]},{"name":"Alphonse Elric","rarity":82,"aliases":[]},{"name":"Amai Mask","rarity":67,"aliases":[]},{"name":"Android 16","rarity":48,"aliases":[]},{"name":"Android 17","rarity":10,"aliases":[]},{"name":"Android 18","rarity":10,"aliases":[]},{"name":"Annie Leonhart","rarity":82,"aliases":[]},{"name":"Aoi Todo","rarity":30,"aliases":["Aoi Toudou"]},{"name":"Apachai Hopachai","rarity":82,"aliases":[]},{"name":"Aramaki","rarity":63,"aliases":[]},{"name":"Arlong","rarity":63,"aliases":[]},{"name":"Armin Arlert","rarity":82,"aliases":[]},{"name":"Armored Gorilla","rarity":67,"aliases":[]},{"name":"Arthur Pendragon","rarity":82,"aliases":[]},{"name":"Artoria Pendragon","rarity":82,"aliases":["Saber"]},{"name":"Asta","rarity":30,"aliases":[]},{"name":"Atomic Samurai","rarity":67,"aliases":[]},{"name":"Atsushi Suedo","rarity":82,"aliases":[]},{"name":"Aura Bella Fiora","rarity":82,"aliases":[]},{"name":"Baek Seungchul","rarity":82,"aliases":[]},{"name":"Baki Hanma","rarity":25,"aliases":[]},{"name":"Bakuzan","rarity":67,"aliases":[]},{"name":"Ban","rarity":30,"aliases":[]},{"name":"Bang","rarity":30,"aliases":["Silver Fang"]},{"name":"Bankotsu","rarity":82,"aliases":[]},{"name":"Bara","rarity":65,"aliases":[]},{"name":"Bardock","rarity":65,"aliases":[]},{"name":"Bartholomew Kuma","rarity":82,"aliases":[]},{"name":"Bartolomeo","rarity":63,"aliases":[]},{"name":"Basil Hawkins","rarity":63,"aliases":[]},{"name":"Beast King","rarity":67,"aliases":[]},{"name":"Beerus","rarity":30,"aliases":[]},{"name":"Bellamy","rarity":82,"aliases":[]},{"name":"Benimaru","rarity":82,"aliases":[]},{"name":"Berserker of Black","rarity":82,"aliases":["Frankenstein"]},{"name":"Bertholdt Hoover","rarity":82,"aliases":[]},{"name":"Big Mom","rarity":30,"aliases":["Charlotte Linlin"]},{"name":"Biscuit Krueger","rarity":82,"aliases":["Bisky"]},{"name":"Biscuit Oliva","rarity":82,"aliases":[]},{"name":"Black Maria","rarity":63,"aliases":[]},{"name":"Black Sperm","rarity":67,"aliases":[]},{"name":"Boa Hancock","rarity":82,"aliases":[]},{"name":"Bomb","rarity":82,"aliases":[]},{"name":"Bonolenov Ndongo","rarity":65,"aliases":[]},{"name":"Boros","rarity":30,"aliases":[]},{"name":"Borsalino","rarity":82,"aliases":["Kizaru"]},{"name":"Brain Unglaus","rarity":82,"aliases":[]},{"name":"Brogy","rarity":82,"aliases":[]},{"name":"Broly","rarity":30,"aliases":[]},{"name":"Brook","rarity":82,"aliases":[]},{"name":"Brovada","rarity":65,"aliases":[]},{"name":"Buhara","rarity":65,"aliases":[]},{"name":"Burgess Jesus","rarity":82,"aliases":["Jesus Burgess"]},{"name":"Byakuya Kuchiki","rarity":82,"aliases":[]},{"name":"Cabba","rarity":65,"aliases":[]},{"name":"Canary","rarity":65,"aliases":[]},{"name":"Caribou","rarity":63,"aliases":[]},{"name":"Carnage Kabuto","rarity":67,"aliases":[]},{"name":"Carrion","rarity":82,"aliases":[]},{"name":"Caulifla","rarity":65,"aliases":[]},{"name":"Cavendish","rarity":63,"aliases":[]},{"name":"Cell","rarity":30,"aliases":[]},{"name":"Centichoro","rarity":67,"aliases":[]},{"name":"Charlotte Amande","rarity":63,"aliases":[]},{"name":"Charlotte Brulee","rarity":63,"aliases":[]},{"name":"Charlotte Compote","rarity":63,"aliases":[]},{"name":"Charlotte Cracker","rarity":82,"aliases":[]},{"name":"Charlotte Daifuku","rarity":63,"aliases":[]},{"name":"Charlotte Galette","rarity":63,"aliases":[]},{"name":"Charlotte Katakuri","rarity":82,"aliases":[]},{"name":"Charlotte Mont-d'Or","rarity":63,"aliases":[]},{"name":"Charlotte Moscato","rarity":63,"aliases":[]},{"name":"Charlotte Opera","rarity":63,"aliases":[]},{"name":"Charlotte Oven","rarity":63,"aliases":[]},{"name":"Charlotte Perospero","rarity":63,"aliases":[]},{"name":"Charlotte Smoothie","rarity":63,"aliases":[]},{"name":"Charlotte Snack","rarity":63,"aliases":[]},{"name":"Cheetu","rarity":65,"aliases":[]},{"name":"Chi-Chi","rarity":48,"aliases":[]},{"name":"Chiharu Shiba","rarity":82,"aliases":[]},{"name":"Chopper","rarity":82,"aliases":[]},{"name":"Choso","rarity":65,"aliases":[]},{"name":"Choze","rarity":67,"aliases":[]},{"name":"Chrollo Lucilfer","rarity":65,"aliases":[]},{"name":"Chu","rarity":82,"aliases":["Chuu"]},{"name":"Cocytus","rarity":82,"aliases":[]},{"name":"Colt","rarity":65,"aliases":[]},{"name":"Coribou","rarity":63,"aliases":[]},{"name":"Cosmo Imai","rarity":82,"aliases":[]},{"name":"Crocodile","rarity":82,"aliases":[]},{"name":"Cu Chulainn","rarity":82,"aliases":["Lancer"]},{"name":"Dabi","rarity":68,"aliases":[]},{"name":"Dagon","rarity":65,"aliases":[]},{"name":"Daki","rarity":82,"aliases":[]},{"name":"Dante Zogratis","rarity":82,"aliases":[]},{"name":"Darkshine","rarity":67,"aliases":[]},{"name":"Deep Sea King","rarity":67,"aliases":[]},{"name":"Dellinger","rarity":63,"aliases":[]},{"name":"Demiurge","rarity":82,"aliases":[]},{"name":"Diablo","rarity":82,"aliases":[]},{"name":"Diamante","rarity":63,"aliases":[]},{"name":"Diane","rarity":30,"aliases":[]},{"name":"Dio Brando","rarity":30,"aliases":["DIO"]},{"name":"Doberman","rarity":63,"aliases":[]},{"name":"Doma","rarity":82,"aliases":[]},{"name":"Don Chinjao","rarity":82,"aliases":[]},{"name":"Don Krieg","rarity":63,"aliases":[]},{"name":"Donquixote Doflamingo","rarity":82,"aliases":[]},{"name":"Donquixote Rosinante","rarity":63,"aliases":[]},{"name":"Doppo Orochi","rarity":82,"aliases":[]},{"name":"Dorian","rarity":82,"aliases":[]},{"name":"Dorry","rarity":82,"aliases":[]},{"name":"Edgeshot","rarity":68,"aliases":[]},{"name":"Edward Newgate","rarity":30,"aliases":["Whitebeard"]},{"name":"Eijiro Kirishima","rarity":30,"aliases":["Kirishima"]},{"name":"Elder Centipede","rarity":67,"aliases":[]},{"name":"Elfman Strauss","rarity":82,"aliases":[]},{"name":"Elizabeth Liones","rarity":82,"aliases":[]},{"name":"Elsa Granhiert","rarity":82,"aliases":[]},{"name":"Endeavor","rarity":68,"aliases":[]},{"name":"Enel","rarity":82,"aliases":[]},{"name":"Envy","rarity":82,"aliases":[]},{"name":"Eraser Head","rarity":68,"aliases":[]},{"name":"Eren Yeager","rarity":82,"aliases":[]},{"name":"Erza Scarlet","rarity":82,"aliases":[]},{"name":"Escanor","rarity":30,"aliases":[]},{"name":"Esidisi","rarity":82,"aliases":[]},{"name":"Estarossa","rarity":82,"aliases":[]},{"name":"Eustass Kid","rarity":82,"aliases":[]},{"name":"Falco Grice","rarity":82,"aliases":[]},{"name":"Fat Gum","rarity":82,"aliases":["Taishiro Toyomitsu"]},{"name":"Feitan Portor","rarity":65,"aliases":[]},{"name":"Fisher Tiger","rarity":63,"aliases":[]},{"name":"Flashy Flash","rarity":67,"aliases":[]},{"name":"Flutter","rarity":65,"aliases":[]},{"name":"Franklin Bordeau","rarity":65,"aliases":[]},{"name":"Franky","rarity":30,"aliases":[]},{"name":"Frieza","rarity":10,"aliases":["Freeza"]},{"name":"Fuegoleon Vermillion","rarity":82,"aliases":[]},{"name":"Fuhrer Ugly","rarity":67,"aliases":[]},{"name":"Fumikage Tokoyami","rarity":68,"aliases":[]},{"name":"Future Trunks","rarity":48,"aliases":[]},{"name":"Gaara","rarity":30,"aliases":[]},{"name":"Gaia","rarity":82,"aliases":[]},{"name":"Gajeel Redfox","rarity":82,"aliases":[]},{"name":"Gang Orca","rarity":68,"aliases":[]},{"name":"Gaolang Wongsawat","rarity":82,"aliases":[]},{"name":"Garfiel Tinsel","rarity":82,"aliases":[]},{"name":"Garou","rarity":30,"aliases":[]},{"name":"Garp","rarity":30,"aliases":["Monkey D. Garp"]},{"name":"Gawain","rarity":82,"aliases":[]},{"name":"Gazef Stronoff","rarity":82,"aliases":[]},{"name":"Gazel Dwargo","rarity":82,"aliases":[]},{"name":"Geld","rarity":82,"aliases":[]},{"name":"Genos","rarity":30,"aliases":[]},{"name":"Genryusai Yamamoto","rarity":82,"aliases":[]},{"name":"Genthru","rarity":65,"aliases":[]},{"name":"Gerd","rarity":63,"aliases":[]},{"name":"Gigantomachia","rarity":68,"aliases":[]},{"name":"Gildarts Clive","rarity":82,"aliases":[]},{"name":"Gilgamesh","rarity":82,"aliases":[]},{"name":"Giyu Tomioka","rarity":82,"aliases":[]},{"name":"Gladius","rarity":63,"aliases":[]},{"name":"Gluttony","rarity":82,"aliases":[]},{"name":"Gohan","rarity":28,"aliases":["Son Gohan"]},{"name":"Goki Shibukawa","rarity":82,"aliases":["Gouki Shibukawa"]},{"name":"Goku","rarity":10,"aliases":["Son Goku"]},{"name":"Goku Black","rarity":65,"aliases":[]},{"name":"Goldberg","rarity":63,"aliases":[]},{"name":"Golden Sperm","rarity":67,"aliases":[]},{"name":"Gon Freecss","rarity":82,"aliases":[]},{"name":"Goreinu","rarity":65,"aliases":[]},{"name":"Goten","rarity":48,"aliases":[]},{"name":"Gotoh","rarity":65,"aliases":[]},{"name":"Gouketsu","rarity":67,"aliases":[]},{"name":"Gowther","rarity":82,"aliases":[]},{"name":"Gran Torino","rarity":82,"aliases":["Sorahiko Torino"]},{"name":"Gray Fullbuster","rarity":82,"aliases":[]},{"name":"Greed","rarity":82,"aliases":[]},{"name":"Grimmjow Jaegerjaquez","rarity":82,"aliases":[]},{"name":"Groribas","rarity":67,"aliases":[]},{"name":"Gyomei Himejima","rarity":30,"aliases":[]},{"name":"Gyutaro","rarity":82,"aliases":[]},{"name":"Hack","rarity":82,"aliases":[]},{"name":"Hajime Kashimo","rarity":65,"aliases":[]},{"name":"Hajrudin","rarity":63,"aliases":[]},{"name":"Hakurou","rarity":82,"aliases":[]},{"name":"Hanabi Hyuga","rarity":65,"aliases":[]},{"name":"Hanami","rarity":65,"aliases":[]},{"name":"Han Daewi","rarity":82,"aliases":["Daewi Han"]},{"name":"Hantengu","rarity":82,"aliases":[]},{"name":"Hanzo","rarity":65,"aliases":[]},{"name":"Haruo Kono","rarity":82,"aliases":[]},{"name":"Hashirama Senju","rarity":82,"aliases":[]},{"name":"Hatchan","rarity":63,"aliases":[]},{"name":"Hatsumi Sen","rarity":82,"aliases":[]},{"name":"Hawk Mama","rarity":82,"aliases":[]},{"name":"Hayato Furinji","rarity":82,"aliases":[]},{"name":"Helmeppo","rarity":63,"aliases":[]},{"name":"Heracles","rarity":82,"aliases":[]},{"name":"Hiashi Hyuga","rarity":65,"aliases":[]},{"name":"Hidan","rarity":82,"aliases":[]},{"name":"Hiei","rarity":82,"aliases":[]},{"name":"High-End Nomu","rarity":68,"aliases":[]},{"name":"Himiko Toga","rarity":68,"aliases":[]},{"name":"Hinata Hyuga","rarity":65,"aliases":["Hinata Hyuuga"]},{"name":"Hisoka Morow","rarity":65,"aliases":[]},{"name":"Hit","rarity":48,"aliases":[]},{"name":"Hody Jones","rarity":63,"aliases":[]},{"name":"Ichigo Kurosaki","rarity":82,"aliases":[]},{"name":"Ideo","rarity":63,"aliases":[]},{"name":"Ikalgo","rarity":65,"aliases":[]},{"name":"Ikkaku Madarame","rarity":82,"aliases":[]},{"name":"Illumi Zoldyck","rarity":65,"aliases":[]},{"name":"Inosuke Hashibira","rarity":82,"aliases":[]},{"name":"Inumaki Toge","rarity":65,"aliases":[]},{"name":"Inuyasha","rarity":82,"aliases":[]},{"name":"Iskandar","rarity":82,"aliases":[]},{"name":"Issho","rarity":63,"aliases":[]},{"name":"Itsuka Kendo","rarity":68,"aliases":[]},{"name":"Izuku Midoriya","rarity":10,"aliases":["Deku"]},{"name":"Jack","rarity":82,"aliases":[]},{"name":"Jack Hanma","rarity":82,"aliases":[]},{"name":"Jakotsu","rarity":82,"aliases":[]},{"name":"Jaku Kaioh","rarity":82,"aliases":[]},{"name":"Jarul","rarity":63,"aliases":[]},{"name":"Jellal Fernandes","rarity":82,"aliases":[]},{"name":"Jewelry Bonney","rarity":63,"aliases":[]},{"name":"Jin","rarity":82,"aliases":[]},{"name":"Jinbe","rarity":30,"aliases":["Jimbei"]},{"name":"Jin Mori","rarity":82,"aliases":["Mori Jin"]},{"name":"Jiraiya","rarity":82,"aliases":[]},{"name":"Jiren","rarity":30,"aliases":[]},{"name":"Jogo","rarity":65,"aliases":[]},{"name":"Jonathan Joestar","rarity":82,"aliases":[]},{"name":"Jorul","rarity":63,"aliases":[]},{"name":"Julius Juukulius","rarity":82,"aliases":[]},{"name":"Julius Reinhold","rarity":82,"aliases":[]},{"name":"Jun Guevara","rarity":82,"aliases":["Jun Gebaru"]},{"name":"Jun Sekibayashi","rarity":82,"aliases":[]},{"name":"Juvia Lockser","rarity":82,"aliases":[]},{"name":"Kaguya Otsutsuki","rarity":82,"aliases":["Ootsutsuki Kaguya"]},{"name":"Kai Chisaki","rarity":68,"aliases":[]},{"name":"Kaido","rarity":30,"aliases":["Kaidou"]},{"name":"Kakashi Hatake","rarity":82,"aliases":[]},{"name":"Kaku","rarity":82,"aliases":[]},{"name":"Kaku Kaioh","rarity":82,"aliases":[]},{"name":"Kakuzu","rarity":82,"aliases":[]},{"name":"Kale","rarity":65,"aliases":[]},{"name":"Kalluto Zoldyck","rarity":65,"aliases":[]},{"name":"Kamui Woods","rarity":68,"aliases":[]},{"name":"Kaneda Suekichi","rarity":82,"aliases":[]},{"name":"Kang Manseok","rarity":82,"aliases":[]},{"name":"Kaoru Hanayama","rarity":82,"aliases":[]},{"name":"Karate Island King","rarity":63,"aliases":[]},{"name":"Karna","rarity":82,"aliases":[]},{"name":"Kars","rarity":30,"aliases":[]},{"name":"Kashii","rarity":63,"aliases":[]},{"name":"Kastro","rarity":82,"aliases":[]},{"name":"Katsuki Bakugo","rarity":82,"aliases":["Bakugou"]},{"name":"Katsumi Orochi","rarity":82,"aliases":[]},{"name":"Kazuma Kuwabara","rarity":82,"aliases":[]},{"name":"Kenichi Shirahama","rarity":82,"aliases":[]},{"name":"Kenjaku","rarity":65,"aliases":[]},{"name":"Kenny Ackerman","rarity":82,"aliases":[]},{"name":"Kenpachi Zaraki","rarity":25,"aliases":[]},{"name":"Kensei Ma","rarity":82,"aliases":[]},{"name":"Kensei Muguruma","rarity":82,"aliases":[]},{"name":"Kento Nanami","rarity":65,"aliases":[]},{"name":"Kiba Inuzuka","rarity":65,"aliases":[]},{"name":"Kikyo Zoldyck","rarity":65,"aliases":[]},{"name":"Killer","rarity":82,"aliases":[]},{"name":"Killer Bee","rarity":82,"aliases":[]},{"name":"Killua Zoldyck","rarity":82,"aliases":[]},{"name":"King","rarity":82,"aliases":["Alber"]},{"name":"King Bradley","rarity":82,"aliases":[]},{"name":"Kinji Hakari","rarity":65,"aliases":[]},{"name":"Kiozan Takeru","rarity":82,"aliases":[]},{"name":"Kirara","rarity":82,"aliases":[]},{"name":"Kisame Hoshigaki","rarity":82,"aliases":[]},{"name":"Knuckle Bine","rarity":82,"aliases":[]},{"name":"Knuckleduster","rarity":82,"aliases":[]},{"name":"Koala","rarity":82,"aliases":[]},{"name":"Koby","rarity":82,"aliases":[]},{"name":"Koga","rarity":82,"aliases":["Kouga"]},{"name":"Kokushibo","rarity":82,"aliases":[]},{"name":"Komamura Sajin","rarity":82,"aliases":[]},{"name":"Krillin","rarity":28,"aliases":["Kuririn"]},{"name":"Kurapika","rarity":65,"aliases":[]},{"name":"Kuro","rarity":63,"aliases":[]},{"name":"Kuroki Gensai","rarity":82,"aliases":[]},{"name":"Kuroobi","rarity":63,"aliases":[]},{"name":"Kuzan","rarity":82,"aliases":["Aokiji"]},{"name":"Kyojuro Rengoku","rarity":82,"aliases":[]},{"name":"Lancelot","rarity":82,"aliases":[]},{"name":"Lan Fan","rarity":82,"aliases":[]},{"name":"Lao G","rarity":82,"aliases":[]},{"name":"Lara Tybur","rarity":82,"aliases":[]},{"name":"Laxus Dreyar","rarity":82,"aliases":[]},{"name":"Leol","rarity":65,"aliases":[]},{"name":"Leorio Paradinight","rarity":65,"aliases":[]},{"name":"Levi Ackerman","rarity":30,"aliases":[]},{"name":"Licht","rarity":82,"aliases":[]},{"name":"Liebe","rarity":82,"aliases":[]},{"name":"Ling Yao","rarity":82,"aliases":[]},{"name":"Luck Voltia","rarity":82,"aliases":[]},{"name":"Lupusregina Beta","rarity":82,"aliases":[]},{"name":"Machi Komacine","rarity":65,"aliases":[]},{"name":"Machvise","rarity":63,"aliases":[]},{"name":"Madara Uchiha","rarity":82,"aliases":[]},{"name":"Mael","rarity":82,"aliases":[]},{"name":"Magna Swing","rarity":82,"aliases":[]},{"name":"Mahito","rarity":65,"aliases":[]},{"name":"Majin Buu","rarity":30,"aliases":[]},{"name":"Makarov Dreyar","rarity":82,"aliases":[]},{"name":"Maki Zenin","rarity":30,"aliases":[]},{"name":"Marco","rarity":82,"aliases":[]},{"name":"Mare Bello Fiore","rarity":82,"aliases":[]},{"name":"Mashirao Ojiro","rarity":82,"aliases":["Tailman"]},{"name":"Mashiro Kuna","rarity":82,"aliases":[]},{"name":"Master Roshi","rarity":28,"aliases":["Kame Sennin"]},{"name":"Mechamaru","rarity":65,"aliases":[]},{"name":"Mei Mei","rarity":65,"aliases":[]},{"name":"Melegor","rarity":65,"aliases":[]},{"name":"Meliodas","rarity":30,"aliases":[]},{"name":"Melzargard","rarity":67,"aliases":[]},{"name":"Menchi","rarity":65,"aliases":[]},{"name":"Menthuthuyoupi","rarity":65,"aliases":[]},{"name":"Mereoleona Vermillion","rarity":82,"aliases":[]},{"name":"Merlin","rarity":82,"aliases":[]},{"name":"Meruem","rarity":30,"aliases":[]},{"name":"Metal Bat","rarity":30,"aliases":[]},{"name":"Metal Lee","rarity":65,"aliases":[]},{"name":"Mezo Shoji","rarity":68,"aliases":[]},{"name":"Might Duy","rarity":82,"aliases":["Might Dai"]},{"name":"Might Guy","rarity":30,"aliases":["Maito Gai"]},{"name":"Mikasa Ackerman","rarity":30,"aliases":[]},{"name":"Mikazuchi Rei","rarity":82,"aliases":[]},{"name":"Milim Nava","rarity":82,"aliases":[]},{"name":"Mina Ashido","rarity":68,"aliases":[]},{"name":"Minato Namikaze","rarity":82,"aliases":[]},{"name":"Mirajane Strauss","rarity":82,"aliases":[]},{"name":"Mirio Togata","rarity":82,"aliases":["Lemillion"]},{"name":"Mirko","rarity":30,"aliases":["Rumi Usagiyama"]},{"name":"Mitsuri Kanroji","rarity":30,"aliases":[]},{"name":"Miu Furinji","rarity":82,"aliases":[]},{"name":"Mohammad Alai Jr.","rarity":82,"aliases":[]},{"name":"Mokichi Robinson","rarity":82,"aliases":[]},{"name":"Momonga","rarity":63,"aliases":[]},{"name":"Monkey D. Luffy","rarity":10,"aliases":["Luffy"]},{"name":"Mordred","rarity":82,"aliases":[]},{"name":"Morel Mackernasey","rarity":65,"aliases":[]},{"name":"Mosquito Girl","rarity":67,"aliases":[]},{"name":"Mt. Lady","rarity":68,"aliases":[]},{"name":"Muichiro Tokito","rarity":82,"aliases":[]},{"name":"Muscular","rarity":82,"aliases":[]},{"name":"Muteba Gizenga","rarity":82,"aliases":[]},{"name":"Muzan Kibutsuji","rarity":82,"aliases":[]},{"name":"Nacht Faust","rarity":82,"aliases":[]},{"name":"Nana Shimura","rarity":82,"aliases":[]},{"name":"Naobito Zenin","rarity":82,"aliases":[]},{"name":"Nappa","rarity":65,"aliases":[]},{"name":"Naraku","rarity":82,"aliases":[]},{"name":"Naruto Uzumaki","rarity":10,"aliases":[]},{"name":"Natsu Dragneel","rarity":30,"aliases":["Natsu"]},{"name":"Natsu Tanimoto","rarity":82,"aliases":["Hermit"]},{"name":"Neferpitou","rarity":65,"aliases":[]},{"name":"Neji Hyuga","rarity":65,"aliases":["Neji Hyuuga"]},{"name":"Nejire Hado","rarity":68,"aliases":[]},{"name":"Netero","rarity":30,"aliases":["Isaac Netero"]},{"name":"Nezuko Kamado","rarity":82,"aliases":[]},{"name":"Nnoitra Gilga","rarity":82,"aliases":[]},{"name":"Nobunaga Hazama","rarity":65,"aliases":[]},{"name":"Noelle Silva","rarity":82,"aliases":[]},{"name":"Nomu","rarity":68,"aliases":[]},{"name":"Nyan","rarity":67,"aliases":[]},{"name":"Obito Uchiha","rarity":82,"aliases":[]},{"name":"Ochaco Uraraka","rarity":68,"aliases":[]},{"name":"Ohma Tokita","rarity":82,"aliases":["Tokita Ohma"]},{"name":"Oimo","rarity":63,"aliases":[]},{"name":"Onigumo","rarity":63,"aliases":[]},{"name":"Orochi","rarity":67,"aliases":[]},{"name":"Orochimaru","rarity":82,"aliases":[]},{"name":"Page One","rarity":63,"aliases":[]},{"name":"Palm Siberia","rarity":65,"aliases":[]},{"name":"Pan","rarity":48,"aliases":[]},{"name":"Panda","rarity":82,"aliases":[]},{"name":"Pandora's Actor","rarity":82,"aliases":[]},{"name":"Park Ilpyo","rarity":82,"aliases":["Ilpyo Park"]},{"name":"Phinks Magcub","rarity":82,"aliases":[]},{"name":"Pica","rarity":63,"aliases":[]},{"name":"Piccolo","rarity":28,"aliases":[]},{"name":"Pickle","rarity":82,"aliases":[]},{"name":"Pieck Finger","rarity":82,"aliases":[]},{"name":"Platinum Sperm","rarity":67,"aliases":[]},{"name":"Porco Galliard","rarity":82,"aliases":[]},{"name":"Psykos-Orochi","rarity":67,"aliases":[]},{"name":"Puri-Puri Prisoner","rarity":82,"aliases":[]},{"name":"Queen","rarity":82,"aliases":[]},{"name":"Raditz","rarity":65,"aliases":[]},{"name":"Raian Kure","rarity":82,"aliases":[]},{"name":"Ram","rarity":82,"aliases":[]},{"name":"Rammot","rarity":65,"aliases":[]},{"name":"Rando","rarity":82,"aliases":[]},{"name":"Ranga","rarity":82,"aliases":[]},{"name":"Rappa Kendo","rarity":82,"aliases":["Kendo Rappa"]},{"name":"Razor","rarity":65,"aliases":[]},{"name":"Redestro","rarity":68,"aliases":[]},{"name":"Reiner Braun","rarity":82,"aliases":[]},{"name":"Reinhard van Astrea","rarity":82,"aliases":[]},{"name":"Rem","rarity":30,"aliases":[]},{"name":"Renji Abarai","rarity":82,"aliases":[]},{"name":"Retsu Kaioh","rarity":82,"aliases":[]},{"name":"Rihito","rarity":82,"aliases":["Lihito"]},{"name":"Rikido Sato","rarity":68,"aliases":[]},{"name":"Rimuru Tempest","rarity":82,"aliases":[]},{"name":"Rinku","rarity":82,"aliases":[]},{"name":"Rob Lucci","rarity":82,"aliases":[]},{"name":"Rock Lee","rarity":30,"aliases":[]},{"name":"Rogue Cheney","rarity":82,"aliases":[]},{"name":"Roronoa Zoro","rarity":10,"aliases":[]},{"name":"Rui","rarity":82,"aliases":[]},{"name":"Rukia Kuchiki","rarity":82,"aliases":[]},{"name":"Ryomen Sukuna","rarity":82,"aliases":[]},{"name":"Ryu Ishigori","rarity":65,"aliases":[]},{"name":"Ryukou Yanagi","rarity":82,"aliases":[]},{"name":"Ryukyu","rarity":68,"aliases":[]},{"name":"Ryuto Asamiya","rarity":82,"aliases":["Odin"]},{"name":"Sabo","rarity":82,"aliases":[]},{"name":"Sage Centipede","rarity":67,"aliases":[]},{"name":"Sai","rarity":82,"aliases":[]},{"name":"Saitama","rarity":0,"aliases":[]},{"name":"Sakazuki","rarity":30,"aliases":["Akainu"]},{"name":"Sakura Haruno","rarity":65,"aliases":[]},{"name":"Sanemi Shinazugawa","rarity":82,"aliases":[]},{"name":"Sanji Vinsmoke","rarity":30,"aliases":["Sanji"]},{"name":"Santana","rarity":82,"aliases":[]},{"name":"Sasaki","rarity":63,"aliases":[]},{"name":"Sasuke Uchiha","rarity":82,"aliases":[]},{"name":"Satoru Gojo","rarity":82,"aliases":[]},{"name":"Scratchmen Apoo","rarity":63,"aliases":[]},{"name":"Sebas Tian","rarity":82,"aliases":[]},{"name":"Seishu Akoya","rarity":82,"aliases":["Akoya Seishu"]},{"name":"Sengoku","rarity":63,"aliases":[]},{"name":"Senor Pink","rarity":63,"aliases":[]},{"name":"Sensui Shinobu","rarity":82,"aliases":[]},{"name":"Sentomaru","rarity":82,"aliases":[]},{"name":"Sesshomaru","rarity":82,"aliases":[]},{"name":"Setsuna Kiryu","rarity":82,"aliases":[]},{"name":"Setsuna Tokage","rarity":68,"aliases":[]},{"name":"Shaiapouf","rarity":65,"aliases":[]},{"name":"Shalltear Bloodfallen","rarity":82,"aliases":[]},{"name":"Shanks","rarity":30,"aliases":[]},{"name":"Shion","rarity":30,"aliases":[]},{"name":"Shio Sakaki","rarity":82,"aliases":[]},{"name":"Shira","rarity":65,"aliases":[]},{"name":"Shizuku Murasaki","rarity":65,"aliases":[]},{"name":"Shogo Kitsukawa","rarity":82,"aliases":["Berserker"]},{"name":"Shoot McMahon","rarity":65,"aliases":[]},{"name":"Shoto Todoroki","rarity":68,"aliases":[]},{"name":"Siegfried","rarity":82,"aliases":[]},{"name":"Sikorsky","rarity":82,"aliases":[]},{"name":"Silva Zoldyck","rarity":82,"aliases":[]},{"name":"Sloth","rarity":82,"aliases":[]},{"name":"Smoker","rarity":82,"aliases":[]},{"name":"Soi Fon","rarity":82,"aliases":["Sui-Feng"]},{"name":"Sosuke Aizen","rarity":82,"aliases":[]},{"name":"Souei","rarity":82,"aliases":[]},{"name":"Spartacus","rarity":82,"aliases":[]},{"name":"Spec","rarity":82,"aliases":[]},{"name":"Speed-o'-Sound Sonic","rarity":82,"aliases":[]},{"name":"Spider Demon Father","rarity":82,"aliases":["Father Spider Demon"]},{"name":"Spinner","rarity":68,"aliases":[]},{"name":"Stain","rarity":68,"aliases":[]},{"name":"Stansen","rarity":63,"aliases":[]},{"name":"Sting Eucliffe","rarity":82,"aliases":[]},{"name":"Straizo","rarity":82,"aliases":[]},{"name":"Sub","rarity":65,"aliases":[]},{"name":"Suiryu","rarity":67,"aliases":[]},{"name":"Suiryu's mentor","rarity":67,"aliases":[]},{"name":"Superalloy Darkshine","rarity":82,"aliases":[]},{"name":"Surume","rarity":63,"aliases":[]},{"name":"Tamaki Amajiki","rarity":68,"aliases":[]},{"name":"Tanjiro Kamado","rarity":82,"aliases":[]},{"name":"Tanktop Black Hole","rarity":67,"aliases":[]},{"name":"Tanktop Master","rarity":82,"aliases":[]},{"name":"Tanktop Tiger","rarity":67,"aliases":[]},{"name":"Tashigi","rarity":63,"aliases":[]},{"name":"Tengen Uzui","rarity":82,"aliases":[]},{"name":"Tenya Iida","rarity":82,"aliases":["Ingenium"]},{"name":"Tetsutetsu Tetsutetsu","rarity":82,"aliases":[]},{"name":"Tien Shinhan","rarity":28,"aliases":["Tenshinhan"]},{"name":"Tobirama Senju","rarity":82,"aliases":[]},{"name":"Toguro Younger","rarity":82,"aliases":["Younger Toguro"]},{"name":"Toji Fushiguro","rarity":65,"aliases":[]},{"name":"Tomura Shigaraki","rarity":68,"aliases":[]},{"name":"Toppo","rarity":48,"aliases":[]},{"name":"Toshiro Hitsugaya","rarity":82,"aliases":[]},{"name":"Trafalgar Law","rarity":63,"aliases":[]},{"name":"Trebol","rarity":63,"aliases":[]},{"name":"Trunks","rarity":48,"aliases":[]},{"name":"Tsezguerra","rarity":65,"aliases":[]},{"name":"Tsunade","rarity":30,"aliases":[]},{"name":"Tsuru","rarity":63,"aliases":[]},{"name":"Tsuyu Asui","rarity":68,"aliases":[]},{"name":"Twice","rarity":68,"aliases":[]},{"name":"Ulquiorra Cifer","rarity":82,"aliases":[]},{"name":"Ulti","rarity":63,"aliases":[]},{"name":"Urouge","rarity":82,"aliases":[]},{"name":"Uub","rarity":48,"aliases":[]},{"name":"Uvogin","rarity":30,"aliases":[]},{"name":"Vaccine Man","rarity":67,"aliases":[]},{"name":"Vander Decken IX","rarity":63,"aliases":[]},{"name":"Vanica Zogratis","rarity":82,"aliases":[]},{"name":"Vegeta","rarity":10,"aliases":[]},{"name":"Veldora Tempest","rarity":82,"aliases":[]},{"name":"Vergo","rarity":63,"aliases":[]},{"name":"Vetto","rarity":82,"aliases":[]},{"name":"Videl","rarity":48,"aliases":[]},{"name":"Vlad King","rarity":68,"aliases":[]},{"name":"Wadatsumi","rarity":63,"aliases":[]},{"name":"Wakatsuki Takeshi","rarity":82,"aliases":["Takeshi Wakatsuki"]},{"name":"Wamuu","rarity":82,"aliases":[]},{"name":"Watchdog Man","rarity":67,"aliases":[]},{"name":"Welfin","rarity":65,"aliases":[]},{"name":"Wendy Marvell","rarity":82,"aliases":[]},{"name":"Whis","rarity":65,"aliases":[]},{"name":"Who's-Who","rarity":63,"aliases":[]},{"name":"Wilhelm van Astrea","rarity":82,"aliases":[]},{"name":"William Vangeance","rarity":82,"aliases":[]},{"name":"Wing","rarity":82,"aliases":[]},{"name":"X Drake","rarity":63,"aliases":[]},{"name":"Yamcha","rarity":28,"aliases":[]},{"name":"Yami Sukehiro","rarity":82,"aliases":[]},{"name":"Yammy Llargo","rarity":82,"aliases":[]},{"name":"Yasutora Sado","rarity":82,"aliases":["Chad"]},{"name":"Ymir","rarity":82,"aliases":[]},{"name":"Yoroizuka Saw Paing","rarity":82,"aliases":["Saw Paing"]},{"name":"Yoruichi Shihoin","rarity":55,"aliases":["Yoruichi Shihouin"]},{"name":"Yuji Itadori","rarity":30,"aliases":["Yuuji Itadori"]},{"name":"Yujiro Hanma","rarity":30,"aliases":["Yuujirou Hanma"]},{"name":"Yuki Tsukumo","rarity":65,"aliases":[]},{"name":"Yuno","rarity":82,"aliases":[]},{"name":"Yusuke Urameshi","rarity":82,"aliases":[]},{"name":"Yuta Okkotsu","rarity":65,"aliases":[]},{"name":"Zamasu","rarity":65,"aliases":[]},{"name":"Zaryusu Shasha","rarity":82,"aliases":[]},{"name":"Zazan","rarity":65,"aliases":[]},{"name":"Zeke Yeager","rarity":82,"aliases":[]},{"name":"Zeldris","rarity":82,"aliases":[]},{"name":"Zenitsu Agatsuma","rarity":82,"aliases":[]},{"name":"Zenon Zogratis","rarity":82,"aliases":[]},{"name":"Zeno Zoldyck","rarity":82,"aliases":[]},{"name":"Zeref Dragneel","rarity":82,"aliases":[]},{"name":"Zombieman","rarity":67,"aliases":[]},{"name":"Zushi","rarity":82,"aliases":[]},{"name":"Kenshiro","rarity":15,"aliases":[]},{"name":"Kagura","rarity":25,"aliases":[]},{"name":"Raoh","rarity":25,"aliases":[]},{"name":"Ryuko Matoi","rarity":35,"aliases":["Ryuko"]},{"name":"Power","rarity":40,"aliases":[]},{"name":"Denji","rarity":40,"aliases":[]},{"name":"Satsuki Kiryuin","rarity":40,"aliases":["Satsuki"]},{"name":"Yamato","rarity":40,"aliases":[]},{"name":"Tsukasa Shishio","rarity":40,"aliases":["Tsukasa"]}]},
 {"id":"timed-v4-descent-9-time-travel","anime":"mixed","category":"Any anime","text":"Name any anime where time travel is central to the story.","note":"Travelling through time drives the plot","since":"2026-11-28","descent":"title","conceptId":"nov28-time-travel","top":"Steins;Gate","answers":[{"name":"16bit Sensation: Another Layer","rarity":82,"aliases":[]},{"name":"7th Time Loop: The Villainess Enjoys a Carefree Life Married to Her Worst Enemy!","rarity":82,"aliases":[]},{"name":"A Returner's Magic Should Be Special","rarity":80,"aliases":[]},{"name":"A Time Machine for You","rarity":65,"aliases":[]},{"name":"Buddy Complex","rarity":82,"aliases":[]},{"name":"Buddy Complex: Into the Skies of Tomorrow","rarity":82,"aliases":[]},{"name":"Butlers: Chitose Momotose Monogatari","rarity":55,"aliases":[]},{"name":"Butlers: Chitose Momotose Monogatari OVA","rarity":55,"aliases":[]},{"name":"Charlotte","rarity":55,"aliases":[]},{"name":"Charlotte Special","rarity":55,"aliases":[]},{"name":"Doraemon","rarity":10,"aliases":["Doraemon (2005)"]},{"name":"Doraemon: Nobita and the Birth of Japan","rarity":65,"aliases":[]},{"name":"Doraemon: Nobita and the Birth of Japan 2016","rarity":55,"aliases":[]},{"name":"Doraemon: Nobita and the Island of Miracles","rarity":55,"aliases":[]},{"name":"Doraemon: Nobita and the Kingdom of Clouds","rarity":55,"aliases":[]},{"name":"Doraemon: Nobita and the New Steel Troops","rarity":55,"aliases":[]},{"name":"Doraemon: Nobita and the Steel Troops","rarity":55,"aliases":[]},{"name":"Doraemon: Nobita in the Wan-Nyan Spacetime Odyssey","rarity":55,"aliases":[]},{"name":"Doraemon: Nobita's Art World Tales","rarity":55,"aliases":[]},{"name":"Doraemon: Nobita's Chronicle of the Moon Exploration","rarity":55,"aliases":[]},{"name":"Doraemon: Nobita's Dinosaur","rarity":65,"aliases":[]},{"name":"Doraemon: Nobita's Drifts in the Universe","rarity":55,"aliases":[]},{"name":"Doraemon: Nobita's Earth Symphony","rarity":55,"aliases":[]},{"name":"Doraemon: Nobita's Great Adventure in the Antarctic Kachi Kochi","rarity":55,"aliases":[]},{"name":"Doraemon: Nobita's Great Adventure in the South Seas","rarity":55,"aliases":[]},{"name":"Doraemon: Nobita's Great Demon","rarity":55,"aliases":[]},{"name":"Doraemon: Nobita's Little Star Wars","rarity":55,"aliases":[]},{"name":"Doraemon: Nobita's Little Star Wars 2021","rarity":55,"aliases":[]},{"name":"Doraemon: Nobita's New Dinosaur","rarity":65,"aliases":[]},{"name":"Doraemon: Nobita's New Great Adventure into the Underworld","rarity":55,"aliases":[]},{"name":"Doraemon: Nobita's Parallel Visit to the West","rarity":55,"aliases":[]},{"name":"Doraemon: Nobita's Secret Gadget Museum","rarity":55,"aliases":[]},{"name":"Doraemon: Nobita's Sky Utopia","rarity":55,"aliases":[]},{"name":"Doraemon: Nobita's Three Visionary Swordsmen","rarity":55,"aliases":[]},{"name":"Doraemon: Nobita's Treasure Island","rarity":55,"aliases":[]},{"name":"Erased","rarity":15,"aliases":["Boku dake ga Inai Machi"]},{"name":"Fireworks","rarity":82,"aliases":["Uchiage Hanabi, Shita kara Miru ka? Yoko kara Miru ka?"]},{"name":"Gyakuten Ippatsuman","rarity":55,"aliases":["Time Bokan Series: Gyakuten Ippatsuman"]},{"name":"Haibara's Teenage New Game+","rarity":65,"aliases":[]},{"name":"Hello World","rarity":82,"aliases":[]},{"name":"Higurashi: When They Cry","rarity":30,"aliases":["Higurashi no Naku Koro ni","Higurashi"]},{"name":"Higurashi: When They Cry Gou","rarity":65,"aliases":[]},{"name":"Higurashi: When They Cry Kai","rarity":65,"aliases":[]},{"name":"Higurashi: When They Cry Sotsu","rarity":65,"aliases":[]},{"name":"I'll Become a Villainess Who Goes Down in History","rarity":80,"aliases":[]},{"name":"I'm the Villainess, So I'm Taming the Final Boss","rarity":80,"aliases":[]},{"name":"Inuyasha","rarity":30,"aliases":[]},{"name":"InuYasha: Affections Touching Across Time","rarity":55,"aliases":[]},{"name":"InuYasha: Fire on the Mystic Island","rarity":55,"aliases":[]},{"name":"InuYasha: Kanketsu-hen","rarity":55,"aliases":[]},{"name":"InuYasha: Swords of an Honorable Ruler","rarity":55,"aliases":[]},{"name":"InuYasha: The Castle Beyond the Looking Glass","rarity":55,"aliases":[]},{"name":"Inuyasha: The Final Act","rarity":53,"aliases":[]},{"name":"Island","rarity":55,"aliases":["Island (2018)"]},{"name":"Itadakiman","rarity":55,"aliases":["Time Bokan Series: Itadakiman"]},{"name":"Kaito Kiramekiman","rarity":55,"aliases":["Time Bokan Series: Kaito Kiramekiman"]},{"name":"Kamisama Hajimemashita: Kako-hen","rarity":65,"aliases":[]},{"name":"Kono Yo no Hate de Koi wo Utau Shoujo YU-NO","rarity":80,"aliases":["YU-NO: A Girl Who Chants Love at the Bound of This World"]},{"name":"Link Click","rarity":55,"aliases":[]},{"name":"Link Click: Bridon Arc","rarity":65,"aliases":[]},{"name":"Link Click Episode 5.5","rarity":55,"aliases":[]},{"name":"Link Click Memories","rarity":65,"aliases":[]},{"name":"Link Click: Premonition","rarity":55,"aliases":[]},{"name":"Link Click Season 2","rarity":55,"aliases":[]},{"name":"Link Click Season 3","rarity":65,"aliases":[]},{"name":"Link Click: Waypoint","rarity":65,"aliases":[]},{"name":"Link Click: Yingdu Chapter","rarity":55,"aliases":[]},{"name":"MAO","rarity":65,"aliases":["MAO (2026)"]},{"name":"Meiji Tokyo Renka","rarity":82,"aliases":[]},{"name":"Mirai","rarity":55,"aliases":["Mirai no Mirai","Mirai (2018)"]},{"name":"Natsu e no Tobira","rarity":55,"aliases":["Natsu e no Tobira (To Summer)"]},{"name":"Natsu no Arashi!","rarity":65,"aliases":[]},{"name":"Natsu no Arashi! Akinai-chuu","rarity":65,"aliases":[]},{"name":"New Saga","rarity":65,"aliases":[]},{"name":"Noein: To Your Other Self","rarity":55,"aliases":["Noein: Mou Hitori no Kimi e"]},{"name":"Norn9: Norn+Nonet","rarity":55,"aliases":[]},{"name":"Norn9: Norn+Nonet Recap","rarity":55,"aliases":[]},{"name":"Occult Academy","rarity":55,"aliases":["Seikimatsu Occult Gakuin","Occult Academy: Seikimatsu Occult Gakuin"]},{"name":"Orange","rarity":30,"aliases":[]},{"name":"Otasukeman","rarity":55,"aliases":["Time Bokan Series: Otasukeman"]},{"name":"Pokémon 4Ever: Celebi - Voice of the Forest","rarity":65,"aliases":[]},{"name":"Pokémon: Arceus and the Jewel of Life","rarity":65,"aliases":[]},{"name":"Puella Magi Madoka Magica","rarity":30,"aliases":["Madoka Magica","Madoka"]},{"name":"Puella Magi Madoka Magica the Movie Part 1: Beginnings","rarity":65,"aliases":[]},{"name":"Puella Magi Madoka Magica the Movie Part 2: Eternal","rarity":65,"aliases":[]},{"name":"Punch Line","rarity":82,"aliases":[]},{"name":"Remake Our Life!","rarity":82,"aliases":["Bokutachi no Remake"]},{"name":"Revisions","rarity":82,"aliases":[]},{"name":"Rewrite","rarity":80,"aliases":[]},{"name":"Rewrite 2nd Season Moon and Terra","rarity":80,"aliases":[]},{"name":"Re:Zero Frozen Bonds","rarity":55,"aliases":[]},{"name":"Re:Zero Memory Snow","rarity":55,"aliases":[]},{"name":"Re:Zero Season 4","rarity":65,"aliases":[]},{"name":"Re:Zero - Starting Life in Another World","rarity":10,"aliases":["Re:Zero"]},{"name":"Re:Zero - Starting Life in Another World OVA","rarity":55,"aliases":[]},{"name":"Re:Zero - Starting Life in Another World Season 2","rarity":53,"aliases":[]},{"name":"Re:Zero - Starting Life in Another World Season 2 Part 2","rarity":53,"aliases":[]},{"name":"Re:Zero - Starting Life in Another World Season 3","rarity":53,"aliases":[]},{"name":"Re:Zero: The Prophecy of the Throne","rarity":55,"aliases":[]},{"name":"Ryuukyuu Timeline","rarity":65,"aliases":[]},{"name":"Ryuukyuu Timeline 2","rarity":65,"aliases":[]},{"name":"Sagrada Reset","rarity":82,"aliases":["Sakurada Reset"]},{"name":"Sengoku Collection","rarity":65,"aliases":[]},{"name":"Sengoku Otome: Momoiro Paradox","rarity":65,"aliases":[]},{"name":"Sentimental Death Loop","rarity":65,"aliases":[]},{"name":"Sora wa Akai Kawa no Hotori","rarity":65,"aliases":[]},{"name":"Stand by Me Doraemon","rarity":65,"aliases":[]},{"name":"Stand by Me Doraemon 2","rarity":65,"aliases":[]},{"name":"Star Detective Precure!","rarity":65,"aliases":[]},{"name":"Steins;Gate","rarity":0,"aliases":[]},{"name":"Steins;Gate 0","rarity":34,"aliases":[]},{"name":"Steins;Gate 0: Episode 23","rarity":55,"aliases":[]},{"name":"Steins;Gate 0 Specials","rarity":55,"aliases":[]},{"name":"Steins;Gate Episode 23","rarity":55,"aliases":[]},{"name":"Steins;Gate: Kyoukaimenjou no Missing Link","rarity":55,"aliases":[]},{"name":"Steins;Gate: Oukoubakko no Poriomania","rarity":55,"aliases":[]},{"name":"Steins;Gate: Soumei Eichi no Cognitive Computing","rarity":55,"aliases":[]},{"name":"Steins;Gate: The Movie - Load Region of Déjà Vu","rarity":34,"aliases":[]},{"name":"Summertime Rendering","rarity":30,"aliases":[]},{"name":"Takopi's Original Sin","rarity":82,"aliases":["Takopi no Genzai"]},{"name":"Tanetsumi no Uta","rarity":65,"aliases":[]},{"name":"Terminator Zero","rarity":65,"aliases":[]},{"name":"The Ambition of Oda Nobuna","rarity":65,"aliases":["Oda Nobuna no Yabou"]},{"name":"The Disappearance of Haruhi Suzumiya","rarity":40,"aliases":["Suzumiya Haruhi no Shoushitsu","Disappearance of Haruhi Suzumiya"]},{"name":"The Do-Over Damsel Conquers the Dragon Emperor","rarity":65,"aliases":[]},{"name":"The Girl Who Leapt Through Time","rarity":25,"aliases":["Toki wo Kakeru Shoujo"]},{"name":"The Great Sage Ryddel and the Hands of Time","rarity":65,"aliases":[]},{"name":"The Most Heretical Last Boss Queen","rarity":80,"aliases":[]},{"name":"The Regression of Great Sage Riddle","rarity":65,"aliases":[]},{"name":"Thermae Romae","rarity":65,"aliases":["Thermae Romae (2012)"]},{"name":"Thermae Romae Novae","rarity":65,"aliases":["Thermae Romae Novae (2022)"]},{"name":"Thermae Romae OVA","rarity":80,"aliases":[]},{"name":"The Tatami Time Machine Blues","rarity":53,"aliases":["Yojouhan Time Machine Blues"]},{"name":"The Tunnel to Summer, the Exit of Goodbyes","rarity":82,"aliases":[]},{"name":"Time Bokan","rarity":65,"aliases":[]},{"name":"Time Bokan 24","rarity":65,"aliases":[]},{"name":"Time Bokan: Royal Revival","rarity":55,"aliases":[]},{"name":"Time Bokan Series: Yattodetaman","rarity":55,"aliases":[]},{"name":"Time Bokan Series: Zenderman","rarity":55,"aliases":[]},{"name":"Time Bokan: The Villains' Strike Back","rarity":65,"aliases":[]},{"name":"Time Bokan: Time Travel Tondekeman!","rarity":55,"aliases":["Time Travel Tondekeman!"]},{"name":"Time Stranger","rarity":55,"aliases":["Toki no Tabibito: Time Stranger"]},{"name":"Time Travel Girl: Mari, Waka, and the 8 Scientists","rarity":65,"aliases":["Time Travel Shoujo"]},{"name":"Toki wa Meguru: Tokyo Station","rarity":55,"aliases":[]},{"name":"Tokyo Revengers","rarity":15,"aliases":[]},{"name":"Tokyo Revengers: Christmas Showdown","rarity":53,"aliases":[]},{"name":"Tokyo Revengers: Santen Sensou-hen","rarity":55,"aliases":[]},{"name":"Tokyo Revengers: Seiya Kessen-hen","rarity":55,"aliases":[]},{"name":"Tokyo Revengers: Tenjiku Arc","rarity":53,"aliases":[]},{"name":"Tokyo Revengers: Tenjiku-hen","rarity":55,"aliases":[]},{"name":"Tokyo Revengers: War of the Three Titans Arc","rarity":65,"aliases":[]},{"name":"T.P. Bon","rarity":82,"aliases":["Time Patrol Bon"]},{"name":"T.P. BON 1989 Special","rarity":80,"aliases":[]},{"name":"T.P. BON Movie","rarity":80,"aliases":[]},{"name":"T.P. Bon Season 2","rarity":82,"aliases":[]},{"name":"Turkey! Time to Strike","rarity":65,"aliases":[]},{"name":"Vivy: Fluorite Eye's Song","rarity":30,"aliases":[]},{"name":"Why Raeliana Ended Up at the Duke's Mansion","rarity":80,"aliases":[]},{"name":"Yashahime: Princess Half-Demon","rarity":53,"aliases":[]},{"name":"Yashahime: Princess Half-Demon Season 2","rarity":53,"aliases":[]},{"name":"Yatterman","rarity":55,"aliases":["Yatterman (1977)","Yatterman (2008)"]},{"name":"Yatterman Night","rarity":55,"aliases":[]},{"name":"Your Name","rarity":30,"aliases":["Kimi no Na wa."]},{"name":"YU-NO Special","rarity":80,"aliases":[]},{"name":"Zipang","rarity":65,"aliases":[]}]},
 {"id":"timed-v4-descent-9-robots-androids","anime":"mixed","category":"Any anime","text":"Name any anime character who is a robot or android.","note":"Robots, androids and other artificial beings","since":"2026-11-28","descent":"char","conceptId":"nov28-robots-androids","top":"Android 18","answers":[{"name":"11B","rarity":65,"aliases":[]},{"name":"21O","rarity":65,"aliases":["Operator 21O"]},{"name":"2B","rarity":30,"aliases":["YoRHa No.2 Type B"]},{"name":"4S","rarity":65,"aliases":[]},{"name":"6O","rarity":65,"aliases":["Operator 6O"]},{"name":"9S","rarity":30,"aliases":["YoRHa No.9 Type S"]},{"name":"A2","rarity":30,"aliases":["YoRHa Type A No.2"]},{"name":"Adam","rarity":65,"aliases":[]},{"name":"Aibi","rarity":74,"aliases":["Aibi (Time of Eve)"]},{"name":"Akiko","rarity":82,"aliases":[]},{"name":"Alpha Hatsuseno","rarity":82,"aliases":[]},{"name":"AnchoR","rarity":82,"aliases":[]},{"name":"Android 13","rarity":28,"aliases":[]},{"name":"Android 14","rarity":28,"aliases":[]},{"name":"Android 15","rarity":48,"aliases":[]},{"name":"Android 16","rarity":28,"aliases":[]},{"name":"Android 17","rarity":10,"aliases":["Lapis"]},{"name":"Android 18","rarity":0,"aliases":["Lazuli"]},{"name":"Android 19","rarity":28,"aliases":[]},{"name":"Android 20","rarity":28,"aliases":["Dr. Gero"]},{"name":"Android 8","rarity":28,"aliases":["Eighter"]},{"name":"Andy","rarity":82,"aliases":[]},{"name":"Antonio","rarity":82,"aliases":[]},{"name":"Arale Norimaki","rarity":20,"aliases":[]},{"name":"Arcbeetle","rarity":67,"aliases":[]},{"name":"Astraea","rarity":82,"aliases":[]},{"name":"Astro Boy","rarity":15,"aliases":["Atom"]},{"name":"Atlas","rarity":82,"aliases":[]},{"name":"Blackbeetle","rarity":67,"aliases":[]},{"name":"Bloodberry","rarity":82,"aliases":[]},{"name":"Braiking Boss","rarity":82,"aliases":[]},{"name":"Brando","rarity":65,"aliases":[]},{"name":"Brass","rarity":67,"aliases":["Brass (Medabots)"]},{"name":"Brau 1589","rarity":82,"aliases":[]},{"name":"Canti","rarity":75,"aliases":[]},{"name":"Caramel Man 001","rarity":67,"aliases":[]},{"name":"Caramel Man 002","rarity":67,"aliases":[]},{"name":"Caramel Man 003","rarity":67,"aliases":[]},{"name":"Caramel Man 004","rarity":67,"aliases":[]},{"name":"Caramel Man 005","rarity":67,"aliases":[]},{"name":"Casshern","rarity":82,"aliases":[]},{"name":"Cell","rarity":30,"aliases":[]},{"name":"Chaos","rarity":82,"aliases":[]},{"name":"Cherry","rarity":82,"aliases":[]},{"name":"Chi","rarity":30,"aliases":["Chii"]},{"name":"Chie","rarity":82,"aliases":[]},{"name":"Cobalt","rarity":82,"aliases":[]},{"name":"Commander White","rarity":65,"aliases":[]},{"name":"Constance","rarity":82,"aliases":[]},{"name":"Denkou","rarity":82,"aliases":[]},{"name":"Devola","rarity":65,"aliases":[]},{"name":"Dio","rarity":82,"aliases":[]},{"name":"Director Alpha Koumiishi","rarity":82,"aliases":[]},{"name":"Dita","rarity":82,"aliases":[]},{"name":"Doraemon","rarity":10,"aliases":[]},{"name":"Dorakus","rarity":67,"aliases":[]},{"name":"Dora-med III","rarity":65,"aliases":[]},{"name":"Dorami","rarity":53,"aliases":[]},{"name":"Dora-ni-kov","rarity":65,"aliases":[]},{"name":"Dora-rinho","rarity":65,"aliases":[]},{"name":"Dora-the-Kid","rarity":65,"aliases":[]},{"name":"Drossel von Flügel","rarity":82,"aliases":[]},{"name":"Elizabeth","rarity":74,"aliases":["Elizabeth (Vivy)"]},{"name":"El Matadora","rarity":65,"aliases":[]},{"name":"Engels","rarity":65,"aliases":[]},{"name":"Epsilon","rarity":82,"aliases":[]},{"name":"Estella","rarity":74,"aliases":["Estella (Vivy)"]},{"name":"Eve","rarity":65,"aliases":[]},{"name":"Fido","rarity":74,"aliases":["Fido (86)"]},{"name":"Flanders","rarity":82,"aliases":[]},{"name":"Flandre","rarity":82,"aliases":[]},{"name":"Francesca","rarity":82,"aliases":[]},{"name":"Freya","rarity":82,"aliases":[]},{"name":"Fuchikoma","rarity":82,"aliases":[]},{"name":"Gaburoon","rarity":82,"aliases":[]},{"name":"Gamma 1","rarity":48,"aliases":[]},{"name":"Gamma 2","rarity":48,"aliases":[]},{"name":"Gedächtnis","rarity":82,"aliases":[]},{"name":"Gesicht","rarity":65,"aliases":[]},{"name":"Giru","rarity":48,"aliases":["Gill"]},{"name":"God Emperor","rarity":67,"aliases":["God Emperor (Medabots)"]},{"name":"Grace","rarity":74,"aliases":["Grace (Vivy)"]},{"name":"Gre-chan","rarity":82,"aliases":[]},{"name":"Grenda-san","rarity":82,"aliases":[]},{"name":"Haro","rarity":82,"aliases":[]},{"name":"Helena","rarity":82,"aliases":[]},{"name":"Heracles","rarity":65,"aliases":[]},{"name":"Iggy","rarity":82,"aliases":[]},{"name":"Ikaros","rarity":30,"aliases":[]},{"name":"Isla","rarity":74,"aliases":["Isla (Plastic Memories)"]},{"name":"Jackass","rarity":65,"aliases":[]},{"name":"Kilobot","rarity":67,"aliases":[]},{"name":"Koji","rarity":82,"aliases":[]},{"name":"Kokone Takatsu","rarity":82,"aliases":[]},{"name":"Korosuke","rarity":82,"aliases":[]},{"name":"Kotoko","rarity":82,"aliases":[]},{"name":"Kouka","rarity":82,"aliases":[]},{"name":"Krosserdog","rarity":67,"aliases":[]},{"name":"Lacia","rarity":82,"aliases":[]},{"name":"Leda","rarity":82,"aliases":[]},{"name":"Lily","rarity":65,"aliases":[]},{"name":"Lime","rarity":82,"aliases":[]},{"name":"Logicoma","rarity":82,"aliases":[]},{"name":"Logikoma","rarity":75,"aliases":[]},{"name":"Luchs","rarity":82,"aliases":[]},{"name":"Lyuze","rarity":82,"aliases":[]},{"name":"Marcia","rarity":82,"aliases":[]},{"name":"Maruko Maruko","rarity":82,"aliases":[]},{"name":"Matsumoto","rarity":74,"aliases":["Matsumoto (Vivy)"]},{"name":"Mega-Emperor","rarity":67,"aliases":[]},{"name":"Metabee","rarity":67,"aliases":[]},{"name":"Methode","rarity":82,"aliases":[]},{"name":"Mini-Dora","rarity":53,"aliases":[]},{"name":"Mira Yurizaki","rarity":82,"aliases":[]},{"name":"Mont Blanc","rarity":65,"aliases":[]},{"name":"Neutranurse","rarity":67,"aliases":[]},{"name":"North No. 2","rarity":65,"aliases":[]},{"name":"Nymph","rarity":82,"aliases":[]},{"name":"Obotchaman","rarity":48,"aliases":[]},{"name":"Olivia","rarity":82,"aliases":[]},{"name":"Ophelia","rarity":74,"aliases":["Ophelia (Vivy)"]},{"name":"Ouji","rarity":82,"aliases":[]},{"name":"Panther","rarity":82,"aliases":[]},{"name":"Pascal","rarity":65,"aliases":[]},{"name":"Peppercat","rarity":67,"aliases":[]},{"name":"Pero","rarity":82,"aliases":[]},{"name":"Pino","rarity":82,"aliases":[]},{"name":"Pluto","rarity":82,"aliases":[]},{"name":"Pod 042","rarity":65,"aliases":[]},{"name":"Pod 153","rarity":65,"aliases":[]},{"name":"Popola","rarity":65,"aliases":[]},{"name":"QT","rarity":82,"aliases":[]},{"name":"R. Dorothy Wayneright","rarity":75,"aliases":[]},{"name":"Reg","rarity":82,"aliases":[]},{"name":"Rina","rarity":82,"aliases":[]},{"name":"Ringo","rarity":82,"aliases":[]},{"name":"Ritsu","rarity":82,"aliases":["Autonomously Thinking Fixed Artillery"]},{"name":"Robita","rarity":65,"aliases":["Robita (Phoenix)"]},{"name":"Rokusho","rarity":67,"aliases":[]},{"name":"RyuZU","rarity":82,"aliases":[]},{"name":"Sahad","rarity":65,"aliases":["Sahad (Pluto)"]},{"name":"Saikachis","rarity":67,"aliases":[]},{"name":"Saki","rarity":74,"aliases":["Saki (Plastic Memories)"]},{"name":"Sammy","rarity":74,"aliases":["Sammy (Time of Eve)"]},{"name":"Saturnus","rarity":82,"aliases":[]},{"name":"Sergeant Metallic","rarity":48,"aliases":["Major Metallitron"]},{"name":"Setoro","rarity":74,"aliases":["Setoro (Time of Eve)"]},{"name":"Sherry","rarity":82,"aliases":[]},{"name":"Shion Ashimori","rarity":82,"aliases":[]},{"name":"Snowdrop","rarity":82,"aliases":[]},{"name":"Sora","rarity":74,"aliases":["Sora (Plastic Memories)"]},{"name":"Sumilidon","rarity":67,"aliases":[]},{"name":"Sumomo","rarity":82,"aliases":["Plum"]},{"name":"Super Android 17","rarity":48,"aliases":[]},{"name":"Tachikoma","rarity":30,"aliases":["Tachikomas"]},{"name":"Tex","rarity":74,"aliases":["Tex (Time of Eve)"]},{"name":"The Puppet Master","rarity":82,"aliases":["Project 2501"]},{"name":"Tigris","rarity":82,"aliases":[]},{"name":"Tima","rarity":82,"aliases":[]},{"name":"Uchikoma","rarity":82,"aliases":[]},{"name":"Uran","rarity":65,"aliases":["Uran (Astro Boy)"]},{"name":"Vivy","rarity":30,"aliases":["Diva"]},{"name":"Wang Dora","rarity":65,"aliases":[]},{"name":"Warbandit","rarity":67,"aliases":[]},{"name":"Yuzuki","rarity":82,"aliases":[]},{"name":"Zack","rarity":74,"aliases":["Zack (Plastic Memories)"]},{"name":"Z-chan","rarity":82,"aliases":[]},{"name":"Zima","rarity":82,"aliases":[]},{"name":"Genos","rarity":15,"aliases":[]},{"name":"Franky","rarity":30,"aliases":[]},{"name":"Motoko Kusanagi","rarity":30,"aliases":["Motoko","Major Kusanagi"]},{"name":"Bartholomew Kuma","rarity":35,"aliases":["Kuma"]},{"name":"Mechamaru","rarity":35,"aliases":["Kokichi Muta"]},{"name":"Metal Knight","rarity":40,"aliases":[]},{"name":"Alita","rarity":40,"aliases":["Gally"]},{"name":"Mazinger Z","rarity":40,"aliases":[]},{"name":"Mega Man","rarity":40,"aliases":["Rockman"]},{"name":"Roboco","rarity":40,"aliases":[]},{"name":"Batou","rarity":30,"aliases":[]},{"name":"Tetsujin 28","rarity":45,"aliases":["Gigantor"]},{"name":"Giant Robo","rarity":45,"aliases":[]},{"name":"Drive Knight","rarity":45,"aliases":[]},{"name":"Atri","rarity":45,"aliases":[]},{"name":"Chachamaru Karakuri","rarity":50,"aliases":["Chachamaru"]},{"name":"Mechazawa","rarity":50,"aliases":[]},{"name":"Pacifista","rarity":50,"aliases":[]}]},
]);
// BEGIN NOV28 ANSWER EXPANSION
// Source-linked November 28 additions; prior question objects and scores are unchanged.
{const q=questions.find(x=>x.id==="timed-v4-descent-9-fantasy-world");if(!q)throw Error("Missing November 28 question");
 q.answers.push({"name": "Mushoku Tensei: Jobless Reincarnation Cour 2", "rarity": 55, "aliases": ["Mushoku Tensei: Isekai Ittara Honki Dasu Part 2"]});
 q.answers.push({"name": "KONOSUBA -God's blessing on this wonderful world!- Legend of Crimson", "rarity": 55, "aliases": ["Kono Subarashii Sekai ni Shukufuku wo! Kurenai Densetsu"]});
 q.answers.push({"name": "The Eminence in Shadow Season 2", "rarity": 55, "aliases": ["Kage no Jitsuryokusha ni Naritakute! 2nd season"]});
 q.answers.push({"name": "Gate", "rarity": 55, "aliases": ["GATE: Jieitai Kanochi nite, Kaku Tatakaeri"]});
 q.answers.push({"name": "Mushoku Tensei: Jobless Reincarnation Season 3", "rarity": 55, "aliases": ["Mushoku Tensei III: Isekai Ittara Honki Dasu"]});
 q.answers.push({"name": "So I'm a Spider, So What?", "rarity": 55, "aliases": ["Kumo desu ga, Nani ka?"]});
 q.answers.push({"name": "That Time I Got Reincarnated as a Slime Season 4", "rarity": 55, "aliases": ["Tensei Shitara Slime Datta Ken 4th Season Part 1 & 2"]});
 q.answers.push({"name": "Seirei Gensouki: Spirit Chronicles", "rarity": 55, "aliases": ["Seirei Gensouki"]});
 q.answers.push({"name": "How a Realist Hero Rebuilt the Kingdom", "rarity": 55, "aliases": ["Genjitsu Shugi Yuusha no Oukoku Saikenki"]});
 q.answers.push({"name": "Arifureta: From Commonplace to World's Strongest Season 2", "rarity": 55, "aliases": ["Arifureta Shokugyou de Sekai Saikyou 2nd season"]});
 q.answers.push({"name": "DRIFTERS", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Trapped in a Dating Sim: The World of Otome Games Is Tough for Mobs", "rarity": 55, "aliases": ["Otomege Sekai wa Mob ni Kibishii Sekai desu"]});
 q.answers.push({"name": "KONOSUBA -God's blessing on this wonderful world!: God's Blessings On This Wonderful Choker!", "rarity": 55, "aliases": ["Kono Subarashii Sekai ni Shukufuku wo!: Kono Subarashii Choker ni Shukufuku wo!"]});
 q.answers.push({"name": "Gate 2", "rarity": 55, "aliases": ["GATE: Jieitai Kanochi nite, Kaku Tatakaeri Part 2"]});
 q.answers.push({"name": "TSUKIMICHI -Moonlit Fantasy- Season 2", "rarity": 55, "aliases": ["Tsuki ga Michibiku Isekai Douchuu 2nd Season"]});
 q.answers.push({"name": "Problem Children Are Coming From Another World, Aren't They?", "rarity": 55, "aliases": ["Mondaiji-tachi ga Isekai kara Kuru Sou desu yo?"]});
 q.answers.push({"name": "Isekai Quartet", "rarity": 55, "aliases": []});
 q.answers.push({"name": "That Time I Got Reincarnated as a Slime the Movie: Scarlet Bond", "rarity": 55, "aliases": ["Tensei Shitara Slime Datta Ken: Guren no Kizuna-hen"]});
 q.answers.push({"name": "Chillin' in Another World with Level 2 Super Cheat Powers", "rarity": 55, "aliases": ["Lv2 Kara Cheat datta Moto Yuusha Kouho no Mattari Isekai Life"]});
 q.answers.push({"name": "I'm Standing on a Million Lives", "rarity": 55, "aliases": ["100-man no Inochi no Ue ni Ore wa Tatteiru"]});
 q.answers.push({"name": "Black Summoner", "rarity": 55, "aliases": ["Kuro no Shoukanshi"]});
 q.answers.push({"name": "Failure Frame: I Became the Strongest and Annihilated Everything with Low-Level Spells", "rarity": 55, "aliases": ["Hazure Waku no [Joutai Ijou Skill] de Saikyou ni Natta Ore ga Subete wo Juurin Suru made"]});
 q.answers.push({"name": "The Water Magician", "rarity": 55, "aliases": ["Mizu Zokusei no Mahou Tsukai"]});
 q.answers.push({"name": "No Longer Allowed in Another World", "rarity": 55, "aliases": ["Isekai Shikkaku"]});
 q.answers.push({"name": "How a Realist Hero Rebuilt the Kingdom Part 2", "rarity": 55, "aliases": ["Genjitsu Shugi Yuusha no Oukoku Saikenki Part 2"]});
 q.answers.push({"name": "My Isekai Life: I Gained a Second Character Class and Became the Strongest Sage in the World!", "rarity": 55, "aliases": ["Tensei Kenja no Isekai Life: Daini no Shokugyou wo Ete, Sekai Saikyou ni Narimashita"]});
 q.answers.push({"name": "High School Prodigies Have It Easy Even In Another World", "rarity": 55, "aliases": ["Choujin Koukousei-tachi wa Isekai demo Yoyuu de Ikinuku you desu!"]});
 q.answers.push({"name": "That Time I Got Reincarnated as a Slime OAD", "rarity": 55, "aliases": ["Tensei Shitara Slime Datta Ken OVA"]});
 q.answers.push({"name": "Outbreak Company", "rarity": 55, "aliases": []});
 q.answers.push({"name": "My Instant Death Ability is Overpowered", "rarity": 55, "aliases": ["Sokushi Cheat ga Saikyou Sugite, Isekai no Yatsura ga Marude Aite ni Naranai n desu ga."]});
 q.answers.push({"name": "Sword Art Online EXTRA EDITION", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Demon Lord, Retry!", "rarity": 55, "aliases": ["Maou-sama, Retry!"]});
 q.answers.push({"name": "The Familiar of Zero: \"Rondo\" of Princesses", "rarity": 55, "aliases": ["Zero no Tsukaima: Princesses no Rondo"]});
 q.answers.push({"name": "Handyman Saitou in Another World", "rarity": 55, "aliases": ["Benriya Saitou-san, Isekai ni Iku"]});
 q.answers.push({"name": "Ascendance of a Bookworm Part 2", "rarity": 55, "aliases": ["Honzuki no Gekokujou: Shisho ni Naru Tame ni wa Shudan wo Erandeiraremasen 2nd Season"]});
 q.answers.push({"name": "Seirei Gensouki: Spirit Chronicles Season 2", "rarity": 55, "aliases": ["Seirei Gensouki 2"]});
 q.answers.push({"name": "ZENSHU", "rarity": 55, "aliases": ["Zenshuu."]});
 q.answers.push({"name": "Digimon: Digital Monsters", "rarity": 55, "aliases": ["Digimon Adventure"]});
 q.answers.push({"name": "Isekai Quartet 2", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Life With an Ordinary Guy Who Reincarnated Into a Total Fantasy Knockout", "rarity": 55, "aliases": ["Fantasy Bishoujo Juniku Oji-san to"]});
 q.answers.push({"name": "Suicide Squad ISEKAI", "rarity": 55, "aliases": ["Isekai Suicide Squad"]});
 q.answers.push({"name": "Kuma Kuma Kuma Bear", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Trapped in a Dating Sim: The World of Otome Games is Tough for Mobs Season 2", "rarity": 55, "aliases": ["Otomege Sekai wa Mob ni Kibishii Sekai desu 2"]});
 q.answers.push({"name": "HELL MODE: The Hardcore Gamer Dominates in Another World with Garbage Balancing", "rarity": 55, "aliases": ["Hell Mode: Yarikomi-zuki no Gamer wa Haisettei no Isekai de Musou Suru"]});
 q.answers.push({"name": "Kemono Michi: Rise Up", "rarity": 55, "aliases": ["Hataage! Kemono Michi"]});
 q.answers.push({"name": "Apocalypse Bringer Mynoghra: World Conquest Starts with the Civilization of Ruin", "rarity": 55, "aliases": ["Isekai Mokushiroku Mynoghra: Hametsu no Bunmei de Hajimeru Sekai Seifuku"]});
 q.answers.push({"name": "Farming Life in Another World 2", "rarity": 55, "aliases": ["Isekai Nonbiri Nouka 2"]});
 q.answers.push({"name": "I'm Standing on a Million Lives Season 2", "rarity": 55, "aliases": ["100-man no Inochi no Ue ni Ore wa Tatteiru 2nd Season"]});
 q.answers.push({"name": "A Wild Last Boss Appeared!", "rarity": 55, "aliases": ["Yasei no Last Boss ga Arawareta!"]});
 q.answers.push({"name": "The Daily Life of a Middle-Aged Online Shopper in Another World", "rarity": 55, "aliases": ["Arafou Otoko no Isekai Tsuuhan Seikatsu"]});
 q.answers.push({"name": "The Beginning After the End Season 2", "rarity": 55, "aliases": ["Saikyou no Ousama, Nidome no Jinsei wa Nani wo Suru? 2nd Season"]});
 q.answers.push({"name": "That Time I Got Reincarnated as a Slime the Movie: Tears of the Azure Sea", "rarity": 55, "aliases": ["Tensei Shitara Slime Datta Ken: Soukai no Namida-hen"]});
 q.answers.push({"name": "By the Grace of the Gods 2", "rarity": 55, "aliases": ["Kamitachi ni Hirowareta Otoko 2"]});
 q.answers.push({"name": "My One-Hit Kill Sister", "rarity": 55, "aliases": ["Isekai One Turn Kill Nee-san: Ane Douhan no Isekai Seikatsu Hajimemashita"]});
 q.answers.push({"name": "The Fruit of Evolution: Before I Knew It, My Life Had It Made Season 2", "rarity": 55, "aliases": ["Shin Shinka no Mi: Shiranai Uchi ni Kachigumi Jinsei"]});
 q.answers.push({"name": "She Professed Herself Pupil of the Wise Man", "rarity": 55, "aliases": ["Kenja no Deshi wo Nanoru Kenja"]});
 q.answers.push({"name": "A Journey Through Another World: Raising Kids While Adventuring", "rarity": 55, "aliases": ["Isekai Yururi Kikou: Kosodate Shinagara Boukensha Shimasu"]});
}
{const q=questions.find(x=>x.id==="timed-v4-descent-9-hats");if(!q)throw Error("Missing November 28 question");
 q.answers.push({"name": "Koharu Utatane", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Weather Report", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Yayoi Akikawa", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Kirin", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Elaina", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Schierke", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Yukari Sendo", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Marisa Kirisame", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Professor Hershel Layton", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Outlook III", "rarity": 55, "aliases": []});
}
{const q=questions.find(x=>x.id==="timed-v4-descent-9-martial-arts");if(!q)throw Error("Missing November 28 question");
 q.answers.push({"name": "Akane Tendou", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Mr. Satan", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Ling Yao", "rarity": 55, "aliases": []});
 q.answers.push({"name": "May Chang", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Shuuji Kurosu", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Sai Saici", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Domon Kasshu", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Ox-King", "rarity": 55, "aliases": []});
 q.answers.push({"name": "General Blue", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Aoshi Shinomori", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Kaoru Kamiya", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Sanosuke Sagara", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Hannya", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Misao Makimachi", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Catwoman", "rarity": 55, "aliases": []});
}
{const q=questions.find(x=>x.id==="timed-v4-descent-9-medical-professionals");if(!q)throw Error("Missing November 28 question");
 q.answers.push({"name": "Shouko Ieiri", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Vanitas", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Gorou Amemiya", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Johann Faust VIII", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Mari Kurokawa", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Robert Stewart", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Hana Inuzuka", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Megumi Takani", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Hou", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Hongou", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Tomoaki Araide", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Cee", "rarity": 55, "aliases": []});
}
{const q=questions.find(x=>x.id==="timed-v4-descent-9-robots-androids");if(!q)throw Error("Missing November 28 question");
 q.answers.push({"name": "CZ2128 Delta", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Emet", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Emerl", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Aiko", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Melfina", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Super 17", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Ex-Machina", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Proto", "rarity": 55, "aliases": []});
}
{const q=questions.find(x=>x.id==="timed-v4-descent-9-superhuman-strength");if(!q)throw Error("Missing November 28 question");
 q.answers.push({"name": "Kaname Kuran", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Alucard", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Seras Victoria", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Alexander Anderson", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Eric Brooks", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Maru", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Hank McCoy", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Ignia", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Mizore Shirayuki", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Moka Akashiya", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Saya Kisaragi", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Morgiana", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Miia", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Akira Fudo", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Tanjirou Kamado", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Marugori", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Sonic the Hedgehog", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Wolverine", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Omega Red", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Tsurara Shirayuki", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Mercphobia", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Oden Kozuki", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Stitch", "rarity": 55, "aliases": []});
}
{const q=questions.find(x=>x.id==="timed-v4-descent-9-time-travel");if(!q)throw Error("Missing November 28 question");
 q.answers.push({"name": "Rascal Does Not Dream of a Dreaming Girl", "rarity": 55, "aliases": ["Seishun Buta Yarou wa Yumemiru Shoujo no Yume wo Minai"]});
 q.answers.push({"name": "Ragna Crimson", "rarity": 55, "aliases": []});
 q.answers.push({"name": "Blast of Tempest", "rarity": 55, "aliases": ["Zetsuen no Tempest"]});
 q.answers.push({"name": "IRODUKU: The World in Colors", "rarity": 55, "aliases": ["Irozuku Sekai no Ashita kara"]});
 q.answers.push({"name": "When They Cry Kai", "rarity": 55, "aliases": ["Higurashi no Naku Koro ni Kai"]});
 q.answers.push({"name": "The Future Diary: Redial", "rarity": 55, "aliases": ["Mirai Nikki: Redial"]});
 q.answers.push({"name": "Steins;Gate 0: 23β -Divide by Zero-", "rarity": 55, "aliases": ["Steins;Gate: Kyoukaimenjou no Missing Link - Divide By Zero"]});
 q.answers.push({"name": "Fate/Grand Order Absolute Demonic Front: Babylonia", "rarity": 55, "aliases": ["Fate/Grand Order: Zettai Majuu Sensen Babylonia"]});
 q.answers.push({"name": "Fate/Grand Order: First Order", "rarity": 55, "aliases": []});
}
// END NOV28 ANSWER EXPANSION
// November 29 Descent #10: new questions written for this day, reviewed as prompts before answers were added.
questions.push(...[
 {"id":"timed-v4-descent-10-elderly","anime":"mixed","category":"Any anime","text":"Name any anime character who is elderly.","note":"Old age is part of who they are in the story","since":"2026-11-29","descent":"char","conceptId":"nov29-elderly","top":"Master Roshi","answers":[{"name":"Master Roshi","rarity":0,"aliases":["Muten Roshi","Kame-Sennin"]},{"name":"Isaac Netero","rarity":10,"aliases":["Netero"]},{"name":"Hiruzen Sarutobi","rarity":10,"aliases":["Hiruzen","Third Hokage"]},{"name":"Genryusai Shigekuni Yamamoto","rarity":10,"aliases":["Yamamoto","Head Captain Yamamoto"]},{"name":"Monkey D. Garp","rarity":28,"aliases":["Garp"]},{"name":"Silvers Rayleigh","rarity":28,"aliases":["Rayleigh"]},{"name":"Edward Newgate","rarity":28,"aliases":["Whitebeard"]},{"name":"Zeno Zoldyck","rarity":28,"aliases":["Zeno"]},{"name":"Chiyo Shuzenji","rarity":28,"aliases":["Recovery Girl"]},{"name":"Gran Torino","rarity":28,"aliases":["Sorahiko Torino"]},{"name":"Yubaba","rarity":28,"aliases":[]},{"name":"Joseph Joestar","rarity":28,"aliases":["Old Joseph"]},{"name":"Grandpa Gohan","rarity":30,"aliases":["Son Gohan (grandpa)"]},{"name":"Danzo Shimura","rarity":30,"aliases":["Danzo"]},{"name":"Onoki","rarity":30,"aliases":["Third Tsuchikage","Oonoki"]},{"name":"Chiyo","rarity":30,"aliases":["Granny Chiyo"]},{"name":"Dr. Kureha","rarity":30,"aliases":["Kureha"]},{"name":"Sengoku","rarity":30,"aliases":[]},{"name":"Pinako Rockbell","rarity":30,"aliases":["Pinako"]},{"name":"Genkai","rarity":30,"aliases":[]},{"name":"Kaede","rarity":30,"aliases":["Old Lady Kaede"]},{"name":"Sakonji Urokodaki","rarity":30,"aliases":["Urokodaki"]},{"name":"Jigoro Kuwajima","rarity":30,"aliases":["Kuwajima"]},{"name":"Professor Oak","rarity":30,"aliases":["Samuel Oak"]},{"name":"Dot Pixis","rarity":48,"aliases":["Pixis"]},{"name":"Zeniba","rarity":48,"aliases":[]},{"name":"Kamaji","rarity":48,"aliases":[]},{"name":"Witch of the Waste","rarity":48,"aliases":[]},{"name":"Totosai","rarity":48,"aliases":[]},{"name":"Heiter","rarity":48,"aliases":[]},{"name":"Turbo Granny","rarity":48,"aliases":[]},{"name":"Seiko Ayase","rarity":48,"aliases":[]},{"name":"Yoshinobu Gakuganji","rarity":48,"aliases":["Gakuganji"]},{"name":"Watari","rarity":48,"aliases":["Quillsh Wammy"]},{"name":"Fortuneteller Baba","rarity":48,"aliases":["Baba Uranai","Baba"]},{"name":"Dr. Gero","rarity":48,"aliases":["Gero"]},{"name":"Barragan Luisenbarn","rarity":48,"aliases":["Barragan"]},{"name":"Koharu Utatane","rarity":55,"aliases":["Koharu"]},{"name":"Homura Mitokado","rarity":55,"aliases":["Homura"]},{"name":"Hyogoro","rarity":55,"aliases":["Hyougoro"]},{"name":"Tenguyama Hitetsu","rarity":55,"aliases":["Hitetsu"]},{"name":"Kokoro","rarity":55,"aliases":[]},{"name":"Chojiro Sasakibe","rarity":55,"aliases":["Sasakibe"]},{"name":"Ichibe Hyosube","rarity":55,"aliases":["Ichibe"]},{"name":"Enya Geil","rarity":55,"aliases":["Enya the Hag"]},{"name":"Hantengu","rarity":55,"aliases":[]},{"name":"Maha Zoldyck","rarity":55,"aliases":["Maha"]},{"name":"Elder Kai","rarity":55,"aliases":["Old Kai"]},{"name":"Mifune","rarity":55,"aliases":[]},{"name":"Kaku Kaioh","rarity":55,"aliases":["Kaku Kaiou"]},{"name":"Darius Zackly","rarity":65,"aliases":["Zackly"]},{"name":"Ebizo","rarity":65,"aliases":[]},{"name":"Okkoto","rarity":65,"aliases":[]},{"name":"Yasufumi Nekomata","rarity":80,"aliases":["Nekomata"]},{"name":"Ikkei Ukai","rarity":80,"aliases":["Ukai (grandpa)"]},{"name":"Abe","rarity":80,"aliases":["Gon's grandmother"]}]},
 {"id":"timed-v4-descent-10-young-child","anime":"mixed","category":"Any anime","text":"Name any anime character who is a young child.","note":"12 or younger during the story","since":"2026-11-29","descent":"char","conceptId":"nov29-young-child","top":"Anya Forger","answers":[{"name":"Anya Forger","rarity":0,"aliases":["Anya"]},{"name":"Conan Edogawa","rarity":10,"aliases":["Conan"]},{"name":"Gon Freecss","rarity":10,"aliases":["Gon"]},{"name":"Killua Zoldyck","rarity":10,"aliases":["Killua"]},{"name":"Shinnosuke Nohara","rarity":10,"aliases":["Crayon Shin-chan","Shin-chan"]},{"name":"Chihiro Ogino","rarity":10,"aliases":["Chihiro","Sen"]},{"name":"Ash Ketchum","rarity":10,"aliases":["Ash","Satoshi"]},{"name":"Mei Kusakabe","rarity":28,"aliases":["Mei"]},{"name":"Satsuki Kusakabe","rarity":28,"aliases":["Satsuki"]},{"name":"Ponyo","rarity":28,"aliases":[]},{"name":"Eri","rarity":28,"aliases":[]},{"name":"Emma","rarity":28,"aliases":[]},{"name":"Norman","rarity":28,"aliases":[]},{"name":"Ray","rarity":28,"aliases":[]},{"name":"Yotsuba Koiwai","rarity":28,"aliases":["Yotsuba"]},{"name":"Naruto Uzumaki","rarity":28,"aliases":["Naruto"]},{"name":"Konohamaru Sarutobi","rarity":28,"aliases":["Konohamaru"]},{"name":"Gohan","rarity":28,"aliases":["Son Gohan","Kid Gohan"]},{"name":"Goten","rarity":28,"aliases":["Son Goten"]},{"name":"Kid Goku","rarity":28,"aliases":["Goku"]},{"name":"Nobita Nobi","rarity":28,"aliases":["Nobita"]},{"name":"Sakura Kinomoto","rarity":28,"aliases":["Cardcaptor Sakura"]},{"name":"Chibiusa","rarity":28,"aliases":["Rini","Chibi Usa"]},{"name":"Damian Desmond","rarity":30,"aliases":["Damian"]},{"name":"Becky Blackbell","rarity":30,"aliases":["Becky"]},{"name":"Riko","rarity":30,"aliases":[]},{"name":"Reg","rarity":30,"aliases":[]},{"name":"Misty","rarity":30,"aliases":["Kasumi"]},{"name":"Momoko Sakura","rarity":30,"aliases":["Chibi Maruko-chan","Maruko"]},{"name":"Ai Haibara","rarity":30,"aliases":["Haibara"]},{"name":"Ayumi Yoshida","rarity":48,"aliases":["Ayumi"]},{"name":"Genta Kojima","rarity":48,"aliases":["Genta"]},{"name":"Mitsuhiko Tsuburaya","rarity":48,"aliases":["Mitsuhiko"]},{"name":"Sosuke","rarity":48,"aliases":["Sousuke"]},{"name":"Setsuko","rarity":48,"aliases":[]},{"name":"Kota Izumi","rarity":48,"aliases":["Kota"]},{"name":"Alluka Zoldyck","rarity":48,"aliases":["Alluka"]},{"name":"Kalluto Zoldyck","rarity":48,"aliases":["Kalluto"]},{"name":"Yuzu Kurosaki","rarity":48,"aliases":["Yuzu"]},{"name":"Karin Kurosaki","rarity":48,"aliases":["Karin"]},{"name":"Momonosuke","rarity":48,"aliases":["Kozuki Momonosuke"]},{"name":"Tama","rarity":48,"aliases":[]},{"name":"Hina","rarity":48,"aliases":["Hinamatsuri"]},{"name":"Chiyo Mihama","rarity":48,"aliases":["Chiyo-chan"]},{"name":"Shizuka Minamoto","rarity":48,"aliases":["Shizuka"]},{"name":"Takeshi Goda","rarity":48,"aliases":["Gian"]},{"name":"Suneo Honekawa","rarity":48,"aliases":["Suneo"]},{"name":"Bonnie","rarity":48,"aliases":[]},{"name":"Max","rarity":48,"aliases":[]},{"name":"Tai Kamiya","rarity":48,"aliases":["Taichi Yagami","Tai"]},{"name":"Kari Kamiya","rarity":48,"aliases":["Hikari Yagami","Kari"]},{"name":"T.K. Takaishi","rarity":48,"aliases":["Takeru Takaishi","TK"]},{"name":"Syaoran Li","rarity":55,"aliases":["Syaoran","Li Syaoran"]},{"name":"Tomoyo Daidouji","rarity":55,"aliases":["Tomoyo"]},{"name":"Hotaru Tomoe","rarity":55,"aliases":["Sailor Saturn","Hotaru"]},{"name":"Rin Kaga","rarity":55,"aliases":[]},{"name":"Naru Kotoishi","rarity":55,"aliases":["Naru"]},{"name":"Tsumugi Inuzuka","rarity":55,"aliases":["Tsumugi"]},{"name":"Ame","rarity":55,"aliases":[]},{"name":"Yuki","rarity":55,"aliases":[]},{"name":"Gilda","rarity":55,"aliases":[]},{"name":"Don","rarity":55,"aliases":[]},{"name":"Jinta Hanakari","rarity":65,"aliases":["Jinta"]},{"name":"Ururu Tsumugiya","rarity":65,"aliases":["Ururu"]},{"name":"Kiriya Ubuyashiki","rarity":65,"aliases":["Kiriya"]},{"name":"Inari","rarity":65,"aliases":[]}]},
 {"id":"timed-v4-descent-10-europe","anime":"mixed","category":"Any anime","text":"Name any anime that takes place in Europe.","note":"Set mainly in a real European country, or a major arc happens there; fictional European-style worlds do not count","since":"2026-11-29","descent":"title","conceptId":"nov29-europe","top":"Vinland Saga","answers":[{"name":"Vinland Saga","rarity":0,"aliases":[]},{"name":"Black Butler","rarity":10,"aliases":["Kuroshitsuji"]},{"name":"Hellsing","rarity":10,"aliases":["Hellsing Ultimate"]},{"name":"JoJo's Bizarre Adventure","rarity":10,"aliases":["JoJo","Phantom Blood","Golden Wind","Battle Tendency","Vento Aureo"]},{"name":"Monster","rarity":10,"aliases":[]},{"name":"Hetalia: Axis Powers","rarity":28,"aliases":["Hetalia"]},{"name":"Yuri!!! on Ice","rarity":28,"aliases":["Yuri on Ice"]},{"name":"Porco Rosso","rarity":28,"aliases":[]},{"name":"Heidi, Girl of the Alps","rarity":28,"aliases":["Heidi"]},{"name":"The Ancient Magus' Bride","rarity":28,"aliases":["Mahoutsukai no Yome"]},{"name":"Moriarty the Patriot","rarity":28,"aliases":["Yuukoku no Moriarty"]},{"name":"The Case Study of Vanitas","rarity":28,"aliases":["Vanitas no Carte"]},{"name":"The Rose of Versailles","rarity":30,"aliases":["Versailles no Bara","Lady Oscar"]},{"name":"Gunslinger Girl","rarity":30,"aliases":[]},{"name":"Princess Principal","rarity":30,"aliases":[]},{"name":"Emma: A Victorian Romance","rarity":30,"aliases":["Emma"]},{"name":"Pluto","rarity":30,"aliases":[]},{"name":"A Dog of Flanders","rarity":48,"aliases":["Flanders no Inu"]},{"name":"Master Keaton","rarity":48,"aliases":[]},{"name":"Arte","rarity":48,"aliases":[]},{"name":"Ristorante Paradiso","rarity":48,"aliases":[]},{"name":"Lupin III: Part IV","rarity":48,"aliases":["Lupin III Part 4","Lupin the Third Part IV"]},{"name":"Thermae Romae","rarity":48,"aliases":[]},{"name":"Le Chevalier D'Eon","rarity":55,"aliases":[]},{"name":"Les Misérables: Shoujo Cosette","rarity":55,"aliases":["Les Miserables: Shoujo Cosette","Shoujo Cosette"]},{"name":"Requiem of the Rose King","rarity":55,"aliases":["Baraou no Souretsu"]},{"name":"Ronja, the Robber's Daughter","rarity":65,"aliases":["Sanzoku no Musume Ronja"]},{"name":"Nobody's Boy: Remi","rarity":65,"aliases":["Ie Naki Ko Remi"]}]},
 {"id":"timed-v4-descent-10-secret-identity","anime":"mixed","category":"Any anime","text":"Name any anime character with a secret identity or alter ego.","note":"A hidden second identity, codename persona or undercover role","since":"2026-11-29","descent":"char","conceptId":"nov29-secret-identity","top":"Light Yagami","answers":[{"name":"Light Yagami","rarity":0,"aliases":["Kira","Light"]},{"name":"Lelouch Lamperouge","rarity":10,"aliases":["Zero","Lelouch"]},{"name":"Loid Forger","rarity":10,"aliases":["Twilight","Loid"]},{"name":"Yor Forger","rarity":10,"aliases":["Thorn Princess","Yor"]},{"name":"Conan Edogawa","rarity":10,"aliases":["Shinichi Kudo","Conan"]},{"name":"Usagi Tsukino","rarity":10,"aliases":["Sailor Moon","Usagi"]},{"name":"Mamoru Chiba","rarity":28,"aliases":["Tuxedo Mask","Mamoru"]},{"name":"Obito Uchiha","rarity":28,"aliases":["Tobi","Obito"]},{"name":"Gohan","rarity":28,"aliases":["Great Saiyaman","Son Gohan"]},{"name":"Kaito Kuroba","rarity":28,"aliases":["Kaito Kid","Kaitou Kid"]},{"name":"Reiner Braun","rarity":28,"aliases":["Reiner"]},{"name":"Annie Leonhart","rarity":28,"aliases":["Annie"]},{"name":"Bertholdt Hoover","rarity":28,"aliases":["Bertholdt"]},{"name":"Usopp","rarity":28,"aliases":["Sogeking"]},{"name":"Sanji","rarity":28,"aliases":["Mr. Prince","Soba Mask"]},{"name":"Nico Robin","rarity":28,"aliases":["Miss All Sunday","Robin"]},{"name":"Crocodile","rarity":28,"aliases":["Mr. 0"]},{"name":"Misa Amane","rarity":30,"aliases":["Second Kira","Misa"]},{"name":"Historia Reiss","rarity":30,"aliases":["Krista Lenz","Historia"]},{"name":"Eto Yoshimura","rarity":30,"aliases":["One-Eyed Owl","Sen Takatsuki","Eto"]},{"name":"Kabuto Yakushi","rarity":30,"aliases":["Kabuto"]},{"name":"Rob Lucci","rarity":30,"aliases":["Lucci"]},{"name":"Kaku","rarity":30,"aliases":[]},{"name":"Hawks","rarity":30,"aliases":["Keigo Takami"]},{"name":"Yuga Aoyama","rarity":48,"aliases":["Aoyama"]},{"name":"Illumi Zoldyck","rarity":48,"aliases":["Gittarackur","Illumi"]},{"name":"Kuro","rarity":48,"aliases":["Klahadore","Captain Kuro"]},{"name":"Ami Mizuno","rarity":48,"aliases":["Sailor Mercury","Ami"]},{"name":"Rei Hino","rarity":48,"aliases":["Sailor Mars","Rei"]},{"name":"Makoto Kino","rarity":48,"aliases":["Sailor Jupiter","Makoto"]},{"name":"Minako Aino","rarity":48,"aliases":["Sailor Venus","Sailor V","Minako"]},{"name":"Videl","rarity":48,"aliases":["Great Saiyawoman"]},{"name":"Kenjaku","rarity":48,"aliases":[]},{"name":"Ai Hayasaka","rarity":48,"aliases":["Hayasaka"]},{"name":"Haruhi Fujioka","rarity":48,"aliases":["Haruhi"]},{"name":"Sasori","rarity":48,"aliases":["Hiruko"]},{"name":"Kalifa","rarity":55,"aliases":[]},{"name":"Blueno","rarity":55,"aliases":[]},{"name":"Daz Bonez","rarity":55,"aliases":["Mr. 1"]},{"name":"Kenshin Himura","rarity":55,"aliases":["Hitokiri Battosai","Battosai","Kenshin"]},{"name":"Ange","rarity":55,"aliases":[]},{"name":"Nagisa Misumi","rarity":65,"aliases":["Cure Black"]}]},
 {"id":"timed-v4-descent-10-beard-mustache","anime":"mixed","category":"Any anime","text":"Name any anime character with a beard or mustache.","note":"Facial hair is part of their usual look","since":"2026-11-29","descent":"char","conceptId":"nov29-beard-mustache","top":"Edward Newgate","answers":[{"name":"Edward Newgate","rarity":0,"aliases":["Whitebeard"]},{"name":"Master Roshi","rarity":10,"aliases":["Muten Roshi","Kame-Sennin"]},{"name":"Marshall D. Teach","rarity":10,"aliases":["Blackbeard","Teach"]},{"name":"Dracule Mihawk","rarity":10,"aliases":["Mihawk"]},{"name":"Asuma Sarutobi","rarity":10,"aliases":["Asuma"]},{"name":"Gol D. Roger","rarity":10,"aliases":["Roger","Gold Roger"]},{"name":"Sanji","rarity":10,"aliases":[]},{"name":"Monkey D. Garp","rarity":28,"aliases":["Garp"]},{"name":"Silvers Rayleigh","rarity":28,"aliases":["Rayleigh"]},{"name":"Kaido","rarity":28,"aliases":["Kaidou"]},{"name":"Shanks","rarity":28,"aliases":["Red-Haired Shanks"]},{"name":"Genryusai Shigekuni Yamamoto","rarity":28,"aliases":["Yamamoto","Head Captain Yamamoto"]},{"name":"Hiruzen Sarutobi","rarity":28,"aliases":["Hiruzen","Third Hokage"]},{"name":"Endeavor","rarity":28,"aliases":["Enji Todoroki"]},{"name":"Alex Louis Armstrong","rarity":28,"aliases":["Armstrong"]},{"name":"King Bradley","rarity":28,"aliases":["Wrath"]},{"name":"Van Hohenheim","rarity":28,"aliases":["Hohenheim"]},{"name":"Mr. Satan","rarity":28,"aliases":["Hercule"]},{"name":"Jet Black","rarity":28,"aliases":["Jet"]},{"name":"Isaac Netero","rarity":28,"aliases":["Netero"]},{"name":"Zeke Yeager","rarity":28,"aliases":["Zeke","Zeke Jaeger"]},{"name":"Porco Rosso","rarity":30,"aliases":["Marco Pagot"]},{"name":"Kogoro Mouri","rarity":30,"aliases":["Kogoro"]},{"name":"Daisuke Jigen","rarity":30,"aliases":["Jigen"]},{"name":"Kisuke Urahara","rarity":30,"aliases":["Urahara"]},{"name":"Isshin Kurosaki","rarity":30,"aliases":["Isshin"]},{"name":"Shunsui Kyoraku","rarity":30,"aliases":["Kyoraku"]},{"name":"Killer Bee","rarity":30,"aliases":["Bee"]},{"name":"A","rarity":30,"aliases":["Fourth Raikage","Ay"]},{"name":"Ging Freecss","rarity":30,"aliases":["Ging"]},{"name":"Sengoku","rarity":30,"aliases":[]},{"name":"Zeff","rarity":30,"aliases":["Red-Leg Zeff"]},{"name":"Kozuki Oden","rarity":30,"aliases":["Oden"]},{"name":"Kin'emon","rarity":30,"aliases":["Kinemon"]},{"name":"Present Mic","rarity":30,"aliases":["Hizashi Yamada"]},{"name":"Shota Aizawa","rarity":30,"aliases":["Aizawa","Eraser Head"]},{"name":"Masamichi Yaga","rarity":30,"aliases":["Yaga"]},{"name":"Askeladd","rarity":30,"aliases":[]},{"name":"Thorkell","rarity":30,"aliases":[]},{"name":"Thors","rarity":30,"aliases":[]},{"name":"Senshi","rarity":30,"aliases":[]},{"name":"Eisen","rarity":30,"aliases":[]},{"name":"Makarov Dreyar","rarity":30,"aliases":["Makarov"]},{"name":"Gildarts Clive","rarity":30,"aliases":["Gildarts"]},{"name":"Yami Sukehiro","rarity":30,"aliases":["Yami"]},{"name":"Ox-King","rarity":48,"aliases":["Gyu-Mao"]},{"name":"Dr. Brief","rarity":48,"aliases":[]},{"name":"King Vegeta","rarity":48,"aliases":[]},{"name":"Dr. Gero","rarity":48,"aliases":["Gero"]},{"name":"Maes Hughes","rarity":48,"aliases":["Hughes"]},{"name":"Father","rarity":48,"aliases":[]},{"name":"Keith Shadis","rarity":48,"aliases":["Shadis"]},{"name":"Dot Pixis","rarity":48,"aliases":["Pixis"]},{"name":"Hannes","rarity":48,"aliases":[]},{"name":"Mike Zacharias","rarity":48,"aliases":["Mike"]},{"name":"Zeno Zoldyck","rarity":48,"aliases":["Zeno"]},{"name":"Will A. Zeppeli","rarity":48,"aliases":["Zeppeli","Baron Zeppeli"]},{"name":"Yhwach","rarity":48,"aliases":[]},{"name":"Barragan Luisenbarn","rarity":48,"aliases":["Barragan"]},{"name":"Coyote Starrk","rarity":48,"aliases":["Starrk"]},{"name":"Ichibe Hyosube","rarity":48,"aliases":["Ichibe"]},{"name":"Onoki","rarity":48,"aliases":["Oonoki"]},{"name":"Mifune","rarity":48,"aliases":[]},{"name":"Hiluluk","rarity":48,"aliases":["Dr. Hiluluk"]},{"name":"Gran Torino","rarity":48,"aliases":["Sorahiko Torino"]},{"name":"Kamaji","rarity":48,"aliases":[]},{"name":"Lord Yupa","rarity":55,"aliases":["Yupa"]},{"name":"Watari","rarity":55,"aliases":["Quillsh Wammy"]},{"name":"Soichiro Yagami","rarity":55,"aliases":[]},{"name":"Grumman","rarity":65,"aliases":["Lieutenant General Grumman"]}]},
 {"id":"timed-v4-descent-10-japan-before-1945","anime":"mixed","category":"Any anime","text":"Name any anime set in Japan before 1945.","note":"Japan's history from ancient times to the end of WWII, including stylised versions of real eras","since":"2026-11-29","descent":"title","conceptId":"nov29-japan-before-1945","top":"Demon Slayer","answers":[{"name":"Demon Slayer","rarity":0,"aliases":["Kimetsu no Yaiba"]},{"name":"Rurouni Kenshin","rarity":10,"aliases":["Samurai X"]},{"name":"Samurai Champloo","rarity":10,"aliases":[]},{"name":"Inuyasha","rarity":10,"aliases":[]},{"name":"Dororo","rarity":28,"aliases":[]},{"name":"Golden Kamuy","rarity":28,"aliases":[]},{"name":"Gintama","rarity":28,"aliases":[]},{"name":"Hell's Paradise","rarity":28,"aliases":["Jigokuraku"]},{"name":"Grave of the Fireflies","rarity":28,"aliases":["Hotaru no Haka"]},{"name":"The Wind Rises","rarity":28,"aliases":["Kaze Tachinu"]},{"name":"Princess Mononoke","rarity":28,"aliases":["Mononoke Hime"]},{"name":"Hakuoki","rarity":30,"aliases":["Hakuouki"]},{"name":"Mushishi","rarity":30,"aliases":["Mushi-shi"]},{"name":"Ninja Scroll","rarity":30,"aliases":[]},{"name":"Sword of the Stranger","rarity":30,"aliases":[]},{"name":"Basilisk","rarity":30,"aliases":[]},{"name":"In This Corner of the World","rarity":30,"aliases":["Kono Sekai no Katasumi ni"]},{"name":"My Happy Marriage","rarity":30,"aliases":["Watashi no Shiawase na Kekkon"]},{"name":"The Tale of the Princess Kaguya","rarity":30,"aliases":["Kaguya-hime no Monogatari"]},{"name":"Barefoot Gen","rarity":48,"aliases":["Hadashi no Gen"]},{"name":"Mononoke","rarity":48,"aliases":[]},{"name":"Sengoku Basara","rarity":48,"aliases":[]},{"name":"Showa Genroku Rakugo Shinju","rarity":48,"aliases":["Descending Stories"]},{"name":"Joker Game","rarity":48,"aliases":[]},{"name":"Taisho Otome Fairy Tale","rarity":48,"aliases":[]},{"name":"Sakura Wars","rarity":48,"aliases":["Sakura Taisen"]},{"name":"Miss Hokusai","rarity":48,"aliases":["Sarusuberi"]},{"name":"Haikara-san: Here Comes Miss Modern","rarity":55,"aliases":["Haikara-san ga Toru"]},{"name":"Otome Youkai Zakuro","rarity":55,"aliases":[]},{"name":"Meiji Tokyo Renka","rarity":55,"aliases":[]},{"name":"Shigurui","rarity":65,"aliases":[]},{"name":"Hyouge Mono","rarity":65,"aliases":[]},{"name":"Nobunaga Concerto","rarity":65,"aliases":[]},{"name":"The Ambition of Oda Nobuna","rarity":65,"aliases":["Oda Nobuna no Yabou"]},{"name":"Peacemaker Kurogane","rarity":65,"aliases":[]},{"name":"Zipang","rarity":65,"aliases":[]},{"name":"Yasuke","rarity":65,"aliases":[]},{"name":"Tenrou: Sirius the Jaeger","rarity":65,"aliases":[]},{"name":"Taisho Baseball Girls","rarity":80,"aliases":["Taisho Yakyuu Musume"]}]},
 {"id":"timed-v4-descent-10-servants","anime":"mixed","category":"Any anime","text":"Name any anime butler, maid or servant.","note":"Serves a master or household by job, including disguises; the Servant class from Fate does not count","since":"2026-11-29","descent":"char","conceptId":"nov29-servants","top":"Sebastian Michaelis","answers":[{"name":"Sebastian Michaelis","rarity":0,"aliases":["Sebastian"]},{"name":"Hayate Ayasaki","rarity":10,"aliases":["Hayate"]},{"name":"Walter C. Dornez","rarity":28,"aliases":["Walter","Walter Dornez"]},{"name":"Gotoh","rarity":28,"aliases":["Gotou","Goto"]},{"name":"Watari","rarity":28,"aliases":["Quillsh Wammy"]},{"name":"Sebas","rarity":30,"aliases":[]},{"name":"Claude Faustus","rarity":30,"aliases":["Claude"]},{"name":"Tanaka","rarity":48,"aliases":[]},{"name":"Canary","rarity":48,"aliases":[]},{"name":"Kuro","rarity":48,"aliases":["Klahadore","Captain Kuro"]},{"name":"Agni","rarity":48,"aliases":[]},{"name":"Soushi Miketsukami","rarity":48,"aliases":["Miketsukami"]},{"name":"Klaus","rarity":55,"aliases":[]},{"name":"Kageyama","rarity":55,"aliases":[]},{"name":"Amane","rarity":65,"aliases":[]},{"name":"Clind","rarity":65,"aliases":[]},{"name":"Rob","rarity":65,"aliases":[]},{"name":"Rem","rarity":10,"aliases":[]},{"name":"Ram","rarity":10,"aliases":[]},{"name":"Tohru","rarity":10,"aliases":[]},{"name":"Ai Hayasaka","rarity":28,"aliases":["Hayasaka"]},{"name":"Jaken","rarity":28,"aliases":[]},{"name":"Mr. Popo","rarity":28,"aliases":["Popo"]},{"name":"Misaki Ayuzawa","rarity":30,"aliases":["Misaki"]},{"name":"Mey-Rin","rarity":30,"aliases":["Meirin"]},{"name":"Finnian","rarity":30,"aliases":["Finny"]},{"name":"Baldroy","rarity":30,"aliases":["Bard"]},{"name":"Narberal Gamma","rarity":30,"aliases":["Narberal","Nabe"]},{"name":"Haku","rarity":48,"aliases":["Kohaku River"]},{"name":"Sayoko Shinozaki","rarity":48,"aliases":["Sayoko"]},{"name":"Roberta","rarity":48,"aliases":[]},{"name":"Maria","rarity":48,"aliases":[]},{"name":"Siesta","rarity":48,"aliases":[]},{"name":"Emma","rarity":48,"aliases":[]},{"name":"Yuri Alpha","rarity":48,"aliases":[]},{"name":"Solution Epsilon","rarity":48,"aliases":[]},{"name":"Lupusregina Beta","rarity":55,"aliases":["Lupusregina"]},{"name":"Entoma Vasilissa Zeta","rarity":55,"aliases":["Entoma"]},{"name":"CZ2128 Delta","rarity":55,"aliases":["Shizu","CZ"]},{"name":"Frederica Baumann","rarity":55,"aliases":["Frederica"]},{"name":"Petra Leyte","rarity":55,"aliases":["Petra"]},{"name":"Snake","rarity":55,"aliases":[]},{"name":"Hisui","rarity":55,"aliases":[]},{"name":"Kohaku","rarity":55,"aliases":[]},{"name":"Alice Lendrott","rarity":55,"aliases":["Alice"]},{"name":"Lin","rarity":65,"aliases":[]},{"name":"Tsubone","rarity":65,"aliases":[]},{"name":"Izumi Nakamura","rarity":80,"aliases":[]},{"name":"Mitsuki Nakamura","rarity":80,"aliases":[]}]}
]);
// November 30 Descent #11: new questions written for this day, reviewed as prompts before answers were added.
questions.push(...[
 {"id":"timed-v4-descent-11-orphans","anime":"mixed","category":"Any anime","text":"Name any anime character who is an orphan.","note":"Both parents dead or never known during the story","since":"2026-11-30","descent":"char","conceptId":"nov30-orphans","top":"Naruto Uzumaki","answers":[{"name":"Naruto Uzumaki","rarity":0,"aliases":["Naruto"]},{"name":"Sasuke Uchiha","rarity":10,"aliases":["Sasuke"]},{"name":"Tanjiro Kamado","rarity":10,"aliases":["Tanjiro"]},{"name":"Eren Yeager","rarity":10,"aliases":["Eren"]},{"name":"Mikasa Ackerman","rarity":10,"aliases":["Mikasa"]},{"name":"Nezuko Kamado","rarity":28,"aliases":["Nezuko"]},{"name":"Armin Arlert","rarity":28,"aliases":["Armin"]},{"name":"Emma","rarity":28,"aliases":[]},{"name":"Norman","rarity":28,"aliases":[]},{"name":"Nico Robin","rarity":28,"aliases":["Robin"]},{"name":"Nami","rarity":28,"aliases":[]},{"name":"Portgas D. Ace","rarity":28,"aliases":["Ace"]},{"name":"Ken Kaneki","rarity":28,"aliases":["Kaneki"]},{"name":"Asta","rarity":28,"aliases":[]},{"name":"Yuno","rarity":28,"aliases":[]},{"name":"Anya Forger","rarity":28,"aliases":["Anya"]},{"name":"Kurapika","rarity":28,"aliases":[]},{"name":"Zenitsu Agatsuma","rarity":28,"aliases":["Zenitsu"]},{"name":"Inosuke Hashibira","rarity":28,"aliases":["Inosuke"]},{"name":"Levi Ackerman","aliases":["Levi"],"rarity":28},{"name":"Itachi Uchiha","rarity":30,"aliases":["Itachi"]},{"name":"Kakashi Hatake","rarity":30,"aliases":["Kakashi"]},{"name":"Violet Evergarden","rarity":30,"aliases":["Violet"]},{"name":"Guts","rarity":30,"aliases":[]},{"name":"Erza Scarlet","rarity":30,"aliases":["Erza"]},{"name":"Tohru Honda","rarity":30,"aliases":["Tohru"]},{"name":"Roronoa Zoro","aliases":["Zoro"],"rarity":30},{"name":"L","aliases":["L Lawliet"],"rarity":30},{"name":"Megumi Fushiguro","aliases":["Megumi"],"rarity":30},{"name":"Gaara","rarity":48,"aliases":[]},{"name":"Nagato","rarity":48,"aliases":["Pain"]},{"name":"Konan","rarity":48,"aliases":[]},{"name":"Touka Kirishima","rarity":48,"aliases":["Touka"]},{"name":"Ayato Kirishima","rarity":48,"aliases":["Ayato"]},{"name":"Kirito","rarity":48,"aliases":["Kazuto Kirigaya"]},{"name":"Loid Forger","rarity":48,"aliases":["Loid","Twilight"]},{"name":"Yor Forger","rarity":48,"aliases":["Yor"]},{"name":"Haku","rarity":48,"aliases":[]},{"name":"Shinobu Kocho","rarity":48,"aliases":["Shinobu"]},{"name":"Kenshin Himura","rarity":48,"aliases":["Kenshin"]},{"name":"Natsu Dragneel","rarity":48,"aliases":["Natsu"]},{"name":"Gray Fullbuster","rarity":48,"aliases":["Gray"]},{"name":"Simon","rarity":48,"aliases":[]},{"name":"Kamina","rarity":48,"aliases":[]},{"name":"Near","aliases":[],"rarity":48},{"name":"Mello","aliases":[],"rarity":48},{"name":"Allen Walker","aliases":["Allen"],"rarity":48},{"name":"Chrollo Lucilfer","aliases":["Chrollo"],"rarity":48},{"name":"Yahiko","rarity":55,"aliases":[]},{"name":"Muichiro Tokito","rarity":55,"aliases":["Muichiro"]},{"name":"Lucy Heartfilia","rarity":55,"aliases":["Lucy"]},{"name":"Ymir","rarity":55,"aliases":[]},{"name":"Historia Reiss","rarity":55,"aliases":["Historia"]},{"name":"Rukia Kuchiki","rarity":55,"aliases":["Rukia"]},{"name":"Renji Abarai","rarity":55,"aliases":["Renji"]},{"name":"Rangiku Matsumoto","rarity":55,"aliases":["Rangiku"]}]},
 {"id":"timed-v4-descent-11-super-speed","anime":"mixed","category":"Any anime","text":"Name any anime character with super speed.","note":"Known for moving far faster than normal, by power or technique","since":"2026-11-30","descent":"char","conceptId":"nov30-super-speed","top":"Minato Namikaze","answers":[{"name":"Minato Namikaze","rarity":0,"aliases":["Minato","Yellow Flash"]},{"name":"Killua Zoldyck","rarity":10,"aliases":["Killua"]},{"name":"Zenitsu Agatsuma","rarity":10,"aliases":["Zenitsu"]},{"name":"Tenya Iida","rarity":10,"aliases":["Iida","Ingenium"]},{"name":"Yoruichi Shihoin","rarity":10,"aliases":["Yoruichi"]},{"name":"Speed-o'-Sound Sonic","rarity":10,"aliases":["Sonic"]},{"name":"Goku","rarity":28,"aliases":["Son Goku"]},{"name":"Borsalino","rarity":28,"aliases":["Kizaru"]},{"name":"Saitama","rarity":28,"aliases":[]},{"name":"Flashy Flash","rarity":28,"aliases":[]},{"name":"Rock Lee","rarity":28,"aliases":["Lee"]},{"name":"Might Guy","rarity":28,"aliases":["Guy","Gai"]},{"name":"Levi Ackerman","rarity":28,"aliases":["Levi"]},{"name":"Ichigo Kurosaki","rarity":28,"aliases":["Ichigo"]},{"name":"A","rarity":30,"aliases":["Fourth Raikage","Raikage"]},{"name":"Tobirama Senju","rarity":30,"aliases":["Tobirama"]},{"name":"Soi Fon","rarity":30,"aliases":["Soifon"]},{"name":"Hiei","rarity":30,"aliases":[]},{"name":"Shinra Kusakabe","rarity":30,"aliases":["Shinra"]},{"name":"Kenshin Himura","rarity":30,"aliases":["Kenshin"]},{"name":"Toji Fushiguro","rarity":30,"aliases":["Toji"]},{"name":"Sena Kobayakawa","rarity":30,"aliases":["Eyeshield 21"]},{"name":"Seta Sojiro","rarity":48,"aliases":["Sojiro"]},{"name":"Naoya Zenin","rarity":48,"aliases":["Naoya"]},{"name":"Tengen Uzui","rarity":48,"aliases":["Tengen"]},{"name":"Luck Voltia","rarity":48,"aliases":["Luck"]},{"name":"Feitan","rarity":48,"aliases":[]},{"name":"Gran Torino","rarity":48,"aliases":["Sorahiko Torino"]}]},
 {"id":"timed-v4-descent-11-virtual-worlds","anime":"mixed","category":"Any anime","text":"Name any anime set inside a video game or virtual world.","note":"Most of the story happens inside a game or virtual reality","since":"2026-11-30","descent":"title","conceptId":"nov30-virtual-worlds","top":"Sword Art Online","answers":[{"name":"Sword Art Online","rarity":0,"aliases":["SAO"]},{"name":"Log Horizon","rarity":10,"aliases":[]},{"name":"Overlord","rarity":10,"aliases":[]},{"name":".hack//Sign","rarity":28,"aliases":["hack Sign",".hack"]},{"name":"Accel World","rarity":28,"aliases":[]},{"name":"Shangri-La Frontier","rarity":28,"aliases":[]},{"name":"Bofuri: I Don't Want to Get Hurt, so I'll Max Out My Defense.","rarity":28,"aliases":["Bofuri"]},{"name":"Sword Art Online Alternative: Gun Gale Online","rarity":30,"aliases":["Gun Gale Online","GGO"]},{"name":"Summer Wars","rarity":30,"aliases":[]},{"name":"Belle","rarity":30,"aliases":["Ryu to Sobakasu no Hime"]},{"name":"Digimon Adventure","rarity":30,"aliases":[]},{"name":"Sword Art Online the Movie: Ordinal Scale","rarity":48,"aliases":["Ordinal Scale"]},{"name":"Yu-Gi-Oh! VRAINS","rarity":48,"aliases":["VRAINS"]},{"name":"Infinite Dendrogram","rarity":48,"aliases":[]},{"name":"Recovery of an MMO Junkie","rarity":48,"aliases":["Net-juu no Susume"]},{"name":"Kuma Kuma Kuma Bear","rarity":48,"aliases":[]},{"name":"Dennou Coil","rarity":65,"aliases":["Coil: A Circle of Children"]}]},
 {"id":"timed-v4-descent-11-hybrids","anime":"mixed","category":"Any anime","text":"Name any anime character who is half-human.","note":"Part human and part demon, ghoul, Saiyan, elf, curse or other being","since":"2026-11-30","descent":"char","conceptId":"nov30-hybrids","top":"Inuyasha","answers":[{"name":"Inuyasha","rarity":0,"aliases":[]},{"name":"Rin Okumura","rarity":10,"aliases":["Rin"]},{"name":"Ken Kaneki","rarity":10,"aliases":["Kaneki"]},{"name":"Trunks","rarity":10,"aliases":["Future Trunks"]},{"name":"Gohan","rarity":10,"aliases":["Son Gohan"]},{"name":"Denji","rarity":10,"aliases":["Chainsaw Man"]},{"name":"Goten","rarity":28,"aliases":["Son Goten"]},{"name":"Emilia","rarity":28,"aliases":[]},{"name":"Akira Fudo","rarity":28,"aliases":["Devilman"]},{"name":"Choso","rarity":28,"aliases":[]},{"name":"Ichigo Kurosaki","rarity":28,"aliases":["Ichigo"]},{"name":"Ryuko Matoi","rarity":28,"aliases":["Ryuko"]},{"name":"Zero Two","aliases":["002"],"rarity":28},{"name":"Yukio Okumura","rarity":30,"aliases":["Yukio"]},{"name":"Naraku","rarity":48,"aliases":[]},{"name":"Pan","rarity":48,"aliases":[]},{"name":"D","rarity":48,"aliases":["Vampire Hunter D"]},{"name":"Reze","rarity":48,"aliases":["Bomb Devil"]},{"name":"Katana Man","rarity":48,"aliases":[]},{"name":"Kuki Urie","rarity":48,"aliases":["Urie"]},{"name":"Tooru Mutsuki","rarity":48,"aliases":["Mutsuki"]},{"name":"Kurama","aliases":["Yoko Kurama","Shuichi Minamino"],"rarity":48},{"name":"Ginshi Shirazu","rarity":55,"aliases":["Shirazu"]},{"name":"Saiko Yonebayashi","rarity":55,"aliases":["Saiko"]},{"name":"Moroha","rarity":55,"aliases":[]},{"name":"Towa Higurashi","rarity":55,"aliases":["Towa"]},{"name":"Setsuna","rarity":55,"aliases":[]},{"name":"Bra","aliases":["Bulla"],"rarity":55},{"name":"Jinenji","rarity":65,"aliases":[]},{"name":"Eso","rarity":65,"aliases":[]},{"name":"Kechizu","rarity":65,"aliases":[]}]},
 {"id":"timed-v4-descent-11-mecha","anime":"mixed","category":"Any anime","text":"Name any named mecha or giant robot.","note":"The machine itself, not its pilot","since":"2026-11-30","descent":"char","conceptId":"nov30-mecha","top":"Evangelion Unit-01","answers":[{"name":"Evangelion Unit-01","rarity":0,"aliases":["Eva Unit-01","Unit-01","EVA-01"]},{"name":"RX-78-2 Gundam","rarity":10,"aliases":["RX-78 Gundam","Gundam"]},{"name":"Gurren Lagann","rarity":10,"aliases":[]},{"name":"Mazinger Z","rarity":10,"aliases":[]},{"name":"Voltron","rarity":28,"aliases":[]},{"name":"Getter Robo","rarity":28,"aliases":[]},{"name":"Zaku II","rarity":28,"aliases":["Zaku"]},{"name":"Evangelion Unit-00","rarity":28,"aliases":["Unit-00","EVA-00"]},{"name":"Evangelion Unit-02","rarity":28,"aliases":["Unit-02","EVA-02"]},{"name":"Lagann","rarity":30,"aliases":[]},{"name":"Gurren","rarity":30,"aliases":[]},{"name":"Wing Gundam Zero","rarity":30,"aliases":["Wing Zero"]},{"name":"Strike Freedom Gundam","rarity":30,"aliases":["Strike Freedom"]},{"name":"Freedom Gundam","rarity":30,"aliases":["Freedom"]},{"name":"Unicorn Gundam","rarity":30,"aliases":["Unicorn"]},{"name":"Gundam Exia","rarity":30,"aliases":["Exia"]},{"name":"Gundam Barbatos","rarity":30,"aliases":["Barbatos"]},{"name":"Gundam Aerial","rarity":48,"aliases":["Aerial"]},{"name":"Sazabi","rarity":48,"aliases":[]},{"name":"Nu Gundam","rarity":48,"aliases":[]},{"name":"Zeta Gundam","rarity":48,"aliases":[]},{"name":"Lancelot","rarity":48,"aliases":[]},{"name":"Guren Mk-II","rarity":48,"aliases":["Guren Mark II"]},{"name":"Shinkiro","rarity":48,"aliases":[]},{"name":"VF-1 Valkyrie","rarity":48,"aliases":["Valkyrie"]},{"name":"Nirvash","rarity":48,"aliases":[]},{"name":"Strelizia","rarity":48,"aliases":[]},{"name":"Super Galaxy Gurren Lagann","rarity":48,"aliases":[]},{"name":"Tengen Toppa Gurren Lagann","rarity":48,"aliases":[]},{"name":"Grendizer","aliases":["UFO Robot Grendizer"],"rarity":48},{"name":"Voltes V","aliases":[],"rarity":48},{"name":"Sinanju","aliases":[],"rarity":48},{"name":"Gundam Deathscythe","aliases":["Deathscythe"],"rarity":48},{"name":"Gunbuster","rarity":55,"aliases":[]},{"name":"Ideon","rarity":55,"aliases":[]},{"name":"Tetsujin 28","rarity":55,"aliases":["Gigantor"]},{"name":"Giant Robo","rarity":55,"aliases":[]},{"name":"Big O","rarity":55,"aliases":[]},{"name":"Gridman","rarity":55,"aliases":[]},{"name":"Escaflowne","rarity":55,"aliases":[]},{"name":"AV-98 Ingram","rarity":55,"aliases":["Ingram"]},{"name":"GaoGaiGar","aliases":[],"rarity":55},{"name":"RahXephon","aliases":[],"rarity":55},{"name":"Aquarion","aliases":[],"rarity":55},{"name":"Ryujinmaru","rarity":65,"aliases":[]},{"name":"Dunbine","rarity":65,"aliases":[]},{"name":"Layzner","rarity":65,"aliases":[]},{"name":"Daitarn 3","rarity":65,"aliases":[]},{"name":"Combattler V","rarity":65,"aliases":[]},{"name":"Raideen","rarity":65,"aliases":[]},{"name":"Scopedog","aliases":[],"rarity":65},{"name":"Jehuty","rarity":82,"aliases":[]}]},
 {"id":"timed-v4-descent-11-originals","anime":"mixed","category":"Any anime","text":"Name any anime original that is not based on a manga, novel or game.","note":"Created for anime first, including original films","since":"2026-11-30","descent":"title","conceptId":"nov30-originals","top":"Cowboy Bebop","answers":[{"name":"Cowboy Bebop","rarity":0,"aliases":[]},{"name":"Neon Genesis Evangelion","rarity":10,"aliases":["Evangelion"]},{"name":"Gurren Lagann","rarity":10,"aliases":["Tengen Toppa Gurren Lagann"]},{"name":"Code Geass","rarity":10,"aliases":[]},{"name":"Puella Magi Madoka Magica","rarity":10,"aliases":["Madoka Magica"]},{"name":"Kill la Kill","rarity":10,"aliases":[]},{"name":"Your Name","rarity":10,"aliases":["Kimi no Na wa"]},{"name":"Spirited Away","rarity":10,"aliases":[]},{"name":"Samurai Champloo","rarity":28,"aliases":[]},{"name":"Angel Beats!","rarity":28,"aliases":["Angel Beats"]},{"name":"Anohana","rarity":28,"aliases":["Anohana: The Flower We Saw That Day"]},{"name":"Psycho-Pass","rarity":28,"aliases":[]},{"name":"Death Parade","rarity":28,"aliases":[]},{"name":"Yuri!!! on Ice","rarity":28,"aliases":["Yuri on Ice"]},{"name":"Zombie Land Saga","rarity":28,"aliases":[]},{"name":"Darling in the Franxx","rarity":28,"aliases":[]},{"name":"Weathering with You","rarity":28,"aliases":[]},{"name":"Suzume","rarity":28,"aliases":[]},{"name":"Princess Mononoke","rarity":28,"aliases":[]},{"name":"My Neighbor Totoro","rarity":28,"aliases":[]},{"name":"Castle in the Sky","aliases":["Laputa","Laputa: Castle in the Sky"],"rarity":28},{"name":"Mobile Suit Gundam","rarity":30,"aliases":[]},{"name":"FLCL","rarity":30,"aliases":["Fooly Cooly"]},{"name":"Ponyo","aliases":["Ponyo on the Cliff by the Sea"],"rarity":30},{"name":"Mobile Suit Gundam: Iron-Blooded Orphans","aliases":["Iron-Blooded Orphans","Gundam IBO"],"rarity":30},{"name":"Mobile Suit Gundam: The Witch from Mercury","aliases":["Witch from Mercury"],"rarity":30},{"name":"Akudama Drive","rarity":48,"aliases":[]},{"name":"Wonder Egg Priority","rarity":48,"aliases":[]},{"name":"Odd Taxi","rarity":48,"aliases":[]},{"name":"Lycoris Recoil","rarity":48,"aliases":[]},{"name":"Sonny Boy","rarity":48,"aliases":[]},{"name":"Carole & Tuesday","rarity":48,"aliases":[]},{"name":"Space Dandy","rarity":48,"aliases":[]},{"name":"Promare","rarity":48,"aliases":[]},{"name":"Summer Wars","rarity":48,"aliases":[]},{"name":"Wolf Children","rarity":48,"aliases":[]},{"name":"Shirobako","rarity":48,"aliases":[]},{"name":"A Place Further Than the Universe","rarity":48,"aliases":["Sora yori mo Tooi Basho"]},{"name":"Sk8 the Infinity","rarity":48,"aliases":[]},{"name":"Vivy: Fluorite Eye's Song","rarity":48,"aliases":["Vivy"]},{"name":"Serial Experiments Lain","rarity":48,"aliases":["Lain"]},{"name":"Ergo Proxy","rarity":48,"aliases":[]},{"name":"Eureka Seven","rarity":48,"aliases":[]},{"name":"Guilty Crown","rarity":48,"aliases":[]},{"name":"Charlotte","rarity":48,"aliases":[]},{"name":"Super Dimension Fortress Macross","rarity":48,"aliases":["Macross"]},{"name":"Mobile Suit Gundam Wing","rarity":48,"aliases":["Gundam Wing"]},{"name":"Darker than Black","rarity":48,"aliases":[]},{"name":"Mirai","aliases":["Mirai no Mirai"],"rarity":48},{"name":"Belle","aliases":["Ryu to Sobakasu no Hime"],"rarity":48},{"name":"Tiger & Bunny","aliases":["Tiger and Bunny"],"rarity":48},{"name":"Paranoia Agent","aliases":["Mousou Dairinin"],"rarity":48},{"name":"Revolutionary Girl Utena","aliases":["Utena"],"rarity":48},{"name":"Millennium Actress","aliases":[],"rarity":55},{"name":"Texhnolyze","rarity":65,"aliases":[]},{"name":"Kiznaiver","rarity":65,"aliases":[]},{"name":"Samurai Flamenco","rarity":65,"aliases":[]},{"name":"Aldnoah.Zero","rarity":65,"aliases":[]},{"name":"Valvrave the Liberator","rarity":65,"aliases":["Valvrave"]}]},
 {"id":"timed-v4-descent-11-shadow-powers","anime":"mixed","category":"Any anime","text":"Name any anime character who uses darkness or shadow powers.","note":"Shadow or darkness abilities are central to how they fight","since":"2026-11-30","descent":"char","conceptId":"nov30-shadow-powers","top":"Shikamaru Nara","answers":[{"name":"Shikamaru Nara","rarity":0,"aliases":["Shikamaru"]},{"name":"Sung Jinwoo","rarity":10,"aliases":["Jinwoo"]},{"name":"Marshall D. Teach","rarity":10,"aliases":["Blackbeard"]},{"name":"Megumi Fushiguro","rarity":10,"aliases":["Megumi"]},{"name":"Yami Sukehiro","rarity":10,"aliases":["Yami"]},{"name":"Fumikage Tokoyami","rarity":10,"aliases":["Tokoyami"]},{"name":"Gecko Moria","rarity":28,"aliases":["Moria"]},{"name":"Shikaku Nara","rarity":28,"aliases":["Shikaku"]},{"name":"Cid Kagenou","rarity":28,"aliases":["Shadow"]},{"name":"Nacht Faust","rarity":30,"aliases":["Nacht"]},{"name":"Hiei","rarity":30,"aliases":[]},{"name":"Meliodas","aliases":[],"rarity":30},{"name":"Shikadai Nara","rarity":48,"aliases":["Shikadai"]},{"name":"Rogue Cheney","rarity":48,"aliases":["Rogue"]},{"name":"Zeref Dragneel","rarity":48,"aliases":["Zeref"]},{"name":"Kaname Tosen","rarity":48,"aliases":["Tosen"]},{"name":"Black Star","rarity":48,"aliases":[]},{"name":"Subaru Natsuki","rarity":48,"aliases":["Subaru"]},{"name":"Sakura Matou","aliases":["Sakura"],"rarity":48},{"name":"Zeldris","aliases":[],"rarity":48},{"name":"Igris","rarity":65,"aliases":[]},{"name":"Beru","rarity":65,"aliases":[]},{"name":"Satella","rarity":65,"aliases":[]}]}
]);
// December 1 Descent #12: new questions written for this day, reviewed as prompts before answers were added.
questions.push(...[
 {"id":"timed-v4-descent-12-deities","anime":"mixed","category":"Any anime","text":"Name any anime god or goddess.","note":"A god, goddess or deity in their story; Shinigami and death gods do not count","since":"2026-12-01","descent":"char","conceptId":"dec1-deities","top":"Beerus","answers":[{"name":"Beerus","rarity":0,"aliases":["Lord Beerus"]},{"name":"Aqua","rarity":10,"aliases":[]},{"name":"Yato","rarity":10,"aliases":[]},{"name":"Hestia","rarity":10,"aliases":[]},{"name":"Zeno","rarity":28,"aliases":["Omni-King","Zen-Oh"]},{"name":"Champa","rarity":28,"aliases":[]},{"name":"Supreme Kai","rarity":28,"aliases":["Shin"]},{"name":"Kami","rarity":28,"aliases":[]},{"name":"King Kai","rarity":28,"aliases":[]},{"name":"Freya","rarity":28,"aliases":[]},{"name":"Loki","rarity":30,"aliases":[]},{"name":"Eris","rarity":30,"aliases":[]},{"name":"Bishamonten","rarity":30,"aliases":["Bishamon","Veena"]},{"name":"Ebisu","rarity":48,"aliases":[]},{"name":"Tenjin","rarity":48,"aliases":[]},{"name":"Kofuku","rarity":48,"aliases":[]},{"name":"Nanami Momozono","rarity":30,"aliases":["Nanami"]},{"name":"Mikage","rarity":55,"aliases":[]},{"name":"Tet","rarity":30,"aliases":[]},{"name":"Lucoa","rarity":30,"aliases":["Quetzalcoatl"]},{"name":"Madoka Kaname","rarity":30,"aliases":["Ultimate Madoka","Madoka"]},{"name":"Holo","rarity":30,"aliases":["Wise Wolf"]},{"name":"Athena","rarity":30,"aliases":["Saori Kido"]},{"name":"Poseidon","rarity":48,"aliases":[]},{"name":"Hades","rarity":48,"aliases":[]},{"name":"Zeus","rarity":48,"aliases":[]},{"name":"Thor","rarity":48,"aliases":[]},{"name":"Shiva","rarity":55,"aliases":[]},{"name":"Ishtar","rarity":55,"aliases":[]},{"name":"Hephaestus","rarity":55,"aliases":[]},{"name":"Ganesha","rarity":55,"aliases":[]},{"name":"Apollo","rarity":65,"aliases":[]},{"name":"Hitogami","rarity":55,"aliases":["Man-God"]},{"name":"God (One Punch Man)","rarity":65,"aliases":["God"]},{"name":"Soul King","rarity":55,"aliases":[]},{"name":"Haku","rarity":48,"aliases":["Kohaku River","Nigihayami Kohakunushi"]},{"name":"Forest Spirit","rarity":48,"aliases":["Shishigami","Deer God"]},{"name":"Moro","rarity":48,"aliases":[]},{"name":"Okkoto","rarity":65,"aliases":[]},{"name":"Granmamare","rarity":65,"aliases":[]},{"name":"Radish Spirit","rarity":80,"aliases":["Oshira-sama"]}]},
 {"id":"timed-v4-descent-12-bounty-hunters","anime":"mixed","category":"Any anime","text":"Name any anime mercenary or bounty hunter.","note":"Fights or hunts for pay: mercenaries, bounty hunters and hired guns","since":"2026-12-01","descent":"char","conceptId":"dec1-bounty-hunters","top":"Spike Spiegel","answers":[{"name":"Spike Spiegel","rarity":0,"aliases":["Spike"]},{"name":"Jet Black","rarity":10,"aliases":["Jet"]},{"name":"Faye Valentine","rarity":10,"aliases":["Faye"]},{"name":"Guts","rarity":10,"aliases":[]},{"name":"Roronoa Zoro","rarity":10,"aliases":["Zoro"]},{"name":"Revy","rarity":28,"aliases":["Rebecca Lee","Two Hands"]},{"name":"Toji Fushiguro","rarity":28,"aliases":["Toji"]},{"name":"Griffith","rarity":28,"aliases":[]},{"name":"Askeladd","rarity":28,"aliases":[]},{"name":"Thorfinn","rarity":28,"aliases":[]},{"name":"Edward Wong Hau Pepelu Tivrusky IV","rarity":30,"aliases":["Ed","Edward"]},{"name":"Dutch","rarity":30,"aliases":[]},{"name":"Rock","rarity":30,"aliases":["Rokuro Okajima"]},{"name":"Benny","rarity":48,"aliases":[]},{"name":"Casca","rarity":30,"aliases":[]},{"name":"Judeau","rarity":48,"aliases":[]},{"name":"Pippin","rarity":48,"aliases":[]},{"name":"Corkus","rarity":48,"aliases":[]},{"name":"Thorkell","rarity":48,"aliases":[]},{"name":"Nicholas D. Wolfwood","rarity":48,"aliases":["Wolfwood"]},{"name":"Gene Starwind","rarity":48,"aliases":["Gene"]},{"name":"Jim Hawking","rarity":55,"aliases":["Jim"]},{"name":"Golgo 13","rarity":48,"aliases":["Duke Togo"]},{"name":"Pip Bernadotte","rarity":55,"aliases":["Pip"]},{"name":"Johnny","rarity":55,"aliases":[]},{"name":"Yosaku","rarity":55,"aliases":[]},{"name":"Jonah","rarity":55,"aliases":["Jonathan Mar"]},{"name":"Valmet","rarity":55,"aliases":[]},{"name":"Lehm","rarity":65,"aliases":["Lehm Brick"]},{"name":"Koko Hekmatyar","rarity":48,"aliases":["Koko"]}]},
 {"id":"timed-v4-descent-12-colour-titles","anime":"mixed","category":"Any anime","text":"Name any anime with a colour in its English title.","note":"The official English title includes a colour word such as black, blue, red, gold or violet","since":"2026-12-01","descent":"title","conceptId":"dec1-colour-titles","top":"Black Clover","answers":[{"name":"Black Clover","rarity":0,"aliases":[]},{"name":"Blue Exorcist","rarity":10,"aliases":["Ao no Exorcist"]},{"name":"Black Butler","rarity":10,"aliases":["Kuroshitsuji"]},{"name":"Violet Evergarden","rarity":10,"aliases":[]},{"name":"Blue Lock","rarity":10,"aliases":[]},{"name":"Black Lagoon","rarity":10,"aliases":[]},{"name":"Golden Kamuy","rarity":28,"aliases":[]},{"name":"Blue Period","rarity":28,"aliases":[]},{"name":"Snow White with the Red Hair","rarity":28,"aliases":[]},{"name":"Blue Box","rarity":28,"aliases":[]},{"name":"D.Gray-man","rarity":28,"aliases":[]},{"name":"Darker than Black","rarity":28,"aliases":[]},{"name":"Orange","rarity":28,"aliases":[]},{"name":"Silver Spoon","rarity":28,"aliases":["Gin no Saji"]},{"name":"Black Jack","rarity":30,"aliases":[]},{"name":"Blue Spring Ride","rarity":30,"aliases":["Ao Haru Ride"]},{"name":"Golden Time","rarity":30,"aliases":[]},{"name":"White Album","rarity":48,"aliases":[]},{"name":"Black Bullet","rarity":48,"aliases":[]},{"name":"Blue Giant","rarity":48,"aliases":[]},{"name":"Black Rock Shooter","rarity":48,"aliases":[]},{"name":"Black Cat","rarity":48,"aliases":[]},{"name":"Red Garden","rarity":55,"aliases":[]},{"name":"Redline","rarity":48,"aliases":[]},{"name":"Blue Submarine No. 6","rarity":55,"aliases":[]},{"name":"Blue Gender","rarity":55,"aliases":[]},{"name":"Scarlet Nexus","rarity":55,"aliases":[]},{"name":"Green Green","rarity":65,"aliases":[]},{"name":"Golden Boy","rarity":55,"aliases":[]},{"name":"The Black Summoner","rarity":55,"aliases":["Black Summoner"]},{"name":"Blue Reflection Ray","rarity":65,"aliases":[]}]},
 {"id":"timed-v4-descent-12-mind-control","anime":"mixed","category":"Any anime","text":"Name any anime character who can control minds.","note":"Takes over or commands other people's minds, bodies or actions","since":"2026-12-01","descent":"char","conceptId":"dec1-mind-control","top":"Lelouch Lamperouge","answers":[{"name":"Lelouch Lamperouge","rarity":0,"aliases":["Lelouch","Zero"]},{"name":"Hitoshi Shinso","rarity":10,"aliases":["Shinso"]},{"name":"Ino Yamanaka","rarity":10,"aliases":["Ino"]},{"name":"Makima","rarity":10,"aliases":[]},{"name":"Sosuke Aizen","rarity":10,"aliases":["Aizen"]},{"name":"Toge Inumaki","rarity":28,"aliases":["Inumaki"]},{"name":"Shisui Uchiha","rarity":28,"aliases":["Shisui"]},{"name":"Inoichi Yamanaka","rarity":28,"aliases":["Inoichi"]},{"name":"Illumi Zoldyck","rarity":28,"aliases":["Illumi"]},{"name":"Shalnark","rarity":28,"aliases":[]},{"name":"Donquixote Doflamingo","rarity":28,"aliases":["Doflamingo"]},{"name":"Misaki Shokuhou","rarity":28,"aliases":["Shokuhou"]},{"name":"Saiki Kusuo","rarity":30,"aliases":["Saiki"]},{"name":"Rohan Kishibe","rarity":30,"aliases":["Rohan"]},{"name":"Enrico Pucci","rarity":30,"aliases":["Pucci"]},{"name":"Dio Brando","rarity":30,"aliases":["Dio"]},{"name":"Charles zi Britannia","rarity":48,"aliases":["Charles"]},{"name":"Lucius Zogratis","rarity":48,"aliases":["Lucius"]},{"name":"Demiurge","rarity":48,"aliases":[]},{"name":"Kyusaku Yumeno","rarity":55,"aliases":["Kyusaku"]},{"name":"Jin-e Udo","rarity":65,"aliases":["Jin-e"]}]},
 {"id":"timed-v4-descent-12-foods","anime":"mixed","category":"Any anime","text":"Name any food or dish from an anime.","note":"An iconic named dish or food from a series","since":"2026-12-01","descent":"char","conceptId":"dec1-foods","top":"Ichiraku Ramen","answers":[{"name":"Ichiraku Ramen","rarity":0,"aliases":["Ramen"]},{"name":"Senzu Bean","rarity":10,"aliases":["Senzu","Sensu Bean"]},{"name":"Meat on the Bone","rarity":10,"aliases":["Manga Meat","Luffy's meat"]},{"name":"Dorayaki","rarity":10,"aliases":[]},{"name":"Anpan","rarity":28,"aliases":["Anpanman bread"]},{"name":"Chakra Pills","rarity":28,"aliases":["Akimichi food pills"]},{"name":"Bacon and Eggs","rarity":28,"aliases":["Howl's breakfast"]},{"name":"Ham Ramen","rarity":28,"aliases":["Ponyo's ramen"]},{"name":"Herring and Pumpkin Pie","rarity":30,"aliases":["Kiki's pie"]},{"name":"Egg on Toast","rarity":30,"aliases":["Laputa toast","Pazu's toast"]},{"name":"Meatball Spaghetti","rarity":30,"aliases":["Lupin's spaghetti"]},{"name":"Bell Peppers and Beef","rarity":30,"aliases":["Bebop bell peppers"]},{"name":"Chocolate Cornet","rarity":30,"aliases":["Choco cornet"]},{"name":"Peanuts","rarity":30,"aliases":["Anya's peanuts"]},{"name":"Strawberry Milk","rarity":48,"aliases":["Ichigo Gyunyu"]},{"name":"Dog Food","rarity":48,"aliases":["Hijikata's mayonnaise rice"]},{"name":"Ryuk's Apples","rarity":28,"aliases":["Apples","Apple"]},{"name":"Chaliapin Steak Don","rarity":48,"aliases":[]},{"name":"Transforming Furikake Gohan","rarity":48,"aliases":[]},{"name":"Gotcha Pork Roast","rarity":55,"aliases":[]},{"name":"Century Soup","rarity":55,"aliases":[]},{"name":"Poffins","rarity":55,"aliases":[]},{"name":"Poké Puffs","rarity":55,"aliases":["Poke Puffs"]},{"name":"Pokéblocks","rarity":55,"aliases":["Pokeblocks"]},{"name":"Sunflower Seeds","rarity":55,"aliases":["Hamtaro's sunflower seeds"]},{"name":"Giant Scorpion and Walking Mushroom Hot Pot","rarity":65,"aliases":["Scorpion hot pot"]},{"name":"Big Mom's Wedding Cake","rarity":65,"aliases":["Wedding Cake"]},{"name":"Meat Buns","rarity":65,"aliases":["Nikuman"]}]},
 {"id":"timed-v4-descent-12-school-clubs","anime":"mixed","category":"Any anime","text":"Name any anime about a school club that isn't a sports team.","note":"Most of the story follows a non-sports school club","since":"2026-12-01","descent":"title","conceptId":"dec1-school-clubs","top":"K-On!","answers":[{"name":"K-On!","rarity":0,"aliases":["K-On"]},{"name":"The Melancholy of Haruhi Suzumiya","rarity":10,"aliases":["Haruhi Suzumiya","SOS Brigade"]},{"name":"Hyouka","rarity":10,"aliases":[]},{"name":"Ouran High School Host Club","rarity":10,"aliases":["Ouran"]},{"name":"Love Live! School Idol Project","rarity":10,"aliases":["Love Live!","Love Live"]},{"name":"Laid-Back Camp","rarity":28,"aliases":["Yuru Camp"]},{"name":"Girls und Panzer","rarity":28,"aliases":[]},{"name":"Sound! Euphonium","rarity":28,"aliases":["Hibike! Euphonium"]},{"name":"My Teen Romantic Comedy SNAFU","rarity":28,"aliases":["Oregairu"]},{"name":"Chihayafuru","rarity":28,"aliases":[]},{"name":"Haganai","rarity":30,"aliases":["Boku wa Tomodachi ga Sukunai"]},{"name":"Kokoro Connect","rarity":30,"aliases":[]},{"name":"Keep Your Hands Off Eizouken!","rarity":30,"aliases":["Eizouken"]},{"name":"Genshiken","rarity":48,"aliases":[]},{"name":"Hanayamata","rarity":48,"aliases":[]},{"name":"Tari Tari","rarity":48,"aliases":[]},{"name":"Saki","rarity":48,"aliases":[]},{"name":"Asobi Asobase","rarity":48,"aliases":[]},{"name":"Sket Dance","rarity":48,"aliases":[]},{"name":"Anime-Gataris","rarity":65,"aliases":[]}]},
 {"id":"timed-v4-descent-12-demon-hunters","anime":"mixed","category":"Any anime","text":"Name any anime demon hunter or exorcist.","note":"Fights demons, devils, curses or evil spirits as their calling","since":"2026-12-01","descent":"char","conceptId":"dec1-demon-hunters","top":"Tanjiro Kamado","answers":[{"name":"Tanjiro Kamado","rarity":0,"aliases":["Tanjiro"]},{"name":"Zenitsu Agatsuma","rarity":10,"aliases":["Zenitsu"]},{"name":"Inosuke Hashibira","rarity":10,"aliases":["Inosuke"]},{"name":"Rin Okumura","rarity":10,"aliases":["Rin"]},{"name":"Yuji Itadori","rarity":10,"aliases":["Yuji","Itadori"]},{"name":"Satoru Gojo","rarity":10,"aliases":["Gojo"]},{"name":"Denji","rarity":10,"aliases":["Chainsaw Man"]},{"name":"Megumi Fushiguro","rarity":28,"aliases":["Megumi"]},{"name":"Nobara Kugisaki","rarity":28,"aliases":["Nobara"]},{"name":"Kanao Tsuyuri","rarity":28,"aliases":["Kanao"]},{"name":"Genya Shinazugawa","rarity":28,"aliases":["Genya"]},{"name":"Kyojuro Rengoku","rarity":28,"aliases":["Rengoku"]},{"name":"Giyu Tomioka","rarity":28,"aliases":["Giyu"]},{"name":"Shinobu Kocho","rarity":28,"aliases":["Shinobu"]},{"name":"Yukio Okumura","rarity":28,"aliases":["Yukio"]},{"name":"Aki Hayakawa","rarity":28,"aliases":["Aki"]},{"name":"Allen Walker","rarity":30,"aliases":["Allen"]},{"name":"Miroku","rarity":30,"aliases":[]},{"name":"Sango","rarity":30,"aliases":[]},{"name":"Kikyo","rarity":30,"aliases":[]},{"name":"Maki Zenin","rarity":30,"aliases":["Maki"]},{"name":"Yuta Okkotsu","rarity":30,"aliases":["Yuta"]},{"name":"Kento Nanami","rarity":30,"aliases":["Nanami"]},{"name":"Power","rarity":30,"aliases":[]},{"name":"Kishibe","rarity":48,"aliases":[]},{"name":"Himeno","rarity":48,"aliases":[]},{"name":"Shura Kirigakure","rarity":48,"aliases":["Shura"]},{"name":"Lenalee Lee","rarity":48,"aliases":["Lenalee"]},{"name":"Yu Kanda","rarity":48,"aliases":["Kanda"]},{"name":"Lavi","rarity":48,"aliases":[]},{"name":"Alucard","rarity":48,"aliases":[]},{"name":"Alexander Anderson","rarity":48,"aliases":["Anderson"]},{"name":"Integra Hellsing","rarity":48,"aliases":["Integra"]},{"name":"D","rarity":48,"aliases":["Vampire Hunter D"]},{"name":"Rokuro Enmado","rarity":55,"aliases":["Rokuro"]},{"name":"Benio Adashino","rarity":55,"aliases":["Benio"]},{"name":"Yoshimori Sumimura","rarity":55,"aliases":["Yoshimori"]},{"name":"Tokine Yukimura","rarity":55,"aliases":["Tokine"]},{"name":"Yuichiro Hyakuya","rarity":55,"aliases":["Yuichiro"]}]}
]);
// December 2 Descent #13: new questions written for this day, reviewed as prompts before answers were added.
questions.push(...[
 {"id":"timed-v4-descent-13-dual-swords","anime":"mixed","category":"Any anime","text":"Name any anime character who fights with two swords at once.","note":"Dual-wields swords or blades as a main style","since":"2026-12-02","descent":"char","conceptId":"dec2-dual-swords","top":"Kirito","answers":[{"name":"Kirito","rarity":0,"aliases":["Kazuto Kirigaya"]},{"name":"Roronoa Zoro","rarity":10,"aliases":["Zoro"]},{"name":"Levi Ackerman","rarity":10,"aliases":["Levi"]},{"name":"Tengen Uzui","rarity":10,"aliases":["Tengen"]},{"name":"Inosuke Hashibira","rarity":10,"aliases":["Inosuke"]},{"name":"Mikasa Ackerman","rarity":28,"aliases":["Mikasa"]},{"name":"Shunsui Kyoraku","rarity":28,"aliases":["Kyoraku"]},{"name":"Jushiro Ukitake","rarity":28,"aliases":["Ukitake"]},{"name":"Ichigo Kurosaki","rarity":28,"aliases":["Ichigo"]},{"name":"Asta","rarity":28,"aliases":[]},{"name":"Erza Scarlet","rarity":30,"aliases":["Erza"]},{"name":"Archer","rarity":30,"aliases":["Emiya"]},{"name":"Shirou Emiya","rarity":30,"aliases":["Emiya Shirou"]},{"name":"Yor Forger","rarity":30,"aliases":["Yor"]},{"name":"Thorfinn","rarity":30,"aliases":[]},{"name":"Sunraku","rarity":55,"aliases":[]}]},
 {"id":"timed-v4-descent-13-undead","anime":"mixed","category":"Any anime","text":"Name any anime zombie or undead character.","note":"Dead but still walking: zombies, skeletons, liches and corpses brought to life; vampires do not count","since":"2026-12-02","descent":"char","conceptId":"dec2-undead","top":"Brook","answers":[{"name":"Brook","rarity":0,"aliases":[]},{"name":"Zombieman","rarity":10,"aliases":[]},{"name":"Ainz Ooal Gown","rarity":10,"aliases":["Ainz","Momonga"]},{"name":"Sakura Minamoto","rarity":10,"aliases":["Sakura"]},{"name":"Saki Nikaido","rarity":28,"aliases":["Saki"]},{"name":"Ai Mizuno","rarity":28,"aliases":[]},{"name":"Junko Konno","rarity":28,"aliases":["Junko"]},{"name":"Yugiri","rarity":30,"aliases":[]},{"name":"Lily Hoshikawa","rarity":30,"aliases":["Lily"]},{"name":"Tae Yamada","rarity":30,"aliases":["Tae"]},{"name":"Wiz","rarity":28,"aliases":[]},{"name":"Andy","rarity":28,"aliases":["Undead Andy"]},{"name":"Sid Barrett","rarity":48,"aliases":["Sid"]},{"name":"Ryuma","rarity":48,"aliases":[]},{"name":"Oars","rarity":48,"aliases":[]},{"name":"Cindry","rarity":55,"aliases":["Victoria Cindry"]},{"name":"Rea Sanka","rarity":48,"aliases":["Rea"]},{"name":"Ayumu Aikawa","rarity":48,"aliases":["Ayumu"]},{"name":"Makina Hoshimura","rarity":55,"aliases":["Makina"]}]},
 {"id":"timed-v4-descent-13-one-word-titles","anime":"mixed","category":"Any anime","text":"Name any anime with a one-word title.","note":"The official English title is a single word","since":"2026-12-02","descent":"title","conceptId":"dec2-one-word-titles","top":"Naruto","answers":[{"name":"Naruto","rarity":0,"aliases":[]},{"name":"Bleach","rarity":10,"aliases":[]},{"name":"Monster","rarity":10,"aliases":[]},{"name":"Gintama","rarity":10,"aliases":[]},{"name":"Inuyasha","rarity":10,"aliases":[]},{"name":"Erased","rarity":10,"aliases":[]},{"name":"Parasyte","rarity":10,"aliases":[]},{"name":"Hellsing","rarity":10,"aliases":[]},{"name":"Berserk","rarity":10,"aliases":[]},{"name":"Overlord","rarity":10,"aliases":[]},{"name":"Haikyu!!","rarity":10,"aliases":["Haikyuu"]},{"name":"Toradora!","rarity":28,"aliases":["Toradora"]},{"name":"Clannad","rarity":28,"aliases":[]},{"name":"Another","rarity":28,"aliases":[]},{"name":"Trigun","rarity":28,"aliases":[]},{"name":"Claymore","rarity":28,"aliases":[]},{"name":"Akira","rarity":28,"aliases":[]},{"name":"Baccano!","rarity":28,"aliases":["Baccano"]},{"name":"Durarara!!","rarity":28,"aliases":["Durarara"]},{"name":"Horimiya","rarity":28,"aliases":[]},{"name":"Nana","rarity":28,"aliases":[]},{"name":"Gantz","rarity":28,"aliases":[]},{"name":"Dororo","rarity":28,"aliases":[]},{"name":"Hyouka","rarity":28,"aliases":[]},{"name":"Beastars","rarity":28,"aliases":[]},{"name":"Megalobox","rarity":28,"aliases":[]},{"name":"Noragami","rarity":28,"aliases":[]},{"name":"Charlotte","rarity":28,"aliases":[]},{"name":"Pluto","rarity":28,"aliases":[]},{"name":"Kingdom","rarity":28,"aliases":[]},{"name":"Ajin","rarity":28,"aliases":[]},{"name":"Orange","rarity":28,"aliases":[]},{"name":"Boruto","rarity":28,"aliases":[]},{"name":"Pokémon","rarity":28,"aliases":["Pokemon"]},{"name":"Digimon","rarity":28,"aliases":[]},{"name":"Planetes","rarity":30,"aliases":[]},{"name":"Mushishi","rarity":30,"aliases":[]},{"name":"Barakamon","rarity":30,"aliases":[]},{"name":"Shirobako","rarity":30,"aliases":[]},{"name":"Nichijou","rarity":30,"aliases":[]},{"name":"Aria","rarity":30,"aliases":[]},{"name":"Kakegurui","rarity":30,"aliases":[]},{"name":"Kekkaishi","rarity":30,"aliases":[]},{"name":"Chobits","rarity":30,"aliases":[]},{"name":"Beyblade","rarity":30,"aliases":[]},{"name":"Yu-Gi-Oh!","rarity":30,"aliases":["Yu-Gi-Oh"]},{"name":"Tsurune","rarity":48,"aliases":[]},{"name":"Chihayafuru","rarity":48,"aliases":[]},{"name":"Slayers","rarity":48,"aliases":[]},{"name":"Kaiji","rarity":48,"aliases":[]},{"name":"Akagi","rarity":48,"aliases":[]},{"name":"Toriko","rarity":48,"aliases":[]},{"name":"Magi","rarity":48,"aliases":[]},{"name":"Inuyashiki","rarity":48,"aliases":[]},{"name":"Psycho-Pass","rarity":48,"aliases":[]}]},
 {"id":"timed-v4-descent-13-blood-powers","anime":"mixed","category":"Any anime","text":"Name any anime character who uses blood as a weapon or power.","note":"Shapes, hardens or controls blood in battle","since":"2026-12-02","descent":"char","conceptId":"dec2-blood-powers","top":"Choso","answers":[{"name":"Choso","rarity":0,"aliases":[]},{"name":"Power","rarity":10,"aliases":[]},{"name":"Nezuko Kamado","rarity":10,"aliases":["Nezuko"]},{"name":"Himiko Toga","rarity":10,"aliases":["Toga"]},{"name":"Stain","rarity":28,"aliases":["Hero Killer Stain"]},{"name":"Noritoshi Kamo","rarity":28,"aliases":["Kamo"]},{"name":"Gyutaro","rarity":28,"aliases":[]},{"name":"Hidan","rarity":28,"aliases":[]},{"name":"Vanica Zogratis","rarity":30,"aliases":["Vanica"]},{"name":"Sekijiro Kan","rarity":48,"aliases":["Vlad King"]},{"name":"Eso","rarity":55,"aliases":[]},{"name":"Kechizu","rarity":55,"aliases":[]},{"name":"Saya Otonashi","rarity":55,"aliases":["Saya"]}]},
 {"id":"timed-v4-descent-13-worlds","anime":"mixed","category":"Any anime","text":"Name any fictional planet, world or realm from an anime.","note":"A named planet, dimension or otherworldly realm","since":"2026-12-02","descent":"char","conceptId":"dec2-worlds","top":"Namek","answers":[{"name":"Namek","rarity":0,"aliases":["Planet Namek"]},{"name":"Planet Vegeta","rarity":10,"aliases":[]},{"name":"Soul Society","rarity":10,"aliases":[]},{"name":"Hueco Mundo","rarity":10,"aliases":[]},{"name":"Aincrad","rarity":28,"aliases":[]},{"name":"Alfheim","rarity":28,"aliases":["ALfheim Online"]},{"name":"Spirit World","rarity":28,"aliases":["Reikai"]},{"name":"Demon World","rarity":28,"aliases":["Makai"]},{"name":"Gehenna","rarity":28,"aliases":[]},{"name":"Assiah","rarity":48,"aliases":[]},{"name":"Sadala","rarity":48,"aliases":[]},{"name":"King Kai's Planet","rarity":48,"aliases":["North Kai's Planet"]},{"name":"Beerus's Planet","rarity":48,"aliases":[]},{"name":"Planet Freeza 79","rarity":55,"aliases":[]},{"name":"Underworld","rarity":30,"aliases":[]},{"name":"The Dark Continent","rarity":48,"aliases":["Dark Continent"]},{"name":"Gamilas","rarity":55,"aliases":[]},{"name":"Iscandar","rarity":55,"aliases":[]},{"name":"Planet Zi","rarity":55,"aliases":[]},{"name":"Hell","rarity":30,"aliases":["Jigoku"]}]},
 {"id":"timed-v4-descent-13-superheroes","anime":"mixed","category":"Any anime","text":"Name any superhero anime.","note":"Costumed or professional heroes with powers are the focus","since":"2026-12-02","descent":"title","conceptId":"dec2-superheroes","top":"My Hero Academia","answers":[{"name":"My Hero Academia","rarity":0,"aliases":["Boku no Hero Academia"]},{"name":"One Punch Man","rarity":10,"aliases":[]},{"name":"Tiger & Bunny","rarity":10,"aliases":["Tiger and Bunny"]},{"name":"My Hero Academia: Vigilantes","rarity":28,"aliases":["Vigilantes"]},{"name":"Samurai Flamenco","rarity":28,"aliases":[]},{"name":"SSSS.Gridman","rarity":28,"aliases":["Gridman"]},{"name":"Ultraman","rarity":28,"aliases":[]},{"name":"Gatchaman Crowds","rarity":30,"aliases":[]},{"name":"Science Ninja Team Gatchaman","rarity":30,"aliases":["Gatchaman"]},{"name":"Cyborg 009","rarity":30,"aliases":[]},{"name":"Astro Boy","rarity":30,"aliases":[]},{"name":"Batman Ninja","rarity":48,"aliases":[]},{"name":"Concrete Revolutio","rarity":55,"aliases":[]},{"name":"Iron Man (anime)","rarity":55,"aliases":["Marvel Anime: Iron Man"]},{"name":"X-Men (anime)","rarity":55,"aliases":["Marvel Anime: X-Men"]},{"name":"Wolverine (anime)","rarity":55,"aliases":["Marvel Anime: Wolverine"]},{"name":"Blade (anime)","rarity":55,"aliases":["Marvel Anime: Blade"]}]},
 {"id":"timed-v4-descent-13-sound-powers","anime":"mixed","category":"Any anime","text":"Name any anime character who uses sound or music as a weapon.","note":"Sound waves, songs or instruments are how they fight","since":"2026-12-02","descent":"char","conceptId":"dec2-sound-powers","top":"Tengen Uzui","answers":[{"name":"Tengen Uzui","rarity":0,"aliases":["Tengen"]},{"name":"Kyoka Jiro","rarity":10,"aliases":["Jiro","Earphone Jack"]},{"name":"Present Mic","rarity":10,"aliases":["Hizashi Yamada"]},{"name":"Brook","rarity":10,"aliases":[]},{"name":"Uta","rarity":28,"aliases":[]},{"name":"Dosu Kinuta","rarity":28,"aliases":["Dosu"]},{"name":"Tayuya","rarity":28,"aliases":[]},{"name":"Kyogai","rarity":28,"aliases":[]},{"name":"Nakime","rarity":28,"aliases":[]},{"name":"Koichi Hirose","rarity":28,"aliases":["Koichi"]},{"name":"Kaname Tosen","rarity":30,"aliases":["Tosen"]},{"name":"Scratchmen Apoo","rarity":30,"aliases":["Apoo"]},{"name":"Melody","rarity":30,"aliases":[]},{"name":"Bonolenov Ndongo","rarity":48,"aliases":["Bonolenov"]},{"name":"Nonon Jakuzure","rarity":48,"aliases":["Nonon"]},{"name":"Lynn Minmay","rarity":48,"aliases":["Minmay"]},{"name":"Basara Nekki","rarity":48,"aliases":["Basara"]},{"name":"Sheryl Nome","rarity":48,"aliases":["Sheryl"]},{"name":"Ranka Lee","rarity":48,"aliases":["Ranka"]},{"name":"Hibiki Tachibana","rarity":48,"aliases":["Hibiki"]},{"name":"Tsubasa Kazanari","rarity":55,"aliases":["Tsubasa"]},{"name":"Chris Yukine","rarity":55,"aliases":["Chris"]}]}
]);
// December 3 Descent #14: new questions written for this day, reviewed as prompts before answers were added.
questions.push(...[
 {"id":"timed-v4-descent-14-plant-powers","anime":"mixed","category":"Any anime","text":"Name any anime character who uses plant or nature powers.","note":"Grows, controls or becomes plants, trees or flowers","since":"2026-12-03","descent":"char","conceptId":"dec3-plant-powers","top":"Hashirama Senju","answers":[{"name":"Hashirama Senju","rarity":0,"aliases":["Hashirama"]},{"name":"Yamato","rarity":10,"aliases":["Tenzo"]},{"name":"Kurama","rarity":10,"aliases":["Shuichi Minamino"]},{"name":"Hanami","rarity":10,"aliases":[]},{"name":"Zetsu","rarity":28,"aliases":["White Zetsu"]},{"name":"Madara Uchiha","rarity":28,"aliases":["Madara"]},{"name":"Ibara Shiozaki","rarity":28,"aliases":["Shiozaki"]},{"name":"Mimosa Vermillion","rarity":28,"aliases":["Mimosa"]},{"name":"William Vangeance","rarity":28,"aliases":["Vangeance"]},{"name":"Usopp","rarity":28,"aliases":[]},{"name":"Aramaki","rarity":28,"aliases":["Ryokugyu","Green Bull"]},{"name":"Obito Uchiha","rarity":48,"aliases":["Obito"]},{"name":"Danzo Shimura","rarity":48,"aliases":["Danzo"]},{"name":"Droy","rarity":48,"aliases":[]},{"name":"King","rarity":48,"aliases":["Harlequin"]},{"name":"Totoro","rarity":48,"aliases":[]},{"name":"Mare Bello Fiore","rarity":55,"aliases":["Mare"]},{"name":"Forest Spirit","rarity":55,"aliases":["Shishigami"]}]},
 {"id":"timed-v4-descent-14-spiky-hair","anime":"mixed","category":"Any anime","text":"Name any anime character with spiky hair.","note":"Their hair sticks up in sharp spikes","since":"2026-12-03","descent":"char","conceptId":"dec3-spiky-hair","top":"Goku","answers":[{"name":"Goku","rarity":0,"aliases":["Son Goku"]},{"name":"Naruto Uzumaki","rarity":10,"aliases":["Naruto"]},{"name":"Vegeta","rarity":10,"aliases":[]},{"name":"Sasuke Uchiha","rarity":10,"aliases":["Sasuke"]},{"name":"Kakashi Hatake","rarity":10,"aliases":["Kakashi"]},{"name":"Ichigo Kurosaki","rarity":10,"aliases":["Ichigo"]},{"name":"Katsuki Bakugo","rarity":10,"aliases":["Bakugo"]},{"name":"Yugi Muto","rarity":10,"aliases":["Yugi"]},{"name":"Gon Freecss","rarity":10,"aliases":["Gon"]},{"name":"Killua Zoldyck","rarity":28,"aliases":["Killua"]},{"name":"Natsu Dragneel","rarity":28,"aliases":["Natsu"]},{"name":"Gohan","rarity":28,"aliases":["Son Gohan"]},{"name":"Trunks","rarity":28,"aliases":[]},{"name":"Goten","rarity":28,"aliases":["Son Goten"]},{"name":"Eijiro Kirishima","rarity":28,"aliases":["Kirishima"]},{"name":"Kyojuro Rengoku","rarity":28,"aliases":["Rengoku"]},{"name":"Kenpachi Zaraki","rarity":28,"aliases":["Kenpachi"]},{"name":"Toshiro Hitsugaya","rarity":28,"aliases":["Hitsugaya"]},{"name":"Hiei","rarity":28,"aliases":[]},{"name":"Kamina","rarity":28,"aliases":[]},{"name":"Asta","rarity":28,"aliases":[]},{"name":"Shoyo Hinata","rarity":28,"aliases":["Hinata"]},{"name":"Kotaro Bokuto","rarity":28,"aliases":["Bokuto"]},{"name":"Tsunayoshi Sawada","rarity":28,"aliases":["Tsuna"]},{"name":"Denji","rarity":28,"aliases":[]},{"name":"Megumi Fushiguro","rarity":28,"aliases":["Megumi"]},{"name":"Satoru Gojo","rarity":28,"aliases":["Gojo"]},{"name":"Minato Namikaze","rarity":28,"aliases":["Minato"]},{"name":"Jiraiya","rarity":28,"aliases":[]},{"name":"Eustass Kid","rarity":28,"aliases":["Kid"]},{"name":"Vash the Stampede","rarity":28,"aliases":["Vash"]},{"name":"Black Star","rarity":28,"aliases":[]},{"name":"Renji Abarai","rarity":48,"aliases":["Renji"]},{"name":"Grimmjow Jaegerjaquez","rarity":48,"aliases":["Grimmjow"]},{"name":"Jaden Yuki","rarity":48,"aliases":["Judai Yuki"]},{"name":"Simon","rarity":48,"aliases":[]},{"name":"Tetsuro Kuroo","rarity":48,"aliases":["Kuroo"]},{"name":"Yuji Itadori","rarity":48,"aliases":["Yuji"]},{"name":"Marco","rarity":48,"aliases":[]},{"name":"Ash Ketchum","rarity":48,"aliases":["Ash"]},{"name":"Tai Kamiya","rarity":48,"aliases":["Taichi Yagami"]},{"name":"Seiya","rarity":48,"aliases":["Pegasus Seiya"]},{"name":"Soul Eater Evans","rarity":48,"aliases":["Soul"]},{"name":"Zenitsu Agatsuma","rarity":55,"aliases":["Zenitsu"]},{"name":"Izuku Midoriya","rarity":55,"aliases":["Deku"]}]},
 {"id":"timed-v4-descent-14-comedy","anime":"mixed","category":"Any anime","text":"Name any comedy anime.","note":"Comedy is the main point of the show","since":"2026-12-03","descent":"title","conceptId":"dec3-comedy","top":"Gintama","answers":[{"name":"Gintama","rarity":0,"aliases":[]},{"name":"KonoSuba","rarity":10,"aliases":["Konosuba"]},{"name":"One Punch Man","rarity":10,"aliases":[]},{"name":"Nichijou","rarity":10,"aliases":["My Ordinary Life"]},{"name":"The Disastrous Life of Saiki K.","rarity":10,"aliases":["Saiki K.","Saiki Kusuo no Psi-nan"]},{"name":"Kaguya-sama: Love Is War","rarity":10,"aliases":["Kaguya-sama"]},{"name":"Grand Blue","rarity":10,"aliases":[]},{"name":"Asobi Asobase","rarity":28,"aliases":[]},{"name":"Daily Lives of High School Boys","rarity":28,"aliases":["Danshi Koukousei no Nichijou"]},{"name":"Hinamatsuri","rarity":28,"aliases":[]},{"name":"Gekkan Shoujo Nozaki-kun","rarity":28,"aliases":["Monthly Girls' Nozaki-kun","Nozaki-kun"]},{"name":"Azumanga Daioh","rarity":28,"aliases":[]},{"name":"Lucky Star","rarity":28,"aliases":[]},{"name":"Ouran High School Host Club","rarity":28,"aliases":["Ouran"]},{"name":"Mob Psycho 100","rarity":30,"aliases":[]},{"name":"Spy x Family","rarity":28,"aliases":["Spy Family"]},{"name":"The Devil Is a Part-Timer!","rarity":28,"aliases":["Hataraku Maou-sama"]},{"name":"Komi Can't Communicate","rarity":28,"aliases":["Komi-san"]},{"name":"Sakamoto Days","rarity":30,"aliases":[]},{"name":"Detroit Metal City","rarity":48,"aliases":[]},{"name":"Cromartie High School","rarity":48,"aliases":[]},{"name":"Excel Saga","rarity":48,"aliases":[]},{"name":"Bobobo-bo Bo-bobo","rarity":48,"aliases":["Bobobo"]},{"name":"Pop Team Epic","rarity":48,"aliases":[]},{"name":"Hetalia: Axis Powers","rarity":48,"aliases":["Hetalia"]},{"name":"The Way of the Househusband","rarity":48,"aliases":["Gokushufudou"]},{"name":"Tanaka-kun Is Always Listless","rarity":48,"aliases":[]},{"name":"Haven't You Heard? I'm Sakamoto","rarity":48,"aliases":["Sakamoto desu ga?"]},{"name":"Kobayashi's Dragon Maid","rarity":30,"aliases":["Miss Kobayashi's Dragon Maid"]},{"name":"Prison School","rarity":48,"aliases":[]},{"name":"Sket Dance","rarity":48,"aliases":[]},{"name":"Isekai Quartet","rarity":55,"aliases":[]},{"name":"Teasing Master Takagi-san","rarity":30,"aliases":["Takagi-san"]},{"name":"Nisekoi","rarity":48,"aliases":[]},{"name":"Crayon Shin-chan","rarity":28,"aliases":["Shin-chan"]},{"name":"Dr. Slump","rarity":48,"aliases":[]},{"name":"Ranma ½","rarity":28,"aliases":["Ranma 1/2","Ranma"]},{"name":"Urusei Yatsura","rarity":30,"aliases":[]}]},
 {"id":"timed-v4-descent-14-student-council","anime":"mixed","category":"Any anime","text":"Name any anime character who is on a student council.","note":"A member or officer of a school student council","since":"2026-12-03","descent":"char","conceptId":"dec3-student-council","top":"Kaguya Shinomiya","answers":[{"name":"Kaguya Shinomiya","rarity":0,"aliases":["Kaguya"]},{"name":"Miyuki Shirogane","rarity":10,"aliases":["Shirogane"]},{"name":"Chika Fujiwara","rarity":10,"aliases":["Chika"]},{"name":"Yu Ishigami","rarity":10,"aliases":["Ishigami"]},{"name":"Misaki Ayuzawa","rarity":10,"aliases":["Misaki"]},{"name":"Satsuki Kiryuin","rarity":10,"aliases":["Satsuki"]},{"name":"Miko Iino","rarity":28,"aliases":["Iino"]},{"name":"Kirari Momobami","rarity":28,"aliases":["Kirari"]},{"name":"Sayaka Igarashi","rarity":28,"aliases":["Sayaka"]},{"name":"Ririka Momobami","rarity":30,"aliases":["Ririka"]},{"name":"Yuki Sohma","rarity":28,"aliases":["Yuki"]},{"name":"Milly Ashford","rarity":28,"aliases":["Milly"]},{"name":"Rivalz Cardemonde","rarity":48,"aliases":["Rivalz"]},{"name":"Gakushu Asano","rarity":28,"aliases":["Asano"]},{"name":"Medaka Kurokami","rarity":28,"aliases":["Medaka"]},{"name":"Zenkichi Hitoyoshi","rarity":48,"aliases":["Zenkichi"]},{"name":"Yusaku Kitamura","rarity":48,"aliases":["Kitamura"]},{"name":"Iroha Isshiki","rarity":48,"aliases":["Iroha"]},{"name":"Manabu Horikita","rarity":48,"aliases":[]},{"name":"Mari Kurihara","rarity":48,"aliases":["Mari"]},{"name":"Ken Sugisaki","rarity":55,"aliases":[]},{"name":"Kurimu Sakurano","rarity":55,"aliases":["Kurimu"]},{"name":"Anna Nishikinomiya","rarity":55,"aliases":["Anna"]}]},
 {"id":"timed-v4-descent-14-magic-items","anime":"mixed","category":"Any anime","text":"Name any magical item or artifact from an anime.","note":"A named object with special or magical power, not a weapon","since":"2026-12-03","descent":"char","conceptId":"dec3-magic-items","top":"Death Note","answers":[{"name":"Death Note","rarity":0,"aliases":[]},{"name":"Dragon Balls","rarity":10,"aliases":["Dragon Ball"]},{"name":"Philosopher's Stone","rarity":10,"aliases":["Philosophers Stone"]},{"name":"Shikon Jewel","rarity":10,"aliases":["Shikon no Tama","Jewel of Four Souls"]},{"name":"Hogyoku","rarity":10,"aliases":["Hougyoku"]},{"name":"Poké Ball","rarity":10,"aliases":["Poke Ball","Pokeball"]},{"name":"Sukuna's Fingers","rarity":28,"aliases":["Sukuna finger"]},{"name":"Clow Cards","rarity":28,"aliases":["Sakura Cards"]},{"name":"Silver Crystal","rarity":28,"aliases":["Imperium Silver Crystal","Legendary Silver Crystal"]},{"name":"Holy Grail","rarity":28,"aliases":[]},{"name":"Millennium Puzzle","rarity":28,"aliases":[]},{"name":"Soul Gem","rarity":28,"aliases":[]},{"name":"Stone Mask","rarity":28,"aliases":[]},{"name":"Prison Realm","rarity":28,"aliases":["Gokumonkyo"]},{"name":"Stand Arrow","rarity":30,"aliases":[]},{"name":"Grief Seed","rarity":30,"aliases":[]},{"name":"Potara Earrings","rarity":30,"aliases":["Potara"]},{"name":"Super Dragon Balls","rarity":30,"aliases":[]},{"name":"Anywhere Door","rarity":30,"aliases":["Dokodemo Door"]},{"name":"Bamboo-copter","rarity":30,"aliases":["Take-copter"]},{"name":"Digivice","rarity":30,"aliases":[]},{"name":"Grimoire","rarity":30,"aliases":["Five-leaf grimoire"]},{"name":"Poneglyph","rarity":30,"aliases":["Poneglyphs"]},{"name":"Vivre Card","rarity":48,"aliases":[]},{"name":"Red Stone of Aja","rarity":48,"aliases":["Super Aja"]},{"name":"Saint's Corpse","rarity":48,"aliases":["Holy Corpse"]},{"name":"Jewel Seed","rarity":48,"aliases":[]},{"name":"Moon Stick","rarity":55,"aliases":[]},{"name":"Cutie Moon Rod","rarity":55,"aliases":[]},{"name":"Sealing Wand","rarity":55,"aliases":["Clow Key"]}]},
 {"id":"timed-v4-descent-14-at-sea","anime":"mixed","category":"Any anime","text":"Name any anime set mostly at sea.","note":"Most of the story happens on or under the ocean","since":"2026-12-03","descent":"title","conceptId":"dec3-at-sea","top":"One Piece","answers":[{"name":"One Piece","rarity":0,"aliases":[]},{"name":"Ponyo","rarity":10,"aliases":["Ponyo on the Cliff by the Sea"]},{"name":"Nadia: The Secret of Blue Water","rarity":10,"aliases":["Nadia"]},{"name":"Arpeggio of Blue Steel","rarity":28,"aliases":[]},{"name":"Grand Blue","rarity":28,"aliases":[]},{"name":"Children of the Sea","rarity":28,"aliases":["Kaijuu no Kodomo"]},{"name":"High School Fleet","rarity":28,"aliases":["Haifuri"]},{"name":"Kantai Collection","rarity":30,"aliases":["KanColle"]},{"name":"Black Lagoon","rarity":30,"aliases":[]},{"name":"Blue Submarine No. 6","rarity":48,"aliases":[]},{"name":"Tsuritama","rarity":48,"aliases":[]},{"name":"Lu over the Wall","rarity":48,"aliases":[]},{"name":"Nagi-Asu: A Lull in the Sea","rarity":48,"aliases":["A Lull in the Sea"]},{"name":"Mermaid Melody Pichi Pichi Pitch","rarity":55,"aliases":[]},{"name":"Umi Monogatari","rarity":65,"aliases":[]}]},
 {"id":"timed-v4-descent-14-staffs-wands","anime":"mixed","category":"Any anime","text":"Name any anime character who fights with a staff or wand.","note":"A staff, rod or wand is their main tool in battle","since":"2026-12-03","descent":"char","conceptId":"dec3-staffs-wands","top":"Frieren","answers":[{"name":"Frieren","rarity":0,"aliases":[]},{"name":"Fern","rarity":10,"aliases":[]},{"name":"Megumin","rarity":10,"aliases":[]},{"name":"Sakura Kinomoto","rarity":10,"aliases":["Sakura"]},{"name":"Sailor Moon","rarity":10,"aliases":["Usagi Tsukino"]},{"name":"Goku","rarity":28,"aliases":["Son Goku"]},{"name":"Aqua","rarity":28,"aliases":[]},{"name":"Rudeus Greyrat","rarity":28,"aliases":["Rudeus"]},{"name":"Roxy Migurdia","rarity":28,"aliases":["Roxy"]},{"name":"Marcille Donato","rarity":28,"aliases":["Marcille"]},{"name":"Priestess","rarity":28,"aliases":[]},{"name":"Ainz Ooal Gown","rarity":28,"aliases":["Ainz"]},{"name":"Jaken","rarity":28,"aliases":[]},{"name":"Atsuko Kagari","rarity":28,"aliases":["Akko"]},{"name":"Nanoha Takamachi","rarity":28,"aliases":["Nanoha"]},{"name":"Noelle Silva","rarity":30,"aliases":["Noelle"]},{"name":"Merlin","rarity":30,"aliases":[]},{"name":"Yunyun","rarity":30,"aliases":[]},{"name":"Diana Cavendish","rarity":30,"aliases":["Diana"]},{"name":"Lotte Jansson","rarity":48,"aliases":["Lotte"]},{"name":"Sucy Manbavaran","rarity":48,"aliases":["Sucy"]},{"name":"Doremi Harukaze","rarity":48,"aliases":["Doremi"]},{"name":"Illyasviel von Einzbern","rarity":48,"aliases":["Illya"]},{"name":"Dark Magician","rarity":48,"aliases":[]},{"name":"Hiruzen Sarutobi","rarity":48,"aliases":["Hiruzen"]},{"name":"Genryusai Shigekuni Yamamoto","rarity":55,"aliases":["Yamamoto"]}]}
]);
// December 4 Descent #15: new questions written for this day, reviewed as prompts before answers were added.
questions.push(...[
 {"id":"timed-v4-descent-15-immortals","anime":"mixed","category":"Any anime","text":"Name any anime character who is immortal.","note":"Cannot die of age or ordinary wounds in their story","since":"2026-12-04","descent":"char","conceptId":"dec4-immortals","top":"Hidan","answers":[{"name":"Hidan","rarity":0,"aliases":[]},{"name":"C.C.","rarity":10,"aliases":["CC"]},{"name":"Ban","rarity":10,"aliases":["Undead Ban"]},{"name":"Zombieman","rarity":10,"aliases":[]},{"name":"Fushi","rarity":10,"aliases":[]},{"name":"Manji","rarity":10,"aliases":[]},{"name":"Kakuzu","rarity":28,"aliases":[]},{"name":"Andy","rarity":28,"aliases":["Undead Andy"]},{"name":"Alucard","rarity":28,"aliases":[]},{"name":"Zamasu","rarity":28,"aliases":["Fused Zamasu"]},{"name":"Meliodas","rarity":28,"aliases":[]},{"name":"Zeref Dragneel","rarity":28,"aliases":["Zeref"]},{"name":"Isaac Dian","rarity":28,"aliases":["Isaac"]},{"name":"Miria Harvent","rarity":28,"aliases":["Miria"]},{"name":"Firo Prochainezo","rarity":28,"aliases":["Firo"]},{"name":"Mavis Vermillion","rarity":48,"aliases":["Mavis"]},{"name":"Szilard Quates","rarity":48,"aliases":["Szilard"]},{"name":"Elmer C. Albatross","rarity":48,"aliases":["Elmer"]},{"name":"Kenjaku","rarity":48,"aliases":[]},{"name":"Kinji Hakari","rarity":48,"aliases":["Hakari"]},{"name":"Kyubey","rarity":48,"aliases":[]}]},
 {"id":"timed-v4-descent-15-mind-readers","anime":"mixed","category":"Any anime","text":"Name any anime character who can read minds.","note":"Hears or sees other people's thoughts or memories","since":"2026-12-04","descent":"char","conceptId":"dec4-mind-readers","top":"Saiki Kusuo","answers":[{"name":"Saiki Kusuo","rarity":0,"aliases":["Saiki"]},{"name":"Anya Forger","rarity":10,"aliases":["Anya"]},{"name":"Pakunoda","rarity":10,"aliases":[]},{"name":"Haruka Kotoura","rarity":28,"aliases":["Kotoura"]},{"name":"Mao","rarity":28,"aliases":[]},{"name":"Ino Yamanaka","rarity":28,"aliases":["Ino"]},{"name":"Inoichi Yamanaka","rarity":28,"aliases":["Inoichi"]},{"name":"Misaki Shokuhou","rarity":28,"aliases":["Shokuhou"]},{"name":"Viola","rarity":28,"aliases":["Violet"]},{"name":"Fu Yamanaka","rarity":48,"aliases":[]}]},
 {"id":"timed-v4-descent-15-racing","anime":"mixed","category":"Any anime","text":"Name any anime about racing or vehicles.","note":"Cars, bikes, motorcycles or machines racing are the heart of the story","since":"2026-12-04","descent":"title","conceptId":"dec4-racing","top":"Initial D","answers":[{"name":"Initial D","rarity":0,"aliases":[]},{"name":"Speed Racer","rarity":10,"aliases":["Mach GoGoGo"]},{"name":"Redline","rarity":10,"aliases":[]},{"name":"Yowamushi Pedal","rarity":10,"aliases":[]},{"name":"MF Ghost","rarity":28,"aliases":[]},{"name":"Wangan Midnight","rarity":28,"aliases":[]},{"name":"Capeta","rarity":28,"aliases":[]},{"name":"Overtake!","rarity":28,"aliases":["Overtake"]},{"name":"Future GPX Cyber Formula","rarity":30,"aliases":["Cyber Formula"]},{"name":"Let's & Go!!","rarity":30,"aliases":["Bakusou Kyoudai Let's & Go"]},{"name":"Over Drive","rarity":48,"aliases":[]},{"name":"Long Riders!","rarity":48,"aliases":["Long Riders"]},{"name":"Bakuon!!","rarity":48,"aliases":["Bakuon"]},{"name":"Riding Bean","rarity":55,"aliases":[]},{"name":"Highspeed Etoile","rarity":55,"aliases":[]},{"name":"Super Cub","rarity":48,"aliases":[]}]},
 {"id":"timed-v4-descent-15-wolves","anime":"mixed","category":"Any anime","text":"Name any anime werewolf or wolf character.","note":"A wolf, wolf spirit or werewolf who is a named character","since":"2026-12-04","descent":"char","conceptId":"dec4-wolves","top":"Holo","answers":[{"name":"Holo","rarity":0,"aliases":["Wise Wolf","Horo"]},{"name":"Legoshi","rarity":10,"aliases":["Legosi"]},{"name":"Moro","rarity":10,"aliases":[]},{"name":"Kiba","rarity":10,"aliases":[]},{"name":"Koga","rarity":28,"aliases":["Kouga"]},{"name":"Tsume","rarity":28,"aliases":[]},{"name":"Hige","rarity":28,"aliases":[]},{"name":"Toboe","rarity":28,"aliases":[]},{"name":"Blue","rarity":30,"aliases":[]},{"name":"Ame","rarity":28,"aliases":[]},{"name":"Yuki","rarity":28,"aliases":[]},{"name":"Ranga","rarity":28,"aliases":[]},{"name":"Lupusregina Beta","rarity":30,"aliases":["Lupusregina"]},{"name":"Ginta","rarity":48,"aliases":[]},{"name":"Hakkaku","rarity":48,"aliases":[]},{"name":"Juno","rarity":48,"aliases":[]},{"name":"Myuri","rarity":55,"aliases":[]}]},
 {"id":"timed-v4-descent-15-companies","anime":"mixed","category":"Any anime","text":"Name any fictional company or business from an anime.","note":"A named company, corporation, shop or business","since":"2026-12-04","descent":"char","conceptId":"dec4-companies","top":"Capsule Corporation","answers":[{"name":"Capsule Corporation","rarity":0,"aliases":["Capsule Corp"]},{"name":"Kaiba Corporation","rarity":10,"aliases":["KaibaCorp"]},{"name":"Galley-La Company","rarity":10,"aliases":["Galley-La"]},{"name":"Silph Co.","rarity":10,"aliases":["Silph Company"]},{"name":"Arasaka","rarity":10,"aliases":["Arasaka Corporation"]},{"name":"Spirits and Such Consultation Office","rarity":28,"aliases":["Spirits and Such"]},{"name":"Yorozuya Gin-chan","rarity":28,"aliases":["Yorozuya"]},{"name":"Baratie","rarity":28,"aliases":[]},{"name":"Devon Corporation","rarity":28,"aliases":["Devon Corp"]},{"name":"Anaheim Electronics","rarity":28,"aliases":[]},{"name":"Militech","rarity":30,"aliases":[]},{"name":"Yotsuba Group","rarity":30,"aliases":["Yotsuba"]},{"name":"Lagoon Company","rarity":30,"aliases":[]},{"name":"Musashino Animation","rarity":30,"aliases":["Musani"]},{"name":"Eagle Jump","rarity":30,"aliases":[]},{"name":"Industrial Illusions","rarity":48,"aliases":[]},{"name":"Teiai Group","rarity":48,"aliases":["Teiai"]},{"name":"Argus","rarity":55,"aliases":[]},{"name":"Endeavor Agency","rarity":55,"aliases":[]}]},
 {"id":"timed-v4-descent-15-crime","anime":"mixed","category":"Any anime","text":"Name any anime about crime, the mafia or the yakuza.","note":"Criminals, gangs, mafia families or yakuza drive the story","since":"2026-12-04","descent":"title","conceptId":"dec4-crime","top":"Black Lagoon","answers":[{"name":"Black Lagoon","rarity":0,"aliases":[]},{"name":"Banana Fish","rarity":10,"aliases":[]},{"name":"Baccano!","rarity":10,"aliases":["Baccano"]},{"name":"Great Pretender","rarity":10,"aliases":[]},{"name":"Katekyo Hitman Reborn!","rarity":10,"aliases":["Hitman Reborn"]},{"name":"Durarara!!","rarity":10,"aliases":["Durarara"]},{"name":"Tokyo Revengers","rarity":10,"aliases":[]},{"name":"91 Days","rarity":28,"aliases":[]},{"name":"Gangsta.","rarity":28,"aliases":["Gangsta"]},{"name":"Lupin III","rarity":28,"aliases":["Lupin the Third"]},{"name":"The Way of the Househusband","rarity":28,"aliases":["Gokushufudou"]},{"name":"Hinamatsuri","rarity":28,"aliases":[]},{"name":"Akudama Drive","rarity":28,"aliases":[]},{"name":"Jormungand","rarity":30,"aliases":[]},{"name":"Phantom: Requiem for the Phantom","rarity":30,"aliases":["Phantom"]},{"name":"Golgo 13","rarity":30,"aliases":[]},{"name":"Bungo Stray Dogs","rarity":30,"aliases":[]},{"name":"Yakuza Fiancé","rarity":48,"aliases":["Yakuza Fiance"]},{"name":"Akagi","rarity":48,"aliases":[]},{"name":"Kaiji","rarity":48,"aliases":[]},{"name":"Cowboy Bebop","rarity":48,"aliases":[]},{"name":"Odd Taxi","rarity":48,"aliases":[]},{"name":"Lycoris Recoil","rarity":48,"aliases":[]},{"name":"Buddy Daddies","rarity":55,"aliases":[]},{"name":"Love of Kill","rarity":65,"aliases":["Koroshi Ai"]}]},
 {"id":"timed-v4-descent-15-kimono","anime":"mixed","category":"Any anime","text":"Name any anime character who usually wears a kimono or traditional Japanese clothing.","note":"Kimono, hakama, haori or yukata is their everyday look; standard Soul Reaper and Demon Slayer Corps uniforms do not count","since":"2026-12-04","descent":"char","conceptId":"dec4-kimono","top":"Kenshin Himura","answers":[{"name":"Kenshin Himura","rarity":0,"aliases":["Kenshin"]},{"name":"Gintoki Sakata","rarity":10,"aliases":["Gintoki"]},{"name":"Inuyasha","rarity":10,"aliases":[]},{"name":"Nezuko Kamado","rarity":10,"aliases":["Nezuko"]},{"name":"Sesshomaru","rarity":28,"aliases":[]},{"name":"Kikyo","rarity":28,"aliases":[]},{"name":"Miroku","rarity":28,"aliases":[]},{"name":"Kaoru Kamiya","rarity":28,"aliases":["Kaoru"]},{"name":"Kotaro Katsura","rarity":28,"aliases":["Katsura"]},{"name":"Shinsuke Takasugi","rarity":28,"aliases":["Takasugi"]},{"name":"Tae Shimura","rarity":28,"aliases":["Otae"]},{"name":"Shunsui Kyoraku","rarity":28,"aliases":["Kyoraku"]},{"name":"Kisuke Urahara","rarity":28,"aliases":["Urahara"]},{"name":"Jin","rarity":28,"aliases":[]},{"name":"Fuu","rarity":28,"aliases":[]},{"name":"Kin'emon","rarity":28,"aliases":["Kinemon"]},{"name":"Tomoe","rarity":28,"aliases":[]},{"name":"Haku","rarity":28,"aliases":["Kohaku River"]},{"name":"Ryomen Sukuna","rarity":28,"aliases":["Sukuna"]},{"name":"Suguru Geto","rarity":28,"aliases":["Geto"]},{"name":"Daki","rarity":28,"aliases":[]},{"name":"Tamayo","rarity":28,"aliases":[]},{"name":"Kaede","rarity":48,"aliases":[]},{"name":"Megumi Takani","rarity":48,"aliases":[]},{"name":"Tsukuyo","rarity":48,"aliases":[]},{"name":"Momonosuke","rarity":48,"aliases":["Kozuki Momonosuke"]},{"name":"Hiyori","rarity":48,"aliases":["Kozuki Hiyori"]},{"name":"Kozuki Oden","rarity":48,"aliases":["Oden"]},{"name":"Hozuki","rarity":48,"aliases":[]},{"name":"Shinjuro Rengoku","rarity":48,"aliases":["Shinjuro"]},{"name":"Kokushibo","rarity":48,"aliases":[]},{"name":"Uraume","rarity":48,"aliases":[]},{"name":"Roronoa Zoro","rarity":48,"aliases":["Zoro"]}]}
]);
// December 5 Descent #16: new questions written for this day, reviewed as prompts before answers were added.
questions.push(...[
 {"id":"timed-v4-descent-16-big-eaters","anime":"mixed","category":"Any anime","text":"Name any anime character known for eating huge amounts.","note":"Famous for a giant appetite","since":"2026-12-05","descent":"char","conceptId":"dec5-big-eaters","top":"Monkey D. Luffy","answers":[{"name":"Monkey D. Luffy","rarity":0,"aliases":["Luffy"]},{"name":"Goku","rarity":10,"aliases":["Son Goku"]},{"name":"Choji Akimichi","rarity":10,"aliases":["Choji"]},{"name":"Mitsuri Kanroji","rarity":10,"aliases":["Mitsuri"]},{"name":"Sasha Blouse","rarity":10,"aliases":["Sasha"]},{"name":"Naruto Uzumaki","rarity":28,"aliases":["Naruto"]},{"name":"Saber","rarity":28,"aliases":["Artoria Pendragon"]},{"name":"Toriko","rarity":28,"aliases":[]},{"name":"Index","rarity":28,"aliases":[]},{"name":"Kagura","rarity":28,"aliases":[]},{"name":"Majin Buu","rarity":28,"aliases":["Buu"]},{"name":"Natsu Dragneel","rarity":28,"aliases":["Natsu"]},{"name":"Gluttony","rarity":28,"aliases":[]},{"name":"Vegeta","rarity":30,"aliases":[]},{"name":"Gohan","rarity":30,"aliases":["Son Gohan"]},{"name":"L","rarity":30,"aliases":[]},{"name":"Gajeel Redfox","rarity":48,"aliases":["Gajeel"]},{"name":"Happy","rarity":48,"aliases":[]},{"name":"Elma","rarity":48,"aliases":[]},{"name":"Snorlax","rarity":55,"aliases":[]}]},
 {"id":"timed-v4-descent-16-geniuses","anime":"mixed","category":"Any anime","text":"Name any anime character with genius-level intelligence.","note":"Known for being a genius, strategist or brilliant scientist","since":"2026-12-05","descent":"char","conceptId":"dec5-geniuses","top":"L","answers":[{"name":"L","rarity":0,"aliases":["L Lawliet","Ryuzaki"]},{"name":"Light Yagami","rarity":10,"aliases":["Light"]},{"name":"Senku Ishigami","rarity":10,"aliases":["Senku"]},{"name":"Lelouch Lamperouge","rarity":10,"aliases":["Lelouch"]},{"name":"Shikamaru Nara","rarity":10,"aliases":["Shikamaru"]},{"name":"Kurisu Makise","rarity":10,"aliases":["Kurisu"]},{"name":"Bulma","rarity":28,"aliases":[]},{"name":"Near","rarity":28,"aliases":[]},{"name":"Mello","rarity":28,"aliases":[]},{"name":"Shiro","rarity":28,"aliases":[]},{"name":"Sora","rarity":28,"aliases":[]},{"name":"Miyuki Shirogane","rarity":28,"aliases":["Shirogane"]},{"name":"Armin Arlert","rarity":28,"aliases":["Armin"]},{"name":"Norman","rarity":28,"aliases":[]},{"name":"Ray","rarity":28,"aliases":[]},{"name":"Emma","rarity":28,"aliases":[]},{"name":"Conan Edogawa","rarity":28,"aliases":["Shinichi Kudo","Conan"]},{"name":"Ai Haibara","rarity":30,"aliases":["Haibara"]},{"name":"Edward Elric","rarity":30,"aliases":["Edward"]},{"name":"Kisuke Urahara","rarity":30,"aliases":["Urahara"]},{"name":"Mayuri Kurotsuchi","rarity":30,"aliases":["Mayuri"]},{"name":"Sosuke Aizen","rarity":30,"aliases":["Aizen"]},{"name":"Nico Robin","rarity":30,"aliases":["Robin"]},{"name":"Vegapunk","rarity":30,"aliases":["Dr. Vegapunk"]},{"name":"Johan Liebert","rarity":30,"aliases":["Johan"]},{"name":"Ritsuko Akagi","rarity":48,"aliases":["Ritsuko"]},{"name":"Shikaku Nara","rarity":48,"aliases":["Shikaku"]},{"name":"Erwin Smith","rarity":48,"aliases":["Erwin"]},{"name":"Hange Zoe","rarity":48,"aliases":["Hange"]},{"name":"Meruem","rarity":48,"aliases":[]},{"name":"Komugi","rarity":48,"aliases":[]},{"name":"Franky","rarity":55,"aliases":[]}]},
 {"id":"timed-v4-descent-16-seinen","anime":"mixed","category":"Any anime","text":"Name any seinen anime.","note":"Adapted from a manga aimed at adult men, such as one from Young Jump, Young Magazine, Afternoon or Big Comic","since":"2026-12-05","descent":"title","conceptId":"dec5-seinen","top":"Berserk","answers":[{"name":"Berserk","rarity":0,"aliases":[]},{"name":"Vinland Saga","rarity":10,"aliases":[]},{"name":"Monster","rarity":10,"aliases":[]},{"name":"Tokyo Ghoul","rarity":10,"aliases":[]},{"name":"Kaguya-sama: Love Is War","rarity":10,"aliases":["Kaguya-sama"]},{"name":"Golden Kamuy","rarity":10,"aliases":[]},{"name":"Kingdom","rarity":10,"aliases":[]},{"name":"Parasyte -the maxim-","rarity":10,"aliases":["Parasyte"]},{"name":"One Punch Man","rarity":10,"aliases":[]},{"name":"Oshi no Ko","rarity":10,"aliases":[]},{"name":"Akira","rarity":28,"aliases":[]},{"name":"Ghost in the Shell","rarity":28,"aliases":[]},{"name":"Gantz","rarity":28,"aliases":[]},{"name":"Mushishi","rarity":28,"aliases":[]},{"name":"Planetes","rarity":28,"aliases":[]},{"name":"Space Brothers","rarity":28,"aliases":["Uchuu Kyoudai"]},{"name":"Ajin","rarity":28,"aliases":["Ajin: Demi-Human"]},{"name":"Hellsing","rarity":28,"aliases":[]},{"name":"Black Lagoon","rarity":28,"aliases":[]},{"name":"Made in Abyss","rarity":28,"aliases":[]},{"name":"Dorohedoro","rarity":28,"aliases":[]},{"name":"Pluto","rarity":28,"aliases":[]},{"name":"Grand Blue","rarity":28,"aliases":[]},{"name":"Delicious in Dungeon","rarity":28,"aliases":["Dungeon Meshi"]},{"name":"Hinamatsuri","rarity":28,"aliases":[]},{"name":"Kaiji","rarity":30,"aliases":[]},{"name":"Akagi","rarity":30,"aliases":[]},{"name":"Blue Period","rarity":30,"aliases":[]},{"name":"Golgo 13","rarity":30,"aliases":[]},{"name":"Jormungand","rarity":30,"aliases":[]},{"name":"Uzumaki","rarity":48,"aliases":[]}]},
 {"id":"timed-v4-descent-16-merfolk","anime":"mixed","category":"Any anime","text":"Name any anime fish-person, merperson or sea creature character.","note":"A fish-man, mermaid, merman or other sea-dwelling character","since":"2026-12-05","descent":"char","conceptId":"dec5-merfolk","top":"Jinbe","answers":[{"name":"Jinbe","rarity":0,"aliases":["Jinbei"]},{"name":"Arlong","rarity":10,"aliases":[]},{"name":"Shirahoshi","rarity":10,"aliases":[]},{"name":"Ponyo","rarity":10,"aliases":[]},{"name":"Camie","rarity":28,"aliases":[]},{"name":"Hody Jones","rarity":28,"aliases":["Hody"]},{"name":"Hatchan","rarity":28,"aliases":["Hachi"]},{"name":"Kuroobi","rarity":28,"aliases":[]},{"name":"Chew","rarity":30,"aliases":[]},{"name":"Neptune","rarity":30,"aliases":["King Neptune"]},{"name":"Fukaboshi","rarity":30,"aliases":[]},{"name":"Otohime","rarity":30,"aliases":[]},{"name":"Madam Shyarly","rarity":30,"aliases":["Shyarly"]},{"name":"Squid Girl","rarity":28,"aliases":["Ika Musume"]},{"name":"Lucia Nanami","rarity":48,"aliases":["Lucia"]},{"name":"Hanon Hosho","rarity":48,"aliases":["Hanon"]},{"name":"Rina Toin","rarity":48,"aliases":["Rina"]},{"name":"Granmamare","rarity":48,"aliases":[]},{"name":"Vander Decken IX","rarity":55,"aliases":["Vander Decken"]},{"name":"Wadatsumi","rarity":55,"aliases":[]},{"name":"Ryuboshi","rarity":55,"aliases":[]},{"name":"Manboshi","rarity":55,"aliases":[]}]},
 {"id":"timed-v4-descent-16-kingdoms","anime":"mixed","category":"Any anime","text":"Name any fictional kingdom, empire or country from an anime.","note":"A named nation or realm, not a single city","since":"2026-12-05","descent":"char","conceptId":"dec5-kingdoms","top":"Wano Country","answers":[{"name":"Wano Country","rarity":0,"aliases":["Wano"]},{"name":"Alabasta","rarity":10,"aliases":["Arabasta"]},{"name":"Dressrosa","rarity":10,"aliases":[]},{"name":"Amestris","rarity":10,"aliases":[]},{"name":"Holy Britannian Empire","rarity":10,"aliases":["Britannia"]},{"name":"Clover Kingdom","rarity":10,"aliases":[]},{"name":"Marley","rarity":10,"aliases":[]},{"name":"Eldia","rarity":28,"aliases":["Eldian Empire"]},{"name":"Xing","rarity":28,"aliases":[]},{"name":"Drachma","rarity":28,"aliases":[]},{"name":"Ostania","rarity":28,"aliases":[]},{"name":"Westalis","rarity":28,"aliases":[]},{"name":"Liones","rarity":28,"aliases":["Kingdom of Liones"]},{"name":"Fiore","rarity":28,"aliases":[]},{"name":"Alvarez Empire","rarity":30,"aliases":["Alvarez"]},{"name":"Melromarc","rarity":30,"aliases":[]},{"name":"Tempest","rarity":30,"aliases":["Jura Tempest Federation"]},{"name":"Spade Kingdom","rarity":30,"aliases":[]},{"name":"Heart Kingdom","rarity":30,"aliases":[]},{"name":"Diamond Kingdom","rarity":30,"aliases":[]},{"name":"Goa Kingdom","rarity":30,"aliases":[]},{"name":"Sakura Kingdom","rarity":48,"aliases":["Drum Kingdom"]},{"name":"Elbaf","rarity":48,"aliases":[]},{"name":"Ryugu Kingdom","rarity":48,"aliases":[]},{"name":"Pars","rarity":48,"aliases":[]},{"name":"Lusitania","rarity":48,"aliases":[]},{"name":"Midland","rarity":48,"aliases":[]},{"name":"Kushan Empire","rarity":55,"aliases":["Kushan"]},{"name":"Leidenschaftlich","rarity":55,"aliases":[]},{"name":"Gardarik","rarity":55,"aliases":[]},{"name":"Creta","rarity":55,"aliases":[]},{"name":"Aerugo","rarity":55,"aliases":[]}]},
 {"id":"timed-v4-descent-16-magic-schools","anime":"mixed","category":"Any anime","text":"Name any anime set at a school of magic.","note":"Students learn magic or supernatural skills at a school or academy","since":"2026-12-05","descent":"title","conceptId":"dec5-magic-schools","top":"Little Witch Academia","answers":[{"name":"Little Witch Academia","rarity":0,"aliases":[]},{"name":"The Irregular at Magic High School","rarity":10,"aliases":["Mahouka","Mahouka Koukou no Rettousei"]},{"name":"Mashle","rarity":10,"aliases":["Mashle: Magic and Muscles"]},{"name":"Blue Exorcist","rarity":10,"aliases":["Ao no Exorcist"]},{"name":"The Misfit of Demon King Academy","rarity":28,"aliases":["Misfit of Demon King Academy"]},{"name":"The Asterisk War","rarity":28,"aliases":["Asterisk War"]},{"name":"Chivalry of a Failed Knight","rarity":28,"aliases":["Rakudai Kishi no Cavalry"]},{"name":"Akashic Records of Bastard Magic Instructor","rarity":28,"aliases":["Akashic Records"]},{"name":"Trinity Seven","rarity":28,"aliases":[]},{"name":"The Familiar of Zero","rarity":28,"aliases":["Zero no Tsukaima"]},{"name":"Wistoria: Wand and Sword","rarity":28,"aliases":["Wistoria"]},{"name":"Negima!","rarity":30,"aliases":["Mahou Sensei Negima"]},{"name":"The Ancient Magus' Bride","rarity":48,"aliases":["Mahoutsukai no Yome"]},{"name":"The Greatest Demon Lord Is Reborn as a Typical Nobody","rarity":48,"aliases":[]},{"name":"Witchcraft Works","rarity":55,"aliases":[]}]},
 {"id":"timed-v4-descent-16-split-personality","anime":"mixed","category":"Any anime","text":"Name any anime character with a split personality or second self.","note":"Shares their body with another personality or consciousness","since":"2026-12-05","descent":"char","conceptId":"dec5-split-personality","top":"Yugi Muto","answers":[{"name":"Yugi Muto","rarity":0,"aliases":["Yami Yugi","Atem"]},{"name":"Ryou Bakura","rarity":10,"aliases":["Yami Bakura","Bakura"]},{"name":"Marik Ishtar","rarity":10,"aliases":["Malik Ishtar","Yami Marik"]},{"name":"Ken Kaneki","rarity":10,"aliases":["Haise Sasaki","Kaneki"]},{"name":"Diavolo","rarity":28,"aliases":["Doppio","Vinegar Doppio"]},{"name":"Lucy","rarity":28,"aliases":["Nyu"]},{"name":"Yuji Itadori","rarity":28,"aliases":["Yuji"]},{"name":"Shiki Ryougi","rarity":48,"aliases":["Shiki"]},{"name":"Shigeo Kageyama","rarity":48,"aliases":["Mob"]},{"name":"Ichigo Kurosaki","rarity":28,"aliases":["Ichigo"]}]}
]);

// November 30 CSV expansion: approved source rarities, with held and conflicting rows excluded.
const NOV30_ANSWER_ADDITIONS={
  "timed-v4-descent-11-super-speed": [
    {
      "name": "Achilles",
      "rarity": 50,
      "aliases": [
        "Rider of Red"
      ]
    },
    {
      "name": "Burter",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Captain Kuro",
      "rarity": 45,
      "aliases": [
        "Kuro",
        "Kuro of a Hundred Plans"
      ]
    },
    {
      "name": "Cavendish",
      "rarity": 65,
      "aliases": [
        "Hakuba",
        "White Horse Cavendish"
      ]
    },
    {
      "name": "Dyspo",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Gale Wind",
      "rarity": 55,
      "aliases": [
        "Tempest Wind"
      ]
    },
    {
      "name": "Haku",
      "rarity": 42,
      "aliases": []
    },
    {
      "name": "Hellfire Flame",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Iwao Oguro",
      "rarity": 65,
      "aliases": [
        "Knuckleduster",
        "O'Clock"
      ]
    },
    {
      "name": "Keigo Takami",
      "rarity": 30,
      "aliases": [
        "Hawks"
      ]
    },
    {
      "name": "Koro-sensei",
      "rarity": 26,
      "aliases": []
    },
    {
      "name": "Mash Burnedead",
      "rarity": 20,
      "aliases": [
        "Mash"
      ]
    },
    {
      "name": "Naobito Zenin",
      "rarity": 82,
      "aliases": [
        "Naobito"
      ]
    },
    {
      "name": "Naruto Uzumaki",
      "rarity": 22,
      "aliases": [
        "Naruto"
      ]
    },
    {
      "name": "Patry",
      "rarity": 42,
      "aliases": [
        "Patolli",
        "Patri"
      ]
    },
    {
      "name": "Sanji",
      "rarity": 25,
      "aliases": [
        "Vinsmoke Sanji"
      ]
    },
    {
      "name": "Shadow the Hedgehog",
      "rarity": 48,
      "aliases": [
        "Shadow Hedgehog"
      ]
    },
    {
      "name": "Shisui Uchiha",
      "rarity": 48,
      "aliases": [
        "Shisui",
        "Shisui of the Body Flicker"
      ]
    },
    {
      "name": "Sonic the Hedgehog",
      "rarity": 55,
      "aliases": [
        "Sonic Hedgehog"
      ]
    },
    {
      "name": "Top Bull Sparx",
      "rarity": 82,
      "aliases": [
        "Top"
      ]
    },
    {
      "name": "Turbo Granny",
      "rarity": 65,
      "aliases": [
        "Turbo Baa-chan"
      ]
    }
  ],
  "timed-v4-descent-11-hybrids": [
    {
      "name": "Akihito Kanbara",
      "rarity": 48,
      "aliases": [
        "Akihito"
      ]
    },
    {
      "name": "Bartholomew Kuma",
      "rarity": 51,
      "aliases": [
        "Kuma"
      ]
    },
    {
      "name": "Blade",
      "rarity": 65,
      "aliases": [
        "Eric Brooks"
      ]
    },
    {
      "name": "Charlotte Smoothie",
      "rarity": 75,
      "aliases": [
        "Smoothie"
      ]
    },
    {
      "name": "Charmy Pappitson",
      "rarity": 45,
      "aliases": [
        "Charmy"
      ]
    },
    {
      "name": "Clare",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Dante",
      "rarity": 28,
      "aliases": []
    },
    {
      "name": "Dellinger",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Deneve",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Falin Touden",
      "rarity": 50,
      "aliases": [
        "Falin"
      ]
    },
    {
      "name": "Frederica Baumann",
      "rarity": 68,
      "aliases": [
        "Frederica"
      ]
    },
    {
      "name": "Galatea",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Garfiel Tinsel",
      "rarity": 82,
      "aliases": [
        "Garfiel",
        "Garfiel Tinzel"
      ]
    },
    {
      "name": "Helen",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Hiyori Iki",
      "rarity": 30,
      "aliases": [
        "Hiyori"
      ]
    },
    {
      "name": "Ichika Kaneki",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Ikoma",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Irene",
      "rarity": 50,
      "aliases": [
        "Ilena"
      ]
    },
    {
      "name": "Izutsumi",
      "rarity": 48,
      "aliases": [
        "Asebi"
      ]
    },
    {
      "name": "Marcille Donato",
      "rarity": 32,
      "aliases": [
        "Marcille"
      ]
    },
    {
      "name": "Miria",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Mumei",
      "rarity": 50,
      "aliases": [
        "Hozumi"
      ]
    },
    {
      "name": "Nina Tucker",
      "rarity": 25,
      "aliases": [
        "Nina"
      ]
    },
    {
      "name": "Priscilla",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Teresa",
      "rarity": 50,
      "aliases": []
    }
  ],
  "timed-v4-descent-11-shadow-powers": [
    {
      "name": "Beatrice",
      "rarity": 42,
      "aliases": []
    },
    {
      "name": "Darkrai",
      "rarity": 60,
      "aliases": []
    },
    {
      "name": "Gajeel Redfox",
      "rarity": 48,
      "aliases": [
        "Gajeel"
      ]
    },
    {
      "name": "Marshadow",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Queen Beryl",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Queen Metalia",
      "rarity": 82,
      "aliases": [
        "Queen Metallia"
      ]
    },
    {
      "name": "Shihai Kuroiro",
      "rarity": 74,
      "aliases": [
        "Kuroiro",
        "Vantablack"
      ]
    },
    {
      "name": "Sting Eucliffe",
      "rarity": 65,
      "aliases": [
        "Sting"
      ]
    }
  ]
};
for(const q of questions)if(NOV30_ANSWER_ADDITIONS[q.id])q.answers.push(...NOV30_ANSWER_ADDITIONS[q.id]);

// November 30 Descent follow-up: positive source evidence previously held by historical flags.
const NOV30_DESCENT_EVIDENCE_ADDITIONS={
  "timed-v4-descent-11-orphans": [
    {
      "name": "Anne Shirley",
      "rarity": 48,
      "aliases": [
        "Anne of Green Gables",
        "Cordelia Fitzgerald"
      ]
    },
    {
      "name": "Chitose Hitotose",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Fueguchi Hinami",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Ichinose Kotomi",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Inubouzaki Fuu",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Inubouzaki Itsuki",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Kasugano Haruka",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kasugano Sora",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Kino Makoto",
      "rarity": 48,
      "aliases": [
        "Lita Kino",
        "Makoto Kino"
      ]
    },
    {
      "name": "Rosemary Applefield",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Seto Kaiba",
      "rarity": 20,
      "aliases": []
    },
    {
      "name": "Winry Rockbell",
      "rarity": 32,
      "aliases": []
    }
  ],
  "timed-v4-descent-11-virtual-worlds": [
    {
      "name": "Baldr Force Exe Resolution",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Brain Adventure Record Webdiver",
      "rarity": 82,
      "aliases": [
        "Dennou Boukenki Webdiver"
      ]
    },
    {
      "name": "Corrector Yui",
      "rarity": 91,
      "aliases": []
    },
    {
      "name": "Corrector Yui 2",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Gene Diver",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "My Next Life as a Villainess: All Routes Lead to Doom! X",
      "rarity": 84,
      "aliases": [
        "Otome Game no Hametsu Flag shika Nai Akuyaku Reijou ni Tensei shiteshimatta... X"
      ]
    },
    {
      "name": "Skeleton Knight in Another World",
      "rarity": 65,
      "aliases": [
        "Gaikotsu Kishi-sama, Tadaima Isekai e Odekakechuu"
      ]
    },
    {
      "name": "The Most Heretical Last Boss Queen: From Villainess to Savior",
      "rarity": 84,
      "aliases": [
        "Higeki no Genkyou to Naru Saikyou Gedou Last Boss Joou wa Tami no Tame ni Tsukushimasu."
      ]
    },
    {
      "name": "Trapped in a Dating Sim: The World of Otome Games is Tough for Mobs",
      "rarity": 70,
      "aliases": [
        "Otome Game Sekai wa Mob ni Kibishii Sekai desu"
      ]
    },
    {
      "name": "Web Ghosts PiPoPa",
      "rarity": 82,
      "aliases": [
        "Net Ghost Pipopa"
      ]
    },
    {
      "name": "WIXOSS Diva(A)Live",
      "rarity": 80,
      "aliases": []
    }
  ],
  "timed-v4-descent-11-mecha": [
    {
      "name": "AMX-004 Qubeley",
      "rarity": 48,
      "aliases": [
        "AMX-004 キュベレイ"
      ]
    },
    {
      "name": "AMX-006 Gaza-D",
      "rarity": 65,
      "aliases": [
        "AMX-006 ガザD"
      ]
    },
    {
      "name": "AMX-008 Ga-Zowmn",
      "rarity": 65,
      "aliases": [
        "AMX-008 ガ・ゾウム"
      ]
    },
    {
      "name": "AMX-101 Galluss-J",
      "rarity": 65,
      "aliases": [
        "AMX-101 ガルスJ"
      ]
    },
    {
      "name": "ASW-G-08 Gundam Barbatos",
      "rarity": 28,
      "aliases": []
    },
    {
      "name": "Big Duo",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Big Duo Inferno",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Big Fau",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Concept-X 6-1-2 Turn X",
      "rarity": 65,
      "aliases": [
        "CONCEPT-X 6-1-2 ターンX"
      ]
    },
    {
      "name": "Enhanced ZZ Gundam",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "FULL ARMOR ZZ GUNDAM",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "G-838 Mahiroo",
      "rarity": 65,
      "aliases": [
        "G-838 マヒロー"
      ]
    },
    {
      "name": "Glinda",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "GN-001 Gundam Exia",
      "rarity": 28,
      "aliases": []
    },
    {
      "name": "GPB-04B Beargguy",
      "rarity": 82,
      "aliases": [
        "GPB-04B ベアッガイ"
      ]
    },
    {
      "name": "GPB-X80 Beginning Gundam",
      "rarity": 48,
      "aliases": [
        "GPB-X80 ビギニングガンダム"
      ]
    },
    {
      "name": "GPB-X80-30F Beginning 30 Gundam",
      "rarity": 82,
      "aliases": [
        "GPB-X80-30F ビギニング30ガンダム"
      ]
    },
    {
      "name": "Gundam GP01 Zephyranthes",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Gundam Mk-II (AEUG)",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Gundam Mk-II (Titans)",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Gundam NT-1 Alex",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "GX-9900 Gundam X",
      "rarity": 65,
      "aliases": [
        "GX-9900 ガンダムX"
      ]
    },
    {
      "name": "HU-45p Prodoros",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "JMA-0530 (Model U) Wodom",
      "rarity": 65,
      "aliases": [
        "JMA-0530 (Model U) ウォドム"
      ]
    },
    {
      "name": "KUMA-03 Beargguy III",
      "rarity": 48,
      "aliases": [
        "KUMA-03 ベアッガイIII"
      ]
    },
    {
      "name": "Leviathan",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "MA-04X Zakrello",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Middle Mobile Suit",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Mobile Doll May",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "MRC-F20 SUMO",
      "rarity": 65,
      "aliases": [
        "MRC-F20 スモー"
      ]
    },
    {
      "name": "Ms-05B Zaku I",
      "rarity": 48,
      "aliases": [
        "ZAKU I"
      ]
    },
    {
      "name": "MS-06GD Zaku High Mobility (Surface Type)",
      "rarity": 82,
      "aliases": [
        "MS-06D 高機動型ザク (地上用)"
      ]
    },
    {
      "name": "Ms-07B Gouf",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Msm-04 Acguy",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "MSN-04 Sazabi",
      "rarity": 65,
      "aliases": [
        "MSN-04 サザビー"
      ]
    },
    {
      "name": "Novel",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Petite Mobile Suit",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "PMX-002 Bolinoak Sammahn",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "PMX-003 The O",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Psycho Gundam",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Psycho Gundam Mk-II",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "RB-79 Ball",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Re-GZ",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "RMS-099B Schuzrum Dias",
      "rarity": 65,
      "aliases": [
        "RMS-099B シュツルム・ディアス"
      ]
    },
    {
      "name": "RMS-106 Hizack",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "RMS-108 Marasai",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "RX-0 Unicorn Gundam",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "RX-79[G] Gundam Ground Type",
      "rarity": 48,
      "aliases": [
        "RX-79[G]陸戦型ガンダム, RX-79[G]"
      ]
    },
    {
      "name": "SF-01 Super Fumina",
      "rarity": 65,
      "aliases": [
        "SF-01 すーぱーふみな"
      ]
    },
    {
      "name": "YG-111 Gundam G-Self",
      "rarity": 65,
      "aliases": [
        "YG-111 ガンダム G-セルフ"
      ]
    },
    {
      "name": "Z'GOK",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Zearth",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "ZGMF-X42S Destiny Gundam",
      "rarity": 48,
      "aliases": [
        "ZGMF-X42S デスティニーガンダム"
      ]
    },
    {
      "name": "ZGMF-XX09T DOM Trooper",
      "rarity": 48,
      "aliases": [
        "ZGMF-XX09T ドムトルーパー"
      ]
    },
    {
      "name": "ZZ Gundam",
      "rarity": 65,
      "aliases": []
    }
  ],
  "timed-v4-descent-11-originals": [
    {
      "name": "91 Days",
      "rarity": 39,
      "aliases": []
    },
    {
      "name": "[C] CONTROL - The Money and Soul of Possibility",
      "rarity": 28,
      "aliases": [
        "C: The Money of Soul and Possibility Control"
      ]
    },
    {
      "name": "A Lull in the Sea",
      "rarity": 66,
      "aliases": [
        "Nagi no Asu kara"
      ]
    },
    {
      "name": "After War Gundam X",
      "rarity": 50,
      "aliases": [
        "Kidou Shinseiki Gundam X"
      ]
    },
    {
      "name": "Angel's Egg",
      "rarity": 87,
      "aliases": [
        "Tenshi no Tamago"
      ]
    },
    {
      "name": "Aquarion Evol",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Aquarion Logos",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Avenger",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "B: The Beginning Succession",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Bakuen Campus Guardress",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Battle Skipper",
      "rarity": 82,
      "aliases": [
        "Bishoujo Yuugekitai Battle Skipper"
      ]
    },
    {
      "name": "Bem Movie: Become Human",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Beyond Creation",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Blackfox",
      "rarity": 70,
      "aliases": []
    },
    {
      "name": "Blue Gender",
      "rarity": 60,
      "aliases": []
    },
    {
      "name": "Brave Command Dagwon",
      "rarity": 88,
      "aliases": [
        "Yuusha Shirei Dagwon"
      ]
    },
    {
      "name": "Brave Witches",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Brigadoon",
      "rarity": 65,
      "aliases": [
        "Brigadoon: Marin to Melan"
      ]
    },
    {
      "name": "California Crisis: Gun Salvo",
      "rarity": 82,
      "aliases": [
        "California Crisis: Tsuigeki no Juuka"
      ]
    },
    {
      "name": "Cencoroll",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Code-E",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Coyote Ragtime Show",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Crane Game Girls",
      "rarity": 82,
      "aliases": [
        "Bishoujo Yuugi Unit Crane Game Girls"
      ]
    },
    {
      "name": "Crystal Triangle",
      "rarity": 80,
      "aliases": [
        "Kindan no Mokushiroku: Crystal Triangle"
      ]
    },
    {
      "name": "Cybernetics Guardian",
      "rarity": 80,
      "aliases": [
        "Seijuuki Cyguard"
      ]
    },
    {
      "name": "Darker than Black: Gemini of the Meteor",
      "rarity": 28,
      "aliases": [
        "Darker than Black: Ryuusei no Gemini"
      ]
    },
    {
      "name": "Deca-Dence",
      "rarity": 60,
      "aliases": []
    },
    {
      "name": "Double Decker! Doug & Kirill",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Drifting Home",
      "rarity": 48,
      "aliases": [
        "Ame wo Tsugeru Hyouryuu Danchi"
      ]
    },
    {
      "name": "Eden of The East the Movie I: The King of Eden",
      "rarity": 45,
      "aliases": [
        "Higashi no Eden Movie I: The King of Eden"
      ]
    },
    {
      "name": "ENDRO!",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Fantastic Adventure Of Yohko: Leda",
      "rarity": 82,
      "aliases": [
        "Genmu Senki Leda"
      ]
    },
    {
      "name": "Flip Flappers",
      "rarity": 86,
      "aliases": []
    },
    {
      "name": "Galilei Donna: Storia di tre sorelle a caccia di un mistero",
      "rarity": 48,
      "aliases": [
        "Galilei Donna"
      ]
    },
    {
      "name": "Gall Force: Earth Chapter",
      "rarity": 65,
      "aliases": [
        "Gall Force: Chikyuu Shou"
      ]
    },
    {
      "name": "Gall Force: New Era",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Gatchaman Crowds",
      "rarity": 30,
      "aliases": []
    },
    {
      "name": "Gatchaman Crowds Insight",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Ginga Hyouryuu Vifam: Keito no Kioku - Namida no Dakkai Sakusen",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Giniro no Olynsis: Tokito",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Girls und Panzer",
      "rarity": 28,
      "aliases": [
        "Girls & Panzer"
      ]
    },
    {
      "name": "Green Legend Ran",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Gun x Sword",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Hello World",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Himawari!",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Jubei-chan 2: The Counterattack of Siberia Yagyu",
      "rarity": 65,
      "aliases": [
        "Juubee-chan 2: Siberia Yagyuu no Gyakushuu"
      ]
    },
    {
      "name": "KAIJU GIRLS",
      "rarity": 82,
      "aliases": [
        "Kaijuu Girls: Ultra Kaijuu Gijinka Keikaku"
      ]
    },
    {
      "name": "Kaijuu Girls Kuro: Ultra Kaijuu Gijinka Keikaku",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Kaleido Star",
      "rarity": 84,
      "aliases": []
    },
    {
      "name": "Kamichu!",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Kiddy Girl-AND",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "King of Braves GaoGaiGar",
      "rarity": 65,
      "aliases": [
        "Yuusha-Ou GaoGaiGar"
      ]
    },
    {
      "name": "Koutetsushin Jeeg",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Kujira no Chouyaku",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Lagrange: The Flower of Rin-ne",
      "rarity": 48,
      "aliases": [
        "Rinne no Lagrange"
      ]
    },
    {
      "name": "Lagrange: The Flower of Rin-ne Season 2",
      "rarity": 65,
      "aliases": [
        "Rinne no Lagrange Season 2"
      ]
    },
    {
      "name": "Last Exile",
      "rarity": 45,
      "aliases": []
    },
    {
      "name": "Macron 1",
      "rarity": 82,
      "aliases": [
        "Sengoku Majin Goushougun"
      ]
    },
    {
      "name": "Macross Frontier",
      "rarity": 55,
      "aliases": [
        "Macross F"
      ]
    },
    {
      "name": "Macross Zero",
      "rarity": 78,
      "aliases": []
    },
    {
      "name": "Magic User's Club OVA",
      "rarity": 82,
      "aliases": [
        "Mahoutsukai Tai!"
      ]
    },
    {
      "name": "Magical Girl Lyrical Nanoha A's",
      "rarity": 48,
      "aliases": [
        "Mahou Shoujo Lyrical Nanoha A's"
      ]
    },
    {
      "name": "Martian Successor Nadesico",
      "rarity": 64,
      "aliases": [
        "Kidou Senkan Nadesico"
      ]
    },
    {
      "name": "Martian Successor Nadesico: The Prince of Darkness",
      "rarity": 65,
      "aliases": [
        "Kidou Senkan Nadesico: The Prince of Darkness"
      ]
    },
    {
      "name": "Miss Monochrome The Animation",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Miss Monochrome The Animation 2",
      "rarity": 75,
      "aliases": []
    },
    {
      "name": "Miss Monochrome The Animation 3",
      "rarity": 75,
      "aliases": []
    },
    {
      "name": "Mission-E",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Mobile Fighter G Gundam",
      "rarity": 35,
      "aliases": [
        "Kidou Butouden G Gundam"
      ]
    },
    {
      "name": "Munto 2: Beyond the Walls of Time",
      "rarity": 65,
      "aliases": [
        "Munto: Toki no Kabe wo Koete"
      ]
    },
    {
      "name": "Music Girls",
      "rarity": 80,
      "aliases": [
        "Ongaku Shoujo (TV)"
      ]
    },
    {
      "name": "My-Hime",
      "rarity": 85,
      "aliases": [
        "Mai-HiME"
      ]
    },
    {
      "name": "Nazotokine",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Nekketsu Saikyou Go-Saurer",
      "rarity": 90,
      "aliases": []
    },
    {
      "name": "Neo Ranga",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Noir",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Origin: Spirits of the Past",
      "rarity": 58,
      "aliases": [
        "Giniro no Kami no Agito"
      ]
    },
    {
      "name": "Overman King Gainer",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Pale Cocoon",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Planet With",
      "rarity": 87,
      "aliases": []
    },
    {
      "name": "Please Teacher!",
      "rarity": 48,
      "aliases": [
        "Onegai☆Teacher"
      ]
    },
    {
      "name": "Princess Nine",
      "rarity": 80,
      "aliases": [
        "Princess Nine: Kisaragi Joshikou Yakyuubu"
      ]
    },
    {
      "name": "Princess Rouge",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Project A-ko: Love & Robots",
      "rarity": 82,
      "aliases": [
        "Project A-Ko 4: Final"
      ]
    },
    {
      "name": "Real Drive",
      "rarity": 65,
      "aliases": [
        "RD Sennou Chousashitsu"
      ]
    },
    {
      "name": "RErideD: Derrida, who leaps through time",
      "rarity": 65,
      "aliases": [
        "RErideD: Tokigoe no Derrida"
      ]
    },
    {
      "name": "Rhea Gall Force",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Room Mate",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Shinkon Gattai Godannar!! 2nd Season",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Simoun",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Sing a Bit of Harmony",
      "rarity": 80,
      "aliases": [
        "Ai no Utagoe wo Kikasete"
      ]
    },
    {
      "name": "Sora wo Miageru Shoujo no Hitomi ni Utsuru Sekai",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Sound of the Sky",
      "rarity": 65,
      "aliases": [
        "So Ra No Wo To"
      ]
    },
    {
      "name": "Stars Align",
      "rarity": 87,
      "aliases": [
        "Hoshiai no Sora"
      ]
    },
    {
      "name": "Stratos 4",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Strike Witches: The Movie",
      "rarity": 65,
      "aliases": [
        "Strike Witches Movie"
      ]
    },
    {
      "name": "Super Heavy God Gravion",
      "rarity": 65,
      "aliases": [
        "Choujuushin Gravion"
      ]
    },
    {
      "name": "Super Heavy God Gravion Zwei",
      "rarity": 82,
      "aliases": [
        "Choujuushin Gravion Zwei"
      ]
    },
    {
      "name": "Symphogear AXZ",
      "rarity": 80,
      "aliases": [
        "Senki Zesshou Symphogear AXZ"
      ]
    },
    {
      "name": "Symphogear G",
      "rarity": 80,
      "aliases": [
        "Senki Zesshou Symphogear G"
      ]
    },
    {
      "name": "Symphogear GX",
      "rarity": 82,
      "aliases": [
        "Senki Zesshou Symphogear GX"
      ]
    },
    {
      "name": "Tamako Love Story",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Tenchi Muyou! Ryououki 5th Season",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "The Place Promised in Our Early Days",
      "rarity": 84,
      "aliases": [
        "Kumo no Mukou, Yakusoku no Basho"
      ]
    },
    {
      "name": "The Price of Smiles",
      "rarity": 65,
      "aliases": [
        "Egao no Daika"
      ]
    },
    {
      "name": "The Reflection",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "This Ugly Yet Beautiful World",
      "rarity": 48,
      "aliases": [
        "Kono Minikuku mo Utsukushii Sekai"
      ]
    },
    {
      "name": "Tokyo Godfathers",
      "rarity": 39,
      "aliases": []
    },
    {
      "name": "Twilight",
      "rarity": 65,
      "aliases": [
        "Hakubo"
      ]
    },
    {
      "name": "Vandread",
      "rarity": 64,
      "aliases": []
    },
    {
      "name": "Vividred Operation",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "W'z",
      "rarity": 75,
      "aliases": []
    },
    {
      "name": "Wake Up, Girls!",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Wake Up, Girls! New Chapter",
      "rarity": 80,
      "aliases": [
        "Wake Up, Girls! Shin Shou"
      ]
    },
    {
      "name": "Your Voice -KIMIKOE-",
      "rarity": 65,
      "aliases": [
        "Kimi no Koe wo Todoketai"
      ]
    },
    {
      "name": "Yurikuma Arashi",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Yuusha Tokkyuu Might Gaine",
      "rarity": 85,
      "aliases": []
    }
  ]
};
for(const q of questions)if(NOV30_DESCENT_EVIDENCE_ADDITIONS[q.id])q.answers.push(...NOV30_DESCENT_EVIDENCE_ADDITIONS[q.id]);

// December 1 approved CSV answer expansion; preserve existing answers and source rarity.
const DEC01_ANSWER_ADDITIONS={
  "timed-v4-descent-12-deities": [
    {
      "name": "Buddha",
      "rarity": 20,
      "aliases": []
    },
    {
      "name": "Zerofuku",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Beelzebub",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Heimdall",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Aphrodite",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Ares",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Hercules",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Odin",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Belldandy",
      "rarity": 45,
      "aliases": []
    },
    {
      "name": "Hermes",
      "rarity": 45,
      "aliases": []
    },
    {
      "name": "Skuld",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Urd",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Dionysus",
      "rarity": 60,
      "aliases": []
    },
    {
      "name": "Artemis",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Ouranos",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Demeter",
      "rarity": 70,
      "aliases": []
    },
    {
      "name": "Miach",
      "rarity": 70,
      "aliases": []
    },
    {
      "name": "Takemikazuchi",
      "rarity": 70,
      "aliases": []
    },
    {
      "name": "Rory Mercury",
      "rarity": 19,
      "aliases": []
    },
    {
      "name": "Mo-Ri Jin",
      "rarity": 25,
      "aliases": [
        "Jin Mo-Ri"
      ]
    },
    {
      "name": "Canti",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Kotoko Iwanaga",
      "rarity": 39,
      "aliases": []
    },
    {
      "name": "Yukiteru Amano",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Dae-Wi Han",
      "rarity": 48,
      "aliases": [
        "Han Dae-Wi"
      ]
    },
    {
      "name": "Irina Shidou",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Kokkuri-san",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Setsuna Meiou",
      "rarity": 49,
      "aliases": []
    },
    {
      "name": "Adenela",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Apollon Agana Belea",
      "rarity": 60,
      "aliases": []
    },
    {
      "name": "Deus Ex Machina",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Hades Aidoneus",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Kimi Aoi",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Loki Laevatein",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Mi-Ra Yu",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Mu-Jin Park",
      "rarity": 57,
      "aliases": [
        "Park Mu-Jin"
      ]
    },
    {
      "name": "Takeru Totsuka",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Belmod",
      "rarity": 88,
      "aliases": []
    },
    {
      "name": "Heles",
      "rarity": 88,
      "aliases": []
    },
    {
      "name": "Balder Hringhorni",
      "rarity": 67,
      "aliases": []
    },
    {
      "name": "Bu Lü",
      "rarity": 68,
      "aliases": [
        "Lu Bu"
      ]
    },
    {
      "name": "Franz Bonaparta",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Kukuri",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Numa no Himemiko",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Rabou",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Raizen",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Thor Megingjard",
      "rarity": 70,
      "aliases": []
    },
    {
      "name": "Metis",
      "rarity": 75,
      "aliases": []
    },
    {
      "name": "Anubis Ma'at",
      "rarity": 79,
      "aliases": []
    },
    {
      "name": "Ashura-Ou",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Daigorou",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Dende",
      "rarity": 75,
      "aliases": []
    },
    {
      "name": "Huehuecoyotl",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Ifurita",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Kasuga",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Lili",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Luciel",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Mitis",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Shamo",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Taek Jegal",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Tayura Minamoto",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Thoth Caduceus",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Tsukito Totsuka",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Abigail",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Aisrehdar",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Bainas",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Balta",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Chuu-tan",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Enma Dai-Ou",
      "rarity": 83,
      "aliases": []
    },
    {
      "name": "Etoh",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Gracefeel",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Incognito",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Jenna",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Kama",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Lachesis Fatima",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Lilithmon",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Liquiir",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Loretta Oratorio",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Narugami",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Nataku Taishi",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Natsumi Rokudo",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Ookuninushi",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Palkia",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Saku Ezomori",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Seara Arisugawa",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Shirahime",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Shirojiro Bertoni",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Silcardo Jenazad",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Soma",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Stagnate",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Tamaki Yurine",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Verethragna",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Yashima",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Yu Guan",
      "rarity": 85,
      "aliases": [
        "Guan Yu"
      ]
    },
    {
      "name": "Yuuya Daigo",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Zaneri",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Abzu",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Anubis",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Arack",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Fairilu Marje",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Geene",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Goibniu",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Iwne",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Jean Donnadieu",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Kaori Daikoku",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Keizou Kirishima",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Kokehime",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Kuroyuri",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Megami",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Melqart",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Mikoto",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Mizunoe Urashimako",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Mosco",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Perseus",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Pluto",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Queen Metalia",
      "rarity": 90,
      "aliases": []
    },
    {
      "name": "Quitela",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Rumsshi",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Seiryuu",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Shirou Tokisada Amakusa",
      "rarity": 92,
      "aliases": [
        "Shirou Amakusa Tokisada"
      ]
    },
    {
      "name": "Sidra",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "The King",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Ubau",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Zeus Keraunos",
      "rarity": 92,
      "aliases": []
    }
  ],
  "timed-v4-descent-12-bounty-hunters": [
    {
      "name": "Chiquita",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Tojo",
      "rarity": 65,
      "aliases": [
        "Akihiko Tojo"
      ]
    },
    {
      "name": "Wilee",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "R",
      "rarity": 70,
      "aliases": []
    },
    {
      "name": "Ugo",
      "rarity": 70,
      "aliases": []
    },
    {
      "name": "Lutz",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Mao",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Dandy",
      "rarity": 45,
      "aliases": []
    },
    {
      "name": "Rally Vincent",
      "rarity": 76,
      "aliases": []
    },
    {
      "name": "Meow",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Minnie May Hopkins",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "QT",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Sousuke Sagara",
      "rarity": 16,
      "aliases": []
    },
    {
      "name": "Cloud Strife",
      "rarity": 31,
      "aliases": []
    },
    {
      "name": "David Martinez",
      "rarity": 29,
      "aliases": []
    },
    {
      "name": "Favaro Leone",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Porco Rosso",
      "rarity": 36,
      "aliases": []
    },
    {
      "name": "Canaan",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Kakuzu",
      "rarity": 45,
      "aliases": []
    },
    {
      "name": "Maine",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Captain Falcon",
      "rarity": 64,
      "aliases": []
    },
    {
      "name": "Eleonora Viltaria",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Moroha",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Nina Drango",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Bolt Crank",
      "rarity": 71,
      "aliases": []
    },
    {
      "name": "Brain Unglaus",
      "rarity": 62,
      "aliases": []
    },
    {
      "name": "Elna Stongs",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Fate Averruncus",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Gazef Stronoff",
      "rarity": 61,
      "aliases": []
    },
    {
      "name": "Kaisar Lidfard",
      "rarity": 67,
      "aliases": []
    },
    {
      "name": "Mimi Pearlbaton",
      "rarity": 64,
      "aliases": []
    },
    {
      "name": "Akari Himuro",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Blitz Talker",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Dominikov",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Gambino",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Gatsu",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Hiroto Kuga",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Irvine",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Kotarou Fuuma",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Lulala Heine",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Maia",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Mana Tatsumiya",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Marone Bluecarno",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Mihai Mihaeroff",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Mildo",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Muteba Gizenga",
      "rarity": 78,
      "aliases": []
    },
    {
      "name": "Oriana Thomson",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Ricardo Welkin",
      "rarity": 78,
      "aliases": []
    },
    {
      "name": "Roy Revant",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Shuraiya Bascud",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Victoria Terpsichore",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Yuya Shiina",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Alessi",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Austin O'Brien",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Behemoth",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Bill Wilcox",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Brad Hunter",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Candice",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Donovan Baine",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Drake Anderson",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Eduardo L. Fox",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Elena",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Emma Bessho",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Ennil El",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Eugen",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Garfa",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Greg Gates",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Hazuki Jin",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Hetaro Pearlbaton",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "István",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Kaito Kiriya",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Kanon Seena",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Kayin Amoh",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Kidaf Gillot",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Kouji Iwahata",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Leonhard",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Magoichi Saika",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Meteorite",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "November Elf",
      "rarity": 85,
      "aliases": [
        "Elf November"
      ]
    },
    {
      "name": "Old Man",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Ricardo",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Soleil",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Solude Schfoltzer",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Sturm",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Tivey Pearlbaton",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Witz Sou",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Yan Fanyui",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Zangulus",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Dilgear",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Erisiel Vrumugun",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Fujio Aku",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Gime",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Gunman",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Hidari",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Isaza",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Kaoru Waki",
      "rarity": 89,
      "aliases": []
    },
    {
      "name": "Karai",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Kim Aba",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Lolotte",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Loose Ruth",
      "rarity": 92,
      "aliases": [
        "Ruth Loose"
      ]
    },
    {
      "name": "Mangan",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Masurao Sujimori",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Medea",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Milosh Havul",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Nagi",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Nigai",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Nikolai Avtotor",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Paula Sokowsky",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Ru Shako",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Scias",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Scorpion",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Sebastian Moran",
      "rarity": 88,
      "aliases": []
    },
    {
      "name": "Takumi Kisaragi",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "The Captain",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Vanessa",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Yvain",
      "rarity": 92,
      "aliases": []
    }
  ],
  "timed-v4-descent-12-colour-titles": [
    {
      "name": "JoJo's Bizarre Adventure: Golden Wind",
      "rarity": 10,
      "aliases": [
        "JoJo no Kimyou na Bouken: Ougon no Kaze"
      ]
    },
    {
      "name": "Black Butler II",
      "rarity": 16,
      "aliases": [
        "Kuroshitsuji II"
      ]
    },
    {
      "name": "Black Lagoon: The Second Barrage",
      "rarity": 19,
      "aliases": []
    },
    {
      "name": "Blue Exorcist: Kyoto Saga",
      "rarity": 16,
      "aliases": [
        "Ao no Exorcist: Kyoto Fujouou-hen"
      ]
    },
    {
      "name": "Darker than Black: Gemini of the Meteor",
      "rarity": 19,
      "aliases": [
        "DARKER THAN BLACK: Ryuusei no Gemini"
      ]
    },
    {
      "name": "Grand Blue Dreaming",
      "rarity": 19,
      "aliases": [
        "Grand Blue"
      ]
    },
    {
      "name": "KONOSUBA -God's blessing on this wonderful world!- Legend of Crimson",
      "rarity": 19,
      "aliases": [
        "Kono Subarashii Sekai ni Shukufuku wo! Kurenai Densetsu"
      ]
    },
    {
      "name": "Nekomonogatari Black",
      "rarity": 19,
      "aliases": [
        "Nekomonogatari (Kuro)"
      ]
    },
    {
      "name": "Perfect Blue",
      "rarity": 19,
      "aliases": []
    },
    {
      "name": "Violet Evergarden: the Movie",
      "rarity": 19,
      "aliases": [
        "Violet Evergarden Movie"
      ]
    },
    {
      "name": "Wolf Girl and Black Prince",
      "rarity": 19,
      "aliases": [
        "Ookami Shoujo to Kuro Ouji"
      ]
    },
    {
      "name": "Aria the Scarlet Ammo",
      "rarity": 39,
      "aliases": [
        "Hidan no Aria"
      ]
    },
    {
      "name": "Berserk: The Golden Age Arc III - The Advent",
      "rarity": 35,
      "aliases": [
        "Berserk: Ougon Jidai-hen III - Kourin"
      ]
    },
    {
      "name": "Berserk: The Golden Age Arc II - The Battle for Doldrey",
      "rarity": 35,
      "aliases": [
        "Berserk: Ougon Jidai-hen II - Doldrey Kouryaku"
      ]
    },
    {
      "name": "Berserk: The Golden Age Arc I - The Egg of the King",
      "rarity": 39,
      "aliases": [
        "Berserk: Ougon Jidai-hen I - Haou no Tamago"
      ]
    },
    {
      "name": "Black Butler: Book of Circus",
      "rarity": 40,
      "aliases": [
        "Kuroshitsuji: Book of Circus"
      ]
    },
    {
      "name": "Black Butler: Book of Murder",
      "rarity": 25,
      "aliases": [
        "Kuroshitsuji: Book of Murder"
      ]
    },
    {
      "name": "Black Clover Season 2",
      "rarity": 25,
      "aliases": [
        "Black Clover 2nd Season"
      ]
    },
    {
      "name": "Black Lagoon: Roberta's Blood Trail",
      "rarity": 39,
      "aliases": []
    },
    {
      "name": "Bleach the Movie: Fade to Black",
      "rarity": 30,
      "aliases": [
        "BLEACH: Fade to Black - Kimi no Na wo Yobu"
      ]
    },
    {
      "name": "Blue Exorcist: The Movie",
      "rarity": 30,
      "aliases": [
        "Ao no Exorcist Movie"
      ]
    },
    {
      "name": "Blue Literature Series",
      "rarity": 26,
      "aliases": [
        "Aoi Bungaku Series"
      ]
    },
    {
      "name": "BLUE LOCK Season 2",
      "rarity": 31,
      "aliases": [
        "Blue Lock VS. U-20 JAPAN"
      ]
    },
    {
      "name": "Cells at Work! CODE BLACK",
      "rarity": 40,
      "aliases": [
        "Hataraku Saibou BLACK"
      ]
    },
    {
      "name": "Darker than Black: Origins",
      "rarity": 26,
      "aliases": [
        "DARKER THAN BLACK: Kuro no Keiyakusha - Gaiden"
      ]
    },
    {
      "name": "Gintama.: Silver Soul Arc",
      "rarity": 25,
      "aliases": [
        "Gintama.: Shirogane no Tamashii-hen"
      ]
    },
    {
      "name": "Made in Abyss: The Golden City of the Scorching Sun",
      "rarity": 29,
      "aliases": [
        "Made in Abyss: Retsujitsu no Ougonkyou"
      ]
    },
    {
      "name": "One Piece Film: Gold",
      "rarity": 30,
      "aliases": []
    },
    {
      "name": "Snow White with the Red Hair Season 2",
      "rarity": 40,
      "aliases": [
        "Akagami no Shirayuki-hime 2nd Season"
      ]
    },
    {
      "name": "The Dungeon of Black Company",
      "rarity": 40,
      "aliases": [
        "Meikyuu Black Company"
      ]
    },
    {
      "name": "Vermeil in Gold",
      "rarity": 40,
      "aliases": [
        "Kinsou no Vermeil: Gakeppuchi Majutsushi wa Saikyou no Yakusai to Mahou Sekai wo Tsukisusumu"
      ]
    },
    {
      "name": "Violet Evergarden: Eternity and the Auto Memory Doll",
      "rarity": 29,
      "aliases": [
        "Violet Evergarden Gaiden: Eien to Jidou Shuki Ningyou"
      ]
    },
    {
      "name": "Violet Evergarden: Special",
      "rarity": 40,
      "aliases": [
        "Violet Evergarden: Kitto \"Ai\" wo Shiru Hi ga Kuru no Darou"
      ]
    },
    {
      "name": "White Album 2",
      "rarity": 39,
      "aliases": []
    },
    {
      "name": "AOKANA: Four Rhythm Across the Blue",
      "rarity": 44,
      "aliases": [
        "Ao no Kanata no Four Rhythm"
      ]
    },
    {
      "name": "Arpeggio of Blue Steel",
      "rarity": 33,
      "aliases": [
        "Aoki Hagane no Arpeggio: Ars Nova"
      ]
    },
    {
      "name": "Black Blood Brothers",
      "rarity": 44,
      "aliases": []
    },
    {
      "name": "Black Butler: Book of the Atlantic",
      "rarity": 38,
      "aliases": [
        "Kuroshitsuji: Book of the Atlantic"
      ]
    },
    {
      "name": "Black Butler: His Butler, Performer",
      "rarity": 35,
      "aliases": [
        "Kuroshitsuji: Sono Shitsuji, Kougyou"
      ]
    },
    {
      "name": "Black Clover: Sword of the Wizard King",
      "rarity": 41,
      "aliases": [
        "Black Clover: Mahou Tei no Ken"
      ]
    },
    {
      "name": "Black God",
      "rarity": 38,
      "aliases": [
        "Kurokami The Animation"
      ]
    },
    {
      "name": "BLACK TORCH",
      "rarity": 44,
      "aliases": []
    },
    {
      "name": "Blue Box Season 2",
      "rarity": 44,
      "aliases": [
        "Ao no Hako Season 2"
      ]
    },
    {
      "name": "Blue Exorcist: Runaway Kuro",
      "rarity": 44,
      "aliases": [
        "Ao no Exorcist: Kuro no Iede"
      ]
    },
    {
      "name": "Blue Exorcist -Shimane Illuminati Saga-",
      "rarity": 35,
      "aliases": [
        "Ao no Exorcist: Shimane Illuminati-hen"
      ]
    },
    {
      "name": "Darker than Black: Beneath Cherry Blossoms in Full Bloom",
      "rarity": 35,
      "aliases": [
        "DARKER THAN BLACK: Kuro no Keiyakusha - Sakura no Hana no Mankai no Shita"
      ]
    },
    {
      "name": "D.Gray-man HALLOW",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Gintama.: Silver Soul Arc - Second Half War",
      "rarity": 35,
      "aliases": [
        "Gintama.: Shirogane no Tamashii-hen - Kouhan-sen"
      ]
    },
    {
      "name": "Golden Kamuy Season 2",
      "rarity": 35,
      "aliases": [
        "Golden Kamuy 2nd Season"
      ]
    },
    {
      "name": "Golden Kamuy Season 3",
      "rarity": 35,
      "aliases": [
        "Golden Kamuy 3rd Season"
      ]
    },
    {
      "name": "Grand Blue Dreaming Season 2",
      "rarity": 44,
      "aliases": [
        "Grand Blue Season 2"
      ]
    },
    {
      "name": "Her Blue Sky",
      "rarity": 42,
      "aliases": [
        "Sora no Aosa wo Shiru Hito yo"
      ]
    },
    {
      "name": "KILL BLUE",
      "rarity": 44,
      "aliases": [
        "Kill Ao"
      ]
    },
    {
      "name": "Kubikiri Cycle: The Blue Savant and the Nonsense User",
      "rarity": 35,
      "aliases": [
        "Kubikiri Cycle: Aoiro Savant to Zaregotozukai"
      ]
    },
    {
      "name": "Liz and the Blue Bird",
      "rarity": 44,
      "aliases": [
        "Liz to Aoi Tori"
      ]
    },
    {
      "name": "MARS RED",
      "rarity": 44,
      "aliases": []
    },
    {
      "name": "NIPPON SANGOKU: The Three Nations of the Crimson Sun",
      "rarity": 35,
      "aliases": [
        "Nippon Sangoku"
      ]
    },
    {
      "name": "One Piece Film: Red",
      "rarity": 40,
      "aliases": []
    },
    {
      "name": "Orange: Future",
      "rarity": 35,
      "aliases": [
        "orange: Mirai"
      ]
    },
    {
      "name": "Red Data Girl",
      "rarity": 35,
      "aliases": [
        "RDG: Red Data Girl"
      ]
    },
    {
      "name": "That Time I Got Reincarnated as a Slime the Movie: Scarlet Bond",
      "rarity": 38,
      "aliases": [
        "Tensei Shitara Slime Datta Ken: Guren no Kizuna-hen"
      ]
    },
    {
      "name": "The aquatope on white sand",
      "rarity": 43,
      "aliases": [
        "Shiroi Suna no Aquatope"
      ]
    },
    {
      "name": "The Silver Guardian",
      "rarity": 35,
      "aliases": [
        "Gin no Guardian"
      ]
    },
    {
      "name": "Those Snow White Notes",
      "rarity": 44,
      "aliases": [
        "Mashiro no Oto"
      ]
    },
    {
      "name": "Aria the Scarlet Ammo Special",
      "rarity": 48,
      "aliases": [
        "Hidan no Aria - Butei ga Kitarite Onsen Kenshuu"
      ]
    },
    {
      "name": "Attack on Titan Part I: Crimson Bow and Arrow",
      "rarity": 50,
      "aliases": [
        "Shingeki no Kyojin Zenpen: Guren no Yumiya"
      ]
    },
    {
      "name": "Black Butler: Public School Arc",
      "rarity": 48,
      "aliases": [
        "Kuroshitsuji: Kishuku Gakkou-hen"
      ]
    },
    {
      "name": "Blue Exorcist -Beyond the Snow Saga-",
      "rarity": 48,
      "aliases": [
        "Ao no Exorcist: Yuki no Hate-hen"
      ]
    },
    {
      "name": "Blue Exorcist -The Blue Night Saga-",
      "rarity": 48,
      "aliases": [
        "Ao no Exorcist: Yosuga-hen"
      ]
    },
    {
      "name": "BUILD-DIVIDE -#000000- CODE BLACK",
      "rarity": 57,
      "aliases": [
        "Build Divide: Code Black"
      ]
    },
    {
      "name": "Golden Kamuy Season 4",
      "rarity": 48,
      "aliases": [
        "Golden Kamuy 4th Season"
      ]
    },
    {
      "name": "Grand Blue Dreaming Season 3",
      "rarity": 48,
      "aliases": [
        "Grand Blue Season 3"
      ]
    },
    {
      "name": "Nadia: The Secret of Blue Water",
      "rarity": 48,
      "aliases": [
        "Fushigi no Umi no Nadia"
      ]
    },
    {
      "name": "Persona4 the Golden ANIMATION",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Pokémon: Black & White",
      "rarity": 57,
      "aliases": [
        "Pocket Monsters Best Wishes!"
      ]
    },
    {
      "name": "Prétear: The New Legend of Snow White",
      "rarity": 48,
      "aliases": [
        "Shin Shirayuki-hime Densetsu Pretear"
      ]
    },
    {
      "name": "Saving 80,000 Gold in Another World for My Retirement",
      "rarity": 56,
      "aliases": [
        "Rougo ni Sonaete Isekai de 8-manmai no Kinka wo Tamemasu"
      ]
    },
    {
      "name": "Silver Spoon Season 2",
      "rarity": 56,
      "aliases": [
        "Gin no Saji 2"
      ]
    },
    {
      "name": "Snow White with the Red Hair: Nandemonai Takaramono, Kono Page",
      "rarity": 48,
      "aliases": [
        "Akagami no Shirayuki-hime: Nandemonai Takaramono, Kono Page"
      ]
    },
    {
      "name": "SPY x FAMILY CODE: White",
      "rarity": 51,
      "aliases": [
        "SPY×FAMILY CODE: White"
      ]
    },
    {
      "name": "Sweet Blue Flowers",
      "rarity": 48,
      "aliases": [
        "Aoi Hana"
      ]
    },
    {
      "name": "That Time I Got Reincarnated as a Slime the Movie: Tears of the Azure Sea",
      "rarity": 49,
      "aliases": [
        "Tensei Shitara Slime Datta Ken: Soukai no Namida-hen"
      ]
    },
    {
      "name": "The Ancient Magus' Bride: The Boy from the West and the Knight of the Blue Storm",
      "rarity": 57,
      "aliases": [
        "Mahoutsukai no Yome: Nishi no Shounen to Seiran no Kishi"
      ]
    },
    {
      "name": "The Classroom of the Black Cat and a Witch",
      "rarity": 57,
      "aliases": [
        "Kuroneko to Majo no Kyoushitsu"
      ]
    },
    {
      "name": "The Red Ranger Becomes an Adventurer in Another World",
      "rarity": 57,
      "aliases": [
        "Sentai Red Isekai de Boukensha ni Naru"
      ]
    },
    {
      "name": "Trinity Seven: Heavens Library & Crimson Lord",
      "rarity": 48,
      "aliases": [
        "Trinity Seven Movie - Tenkuu Toshokan to Shinku no Maou"
      ]
    },
    {
      "name": "Umamusume: Cinderella Gray",
      "rarity": 51,
      "aliases": []
    },
    {
      "name": "Umamusume: Cinderella Gray 2nd Cour",
      "rarity": 57,
      "aliases": [
        "Uma Musume: Cinderella Gray Part 2"
      ]
    },
    {
      "name": "Anne of Green Gables",
      "rarity": 51,
      "aliases": [
        "Akage no Anne"
      ]
    },
    {
      "name": "Black Butler: Emerald Witch Arc",
      "rarity": 58,
      "aliases": [
        "Kuroshitsuji: Midori no Majo-hen"
      ]
    },
    {
      "name": "Blade Runner: Black Out 2022",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Blue Drop",
      "rarity": 60,
      "aliases": [
        "BLUE DROP: Tenshi-tachi no Gikyoku"
      ]
    },
    {
      "name": "Blue Orchestra",
      "rarity": 61,
      "aliases": [
        "Ao no Orchestra"
      ]
    },
    {
      "name": "Brighter Than the Dawning Blue",
      "rarity": 60,
      "aliases": [
        "Yoake Mae Yori Ruriiro na: Crescent Love"
      ]
    },
    {
      "name": "DearS: Is It A Golden Ball?",
      "rarity": 58,
      "aliases": [
        "DearS: Kin no Tama desu no?"
      ]
    },
    {
      "name": "Detective Conan: Magician of the Silver Sky",
      "rarity": 60,
      "aliases": [
        "Meitantei Conan: Ginyoku no Magician"
      ]
    },
    {
      "name": "La corda d’oro -Blue Sky-",
      "rarity": 62,
      "aliases": [
        "Kiniro no Corda: Blue♪Sky"
      ]
    },
    {
      "name": "LASTEXILE -Fam, the Silver Wing",
      "rarity": 58,
      "aliases": [
        "Last Exile: Ginyoku no Fam"
      ]
    },
    {
      "name": "Romeo's Blue Skies",
      "rarity": 58,
      "aliases": [
        "Romeo no Aoi Sora"
      ]
    },
    {
      "name": "Saint Seiya Soul of Gold",
      "rarity": 58,
      "aliases": [
        "Saint Seiya: Ougon Tamashii -soul of gold-"
      ]
    },
    {
      "name": "The Legend of Black Heaven",
      "rarity": 58,
      "aliases": [
        "Kachou Ouji"
      ]
    },
    {
      "name": "Black Jack: The Movie",
      "rarity": 71,
      "aliases": [
        "Black Jack Movie"
      ]
    },
    {
      "name": "BLUE LOCK THE MOVIE -EPISODE NAGI-",
      "rarity": 62,
      "aliases": [
        "Blue Lock: EPISODE Nagi"
      ]
    },
    {
      "name": "Blue Orchestra Season 2",
      "rarity": 69,
      "aliases": [
        "Ao no Orchestra Season 2"
      ]
    },
    {
      "name": "Detective Conan: Black Iron Submarine",
      "rarity": 67,
      "aliases": [
        "Meitantei Conan: Kurogane no Submarine"
      ]
    },
    {
      "name": "Detective Conan: Jolly Roger in the Deep Azure",
      "rarity": 67,
      "aliases": [
        "Meitantei Conan: Konpeki no Jolly Roger"
      ]
    },
    {
      "name": "Detective Conan: The Crimson Love Letter",
      "rarity": 67,
      "aliases": [
        "Meitantei Conan: Kara Kurenai no Love Letter"
      ]
    },
    {
      "name": "Detective Conan: The Fist of Blue Sapphire",
      "rarity": 67,
      "aliases": [
        "Meitantei Conan: Konjou no Fist"
      ]
    },
    {
      "name": "Detective Conan: The Scarlet Bullet",
      "rarity": 67,
      "aliases": [
        "Meitantei Conan: Hiiro no Dangan"
      ]
    },
    {
      "name": "Golden Kamuy Final Season",
      "rarity": 68,
      "aliases": [
        "Golden Kamuy: Saishuushou"
      ]
    },
    {
      "name": "K: SEVEN STORIES \"Memory of RED - BURN -\"",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "K: SEVEN STORIES \"SIDE:BLUE - Sirius - \"",
      "rarity": 68,
      "aliases": [
        "K SEVEN STORIES: SIDE:BLUE ~Tenrou no Gotoku~"
      ]
    },
    {
      "name": "K: SEVEN STORIES \"SIDE:GREEN - Overwrite World - \"",
      "rarity": 68,
      "aliases": [
        "K SEVEN STORIES: SIDE:GREEN ~Uwagaki Sekai~"
      ]
    },
    {
      "name": "Polyphonica Crimson S",
      "rarity": 70,
      "aliases": [
        "Shinkyoku Soukai Polyphonica crimson S"
      ]
    },
    {
      "name": "Ragna Crimson",
      "rarity": 69,
      "aliases": []
    },
    {
      "name": "Sca-red Rider XechS",
      "rarity": 74,
      "aliases": []
    },
    {
      "name": "Scarlet",
      "rarity": 70,
      "aliases": [
        "Hateshinaki Scarlet"
      ]
    },
    {
      "name": "The Third: The Girl with the Blue Eye",
      "rarity": 67,
      "aliases": [
        "The Third: Aoi Hitomi no Shoujo"
      ]
    },
    {
      "name": "Street Fighter 6 VS SPY×FAMILY CODE: White",
      "rarity": 77,
      "aliases": [
        "Street Fighter 6 × SPY×FAMILY CODE: White"
      ]
    },
    {
      "name": "Blue Flames",
      "rarity": 84,
      "aliases": [
        "Aoki Honoo"
      ]
    },
    {
      "name": "Firefighter Daigo: Rescuer in Orange",
      "rarity": 85,
      "aliases": [
        "Megumi no Daigo: Kyuukoku no Orange"
      ]
    },
    {
      "name": "Aria the Scarlet Ammo AA",
      "rarity": 35,
      "aliases": [
        "Hidan no Aria AA"
      ]
    },
    {
      "name": "Blue Spring Ride OVA",
      "rarity": 35,
      "aliases": [
        "Ao Haru Ride OVA"
      ]
    },
    {
      "name": "Deadman Wonderland: The Red Knife Wielder",
      "rarity": 35,
      "aliases": [
        "Deadman Wonderland: Akai Knife Tsukai"
      ]
    },
    {
      "name": "Haganai: Black Hotpot Gives Girls a Bad Smell",
      "rarity": 35,
      "aliases": [
        "Boku wa Tomodachi ga Sukunai: Yaminabe wa Bishoujo ga Zannen na Nioi"
      ]
    },
    {
      "name": "Hetalia Axis Powers: Paint it, White!",
      "rarity": 52,
      "aliases": [
        "Hetalia Axis Powers Movie: Paint it, White"
      ]
    },
    {
      "name": "Naruto: Find the Crimson Four-leaf Clover!",
      "rarity": 48,
      "aliases": [
        "Naruto: Akaki Yotsuba no Clover wo Sagase"
      ]
    },
    {
      "name": "One Piece: Heart of Gold",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Pokémon: Black & White: Rival Destinies",
      "rarity": 48,
      "aliases": [
        "Pokemon Best Wishes! Season 2"
      ]
    },
    {
      "name": "The Silver Guardian 2",
      "rarity": 48,
      "aliases": [
        "Gin no Guardian II"
      ]
    },
    {
      "name": "Wolf Girl & Black Prince OVA",
      "rarity": 48,
      "aliases": [
        "Ookami Shoujo to Kuro Ouji: Gishinanki – Happening Kiss"
      ]
    },
    {
      "name": "Young Black Jack",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Berserk: The Golden Age Arc - Memorial Edition",
      "rarity": 58,
      "aliases": [
        "Berserk: Ougon Jidai-hen - Memorial Edition"
      ]
    },
    {
      "name": "Blue Seed",
      "rarity": 66,
      "aliases": []
    },
    {
      "name": "Digimon Movie 02 - Digimon Hurricane Touchdown! Supreme Evolution! The Golden Digimentals.",
      "rarity": 60,
      "aliases": [
        "Digimon Adventure 02 Movies"
      ]
    },
    {
      "name": "Garo: Crimson Moon",
      "rarity": 58,
      "aliases": [
        "Garo: Guren no Tsuki"
      ]
    },
    {
      "name": "Kimagure Orange Road",
      "rarity": 64,
      "aliases": []
    },
    {
      "name": "Lord of Vermilion: The Crimson King",
      "rarity": 58,
      "aliases": [
        "Lord of Vermilion: Guren no Ou"
      ]
    },
    {
      "name": "Pandora in the Crimson Shell",
      "rarity": 58,
      "aliases": [
        "Koukaku no Pandora"
      ]
    },
    {
      "name": "PuraOra! PRIDE OF ORANGE",
      "rarity": 60,
      "aliases": [
        "Puraore! Pride of Orange"
      ]
    },
    {
      "name": "Sailor Moon SuperS the Movie: Black Dream Hole",
      "rarity": 58,
      "aliases": [
        "Bishoujo Senshi Sailor Moon SuperS: Sailor 9 Senshi Shuuketsu! Black Dream Hole no Kiseki"
      ]
    },
    {
      "name": "Silver Fang",
      "rarity": 64,
      "aliases": [
        "Ginga Nagareboshi Gin"
      ]
    },
    {
      "name": "Aooni The Blue Monster",
      "rarity": 68,
      "aliases": [
        "Ao Oni The Animation"
      ]
    },
    {
      "name": "Blue Dragon: Trials of the Seven Shadows",
      "rarity": 67,
      "aliases": [
        "Blue Dragon: Tenkai no Shichi Ryuu"
      ]
    },
    {
      "name": "Build Divide -#FFFFFF- Code White",
      "rarity": 68,
      "aliases": [
        "Build Divide: Code White"
      ]
    },
    {
      "name": "Daphne in the Brilliant Blue",
      "rarity": 67,
      "aliases": [
        "Hikari to Mizu no Daphne"
      ]
    },
    {
      "name": "Hakuoki ~Demon of the Fleeting Blossom~ Warrior Spirit of the Blue Sky",
      "rarity": 68,
      "aliases": [
        "Hakuouki Movie 2: Shikon Soukyuu"
      ]
    },
    {
      "name": "Legend of the Galactic Heroes: Golden Wings",
      "rarity": 68,
      "aliases": [
        "Ginga Eiyuu Densetsu Gaiden: Ougon no Tsubasa"
      ]
    },
    {
      "name": "Letter Bee: Light and Blue Night Fantasy",
      "rarity": 68,
      "aliases": [
        "Tegamibachi: Hikari to Ao no Gensou Yawa"
      ]
    },
    {
      "name": "Mobile Suit Gundam: The Origin - Advent of the Red Comet",
      "rarity": 68,
      "aliases": [
        "Kidou Senshi Gundam: The Origin - Zenya Akai Suisei"
      ]
    },
    {
      "name": "Red Riding Hood Chacha",
      "rarity": 73,
      "aliases": [
        "Akazukin Chacha"
      ]
    },
    {
      "name": "Saint Seiya: Legend of Crimson Youth",
      "rarity": 62,
      "aliases": [
        "Saint Seiya: Shinku no Shounen Densetsu"
      ]
    },
    {
      "name": "Squishy! Black Clover",
      "rarity": 68,
      "aliases": [
        "Mugyutto! Black Clover"
      ]
    },
    {
      "name": "The Mysterious Cities of Gold",
      "rarity": 71,
      "aliases": [
        "Taiyou no Ko Esteban"
      ]
    },
    {
      "name": "Before Green Gables",
      "rarity": 78,
      "aliases": [
        "Konnichiwa Anne: Before Green Gables"
      ]
    },
    {
      "name": "Blue Gender: The Warrior",
      "rarity": 75,
      "aliases": []
    },
    {
      "name": "Doraemon the Movie: Nobita and the Green Giant Legend",
      "rarity": 77,
      "aliases": [
        "Doraemon Movie 28: Nobita to Midori no Kyojin Den"
      ]
    },
    {
      "name": "Fist of the Blue Sky",
      "rarity": 75,
      "aliases": [
        "Souten no Ken"
      ]
    },
    {
      "name": "Fist of the Blue Sky: Regenesis",
      "rarity": 79,
      "aliases": [
        "Souten no Ken: Regenesis"
      ]
    },
    {
      "name": "Golden Travelogue Theater",
      "rarity": 77,
      "aliases": [
        "Golden Douga Gekijou"
      ]
    },
    {
      "name": "Gold Kingdom and Water Kingdom",
      "rarity": 76,
      "aliases": [
        "Kin no Kuni Mizu no Kuni"
      ]
    },
    {
      "name": "Goulart Knights: Evoked the Beginning Black",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Here Comes the Black Witch!!",
      "rarity": 79,
      "aliases": [
        "Kuromajo-san ga Tooru!!"
      ]
    },
    {
      "name": "Kimagure Orange Road: I Want to Return to That Day",
      "rarity": 78,
      "aliases": [
        "Kimagure Orange☆Road: Ano Hi ni Kaeritai"
      ]
    },
    {
      "name": "Kimba the White Lion",
      "rarity": 77,
      "aliases": [
        "Jungle Taitei"
      ]
    },
    {
      "name": "Marvel Avengers Confidential: Black Widow & Punisher",
      "rarity": 77,
      "aliases": [
        "Avengers Confidential: Black Widow to Punisher"
      ]
    },
    {
      "name": "Nadia: The Secret of Blue Water - The Motion Picture",
      "rarity": 77,
      "aliases": [
        "Fushigi no Umi no Nadia: Original Movie"
      ]
    },
    {
      "name": "Sacred Seven: Wings of the Silver Moon",
      "rarity": 77,
      "aliases": [
        "Sacred Seven: Shirogane no Tsubasa"
      ]
    },
    {
      "name": "Secret of Cerulean Sand",
      "rarity": 78,
      "aliases": [
        "Patapata Hikousen no Bouken"
      ]
    },
    {
      "name": "Armored Trooper Votoms: Red Shoulder Document - Roots of Treachery",
      "rarity": 85,
      "aliases": [
        "Soukou Kihei Votoms: Red Shoulder Document - Yabou no Roots"
      ]
    },
    {
      "name": "Armored Trooper Votoms: The Last Red Shoulder",
      "rarity": 84,
      "aliases": [
        "Soukou Kihei Votoms: The Last Red Shoulder"
      ]
    },
    {
      "name": "Bannertail: The Story of Gray Squirrel",
      "rarity": 85,
      "aliases": [
        "Seton Doubutsuki: Risu no Banner"
      ]
    },
    {
      "name": "Black Jack: The Two Doctors of Darkness",
      "rarity": 84,
      "aliases": [
        "Black Jack: Futari no Kuroi Isha"
      ]
    },
    {
      "name": "Black Lion",
      "rarity": 85,
      "aliases": [
        "Jigen Sengokushi: Kuro no Shishi - Jinnai-hen"
      ]
    },
    {
      "name": "Blue Comet SPT Layzner",
      "rarity": 84,
      "aliases": [
        "Aoki Ryuusei SPT Layzner OVA",
        "Aoki Ryuusei SPT Layzner"
      ]
    },
    {
      "name": "Blue Sonnet",
      "rarity": 84,
      "aliases": [
        "Akai Kiba: Blue Sonnet"
      ]
    },
    {
      "name": "Crimson Wolf",
      "rarity": 85,
      "aliases": [
        "Hon Ran"
      ]
    },
    {
      "name": "Eagle Talon: Golden Spell",
      "rarity": 85,
      "aliases": [
        "Himitsukessha Taka no Tsume: Golden Spell"
      ]
    },
    {
      "name": "Fables of the Green Forest",
      "rarity": 85,
      "aliases": [
        "Yama Nezumi Rocky Chuck"
      ]
    },
    {
      "name": "Golden Bat",
      "rarity": 85,
      "aliases": [
        "Ougon Bat"
      ]
    },
    {
      "name": "Golden Warrior: The Gold Lightan",
      "rarity": 85,
      "aliases": [
        "Ougon Senshi Gold Lightan"
      ]
    },
    {
      "name": "Mobile Suit Gundam: Twilight Axis - Red Blur",
      "rarity": 85,
      "aliases": [
        "Kidou Senshi Gundam: Twilight Axis - Akaki Zanei"
      ]
    },
    {
      "name": "Pink: Water Thieves Rain Thieves",
      "rarity": 85,
      "aliases": [
        "Pink Mizu Dorobou Ame Dorobou"
      ]
    },
    {
      "name": "Please Save My Earth: The Passing of the Golden Age",
      "rarity": 84,
      "aliases": [
        "Boku no Chikyuu wo Mamotte: Kiniro no Toki Nagarete"
      ]
    },
    {
      "name": "Precarious Woman Executive Miss Black General",
      "rarity": 85,
      "aliases": [
        "Zannen Onna Kanbu Black General-san"
      ]
    },
    {
      "name": "Project Blue Earth SOS",
      "rarity": 84,
      "aliases": [
        "Project BLUE Chikyuu SOS"
      ]
    },
    {
      "name": "Refrain Blue",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Rudolf the Black Cat",
      "rarity": 85,
      "aliases": [
        "Rudolf to Ippaiattena"
      ]
    },
    {
      "name": "Space Carrier Blue Noah",
      "rarity": 85,
      "aliases": [
        "Uchuu Kuubo Blue Noah"
      ]
    },
    {
      "name": "The Black Cat",
      "rarity": 85,
      "aliases": [
        "Kuro Nyago"
      ]
    },
    {
      "name": "The Brave of Gold Goldran",
      "rarity": 86,
      "aliases": [
        "Ougon Yuusha Goldran"
      ]
    },
    {
      "name": "The Golden Flower",
      "rarity": 85,
      "aliases": [
        "Kogane no Hana"
      ]
    },
    {
      "name": "The Legend of Snow White",
      "rarity": 85,
      "aliases": [
        "Shirayuki Hime no Densetsu"
      ]
    },
    {
      "name": "The White Whale of Mu",
      "rarity": 85,
      "aliases": [
        "Muu no Hakugei"
      ]
    },
    {
      "name": "Unico: Black Cloud White Feather",
      "rarity": 85,
      "aliases": [
        "Tanpen Unico: Kuroi Kumo to Shiroi Hane"
      ]
    },
    {
      "name": "WHITE FANTASY",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "The Golden Laws",
      "rarity": 90,
      "aliases": [
        "Ougon no Hou: El Cantare no Rekishikan"
      ]
    },
    {
      "name": "Whatever, White Bear",
      "rarity": 92,
      "aliases": [
        "Katte ni Shirokuma"
      ]
    }
  ],
  "timed-v4-descent-12-mind-control": [
    {
      "name": "Eren Yeager",
      "rarity": 13,
      "aliases": [
        "Eren Jaeger"
      ]
    },
    {
      "name": "Light Yagami",
      "rarity": 19,
      "aliases": []
    },
    {
      "name": "Dimple",
      "rarity": 25,
      "aliases": [
        "Ekubo"
      ]
    },
    {
      "name": "Zash Caine",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Lust Snake",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Madara Uchiha",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Obito Uchiha",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Alucard",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Zofis",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "All For One",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Hiei",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Marik Ishtar",
      "rarity": 29,
      "aliases": [
        "Malik Ishtar"
      ]
    },
    {
      "name": "Schierke",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Danzo Shimura",
      "rarity": 42,
      "aliases": [
        "Danzou Shimura"
      ]
    },
    {
      "name": "Gemini Saga",
      "rarity": 74,
      "aliases": []
    },
    {
      "name": "Ken Ichijouji",
      "rarity": 69,
      "aliases": [
        "Digimon Emperor"
      ]
    },
    {
      "name": "Frieda Reiss",
      "rarity": 62,
      "aliases": []
    },
    {
      "name": "Galatea",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Legato Bluesummers",
      "rarity": 45,
      "aliases": []
    },
    {
      "name": "Miku Izayoi",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Karl Fritz",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Do-S",
      "rarity": 51,
      "aliases": []
    },
    {
      "name": "Ruka Souen",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Supreme Deity",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Z-Arc",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Mewtwo",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Gyoro Gyoro",
      "rarity": 60,
      "aliases": []
    },
    {
      "name": "Uri Reiss",
      "rarity": 63,
      "aliases": []
    },
    {
      "name": "Giant Tentacruel",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Phantom",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Abel Walker",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Aion",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Asuka Kudou",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Cele Cele",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Dietrich von Lohengrin",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Kurumi",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Byakuya",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Porche",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Venus",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Asuka Tachibana",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Chidori Kuruma",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Enya Geil",
      "rarity": 81,
      "aliases": []
    },
    {
      "name": "Shigeru Jou",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Shijima",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Teela Zain Elmes",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Ulzwiad",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Bulga",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Michio Sonezaki",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Ogre",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Ran Yurigaoka",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Ren Shigyou",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Saji Genpou",
      "rarity": 92,
      "aliases": [
        "Genpou Saji"
      ]
    },
    {
      "name": "Shou Yanagi",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Zelada",
      "rarity": 92,
      "aliases": []
    }
  ],
  "timed-v4-descent-12-foods": [
    {
      "name": "Jewel Meat",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Poffin",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Rainbow Fruit",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Huge Scorpion and Walking Mushroom Hotpot",
      "rarity": 35,
      "aliases": [
        "Scorpion and Walking Mushroom Hot Pot"
      ]
    },
    {
      "name": "Apple Risotto",
      "rarity": 40,
      "aliases": []
    },
    {
      "name": "Sanji’s Wedding Cake",
      "rarity": 40,
      "aliases": [
        "Sanji’s Cake of Happiness"
      ]
    },
    {
      "name": "Galarian Curry",
      "rarity": 42,
      "aliases": []
    },
    {
      "name": "Sumire Karaage Roll",
      "rarity": 42,
      "aliases": []
    },
    {
      "name": "Man-Eating Plant Tart",
      "rarity": 45,
      "aliases": []
    },
    {
      "name": "Roast Red Dragon",
      "rarity": 45,
      "aliases": []
    },
    {
      "name": "Curry Risotto Omurice",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Exorcism Sorbet",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Mini Soufflé Omelette",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Peanut Butter Squid",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Roast Basilisk",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Cheese-Feathered Hanetsuki Gyōza",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Chicken Egg Tempura Don",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Jōichirō Special Rich Ramen",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Dragon Tail Soup",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Evolved Nori Bento",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Mandrake and Basilisk Omelet",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Rainbow Terrine",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Skyfish and Chips",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Treasure Insect Snacks",
      "rarity": 58,
      "aliases": [
        "Naturally Delicious Treasure Insect Snacks"
      ]
    },
    {
      "name": "Griffin Soup",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Grilled Living Armor",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Living Armor Full Course",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Living Armor Soup",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Mandrake Kakiage and Great Bat Tempura",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Nightmares Steamed in Sake",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Onion Pizza Bread",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Soupe De Poisson Ramen",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Special Interfaith Holy Water",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Udon Curry",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Whole Stewed Cabbage",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Candied Mandrake",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Court Cuisine Full Course",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Grilled Kelpie",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Hippogriff Soup",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Toriko Burger",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Dragon Boneless Ham",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Giant Frog Cutlet",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Jack-o-Lantern Potage",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Tentacle Gnocchi",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Undine-Stewed Tentacles and Kelpie",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Dwarf-Style Living Armor Stir-Fry",
      "rarity": 75,
      "aliases": []
    },
    {
      "name": "Golem Field Vegetable Lunch",
      "rarity": 75,
      "aliases": []
    },
    {
      "name": "Grilled Giant Parasite",
      "rarity": 75,
      "aliases": []
    },
    {
      "name": "Stolen Vegetable and Chicken Cabbage Stew",
      "rarity": 75,
      "aliases": []
    },
    {
      "name": "A5 Japanese Beef Roti Don",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Aigamo Grilled with Spices",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Autumn Leaf Viewing Entremet",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Barley Porridge with Fishman Eggs",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Beef Cutlet Don",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Boeuf Bourguignon",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Boneless Achari Murgh",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Breakfast Oden",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Char Okakiage",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Cheese and Curry Karaage",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Chou Farci",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Coin Bug Crackers",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Curry Bread Calzone",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Curry Soy-Natto Rice",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Dongpo Pork Curry Don",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Dryad Bud Sauté",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Duck Cutlet Curry",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "French Curry Lobster Rice with Cognac",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Goa Fish Curry",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Hamburger Steak Don",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Harpy Egg Omelet",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Hippogriff Dumplings",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Ice Golem Chawanmushi",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Improvised Mackerel Burger Meal",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Insalata Frittata",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Jet Black Curry Laksa",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Kozhi Varutha Curry",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Monkfish Dobu-Jiru Curry",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Mozuya's Karaage",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Mukozuke Seasonal Sashimi",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Mutton Meat Shimotsu-to Curry",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Naan Pot Pie Curry",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Naporitan Curry Fettuccine",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Nine Vegetable Terrine",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Pearl Centipede Skewers",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Petit Size Loco Moco Don",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Pineapple Fried Curry Rice",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Rainbow Fruit Wine",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Ravioli de Langoustine",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Smoked Cheese and Three Types of Jerky",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Special Smoked Curry",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Sukiyaki Don",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Tentacle Pasta",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Thermal Sense Curry",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Treasure Insect Nest Jam",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Vinegared Tentacles",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "White Potage Curry Udon",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Zuppa Di Pesce",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "90% Buckwheat Soba Garnished with Sakura Shrimp Kakiage",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "African Ramen",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Autumn Pacific Saury Cartoccio",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Bear Hot Pot",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Bear Meat Hamburg Steak",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Beef Stew: Autumn Election Special",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Beef Stew with Bacon Garnish",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Canard Apicius",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Capitone in Umido",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Charcoal Grilled Venison Round Steak ~Chestnut Sauce~",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Chocolate Covered Checkerboard Cake",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Cockatrice Eisbein",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Countdown Mapo Curry Noodles",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Dryad Bud Sauerkraut",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Edamame and Whitefish Sauté",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Eel Matelote",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Fake Dan Zai Noodles",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Fifth Floor Pilaf",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Five French Amuse-Bouches",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Galette with Egg",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Graveyard Mushroom and Cheese Risotto",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Hainan Ji Fan",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Hokkaido Lecture Emblem Special Gousetsu Udon",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Improved Three-Layer Semifreddo",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Köfta Kebab Burger",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Kozuyu Chicken Soy Sauce Ramen",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Laziji Caiman",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Lemon Curd Italiano Semifreddo",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Liquor Shell Soup",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Mapo Doufu Meal",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Mitamura Special Napolitan",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Monchy’s Fortune Roll",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Ojiya-Style Pacific Saury Takikomi Gohan",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Oyster Cheese Pasta",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Pepper Meat Buns",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Quail Stuffed with Risotto and Eggs ~Brazen Youngster Style~",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Quiche De Légumes Oubliés",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Rainbow Littleneck Clam",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Salmon Coulibiac",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Saumon Confit Flamme",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Seared Pacific Saury Carpaccio",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Sichuan Mapo Tofu",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Soft-Shelled Turtle Hamburger",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Surprise Scallop Saute",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Sweet Dryad",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Temari Bento",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Ten Pieces of Tuna Ruby Orbs Sushi",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Ten Pieces of Tuna Ruby Orbs Sushi with Gunkan Maki",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Tosa Wagyu Sukiyaki",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Vanilove Fruit",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Venison Roast Showing Two Expressions",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Yuan-Style Grilled Tokishirazu",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Yukihira Style Barley Flour Soba",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "A5 Rank Beef Tail Soup Don",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Anki-Monaka",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Basuti",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Beef and Chicken Recital with Demi-Glace Accompaniment",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Calamari Ripieni",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Chinese-Style Lunch Plate",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Cluster Bomb Cake",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Deep-Fried Pork Cutlet with Chantilly Sauce Lunch Set",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Deep-Fried Pork Cutlet with Fondue Lunch Set",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Doppio Mezzaluna Pizza",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Fifth Floor Piccata",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Green Tea Kurozubuta",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Grilled Poussin Chicken",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Imitation Crab Meat Flower",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Instant Canned Beef Sukiyaki Set",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Japanese Roll Cake Castle",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Japanese Wild Rabbit Soup",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Jewel Butter Seafood Bowl",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Koji Tofu Soup",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Le Plat Véritable ~Delinquent Daughter Style~",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Lièvre À La Royale",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Lobster Teppan Grill",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Miso Kusudama Soup",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Miso Udon Stew",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Mushroom Mille-Feuille ~Stuffed with Duxelles~",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Odorless Fried Rice",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Onee's Greedy Little Girl Three-Verrine Set",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Out-of-Season Super Osechi Set",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Poussin Chicken Rostir",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Purée Soup from Four Types of Green Teas",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Queen's Apple Tart",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Red Riding Hood-Style Gibier Soup",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Roast Beef of Temptation~Etsuya Eizan Edition",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Six-Shot Roast Beef Revolver",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Soma-Style Eggs Benedict Over Rice Fit for a Queen",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Soufflé Léger de Grâce",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Southern-Style Lunch Plate",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Spear Squid Causa",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Three Greatest Soups Marui Special",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Three Kinds of Smoked Soy Milk",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Time Fuse: Brazen Youngster-Style Primeval Meat",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "White Armor Plate: Sauce Chevreuil",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Yin-Yang Sformato Verrine",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Yukihira Style Fragrant Butter Pilaf Inarizushi",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Yukihira-Style Midsummer Christmas Cake",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Onigiri",
      "rarity": 45,
      "aliases": []
    },
    {
      "name": "Coffee Jelly",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Dango",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Taiyaki",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Melonpan",
      "rarity": 55,
      "aliases": []
    }
  ],
  "timed-v4-descent-12-school-clubs": [
    {
      "name": "My Teen Romantic Comedy SNAFU TOO!",
      "rarity": 19,
      "aliases": [
        "Yahari Ore no Seishun Love Come wa Machigatteiru. Zoku"
      ]
    },
    {
      "name": "Haganai NEXT",
      "rarity": 16,
      "aliases": [
        "Boku wa Tomodachi ga Sukunai NEXT"
      ]
    },
    {
      "name": "My Teen Romantic Comedy SNAFU Climax!",
      "rarity": 19,
      "aliases": [
        "Yahari Ore no Seishun Love Come wa Machigatteiru. Kan"
      ]
    },
    {
      "name": "SCHOOL-LIVE!",
      "rarity": 19,
      "aliases": [
        "Gakkou Gurashi!"
      ]
    },
    {
      "name": "The Melancholy of Haruhi Suzumiya (2009)",
      "rarity": 19,
      "aliases": [
        "Suzumiya Haruhi no Yuuutsu (2009)"
      ]
    },
    {
      "name": "When Supernatural Battles Became Commonplace",
      "rarity": 19,
      "aliases": [
        "Inou-Battle wa Nichijou-kei no Naka de"
      ]
    },
    {
      "name": "Dusk Maiden of Amnesia",
      "rarity": 40,
      "aliases": [
        "Tasogare Otome × Amnesia"
      ]
    },
    {
      "name": "Kono Oto Tomare!: Sounds of Life",
      "rarity": 37,
      "aliases": [
        "Kono Oto Tomare!"
      ]
    },
    {
      "name": "K-ON!: The Movie",
      "rarity": 29,
      "aliases": [
        "K-ON! Movie"
      ]
    },
    {
      "name": "Love Live! School Idol Project 2nd Season",
      "rarity": 39,
      "aliases": []
    },
    {
      "name": "Magical Sempai",
      "rarity": 25,
      "aliases": [
        "Tejina Senpai"
      ]
    },
    {
      "name": "MM!",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Sound! Euphonium 2",
      "rarity": 38,
      "aliases": [
        "Hibike! Euphonium 2"
      ]
    },
    {
      "name": "This Art Club Has a Problem!",
      "rarity": 39,
      "aliases": [
        "Kono Bijutsu-bu ni wa Mondai ga Aru!"
      ]
    },
    {
      "name": "White Album 2",
      "rarity": 39,
      "aliases": []
    },
    {
      "name": "D-Frag!",
      "rarity": 44,
      "aliases": []
    },
    {
      "name": "How clumsy you are, Miss Ueno.",
      "rarity": 35,
      "aliases": [
        "Ueno-san wa Bukiyou"
      ]
    },
    {
      "name": "Insomniacs After School",
      "rarity": 39,
      "aliases": [
        "Kimi wa Houkago Insomnia"
      ]
    },
    {
      "name": "K-ON!: Live House!",
      "rarity": 40,
      "aliases": []
    },
    {
      "name": "Kono Oto Tomare!: Sounds of Life Season 2",
      "rarity": 44,
      "aliases": [
        "Kono Oto Tomare! 2"
      ]
    },
    {
      "name": "Love Live! Sunshine!!",
      "rarity": 42,
      "aliases": []
    },
    {
      "name": "Love Live! Sunshine!! Season 2",
      "rarity": 44,
      "aliases": [
        "Love Live! Sunshine!! 2nd Season"
      ]
    },
    {
      "name": "Love Live! The School Idol Movie",
      "rarity": 42,
      "aliases": []
    },
    {
      "name": "Robotics;Notes",
      "rarity": 44,
      "aliases": []
    },
    {
      "name": "Senryu Girl",
      "rarity": 40,
      "aliases": [
        "Senryuu Shoujo"
      ]
    },
    {
      "name": "The Disappearance of Nagato Yuki-chan",
      "rarity": 35,
      "aliases": [
        "Nagato Yuki-chan no Shoushitsu"
      ]
    },
    {
      "name": "Tune In to the Midnight Heart",
      "rarity": 35,
      "aliases": [
        "Mayonaka Heart Tune"
      ]
    },
    {
      "name": "When Will Ayumu Make His Move?",
      "rarity": 44,
      "aliases": [
        "Soredemo Ayumu wa Yosetekuru"
      ]
    },
    {
      "name": "Yuki Yuna is a Hero",
      "rarity": 44,
      "aliases": [
        "Yuuki Yuuna wa Yuusha de Aru"
      ]
    },
    {
      "name": "YuruYuri",
      "rarity": 44,
      "aliases": []
    },
    {
      "name": "YuruYuri Season 3",
      "rarity": 35,
      "aliases": [
        "Yuru Yuri San☆Hai!"
      ]
    },
    {
      "name": "Yuyushiki",
      "rarity": 40,
      "aliases": []
    },
    {
      "name": "Asteroid in Love",
      "rarity": 57,
      "aliases": [
        "Koisuru Asteroid"
      ]
    },
    {
      "name": "Bodacious Space Pirates",
      "rarity": 57,
      "aliases": [
        "Mouretsu Pirates"
      ]
    },
    {
      "name": "Chronicles of the Going Home Club",
      "rarity": 50,
      "aliases": [
        "Kitakubu Katsudou Kiroku"
      ]
    },
    {
      "name": "Cute High Earth Defense Club LOVE!",
      "rarity": 48,
      "aliases": [
        "Binan Koukou Chikyuu Bouei-bu LOVE!"
      ]
    },
    {
      "name": "Do It Yourself!!",
      "rarity": 54,
      "aliases": []
    },
    {
      "name": "Genshiken 2",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Genshiken OVA",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "GJ Club",
      "rarity": 50,
      "aliases": [
        "GJ-bu"
      ]
    },
    {
      "name": "Haruchika - Haruta & Chika",
      "rarity": 50,
      "aliases": [
        "Haruchika: Haruta to Chika wa Seishun Suru"
      ]
    },
    {
      "name": "Love Live! Nijigasaki High School Idol Club",
      "rarity": 52,
      "aliases": [
        "Love Live! Nijigasaki Gakuen School Idol Doukoukai"
      ]
    },
    {
      "name": "Love Live! School idol project OVA",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Love Live! Superstar!!",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "mono",
      "rarity": 57,
      "aliases": []
    },
    {
      "name": "Pretty Boy Detective Club",
      "rarity": 57,
      "aliases": [
        "Bishounen Tanteidan"
      ]
    },
    {
      "name": "Sound! Euphonium: The Movie - Our Promise: A Brand New Day",
      "rarity": 49,
      "aliases": [
        "Hibike! Euphonium: Chikai no Finale"
      ]
    },
    {
      "name": "At The Mercy of The Sky",
      "rarity": 60,
      "aliases": [
        "Sora no Manimani"
      ]
    },
    {
      "name": "Ebiten: Ebisugawa's Public High School Temonbu",
      "rarity": 58,
      "aliases": [
        "Ebiten: Kouritsu Ebisugawa Koukou Tenmonbu"
      ]
    },
    {
      "name": "Eiken",
      "rarity": 58,
      "aliases": [
        "Eiken: Eikenbu yori Ai wo Komete"
      ]
    },
    {
      "name": "Flower and Asura",
      "rarity": 65,
      "aliases": [
        "Hana wa Saku, Shura no Gotoku"
      ]
    },
    {
      "name": "Let's Make a Mug Too",
      "rarity": 65,
      "aliases": [
        "Yakunara Mug Cup Mo"
      ]
    },
    {
      "name": "Love Live! Nijigasaki High School Idol Club Season 2",
      "rarity": 64,
      "aliases": [
        "Love Live! Nijigasaki Gakuen School Idol Doukoukai 2"
      ]
    },
    {
      "name": "Love Live! Sunshine!! The School Idol Movie: Over the Rainbow",
      "rarity": 60,
      "aliases": []
    },
    {
      "name": "Love Live! Superstar!! Season 2",
      "rarity": 60,
      "aliases": [
        "Love Live! Superstar!! 2nd Season"
      ]
    },
    {
      "name": "Magic of Stella",
      "rarity": 64,
      "aliases": [
        "Stella no Mahou"
      ]
    },
    {
      "name": "School Babysitters OVA",
      "rarity": 58,
      "aliases": [
        "Gakuen Babysitters OVA"
      ]
    },
    {
      "name": "Sound! Euphonium: Ensemble Contest",
      "rarity": 57,
      "aliases": [
        "Tokubetsu-hen Hibike! Euphonium: Ensemble Contest"
      ]
    },
    {
      "name": "Sound! Euphonium The Movie — May the melody reach you! —",
      "rarity": 59,
      "aliases": [
        "Hibike! Euphonium: Todoketai Melody"
      ]
    },
    {
      "name": "Sound! Euphonium The Movie: Welcome to the Kitauji High School Concert Band",
      "rarity": 59,
      "aliases": [
        "Hibike! Euphonium: Kitauji Koukou Suisougaku-bu e Youkoso"
      ]
    },
    {
      "name": "Wish Upon the Pleiades",
      "rarity": 66,
      "aliases": [
        "Houkago no Pleiades"
      ]
    },
    {
      "name": "Yuki Yuna is a Hero: The Hero Chapter",
      "rarity": 58,
      "aliases": [
        "Yuuki Yuuna wa Yuusha de Aru: Yuusha no Shou"
      ]
    },
    {
      "name": "Blue Orchestra Season 2",
      "rarity": 69,
      "aliases": [
        "Ao no Orchestra Season 2"
      ]
    },
    {
      "name": "Sexy Commando Gaiden: Sugoiyo!! Masaru-san",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Sound! Euphonium 3",
      "rarity": 70,
      "aliases": [
        "Hibike! Euphonium 3"
      ]
    },
    {
      "name": "Love Live! Nijigasaki High School Idol Club: NEXT SKY",
      "rarity": 77,
      "aliases": [
        "Love Live! Nijigasaki Gakuen School Idol Doukoukai: NEXT SKY"
      ]
    },
    {
      "name": "Love Live! Nijigasaki High School Idol Club The Movie – Finale – Chapter 1",
      "rarity": 77,
      "aliases": [
        "Love Live! Nijigasaki Gakuen School Idol Doukoukai: Kanketsu-hen 1"
      ]
    },
    {
      "name": "Love Live! Superstar!! Season 3",
      "rarity": 78,
      "aliases": [
        "Love Live! Superstar!! 3rd Season"
      ]
    },
    {
      "name": "Magic User's Club!",
      "rarity": 81,
      "aliases": [
        "Mahou Tsukai Tai!"
      ]
    },
    {
      "name": "Magic User's Club! (TV)",
      "rarity": 77,
      "aliases": [
        "Mahou Tsukai Tai! (TV)"
      ]
    },
    {
      "name": "Pseudo Harem",
      "rarity": 78,
      "aliases": [
        "Giji Harem"
      ]
    },
    {
      "name": "TARI TARI: Kumottari Kagayaitari Mata Itsuka Utattari",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "TETSURYO! Meet With Tetsudou Musume",
      "rarity": 77,
      "aliases": [
        "Tetsuryou! meet with Tetsudou Musume"
      ]
    },
    {
      "name": "Yuuki Yuuna wa Yuusha de Aru Churutto!",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Twilight Out of Focus",
      "rarity": 85,
      "aliases": [
        "Tasogare Outfocus"
      ]
    },
    {
      "name": "Bungaku Shoujo",
      "rarity": 83,
      "aliases": []
    },
    {
      "name": "Game-bu no Tondemonai Nichijou",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Harmony of Mille-Feuille",
      "rarity": 88,
      "aliases": [
        "Utagoe wa Mille-Feuille"
      ]
    },
    {
      "name": "Beyond the Boundary",
      "rarity": 19,
      "aliases": [
        "Kyoukai no Kanata"
      ]
    },
    {
      "name": "Clannad",
      "rarity": 15,
      "aliases": []
    },
    {
      "name": "High School DxD",
      "rarity": 15,
      "aliases": []
    },
    {
      "name": "High School DxD New",
      "rarity": 10,
      "aliases": []
    },
    {
      "name": "Gamers!",
      "rarity": 19,
      "aliases": []
    },
    {
      "name": "High School DxD BorN",
      "rarity": 16,
      "aliases": []
    },
    {
      "name": "High School DxD Hero",
      "rarity": 16,
      "aliases": []
    },
    {
      "name": "K-ON! Season 2",
      "rarity": 19,
      "aliases": []
    },
    {
      "name": "Just Because!",
      "rarity": 39,
      "aliases": []
    },
    {
      "name": "Kokoro Connect OVA",
      "rarity": 25,
      "aliases": [
        "Kokoro Connect: Michi Random"
      ]
    },
    {
      "name": "Love, Election and Chocolate",
      "rarity": 25,
      "aliases": [
        "Koi to Senkyo to Chocolate"
      ]
    },
    {
      "name": "O Maidens in Your Savage Season",
      "rarity": 39,
      "aliases": [
        "Araburu Kisetsu no Otome-domo yo."
      ]
    },
    {
      "name": "Our love has always been 10 centimeters apart.",
      "rarity": 40,
      "aliases": [
        "Itsudatte Bokura no Koi wa 10 cm Datta."
      ]
    },
    {
      "name": "Seitokai Yakuindomo*",
      "rarity": 39,
      "aliases": []
    },
    {
      "name": "Tada Never Falls in Love",
      "rarity": 25,
      "aliases": [
        "Tada-kun wa Koi wo Shinai"
      ]
    },
    {
      "name": "YuruYuri: Happy Go Lily",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Amagami SS+ plus",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "ChäoS;Child",
      "rarity": 38,
      "aliases": []
    },
    {
      "name": "Clannad The Motion Picture",
      "rarity": 40,
      "aliases": [
        "Clannad Movie"
      ]
    },
    {
      "name": "From Up on Poppy Hill",
      "rarity": 44,
      "aliases": [
        "Coquelicot-zaka kara"
      ]
    },
    {
      "name": "Hinako Note",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Sabagebu! -Survival Game Club!-",
      "rarity": 41,
      "aliases": [
        "Sabage-bu!"
      ]
    },
    {
      "name": "Sagrada Reset",
      "rarity": 44,
      "aliases": [
        "Sakurada Reset"
      ]
    },
    {
      "name": "Seton Academy: Join the Pack!",
      "rarity": 44,
      "aliases": [
        "Murenase! Seton Gakuen"
      ]
    },
    {
      "name": "\"Bungaku Shoujo\" Movie",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Hetalia: The Beautiful World",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "In Search of the Lost Future",
      "rarity": 48,
      "aliases": [
        "Ushinawareta Mirai wo Motomete"
      ]
    },
    {
      "name": "JINSEI -Life Consulting-",
      "rarity": 48,
      "aliases": [
        "Jinsei"
      ]
    },
    {
      "name": "The Highschool Life of a Fudanshi",
      "rarity": 48,
      "aliases": [
        "Fudanshi Koukou Seikatsu"
      ]
    },
    {
      "name": "Katte ni Kaizou",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Night Wizard",
      "rarity": 60,
      "aliases": []
    },
    {
      "name": "Sketchbook ~full color's~",
      "rarity": 60,
      "aliases": []
    },
    {
      "name": "Twilight",
      "rarity": 60,
      "aliases": [
        "Hakubo"
      ]
    },
    {
      "name": "Tamayura: More Aggressive",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Heartcatch Precure! Movie: Hana no Miyako de Fashion Show... desu ka!?",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Magic User's Club OVA",
      "rarity": 78,
      "aliases": []
    },
    {
      "name": "Nijiyon Animation",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "True Love Story Summer Days, and yet...",
      "rarity": 85,
      "aliases": [
        "True Love Story"
      ]
    },
    {
      "name": "Steady x Study",
      "rarity": 92,
      "aliases": []
    }
  ],
  "timed-v4-descent-12-demon-hunters": [
    {
      "name": "Mephisto Pheles",
      "rarity": 31,
      "aliases": []
    },
    {
      "name": "Ryuji Suguro",
      "rarity": 35,
      "aliases": [
        "Ryuji Suguro Bon"
      ]
    },
    {
      "name": "Shiro Fujimoto",
      "rarity": 50,
      "aliases": [
        "Shirou Fujimoto"
      ]
    },
    {
      "name": "Renzo Shima",
      "rarity": 50,
      "aliases": [
        "Renzou Shima"
      ]
    },
    {
      "name": "Shiemi Moriyama",
      "rarity": 54,
      "aliases": []
    },
    {
      "name": "Izumo Kamiki",
      "rarity": 61,
      "aliases": []
    },
    {
      "name": "Juzo Shima",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Lewin Light",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Kinzo Shima",
      "rarity": 70,
      "aliases": []
    },
    {
      "name": "Arthur Auguste Angel",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Konekomaru Miwa",
      "rarity": 75,
      "aliases": []
    },
    {
      "name": "Nemu Takara",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Yaozo Shima",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Tatsuma Suguro",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Inuyasha",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Kagome Higurashi",
      "rarity": 30,
      "aliases": []
    },
    {
      "name": "Guts",
      "rarity": 45,
      "aliases": []
    },
    {
      "name": "Kohaku",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Arataka Reigen",
      "rarity": 10,
      "aliases": []
    },
    {
      "name": "Makima",
      "rarity": 9,
      "aliases": []
    },
    {
      "name": "Tengen Uzui",
      "rarity": 19,
      "aliases": []
    },
    {
      "name": "Kobeni Higashiyama",
      "rarity": 31,
      "aliases": []
    },
    {
      "name": "Mitsuri Kanroji",
      "rarity": 24,
      "aliases": []
    },
    {
      "name": "Muichirou Tokitou",
      "rarity": 24,
      "aliases": []
    },
    {
      "name": "Obanai Iguro",
      "rarity": 34,
      "aliases": []
    },
    {
      "name": "Quanxi",
      "rarity": 34,
      "aliases": []
    },
    {
      "name": "Sanemi Shinazugawa",
      "rarity": 33,
      "aliases": []
    },
    {
      "name": "Cross Marian",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Gyoumei Himejima",
      "rarity": 45,
      "aliases": []
    },
    {
      "name": "Himari Noihara",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Hirofumi Yoshida",
      "rarity": 45,
      "aliases": []
    },
    {
      "name": "Rosette Christopher",
      "rarity": 47,
      "aliases": []
    },
    {
      "name": "Arystar Krory III",
      "rarity": 55,
      "aliases": [
        "Arystar Krory"
      ]
    },
    {
      "name": "Bookman",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Ayano Kannagi",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Kanae Kochou",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Lindo Tachibana",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Miranda Lotto",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Moroha",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Sakonji Urokodaki",
      "rarity": 53,
      "aliases": []
    },
    {
      "name": "Seigen Amawaka",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Shimon Ikaruga",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Alma Karma",
      "rarity": 60,
      "aliases": []
    },
    {
      "name": "Female teacher",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Aoi Kanzaki",
      "rarity": 62,
      "aliases": []
    },
    {
      "name": "Freed Sellzen",
      "rarity": 71,
      "aliases": []
    },
    {
      "name": "Howard Link",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Kantarou Ichinomiya",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Kukuri",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Seika Lamprogue",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Sharon Holygrail",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Tatara",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Tenma Unomiya",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Winters Socalo",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Klaud Nine",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Akane Sawatari",
      "rarity": 75,
      "aliases": []
    },
    {
      "name": "Daisya Barry",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Froi Tiedoll",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Haruka Amanogawa",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Hyou",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Kanae",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Kazuhiro Mitogawa",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Mana Tatsumiya",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Mei Isayama",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Misaki Saiki",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Chaoji Han",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Genyousai Yanagi",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Hevlaska",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Hirokazu Arai",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Igor Neuhaus",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Mayu Asamura",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Noise Marie",
      "rarity": 85,
      "aliases": [
        "Marie Noise"
      ]
    },
    {
      "name": "Ozaki",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Ryougo Nagitsuji",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Sahara Wakasa",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Seiji Midou",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Suman Dark",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Timothy Hearst",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Yu Han",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Zakuro Kurumaki",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Annenkov Kondou",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Haruka Kaibara",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Kayako Miyanoshita",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Kevin Yeegar",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Makiko Nagi",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Sainyang",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Shamon",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Takaya Kagakagari",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Tarnyang",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Tenmei Mikogami",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Tewaku",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Tsubame Ozuno",
      "rarity": 92,
      "aliases": []
    }
  ]
};
for(const q of questions)if(DEC01_ANSWER_ADDITIONS[q.id])q.answers.push(...DEC01_ANSWER_ADDITIONS[q.id]);
const DEC01_IDENTITY_MERGES={};
for(const q of questions)if(DEC01_IDENTITY_MERGES[q.id])for(const [name,aliases] of Object.entries(DEC01_IDENTITY_MERGES[q.id])){const answer=q.answers.find(a=>a.name===name);answer.aliases=[...(answer.aliases||[]),...aliases];}

// December 2 owner-approved CSV answers and merged aliases; source rarity is preserved.
const DEC02_ANSWER_ADDITIONS={
  "timed-v4-descent-13-dual-swords": [
    {
      "name": "Connie Springer",
      "rarity": 15,
      "aliases": [
        "Conny Springer"
      ]
    },
    {
      "name": "Eren Yeager",
      "rarity": 13,
      "aliases": [
        "Eren Jaeger"
      ]
    },
    {
      "name": "Erwin Smith",
      "rarity": 18,
      "aliases": []
    },
    {
      "name": "Jean Kirstein",
      "rarity": 15,
      "aliases": [
        "Jean Kirschtein"
      ]
    },
    {
      "name": "Sasha Braus",
      "rarity": 15,
      "aliases": [
        "Sasha Blouse"
      ]
    },
    {
      "name": "Alexander Anderson",
      "rarity": 42,
      "aliases": []
    },
    {
      "name": "Aoshi Shinomori",
      "rarity": 35,
      "aliases": [
        "Shinomori Aoshi"
      ]
    },
    {
      "name": "Armin Arlert",
      "rarity": 26,
      "aliases": [
        "Armin Arlelt"
      ]
    },
    {
      "name": "Bertholdt Hoover",
      "rarity": 25,
      "aliases": [
        "Bertolt Hoover"
      ]
    },
    {
      "name": "Hange Zoe",
      "rarity": 30,
      "aliases": []
    },
    {
      "name": "Historia Reiss",
      "rarity": 25,
      "aliases": [
        "Krista Lenz"
      ]
    },
    {
      "name": "Kaku",
      "rarity": 40,
      "aliases": []
    },
    {
      "name": "Killer B",
      "rarity": 30,
      "aliases": [
        "Killer Bee"
      ]
    },
    {
      "name": "King Bradley",
      "rarity": 26,
      "aliases": [
        "Wrath (Fullmetal Alchemist)"
      ]
    },
    {
      "name": "Miyamoto Musashi (Baki)",
      "rarity": 35,
      "aliases": [
        "Musashi Miyamoto (Baki)",
        "Miyamoto Musashi",
        "Musashi Miyamoto"
      ]
    },
    {
      "name": "Nobume Imai",
      "rarity": 40,
      "aliases": []
    },
    {
      "name": "Petra Ral",
      "rarity": 42,
      "aliases": [
        "Petra Rall"
      ]
    },
    {
      "name": "Reiner Braun",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Shiki",
      "rarity": 40,
      "aliases": []
    },
    {
      "name": "Xenovia Quarta",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "AncientGarurumon",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Aria H. Kanzaki",
      "rarity": 65,
      "aliases": [
        "Aria Holmes Kanzaki"
      ]
    },
    {
      "name": "Ashura Doji",
      "rarity": 57,
      "aliases": []
    },
    {
      "name": "Asuka (Senran Kagura)",
      "rarity": 65,
      "aliases": [
        "Asuka"
      ]
    },
    {
      "name": "Bajio",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Buntan Kurosuki",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Claudia Enfield",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Darius Baer Walbrunn",
      "rarity": 65,
      "aliases": [
        "Darius Walbrunn"
      ]
    },
    {
      "name": "Deneve",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Denjiro",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Dieter Ness",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Doma",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Edelweiss",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Eld Jinn",
      "rarity": 65,
      "aliases": [
        "Eld Gin"
      ]
    },
    {
      "name": "Flagon",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Furlan Church",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Fu Tei",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Gelgar",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Gunther Schultz",
      "rarity": 50,
      "aliases": [
        "Gunther Schulz"
      ]
    },
    {
      "name": "Henning",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Hiiro",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Inuarashi",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Isabel Magnolia",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Jinno",
      "rarity": 65,
      "aliases": [
        "Jinnosuke"
      ]
    },
    {
      "name": "Julie Sigtuna",
      "rarity": 61,
      "aliases": []
    },
    {
      "name": "Karatenmon",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Keiji",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Keith Shadis",
      "rarity": 50,
      "aliases": [
        "Keith Sadies"
      ]
    },
    {
      "name": "Kiato",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Killer",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Kimizuki Shihou",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Kin'emon",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Kozuki Oden",
      "rarity": 45,
      "aliases": []
    },
    {
      "name": "Kusakabe Misuzu",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Luke Cis",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Lynne",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Miche Zacharius",
      "rarity": 46,
      "aliases": [
        "Mike Zacharias"
      ]
    },
    {
      "name": "Miyoshi Karin",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Moblit Berner",
      "rarity": 45,
      "aliases": []
    },
    {
      "name": "Moses Braun",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Musashi Miyamoto (Hyakka Ryoran)",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Naga",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Nanaba",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Nifa",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Nyanta",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Oboro",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Oluo Bozado",
      "rarity": 45,
      "aliases": [
        "Oruo Bozad",
        "Oluo Bozard"
      ]
    },
    {
      "name": "Origami Yukari",
      "rarity": 71,
      "aliases": []
    },
    {
      "name": "Oshitari Azumi",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Ougi",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Rinko",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Shiina",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Shizuku Sango",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Shugo",
      "rarity": 68,
      "aliases": [
        "Shugo Kunisaki"
      ]
    },
    {
      "name": "Sora",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Tsunashi Takuto",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Vista",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Ymir",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Yotanwa",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Ameyuri Ringo",
      "rarity": 80,
      "aliases": [
        "Ringo Ameyuri"
      ]
    },
    {
      "name": "Carrie Nishikawa",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Haseo",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Homura Kogetsu",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Ilse Langnar",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Iska",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Kamiyama Seijuurou",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Kohina Hiruko",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Koji Minamoto",
      "rarity": 80,
      "aliases": [
        "Lobomon"
      ]
    },
    {
      "name": "Kurt Wagner",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Kusakabe Misao",
      "rarity": 88,
      "aliases": []
    },
    {
      "name": "Kyuzo",
      "rarity": 85,
      "aliases": [
        "Kyuuzou"
      ]
    },
    {
      "name": "Lloyd Irving",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Naaza",
      "rarity": 88,
      "aliases": []
    },
    {
      "name": "Raiga Kurosuki",
      "rarity": 89,
      "aliases": []
    },
    {
      "name": "Seiya Ryuuguuin",
      "rarity": 85,
      "aliases": [
        "Seiya Ryuguin"
      ]
    },
    {
      "name": "Undine",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Usui no Sadamitsu",
      "rarity": 80,
      "aliases": []
    }
  ],
  "timed-v4-descent-13-undead": [
    {
      "name": "Deidara",
      "rarity": 5,
      "aliases": []
    },
    {
      "name": "Haku",
      "rarity": 10,
      "aliases": []
    },
    {
      "name": "Madara Uchiha",
      "rarity": 16,
      "aliases": []
    },
    {
      "name": "Nagato",
      "rarity": 8,
      "aliases": []
    },
    {
      "name": "Sasori",
      "rarity": 8,
      "aliases": []
    },
    {
      "name": "Arc",
      "rarity": 28,
      "aliases": []
    },
    {
      "name": "Asuma Sarutobi",
      "rarity": 29,
      "aliases": []
    },
    {
      "name": "Chiyo",
      "rarity": 30,
      "aliases": []
    },
    {
      "name": "Hashirama Senju",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Itachi Uchiha",
      "rarity": 28,
      "aliases": []
    },
    {
      "name": "Minato Namikaze",
      "rarity": 29,
      "aliases": []
    },
    {
      "name": "Sid Barrett (dead)",
      "rarity": 42,
      "aliases": []
    },
    {
      "name": "Tobirama Senju",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Wang Chen",
      "rarity": 42,
      "aliases": []
    },
    {
      "name": "Zabuza Momochi",
      "rarity": 30,
      "aliases": []
    },
    {
      "name": "Adalmann",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Bao",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Blue B",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Brandon Heat",
      "rarity": 55,
      "aliases": [
        "Beyond the Grave"
      ]
    },
    {
      "name": "Chen (Naruto)",
      "rarity": 58,
      "aliases": [
        "Chen"
      ]
    },
    {
      "name": "Chika Akatsuki",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Chukaku",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Chukichi",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Fu (Naruto)",
      "rarity": 62,
      "aliases": [
        "Fuu (Naruto)",
        "Fu"
      ]
    },
    {
      "name": "Gari",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Gengetsu Hozuki",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Ghost Bonz",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Ginkaku",
      "rarity": 70,
      "aliases": []
    },
    {
      "name": "Gyoro",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Hades",
      "rarity": 61,
      "aliases": []
    },
    {
      "name": "Han",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Hanzo",
      "rarity": 60,
      "aliases": []
    },
    {
      "name": "Hildon",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Hiruzen Sarutobi",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Hizashi Hyuga",
      "rarity": 70,
      "aliases": []
    },
    {
      "name": "Honda",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Jack the Ripper",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Jigoro",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Jirobo",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Juugo",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Kakuzu",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Kidomaru",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Kimimaro",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Kinkaku",
      "rarity": 70,
      "aliases": []
    },
    {
      "name": "Kumashi",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Lola (zombie)",
      "rarity": 56,
      "aliases": []
    },
    {
      "name": "Marie",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Mira Naigus",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "MocDonald",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Nin",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Rasa",
      "rarity": 45,
      "aliases": []
    },
    {
      "name": "Rita",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Romero",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Roshi",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Sakon",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Tararan",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Tarukus",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Tayuya",
      "rarity": 45,
      "aliases": []
    },
    {
      "name": "Toroi",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Torune Aburame",
      "rarity": 70,
      "aliases": []
    },
    {
      "name": "Ukon",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Unigaro",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Utakata",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Yagura Karatachi",
      "rarity": 60,
      "aliases": []
    },
    {
      "name": "Zombie",
      "rarity": 61,
      "aliases": []
    },
    {
      "name": "Zombina",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Ameyuri Ringo",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Blood",
      "rarity": 88,
      "aliases": []
    },
    {
      "name": "Brachiosaurus Dopant",
      "rarity": 88,
      "aliases": []
    },
    {
      "name": "Bruford",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Captain John",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Cenotaph",
      "rarity": 88,
      "aliases": []
    },
    {
      "name": "Chieko Tachibana",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Claudius",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Dan Kato",
      "rarity": 75,
      "aliases": []
    },
    {
      "name": "Doobie",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Frankenzombie",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Frankie Stein",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Fuguki Suikazan",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Gashadokuro",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Hayate Gekko",
      "rarity": 75,
      "aliases": []
    },
    {
      "name": "Horohoro",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Hsien-Ko",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Inuppe",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Isaak",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Ise Kaoru",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Jasmine",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Jinin Akebino",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Jinpachi Munashi",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Kai Shimada",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Khamenman",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Koyakko",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Kushimaru Kuriarare",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Leonardo Da Vinci",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Mangetsu Hozuki",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Menace",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Mu",
      "rarity": 75,
      "aliases": [
        "Muu"
      ]
    },
    {
      "name": "Mummy Man Scout",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Mummy Men",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Pakura",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Rasodo",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Rin Azuma",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Third Raikage",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Tiberius",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Yugito Nii",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Zabel Zarock",
      "rarity": 85,
      "aliases": []
    }
  ],
  "timed-v4-descent-13-one-word-titles": [
    {
      "name": "Aho-Girl",
      "rarity": 16,
      "aliases": []
    },
    {
      "name": "Beelzebub",
      "rarity": 16,
      "aliases": [
        "Beruzebabu"
      ]
    },
    {
      "name": "Blend-S",
      "rarity": 16,
      "aliases": [
        "Burendo Esu"
      ]
    },
    {
      "name": "BTOOOM!",
      "rarity": 10,
      "aliases": []
    },
    {
      "name": "Fate/Zero",
      "rarity": 10,
      "aliases": []
    },
    {
      "name": "Gamers!",
      "rarity": 16,
      "aliases": [
        "Gemazu!"
      ]
    },
    {
      "name": "Gangsta.",
      "rarity": 16,
      "aliases": [
        "Gyangusuta"
      ]
    },
    {
      "name": "Gate",
      "rarity": 16,
      "aliases": [
        "Gate: Jieitai Kano Chi nite, Kaku Tatakaeri"
      ]
    },
    {
      "name": "Given",
      "rarity": 16,
      "aliases": [
        "Givun"
      ]
    },
    {
      "name": "Gosick",
      "rarity": 16,
      "aliases": []
    },
    {
      "name": "Haganai",
      "rarity": 16,
      "aliases": [
        "Boku wa Tomodachi ga Sukunai",
        "Boku wa Tomodachi ga Sukunai / Haganai",
        "Haganai - I Don't Have Many Friends",
        "I Don't Have Many Friends"
      ]
    },
    {
      "name": "K",
      "rarity": 16,
      "aliases": []
    },
    {
      "name": "Katanagatari",
      "rarity": 16,
      "aliases": [
        "Katanagari",
        "Sword Story"
      ]
    },
    {
      "name": "Nisekoi",
      "rarity": 16,
      "aliases": [
        "Nisekoi - False Love"
      ]
    },
    {
      "name": "Nisemonogatari",
      "rarity": 16,
      "aliases": []
    },
    {
      "name": "No.6",
      "rarity": 16,
      "aliases": [
        "Nanbaa Shikkusu"
      ]
    },
    {
      "name": "Oreshura",
      "rarity": 16,
      "aliases": [
        "My Girlfriend and Childhood Friend Fight Too Much",
        "Ore no Kanojo to Osananajimi ga Shuraba Sugiru"
      ]
    },
    {
      "name": "Owarimonogatari",
      "rarity": 16,
      "aliases": []
    },
    {
      "name": "Reborn!",
      "rarity": 16,
      "aliases": [
        "Katekyou Hitman Reborn!"
      ]
    },
    {
      "name": "Re:Creators",
      "rarity": 16,
      "aliases": [
        "Re:Kurieitazu"
      ]
    },
    {
      "name": "Relife",
      "rarity": 10,
      "aliases": []
    },
    {
      "name": "Sankarea",
      "rarity": 16,
      "aliases": []
    },
    {
      "name": "School-live!",
      "rarity": 16,
      "aliases": [
        "Gakko Gurashi",
        "Gakkou Gurashi!"
      ]
    },
    {
      "name": "Shiki",
      "rarity": 16,
      "aliases": []
    },
    {
      "name": "Steins;Gate",
      "rarity": 12,
      "aliases": [
        "Shutainzu Geeto"
      ]
    },
    {
      "name": "Aggretsuko",
      "rarity": 35,
      "aliases": [
        "Aggressive Retsuko (2018)"
      ]
    },
    {
      "name": "Akikan!",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Babylon",
      "rarity": 35,
      "aliases": [
        "Babiron"
      ]
    },
    {
      "name": "Bakemonogatari",
      "rarity": 42,
      "aliases": []
    },
    {
      "name": "Basilisk",
      "rarity": 35,
      "aliases": [
        "Bajirisuku ~Kouga Ninpou Chou~",
        "Basilisk - Kouga Ninpou Chou"
      ]
    },
    {
      "name": "Beatless",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "BECK",
      "rarity": 39,
      "aliases": [
        "BECK: Mongolian Chop Squad",
        "Bekku"
      ]
    },
    {
      "name": "Belle",
      "rarity": 42,
      "aliases": [
        "Ryuu to Sobakasu no Hime"
      ]
    },
    {
      "name": "Ben-Tou",
      "rarity": 25,
      "aliases": [
        "Ben-To"
      ]
    },
    {
      "name": "Blood-C",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Bloodivores",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "BroCon",
      "rarity": 35,
      "aliases": [
        "Brothers Conflict"
      ]
    },
    {
      "name": "Bullet/Bullet",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Campione!",
      "rarity": 25,
      "aliases": [
        "Campione! Matsurowanu Kamigami to Kamigoroshi no Maou"
      ]
    },
    {
      "name": "Canaan",
      "rarity": 25,
      "aliases": [
        "Kanan"
      ]
    },
    {
      "name": "Cencoroll",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Cerberus",
      "rarity": 35,
      "aliases": [
        "Seisen Cerberus",
        "Seisen Cerberus: Ryuukoku no Fatalite",
        "Seisen Cerberus: Ryuukoku no Fatalites",
        "Seisen Keruberosu Ryuukoku no Fatarite"
      ]
    },
    {
      "name": "Chaos;Child",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Chaos;Head",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Citrus",
      "rarity": 40,
      "aliases": [
        "Shitorasu"
      ]
    },
    {
      "name": "Classmate",
      "rarity": 25,
      "aliases": [
        "Classmates",
        "Doukyusei Classmates",
        "Doukyuusei"
      ]
    },
    {
      "name": "Code:Breaker",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Colorful",
      "rarity": 42,
      "aliases": []
    },
    {
      "name": "Conception",
      "rarity": 35,
      "aliases": [
        "Conception: Ore no Kodomo wo Undekure!"
      ]
    },
    {
      "name": "Coppelion",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Danchigai",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "DearS",
      "rarity": 35,
      "aliases": [
        "Diaazu"
      ]
    },
    {
      "name": "Denki-Gai",
      "rarity": 35,
      "aliases": [
        "Denki-gai no Hon`ya-san"
      ]
    },
    {
      "name": "Devilman",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "D-Fragments",
      "rarity": 44,
      "aliases": [
        "D-Frag",
        "Diifuragu! / D-Frag!"
      ]
    },
    {
      "name": "D.Gray-man",
      "rarity": 40,
      "aliases": []
    },
    {
      "name": "DMMd",
      "rarity": 35,
      "aliases": [
        "DRAMAtical Murder",
        "Doramatikaru Maadaa"
      ]
    },
    {
      "name": "Doraemon",
      "rarity": 33,
      "aliases": [
        "Doraemon - La seconda serie"
      ]
    },
    {
      "name": "Dorohedoro",
      "rarity": 44,
      "aliases": []
    },
    {
      "name": "Fireworks",
      "rarity": 25,
      "aliases": [
        "Fireworks, Should We See It from the Side or the Bottom?",
        "Uchiage Hanabi",
        "Uchiage Hanabi, Shita kara Miru ka? Yoko kara Miru ka?"
      ]
    },
    {
      "name": "Freezing",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Fuuka",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Gachiakuta",
      "rarity": 42,
      "aliases": []
    },
    {
      "name": "Glasslip",
      "rarity": 35,
      "aliases": [
        "Gurasurippu"
      ]
    },
    {
      "name": ".hack//SIGN",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Haifuri",
      "rarity": 35,
      "aliases": [
        "High School Fleet"
      ]
    },
    {
      "name": "Hakuoki",
      "rarity": 35,
      "aliases": [
        "Hakuoki: Demon of the Fleeting Blossom",
        "Hakuouki",
        "Hakuouki: Shinsengumi Kitan"
      ]
    },
    {
      "name": "Hal",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Hamatora",
      "rarity": 25,
      "aliases": [
        "Hamatora The Animation"
      ]
    },
    {
      "name": "Hanayamata",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Handa-kun",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Hanebado!",
      "rarity": 35,
      "aliases": [
        "Hanebad! The Badminton Play of Ayano Hanesaki!"
      ]
    },
    {
      "name": "Hinamatsuri",
      "rarity": 29,
      "aliases": [
        "Hinamatsuri (2018)"
      ]
    },
    {
      "name": "Hinomaru-Zumou",
      "rarity": 35,
      "aliases": [
        "Hinomaru Sumo"
      ]
    },
    {
      "name": "Hundred",
      "rarity": 25,
      "aliases": [
        "Handoreddo"
      ]
    },
    {
      "name": "Isuca",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "ItaKiss",
      "rarity": 40,
      "aliases": [
        "Itazura Na Kiss",
        "Itazura na Kissu"
      ]
    },
    {
      "name": "Jormungand",
      "rarity": 25,
      "aliases": [
        "Jorumangando"
      ]
    },
    {
      "name": "Joshiraku",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Kampfer",
      "rarity": 25,
      "aliases": [
        "Kenpufaa"
      ]
    },
    {
      "name": "KanColle",
      "rarity": 25,
      "aliases": [
        "Fleet Girls Collection KanColle",
        "Kantai Collection",
        "Kantai Collection - KanColle"
      ]
    },
    {
      "name": "Kanokon",
      "rarity": 25,
      "aliases": [
        "Kanokon: The Girl Who Cried Fox"
      ]
    },
    {
      "name": "Kanon",
      "rarity": 25,
      "aliases": [
        "Kanon (2006)"
      ]
    },
    {
      "name": "Keijo!!!!!!!!",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "KINMOZA!",
      "rarity": 35,
      "aliases": [
        "Kin'iro Mozaiku",
        "Kin`iro Mosaic"
      ]
    },
    {
      "name": "KissxSis",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Kokkoku",
      "rarity": 35,
      "aliases": [
        "Kokkoku: Moment by Moment"
      ]
    },
    {
      "name": "K-On!",
      "rarity": 20,
      "aliases": []
    },
    {
      "name": "Kotoura-san",
      "rarity": 25,
      "aliases": [
        "The Troubled Life of Miss Kotoura"
      ]
    },
    {
      "name": "Kuromukuro",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Lookism",
      "rarity": 20,
      "aliases": [
        "Gaiken Shijou Shugi",
        "Oemo Jisang Juui"
      ]
    },
    {
      "name": "Loveless",
      "rarity": 35,
      "aliases": [
        "Raburesu"
      ]
    },
    {
      "name": "Lucky★Star",
      "rarity": 42,
      "aliases": [
        "Raki☆Suta / Lucky☆Star"
      ]
    },
    {
      "name": "Maken-ki!",
      "rarity": 25,
      "aliases": [
        "Maken-ki! Battling Venus"
      ]
    },
    {
      "name": "Minami-ke",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Mirai",
      "rarity": 35,
      "aliases": [
        "Mirai no Mirai",
        "Mirai of the Future"
      ]
    },
    {
      "name": "Mitsudomoe",
      "rarity": 35,
      "aliases": [
        "Three Way Struggle"
      ]
    },
    {
      "name": "MM!",
      "rarity": 25,
      "aliases": [
        "Emu Emu!"
      ]
    },
    {
      "name": "Nanbaka",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Noblesse",
      "rarity": 40,
      "aliases": []
    },
    {
      "name": "No-Rin",
      "rarity": 35,
      "aliases": [
        "NoRin - No-Rin",
        "Nourin"
      ]
    },
    {
      "name": "NyanKoi",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Occultic;Nine",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "OniAi",
      "rarity": 25,
      "aliases": [
        "Onii-chan Dakedo Ai Sae Areba Kankeinai yo ne"
      ]
    },
    {
      "name": "Oreimo",
      "rarity": 35,
      "aliases": [
        "My Little Sister Can't Be This Cute",
        "Ore no Imouto ga Konna ni Kawaii Wake ga Nai",
        "Ore no Imouto ga Konnani Kawaii Wake ga Nai (Oreimo)"
      ]
    },
    {
      "name": "Paprika",
      "rarity": 33,
      "aliases": [
        "Paprika - Sognando un sogno"
      ]
    },
    {
      "name": "Penguindrum",
      "rarity": 25,
      "aliases": [
        "Mawaru Penguin Drum",
        "Mawaru Pingudoramu"
      ]
    },
    {
      "name": "Radiant",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Rainbow",
      "rarity": 30,
      "aliases": [
        "Rainbow -  Nisha Rokubou no Shichinin",
        "Rainbow Nisha"
      ]
    },
    {
      "name": "Redline",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Rent-a-Girlfriend",
      "rarity": 30,
      "aliases": [
        "Kanojo, Okarishimasu"
      ]
    },
    {
      "name": "Rewrite",
      "rarity": 25,
      "aliases": [
        "Riraito"
      ]
    },
    {
      "name": "Robotics;Notes",
      "rarity": 35,
      "aliases": [
        "Robotikusu Noutsu"
      ]
    },
    {
      "name": "Sabagebu!",
      "rarity": 35,
      "aliases": [
        "Sabagebu! Survival Game Club!",
        "Survival Game Club!"
      ]
    },
    {
      "name": "Samumenco",
      "rarity": 35,
      "aliases": [
        "Samurai Flamenco"
      ]
    },
    {
      "name": "Sarazanmai",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Seiren",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Senyuu.",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Servamp",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Shinchan",
      "rarity": 30,
      "aliases": [
        "Crayon Shin Chan",
        "Kureyon Shin-chan"
      ]
    },
    {
      "name": "SSSS.Gridman",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Suzume",
      "rarity": 24,
      "aliases": [
        "Suzume no Tojimari"
      ]
    },
    {
      "name": "Symphogear",
      "rarity": 35,
      "aliases": [
        "Senhime Zesshou Symphogear",
        "Senki Zesshou Shinfogia",
        "Senki Zesshou Symphogear",
        "Symphogear: Meteoroid-Falling, Burning, and Disappear, Then..."
      ]
    },
    {
      "name": "Terraformars",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Trickster",
      "rarity": 35,
      "aliases": [
        "Trickster Edogawa Ranpo",
        "Trickster: Edogawa Ranpo \"Shounen Tanteidan\" yori"
      ]
    },
    {
      "name": "Tsugumomo",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Tsuritama",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "UN-GO",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "UtaPri",
      "rarity": 35,
      "aliases": [
        "Uta No Prince Sama",
        "Uta no Prince-sama: Maji Love 1000%"
      ]
    },
    {
      "name": "UzaMaid!",
      "rarity": 35,
      "aliases": [
        "Our Maid is Way Too Annoying!",
        "Uchi no Maid ga Uzasugiru"
      ]
    },
    {
      "name": "Wagnaria!!2",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Wagnaria!!3",
      "rarity": 25,
      "aliases": [
        "Working 3"
      ]
    },
    {
      "name": "Working!!",
      "rarity": 42,
      "aliases": [
        "Waakingu!!",
        "Wagnaria!!"
      ]
    },
    {
      "name": "Www.Wagnaria!!",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "WWW.WORKING!!",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "xxxHOLiC",
      "rarity": 30,
      "aliases": []
    },
    {
      "name": "Yuyushiki",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Zakuro",
      "rarity": 35,
      "aliases": [
        "Girl Demon Zakuro",
        "Otome Youkai Zakuro"
      ]
    },
    {
      "name": "Zetman",
      "rarity": 35,
      "aliases": [
        "Zettoman"
      ]
    },
    {
      "name": "18If",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "2x1",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "A-Channel",
      "rarity": 48,
      "aliases": [
        "A Channel - The Animation"
      ]
    },
    {
      "name": "ACTORS",
      "rarity": 68,
      "aliases": [
        "ACTORS -Songs Connection-"
      ]
    },
    {
      "name": "Adachigahara",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Afro-Ken",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Afterlost",
      "rarity": 48,
      "aliases": [
        "Annihilated City — Where I End and You Begin",
        "Shoumetsu Toshi"
      ]
    },
    {
      "name": "Agate",
      "rarity": 65,
      "aliases": [
        "Wu Nao Monu"
      ]
    },
    {
      "name": "Aika",
      "rarity": 65,
      "aliases": [
        "Agent Aika"
      ]
    },
    {
      "name": "Aikatsu!",
      "rarity": 58,
      "aliases": [
        "Aikatsu! Idol Katsudou!"
      ]
    },
    {
      "name": "Ai-Mai-Mi",
      "rarity": 58,
      "aliases": [
        "Choboraunyopomi Gekijou Ai Mai Mii"
      ]
    },
    {
      "name": "Air",
      "rarity": 57,
      "aliases": [
        "Eaa"
      ]
    },
    {
      "name": "Aiura",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Akane-chan",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "AKB0048",
      "rarity": 48,
      "aliases": [
        "AKB0048 - AKB48",
        "Eekeebiizerozerofootieito"
      ]
    },
    {
      "name": "Akuemon",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Aldnoah.Zero",
      "rarity": 51,
      "aliases": []
    },
    {
      "name": "Amanatsu",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Amanchu!",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "AMNESIA",
      "rarity": 64,
      "aliases": []
    },
    {
      "name": "Aneimo",
      "rarity": 65,
      "aliases": [
        "Four for Foreplay"
      ]
    },
    {
      "name": "Anemone",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Angel",
      "rarity": 65,
      "aliases": [
        "Hana no Ko Lunlun",
        "Hana no Ko Runrun",
        "Lulu Angelo dei Fiori",
        "Lulù l'Angelo tra i Fiori",
        "Lun Lun the Flower Child"
      ]
    },
    {
      "name": "Angelium",
      "rarity": 65,
      "aliases": [
        "Anjeriumu"
      ]
    },
    {
      "name": "Ani*Kuri15",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Anime-Gataris",
      "rarity": 48,
      "aliases": [
        "Anime Stories"
      ]
    },
    {
      "name": "Anne-Happy",
      "rarity": 48,
      "aliases": [
        "Anhapi♪",
        "Unhappy"
      ]
    },
    {
      "name": "Aoashi",
      "rarity": 57,
      "aliases": []
    },
    {
      "name": "Aos",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Apotheosis",
      "rarity": 65,
      "aliases": [
        "Bai Lian Cheng Shen"
      ]
    },
    {
      "name": "Appare-Ranman!",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Aquarion",
      "rarity": 48,
      "aliases": [
        "Genesis of Aquarion",
        "Sousei no Acquarion",
        "Sousei no Akuerion",
        "Sousei no Aquarion"
      ]
    },
    {
      "name": "Aquatic",
      "rarity": 65,
      "aliases": [
        "Suisei"
      ]
    },
    {
      "name": "Argentosoma",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Argevollen",
      "rarity": 58,
      "aliases": [
        "Shirogane no Ishi Argevollen",
        "Silver Will Argevollen"
      ]
    },
    {
      "name": "Arisa",
      "rarity": 65,
      "aliases": [
        "Moke Moke Taishou Dendo Musume Arisa",
        "Moke Moke Taishou Dendou Musume Arisa"
      ]
    },
    {
      "name": "Arjuna",
      "rarity": 58,
      "aliases": [
        "Chikyuu Shoujo Arjuna",
        "Earth Girl Arjuna",
        "Earth Maiden Arjuna"
      ]
    },
    {
      "name": "Arte",
      "rarity": 66,
      "aliases": [
        "Arute"
      ]
    },
    {
      "name": "Artiswitch",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Ar-Tonelico",
      "rarity": 65,
      "aliases": [
        "Ar-Tonelico Sekai no Owari de Utai Tsuzukeru Shoujo"
      ]
    },
    {
      "name": "Asura",
      "rarity": 58,
      "aliases": [
        "Ashura"
      ]
    },
    {
      "name": "Attraction",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Audition",
      "rarity": 65,
      "aliases": [
        "O-di-syeon"
      ]
    },
    {
      "name": "Ayakashi",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Azuki",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "BaBuKa",
      "rarity": 65,
      "aliases": [
        "Yakuza`s Secrets of Sex"
      ]
    },
    {
      "name": "Baby-Hamitang",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Baggy",
      "rarity": 65,
      "aliases": [
        "Daishizen no Majuu Bagi"
      ]
    },
    {
      "name": "Bakuman.",
      "rarity": 45,
      "aliases": []
    },
    {
      "name": "Bakumatsu",
      "rarity": 68,
      "aliases": [
        "Bakumatsu: Ren`ai Bakumatsu Kareshi Gaiden"
      ]
    },
    {
      "name": "Bakuon!!",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Bananya",
      "rarity": 48,
      "aliases": [
        "Bana cat"
      ]
    },
    {
      "name": "Barbapapa",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Basquash!",
      "rarity": 68,
      "aliases": [
        "Basukasshu!"
      ]
    },
    {
      "name": "Battery",
      "rarity": 48,
      "aliases": [
        "Batterii"
      ]
    },
    {
      "name": "BattleClaw",
      "rarity": 65,
      "aliases": [
        "Shouwang Zhengfeng"
      ]
    },
    {
      "name": "BBK/BRNK",
      "rarity": 48,
      "aliases": [
        "Bubuki Buranki"
      ]
    },
    {
      "name": "Bem",
      "rarity": 48,
      "aliases": [
        "Bem 2019"
      ]
    },
    {
      "name": "Betterman",
      "rarity": 65,
      "aliases": [
        "Betaaman"
      ]
    },
    {
      "name": "Bijukubo",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Biklonz",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Biriken",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Blackfox",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Blade",
      "rarity": 58,
      "aliases": [
        "Bureido",
        "Marvel Anime: Blade"
      ]
    },
    {
      "name": "Blame!",
      "rarity": 47,
      "aliases": []
    },
    {
      "name": "Blassreiter",
      "rarity": 48,
      "aliases": [
        "Burasureitaa"
      ]
    },
    {
      "name": "Blood+",
      "rarity": 50,
      "aliases": [
        "Buraddo Purasu"
      ]
    },
    {
      "name": "Bloodthirsty",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Blossom",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Boin",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Bokurano",
      "rarity": 45,
      "aliases": []
    },
    {
      "name": "Boobalicious",
      "rarity": 65,
      "aliases": [
        "Milk Junkie Shimai Hen"
      ]
    },
    {
      "name": "Boorin",
      "rarity": 65,
      "aliases": [
        "Ai to Yuuki no Pig Girl Tonde Buurin",
        "Ai to Yuuki no Piggu Gaaru Tonde Buurin",
        "Super Pig"
      ]
    },
    {
      "name": "Bosanimal",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Botchan",
      "rarity": 65,
      "aliases": [
        "Bocchan"
      ]
    },
    {
      "name": "B-Project",
      "rarity": 58,
      "aliases": [
        "B-Project: Kodou Ambitious",
        "B-Project: Kodou＊Anbishasu"
      ]
    },
    {
      "name": "Brandish",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Breakers",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Brigadoon",
      "rarity": 68,
      "aliases": [
        "Brigadoon Marin and Melan",
        "Brigadoon Marin to Melan"
      ]
    },
    {
      "name": "Bucchigiri?!",
      "rarity": 74,
      "aliases": []
    },
    {
      "name": "Cage",
      "rarity": 65,
      "aliases": [
        "Canaria wa Kago no Naka"
      ]
    },
    {
      "name": "Caligula",
      "rarity": 48,
      "aliases": [
        "Karigyura",
        "The Caligula Effect"
      ]
    },
    {
      "name": "Calligrapher",
      "rarity": 65,
      "aliases": [
        "Shoka"
      ]
    },
    {
      "name": "Cambrian",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Campus",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Capeta",
      "rarity": 58,
      "aliases": [
        "Kapeta"
      ]
    },
    {
      "name": "Capricorn",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Casshan",
      "rarity": 65,
      "aliases": [
        "Kyashan",
        "Kyashan - Il ragazzo androide",
        "Shinzou Ningen Casshern",
        "Shinzou Ningen Kyashaan"
      ]
    },
    {
      "name": "Catman",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Cats",
      "rarity": 65,
      "aliases": [
        "Mao Yu Tao Hua Yuan"
      ]
    },
    {
      "name": "Chao",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Chiikawa",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Chikotan",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Chime",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Chiruri",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Chiryokumaru",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Choisuji",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Chokotan",
      "rarity": 65,
      "aliases": [
        "Chocotan"
      ]
    },
    {
      "name": "Chronograph.",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Chu2",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Chu-Bra!!",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Cinderella",
      "rarity": 55,
      "aliases": [
        "Cenerentola",
        "Cinderella Monogatari",
        "The Story of Cinderella"
      ]
    },
    {
      "name": "Classicaloid",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Cleavage",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Clench-Open",
      "rarity": 65,
      "aliases": [
        "Musunde Hiraite"
      ]
    },
    {
      "name": "Code-E",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Cogimyun",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Coluboccoro",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Comedy",
      "rarity": 65,
      "aliases": [
        "Kigeki"
      ]
    },
    {
      "name": "Comics",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Compiler",
      "rarity": 65,
      "aliases": [
        "Compiler OAV 1"
      ]
    },
    {
      "name": "Copihan",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Crash!",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Crossroad",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Crows",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Cube×Cursed×Curious",
      "rarity": 65,
      "aliases": [
        "C Cube",
        "C3: Cube x Cursed x Curious"
      ]
    },
    {
      "name": "Cybersix",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Cybuster",
      "rarity": 65,
      "aliases": [
        "Masou Kishin Cybuster",
        "Psybuster"
      ]
    },
    {
      "name": "D1scode",
      "rarity": 65,
      "aliases": [
        "Discode Ijou Seiai"
      ]
    },
    {
      "name": "Daltanious",
      "rarity": 65,
      "aliases": [
        "Mirai Robo Daltanious"
      ]
    },
    {
      "name": "Darcrows",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Deca-Dence",
      "rarity": 60,
      "aliases": []
    },
    {
      "name": "Dededen",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Dekirukana",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Demonbane",
      "rarity": 58,
      "aliases": [
        "Kishin Houkou Demonbane (2006)"
      ]
    },
    {
      "name": "Devadasy",
      "rarity": 65,
      "aliases": [
        "De:vadasy - Devadasy",
        "Sosei Seiki Devadasy",
        "Sousei Seiki Devadashii",
        "Sousei Seiki Devadasy"
      ]
    },
    {
      "name": "Discipline",
      "rarity": 65,
      "aliases": [
        "Discipline - The Hentai Academy"
      ]
    },
    {
      "name": "Disgaea",
      "rarity": 58,
      "aliases": [
        "Makai Senki Disgaea",
        "Makai Senki Disugaia"
      ]
    },
    {
      "name": "Dive!!",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "DNA^2",
      "rarity": 58,
      "aliases": [
        "DNA2: Dokoka de Nakushita Aitsu no Aitsu"
      ]
    },
    {
      "name": "Dojoji",
      "rarity": 65,
      "aliases": [
        "Doujou-ji"
      ]
    },
    {
      "name": "Dollhouse",
      "rarity": 65,
      "aliases": [
        "Ningyou no Yakata"
      ]
    },
    {
      "name": "Dominator",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Downloader",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Dragoon",
      "rarity": 65,
      "aliases": [
        "Ryuuki Denshou"
      ]
    },
    {
      "name": "Dream",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "DreamNote",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Drifters",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Drop",
      "rarity": 65,
      "aliases": [
        "Shizuku",
        "The Drop"
      ]
    },
    {
      "name": "Dyogrammaton",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Earthian",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Eat-Man",
      "rarity": 65,
      "aliases": [
        "Iito Man"
      ]
    },
    {
      "name": "Eden",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Egao",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "\"Eiji\"",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Eiken",
      "rarity": 58,
      "aliases": [
        "Eiken: Eikenbu yori Ai o Komete"
      ]
    },
    {
      "name": "El",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Eldlive",
      "rarity": 58,
      "aliases": [
        "eelDLIVE"
      ]
    },
    {
      "name": "Elementalors",
      "rarity": 65,
      "aliases": [
        "Seirei Tsukai"
      ]
    },
    {
      "name": "Elementhunters",
      "rarity": 68,
      "aliases": [
        "ElementHunter",
        "Erement Hantaa"
      ]
    },
    {
      "name": "Ellcia",
      "rarity": 65,
      "aliases": [
        "Gensou Jotan Ellcia"
      ]
    },
    {
      "name": "Embah",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Embers",
      "rarity": 65,
      "aliases": [
        "Yujin Xingzhe"
      ]
    },
    {
      "name": "Endride",
      "rarity": 48,
      "aliases": [
        "Endoraido"
      ]
    },
    {
      "name": "Endro",
      "rarity": 48,
      "aliases": [
        "Endoro~!"
      ]
    },
    {
      "name": "Enoshimans",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Enspelled",
      "rarity": 65,
      "aliases": [
        "Okusama wa Mahou Tsukai"
      ]
    },
    {
      "name": "Enzai",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Eromame",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "ETOTAMA",
      "rarity": 48,
      "aliases": [
        "Etotama - Eto Tamashii"
      ]
    },
    {
      "name": "Euphoria",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Exaella",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Exception",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "éX-Driver",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Fafner",
      "rarity": 58,
      "aliases": [
        "Fafner in the Azure - Dead Aggressor",
        "Soukyuu no Fafner",
        "Soukyuu no Fafunaa"
      ]
    },
    {
      "name": "Fake",
      "rarity": 65,
      "aliases": [
        "Fake - Un'indagine confidenziale"
      ]
    },
    {
      "name": "Farmagia",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Fashion",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Fate/Apocrypha",
      "rarity": 45,
      "aliases": [
        "Feito/Apokurifa"
      ]
    },
    {
      "name": "Fate/Prototype",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Fault!!",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "F-Force",
      "rarity": 65,
      "aliases": [
        "ASGALDH - The Distortion Testament, F-Force",
        "Asgaldh: Waikyoku no Testament",
        "F-Force Asgaldh"
      ]
    },
    {
      "name": "Fintan",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Flag",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Flaglia",
      "rarity": 65,
      "aliases": [
        "Flaglia: Natsuyasumi no Monogatari"
      ]
    },
    {
      "name": "Flashback",
      "rarity": 65,
      "aliases": [
        "Flashback Game"
      ]
    },
    {
      "name": "FLCL",
      "rarity": 50,
      "aliases": [
        "FLCL Fooly Cooly",
        "Furi Kuri"
      ]
    },
    {
      "name": "Fleshdance",
      "rarity": 65,
      "aliases": [
        "Shimaizuma"
      ]
    },
    {
      "name": "Flower",
      "rarity": 65,
      "aliases": [
        "Hana"
      ]
    },
    {
      "name": "Fobia",
      "rarity": 65,
      "aliases": [
        "Mirai Choujuu Fobia"
      ]
    },
    {
      "name": "Forsaken",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Fractale",
      "rarity": 48,
      "aliases": [
        "Furakutaru"
      ]
    },
    {
      "name": "Fragtime",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Frankenstein",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "FreakAngels",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Freedom",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Fuku-chan",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Futakoi",
      "rarity": 58,
      "aliases": [
        "Twin Love"
      ]
    },
    {
      "name": "G-9",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Gainatamager",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Gatchaman",
      "rarity": 65,
      "aliases": [
        "Kagaku Ninjatai Gatchaman"
      ]
    },
    {
      "name": "Gdleen",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Geneshaft",
      "rarity": 68,
      "aliases": [
        "Jin Shafuto"
      ]
    },
    {
      "name": "Genesis",
      "rarity": 65,
      "aliases": [
        "Souseiki"
      ]
    },
    {
      "name": "Genocyber",
      "rarity": 65,
      "aliases": [
        "Jenosaibaa"
      ]
    },
    {
      "name": "Genshiken",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Ghiblies",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Gibiate",
      "rarity": 60,
      "aliases": [
        "Jibieto"
      ]
    },
    {
      "name": "Gift",
      "rarity": 65,
      "aliases": [
        "Heikousen"
      ]
    },
    {
      "name": "Gilgamesh",
      "rarity": 58,
      "aliases": [
        "Gilgamesh: Whose Side Are You On?",
        "Girugamesshu"
      ]
    },
    {
      "name": "Ginguiser",
      "rarity": 65,
      "aliases": [
        "Chougattai Majutsu Robot Ginguiser"
      ]
    },
    {
      "name": "GJ-bu",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Gleipnir",
      "rarity": 65,
      "aliases": [
        "Gureipuniru"
      ]
    },
    {
      "name": "Godannar",
      "rarity": 68,
      "aliases": [
        "Godanner",
        "Marriage of God & Soul Godannar!!",
        "Shinkon Gattai Godannar!!",
        "Shinkon Gattai Goudan'naa!!"
      ]
    },
    {
      "name": "Goddamn",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Godzilla",
      "rarity": 65,
      "aliases": [
        "Godzilla 2017"
      ]
    },
    {
      "name": "Gokudo",
      "rarity": 65,
      "aliases": [
        "Gokudou-kun Man'yuuki",
        "Jester the Adventurer"
      ]
    },
    {
      "name": "Goldwing",
      "rarity": 65,
      "aliases": [
        "Hwang Geumnalgae 1.2.3."
      ]
    },
    {
      "name": "Gorillaman",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Granbelm",
      "rarity": 48,
      "aliases": [
        "Guranberumu"
      ]
    },
    {
      "name": "Grandizer",
      "rarity": 65,
      "aliases": [
        "UFO Robo Grendizer",
        "UFO Robot Goldrake"
      ]
    },
    {
      "name": "Gravion",
      "rarity": 68,
      "aliases": [
        "Choujuushin Gravion",
        "Choujuushin Guravion",
        "Super Heavy God Gravion"
      ]
    },
    {
      "name": "Grenadier",
      "rarity": 48,
      "aliases": [
        "Grenadier The Beautiful Warrior",
        "Grenadier: Hohoemi no Senshi"
      ]
    },
    {
      "name": "G-taste",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Gundress",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Gungrave",
      "rarity": 65,
      "aliases": [
        "Gangureivu"
      ]
    },
    {
      "name": "Gunma-chan",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": ".hack//GIFT",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": ".hack//LIMINALITY",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": ".hack//Quantum",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "HAIGAKURA",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Hakone",
      "rarity": 58,
      "aliases": [
        "Hakone-chan",
        "Onsen Yosei Hakone-chan",
        "Onsen Yousei Hakone-chan"
      ]
    },
    {
      "name": "Hakubo",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Hammerboy",
      "rarity": 65,
      "aliases": [
        "Mangchi"
      ]
    },
    {
      "name": "Hamtaro",
      "rarity": 48,
      "aliases": [
        "Tottoko Hamtarou"
      ]
    },
    {
      "name": "Hana-Kimi",
      "rarity": 65,
      "aliases": [
        "Hanazakari no Kimitachi e"
      ]
    },
    {
      "name": "Happiness!",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Hare+Guu",
      "rarity": 58,
      "aliases": [
        "Hare and Guu",
        "Janguru wa Itsumo Hare nochi Guu",
        "Jungle wa Itsumo Hare",
        "Jungle wa Itsumo Hare Nochi Guu"
      ]
    },
    {
      "name": "Harmonie",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Harmony",
      "rarity": 48,
      "aliases": [
        "Harmony - Project Itoh"
      ]
    },
    {
      "name": "Heavy",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Helck",
      "rarity": 68,
      "aliases": [
        "Heruku"
      ]
    },
    {
      "name": "Hentatsu",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Heroman",
      "rarity": 58,
      "aliases": [
        "Hiirouman"
      ]
    },
    {
      "name": "Heya",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Higan",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Himegoto",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Historical",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Hitoribocchi",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Hiyokoi",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Hokori",
      "rarity": 65,
      "aliases": [
        "Hokori: Tsutaeyou Kono Nippon no Ayumi"
      ]
    },
    {
      "name": "Hummingbirds",
      "rarity": 65,
      "aliases": [
        "HummingBird - Ragazze con le ali",
        "Idol Boueitai Hummingbird",
        "Idol Defense Force Hummingbird"
      ]
    },
    {
      "name": "Hyakko",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "HypnoLove",
      "rarity": 65,
      "aliases": [
        "Saimin Gakuen"
      ]
    },
    {
      "name": "Ice",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Ichirin-sha",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Iczelion",
      "rarity": 65,
      "aliases": [
        "Iczer Gal Iczelion",
        "Iczer Girl Iczelion",
        "Ikuzaa Gaaru Ikuzerion"
      ]
    },
    {
      "name": "ID-0",
      "rarity": 68,
      "aliases": [
        "ID-Zero"
      ]
    },
    {
      "name": "IDOLiSH7",
      "rarity": 48,
      "aliases": [
        "Idolish Seven"
      ]
    },
    {
      "name": "Ijime",
      "rarity": 65,
      "aliases": [
        "Ijime: Ikenie no Kyoushitsu"
      ]
    },
    {
      "name": "Ikebukuro",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Ikkyu-san",
      "rarity": 65,
      "aliases": [
        "Ikkyuu-san",
        "Il piccolo bonzo"
      ]
    },
    {
      "name": "Immorality",
      "rarity": 65,
      "aliases": [
        "Immorality - Equation of Immoral",
        "In no Houteishiki"
      ]
    },
    {
      "name": "Ingress",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Insatiable",
      "rarity": 65,
      "aliases": [
        "Haitoku Tsuma"
      ]
    },
    {
      "name": "In/Spectre",
      "rarity": 50,
      "aliases": [
        "Kyokou Suiri"
      ]
    },
    {
      "name": "Interlude",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Inui-san",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Island",
      "rarity": 55,
      "aliases": [
        "Airando"
      ]
    },
    {
      "name": "Izumo",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Joker",
      "rarity": 68,
      "aliases": [
        "Kaitou Joker"
      ]
    },
    {
      "name": "Juden-chan",
      "rarity": 58,
      "aliases": [
        "Faito Ippatsu! Juuden-chan!!",
        "Fight Ippatsu! Juuden-chan!!"
      ]
    },
    {
      "name": "Judge",
      "rarity": 65,
      "aliases": [
        "Yami no Shihoukan Judge"
      ]
    },
    {
      "name": "Jumping",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Jurassic!",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kabukibu",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Kabuto",
      "rarity": 65,
      "aliases": [
        "Kabuto - The Golden-Eyed Beast",
        "Kabuto OAV",
        "Karasu Tengu Kabuto: Ougon no Me no Kemono",
        "Raven Tengu Kabuto: The Golden-Eyed Beast"
      ]
    },
    {
      "name": "Kagewani",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Kagi-nado",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Kaibutsu-kun",
      "rarity": 65,
      "aliases": [
        "Carletto 1968",
        "Carletto, il Principe dei Mostri (1968)"
      ]
    },
    {
      "name": "Kaichuu!",
      "rarity": 65,
      "aliases": [
        "Kaichu"
      ]
    },
    {
      "name": "Kaidoumaru",
      "rarity": 65,
      "aliases": [
        "Kai Doh Maru"
      ]
    },
    {
      "name": "Kakurenbo",
      "rarity": 58,
      "aliases": [
        "Kakurenbo (Nascosti nel Buio)",
        "Kakurenbo: Hide & Seek"
      ]
    },
    {
      "name": "Kakushigoto",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kamichu!",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Kamyla",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kanamemo",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Kanamewo",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Karas",
      "rarity": 65,
      "aliases": [
        "Karasu",
        "The Karas"
      ]
    },
    {
      "name": "KareBaka",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Karen",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Karin",
      "rarity": 65,
      "aliases": [
        "Chibi Vampire"
      ]
    },
    {
      "name": "Karneval",
      "rarity": 65,
      "aliases": [
        "Karneval (2013)"
      ]
    },
    {
      "name": "Keifuku-san",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kekkai",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kemurikusa",
      "rarity": 72,
      "aliases": [
        "Kemurikusa (2019)"
      ]
    },
    {
      "name": "Kennosuke-sama",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kick-Heart",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Kikumana",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kimera",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Kimihagu",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kintarō",
      "rarity": 65,
      "aliases": [
        "Kintarou"
      ]
    },
    {
      "name": "Kirara",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kirepapa",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kite",
      "rarity": 48,
      "aliases": [
        "A Kite"
      ]
    },
    {
      "name": "Kiznaiver",
      "rarity": 65,
      "aliases": [
        "Kizunaiibaa"
      ]
    },
    {
      "name": "Kizumonogatari",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Kizuna",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kobutori",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kochinpa!",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kochoki",
      "rarity": 58,
      "aliases": [
        "Kochoki Wakaki Nobunaga",
        "Kochoki: Young Nobunaga",
        "Kochouki: Wakaki Nobunaga"
      ]
    },
    {
      "name": "Kodocha",
      "rarity": 48,
      "aliases": [
        "Kodomo no Omocha (1996)"
      ]
    },
    {
      "name": "Koihime",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kowabon",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Kuramerukagari",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kurenai",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Kurokan",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kurozuka",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Kuttsukiboshi",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kyousogiga",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kyousougiga",
      "rarity": 64,
      "aliases": []
    },
    {
      "name": "Ladius",
      "rarity": 65,
      "aliases": [
        "Makyou Gaiden Le Deus"
      ]
    },
    {
      "name": "Lalalacoco",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Lamune",
      "rarity": 58,
      "aliases": [
        "Ramune"
      ]
    },
    {
      "name": "Landlock",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Landreaall",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Layton-kyouju",
      "rarity": 68,
      "aliases": [
        "Layton Mystery Tanteisha",
        "Layton Mystery Tanteisha: Katri no Nazotoki File",
        "Layton's Mystery Detective Agency: Kat's Mystery-Solving Files",
        "Reiton Misuterii Tanteisha: Katorii no Nazotoki Fairu"
      ]
    },
    {
      "name": "Leatherman",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Level-C",
      "rarity": 65,
      "aliases": [
        "Kairaku no Houteishiki Level-C",
        "Keiraku no Houteishiki Level-C"
      ]
    },
    {
      "name": "Levius",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "LIFE!",
      "rarity": 65,
      "aliases": [
        "Life Jinsei"
      ]
    },
    {
      "name": "Locodol",
      "rarity": 58,
      "aliases": [
        "Futsuu no Joshikousei ga [Locodol] Yattemita."
      ]
    },
    {
      "name": "Locus",
      "rarity": 65,
      "aliases": [
        "Kiseki"
      ]
    },
    {
      "name": "Longriders!",
      "rarity": 58,
      "aliases": [
        "Rongu Raidaasu!"
      ]
    },
    {
      "name": "Love",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Love&Gift",
      "rarity": 65,
      "aliases": [
        "Love and Gift"
      ]
    },
    {
      "name": "Lover-in-Law",
      "rarity": 65,
      "aliases": [
        "Aniyome wa Ijippari"
      ]
    },
    {
      "name": "Maburaho",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Madara",
      "rarity": 65,
      "aliases": [
        "Mouryou Senki Madara"
      ]
    },
    {
      "name": "Mado",
      "rarity": 65,
      "aliases": [
        "The Window"
      ]
    },
    {
      "name": "Madonna",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Maegami-Taro",
      "rarity": 65,
      "aliases": [
        "Maegami Tarou"
      ]
    },
    {
      "name": "Magikano",
      "rarity": 58,
      "aliases": [
        "Majikano"
      ]
    },
    {
      "name": "Maikate",
      "rarity": 65,
      "aliases": [
        "Mai no Mahou to Katei no Hi"
      ]
    },
    {
      "name": "Major",
      "rarity": 67,
      "aliases": []
    },
    {
      "name": "Makuranodanshi",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Male",
      "rarity": 65,
      "aliases": [
        "Osu"
      ]
    },
    {
      "name": "Malice@Doll",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "MaMa",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Manga",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Mangirl!",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Manxmouse",
      "rarity": 65,
      "aliases": [
        "Tondemo Nezumi Daikatsuyaku"
      ]
    },
    {
      "name": "Maps",
      "rarity": 65,
      "aliases": [
        "Maps - La Leggenda dell'uragano di luce"
      ]
    },
    {
      "name": "Mars",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Matsubara-kun",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Maze",
      "rarity": 65,
      "aliases": [
        "Maze Bakunetsu Jikuu"
      ]
    },
    {
      "name": "Mecha-Doc",
      "rarity": 65,
      "aliases": [
        "A Tutto Gas",
        "Yoroshiku Mecha Doc"
      ]
    },
    {
      "name": "Medabots",
      "rarity": 56,
      "aliases": [
        "Medarot",
        "Medarotto"
      ]
    },
    {
      "name": "Meganebu!",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "MeiKing",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Memory",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Mermaid",
      "rarity": 65,
      "aliases": [
        "Ningyo"
      ]
    },
    {
      "name": "Mezzo",
      "rarity": 68,
      "aliases": [
        "Mezzo DSA"
      ]
    },
    {
      "name": "Michel",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Midori",
      "rarity": 65,
      "aliases": [
        "Midori, la ragazza delle camelie",
        "Shoujo Tsubaki"
      ]
    },
    {
      "name": "Midori-ko",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Mieruko-chan",
      "rarity": 50,
      "aliases": [
        "The Girl That Sees \"Them\""
      ]
    },
    {
      "name": "Mija",
      "rarity": 65,
      "aliases": [
        "Bi-Indoushi Miija: Injoku no Gakuen"
      ]
    },
    {
      "name": "Military!",
      "rarity": 58,
      "aliases": [
        "Miritari!"
      ]
    },
    {
      "name": "Milpom",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Miniforce",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Misha",
      "rarity": 65,
      "aliases": [
        "Koguma no Misha",
        "L'orsetto Mysha"
      ]
    },
    {
      "name": "Mitsuwano",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "MIX",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Moetan",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Moldiver",
      "rarity": 65,
      "aliases": [
        "Morudaibaa"
      ]
    },
    {
      "name": "Momiji",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Momokuri",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Momone",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Mono",
      "rarity": 71,
      "aliases": []
    },
    {
      "name": "Mononoke",
      "rarity": 50,
      "aliases": []
    },
    {
      "name": "Mononokuma",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Monsuno",
      "rarity": 65,
      "aliases": [
        "Juusen Battle Monsuno"
      ]
    },
    {
      "name": "Moonrakers",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Mouse",
      "rarity": 68,
      "aliases": [
        "Mausu"
      ]
    },
    {
      "name": "MSonic!",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Munto",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Muramasa",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Murder",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Muromi-san",
      "rarity": 58,
      "aliases": [
        "Namiuchigiwa no Muromi san"
      ]
    },
    {
      "name": "Musasi-no",
      "rarity": 65,
      "aliases": [
        "Musashino"
      ]
    },
    {
      "name": "Mushibugyo",
      "rarity": 48,
      "aliases": [
        "Mushibugyou"
      ]
    },
    {
      "name": "Mushiuta",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Muteking",
      "rarity": 65,
      "aliases": [
        "Tondemo Senshi Muteking"
      ]
    },
    {
      "name": "My-OTOME",
      "rarity": 48,
      "aliases": [
        "Mai Z-Hime",
        "Mai-Otome",
        "My ZHiME"
      ]
    },
    {
      "name": "Naisen!",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Natsuyasumi.",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Nayuta",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Nazca",
      "rarity": 65,
      "aliases": [
        "Jikuu Tenshou Nazca"
      ]
    },
    {
      "name": "Nazotokine",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Necromancer",
      "rarity": 65,
      "aliases": [
        "Shimai Ningyou"
      ]
    },
    {
      "name": "Needless",
      "rarity": 72,
      "aliases": [
        "Niidoresu"
      ]
    },
    {
      "name": "Negima!",
      "rarity": 48,
      "aliases": [
        "Mahou Sensei Negima",
        "Negima! Magister Negi Magi"
      ]
    },
    {
      "name": "Nekopara",
      "rarity": 70,
      "aliases": [
        "Nekopara (2020)"
      ]
    },
    {
      "name": "Nemesis",
      "rarity": 65,
      "aliases": [
        "E Shou"
      ]
    },
    {
      "name": "NieA_7",
      "rarity": 58,
      "aliases": [
        "Nia Anda Sebun",
        "NieA Under 7"
      ]
    },
    {
      "name": "Nine",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Nineteen",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Ninja",
      "rarity": 65,
      "aliases": [
        "Kunoichi Gakuen Ninpou Chou"
      ]
    },
    {
      "name": "Ninjala",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Nobunagun",
      "rarity": 48,
      "aliases": [
        "Nubunagan"
      ]
    },
    {
      "name": "Noid",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Nora",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Norn9",
      "rarity": 48,
      "aliases": [
        "Norn 9 - Norn + Nonette",
        "Norn 9 Norun+Nonetto",
        "Norn 9: Norn + Nonet"
      ]
    },
    {
      "name": "Nowisee",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Ohenro",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Oni",
      "rarity": 65,
      "aliases": [
        "Oni (1972)"
      ]
    },
    {
      "name": "Onigiri",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Onihei",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Onizushi",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Onmyoji",
      "rarity": 65,
      "aliases": [
        "Onmyouji"
      ]
    },
    {
      "name": "Onpu",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Ontama!",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Onyankopon",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Opus.Colors",
      "rarity": 65,
      "aliases": [
        "Opusu karaas"
      ]
    },
    {
      "name": "Oshin",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Otogizoshi",
      "rarity": 68,
      "aliases": [
        "Otogizoushi"
      ]
    },
    {
      "name": "Otomedori",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "OverDrive",
      "rarity": 68,
      "aliases": [
        "Oubaa Doraivu"
      ]
    },
    {
      "name": "Overflow",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Ozma",
      "rarity": 68,
      "aliases": [
        "Ozuma"
      ]
    },
    {
      "name": "Ozmafia!!",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Panty-Monium",
      "rarity": 65,
      "aliases": [
        "Fechikano!"
      ]
    },
    {
      "name": "Patalliro!",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Peacemaker",
      "rarity": 65,
      "aliases": [
        "Peace Maker Kurogane"
      ]
    },
    {
      "name": "Pet",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Pianoman",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Pica-don",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Picotopia",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Pieces",
      "rarity": 65,
      "aliases": [
        "Omake"
      ]
    },
    {
      "name": "Planet:Valkyrie",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Plunderer",
      "rarity": 65,
      "aliases": [
        "Purandara"
      ]
    },
    {
      "name": "PokeToon",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Pop",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Popotan",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Possessions",
      "rarity": 65,
      "aliases": [
        "Oni Tensei"
      ]
    },
    {
      "name": "Potemayo",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Poyopoyo",
      "rarity": 68,
      "aliases": [
        "Poyopoyo Kansatsu Nikki"
      ]
    },
    {
      "name": "Prayers",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Pretear",
      "rarity": 48,
      "aliases": [
        "Pretear - La Leggenda della Nuova Biancaneve",
        "Shin Shirayuki-hime Densetsu Puriitia",
        "Shin Shirayukihime Densetsu Pretear"
      ]
    },
    {
      "name": "Promare",
      "rarity": 45,
      "aliases": []
    },
    {
      "name": "Pucca",
      "rarity": 65,
      "aliases": [
        "Pucca (2006)"
      ]
    },
    {
      "name": "Punirunes",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Punishment",
      "rarity": 65,
      "aliases": [
        "Korashime"
      ]
    },
    {
      "name": "Puparia",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Pupipo!",
      "rarity": 65,
      "aliases": [
        "Pupipoo!"
      ]
    },
    {
      "name": "Push",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "R-15",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "RahXephon",
      "rarity": 55,
      "aliases": [
        "Razefon"
      ]
    },
    {
      "name": "Rayca",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Re-Birthday",
      "rarity": 65,
      "aliases": [
        "Happy Birthday Inochi Kagayaku Toki"
      ]
    },
    {
      "name": "Recyclezu",
      "rarity": 65,
      "aliases": [
        "Recycle Zoo"
      ]
    },
    {
      "name": "Re-Kan!",
      "rarity": 48,
      "aliases": [
        "Reekan!"
      ]
    },
    {
      "name": "Re-Main",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Re:Monster",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Revenger",
      "rarity": 65,
      "aliases": [
        "Ribenjaa"
      ]
    },
    {
      "name": "Revisions",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Rift",
      "rarity": 65,
      "aliases": [
        "Shikong Zhi Xi"
      ]
    },
    {
      "name": "Rin-ne",
      "rarity": 48,
      "aliases": [
        "Kyoukai no Rinne"
      ]
    },
    {
      "name": "RobiHachi",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Robotan",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "RoboWarriors",
      "rarity": 65,
      "aliases": [
        "Luoluo Li Xian Ji"
      ]
    },
    {
      "name": "Roommates",
      "rarity": 65,
      "aliases": [
        "Xijing Sushe"
      ]
    },
    {
      "name": "Run",
      "rarity": 65,
      "aliases": [
        "5-tou ni Naritai."
      ]
    },
    {
      "name": "Ryo",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Sacrilege",
      "rarity": 65,
      "aliases": [
        "Rejuvenation"
      ]
    },
    {
      "name": "Saikano",
      "rarity": 48,
      "aliases": [
        "Lei, l'arma Finale",
        "Saishuu Heiki Kanojo",
        "She - the ultimate weapon"
      ]
    },
    {
      "name": "Sakugasaku",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Salmon-chan",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Samurai",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Sanctuary",
      "rarity": 65,
      "aliases": [
        "Sanctuary OAV"
      ]
    },
    {
      "name": "Sasami-san@Ganbaranai",
      "rarity": 48,
      "aliases": [
        "Sasamisan at Ganbaranai"
      ]
    },
    {
      "name": "Sasuke",
      "rarity": 65,
      "aliases": [
        "Manga Sarutobi Sasuke",
        "Sasuke, il piccolo ninja"
      ]
    },
    {
      "name": "Sazae-San",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Scandal",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Scarlet",
      "rarity": 70,
      "aliases": [
        "Hateshi Naki Scarlet"
      ]
    },
    {
      "name": "Scoopers",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Scryed",
      "rarity": 48,
      "aliases": [
        "Sukuraido"
      ]
    },
    {
      "name": "Sekirei",
      "rarity": 45,
      "aliases": []
    },
    {
      "name": "Self-portrait",
      "rarity": 65,
      "aliases": [
        "Jigazou"
      ]
    },
    {
      "name": "Senyu",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Serenade",
      "rarity": 65,
      "aliases": [
        "Sayokyoku"
      ]
    },
    {
      "name": "Sexfriend",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Sexorcist",
      "rarity": 65,
      "aliases": [
        "Ningyou Tsukai"
      ]
    },
    {
      "name": "Shabake",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Shadow",
      "rarity": 65,
      "aliases": [
        "Kage"
      ]
    },
    {
      "name": "Shangri-La",
      "rarity": 60,
      "aliases": [
        "Shanguri Ra"
      ]
    },
    {
      "name": "Shigurui",
      "rarity": 72,
      "aliases": [
        "Shigurui: Death Frenzy"
      ]
    },
    {
      "name": "Shinzo",
      "rarity": 68,
      "aliases": [
        "Mushrambo"
      ]
    },
    {
      "name": "Shion",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Shuffle!",
      "rarity": 50,
      "aliases": [
        "Shaffuru!"
      ]
    },
    {
      "name": "Sinbad",
      "rarity": 65,
      "aliases": [
        "Sinbad 2015",
        "Sindbad"
      ]
    },
    {
      "name": "Skate-Leading☆Stars",
      "rarity": 62,
      "aliases": [
        "Sukeeto Ridingu Sutaazu"
      ]
    },
    {
      "name": "Skelter+Heaven",
      "rarity": 65,
      "aliases": [
        "Tenkuu Danzai Skelter Heaven"
      ]
    },
    {
      "name": "SkullMan",
      "rarity": 58,
      "aliases": [
        "The Skull Man"
      ]
    },
    {
      "name": "Smart-san",
      "rarity": 65,
      "aliases": [
        "Haikara-san ga Tooru",
        "Mademoiselle Anne",
        "Mademoiselle Anne - Una ragazza alla moda"
      ]
    },
    {
      "name": "Softenni",
      "rarity": 68,
      "aliases": [
        "Sofuteni"
      ]
    },
    {
      "name": "Sola",
      "rarity": 48,
      "aliases": [
        "Sola TV"
      ]
    },
    {
      "name": "SoulBuster",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "SoulTaker",
      "rarity": 58,
      "aliases": [
        "The SoulTaker"
      ]
    },
    {
      "name": "Spiral",
      "rarity": 48,
      "aliases": [
        "Spiral ~Suiri no Kizuna~",
        "Spiral: The Bonds of Reasoning"
      ]
    },
    {
      "name": "Spiritpact",
      "rarity": 65,
      "aliases": [
        "Ling Qi"
      ]
    },
    {
      "name": "Spocon!",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Spotlight",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Spriggan",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "SSB",
      "rarity": 58,
      "aliases": [
        "Super Seishun Brothers",
        "Super Seisyun Brothers",
        "Suupaa Seishun Burazaazu"
      ]
    },
    {
      "name": "Stairs",
      "rarity": 65,
      "aliases": [
        "Stairs: Houkago no Album"
      ]
    },
    {
      "name": "Stargazing",
      "rarity": 65,
      "aliases": [
        "Tentai Kansoku"
      ]
    },
    {
      "name": "Star☆Jewel",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Starmyu",
      "rarity": 58,
      "aliases": [
        "High School Star Musical",
        "Koukou Hoshi Kageki"
      ]
    },
    {
      "name": "Starry☆Sky",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Starvengers",
      "rarity": 65,
      "aliases": [
        "Getter Robo G"
      ]
    },
    {
      "name": "Steamboy",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Stellvia",
      "rarity": 68,
      "aliases": [
        "Stellvia of the Universe",
        "Uchuu no Stellvia",
        "Uchuu no Suteruvia"
      ]
    },
    {
      "name": "Stepsister",
      "rarity": 65,
      "aliases": [
        "Gibomai",
        "Step Sister - Gibomai"
      ]
    },
    {
      "name": "Study-A-Broad",
      "rarity": 65,
      "aliases": [
        "Eisai Kyoiku",
        "Study-A-Broad 01"
      ]
    },
    {
      "name": "Suika",
      "rarity": 65,
      "aliases": [
        "Wet Summer Days"
      ]
    },
    {
      "name": "Sukisho",
      "rarity": 58,
      "aliases": [
        "I like what I like, so it can't be helped / I like what I like, so there!",
        "Suki na Mono wa Suki Dakara Shou ga Nai!!"
      ]
    },
    {
      "name": "Sumiko",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "SUPERKID",
      "rarity": 65,
      "aliases": [
        "Perman (1983)"
      ]
    },
    {
      "name": "Supper",
      "rarity": 65,
      "aliases": [
        "Yuuge"
      ]
    },
    {
      "name": "Switch",
      "rarity": 65,
      "aliases": [
        "Suicchi"
      ]
    },
    {
      "name": "Tabi",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Tactics",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Tailenders",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Takunomi",
      "rarity": 58,
      "aliases": [
        "Drinking at Home / Drinking Party at Home!"
      ]
    },
    {
      "name": "Tamayura",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Teekyu",
      "rarity": 48,
      "aliases": [
        "Teekyuu"
      ]
    },
    {
      "name": "Tekkaman",
      "rarity": 65,
      "aliases": [
        "Tekkaman: The Space Knight",
        "Uchuu no Kishi Tekkaman"
      ]
    },
    {
      "name": "Temptation",
      "rarity": 65,
      "aliases": [
        "Yuuwaku"
      ]
    },
    {
      "name": "Tenjin",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Texhnolyze",
      "rarity": 55,
      "aliases": [
        "Tekunoraizu"
      ]
    },
    {
      "name": "Thumbelina",
      "rarity": 65,
      "aliases": [
        "Oyayubi Hime Monogatari",
        "Thumbelina: A Magical Story"
      ]
    },
    {
      "name": "Time",
      "rarity": 65,
      "aliases": [
        "Jikan"
      ]
    },
    {
      "name": "TO",
      "rarity": 65,
      "aliases": [
        "T.O. 2001 Nights",
        "TO (OAV)"
      ]
    },
    {
      "name": "Tobot",
      "rarity": 65,
      "aliases": [
        "Byeonsinjadongcha Ttobot"
      ]
    },
    {
      "name": "Tokechigai",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Tokko",
      "rarity": 58,
      "aliases": [
        "Tokkou"
      ]
    },
    {
      "name": "Tottoi",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "TriAngle",
      "rarity": 65,
      "aliases": [
        "Terra Story"
      ]
    },
    {
      "name": "Tsubo",
      "rarity": 65,
      "aliases": [
        "The Pot"
      ]
    },
    {
      "name": "Tsukigakirei",
      "rarity": 50,
      "aliases": [
        "As the Moon, So Beautful.",
        "Tsukigakirei - as the moon, so beautiful"
      ]
    },
    {
      "name": "Tsukiuta",
      "rarity": 58,
      "aliases": [
        "Tsukiuta The Animation"
      ]
    },
    {
      "name": "Tsunpuri",
      "rarity": 65,
      "aliases": [
        "OVA Tsunpuri"
      ]
    },
    {
      "name": "Turnover",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "TWOCAR",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Ultraman",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Umayon",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Umayuru",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Umisea",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Universe",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Unko-san",
      "rarity": 65,
      "aliases": [
        "Unko-san: Tsuiteru Hito ni Shika Mienai Yousei"
      ]
    },
    {
      "name": "Upotte!!",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Urahara",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Urbance",
      "rarity": 65,
      "aliases": [
        "Genesis of Urbance"
      ]
    },
    {
      "name": "Urvan",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Usakame",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Usamaru",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Usaru-san",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Uta-kata",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Utakoi",
      "rarity": 58,
      "aliases": [
        "Chouyaku Hyakunin Isshu Uta Koi"
      ]
    },
    {
      "name": "Vampire",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Vandread",
      "rarity": 64,
      "aliases": [
        "Vandoreddo"
      ]
    },
    {
      "name": "Vexille",
      "rarity": 68,
      "aliases": [
        "Vexille - 2077 Nihon Sakoku"
      ]
    },
    {
      "name": "Vicious",
      "rarity": 65,
      "aliases": [
        "Il signore del vizio"
      ]
    },
    {
      "name": "Virtuacall",
      "rarity": 65,
      "aliases": [
        "Virtuacall 2"
      ]
    },
    {
      "name": "Virus",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Visionary",
      "rarity": 65,
      "aliases": [
        "Vixens"
      ]
    },
    {
      "name": "Visitor",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Wakakozake",
      "rarity": 58,
      "aliases": [
        "Wakako Sake"
      ]
    },
    {
      "name": "Wanna-Be's",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Wasure-boshi",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Werewolf",
      "rarity": 68,
      "aliases": [
        "Loups Garous"
      ]
    },
    {
      "name": "Widow",
      "rarity": 65,
      "aliases": [
        "Miboujin: Numeriau Nikuyoku to Midara ni Nureru Mitsusubo"
      ]
    },
    {
      "name": "Wolverine",
      "rarity": 58,
      "aliases": [
        "Marvel Anime: Wolverine",
        "Uruvarin"
      ]
    },
    {
      "name": "X-Men",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Xpice",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "X&Y",
      "rarity": 65,
      "aliases": [
        "Aiyou de Mishi"
      ]
    },
    {
      "name": "Yashinomi",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Yasuke",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Yatterman",
      "rarity": 55,
      "aliases": [
        "Time Bokan Series: Yatterman",
        "Yattaman"
      ]
    },
    {
      "name": "Yellow",
      "rarity": 65,
      "aliases": [
        "Kiro no Hito"
      ]
    },
    {
      "name": "Yotsunoha",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "YouTuNya",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Yugo",
      "rarity": 68,
      "aliases": [
        "Yugo The Negotiator",
        "Yuugo Koushoujin"
      ]
    },
    {
      "name": "Yukidaruma",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Yumekuri",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Yumeria",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Yu-No",
      "rarity": 65,
      "aliases": [
        "YU-NO (OVA)",
        "YU-NO 1998"
      ]
    },
    {
      "name": "Yurumates",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Yutori-chan",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Zenki",
      "rarity": 65,
      "aliases": [
        "Demon Prince Zenki",
        "Kishin Douji Zenki"
      ]
    },
    {
      "name": "Zenonzard",
      "rarity": 68,
      "aliases": [
        "Zenonzard: The Animation"
      ]
    },
    {
      "name": "Zephyr",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Zinba",
      "rarity": 65,
      "aliases": [
        "Shen Po"
      ]
    },
    {
      "name": "Zipang",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Z-Mind",
      "rarity": 65,
      "aliases": [
        "Shishunki Bishoujo Gattai Robo Z-Mind: The Battling Days of the \"Shitamachi\" Virgins"
      ]
    },
    {
      "name": "Zonmi-chan",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Zorori",
      "rarity": 65,
      "aliases": [
        "Kaiketsu Zorori (2005)"
      ]
    },
    {
      "name": "07-Ghost",
      "rarity": 78,
      "aliases": [
        "Sebun Gousuto",
        "Seven Ghosts"
      ]
    },
    {
      "name": "Akiba-chan",
      "rarity": 85,
      "aliases": [
        "Maison de Castle"
      ]
    },
    {
      "name": "A.LI.CE",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Amatsuki",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Ame-Con!!",
      "rarity": 77,
      "aliases": [
        "Ame-iro Cocoa Series: Ame-con!!"
      ]
    },
    {
      "name": "Angelique",
      "rarity": 77,
      "aliases": [
        "Angelique (OAV)",
        "Angelique - OAV 4"
      ]
    },
    {
      "name": "Appleseed",
      "rarity": 81,
      "aliases": []
    },
    {
      "name": "Avenger",
      "rarity": 85,
      "aliases": [
        "Avenja"
      ]
    },
    {
      "name": "Azuki-chan",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Backflip!!",
      "rarity": 80,
      "aliases": [
        "Bakuten"
      ]
    },
    {
      "name": "Bakegyamon",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Bartender",
      "rarity": 80,
      "aliases": [
        "Baatendaa"
      ]
    },
    {
      "name": "Bastard!!",
      "rarity": 84,
      "aliases": [
        "Bastard!! Ankoku no Hakaishin",
        "Bastard!! Destructive God of Darkness",
        "Basutaado Ankoku no Hakai Shin"
      ]
    },
    {
      "name": "Baton",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Binchou-tan",
      "rarity": 77,
      "aliases": [
        "Bincho-tan"
      ]
    },
    {
      "name": "Biohunter",
      "rarity": 90,
      "aliases": []
    },
    {
      "name": "Birth",
      "rarity": 80,
      "aliases": [
        "Birth: A War of Two Worlds"
      ]
    },
    {
      "name": "B.I.S.",
      "rarity": 92,
      "aliases": [
        "Backstage Idol Story"
      ]
    },
    {
      "name": "Bubble",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Chimimo",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Chobitto-Zukan",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Clevatess",
      "rarity": 85,
      "aliases": [
        "Clevatess: Majuu no Ou to Akago to Shikabane no Yuusha"
      ]
    },
    {
      "name": "Clover",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "COLORs",
      "rarity": 75,
      "aliases": []
    },
    {
      "name": "Cue!",
      "rarity": 75,
      "aliases": [
        "Kyuu"
      ]
    },
    {
      "name": "Dai-chan",
      "rarity": 92,
      "aliases": [
        "Dai-chan, Daisuki."
      ]
    },
    {
      "name": "Dai-Guard",
      "rarity": 89,
      "aliases": [
        "Chikyuu Bouei Kigyou Dai Gaado",
        "Chikyuu Bouei Kigyou Dai-Guard"
      ]
    },
    {
      "name": "Dallos",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Days",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Devidol!",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "D.I.C.E.",
      "rarity": 85,
      "aliases": [
        "Dinobreaker",
        "Dinobureikaa"
      ]
    },
    {
      "name": "DNAngel",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Doamayger-D",
      "rarity": 85,
      "aliases": [
        "Doamaiger D"
      ]
    },
    {
      "name": "Dogtato-Kun",
      "rarity": 85,
      "aliases": [
        "Jagainu-kun"
      ]
    },
    {
      "name": "Dokkoider",
      "rarity": 77,
      "aliases": [
        "Dokkoida",
        "Sumeba Miyako no Cosmos-sou Suttoko Taisen Dokkoider"
      ]
    },
    {
      "name": "Donyatsu",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Dotakon",
      "rarity": 80,
      "aliases": [
        "Mechakko Dotakon",
        "Willy the Robot Boy"
      ]
    },
    {
      "name": "Double-J",
      "rarity": 77,
      "aliases": [
        "Daburu Jei"
      ]
    },
    {
      "name": "Engimon",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "EX-ARM",
      "rarity": 85,
      "aliases": [
        "Ekusu Aamu"
      ]
    },
    {
      "name": "Fireball",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Firestorm",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Fujilog",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Fumoon",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Gakkatsu!",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Garaga",
      "rarity": 80,
      "aliases": [
        "Hyper-Psychic Geo Garaga"
      ]
    },
    {
      "name": "Garakan",
      "rarity": 77,
      "aliases": [
        "Garasu no Kantai",
        "Glass Fleet",
        "Glass no Kantai"
      ]
    },
    {
      "name": "Ga-Rei-Zero",
      "rarity": 81,
      "aliases": []
    },
    {
      "name": "Gasaraki",
      "rarity": 87,
      "aliases": []
    },
    {
      "name": "Gekidol",
      "rarity": 75,
      "aliases": [
        "Gekidoru"
      ]
    },
    {
      "name": "Genbanojou",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Gestalt",
      "rarity": 92,
      "aliases": [
        "Choujuu Densetsu Gestalt"
      ]
    },
    {
      "name": "Gigantor",
      "rarity": 77,
      "aliases": [
        "Tetsujin 28-gou"
      ]
    },
    {
      "name": "Gokusen",
      "rarity": 80,
      "aliases": [
        "The Gokusen"
      ]
    },
    {
      "name": "Gon",
      "rarity": 85,
      "aliases": [
        "Gon (TV)"
      ]
    },
    {
      "name": "Gunbuster",
      "rarity": 81,
      "aliases": [
        "Top o Nerae!"
      ]
    },
    {
      "name": "H2",
      "rarity": 91,
      "aliases": []
    },
    {
      "name": ".hack//Roots",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Hanoka",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Harmagedon",
      "rarity": 80,
      "aliases": [
        "Genma Taisen"
      ]
    },
    {
      "name": "Herobank",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Heybot",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Higepiyo",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "HIGHSCORE",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Himawari!",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Hitohira",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Idolls!",
      "rarity": 75,
      "aliases": [
        "Idolls! Idol Survival"
      ]
    },
    {
      "name": "Inukami!",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Inu-Oh",
      "rarity": 77,
      "aliases": [
        "Inu-Ou"
      ]
    },
    {
      "name": "Irodorimidori",
      "rarity": 75,
      "aliases": [
        "Irodorimidori 2022"
      ]
    },
    {
      "name": "Ishura",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "JK-Meshi!",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Joseito",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Kacchikenee!",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Kaiba",
      "rarity": 89,
      "aliases": []
    },
    {
      "name": "Kekkeroke",
      "rarity": 92,
      "aliases": [
        "Kekkero Kee"
      ]
    },
    {
      "name": "Kiba",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Kimoshiba",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Kinnikuman",
      "rarity": 81,
      "aliases": []
    },
    {
      "name": "Kobato.",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Koikimo",
      "rarity": 85,
      "aliases": [
        "Koi to Yobu ni wa Kimochi Warui",
        "Koikimo: It's Too Sick to Call This Love"
      ]
    },
    {
      "name": "Koisento",
      "rarity": 77,
      "aliases": [
        "Coicent"
      ]
    },
    {
      "name": "Koni-Chan",
      "rarity": 85,
      "aliases": [
        "Dotto Koni Chan"
      ]
    },
    {
      "name": "Kotencotenco",
      "rarity": 92,
      "aliases": [
        "Kotenkotenko"
      ]
    },
    {
      "name": "Koyomimonogatari",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Kuruneko",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Laidbackers",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "LBX",
      "rarity": 77,
      "aliases": [
        "Cardboard Wars",
        "Danball Senki",
        "Danbooru Senki",
        "Little Battlers eXperience"
      ]
    },
    {
      "name": "Lensman",
      "rarity": 80,
      "aliases": [
        "SF Shin Seiki Lensman"
      ]
    },
    {
      "name": "Listeners",
      "rarity": 75,
      "aliases": []
    },
    {
      "name": "MADLAX",
      "rarity": 85,
      "aliases": [
        "Madorakkusu"
      ]
    },
    {
      "name": "Mahoromatic",
      "rarity": 85,
      "aliases": [
        "Mahoromatic: Automatic Maiden"
      ]
    },
    {
      "name": "Mai-HiME",
      "rarity": 85,
      "aliases": [
        "My-HiME"
      ]
    },
    {
      "name": "Mankatsu",
      "rarity": 85,
      "aliases": [
        "Monkey Punch Manga Katsudou Dai Shashin"
      ]
    },
    {
      "name": "Mao-chan",
      "rarity": 77,
      "aliases": [
        "Ground Defense Force! Mao-chan",
        "Rikujou Bouei-tai Mao-chan"
      ]
    },
    {
      "name": "Maoyu",
      "rarity": 89,
      "aliases": []
    },
    {
      "name": "MapleStory",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Mazinkaiser",
      "rarity": 86,
      "aliases": []
    },
    {
      "name": "Medalist",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Memories",
      "rarity": 84,
      "aliases": []
    },
    {
      "name": "Metropolis",
      "rarity": 81,
      "aliases": []
    },
    {
      "name": "Mewkledreamy",
      "rarity": 85,
      "aliases": [
        "Myukurudorimi"
      ]
    },
    {
      "name": "MiniPato",
      "rarity": 85,
      "aliases": [
        "Mini Patlabor",
        "Mobile Police Patlabor Minimum"
      ]
    },
    {
      "name": "Mission-E",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Mistin",
      "rarity": 85,
      "aliases": [
        "Kasumin"
      ]
    },
    {
      "name": "Miyuki",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Mokke",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Moomin",
      "rarity": 86,
      "aliases": [
        "Happy Moomin Family",
        "Moomin 1990",
        "Tanoshii Muumin Ikka"
      ]
    },
    {
      "name": "Moonrise",
      "rarity": 84,
      "aliases": []
    },
    {
      "name": "Mottainai",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Nanami-Chan",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Natsunagu!",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "NightWalker",
      "rarity": 85,
      "aliases": [
        "Naito Uoka Mayonaka no Tantei",
        "Night Walker - Midnight Detective",
        "Night Walker Mayonaka no Tantei",
        "Nightwalker: The Midnight Detective"
      ]
    },
    {
      "name": "Ninku",
      "rarity": 89,
      "aliases": []
    },
    {
      "name": "Noir",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Noozles",
      "rarity": 80,
      "aliases": [
        "Fushigi na Koala Blinky"
      ]
    },
    {
      "name": "Noramimi",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Nyanbo",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Obsolete",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Ocha-ken",
      "rarity": 85,
      "aliases": [
        "Ocha-ken: Chokotto Monogatari"
      ]
    },
    {
      "name": "Oden-kun",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Oishinbo",
      "rarity": 95,
      "aliases": []
    },
    {
      "name": "Onipan!",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Orient",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Orphen",
      "rarity": 82,
      "aliases": [
        "Lo Stregone Orphen",
        "Majutsushi Orphen",
        "Orphen lo Stregone",
        "Sorcerous Stabber Orphen"
      ]
    },
    {
      "name": "Osomatsu-kun",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Otoppe",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Outlanders",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Panda-Z",
      "rarity": 85,
      "aliases": [
        "Panda-Z - The Robonimation"
      ]
    },
    {
      "name": "PazuDora",
      "rarity": 85,
      "aliases": [
        "Puzzle & Dragon",
        "Puzzle & Dragons"
      ]
    },
    {
      "name": "Pendulum",
      "rarity": 75,
      "aliases": [
        "Furiko"
      ]
    },
    {
      "name": "Petopeto-san",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Phantaman",
      "rarity": 85,
      "aliases": [
        "Fantaman",
        "Ougon Bat"
      ]
    },
    {
      "name": "Phoenix",
      "rarity": 77,
      "aliases": [
        "Hi no Tori",
        "The Phoenix"
      ]
    },
    {
      "name": "Pigtails",
      "rarity": 85,
      "aliases": [
        "Mitsuami no Kamisama"
      ]
    },
    {
      "name": "Pikaia!",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Pita-Ten",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Planzet",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Polyphonica",
      "rarity": 75,
      "aliases": [
        "Shinkyoku Soukai Polyphonica",
        "Shinkyoku Soukai Porifonika"
      ]
    },
    {
      "name": "Pupa",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Rainbowman",
      "rarity": 80,
      "aliases": [
        "Ai no Senshi Rainbowman",
        "Warrior of Love Rainbowman"
      ]
    },
    {
      "name": "Rec",
      "rarity": 85,
      "aliases": [
        "Rekku"
      ]
    },
    {
      "name": "Reideen",
      "rarity": 77,
      "aliases": [
        "Reideen (2007)"
      ]
    },
    {
      "name": "Ribbon-chan",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "RideBack",
      "rarity": 80,
      "aliases": [
        "Raidobakku"
      ]
    },
    {
      "name": "Rizelmine",
      "rarity": 80,
      "aliases": [
        "Rizerumain"
      ]
    },
    {
      "name": "RUN=DIM",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Saiyuki",
      "rarity": 85,
      "aliases": [
        "Gensomaden Saiyuki",
        "Gensou Maden Saiyuuki",
        "Saiyuki - La leggenda del demone dell'illusione"
      ]
    },
    {
      "name": "Sakugan",
      "rarity": 85,
      "aliases": [
        "Drilling Labyrinth Marker",
        "Sacks&Guns!!",
        "Sakugan Labyrinth Marker"
      ]
    },
    {
      "name": "Salamander",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Scan2Go",
      "rarity": 85,
      "aliases": [
        "Gyarakushii Reesaa sukyan tu gou!"
      ]
    },
    {
      "name": "Scarecrowman",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Sengokuchojyugiga",
      "rarity": 85,
      "aliases": [
        "Sengoku Choujuu Giga",
        "Sengoku Choujuu Giga: Kou",
        "Sengokuchojugiga",
        "Sengokuchojyugiga  ~Kou~"
      ]
    },
    {
      "name": "Shadowverse",
      "rarity": 79,
      "aliases": []
    },
    {
      "name": "Shashinkan",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Shelter",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Shikizakura",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Shy",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Simoun",
      "rarity": 85,
      "aliases": [
        "Shimuun"
      ]
    },
    {
      "name": "Spaceketeers",
      "rarity": 85,
      "aliases": [
        "SF Saiyuuki Starzinger"
      ]
    },
    {
      "name": "SSSS.Dynazenon",
      "rarity": 81,
      "aliases": []
    },
    {
      "name": "Stitch!",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "_Summer",
      "rarity": 77,
      "aliases": [
        "Underbar Summer"
      ]
    },
    {
      "name": "Superbook",
      "rarity": 80,
      "aliases": [
        "Anime Oyako Gekijou",
        "Oyako Gekijou"
      ]
    },
    {
      "name": "Suzuka",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Tamagotchi!",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Tamayomi",
      "rarity": 80,
      "aliases": [
        "TAMAYOMI: The Baseball Girls"
      ]
    },
    {
      "name": "Teknoman",
      "rarity": 84,
      "aliases": [
        "Star Knight Tekkaman Blade",
        "Tekkaman Blade",
        "Uchuu no Kishi Tekkaman Blade",
        "Uchuu no Kishi Tekkaman Bureedo"
      ]
    },
    {
      "name": "Teogonia",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Tesagure!",
      "rarity": 77,
      "aliases": [
        "Tesagure Bukatsumono",
        "Tesagure! Club Activities"
      ]
    },
    {
      "name": "Thundersub",
      "rarity": 85,
      "aliases": [
        "Blue Noah",
        "Uchuu Kuubo Blue Noah"
      ]
    },
    {
      "name": "Tonagura!",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Tonbo!",
      "rarity": 85,
      "aliases": [
        "Ooi! Tonbo"
      ]
    },
    {
      "name": "Touch",
      "rarity": 87,
      "aliases": [
        "Touch - Prendi il mondo e vai"
      ]
    },
    {
      "name": "TO-Y",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Transformers",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "TsumaSho",
      "rarity": 85,
      "aliases": [
        "Tsuma, Shougakusei ni Naru."
      ]
    },
    {
      "name": "Tytania",
      "rarity": 91,
      "aliases": []
    },
    {
      "name": "UniteUp!",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Untitled",
      "rarity": 77,
      "aliases": [
        "Mudai"
      ]
    },
    {
      "name": "URDA",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Usavich",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Utawarerumono",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Utopa",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Washimo",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Witchblade",
      "rarity": 85,
      "aliases": [
        "Uitchibureido"
      ]
    },
    {
      "name": "Wowser",
      "rarity": 80,
      "aliases": [
        "Dondon Dommel to Ron"
      ]
    },
    {
      "name": "W'z",
      "rarity": 75,
      "aliases": []
    },
    {
      "name": "Xenosaga",
      "rarity": 87,
      "aliases": [
        "Xenonsaga",
        "Xenosaga The Animation",
        "Zenosaaga: Za Animeeshon"
      ]
    },
    {
      "name": "Yoshimune",
      "rarity": 92,
      "aliases": []
    },
    {
      "name": "Yukikaze",
      "rarity": 87,
      "aliases": [
        "Sentou Yousei Yukikaze",
        "Yukikaze, la Silfide del Vento"
      ]
    },
    {
      "name": "Yurumates3Dei",
      "rarity": 77,
      "aliases": [
        "Yurumates 3D",
        "Yurumates 3D (Yurumate3Dei)",
        "Yurumates3Dei Plus"
      ]
    },
    {
      "name": "ZegaPain",
      "rarity": 76,
      "aliases": []
    },
    {
      "name": "Zenshu",
      "rarity": 81,
      "aliases": [
        "Zenshuu."
      ]
    },
    {
      "name": "Zentrix",
      "rarity": 85,
      "aliases": [
        "Jikuu Boukenki Zentrix"
      ]
    },
    {
      "name": "Zillion",
      "rarity": 80,
      "aliases": [
        "Akai Koudan Zillion",
        "Red Photon Zillion"
      ]
    },
    {
      "name": "Zombie-Loan",
      "rarity": 85,
      "aliases": [
        "Zonbi Roun"
      ]
    }
  ],
  "timed-v4-descent-13-worlds": [
    {
      "name": "Digital World",
      "rarity": 16,
      "aliases": []
    },
    {
      "name": "Hyperbolic Time Chamber",
      "rarity": 16,
      "aliases": [
        "Room of Spirit and Time"
      ]
    },
    {
      "name": "Astral World",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Barian World",
      "rarity": 42,
      "aliases": [
        "Varian World"
      ]
    },
    {
      "name": "Celestial Spirit World",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Cephiro",
      "rarity": 42,
      "aliases": []
    },
    {
      "name": "Demon Realm",
      "rarity": 30,
      "aliases": []
    },
    {
      "name": "Disboard",
      "rarity": 28,
      "aliases": []
    },
    {
      "name": "Earth Land",
      "rarity": 30,
      "aliases": []
    },
    {
      "name": "Edolas",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Grimgar",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Jurai",
      "rarity": 42,
      "aliases": []
    },
    {
      "name": "Kamui Dimension",
      "rarity": 25,
      "aliases": [
        "Kamui's Dimension"
      ]
    },
    {
      "name": "No Man's Land",
      "rarity": 42,
      "aliases": [
        "Planet No Man's Land"
      ]
    },
    {
      "name": "Planet Vampa",
      "rarity": 42,
      "aliases": [
        "Vampa"
      ]
    },
    {
      "name": "Planet Yardrat",
      "rarity": 30,
      "aliases": [
        "Yardrat"
      ]
    },
    {
      "name": "Sacred World of the Kai",
      "rarity": 30,
      "aliases": [
        "Kaioshin Realm",
        "Supreme Kai's Planet"
      ]
    },
    {
      "name": "Tortus",
      "rarity": 42,
      "aliases": []
    },
    {
      "name": "Vestroia",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Al Shahal",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Alteria",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Aquarius",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Balun",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Beemela 4",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Big Gete Star",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Dark Ocean",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Dezariam",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Dingir",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Duel Monsters Spirit World",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Eden",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Elentear",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "El-Hazard",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Epidora",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Gallia 4",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Galman",
      "rarity": 72,
      "aliases": [
        "Garmann"
      ]
    },
    {
      "name": "Garden of Light",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Garmario",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Geminar",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Juraihelm",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Kappadogia",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Land of Fountains",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Leptapoda",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Märchenland",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Mirror World",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "New Planet Plant",
      "rarity": 68,
      "aliases": [
        "New Tuffle Planet"
      ]
    },
    {
      "name": "Palmier Kingdom",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Planet Ankoku",
      "rarity": 68,
      "aliases": [
        "Ankoku"
      ]
    },
    {
      "name": "Planet Arlia",
      "rarity": 68,
      "aliases": [
        "Arlia"
      ]
    },
    {
      "name": "Planet Banna",
      "rarity": 68,
      "aliases": [
        "Banna"
      ]
    },
    {
      "name": "Planet Beehay",
      "rarity": 68,
      "aliases": [
        "Beehay"
      ]
    },
    {
      "name": "Planet Daldon",
      "rarity": 68,
      "aliases": [
        "Daldon"
      ]
    },
    {
      "name": "Planet Destiny",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Planet Dorakiya",
      "rarity": 68,
      "aliases": [
        "Dorakiya"
      ]
    },
    {
      "name": "Planet Gelbo",
      "rarity": 68,
      "aliases": [
        "Gelbo"
      ]
    },
    {
      "name": "Planet Imecka",
      "rarity": 68,
      "aliases": [
        "Imecka"
      ]
    },
    {
      "name": "Planet Luud",
      "rarity": 68,
      "aliases": [
        "Luud"
      ]
    },
    {
      "name": "Planet M-2",
      "rarity": 68,
      "aliases": [
        "M-2"
      ]
    },
    {
      "name": "Planet Netfiss",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Planet Pital",
      "rarity": 68,
      "aliases": [
        "Pital"
      ]
    },
    {
      "name": "Planet Potaufeu",
      "rarity": 68,
      "aliases": [
        "Potaufeu"
      ]
    },
    {
      "name": "Poipole's World",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Ragna",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Rax",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Shambleau",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Starry Sky World",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Stravase",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Telezart",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Trump Kingdom",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Universe of the Four Gods",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Unown Dimension",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Vajra Planet",
      "rarity": 72,
      "aliases": [
        "Bios 5633KC"
      ]
    },
    {
      "name": "Varauta",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Voldor",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Windermere IV",
      "rarity": 72,
      "aliases": [
        "Windermere"
      ]
    },
    {
      "name": "Zaltz",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Zemuria",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Zirel",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Zola",
      "rarity": 72,
      "aliases": []
    },
    {
      "name": "Altair VII",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Angry Planet",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Anshar",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Armored Planet",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Artena",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Bitten Planet of Suspended Space",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Castrop",
      "rarity": 77,
      "aliases": [
        "Kastrop"
      ]
    },
    {
      "name": "Econia",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Eldora",
      "rarity": 88,
      "aliases": []
    },
    {
      "name": "El Facil",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Fezzan",
      "rarity": 77,
      "aliases": [
        "Phezzan"
      ]
    },
    {
      "name": "Fusion Dimension",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Gaea",
      "rarity": 77,
      "aliases": [
        "Gaia"
      ]
    },
    {
      "name": "Heifong III",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Heifong VII",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Heinessen",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Insect Planet",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Kapche-Lanka",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Kinmoku",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Kleingelt",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "La-Metal",
      "rarity": 88,
      "aliases": [
        "Lar Metal"
      ]
    },
    {
      "name": "Legnica",
      "rarity": 77,
      "aliases": [
        "Legniza"
      ]
    },
    {
      "name": "Lesing",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Lugen",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Lusiana",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Masjid",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Mirage Planet",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Nemesis",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Odin",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Palas",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Planet Altea",
      "rarity": 77,
      "aliases": [
        "Altea"
      ]
    },
    {
      "name": "Planet Betelgeuse",
      "rarity": 77,
      "aliases": [
        "Betelgeuse"
      ]
    },
    {
      "name": "Planet C'est la Vie",
      "rarity": 77,
      "aliases": [
        "C'est la Vie"
      ]
    },
    {
      "name": "Planet Curiosity",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Planet Di Gi Charat",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Planet Future",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Planet Grease",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Planet Jarre",
      "rarity": 77,
      "aliases": [
        "Jarre"
      ]
    },
    {
      "name": "Planet Komori",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Planet Machinia",
      "rarity": 77,
      "aliases": [
        "Machinia"
      ]
    },
    {
      "name": "Planet Master",
      "rarity": 88,
      "aliases": []
    },
    {
      "name": "Planet Nuruba",
      "rarity": 82,
      "aliases": [
        "Nuruba"
      ]
    },
    {
      "name": "Planet of a Pint-Sized Room",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Planet of Dimensional Voyage",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Planet of Eternally Pursued Dreams",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Planet of Forgotten Parents",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Planet of Illusive Love",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Planet of Indecision",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Planet of Mirrors",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Planet of the Crossroads of Destiny",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Planet of the Giant Elephant",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Planet Planta",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Planet Pushy Boyfriend",
      "rarity": 77,
      "aliases": [
        "Pushy Boyfriend"
      ]
    },
    {
      "name": "Planet Trendy",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Primitive Planet",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Proserpina",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Reverse World",
      "rarity": 82,
      "aliases": [
        "Distortion World"
      ]
    },
    {
      "name": "Rondolina",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Sacred Planet of Silence",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Sentinel III",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Soest",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Srinagar",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Standard Dimension",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Synchro Dimension",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Tenrei",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Terneuzen",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Theoria",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Uruvasi",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Water Planet",
      "rarity": 82,
      "aliases": []
    },
    {
      "name": "Westerland",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Xyz Dimension",
      "rarity": 77,
      "aliases": []
    }
  ],
  "timed-v4-descent-13-superheroes": [
    {
      "name": "Inuyashiki Last Hero",
      "rarity": 16,
      "aliases": [
        "Inuyashiki"
      ]
    },
    {
      "name": "My Hero Academia Season 2",
      "rarity": 10,
      "aliases": [
        "Boku no Hero Academia 2"
      ]
    },
    {
      "name": "My Hero Academia Season 3",
      "rarity": 10,
      "aliases": [
        "Boku no Hero Academia 3"
      ]
    },
    {
      "name": "My Hero Academia Season 4",
      "rarity": 10,
      "aliases": [
        "Boku no Hero Academia 4"
      ]
    },
    {
      "name": "My Hero Academia the Movie 2: Heroes:Rising",
      "rarity": 16,
      "aliases": [
        "Boku no Hero Academia the Movie - Heroes:Rising",
        "My Hero Academia: Heroes Rising"
      ]
    },
    {
      "name": "My Hero Academia: Two Heroes",
      "rarity": 16,
      "aliases": [
        "My Hero Academia Movie"
      ]
    },
    {
      "name": "One Punch Man Season 2",
      "rarity": 10,
      "aliases": [
        "One Punch Man 2"
      ]
    },
    {
      "name": "Dragon Ball Super: Super Hero",
      "rarity": 40,
      "aliases": []
    },
    {
      "name": "My Hero Academia: All Might Rising",
      "rarity": 20,
      "aliases": []
    },
    {
      "name": "My Hero Academia: Make It! Do-or-Die Survival Training",
      "rarity": 20,
      "aliases": [
        "My Hero Academia: Restate in vita!"
      ]
    },
    {
      "name": "My Hero Academia OAD",
      "rarity": 20,
      "aliases": [
        "Boku no Hero Academia (2016)",
        "My Hero Academia Jump Festa",
        "My Hero Academia OVA"
      ]
    },
    {
      "name": "My Hero Academia OVA: Hero League of Baseball",
      "rarity": 20,
      "aliases": [
        "My Hero Academia HLB",
        "My Hero Academia OAV: Hero League of Baseball"
      ]
    },
    {
      "name": "My Hero Academia OVA: Laugh! As if you are in hell",
      "rarity": 20,
      "aliases": [
        "My Hero Academia OAV Laugh As if you are in hell"
      ]
    },
    {
      "name": "My Hero Academia: Save! Rescue Training",
      "rarity": 20,
      "aliases": []
    },
    {
      "name": "My Hero Academia Season 5",
      "rarity": 20,
      "aliases": [
        "Boku no Hero Academia 5"
      ]
    },
    {
      "name": "My Hero Academia Season 6",
      "rarity": 20,
      "aliases": [
        "Boku no Hero Academia 6"
      ]
    },
    {
      "name": "My Hero Academia Season 7",
      "rarity": 20,
      "aliases": [
        "Boku no Hero Academia 7"
      ]
    },
    {
      "name": "My Hero Academia the Movie 3: World Heroes' Mission",
      "rarity": 35,
      "aliases": [
        "Boku no Hero Academia the Movie: World Heroes` Mission",
        "My Hero Academia World Heroes' Mission"
      ]
    },
    {
      "name": "One Punch Man (OVA)",
      "rarity": 20,
      "aliases": [
        "One-Punch Man specials 2"
      ]
    },
    {
      "name": "One Punch Man Season 3",
      "rarity": 20,
      "aliases": []
    },
    {
      "name": "One Punch Man Specials",
      "rarity": 20,
      "aliases": []
    },
    {
      "name": "Action Heroine Cheer Fruits",
      "rarity": 68,
      "aliases": [
        "Akushon Hiroin Chia Furuutsu"
      ]
    },
    {
      "name": "Avengers Confidential: Black Widow & Punisher",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Batman: Gotham Knight",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Battle Girl High School",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Chouja Raideen",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Cutie Honey Universe",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Cyborg 009: Legend of the Super Galaxy",
      "rarity": 65,
      "aliases": [
        "Cyborg 009 - La leggenda della supergalassia",
        "Cyborg 009: Chou Ginga Densetsu"
      ]
    },
    {
      "name": "Cyborg 009 vs. Devilman",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Double Circle",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Dyogrammaton",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Garo: Vanishing Line",
      "rarity": 48,
      "aliases": [
        "Vanishing Line"
      ]
    },
    {
      "name": "Gatchaman Crowds Insight",
      "rarity": 48,
      "aliases": [
        "Gatchaman Kurauzu Insaito"
      ]
    },
    {
      "name": "Guardy Girls",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Guy Double Target",
      "rarity": 65,
      "aliases": [
        "Guy"
      ]
    },
    {
      "name": "\"Heroes\" Dismissed",
      "rarity": 65,
      "aliases": [
        "\"Eiyuu\" Kaitai"
      ]
    },
    {
      "name": "Heroman",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Kamen Rider Amazons",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kinnikuman: Great Riot! Justice Superman",
      "rarity": 65,
      "aliases": [
        "Kinnikuman Great Riot"
      ]
    },
    {
      "name": "Kinnikuman: Scramble For The Throne",
      "rarity": 65,
      "aliases": [
        "Kinnikuman Kinnikusei Oui Soudatsu Hen",
        "Kinnikuman: Kinnikusei Ōi Sōdatsu-hen"
      ]
    },
    {
      "name": "Magical Girl Boy",
      "rarity": 48,
      "aliases": [
        "Magical Girl Ore",
        "Mahou Shoujo Ore"
      ]
    },
    {
      "name": "Mahou Girls PreCure!",
      "rarity": 68,
      "aliases": [
        "Maho Girls PreCure!",
        "Maho Tsukai PreCure!",
        "Mahou Tsukai PreCure!",
        "Witchy Precure"
      ]
    },
    {
      "name": "Marvel Future Avengers (2018)",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "nfini-T Force the Movie: Farewell Gatchaman My Friend",
      "rarity": 65,
      "aliases": [
        "Gekijouban Infini-T Force: Gatchaman - Saraba Tomo yo",
        "Infini-T Force Movie",
        "Infini-T Force: Gatchaman"
      ]
    },
    {
      "name": "Planet With",
      "rarity": 48,
      "aliases": [
        "Puranetto Wizu"
      ]
    },
    {
      "name": "Shimajirou to Ururu no Hero Land",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Strike Witches",
      "rarity": 65,
      "aliases": [
        "Sutoraiku Witchiizu"
      ]
    },
    {
      "name": "Super Kuma-san",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Tentai Senshi Sunred",
      "rarity": 68,
      "aliases": [
        "Tentai Senshi Sanreddo"
      ]
    },
    {
      "name": "The Reflection",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "The Rolling Girls",
      "rarity": 48,
      "aliases": [
        "Roringu Garuzu"
      ]
    },
    {
      "name": "Tiger & Bunny 2",
      "rarity": 65,
      "aliases": [
        "Tiger and Bunny 2"
      ]
    },
    {
      "name": "Tiger & Bunny: The Beginning",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "To Be Hero",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Xpice",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Barom 1",
      "rarity": 85,
      "aliases": [
        "Barom One"
      ]
    },
    {
      "name": "Brave Beats",
      "rarity": 85,
      "aliases": [
        "Bureibu Biitsu"
      ]
    },
    {
      "name": "Crayon Shin-chan Movie 13",
      "rarity": 85,
      "aliases": [
        "Crayon Shin-chan Movie 2005",
        "Eiga Crayon Shin-chan: Densetsu o Yobu Buriburi 3-punpokkiri Daishingeki"
      ]
    },
    {
      "name": "Infini-T Force",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Let's go! Anpanman: Shine! Kurun and the Star of Life",
      "rarity": 92,
      "aliases": [
        "Sore Ike Anpanman Kagayake Kurun to Inochi no Hoshi"
      ]
    },
    {
      "name": "Love After World Domination",
      "rarity": 85,
      "aliases": [
        "Koi wa Sekai Seifuku no Ato de"
      ]
    },
    {
      "name": "Marvel Disk Wars: The Avengers",
      "rarity": 77,
      "aliases": [
        "Disk Wars Avengers",
        "Disuku Wozu: Abenjazu"
      ]
    },
    {
      "name": "Marvel Future Avengers",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Meteor Team Musumet",
      "rarity": 85,
      "aliases": [
        "Meteor Squadron Musumetto",
        "Ryusei Sentai Musumet",
        "Ryuusei Sentai Musumet"
      ]
    },
    {
      "name": "One-Punch Man: Road to Hero",
      "rarity": 80,
      "aliases": [
        "One Punch Man OAD"
      ]
    },
    {
      "name": "Powerpuff Girls Z",
      "rarity": 85,
      "aliases": [
        "Demashita! Powerpuff Girls Z"
      ]
    },
    {
      "name": "Seven Knights Revolution: Hero Successor",
      "rarity": 85,
      "aliases": [
        "Sebun Naitsu Reboryuushon: Eiyuu no Keishousha",
        "Seven Knights Revolution Eiyuu no Keishousha"
      ]
    },
    {
      "name": "Shikizakura",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Sore Ike! Anpanman",
      "rarity": 80,
      "aliases": [
        "Go! Anpanman"
      ]
    },
    {
      "name": "Super Shiro",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "To Be Heroine",
      "rarity": 85,
      "aliases": [
        "To Be Hero 2"
      ]
    },
    {
      "name": "Viewtiful Joe",
      "rarity": 77,
      "aliases": []
    }
  ],
  "timed-v4-descent-13-sound-powers": [
    {
      "name": "Ash's Noivern",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Brock's Crobat",
      "rarity": 35,
      "aliases": [
        "Brock's Golbat",
        "Brock's Zubat"
      ]
    },
    {
      "name": "Jessie's Lickitung",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Margarette Macaron",
      "rarity": 30,
      "aliases": [
        "Margarette Macaroon"
      ]
    },
    {
      "name": "Roy's Skeledirge",
      "rarity": 42,
      "aliases": [
        "Roy's Crocalor",
        "Roy's Fuecoco"
      ]
    },
    {
      "name": "Zebra",
      "rarity": 30,
      "aliases": []
    },
    {
      "name": "Ash's Gliscor",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Ash's Larvitar",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Bertha",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Cranberry",
      "rarity": 65,
      "aliases": [
        "Ichigo Kurano"
      ]
    },
    {
      "name": "Cynthia's Milotic",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Erik",
      "rarity": 65,
      "aliases": [
        "Cobra"
      ]
    },
    {
      "name": "Goh's Vibrava",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kin Tsuchi",
      "rarity": 70,
      "aliases": []
    },
    {
      "name": "Lana's Primarina",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Lullaby",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Miku Izayoi",
      "rarity": 48,
      "aliases": []
    },
    {
      "name": "Misty's Goldeen",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Motoki Yaze",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Namida Suzumeno",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Nyau",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Rojuro Otoribashi",
      "rarity": 57,
      "aliases": [
        "Rose"
      ]
    },
    {
      "name": "Roy's Kilowattrel",
      "rarity": 65,
      "aliases": [
        "Roy's Wattrel"
      ]
    },
    {
      "name": "Sasame",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Shrade Elan",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Yuuki Tenpouin",
      "rarity": 55,
      "aliases": [
        "Yuki Tenpoin"
      ]
    },
    {
      "name": "Agatha's Golbat",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Alanna's Whismur",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Alexa's Noivern",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Amelia's Espeon",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Aya's Venonat",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Barret's Magnezone",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Bianca's Minccino",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Bluto's Meowstic",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Brianna's Vibrava",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Bryony's Bisharp",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Byron's Steelix",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Captain Crook's Tentacruel",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Cheryl's Mothim",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Cilan's Pansage",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Clemont's Magneton",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Coral's Screamypuff",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Cross's Lycanroc",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Dorian's Lanturn",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Dorian's Mantine",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Dr. Anna's Mimi",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Drasna's Noivern",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Drayton's Archaludon",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Georgia's Bisharp",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Guy's Exploud",
      "rarity": 85,
      "aliases": [
        "Guy's Loudred"
      ]
    },
    {
      "name": "Harley's Banette",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Heidayu's Bisharp",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Hodge's Mightyena",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Katie's Venomoth",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Keith's Huntail",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Koga's Golbat",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Korrina's Lucario",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Larry's Dudunsparce",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Lila's Delcatty",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Lisa Mitchum's Jigglypuff",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Luke's Larvesta",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Magnus's Absol",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Marina's Little Miss",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Marina's Pink",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Mitch Mitchum's Loudred",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Nando's Altaria",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Nando's Kricketune",
      "rarity": 85,
      "aliases": [
        "Nando's Kricketot"
      ]
    },
    {
      "name": "Nando's Sunflora",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Naomi's Lanturn",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Paul's Aggron",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Penny's Sylveon",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Rapp's Zubat",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Roark's Onix",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Roxie's Scolipede",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Ryme's Toxtricity",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Samson Oak's Komala",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Schwarz's Seviper",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Soleil's Umbreon",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Spinel's Umbreon",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Tepen's Honedge",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Ursula's Jigglypuff",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Valerie's Sylveon",
      "rarity": 85,
      "aliases": []
    },
    {
      "name": "Volkner's Luxray",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Wattson's Voltorb",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Zander's Butterfree",
      "rarity": 85,
      "aliases": []
    }
  ],
  "timed-v4-descent-13-blood-powers": [
    {
      "name": "Alucard",
      "rarity": 10,
      "aliases": []
    },
    {
      "name": "Tamayo",
      "rarity": 12,
      "aliases": []
    },
    {
      "name": "Andy",
      "rarity": 28,
      "aliases": [
        "Victor"
      ]
    },
    {
      "name": "Crona",
      "rarity": 20,
      "aliases": []
    },
    {
      "name": "Esidisi",
      "rarity": 30,
      "aliases": []
    },
    {
      "name": "Ganta Igarashi",
      "rarity": 39,
      "aliases": []
    },
    {
      "name": "Kiyomasa Senji",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Klaus von Reinherz",
      "rarity": 30,
      "aliases": []
    },
    {
      "name": "Mirai Kuriyama",
      "rarity": 25,
      "aliases": []
    },
    {
      "name": "Naito Mudano",
      "rarity": 35,
      "aliases": []
    },
    {
      "name": "Retsu Unohana",
      "rarity": 30,
      "aliases": []
    },
    {
      "name": "Shiki Ichinose",
      "rarity": 28,
      "aliases": []
    },
    {
      "name": "Shiro",
      "rarity": 30,
      "aliases": []
    },
    {
      "name": "Zapp Renfro",
      "rarity": 30,
      "aliases": []
    },
    {
      "name": "Akeginu",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Arystar Krory III",
      "rarity": 55,
      "aliases": [
        "Arystar Krory"
      ]
    },
    {
      "name": "Aurora (The Eminence in Shadow)",
      "rarity": 68,
      "aliases": [
        "Aurora"
      ]
    },
    {
      "name": "Cadis Etrama Di Raizel",
      "rarity": 70,
      "aliases": [
        "Raizel"
      ]
    },
    {
      "name": "Chino",
      "rarity": 58,
      "aliases": [
        "Chino Chinoike"
      ]
    },
    {
      "name": "Choji Suitengu",
      "rarity": 65,
      "aliases": [
        "Chouji Suitengu"
      ]
    },
    {
      "name": "Diego Valentine",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Elisabeth",
      "rarity": 68,
      "aliases": [
        "Blood Queen"
      ]
    },
    {
      "name": "Gama",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Homare Byobugaura",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Ikari Yaoroshi",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Jin Kougasaki",
      "rarity": 65,
      "aliases": [
        "Jin Kogasaki"
      ]
    },
    {
      "name": "Juji Yusurube",
      "rarity": 65,
      "aliases": [
        "Juuji Yusurube"
      ]
    },
    {
      "name": "Kaoru Namikido",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Karako Koshio",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Kiyoshi Mitarai",
      "rarity": 65,
      "aliases": [
        "Seaman"
      ]
    },
    {
      "name": "K.K.",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Kuina Sazanami",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Kurodo Akabane",
      "rarity": 65,
      "aliases": [
        "Kuroudo Akabane",
        "Dr. Jackal"
      ]
    },
    {
      "name": "Liver",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Masumi Yodogawa",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Nathaniel Hawthorne",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Ragnarok (Soul Eater)",
      "rarity": 51,
      "aliases": [
        "Ragnarok"
      ]
    },
    {
      "name": "Raju Jugei Shizuyoshi",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Rokuro Kiriyama",
      "rarity": 65,
      "aliases": []
    },
    {
      "name": "Senri Shiki",
      "rarity": 59,
      "aliases": []
    },
    {
      "name": "Steven A. Starphase",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Tokiya Mikagami",
      "rarity": 55,
      "aliases": []
    },
    {
      "name": "Wei Zhijun",
      "rarity": 68,
      "aliases": []
    },
    {
      "name": "Witch Queen",
      "rarity": 69,
      "aliases": []
    },
    {
      "name": "Zed O'Brien",
      "rarity": 58,
      "aliases": []
    },
    {
      "name": "Abel Nightroad",
      "rarity": 80,
      "aliases": []
    },
    {
      "name": "Akira Harabuki",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Charden Flamberg",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Chihiro Kamina",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Chiyu",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Haru Minakami",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Inuki Akaya",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Isshin Kakihara",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Julia Ichijo",
      "rarity": 77,
      "aliases": [
        "Juria Ichijou"
      ]
    },
    {
      "name": "Jun Aoi",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Kark Kaburagi",
      "rarity": 77,
      "aliases": [
        "Kaburagi Kark"
      ]
    },
    {
      "name": "Kotetsu Domyoji",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Koume Sakiyama",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Marie Kurokami",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Minatsuki Takami",
      "rarity": 78,
      "aliases": []
    },
    {
      "name": "Nagi Kengamine",
      "rarity": 75,
      "aliases": []
    },
    {
      "name": "Shoko Hanashima",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Suruga Jumonji",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Tatsuhiko Shido",
      "rarity": 85,
      "aliases": [
        "Shidou Tatsuhiko"
      ]
    },
    {
      "name": "Toto Sakigami",
      "rarity": 75,
      "aliases": []
    },
    {
      "name": "Tsubaki Manazuru",
      "rarity": 77,
      "aliases": []
    },
    {
      "name": "Yuri Shiraki",
      "rarity": 77,
      "aliases": [
        "Yuuri Shiraki"
      ]
    }
  ]
};
for(const q of questions)if(DEC02_ANSWER_ADDITIONS[q.id])q.answers.push(...DEC02_ANSWER_ADDITIONS[q.id]);
const DEC02_ALIAS_MERGES={
  "timed-v4-descent-13-undead": {
    "Yugiri": [
      "Yuugiri"
    ]
  }
};
for(const q of questions)if(DEC02_ALIAS_MERGES[q.id])for(const [name,aliases] of Object.entries(DEC02_ALIAS_MERGES[q.id])){const a=q.answers.find(a=>a.name===name);a.aliases=[...(a.aliases||[]),...aliases];}
if(typeof module!=='undefined')module.exports=questions;else root.PowerLevelDescentQuestions=questions;
})(globalThis);
