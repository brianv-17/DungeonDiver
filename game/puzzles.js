import { decemberBanks, decemberSchedule } from './december.js';

const question = (category, prompt, answers, fact) => ({
  category, prompt, answers: answers.split(';'), ...(fact ? { fact } : {}),
});

const planets = question('Astronomy', 'Name a planet in our solar system.',
  'Mercury;Venus;Earth;Mars;Jupiter;Saturn;Uranus;Neptune',
  'A year on Mercury lasts only 88 Earth days.');
const instruments = question('Music', 'Name a musical instrument.',
  'Accordion;Alphorn;Bassoon;Cello;Clarinet;Didgeridoo;Drum;Erhu;Electric guitar;Flute;French horn;Gong;Guitar;Harmonica;Harp;Lute;Mandolin;Oboe;Organ;Piano;Rebab;Recorder;Saxophone|Sax;Sitar;Synthesizer|Synth;Tambourine;Trombone;Trumpet;Tuba;Ukulele|Uke;Viola;Violin;Xylophone;Zither',
  'An erhu has two strings, with the bow hair running between them.');
const fruit = question('Food & Drink', 'Name a fruit you might find in a market.',
  'Apple;Apricot;Banana;Blackberry;Cherry;Cranberry;Date;Dragon fruit;Elderberry;Fig;Grape;Grapefruit;Guava;Honeydew;Jackfruit;Jujube;Kiwifruit|Kiwi;Lemon;Lime;Lychee;Mango;Mulberry;Nectarine;Orange;Papaya;Peach;Pear;Pineapple;Plum;Pomegranate;Quince;Raspberry;Redcurrant;Star fruit|Carambola;Strawberry;Tangerine;Ugli fruit;Watermelon;Yuzu',
  'A pineapple forms when many individual fruits fuse together.');
const land = question('Wildlife', 'Name a land mammal.',
  'Aardvark;Antelope;Armadillo;Badger;Bear;Camel;Capybara;Cheetah;Deer;Donkey;Elephant;Elk;Ferret;Fox;Giraffe;Gorilla;Hare;Hedgehog;Hyena;Ibex;Jaguar;Kangaroo;Koala;Lion;Llama;Meerkat;Moose;Numbat;Ocelot;Opossum;Panda;Pangolin;Quokka;Rabbit;Raccoon;Rhino|Rhinoceros;Sloth;Tapir;Tiger;Vicuña;Wallaby;Wombat;Yak;Zebra',
  'A yak has a dense undercoat beneath its long outer hair.');
const elements = question('Science', 'Name a chemical element.',
  'Aluminium|Aluminum;Argon;Boron;Bromine;Calcium;Carbon;Chlorine;Copper;Dubnium;Einsteinium;Erbium;Fluorine;Gallium;Gold;Helium;Hydrogen;Indium;Iodine;Iron;Krypton;Lead;Lithium;Magnesium;Mercury;Neon;Nickel;Nitrogen;Oganesson;Oxygen;Phosphorus;Platinum;Potassium;Radon;Rubidium;Silicon;Silver;Sodium;Sulfur|Sulphur;Tellurium;Tin;Titanium;Uranium;Vanadium;Xenon;Yttrium;Zinc',
  'Krypton takes its name from a Greek word meaning hidden.');
