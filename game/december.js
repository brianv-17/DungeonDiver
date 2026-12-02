const bank = (category, prompt, answers, fact) => ({ category, prompt, answers: answers.split(';'), fact });

export const decemberBanks = {
  bones: bank('Anatomy', 'Name an individual bone or a named group of bones in the human body.',
    'Calcaneus|Heel bone;Carpals;Clavicle|Collarbone;Coccyx|Tailbone;Femur|Thighbone;Fibula;Frontal bone;Humerus;Hyoid;Ilium;Incus|Anvil;Ischium;Malleus|Hammer;Mandible|Lower jawbone;Maxilla|Upper jawbone;Metacarpals;Metatarsals;Nasal bone;Occipital bone;Patella|Kneecap;Phalanges;Pubis;Radius;Ribs;Sacrum;Scapula|Shoulder blade;Stapes|Stirrup;Sternum|Breastbone;Talus;Tarsals;Temporal bone;Tibia|Shinbone;Ulna;Vertebrae;Vomer;Zygomatic bone|Cheekbone',
    'The stapes in the middle ear is only a few millimeters long.'),
  joints: bank('Anatomy', 'Name a joint in the human body.',
    'Ankle;Carpometacarpal joint|CMC joint;Elbow;Hip;Jaw joint|TMJ|Temporomandibular joint;Knee;Knuckle|Metacarpophalangeal joint|MCP joint;Neck joint|Atlantoaxial joint;Proximal interphalangeal joint|PIP joint;Distal interphalangeal joint|DIP joint;Sacroiliac joint|SI joint;Shoulder|Glenohumeral joint;Acromioclavicular joint|AC joint;Sternoclavicular joint|SC joint;Wrist|Radiocarpal joint;Midtarsal joint;Subtalar joint;Pubic symphysis;Costovertebral joint;Metatarsophalangeal joint|MTP joint',
    'Your jaw joint both hinges and slides when you open your mouth.'),
  languages: bank('World Languages', 'Name a language spoken by people today.',
    'Afrikaans;Albanian;Amharic;Arabic;Armenian;Azerbaijani;Basque;Bengali|Bangla;Bosnian;Bulgarian;Burmese;Catalan;Cebuano;Croatian;Czech;Danish;Dutch;English;Estonian;Farsi|Persian;Finnish;French;Georgian;German;Greek;Gujarati;Hausa;Hebrew;Hindi;Hungarian;Icelandic;Indonesian;Irish|Irish Gaelic;Italian;Japanese;Javanese;Kannada;Kazakh;Khmer;Korean;Lao;Latvian;Lithuanian;Macedonian;Malay;Malayalam;Mandarin;Māori;Marathi;Mongolian;Nepali;Norwegian;Pashto;Polish;Portuguese;Punjabi;Quechua;Romanian;Russian;Serbian;Sinhala;Slovak;Slovene|Slovenian;Somali;Spanish;Swahili;Swedish;Tagalog;Tamil;Telugu;Thai;Turkish;Ukrainian;Urdu;Uzbek;Vietnamese;Welsh;Xhosa;Yiddish;Yoruba;Zulu',
    'A writing system and a language are different things. Several languages use the Latin alphabet.'),
  cheeses: bank('Food & Drink', 'Name a type of cheese.',
    'American cheese;Asiago;Blue cheese;Brie;Burrata;Camembert;Cheddar;Cheshire;Colby;Cotija;Cream cheese;Edam;Emmental;Feta;Fontina;Gorgonzola;Gouda;Gruyère;Halloumi;Havarti;Jarlsberg;Leicester|Red Leicester;Manchego;Mascarpone;Monterey Jack;Mozzarella;Muenster;Paneer;Parmesan|Parmigiano Reggiano;Pecorino;Provolone;Queso fresco;Ricotta;Roquefort;Stilton;Taleggio;Wensleydale',
    'Burrata has a mozzarella shell around a soft center of cream and curds.'),
  citrus: bank('Botany', 'Name a citrus fruit or a named citrus hybrid.',
    'Bergamot;Bitter orange|Seville orange;Blood orange;Calamansi;Citron;Clementine;Finger lime;Grapefruit;Key lime;Kumquat;Lemon;Lime;Mandarin;Meyer lemon;Navel orange;Orange;Pomelo;Satsuma;Sweet lime;Tangelo;Tangerine;Ugli fruit;Yuzu',
    'Many cultivated citrus fruits descend from a small group of ancestral citrus species.'),
  reptiles: bank('Wildlife', 'Name a reptile that lives today.',
    'Adder;Alligator;Anaconda;Anole;Basilisk;Boa;Box turtle;Chameleon;Cobra;Copperhead;Crocodile;Diamondback rattlesnake;Gecko;Gharial;Gila monster;Glass lizard;Green sea turtle;Iguana;Komodo dragon;Leatherback turtle;Monitor lizard;Python;Rattlesnake;Skink;Snapping turtle;Softshell turtle;Taipan;Terrapin;Tortoise;Tuatara;Viper;Water moccasin|Cottonmouth',
    'The tuatara belongs to an ancient reptile lineage distinct from lizards.'),
  freshwater: bank('Wildlife', 'Name a fish that spends at least part of its life in fresh water.',
    'Arapaima;Archerfish;Bass;Betta;Bluegill;Bowfin;Brook trout;Brown trout;Carp;Catfish;Cichlid;Crappie;Dace;Eel;Gar;Goldfish;Grayling;Guppy;Koi;Lamprey;Minnow;Molly;Muskellunge|Musky;Northern pike;Paddlefish;Perch;Piranha;Rainbow trout;Salmon;Shad;Sturgeon;Tench;Tilapia;Trout;Walleye;Zander',
    'Many salmon hatch in fresh water and return there to spawn after feeding in the ocean.'),
  dogBreeds: bank('Pets', 'Name a dog breed.',
    'Afghan hound;Akita;Alaskan malamute;Australian shepherd;Basenji;Basset hound;Beagle;Bernese mountain dog;Bichon frise;Bloodhound;Border collie;Borzoi;Boston terrier;Boxer;Bulldog;Cane corso;Cavalier King Charles spaniel;Chihuahua;Chow chow;Cocker spaniel;Dachshund;Dalmatian;Doberman pinscher|Doberman;French bulldog;German shepherd;Golden retriever;Great Dane;Greyhound;Irish setter;Jack Russell terrier;Labrador retriever|Labrador;Lhasa apso;Maltese;Newfoundland;Papillon;Pekingese;Pomeranian;Poodle;Pug;Rottweiler;Samoyed;Shiba inu;Shih tzu;Siberian husky;Weimaraner;Whippet;Yorkshire terrier|Yorkie',
    'A beagle’s long ears help channel scents toward its nose when it tracks.'),
  astronomyMissions: bank('Spaceflight', 'Name a real spacecraft, space station, or space mission.',
    'Apollo 11;Artemis I;Cassini;Chandrayaan 3;Curiosity;DART;Dawn;Dragon;Galileo;Gemini;Hayabusa;Herschel Space Observatory;Hubble Space Telescope|Hubble;InSight;International Space Station|ISS;James Webb Space Telescope|JWST;Juno;Kepler Space Telescope|Kepler;Luna 2;Mars Express;Mariner 4;MESSENGER;Mir;New Horizons;Opportunity;Orion;OSIRIS-REx;Parker Solar Probe;Perseverance;Pioneer 10;Rosetta;Skylab;Soyuz;Spirit;Sputnik 1;Tiangong;Venera 7;Viking 1;Voyager',
    'Voyager 2 is the only spacecraft to have visited both Uranus and Neptune.'),
  moons: bank('Astronomy', 'Name a natural satellite in our solar system.',
    'Adrastea;Ariel;Callisto;Charon;Deimos;Dione;Enceladus;Europa;Ganymede;Hyperion;Iapetus;Io;Janus;Larissa;Luna|Moon;Mimas;Miranda;Nereid;Oberon;Pan;Phobos;Phoebe;Proteus;Rhea;Tethys;Titan;Titania;Triton;Umbriel',
    'Enceladus vents jets of water vapor and icy particles from its south polar region.'),
  constellations: bank('Astronomy', 'Name an officially recognized constellation.',
    'Andromeda;Aquarius;Aquila;Aries;Auriga;Boötes;Cancer;Canis Major;Canis Minor;Capricornus|Capricorn;Carina;Cassiopeia;Centaurus;Cepheus;Cetus;Corona Borealis;Crux|Southern Cross;Cygnus;Delphinus;Draco;Gemini;Hercules;Hydra;Leo;Libra;Lyra;Monoceros;Ophiuchus;Orion;Pegasus;Perseus;Pisces;Sagittarius;Scorpius|Scorpio;Taurus;Triangulum;Ursa Major;Ursa Minor;Vela;Virgo',
    'The Big Dipper is an asterism within Ursa Major.'),
  americanCapitals: bank('Geography', 'Name the capital city of an independent country in the Americas.',
    'Asunción;Basseterre;Belmopan;Bogotá;Brasília;Bridgetown;Buenos Aires;Caracas;Castries;Georgetown;Guatemala City;Havana;Kingston;Kingstown;Lima;Managua;Mexico City;Montevideo;Nassau;Ottawa;Panama City;Paramaribo;Port-au-Prince;Port of Spain;Quito;Roseau;Saint George’s|St George’s;Saint John’s|St John’s;San José;San Salvador;Santiago;Santo Domingo;Sucre;Tegucigalpa;Washington DC|Washington',
    'Brasília became Brazil’s capital in 1960.'),
  asianCapitals: bank('Geography', 'Name a capital city or seat of government in Asia.',
    'Abu Dhabi;Amman;Ankara;Ashgabat;Astana;Baghdad;Baku;Bandar Seri Begawan;Bangkok;Beijing;Beirut;Bishkek;Colombo;Damascus;Dhaka;Dili;Doha;Dushanbe;Hanoi;Islamabad;Jakarta;Jerusalem;Kabul;Kathmandu;Kuala Lumpur;Kuwait City;Male;Manama;Manila;Muscat;Naypyidaw;New Delhi;Nicosia;Phnom Penh;Putrajaya;Pyongyang;Ramallah;Riyadh;Sanaa;Seoul;Singapore;Sri Jayawardenepura Kotte|Kotte;Taipei;Tashkent;Tbilisi;Tehran;Thimphu;Tokyo;Ulaanbaatar;Vientiane;Yerevan',
    'Bangkok has a much longer ceremonial name in Thai.'),
  africanCapitals: bank('Geography', 'Name the capital city of a country in Africa.',
    'Abuja;Accra;Addis Ababa;Algiers;Antananarivo;Asmara;Bamako;Bangui;Banjul;Bissau;Bloemfontein;Brazzaville;Cairo;Cape Town;Ciudad de la Paz;Conakry;Dakar;Djibouti;Dodoma;Freetown;Gaborone;Gitega;Harare;Juba;Kampala;Khartoum;Kigali;Kinshasa;Libreville;Lilongwe;Lobamba;Lomé;Luanda;Lusaka;Maputo;Maseru;Mbabane;Mogadishu;Monrovia;Moroni;Nairobi;N’Djamena;Niamey;Nouakchott;Ouagadougou;Port Louis;Porto-Novo;Praia;Pretoria;Rabat;São Tomé;Tripoli;Tunis;Victoria;Windhoek;Yamoussoukro;Yaoundé',
    'South Africa divides capital functions among Pretoria, Cape Town, and Bloemfontein.'),
  rivers: bank('Geography', 'Name a river anywhere on Earth.',
    'Amazon;Amur;Brahmaputra;Colorado;Congo;Danube;Dnieper;Don;Elbe;Euphrates;Ganges;Hudson;Indus;Jordan;Lena;Loire;Mackenzie;Mekong;Mississippi;Missouri;Murray;Niger;Nile;Ob;Oder;Orinoco;Paraná;Po;Rhine;Rhône;Rio Grande;Saint Lawrence|St Lawrence;Seine;Tagus;Thames;Tiber;Tigris;Ural;Vistula;Volga;Yangtze;Yellow River|Huang He;Yukon;Zambezi',
    'The Danube flows through or along the borders of ten countries.'),
  lakes: bank('Geography', 'Name a natural lake or an inland sea.',
    'Aral Sea;Caspian Sea;Dead Sea;Great Bear Lake;Great Salt Lake;Great Slave Lake;Lake Albert;Lake Baikal|Baikal;Lake Chad;Lake Como;Lake Erie|Erie;Lake Eyre|Kati Thanda;Lake Garda;Lake Geneva;Lake Huron|Huron;Lake Issyk-Kul|Issyk-Kul;Lake Kivu;Lake Ladoga;Lake Malawi|Lake Nyasa;Lake Michigan|Michigan;Lake Natron;Lake Onega;Lake Ontario|Ontario;Lake Superior|Superior;Lake Tahoe|Tahoe;Lake Tanganyika|Tanganyika;Lake Titicaca|Titicaca;Lake Turkana;Lake Victoria|Victoria;Lake Vostok;Lake Winnipeg;Loch Lomond;Loch Ness',
    'Lake Baikal is the world’s deepest lake.'),
  mountains: bank('Geography', 'Name a mountain or mountain range.',
    'Alps;Andes;Annapurna;Appalachian Mountains|Appalachians;Atlas Mountains|Atlas;Ben Nevis;Carpathian Mountains|Carpathians;Caucasus;Denali|Mount McKinley;Dolomites;Everest|Mount Everest;Fuji|Mount Fuji;Himalayas;K2;Karakoram;Kilimanjaro|Mount Kilimanjaro;Mauna Kea;Mauna Loa;Matterhorn;Mont Blanc;Mount Elbrus|Elbrus;Mount Kenya;Olympus|Mount Olympus;Pyrenees;Rocky Mountains|Rockies;Sierra Nevada;Table Mountain;Tian Shan;Ural Mountains|Urals;Vesuvius|Mount Vesuvius',
    'Measured from the ocean floor to its summit, Mauna Kea is taller than Everest is above sea level.'),
  dances: bank('Dance', 'Name a style of dance.',
    'Ballet;Bolero;Breakdancing|Breaking;Bhangra;Cha-cha;Charleston;Contemporary dance;Country line dance|Line dance;Flamenco;Foxtrot;Hip-hop dance|Hip hop;Irish stepdance;Jazz dance;Jive;Kathak;Lindy hop;Mambo;Merengue;Modern dance;Paso doble;Polka;Quickstep;Rumba;Salsa;Samba;Square dance;Swing;Tango;Tap dance|Tap;Waltz',
    'The Lindy hop grew out of Harlem’s dance scene in the late 1920s and 1930s.'),
  instrumentsWind: bank('Music', 'Name a wind instrument, including free-reed instruments.',
    'Accordion;Alphorn;Bagpipes;Bass clarinet;Bassoon;Bass trumpet;Bugle;Clarinet;Concertina;Contrabassoon;Cornet;Didgeridoo;English horn|Cor anglais;Euphonium;Fife;Flugelhorn;Flute;French horn;Harmonica;Melodica;Oboe;Ocarina;Pan flute|Panpipes;Piccolo;Pipe organ;Recorder;Saxophone|Sax;Shakuhachi;Sousaphone;Trombone;Trumpet;Tuba;Whistle',
    'A brass instrument gets its initial vibration from the player’s lips.'),
  art: bank('Art', 'Name a visual art technique or medium.',
    'Acrylic painting;Airbrush;Assemblage;Batik;Ceramics;Charcoal drawing|Charcoal;Collage;Colored pencil;Digital painting;Encaustic;Engraving;Etching;Fresco;Gouache;Ink wash;Linocut;Lithography;Mosaic;Oil painting;Origami;Pastel;Pen and ink;Photography;Printmaking;Screen printing|Silkscreen;Sculpture;Stained glass;Tempera;Watercolor|Watercolour;Woodcut',
    'In fresco painting, pigment applied to wet plaster becomes part of the wall surface as it dries.'),
  desserts: bank('Food & Drink', 'Name a dessert or sweet baked dish.',
    'Apple pie;Baklava;Banoffee pie;Bingsu;Bread pudding;Brownie;Cannoli;Cheesecake;Churros;Cobbler;Crème brûlée;Custard;Doughnut|Donut;Éclair;Flan;Gelato;Gulab jamun;Ice cream;Jelly;Macaron;Madeleine;Mochi ice cream;Mousse;Panna cotta;Pavlova;Profiterole;Rice pudding;Sorbet;Sticky toffee pudding;Strudel;Tart;Tiramisu;Trifle;Tres leches cake;Waffle',
    'Macarons and macaroons are different sweets. A macaron typically has two almond meringue shells.'),
  breads: bank('Food & Drink', 'Name a type of bread or flatbread.',
    'Baguette;Bagel;Bannock;Brioche;Challah;Chapati;Ciabatta;Cornbread;Crumpet;English muffin;Focaccia;Injera;Lavash;Matzah|Matzo;Naan;Pandesal;Paratha;Pita;Pumpernickel;Roti;Rye bread;Scone;Soda bread;Sourdough;Tortilla;White bread;Whole wheat bread;Zopf',
    'Injera develops its spongy texture from bubbles in fermented batter.'),
  vegetables: bank('Food & Drink', 'Name a vegetable in everyday cooking.',
    'Artichoke;Arugula|Rocket;Asparagus;Aubergine|Eggplant;Beetroot|Beet;Bell pepper;Bok choy;Broccoli;Brussels sprouts;Cabbage;Carrot;Cauliflower;Celery;Chard;Chicory;Collard greens;Courgette|Zucchini;Cucumber;Daikon;Endive;Fennel;Garlic;Green bean;Kale;Kohlrabi;Leek;Lettuce;Okra;Onion;Parsnip;Pea;Potato;Pumpkin;Radish;Rutabaga|Swede;Shallot;Spinach;Sweet potato;Tomato;Turnip;Watercress;Yam',
    'Broccoli, cauliflower, and kale were bred from the same species of wild brassica.'),
  transport: bank('Transport', 'Name a vehicle used to carry people or cargo.',
    'Airplane|Aeroplane;Ambulance;Bicycle|Bike;Boat;Bus;Cable car;Canoe;Car;Catamaran;Ferry;Forklift;Funicular;Glider;Gondola;Hang glider;Helicopter;Hovercraft;Kayak;Limousine;Locomotive;Minibus;Motorcycle;Rickshaw;Rocket;Sailboat;Scooter;Ship;Snowmobile;Submarine;Taxi;Tractor;Train;Tram|Streetcar;Trolleybus;Truck|Lorry;Van;Yacht;Zeppelin',
    'A hovercraft rides on a cushion of air that helps it cross water and land.'),
  materials: bank('Engineering', 'Name a material commonly used to construct buildings.',
    'Adobe;Aluminium|Aluminum;Asphalt;Bamboo;Basalt;Brick;Cement;Clay;Concrete;Copper;Cork;Drywall;Fiberglass;Glass;Granite;Gravel;Gypsum;Iron;Limestone;Marble;Mortar;Plaster;Plywood;Sand;Sandstone;Slate;Steel;Stone;Straw;Terracotta;Timber|Wood;Vinyl;Zinc',
    'Cement is an ingredient in concrete. The finished concrete also contains aggregates and water.'),
  plants: bank('Botany', 'Name a flowering plant commonly grown for its blooms.',
    'Aster;Azalea;Begonia;Camellia;Carnation;Chrysanthemum;Clematis;Crocus;Daffodil;Dahlia;Daisy;Delphinium;Foxglove;Fuchsia;Gardenia;Geranium;Gladiolus;Hibiscus;Hollyhock;Hydrangea;Iris;Jasmine;Lavender;Lilac;Lily;Lupin;Marigold;Nasturtium;Orchid;Pansy;Peony;Petunia;Poppy;Primrose;Rhododendron;Rose;Snapdragon;Sunflower;Sweet pea;Tulip;Verbena;Viola;Wisteria;Zinnia',
    'A sunflower head is made up of many individual florets.'),
  fungus: bank('Fungi', 'Name a mushroom or a named type of edible mushroom.',
    'Beech mushroom|Shimeji;Black trumpet;Button mushroom;Chanterelle;Chicken of the woods;Cremini;Enoki;Fairy ring mushroom;Field mushroom;Hedgehog mushroom;King oyster mushroom;Lion’s mane;Maitake|Hen of the woods;Milk cap;Morel;Oyster mushroom;Porcini;Portobello;Puffball;Reishi;Shiitake;Shaggy mane;Truffle;Turkey tail;Wood ear mushroom',
    'A mushroom is the fruiting body of a fungus. The rest can grow as a network called mycelium.'),
  boardGames: bank('Games', 'Name a tabletop game played with a board, dice, or tiles.',
    'Backgammon;Battleship;Betrayal at House on the Hill;Boggle;Catan|Settlers of Catan;Checkers|Draughts;Chess;Clue|Cluedo;Connect Four;Diplomacy;Dominoes;Go;Guess Who;Hive;Ludo;Mahjong;Mancala;Monopoly;Mouse Trap;Othello|Reversi;Pandemic;Parchisi;Risk;Scrabble;Snakes and Ladders|Chutes and Ladders;Stratego;Ticket to Ride;Trivial Pursuit;Yahtzee',
    'Go is usually played on a grid of 19 by 19 lines. Beginners often practice on smaller boards.'),
  clouds: bank('Weather', 'Name a type of cloud or a named cloud formation.',
    'Altocumulus;Altostratus;Cirrocumulus;Cirrostratus;Cirrus;Cumulonimbus;Cumulus;Fog;Lenticular cloud;Mammatus;Morning glory cloud;Nacreous cloud;Nimbostratus;Noctilucent cloud;Pileus;Roll cloud;Shelf cloud;Stratocumulus;Stratus;Wall cloud',
    'Noctilucent clouds form high enough to catch sunlight after the ground below has gone dark.'),
  marineMammals: bank('Ocean Life', 'Name a mammal that spends much of its life in the ocean.',
    'Beluga;Blue whale;Bottlenose dolphin;Common dolphin;Dugong;Elephant seal;Fin whale;Fur seal;Gray whale;Harbor seal;Harp seal;Humpback whale;Irrawaddy dolphin;Leopard seal;Manatee;Minke whale;Monk seal;Narwhal;Orca|Killer whale;Pilot whale;Porpoise;Right whale;Ringed seal;Sea lion;Sea otter;Sperm whale;Spinner dolphin;Vaquita;Walrus;Whale',
    'Sea otters sometimes anchor themselves in kelp to avoid drifting while they rest.'),
};

