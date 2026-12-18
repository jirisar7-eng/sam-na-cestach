// Sam na cestách — vlastní obsah kostry 0.1.0 (CZ+SK), věk 4–12 let.
// Odborná správnost dopravních pravidel: NOT_VERIFIED — před vydáním nutná odborná revize.
export const PROJEKT = { id:"sam-na-cestach", verze:"0.1.0",
  nazev:{cs:"Sam na cestách",sk:"Sam na cestách"}, vek:{od:4,do:12},
  revize:{stav:"NOT_VERIFIED",cs:"Obsah zatím není odborně ověřený.",sk:"Obsah zatiaľ nie je odborne overený."} };
export const SVETY = [
  {
    "id": "znacky",
    "nazev": {
      "cs": "Dopravní značky",
      "sk": "Dopravné značky"
    },
    "popis": {
      "cs": "Poznej značky, které potkáš cestou do školy.",
      "sk": "Spoznaj značky, ktoré stretneš cestou do školy."
    }
  },
  {
    "id": "prechazeni",
    "nazev": {
      "cs": "Přecházení a kolo",
      "sk": "Prechádzanie a bicykel"
    },
    "popis": {
      "cs": "Jak bezpečně přejít silnici a jezdit na kole.",
      "sk": "Ako bezpečne prejsť cestu a jazdiť na bicykli."
    }
  },
  {
    "id": "ztraceni",
    "nazev": {
      "cs": "Když se ztratím",
      "sk": "Keď sa stratím"
    },
    "popis": {
      "cs": "Co dělat v obchodě, v autobuse i venku.",
      "sk": "Čo robiť v obchode, v autobuse aj vonku."
    }
  }
];
export const ULOHY = [
  {
    "id": "znacky-1",
    "svet": "znacky",
    "otazka": {
      "cs": "Co znamená červený kruh s bílým pruhem uprostřed?",
      "sk": "Čo znamená červený kruh s bielym pruhom uprostred?"
    },
    "odpovedi": [
      {
        "cs": "Zákaz vjezdu všech vozidel",
        "sk": "Zákaz vjazdu všetkých vozidiel"
      },
      {
        "cs": "Parkoviště",
        "sk": "Parkovisko"
      },
      {
        "cs": "Hlavní silnice",
        "sk": "Hlavná cesta"
      }
    ],
    "spravna": 0,
    "vysvetleni": {
      "cs": "Tato značka zakazuje vjezd vozidlům. Chodec tudy jít může, ale musí dávat pozor.",
      "sk": "Táto značka zakazuje vjazd vozidlám. Chodec tadiaľ ísť môže, ale musí dávať pozor."
    }
  },
  {
    "id": "znacky-2",
    "svet": "znacky",
    "otazka": {
      "cs": "Jakou barvu má značka „Dej přednost v jízdě“?",
      "sk": "Akú farbu má značka „Daj prednosť v jazde“?"
    },
    "odpovedi": [
      {
        "cs": "Modrou",
        "sk": "Modrú"
      },
      {
        "cs": "Bílou s červeným okrajem",
        "sk": "Bielu s červeným okrajom"
      },
      {
        "cs": "Zelenou",
        "sk": "Zelenú"
      }
    ],
    "spravna": 1,
    "vysvetleni": {
      "cs": "Je to bílý trojúhelník s červeným okrajem, špičkou dolů.",
      "sk": "Je to biely trojuholník s červeným okrajom, špičkou nadol."
    }
  },
  {
    "id": "znacky-3",
    "svet": "znacky",
    "otazka": {
      "cs": "Co ti říká modrá značka s bílým obrázkem chodce na přechodu?",
      "sk": "Čo ti hovorí modrá značka s bielym obrázkom chodca na priechode?"
    },
    "odpovedi": [
      {
        "cs": "Tady je přechod pro chodce",
        "sk": "Tu je priechod pre chodcov"
      },
      {
        "cs": "Tady se nesmí chodit",
        "sk": "Tu sa nesmie chodiť"
      },
      {
        "cs": "Tady je zastávka",
        "sk": "Tu je zastávka"
      }
    ],
    "spravna": 0,
    "vysvetleni": {
      "cs": "Modré značky obvykle něco oznamují — tady místo pro přecházení.",
      "sk": "Modré značky zvyčajne niečo oznamujú — tu miesto na prechádzanie."
    }
  },
  {
    "id": "znacky-4",
    "svet": "znacky",
    "otazka": {
      "cs": "Co znamená značka STOP?",
      "sk": "Čo znamená značka STOP?"
    },
    "odpovedi": [
      {
        "cs": "Zpomal",
        "sk": "Spomaľ"
      },
      {
        "cs": "Zastav a rozhlédni se",
        "sk": "Zastav a rozhliadni sa"
      },
      {
        "cs": "Jeď rychleji",
        "sk": "Choď rýchlejšie"
      }
    ],
    "spravna": 1,
    "vysvetleni": {
      "cs": "Na značce STOP se musí úplně zastavit a rozhlédnout.",
      "sk": "Pri značke STOP sa musí úplne zastaviť a rozhliadnuť."
    }
  },
  {
    "id": "znacky-5",
    "svet": "znacky",
    "otazka": {
      "cs": "Která značka varuje před dětmi na silnici?",
      "sk": "Ktorá značka varuje pred deťmi na ceste?"
    },
    "odpovedi": [
      {
        "cs": "Trojúhelník s běžícími dětmi",
        "sk": "Trojuholník s bežiacimi deťmi"
      },
      {
        "cs": "Kruh s kolem",
        "sk": "Kruh s bicyklom"
      },
      {
        "cs": "Čtverec s písmenem P",
        "sk": "Štvorec s písmenom P"
      }
    ],
    "spravna": 0,
    "vysvetleni": {
      "cs": "Výstražné značky mají tvar trojúhelníku s červeným okrajem.",
      "sk": "Výstražné značky majú tvar trojuholníka s červeným okrajom."
    }
  },
  {
    "id": "znacky-6",
    "svet": "znacky",
    "otazka": {
      "cs": "Co znamená zelený panáček na semaforu pro chodce?",
      "sk": "Čo znamená zelený panáčik na semafore pre chodcov?"
    },
    "odpovedi": [
      {
        "cs": "Můžeš přecházet, ale rozhlédni se",
        "sk": "Môžeš prechádzať, ale rozhliadni sa"
      },
      {
        "cs": "Běž rychle",
        "sk": "Bež rýchlo"
      },
      {
        "cs": "Stůj",
        "sk": "Stoj"
      }
    ],
    "spravna": 0,
    "vysvetleni": {
      "cs": "I na zelenou se nejdřív rozhlédni, jestli auta opravdu zastavila.",
      "sk": "Aj na zelenú sa najprv rozhliadni, či autá naozaj zastavili."
    }
  },
  {
    "id": "prechazeni-7",
    "svet": "prechazeni",
    "otazka": {
      "cs": "Než vstoupíš na přechod, co uděláš jako první?",
      "sk": "Skôr než vstúpiš na priechod, čo urobíš ako prvé?"
    },
    "odpovedi": [
      {
        "cs": "Zastavím se a rozhlédnu se doleva, doprava a znovu doleva",
        "sk": "Zastavím sa a rozhliadnem sa doľava, doprava a znova doľava"
      },
      {
        "cs": "Rozběhnu se",
        "sk": "Rozbehnem sa"
      },
      {
        "cs": "Zavřu oči a jdu",
        "sk": "Zavriem oči a idem"
      }
    ],
    "spravna": 0,
    "vysvetleni": {
      "cs": "Zastavit, rozhlédnout se a poslouchat — teprve pak přejít.",
      "sk": "Zastaviť, rozhliadnuť sa a počúvať — až potom prejsť."
    }
  },
  {
    "id": "prechazeni-8",
    "svet": "prechazeni",
    "otazka": {
      "cs": "Auto se blíží k přechodu. Co je bezpečné?",
      "sk": "Auto sa blíži k priechodu. Čo je bezpečné?"
    },
    "odpovedi": [
      {
        "cs": "Vejít před auto, ono zastaví",
        "sk": "Vojde pred auto, ono zastaví"
      },
      {
        "cs": "Počkat, až auto zastaví nebo projede",
        "sk": "Počkať, kým auto zastaví alebo prejde"
      },
      {
        "cs": "Zamávat a běžet",
        "sk": "Zamávať a bežať"
      }
    ],
    "spravna": 1,
    "vysvetleni": {
      "cs": "Nikdy nespoléhej na to, že řidič zastaví. Počkej a přesvědč se.",
      "sk": "Nikdy sa nespoliehaj na to, že vodič zastaví. Počkaj a presvedč sa."
    }
  },
  {
    "id": "prechazeni-9",
    "svet": "prechazeni",
    "otazka": {
      "cs": "Kde je nejbezpečnější přecházet silnici?",
      "sk": "Kde je najbezpečnejšie prechádzať cestu?"
    },
    "odpovedi": [
      {
        "cs": "Mezi zaparkovanými auty",
        "sk": "Medzi zaparkovanými autami"
      },
      {
        "cs": "Na přechodu pro chodce",
        "sk": "Na priechode pre chodcov"
      },
      {
        "cs": "Za zatáčkou",
        "sk": "Za zákrutou"
      }
    ],
    "spravna": 1,
    "vysvetleni": {
      "cs": "Přechod je místo, kde tě řidiči čekají a vidí.",
      "sk": "Priechod je miesto, kde ťa vodiči čakajú a vidia."
    }
  },
  {
    "id": "prechazeni-10",
    "svet": "prechazeni",
    "otazka": {
      "cs": "Při přecházení ti spadne míč. Co uděláš?",
      "sk": "Pri prechádzaní ti spadne lopta. Čo urobíš?"
    },
    "odpovedi": [
      {
        "cs": "Běžím za ním zpátky",
        "sk": "Bežím za ním späť"
      },
      {
        "cs": "Dokončím přecházení a řeknu dospělému",
        "sk": "Dokončím prechádzanie a poviem dospelému"
      },
      {
        "cs": "Zůstanu stát uprostřed",
        "sk": "Zostanem stáť uprostred"
      }
    ],
    "spravna": 1,
    "vysvetleni": {
      "cs": "Nejdřív bezpečně dojdi na druhou stranu. Věc počká.",
      "sk": "Najprv bezpečne dôjdi na druhú stranu. Vec počká."
    }
  },
  {
    "id": "prechazeni-11",
    "svet": "prechazeni",
    "otazka": {
      "cs": "Když jedeš na kole, kde máš jezdit?",
      "sk": "Keď ideš na bicykli, kde máš jazdiť?"
    },
    "odpovedi": [
      {
        "cs": "Po chodníku mezi lidmi",
        "sk": "Po chodníku medzi ľuďmi"
      },
      {
        "cs": "Po cyklostezce, nebo u pravého okraje silnice",
        "sk": "Po cykloceste, alebo pri pravom okraji cesty"
      },
      {
        "cs": "Uprostřed silnice",
        "sk": "Uprostred cesty"
      }
    ],
    "spravna": 1,
    "vysvetleni": {
      "cs": "Cyklostezka je nejbezpečnější. Na silnici jezdi vpravo a s helmou.",
      "sk": "Cyklocesta je najbezpečnejšia. Na ceste jazdi vpravo a s prilbou."
    }
  },
  {
    "id": "prechazeni-12",
    "svet": "prechazeni",
    "otazka": {
      "cs": "Proč je dobré být na silnici dobře vidět?",
      "sk": "Prečo je dobré byť na ceste dobre vidieť?"
    },
    "odpovedi": [
      {
        "cs": "Aby tě řidiči včas viděli",
        "sk": "Aby ťa vodiči včas videli"
      },
      {
        "cs": "Aby si tě všimli kamarádi",
        "sk": "Aby si ťa všimli kamaráti"
      },
      {
        "cs": "Není to důležité",
        "sk": "Nie je to dôležité"
      }
    ],
    "spravna": 0,
    "vysvetleni": {
      "cs": "Světlé oblečení a odrazky pomáhají řidičům tě včas vidět, hlavně za šera.",
      "sk": "Svetlé oblečenie a odrazky pomáhajú vodičom ťa včas vidieť, najmä za šera."
    }
  },
  {
    "id": "ztraceni-13",
    "svet": "ztraceni",
    "otazka": {
      "cs": "Ztratil ses v obchodě a nevidíš rodiče. Co uděláš?",
      "sk": "Stratil si sa v obchode a nevidíš rodičov. Čo urobíš?"
    },
    "odpovedi": [
      {
        "cs": "Odejdu ven hledat auto",
        "sk": "Odídem von hľadať auto"
      },
      {
        "cs": "Zůstanu na místě a požádám prodavače o pomoc",
        "sk": "Zostanem na mieste a požiadam predavača o pomoc"
      },
      {
        "cs": "Schovám se",
        "sk": "Schovám sa"
      }
    ],
    "spravna": 1,
    "vysvetleni": {
      "cs": "Zůstaň na místě a řekni dospělému, který tam pracuje, že hledáš rodiče.",
      "sk": "Zostaň na mieste a povedz dospelému, ktorý tam pracuje, že hľadáš rodičov."
    }
  },
  {
    "id": "ztraceni-14",
    "svet": "ztraceni",
    "otazka": {
      "cs": "Které číslo zavoláš, když potřebuješ rychle pomoc?",
      "sk": "Ktoré číslo zavoláš, keď potrebuješ rýchlo pomoc?"
    },
    "odpovedi": [
      {
        "cs": "112",
        "sk": "112"
      },
      {
        "cs": "123",
        "sk": "123"
      },
      {
        "cs": "999",
        "sk": "999"
      }
    ],
    "spravna": 0,
    "vysvetleni": {
      "cs": "112 je tísňové číslo v celé Evropě. Zavolej jen, když pomoc opravdu potřebuješ.",
      "sk": "112 je tiesňové číslo v celej Európe. Zavolaj len, keď pomoc naozaj potrebuješ."
    }
  },
  {
    "id": "ztraceni-15",
    "svet": "ztraceni",
    "otazka": {
      "cs": "Cizí člověk ti nabízí svezení autem. Co uděláš?",
      "sk": "Cudzí človek ti ponúka odvoz autom. Čo urobíš?"
    },
    "odpovedi": [
      {
        "cs": "Nastoupím, je to rychlejší",
        "sk": "Nastúpim, je to rýchlejšie"
      },
      {
        "cs": "Odmítnu, odejdu a řeknu dospělému, kterému věřím",
        "sk": "Odmietnem, odídem a poviem dospelému, ktorému verím"
      },
      {
        "cs": "Počkám, jestli přijde kamarád",
        "sk": "Počkám, či príde kamarát"
      }
    ],
    "spravna": 1,
    "vysvetleni": {
      "cs": "S cizími lidmi nikam nechoď, ani když slibují něco hezkého.",
      "sk": "S cudzími ľuďmi nikam nechoď, ani keď sľubujú niečo pekné."
    }
  },
  {
    "id": "ztraceni-16",
    "svet": "ztraceni",
    "otazka": {
      "cs": "Co si máš pamatovat, kdybys se ztratil?",
      "sk": "Čo si máš pamätať, keby si sa stratil?"
    },
    "odpovedi": [
      {
        "cs": "Jméno a telefon rodičů",
        "sk": "Meno a telefón rodičov"
      },
      {
        "cs": "Jméno oblíbené hry",
        "sk": "Meno obľúbenej hry"
      },
      {
        "cs": "Nic, ono se to vyřeší",
        "sk": "Nič, ono sa to vyrieši"
      }
    ],
    "spravna": 0,
    "vysvetleni": {
      "cs": "Jméno rodičů a jejich telefon pomůže dospělým ti pomoci.",
      "sk": "Meno rodičov a ich telefón pomôže dospelým ti pomôcť."
    }
  },
  {
    "id": "ztraceni-17",
    "svet": "ztraceni",
    "otazka": {
      "cs": "V autobuse jsi přejel svou zastávku. Co uděláš?",
      "sk": "V autobuse si prešiel svoju zastávku. Čo urobíš?"
    },
    "odpovedi": [
      {
        "cs": "Vystoupím a běžím zpět po silnici",
        "sk": "Vystúpim a bežím späť po ceste"
      },
      {
        "cs": "Řeknu řidiči a vystoupím na další zastávce",
        "sk": "Poviem vodičovi a vystúpim na ďalšej zastávke"
      },
      {
        "cs": "Zůstanu sedět a nic neřeknu",
        "sk": "Zostanem sedieť a nič nepoviem"
      }
    ],
    "spravna": 1,
    "vysvetleni": {
      "cs": "Řidič ti poradí. Zůstaň v klidu a na bezpečném místě.",
      "sk": "Vodič ti poradí. Zostaň v pokoji a na bezpečnom mieste."
    }
  },
  {
    "id": "ztraceni-18",
    "svet": "ztraceni",
    "otazka": {
      "cs": "Když se ztratíš venku, komu řekneš o pomoc nejdřív?",
      "sk": "Keď sa stratíš vonku, komu povieš o pomoc najskôr?"
    },
    "odpovedi": [
      {
        "cs": "Dospělému s dětmi, prodavači nebo policistovi",
        "sk": "Dospelému s deťmi, predavačovi alebo policajtovi"
      },
      {
        "cs": "Komukoli, kdo jde kolem",
        "sk": "Komukoľvek, kto ide okolo"
      },
      {
        "cs": "Nikomu",
        "sk": "Nikomu"
      }
    ],
    "spravna": 0,
    "vysvetleni": {
      "cs": "Vyber si dospělého, který tam pracuje, nebo rodiče s dětmi.",
      "sk": "Vyber si dospelého, ktorý tam pracuje, alebo rodiča s deťmi."
    }
  }
];
export function ulohySveta(svet){ return ULOHY.filter(u=>u.svet===svet); }