const countryBanks = [
  // Africa
  'Algeria;Angola;Benin;Botswana;Burkina Faso;Burundi;Cabo Verde|Cape Verde;Cameroon;Central African Republic|CAR;Chad;Comoros;Congo|Republic of the Congo|Congo Brazzaville;Côte d’Ivoire|Ivory Coast;Democratic Republic of the Congo|DR Congo|DRC|Congo Kinshasa;Djibouti;Egypt;Equatorial Guinea;Eritrea;Eswatini|Swaziland;Ethiopia;Gabon;Gambia|The Gambia;Ghana;Guinea;Guinea-Bissau;Kenya;Lesotho;Liberia;Libya;Madagascar;Malawi;Mali;Mauritania;Mauritius;Morocco;Mozambique;Namibia;Niger;Nigeria;Rwanda;São Tomé and Príncipe;Senegal;Seychelles;Sierra Leone;Somalia;South Africa;South Sudan;Sudan;Tanzania;Togo;Tunisia;Uganda;Zambia;Zimbabwe',
  // The Americas
  'Antigua and Barbuda;Argentina;Bahamas|The Bahamas;Barbados;Belize;Bolivia;Brazil;Canada;Chile;Colombia;Costa Rica;Cuba;Dominica;Dominican Republic;Ecuador;El Salvador;Grenada;Guatemala;Guyana;Haiti;Honduras;Jamaica;Mexico;Nicaragua;Panama;Paraguay;Peru;Saint Kitts and Nevis|St Kitts and Nevis;Saint Lucia|St Lucia;Saint Vincent and the Grenadines|St Vincent and the Grenadines;Suriname;Trinidad and Tobago;United States|US|USA|United States of America;Uruguay;Venezuela',
  // Asia
  'Afghanistan;Armenia;Azerbaijan;Bahrain;Bangladesh;Bhutan;Brunei;Cambodia;China;Cyprus;Georgia;India;Indonesia;Iran;Iraq;Israel;Japan;Jordan;Kazakhstan;Kuwait;Kyrgyzstan;Laos;Lebanon;Malaysia;Maldives;Mongolia;Myanmar|Burma;Nepal;North Korea|DPRK;Oman;Pakistan;Palestine|State of Palestine;Philippines|The Philippines;Qatar;Saudi Arabia;Singapore;South Korea|Republic of Korea;Sri Lanka;Syria;Tajikistan;Thailand;Timor-Leste|East Timor;Turkey|Türkiye;Turkmenistan;United Arab Emirates|UAE;Uzbekistan;Vietnam;Yemen',
  // Europe
  'Albania;Andorra;Austria;Belarus;Belgium;Bosnia and Herzegovina;Bulgaria;Croatia;Czechia|Czech Republic;Denmark;Estonia;Finland;France;Germany;Greece;Hungary;Iceland;Ireland;Italy;Latvia;Liechtenstein;Lithuania;Luxembourg;Malta;Moldova;Monaco;Montenegro;Netherlands|The Netherlands;North Macedonia;Norway;Poland;Portugal;Romania;Russia|Russian Federation;San Marino;Serbia;Slovakia;Slovenia;Spain;Sweden;Switzerland;Ukraine;United Kingdom|UK;Vatican City|Holy See',
];
const countries = question('Geography', 'Name a country in Africa, Asia, Europe, or the Americas.',
  countryBanks.join(';'),
  'Nepal’s flag is the only national flag made from two stacked pennants.');
const sea = question('Ocean Life', 'Name an animal that lives in the ocean.',
  'Abalone;Anchovy;Barracuda;Beluga;Clam;Cod;Crab;Dolphin;Eel;Flounder;Grouper;Haddock;Herring;Icefish;Jellyfish;Krill;Limpet;Lingcod;Lobster;Mackerel;Manatee;Narwhal;Octopus;Oyster;Prawn;Ray;Salmon;Sardine;Sea anemone;Sea cucumber;Seahorse;Sea lion;Sea urchin;Seal;Shark;Shrimp;Squid;Starfish|Sea star;Swordfish;Tuna;Walrus;Whale',
  'An octopus has three hearts.');
const colors = question('Design', 'Name a color or a commonly named shade.',
  'Amber;Apricot;Azure;Beige;Black;Blue;Burgundy;Cerulean;Coral;Crimson;Cyan;Denim;Emerald;Fuchsia;Gold;Gray|Grey;Green;Honey;Indigo;Ivory;Jade;Khaki;Lavender;Lilac;Lime;Magenta;Maroon;Navy;Ochre|Ocher;Olive;Orange;Peach;Pink;Plum;Purple;Red;Rose;Saffron;Salmon;Scarlet;Silver;Tan;Teal;Turquoise;Umber;Violet;White;Yellow',
  'Tyrian purple dye was historically produced from marine snails.');
const trees = question('Botany', 'Name a kind of tree.',
  'Acacia;Alder;Apple;Ash;Aspen;Baobab;Beech;Birch;Cedar;Cypress;Dogwood;Elm;Eucalyptus;Fig;Fir;Ginkgo;Hawthorn;Hazel;Hickory;Ironwood;Jacaranda;Juniper;Kapok;Larch;Linden;Magnolia;Maple;Oak;Olive;Palm;Pear;Pine;Poplar;Redwood;Sequoia;Spruce;Sycamore;Tamarind;Teak;Walnut;Willow;Yew',
  'Ginkgo leaves have a distinctive fan shape.');
const birds = question('Wildlife', 'Name a kind of bird.',
  'Albatross;Blackbird;Canary;Cardinal;Condor;Crow;Dove;Duck;Eagle;Emu;Falcon;Finch;Flamingo;Goose;Gull;Hawk;Heron;Ibis;Jay;Kingfisher;Kiwi;Lark;Loon;Magpie;Nightingale;Ostrich;Owl;Parrot;Peacock;Penguin;Pigeon;Puffin;Quail;Raven;Robin;Sparrow;Starling;Stork;Swan;Toucan;Turkey;Vulture;Woodpecker;Wren',
  'A puffin can hold several fish crosswise in its bill at once.');
const sports = question('Sports', 'Name a sport or a competitive athletic discipline.',
  'Archery;Badminton;Baseball;Basketball;Boxing;Canoeing;Cricket;Curling;Cycling;Diving;Equestrian jumping|Show jumping;Fencing;Football|Soccer;Golf;Gymnastics;Handball;Field hockey|Hockey;Ice hockey;Judo;Karate;Lacrosse;Motorsport;Netball;Orienteering;Polo;Rowing;Rugby;Sailing;Skating;Skiing;Snowboarding;Softball;Squash;Swimming;Taekwondo;Tennis;Ultrarunning;Volleyball;Water polo;Weightlifting;Wrestling;Yachting',
  'In curling, sweeping alters the friction between the ice and the stone.');
