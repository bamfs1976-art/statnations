// 2026 World Rugby Nations Championship and Nations Cup: every result, used by the
// Fixtures, Nations Championship and Nations Cup tabs. Complete to 29 November 2026.

export const NC_ROUNDS = [
  {round:"Round 1",date:"Sat 4 July",window:"July",played:true,matches:[
    {home:"New Zealand",away:"France",hs:34,as:32,venue:"One New Zealand Stadium, Christchurch"},
    {home:"Australia",away:"Ireland",hs:31,as:33,venue:"Allianz Stadium, Sydney"},
    {home:"Japan",away:"Italy",hs:27,as:10,venue:"Tokyo Chichibunomiya Stadium"},
    {home:"Fiji",away:"Wales",hs:24,as:39,venue:"Cardiff City Stadium, Cardiff"},
    {home:"South Africa",away:"England",hs:45,as:21,venue:"Ellis Park, Johannesburg"},
    {home:"Argentina",away:"Scotland",hs:38,as:47,venue:"Estadio Mario Alberto Kempes, Córdoba"},
  ]},
  {round:"Round 2",date:"Sat 11 July",window:"July",played:true,matches:[
    {home:"New Zealand",away:"Italy",hs:47,as:17,venue:"Hnry Stadium, Wellington"},
    {home:"Australia",away:"France",hs:26,as:42,venue:"Suncorp Stadium, Brisbane"},
    {home:"Japan",away:"Ireland",hs:20,as:36,venue:"Tokyo"},
    {home:"Fiji",away:"England",hs:8,as:73,venue:"Hill Dickinson Stadium, Liverpool"},
    {home:"South Africa",away:"Scotland",hs:42,as:28,venue:"Loftus Versfeld, Pretoria"},
    {home:"Argentina",away:"Wales",hs:35,as:21,venue:"Estadio San Juan del Bicentenario, San Juan"},
  ]},
  {round:"Round 3",date:"Sat 18 July",window:"July",played:true,matches:[
    {home:"Japan",away:"France",hs:15,as:42,venue:"Japan National Stadium, Tokyo"},
    {home:"New Zealand",away:"Ireland",hs:40,as:21,venue:"Eden Park, Auckland"},
    {home:"Australia",away:"Italy",hs:57,as:10,venue:"HBF Park, Perth"},
    {home:"Fiji",away:"Scotland",hs:17,as:33,venue:"Scottish Gas Murrayfield, Edinburgh"},
    {home:"South Africa",away:"Wales",hs:43,as:0,venue:"Hollywoodbets Kings Park, Durban"},
    {home:"Argentina",away:"England",hs:24,as:31,venue:"Estadio Único Madre de Ciudades, Santiago del Estero"},
  ]},
  {round:"Round 4",date:"6–8 Nov",window:"November",played:true,matches:[
    {home:"Ireland",away:"Argentina",hs:42,as:12,venue:"Aviva Stadium, Dublin"},
    {home:"Italy",away:"South Africa",hs:7,as:66,venue:"Juventus Stadium, Turin"},
    {home:"Scotland",away:"New Zealand",hs:21,as:43,venue:"Scottish Gas Murrayfield, Edinburgh"},
    {home:"Wales",away:"Japan",hs:28,as:21,venue:"Principality Stadium, Cardiff"},
    {home:"France",away:"Fiji",hs:54,as:17,venue:"Groupama Stadium, Lyon"},
    {home:"England",away:"Australia",hs:45,as:22,venue:"Allianz Stadium, Twickenham"},
  ]},
  {round:"Round 5",date:"13–15 Nov",window:"November",played:true,matches:[
    {home:"France",away:"South Africa",hs:21,as:19,venue:"Stade de France, Paris"},
    {home:"Italy",away:"Argentina",hs:14,as:19,venue:"Stadio Luigi Ferraris, Genoa"},
    {home:"Wales",away:"New Zealand",hs:35,as:28,venue:"Principality Stadium, Cardiff"},
    {home:"England",away:"Japan",hs:78,as:15,venue:"Allianz Stadium, Twickenham"},
    {home:"Ireland",away:"Fiji",hs:43,as:15,venue:"Aviva Stadium, Dublin"},
    {home:"Scotland",away:"Australia",hs:15,as:12,venue:"Scottish Gas Murrayfield, Edinburgh"},
  ]},
  {round:"Round 6",date:"Sat 21 Nov",window:"November",played:true,matches:[
    {home:"England",away:"New Zealand",hs:37,as:12,venue:"Allianz Stadium, Twickenham"},
    {home:"Scotland",away:"Japan",hs:67,as:5,venue:"Scottish Gas Murrayfield, Edinburgh"},
    {home:"Ireland",away:"South Africa",hs:20,as:17,venue:"Aviva Stadium, Dublin"},
    {home:"Italy",away:"Fiji",hs:16,as:21,venue:"Stadio Friuli, Udine"},
    {home:"France",away:"Argentina",hs:45,as:17,venue:"Stade de France, Paris"},
    {home:"Wales",away:"Australia",hs:26,as:29,venue:"Principality Stadium, Cardiff"},
  ]},
];

