// EVERY SERIES ON THE SHELF, in order.
// live: 1 means its website is up. If it's 0, the page checks for the website by itself
// and lights the bottle up as soon as crazy4oat.github.io/<id>/ exists.
// sweet, sad and mean go from 1 to 5.
window.SERIES = [
 {id:"blood-and-honey",name:"Blood and Honey",live:1,kind:"Roman gladiators",men:"Sixteen men",c:"#edb03a",d:"#9c2a1f",b:"H",i:"bee",line:"Pompeii, the last summer before the mountain. One failing gladiator school, forty hives of bees, and all of it's yours.",notes:"warm honey, hot sand, a little blood",sweet:3,sad:3,mean:3},
 {id:"hollow-crowns",name:"The Hollow Crowns",live:1,kind:"Fae kings",men:"Eight kings",c:"#8fc4e8",d:"#3a3f7c",b:"G",i:"candle",line:"Eight kings. One candle. They're cruel, they're beautiful, and some of them have wings.",notes:"frost, candle smoke, one bad bargain",sweet:2,sad:4,mean:5},
 {id:"last-tithe",name:"The Last Tithe",live:1,kind:"Greek gods",men:"Eleven gods",c:"#ffe08a",d:"#2f4f94",b:"A",i:"bolt",line:"Eleven gods, one mortal woman, and a goose. None of them ever learned the word no. The goose didn't either.",notes:"lightning, marble, feathers",sweet:2,sad:4,mean:5},
 {id:"lords-of-marrowby",name:"The Lords of Marrowby",live:1,kind:"Regency lords",men:"Eleven lords",c:"#c06ad0",d:"#5a1f52",b:"C",i:"hat",line:"Rich. Ruined. Yours. Eleven lords, one gray town, and a goat.",notes:"old brandy, sea fog, scandal",sweet:2,sad:4,mean:4},
 {id:"the-pretty-damned",name:"The Pretty Damned",live:1,kind:"Demons",men:"Eight gates",c:"#ff6a3d",d:"#8c1208",b:"D",i:"key",line:"Hell has eight levels, and every gate's kept by somebody gorgeous. The only way home is down.",notes:"brimstone, cinnamon, bad decisions",sweet:3,sad:3,mean:3},
 {id:"twisted-wonderland",name:"Twisted Wonderland",live:1,kind:"Wonderland, gone wrong",men:"Eleven men",c:"#ff4f74",d:"#7a1040",b:"F",i:"heart",line:"Everyone here is mad about you. One tea table, and an empty chair with your name on it.",notes:"cold tea, roses, something that says Drink Me",sweet:3,sad:3,mean:4},
 {id:"what-the-tide-keeps",name:"What the Tide Keeps",live:1,kind:"Mermen and sea monsters",men:"Twenty men",c:"#4fe0cf",d:"#0e5a6b",b:"B",i:"tail",line:"Anything that sinks belongs to the King. One drowned kingdom, and you. Bring a towel.",notes:"sea salt, pearls, no air",sweet:4,sad:3,mean:2},

 {id:"aldermoor",name:"The Men Who Buried the King",live:0,kind:"Medieval men and their dragons",men:"Eight men, eight dragons",c:"#7fae5a",d:"#2c4a2a",b:"E",i:"crown",line:"Eight men, eight dragons, and one empty coffin.",notes:"woodsmoke, wet stone, dragon breath",sweet:3,sad:4,mean:3},
 {id:"born-under-no-star",name:"Born Under No Star",live:0,kind:"The zodiac",men:"Twelve fallen stars",c:"#a9b8ff",d:"#28337a",b:"B",i:"stars",line:"The stars fell as men, and each one owns everybody born under his sign. You've got no sign at all.",notes:"starlight, ink, somebody they won't talk about",sweet:4,sad:3,mean:2},
 {id:"the-penitents",name:"The Penitents",live:0,kind:"The seven sins",men:"Eight men",c:"#d8344f",d:"#4a0a18",b:"A",i:"bell",line:"A private club called Contrition, under a church that isn't one anymore. No happy endings.",notes:"incense, leather, regret",sweet:1,sad:5,mean:4},
 {id:"last-transmission",name:"The Last Transmission",live:0,kind:"Deep space",men:"Eight men",c:"#6fa8ff",d:"#1b1f66",b:"H",i:"planet",line:"One station, the edge of everything, and a message forty-one seconds long. Space is terrifying and sad. Also, there are eggs.",notes:"static, cold coffee, the dark",sweet:2,sad:5,mean:2},
 {id:"no-heroes-after-dark",name:"No Heroes After Dark",live:0,kind:"Heroes and villains",men:"Fifteen men",c:"#ff5fd0",d:"#5a1580",b:"C",i:"mask",line:"Villains do it better. The heroes are worse.",notes:"neon, rain, a stolen watch",sweet:3,sad:3,mean:3},

 {id:"the-dearly-departed",name:"The Dearly Departed",live:0,kind:"Ghosts",men:"Eight men",c:"#c9e6d6",d:"#4a6a66",b:"F",i:"ghost",line:"A mansion called Hollowmere, and nobody in it will leave. Dead for years, and still better than your ex.",notes:"lemon cake, dust, a cold spot on the stairs",sweet:4,sad:4,mean:2},
 {id:"the-long-table",name:"The Long Table",live:0,kind:"Gothic vampires",men:"Seven lords",c:"#b01030",d:"#33060f",b:"E",i:"goblet",line:"Seven vampires from seven centuries have dinner once a year. This year you're the guest, and nobody will say who invited you.",notes:"black cherry, candle wax, you",sweet:2,sad:3,mean:4},
 {id:"unhappily-after",name:"Unhappily After",live:0,kind:"Fairy tale villains",men:"Twelve men",c:"#9fdc4a",d:"#2f5a1c",b:"D",i:"apple",line:"The villains all lost their stories. You're the ending each of them was cheated out of.",notes:"poisoned apple, gold thread, thorns",sweet:3,sad:4,mean:3},
 {id:"the-last-radio",name:"The Last Radio",live:0,kind:"After the end of the world",men:"Eleven men",c:"#ff9d4a",d:"#7a3a12",b:"C",i:"radio",line:"You're the voice on the only station left. They've all fallen for you, not one of them has seen your face, and now they're on their way.",notes:"road dust, gasoline, a voice in the dark",sweet:4,sad:3,mean:2},
 {id:"present-company-excluded",name:"Present Company Excluded",live:0,kind:"Serial killers",men:"Eight code names",c:"#e8e4da",d:"#7c1420",b:"G",i:"chair",line:"They meet once a month in a basement and only use code names. Nobody else understands them. Then you turn up.",notes:"bleach, hemlock, good manners",sweet:1,sad:3,mean:5},
 {id:"the-silk-thrones",name:"The Silk Thrones",live:0,kind:"Kings, sultans and harems",men:"Five kingdoms",c:"#f0c04a",d:"#0f6a5c",b:"B",i:"lamp",line:"Five kingdoms, one palace, and three months a year when they all have to share it. It's wild in there.",notes:"saffron, silk, somebody else's husband",sweet:1,sad:5,mean:4},
 {id:"four-last-things",name:"Four Last Things",live:0,kind:"Horsemen of the Apocalypse",men:"Four horsemen",c:"#d9d2c0",d:"#4a4438",b:"A",i:"shoe",line:"War, Famine, Pestilence and Death need your permission to end the world. They're living with you until you decide.",notes:"ash, iron, four sets of muddy boots",sweet:3,sad:3,mean:3},
 {id:"the-vesperwick-faculty",name:"The Vesperwick Faculty",live:0,kind:"A university for grown mages",men:"Six professors so far",c:"#a77bff",d:"#3a1f7a",b:"D",i:"book",line:"A university for grown mages, with very private lessons.",notes:"old books, candle ends, detention",sweet:3,sad:3,mean:3},
 {id:"sorrow-burns-clean",name:"Sorrow Burns Clean",live:0,kind:"Steampunk",men:"Just opened",c:"#eafcff",d:"#a8682a",b:"H",i:"drop",line:"A brass city in the sky that runs on heartbreak. If everybody gets too happy, it falls.",notes:"brass, soot, somebody else's tears",sweet:2,sad:5,mean:3}
];
// WHAT ARE YOU IN THE MOOD FOR: three bottles each.
window.MOODS = [
 ["Be mean to me",["hollow-crowns","last-tithe","present-company-excluded"]],
 ["Make me laugh",["the-pretty-damned","lords-of-marrowby","the-dearly-departed"]],
 ["Make me cry",["last-tithe","the-penitents","last-transmission"]],
 ["Give me a monster",["what-the-tide-keeps","aldermoor","the-pretty-damned"]],
 ["Scare me a little",["twisted-wonderland","present-company-excluded","the-long-table"]],
 ["Somebody rich",["lords-of-marrowby","blood-and-honey","the-silk-thrones"]]
];