const gems = question('Earth Science', 'Name a gem or an ornamental stone.',
  'Agate;Alexandrite;Amber;Amethyst;Aquamarine;Beryl;Carnelian;Citrine;Diamond;Emerald;Garnet;Heliodor;Iolite;Jade;Jasper;Kyanite;Lapis lazuli|Lapis;Malachite;Moonstone;Nephrite;Obsidian;Onyx;Opal;Pearl;Peridot;Quartz;Ruby;Sapphire;Spinel;Tanzanite;Topaz;Tourmaline;Turquoise;Unakite;Zircon',
  'Ruby and sapphire are both varieties of the mineral corundum.');
const weather = question('Earth Science', 'Name a weather condition or atmospheric phenomenon.',
  'Aurora;Blizzard;Cyclone;Dew;Drizzle;Dust storm;Fog;Freezing rain;Frost;Graupel;Hail;Haze;Heat wave;Hurricane;Ice storm;Lightning;Mist;Monsoon;Rain;Rainbow;Sandstorm;Sleet;Snow;Snowstorm;Thunder;Thunderstorm;Tornado;Wind',
  'Lightning heats the surrounding air so quickly that it expands and produces thunder.');
const herbs = question('Food & Drink', 'Name a culinary herb or spice.',
  'Allspice;Anise;Basil;Bay leaf;Caraway;Cardamom;Cayenne;Chervil;Chives;Cilantro|Coriander leaf;Cinnamon;Clove;Cumin;Dill;Epazote;Fennel;Fenugreek;Ginger;Hyssop;Kaffir lime leaf|Makrut lime leaf;Lemongrass;Lovage;Mace;Marjoram;Mint;Mustard seed;Nutmeg;Oregano;Paprika;Parsley;Pepper;Rosemary;Saffron;Sage;Star anise;Sumac;Tarragon;Thyme;Turmeric;Urfa biber;Vanilla;Wasabi;Za’atar',
  'Saffron comes from the dried stigmas of a crocus flower.');
const insects = question('Wildlife', 'Name an insect.',
  'Ant;Aphid;Bee;Beetle;Butterfly;Cicada;Cockroach;Cricket;Damselfly;Dragonfly;Earwig;Firefly;Flea;Fly;Gnat;Grasshopper;Hornet;Katydid;Ladybug|Ladybird;Locust;Mantis|Praying mantis;Mayfly;Mosquito;Moth;Silverfish;Stick insect;Termite;Wasp;Weevil;Yellowjacket',
  'Dragonflies spend most of their lives underwater as nymphs.');
const grains = question('Food & Drink', 'Name an edible grain or a seed used like a grain.',
  'Amaranth;Barley;Buckwheat;Corn|Maize;Farro;Fonio;Millet;Oats;Quinoa;Rice;Rye;Sorghum;Spelt;Teff;Triticale;Wheat;Wild rice',
  'Despite its name, buckwheat is related to rhubarb.');
const shapes = question('Math', 'Name a kind of two-dimensional shape.',
  'Annulus;Circle;Crescent;Decagon;Ellipse|Oval;Heptagon;Hexagon;Kite;Nonagon;Octagon;Parallelogram;Pentagon;Quadrilateral;Rectangle;Rhombus;Semicircle;Square;Star;Trapezoid;Triangle',
  'An annulus is the region between two concentric circles.');
const space = question('Astronomy', 'Name an object or structure found in outer space.',
  'Asteroid;Binary star;Black hole;Comet;Dwarf planet;Exoplanet;Filament|Galaxy filament;Galaxy;Globular cluster;Kuiper belt object;Moon;Nebula;Neutron star;Planet;Pulsar;Quasar;Red giant;Star;Supernova remnant;Trans-Neptunian object|TNO;White dwarf',
  'A pulsar is a rotating neutron star that emits beams of radiation.');

const allBanks = {
  planets, instruments, fruit, land, elements, countries, sea, colors, birds, herbs,
  trees, sports, gems, space, weather, insects, grains, shapes, ...decemberBanks,
};

export const dailyPuzzles = [
  { date: '2026-12-02', number: 1, questions: [planets, instruments, fruit, land, elements, countries, sea, colors] },
  { date: '2026-12-03', number: 2, questions: [birds, herbs, trees, sports, gems, colors, land, space] },
  { date: '2026-12-04', number: 3, questions: [weather, sea, elements, insects, instruments, countries, trees, gems] },
  ...decemberSchedule.map((route, offset) => ({
    date: `2026-12-${String(5 + offset).padStart(2, '0')}`,
    number: 4 + offset,
    questions: route.split(' ').map(key => allBanks[key]),
  })),
];

export const practicePuzzle = {
  questions: [grains, colors, shapes, fruit, insects, trees, weather, space],
};