// Finals weekend, all at Allianz Stadium, Twickenham (27–29 November).
export const NC_FINALS = {round:"Finals Weekend",date:"27–29 Nov",window:"November",matches:[
  {home:"South Africa",away:"France",hs:34,as:40,venue:"Grand Final"},
  {home:"England",away:"New Zealand",hs:8,as:26,venue:"Third-place final"},
  {home:"Ireland",away:"Australia",hs:38,as:14,venue:"Fifth-place final"},
  {home:"Scotland",away:"Argentina",hs:26,as:34,venue:"Seventh-place final"},
  {home:"Wales",away:"Japan",hs:40,as:10,venue:"Ninth-place final"},
  {home:"Fiji",away:"Italy",hs:21,as:23,venue:"Eleventh-place final"},
]};

// Try bonus points (four or more tries) across the six rounds. Wins, draws and
// losing bonuses are worked out from the scores above.
export const NC_TRY_BONUS = {"France":5,"England":5,"Ireland":4,"Italy":0,"Scotland":4,"Wales":4,"South Africa":4,"New Zealand":5,"Australia":4,"Argentina":2,"Japan":0,"Fiji":0};

export const CUP_ROUNDS = [
  {label:"Round 1",date:"4–5 Jul",window:"July",matches:[
    {home:"Uruguay 🇺🇾",away:"Georgia 🇬🇪",hs:34,as:41,venue:"Montevideo",note:"Inaugural match"},
    {home:"USA 🇺🇸",away:"Portugal 🇵🇹",hs:30,as:29,venue:"Cary, NC"},
    {home:"Canada 🇨🇦",away:"Spain 🇪🇸",hs:42,as:42,venue:"Edmonton"},
    {home:"Chile 🇨🇱",away:"Romania 🇷🇴",hs:48,as:31,venue:"Santiago"},
    {home:"Samoa 🇼🇸",away:"Hong Kong China 🇭🇰",hs:66,as:19,venue:"Apia"},
    {home:"Tonga 🇹🇴",away:"Zimbabwe 🇿🇼",hs:36,as:26,venue:"Nuku'alofa"},
  ]},
  {label:"Round 2",date:"11–12 Jul",window:"July",matches:[
    {home:"Uruguay 🇺🇾",away:"Romania 🇷🇴",hs:36,as:36,venue:"Montevideo"},
    {home:"USA 🇺🇸",away:"Zimbabwe 🇿🇼",hs:31,as:15,venue:"Denver"},
    {home:"Canada 🇨🇦",away:"Portugal 🇵🇹",hs:14,as:38,venue:"Winnipeg"},
    {home:"Chile 🇨🇱",away:"Hong Kong China 🇭🇰",hs:38,as:17,venue:"Santiago"},
    {home:"Samoa 🇼🇸",away:"Georgia 🇬🇪",hs:12,as:33,venue:"Apia"},
    {home:"Tonga 🇹🇴",away:"Spain 🇪🇸",hs:19,as:32,venue:"Nuku'alofa"},
  ]},
  {label:"Round 3",date:"18–19 Jul",window:"July",matches:[
    {home:"Uruguay 🇺🇾",away:"Hong Kong China 🇭🇰",hs:40,as:42,venue:"Montevideo"},
    {home:"Samoa 🇼🇸",away:"Romania 🇷🇴",hs:37,as:38,venue:"Apia"},
    {home:"Chile 🇨🇱",away:"Georgia 🇬🇪",hs:22,as:49,venue:"Santiago"},
    {home:"USA 🇺🇸",away:"Spain 🇪🇸",hs:29,as:22,venue:"Charlotte"},
    {home:"Canada 🇨🇦",away:"Zimbabwe 🇿🇼",hs:23,as:19,venue:"Edmonton"},
    {home:"Tonga 🇹🇴",away:"Portugal 🇵🇹",hs:28,as:32,venue:"Nuku'alofa"},
  ]},
  {label:"Round 4",date:"6–8 Nov",window:"November",matches:[
    {home:"Romania 🇷🇴",away:"Tonga 🇹🇴",hs:38,as:43,venue:"Bucharest"},
    {home:"Georgia 🇬🇪",away:"Canada 🇨🇦",hs:59,as:14,venue:"Tbilisi"},
    {home:"Portugal 🇵🇹",away:"Chile 🇨🇱",hs:36,as:15,venue:"Lisbon"},
    {home:"Spain 🇪🇸",away:"Uruguay 🇺🇾",hs:18,as:12,venue:"Madrid"},
    {home:"Zimbabwe 🇿🇼",away:"Samoa 🇼🇸",hs:7,as:43,venue:"Wakefield, England"},
    {home:"Hong Kong China 🇭🇰",away:"USA 🇺🇸",hs:26,as:28,venue:"Bourg-en-Bresse, France"},
  ]},
  {label:"Round 5",date:"14 Nov",window:"November",matches:[
    {home:"Georgia 🇬🇪",away:"Tonga 🇹🇴",hs:55,as:31,venue:"Tbilisi"},
    {home:"Hong Kong China 🇭🇰",away:"Canada 🇨🇦",hs:17,as:38,venue:"Chambéry, France"},
    {home:"Portugal 🇵🇹",away:"Samoa 🇼🇸",hs:5,as:36,venue:"Lisbon"},
    {home:"Zimbabwe 🇿🇼",away:"Uruguay 🇺🇾",hs:15,as:20,venue:"London, England"},
    {home:"Spain 🇪🇸",away:"Chile 🇨🇱",hs:20,as:25,venue:"Leganés"},
    {home:"Romania 🇷🇴",away:"USA 🇺🇸",hs:24,as:53,venue:"Bucharest"},
  ]},
  {label:"Round 6",date:"20–21 Nov",window:"November",matches:[
    {home:"Romania 🇷🇴",away:"Canada 🇨🇦",hs:26,as:27,venue:"Bucharest"},
    {home:"Hong Kong China 🇭🇰",away:"Tonga 🇹🇴",hs:19,as:55,venue:"Hong Kong"},
    {home:"Georgia 🇬🇪",away:"USA 🇺🇸",hs:38,as:10,venue:"Tbilisi"},
    {home:"Portugal 🇵🇹",away:"Uruguay 🇺🇾",hs:0,as:0,venue:"Lisbon",note:"Waterlogged pitch, recorded as a draw"},
    {home:"Spain 🇪🇸",away:"Samoa 🇼🇸",hs:22,as:90,venue:"Málaga"},
    {home:"Zimbabwe 🇿🇼",away:"Chile 🇨🇱",hs:29,as:34,venue:"Angoulême, France"},
  ]},
];

// Try bonus points across the six Nations Cup rounds.
export const CUP_TRY_BONUS = {"USA":4,"Samoa":5,"Chile":3,"Tonga":5,"Canada":3,"Uruguay":3,"Georgia":5,"Portugal":4,"Romania":6,"Spain":2,"Hong Kong China":1,"Zimbabwe":2};