// Each row is one mission, beginning December 5. Put the opener first.
export const decemberSchedule = [
  'astronomyMissions clouds vegetables plants moons art instrumentsWind bones', // December 5
  'joints constellations asianCapitals freshwater languages desserts shapes fungus', // December 6
  'reptiles transport rivers grains dogBreeds marineMammals materials boardGames', // December 7
  'americanCapitals breads citrus dances birds weather sports space', // December 8
  'cheeses africanCapitals plants bones instrumentsWind clouds astronomyMissions insects', // December 9
  'moons lakes freshwater fruit languages joints fungus shapes', // December 10
  'art grains reptiles rivers boardGames constellations materials transport', // December 11
  'mountains breads dances marineMammals citrus elements weather birds', // December 12
  'vegetables africanCapitals clouds trees bones sports space astronomyMissions', // December 13
  'dogBreeds americanCapitals herbs instrumentsWind fungus gems sea land', // December 14
  'languages lakes desserts instruments insects colors transport moons', // December 15
  'boardGames cheeses mountains reptiles joints art dances constellations', // December 16
  'freshwater asianCapitals breads materials shapes plants marineMammals sports', // December 17
  'bones africanCapitals vegetables dogBreeds citrus land clouds gems', // December 18
  'lakes fruit transport space weather elements astronomyMissions colors', // December 19
  'desserts rivers reptiles languages joints boardGames fungus dances', // December 20
  'instrumentsWind countries herbs shapes art constellations trees insects', // December 21
  'clouds mountains cheeses materials plants moons dogBreeds marineMammals', // December 22
  'asianCapitals grains birds sea instruments astronomyMissions weather colors', // December 23
  'transport americanCapitals vegetables freshwater space sports boardGames languages', // December 24
  'citrus rivers fruit reptiles shapes elements constellations bones', // December 25
  'marineMammals mountains breads dogBreeds gems plants instrumentsWind insects', // December 26
  'materials countries herbs moons birds instruments art trees', // December 27
  'fungus asianCapitals desserts dances joints sea freshwater languages', // December 28
  'constellations cheeses lakes land citrus astronomyMissions elements bones', // December 29
  'breads americanCapitals instrumentsWind insects colors shapes dogBreeds boardGames', // December 30
  'africanCapitals grains instruments plants space gems reptiles transport', // December 31
];
