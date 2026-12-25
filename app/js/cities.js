/* Built-in birthplaces for every country, grouped as: time zone | region | city,lat,lng;…
   Anywhere else works by picking the nearest city or entering coordinates. */
window.CITIES = (() => { const AKA = {"Mumbai":"Bombay","Kolkata":"Calcutta","Chennai":"Madras","Bengaluru":"Bangalore","Ho Chi Minh City":"Saigon","Istanbul":"Constantinople","Saint Petersburg":"St Petersburg Leningrad","Kyiv":"Kiev","Lviv":"Lvov","Odesa":"Odessa","Kharkiv":"Kharkov","Yangon":"Rangoon","Beijing":"Peking","Guangzhou":"Canton","Munich":"München","Cologne":"Köln","Vienna":"Wien","Prague":"Praha","Rome":"Roma","Milan":"Milano","Naples":"Napoli","Florence":"Firenze","Venice":"Venezia","Turin":"Torino","Lisbon":"Lisboa","Seville":"Sevilla","Copenhagen":"København","Gothenburg":"Göteborg","Warsaw":"Warszawa","Athens":"Athina","The Hague":"Den Haag","Brussels":"Bruxelles","Geneva":"Genève","Moscow":"Moskva","Astana":"Nur-Sultan","Kochi":"Cochin","Thiruvananthapuram":"Trivandrum","Mysuru":"Mysore","Mangaluru":"Mangalore","Kozhikode":"Calicut","Vadodara":"Baroda","Varanasi":"Benares","Pune":"Poona","Gurugram":"Gurgaon","Puducherry":"Pondicherry","Chittagong":"Chattogram","Volgograd":"Stalingrad","Mexico City":"Ciudad de México CDMX","New York":"NYC Manhattan Brooklyn","Los Angeles":"LA","Tel Aviv":"Tel Aviv-Yafo","Mecca":"Makkah","Medina":"Madinah","Marrakesh":"Marrakech","Fez":"Fes","Malacca":"Melaka","Denpasar":"Bali","Ubud":"Bali","Honolulu":"Oahu","Heraklion":"Crete","Palma":"Mallorca"};
const out = []; `Africa/Abidjan|Côte d’Ivoire|Abidjan,5.36,-4.01
Africa/Abidjan|Ivory Coast|Bouaké,7.69,-5.03;Yamoussoukro,6.83,-5.29
Africa/Accra|Ghana|Accra,5.6,-0.19;Cape Coast,5.11,-1.25;Kumasi,6.69,-1.62;Takoradi,4.9,-1.76;Tamale,9.4,-0.84;Tema,5.67,-0.02
Africa/Addis_Ababa|Ethiopia|Adama,8.54,39.27;Addis Ababa,9.03,38.74;Bahir Dar,11.59,37.39;Dire Dawa,9.6,41.85;Gondar,12.6,37.47;Hawassa,7.06,38.48;Mekelle,13.5,39.47
Africa/Algiers|Algeria|Algiers,36.74,3.09;Annaba,36.9,7.77;Constantine,36.37,6.61;Oran,35.7,-0.63;Sétif,36.19,5.41;Tlemcen,34.88,-1.32
Africa/Asmara|Eritrea|Asmara,15.33,38.88
Africa/Bamako|Mali|Bamako,12.65,-8;Sikasso,11.32,-5.67;Timbuktu,16.77,-3
Africa/Bangui|Central African Rep.|Bangui,4.37,18.58
Africa/Banjul|Gambia|Banjul,13.47,-16.65
Africa/Bissau|Guinea-Bissau|Bissau,11.85,-15.58
Africa/Blantyre|Malawi|Blantyre,-15.78,35;Lilongwe,-13.97,33.79;Mzuzu,-11.46,34.02
Africa/Brazzaville|Republic of the Congo|Pointe-Noire,-4.78,11.87
Africa/Bujumbura|Burundi|Bujumbura,-3.38,29.37
Africa/Cairo|Egypt|Alexandria,31.2,29.92;Aswan,24.09,32.9;Asyut,27.18,31.18;Cairo,30.04,31.24;Giza,30.01,31.21;Hurghada,27.26,33.81;Ismailia,30.6,32.27;Luxor,25.69,32.64;Mansoura,31.04,31.38;Port Said,31.26,32.28;Suez,29.97,32.55;Tanta,30.79,31
Africa/Casablanca|Morocco|Agadir,30.43,-9.6;Casablanca,33.57,-7.59;Fez,34.03,-5;Marrakesh,31.63,-7.99;Meknes,33.89,-5.55;Oujda,34.68,-1.91;Rabat,34.02,-6.84;Tangier,35.76,-5.83;Tetouan,35.58,-5.36
Africa/Conakry|Guinea|Conakry,9.52,-13.72
Africa/Dakar|Senegal|Dakar,14.72,-17.47;Saint-Louis,16.03,-16.5;Thiès,14.79,-16.93;Touba,14.86,-15.88
Africa/Dar_es_Salaam|Tanzania|Arusha,-3.37,36.68;Dar es Salaam,-6.79,39.21;Dodoma,-6.16,35.75;Mbeya,-8.9,33.45;Mwanza,-2.52,32.9;Zanzibar City,-6.16,39.2
Africa/Djibouti|Djibouti|Djibouti,11.6,43.15
Africa/Douala|Cameroon|Bamenda,5.96,10.15;Buea,4.16,9.24;Douala,4.05,9.7;Garoua,9.3,13.4;Yaoundé,3.85,11.5
Africa/El_Aaiun|Western Sahara|El Aaiun,27.15,-13.2
Africa/Freetown|Sierra Leone|Freetown,8.5,-13.25
Africa/Gaborone|Botswana|Francistown,-21.17,27.51;Gaborone,-24.65,25.92;Maun,-19.98,23.42
Africa/Harare|Zimbabwe|Bulawayo,-20.15,28.58;Gweru,-19.45,29.82;Harare,-17.83,31.05;Mutare,-18.97,32.65
Africa/Johannesburg|South Africa|Bloemfontein,-29.12,26.21;Cape Town,-33.92,18.42;Durban,-29.86,31.02;East London,-33.02,27.91;George,-33.96,22.46;Gqeberha Port Elizabeth,-33.96,25.6;Johannesburg,-26.2,28.05;Kimberley,-28.73,24.76;Mbombela Nelspruit,-25.47,30.97;Pietermaritzburg,-29.6,30.38;Polokwane,-23.9,29.47;Pretoria,-25.75,28.19;Rustenburg,-25.67,27.24;Soweto,-26.27,27.86
Africa/Juba|South Sudan|Juba,4.85,31.62
Africa/Kampala|Uganda|Entebbe,0.05,32.46;Gulu,2.77,32.3;Jinja,0.42,33.2;Kampala,0.35,32.58;Mbarara,-0.61,30.66
Africa/Khartoum|Sudan|Omdurman,15.64,32.48;Port Sudan,19.62,37.22
Africa/Kigali|Rwanda|Kigali,-1.95,30.07
Africa/Kinshasa|DR Congo|Kinshasa,-4.44,15.27;Matadi,-5.82,13.47
Africa/Lagos|Nigeria|Aba,5.11,7.37;Abeokuta,7.15,3.35;Abuja,9.06,7.49;Akure,7.25,5.19;Benin City,6.34,5.6;Calabar,4.98,8.34;Enugu,6.44,7.5;Ibadan,7.38,3.95;Ilorin,8.5,4.55;Jos,9.9,8.86;Kaduna,10.52,7.44;Kano,12,8.52;Lagos,6.52,3.38;Maiduguri,11.83,13.15;Onitsha,6.15,6.79;Owerri,5.48,7.03;Port Harcourt,4.82,7.05;Sokoto,13.06,5.24;Uyo,5.04,7.91;Warri,5.52,5.75;Zaria,11.09,7.72
Africa/Libreville|Gabon|Libreville,0.38,9.45
Africa/Lome|Togo|Lome,6.13,1.22
Africa/Luanda|Angola|Benguela,-12.58,13.41;Huambo,-12.78,15.74;Luanda,-8.84,13.23;Lubango,-14.92,13.49
Africa/Lubumbashi|DR Congo|Bukavu,-2.51,28.86;Goma,-1.68,29.22;Kisangani,0.52,25.2;Lubumbashi,-11.67,27.47;Mbuji-Mayi,-6.14,23.59
Africa/Lusaka|Zambia|Kitwe,-12.8,28.21;Livingstone,-17.85,25.85;Lusaka,-15.42,28.28;Ndola,-12.97,28.63
Africa/Malabo|Equatorial Guinea|Malabo,3.75,8.78
Africa/Maputo|Mozambique|Beira,-19.84,34.84;Maputo,-25.97,32.58;Nampula,-15.12,39.27
Africa/Maseru|Lesotho|Maseru,-29.47,27.5
Africa/Mbabane|Eswatini|Mbabane,-26.3,31.1
Africa/Mogadishu|Somalia|Hargeisa,9.56,44.06;Kismayo,-0.36,42.55;Mogadishu,2.07,45.37
Africa/Monrovia|Liberia|Monrovia,6.3,-10.78
Africa/Nairobi|Kenya|Eldoret,0.51,35.27;Kisumu,-0.09,34.77;Malindi,-3.22,40.12;Mombasa,-4.04,39.67;Nairobi,-1.29,36.82;Nakuru,-0.3,36.07;Thika,-1.03,37.07
Africa/Ndjamena|Chad|Ndjamena,12.12,15.05
Africa/Niamey|Niger|Niamey,13.52,2.12
Africa/Nouakchott|Mauritania|Nouakchott,18.1,-15.95
Africa/Ouagadougou|Burkina Faso|Bobo-Dioulasso,11.18,-4.3;Ouagadougou,12.37,-1.52
Africa/Porto-Novo|Benin|Porto-Novo,6.48,2.62
Africa/Sao_Tome|Sao Tome and Principe|Sao Tome,0.33,6.73
Africa/Tripoli|Libya|Benghazi,32.12,20.07;Misrata,32.38,15.09
Africa/Tunis|Tunisia|Kairouan,35.68,10.1;Sfax,34.74,10.76;Sousse,35.83,10.64;Tunis,36.81,10.18
Africa/Windhoek|Namibia|Swakopmund,-22.68,14.53;Walvis Bay,-22.96,14.51;Windhoek,-22.57,17.1
America/Adak|USA|Adak,51.87,-176.65
America/Anchorage|Alaska USA|Anchorage,61.22,-149.9;Fairbanks,64.84,-147.72;Wasilla,61.58,-149.44
America/Anguilla|Anguilla|Anguilla,18.2,-63.07
America/Araguaina|Brazil|Araguaina,-7.2,-48.2;Palmas,-10.18,-48.33
America/Argentina/Buenos_Aires|Argentina|Bahía Blanca,-38.72,-62.27;Buenos Aires,-34.6,-58.38;La Plata,-34.92,-57.95;Mar del Plata,-38,-57.56
America/Argentina/Catamarca|Argentina|Catamarca,-28.47,-65.78
America/Argentina/Cordoba|Argentina|Corrientes,-27.47,-58.83;Córdoba,-31.42,-64.18;Paraná,-31.73,-60.53;Posadas,-27.37,-55.9;Resistencia,-27.45,-58.99;Rosario,-32.95,-60.66;Santa Fe,-31.63,-60.7
America/Argentina/Jujuy|Argentina|Jujuy,-24.18,-65.3
America/Argentina/La_Rioja|Argentina|La Rioja,-29.43,-66.85
America/Argentina/Mendoza|Argentina|Mendoza,-32.89,-68.84
America/Argentina/Rio_Gallegos|Argentina|Rio Gallegos,-51.63,-69.22
America/Argentina/Salta|Argentina|Neuquén,-38.95,-68.06;Salta,-24.79,-65.41;San Carlos de Bariloche,-41.13,-71.31
America/Argentina/San_Juan|Argentina|San Juan,-31.54,-68.54
America/Argentina/Tucuman|Argentina|San Miguel de Tucumán,-26.82,-65.22
America/Argentina/Ushuaia|Argentina|Ushuaia,-54.8,-68.3
America/Aruba|Aruba|Aruba,12.5,-69.97
America/Asuncion|Paraguay|Asunción,-25.26,-57.58;Ciudad del Este,-25.51,-54.61;Encarnación,-27.33,-55.87
America/Atikokan|Canada|Atikokan,48.75,-91.62
America/Bahia|Brazil|Feira de Santana,-12.27,-38.97;Ilhéus,-14.79,-39.05;Salvador,-12.97,-38.5
America/Barbados|Barbados|Barbados,13.1,-59.62
America/Belem|Brazil|Belém,-1.46,-48.5;Macapá,0.03,-51.07
America/Belize|Belize|Belize,17.5,-88.2
America/Blanc-Sablon|Canada|Blanc-Sablon,51.42,-57.12
America/Boa_Vista|Brazil|Boa Vista,2.82,-60.67
America/Bogota|Colombia|Armenia,4.53,-75.68;Bogotá,4.71,-74.07;Bucaramanga,7.12,-73.12;Cali,3.45,-76.53;Cartagena,10.39,-75.48;Cúcuta,7.89,-72.5;Ibagué,4.44,-75.24;Manizales,5.07,-75.52;Medellín,6.24,-75.58;Montería,8.75,-75.88;Neiva,2.93,-75.28;Pasto,1.21,-77.28;Pereira,4.81,-75.69;Popayán,2.44,-76.61;Santa Marta,11.24,-74.2;Valledupar,10.46,-73.25;Villavicencio,4.14,-73.63
America/Boise|Idaho USA|Boise,43.62,-116.2;Idaho Falls,43.49,-112.03;Twin Falls,42.56,-114.46
America/Campo_Grande|Brazil|Campo Grande,-20.44,-54.65
America/Cancun|Mexico|Cancún,21.16,-86.85;Chetumal,18.5,-88.3;Playa del Carmen,20.63,-87.08
America/Caracas|Venezuela|Barquisimeto,10.07,-69.32;Caracas,10.48,-66.9;Ciudad Guayana,8.29,-62.71;Cumaná,10.46,-64.17;Maracaibo,10.65,-71.64;Maracay,10.25,-67.6;Mérida,8.6,-71.14;Puerto La Cruz,10.21,-64.63;San Cristóbal,7.77,-72.22;Valencia,10.16,-68
America/Cayenne|French Guiana|Cayenne,4.93,-52.33
America/Cayman|Cayman Islands|Cayman,19.3,-81.38
America/Chicago|Alabama USA|Birmingham,33.52,-86.8;Huntsville,34.73,-86.59;Mobile,30.69,-88.04;Montgomery,32.37,-86.3;Tuscaloosa,33.21,-87.57
America/Chicago|Arkansas USA|Fayetteville,36.06,-94.16;Fort Smith,35.39,-94.4;Little Rock,34.75,-92.29
America/Chicago|Florida USA|Panama City,30.16,-85.66;Pensacola,30.42,-87.22
America/Chicago|Illinois USA|Aurora,41.76,-88.32;Champaign,40.12,-88.24;Chicago,41.88,-87.63;Joliet,41.53,-88.08;Naperville,41.75,-88.15;Peoria,40.69,-89.59;Rockford,42.27,-89.09;Springfield,39.78,-89.65
America/Chicago|Indiana USA|Evansville,37.97,-87.56;Gary,41.59,-87.35
America/Chicago|Iowa USA|Cedar Rapids,41.98,-91.67;Davenport,41.52,-90.58;Des Moines,41.59,-93.62;Iowa City,41.66,-91.53;Sioux City,42.5,-96.4
America/Chicago|Kansas USA|Lawrence,38.97,-95.24;Topeka,39.05,-95.68;Wichita,37.69,-97.34
America/Chicago|Kentucky USA|Bowling Green,36.99,-86.44;Owensboro,37.77,-87.11
America/Chicago|Louisiana USA|Baton Rouge,30.45,-91.19;Lafayette,30.22,-92.02;Lake Charles,30.23,-93.22;Monroe,32.51,-92.12;New Orleans,29.95,-90.07;Shreveport,32.53,-93.75
America/Chicago|Minnesota USA|Duluth,46.79,-92.1;Minneapolis,44.98,-93.27;Rochester,44.02,-92.47;Saint Paul,44.95,-93.09;St. Cloud,45.56,-94.16
America/Chicago|Mississippi USA|Biloxi,30.4,-88.89;Gulfport,30.37,-89.09;Jackson,32.3,-90.18;Tupelo,34.26,-88.7
America/Chicago|Missouri USA|Columbia,38.95,-92.33;Jefferson City,38.58,-92.17;Joplin,37.08,-94.51;Kansas City,39.1,-94.58;Springfield,37.21,-93.29;St. Louis,38.63,-90.2
America/Chicago|Nebraska USA|Grand Island,40.92,-98.34;Lincoln,40.81,-96.68;Omaha,41.26,-95.93
America/Chicago|North Dakota USA|Bismarck,46.81,-100.78;Fargo,46.88,-96.79;Grand Forks,47.93,-97.03
America/Chicago|Oklahoma USA|Lawton,34.6,-98.4;Norman,35.22,-97.44;Oklahoma City,35.47,-97.52;Tulsa,36.15,-95.99
America/Chicago|South Dakota USA|Sioux Falls,43.55,-96.7
America/Chicago|Tennessee USA|Clarksville,36.53,-87.36;Jackson,35.61,-88.81;Memphis,35.15,-90.05;Nashville,36.16,-86.78
America/Chicago|Texas USA|Abilene,32.45,-99.73;Amarillo,35.22,-101.83;Arlington,32.74,-97.11;Austin,30.27,-97.74;Beaumont,30.08,-94.13;Brownsville,25.9,-97.5;College Station,30.63,-96.33;Corpus Christi,27.8,-97.4;Dallas,32.78,-96.8;Fort Worth,32.76,-97.33;Galveston,29.3,-94.8;Houston,29.76,-95.37;Killeen,31.12,-97.73;Laredo,27.51,-99.51;Lubbock,33.58,-101.86;McAllen,26.2,-98.23;Midland,32,-102.08;Odessa,31.85,-102.37;Plano,33.02,-96.7;San Antonio,29.42,-98.49;Tyler,32.35,-95.3;Waco,31.55,-97.15
America/Chicago|Wisconsin USA|Eau Claire,44.81,-91.5;Green Bay,44.51,-88.01;La Crosse,43.8,-91.24;Madison,43.07,-89.4;Milwaukee,43.04,-87.91
America/Chihuahua|Mexico|Chihuahua,28.63,-106.07
America/Ciudad_Juarez|Mexico|Ciudad Juárez,31.69,-106.42
America/Costa_Rica|Costa Rica|Alajuela,10.02,-84.21;Liberia,10.63,-85.44;Limón,9.99,-83.03;San José,9.93,-84.08
America/Coyhaique|Chile|Coyhaique,-45.57,-72.07
America/Creston|Canada|Creston,49.1,-116.52
America/Cuiaba|Brazil|Cuiabá,-15.6,-56.1
America/Curacao|Curaçao|Curacao,12.18,-69
America/Danmarkshavn|Greenland|Danmarkshavn,76.77,-18.67
America/Dawson_Creek|Canada|Dawson Creek,55.77,-120.23
America/Denver|Colorado USA|Aurora,39.73,-104.83;Boulder,40.01,-105.27;Colorado Springs,38.83,-104.82;Denver,39.74,-104.99;Fort Collins,40.59,-105.08;Grand Junction,39.06,-108.55;Pueblo,38.25,-104.61
America/Denver|Montana USA|Billings,45.78,-108.5;Bozeman,45.68,-111.04;Great Falls,47.5,-111.3;Helena,46.59,-112.04;Missoula,46.87,-113.99
America/Denver|New Mexico USA|Albuquerque,35.08,-106.65;Farmington,36.73,-108.22;Las Cruces,32.31,-106.78;Roswell,33.39,-104.52;Santa Fe,35.69,-105.94
America/Denver|South Dakota USA|Rapid City,44.08,-103.23
America/Denver|Texas USA|El Paso,31.76,-106.49
America/Denver|Utah USA|Ogden,41.22,-111.97;Provo,40.23,-111.66;Salt Lake City,40.76,-111.89;St. George,37.1,-113.58
America/Denver|Wyoming USA|Casper,42.85,-106.32;Cheyenne,41.14,-104.82
America/Detroit|Michigan USA|Ann Arbor,42.28,-83.74;Detroit,42.33,-83.05;Flint,43.01,-83.69;Grand Rapids,42.96,-85.67;Kalamazoo,42.29,-85.59;Lansing,42.73,-84.56;Saginaw,43.42,-83.95;Traverse City,44.76,-85.62
America/Dominica|Dominica|Dominica,15.3,-61.4
America/Edmonton|Alberta Canada|Fort McMurray,56.73,-111.38;Lethbridge,49.7,-112.84;Medicine Hat,50.04,-110.68;Red Deer,52.27,-113.81
America/Edmonton|Canada|Calgary,51.05,-114.07;Edmonton,53.55,-113.49
America/Eirunepe|Brazil|Eirunepe,-6.67,-69.87
America/El_Salvador|El Salvador|San Miguel,13.48,-88.18;San Salvador,13.69,-89.22;Santa Ana,13.99,-89.56
America/Fort_Nelson|Canada|Fort Nelson,58.8,-122.7
America/Fortaleza|Brazil|Campina Grande,-7.23,-35.88;Fortaleza,-3.72,-38.54;João Pessoa,-7.12,-34.86;Natal,-5.79,-35.21;São Luís,-2.53,-44.3;Teresina,-5.09,-42.8
America/Goose_Bay|Canada|Goose Bay,53.33,-60.42
America/Grenada|Grenada|Grenada,12.05,-61.75
America/Guadeloupe|Guadeloupe|Guadeloupe,16.23,-61.53
America/Guatemala|Guatemala|Antigua Guatemala,14.56,-90.73;Escuintla,14.3,-90.79;Guatemala City,14.63,-90.51;Quetzaltenango,14.83,-91.52
America/Guayaquil|Ecuador|Ambato,-1.25,-78.62;Cuenca,-2.9,-79;Esmeraldas,0.97,-79.65;Guayaquil,-2.19,-79.89;Loja,-3.99,-79.2;Machala,-3.26,-79.96;Manta,-0.96,-80.71;Quito,-0.18,-78.47
America/Guyana|Guyana|Guyana,6.8,-58.17
America/Halifax|Canada|Halifax,44.65,-63.57
America/Halifax|Nova Scotia Canada|Sydney,46.14,-60.19
America/Halifax|Prince Edward Island Canada|Charlottetown,46.24,-63.13
America/Havana|Cuba|Camagüey,21.38,-77.92;Havana,23.11,-82.37;Holguín,20.89,-76.26;Santa Clara,22.41,-79.96;Santiago de Cuba,20.02,-75.82
America/Hermosillo|Mexico|Ciudad Obregón,27.48,-109.93;Guaymas,27.92,-110.9;Hermosillo,29.07,-110.96;Nogales,31.31,-110.94
America/Indiana/Indianapolis|Indiana USA|Bloomington,39.17,-86.53;Fort Wayne,41.08,-85.14;Indianapolis,39.77,-86.16;South Bend,41.68,-86.25
America/Indiana/Marengo|Indiana USA|Marengo,38.37,-86.33
America/Indiana/Vevay|Indiana USA|Vevay,38.73,-85.07
America/Indiana/Vincennes|Indiana USA|Vincennes,38.67,-87.52
America/Indiana/Winamac|Indiana USA|Winamac,41.05,-86.6
America/Inuvik|Canada|Inuvik,68.33,-133.72
America/Iqaluit|Canada|Iqaluit,63.73,-68.47
America/Jamaica|Jamaica|Kingston,17.97,-76.79;Mandeville,18.04,-77.5;Montego Bay,18.47,-77.92;Spanish Town,17.99,-76.96
America/Juneau|Alaska USA|Juneau,58.3,-134.42
America/Kentucky/Louisville|Kentucky USA|Louisville,38.25,-85.76
America/Kentucky/Monticello|Kentucky USA|Monticello,36.82,-84.83
America/Kralendijk|Caribbean NL|Kralendijk,12.15,-68.27
America/La_Paz|Bolivia|Cochabamba,-17.39,-66.16;La Paz,-16.49,-68.12;Oruro,-17.97,-67.11;Potosí,-19.58,-65.75;Santa Cruz de la Sierra,-17.78,-63.18;Sucre,-19.03,-65.26;Tarija,-21.53,-64.73
America/Lima|Peru|Arequipa,-16.41,-71.54;Ayacucho,-13.16,-74.22;Chiclayo,-6.77,-79.84;Cusco,-13.53,-71.97;Huancayo,-12.07,-75.21;Ica,-14.07,-75.73;Iquitos,-3.75,-73.25;Lima,-12.05,-77.04;Piura,-5.19,-80.63;Pucallpa,-8.38,-74.55;Puno,-15.84,-70.02;Tacna,-18.01,-70.25;Trujillo,-8.11,-79.03
America/Los_Angeles|California USA|Anaheim,33.84,-117.91;Bakersfield,35.37,-119.02;Berkeley,37.87,-122.27;Chula Vista,32.64,-117.08;Eureka,40.8,-124.16;Fremont,37.55,-121.99;Fresno,36.74,-119.79;Glendale,34.14,-118.26;Irvine,33.68,-117.83;Lancaster,34.7,-118.14;Long Beach,33.77,-118.19;Los Angeles,34.05,-118.24;Modesto,37.64,-121;Oakland,37.8,-122.27;Oxnard,34.2,-119.18;Palm Springs,33.83,-116.55;Pasadena,34.15,-118.14;Redding,40.59,-122.39;Riverside,33.95,-117.4;Sacramento,38.58,-121.49;Salinas,36.68,-121.66;San Bernardino,34.11,-117.29;San Diego,32.72,-117.16;San Francisco,37.77,-122.42;San Jose,37.34,-121.89;Santa Ana,33.75,-117.87;Santa Barbara,34.42,-119.7;Santa Cruz,36.97,-122.03;Santa Monica,34.02,-118.49;Santa Rosa,38.44,-122.71;Stockton,37.96,-121.29;Vallejo,38.1,-122.26;Visalia,36.33,-119.29
America/Los_Angeles|Idaho USA|Coeur d’Alene,47.68,-116.78
America/Los_Angeles|Nevada USA|Carson City,39.16,-119.77;Elko,40.83,-115.76;Henderson,36.04,-114.98;Las Vegas,36.17,-115.14;Reno,39.53,-119.81
America/Los_Angeles|Oregon USA|Bend,44.06,-121.31;Eugene,44.05,-123.09;Medford,42.33,-122.88;Portland,45.52,-122.68;Salem,44.94,-123.04
America/Los_Angeles|Washington USA|Bellevue,47.61,-122.2;Bellingham,48.75,-122.48;Everett,47.98,-122.2;Olympia,47.04,-122.9;Seattle,47.61,-122.33;Spokane,47.66,-117.43;Tacoma,47.25,-122.44;Vancouver,45.64,-122.66;Yakima,46.6,-120.51
America/Maceio|Brazil|Aracaju,-10.91,-37.07;Maceió,-9.67,-35.74
America/Managua|Nicaragua|Granada,11.93,-85.96;León,12.43,-86.88;Managua,12.11,-86.24
America/Manaus|Brazil|Manaus,-3.12,-60.02
America/Martinique|Martinique|Martinique,14.6,-61.08
America/Matamoros|Mexico|Matamoros,25.87,-97.5;Nuevo Laredo,27.48,-99.51;Reynosa,26.09,-98.28
America/Mazatlan|Mexico|Cabo San Lucas,22.89,-109.92;Culiacán,24.81,-107.39;La Paz,24.14,-110.31;Los Mochis,25.79,-108.99;Mazatlán,23.25,-106.41;Tepic,21.5,-104.89
America/Menominee|USA|Menominee,45.1,-87.6
America/Merida|Mexico|Campeche,19.85,-90.53;Mérida,20.97,-89.62
America/Metlakatla|USA|Metlakatla,55.12,-131.57
America/Mexico_City|Mexico|Acapulco,16.86,-99.88;Aguascalientes,21.88,-102.29;Celaya,20.52,-100.81;Colima,19.24,-103.72;Cuernavaca,18.92,-99.23;Durango,24.02,-104.67;Ecatepec,19.6,-99.05;Guadalajara,20.67,-103.35;Guanajuato,21.02,-101.26;Irapuato,20.67,-101.35;León,21.12,-101.68;Mexico City,19.43,-99.13;Morelia,19.7,-101.19;Oaxaca,17.07,-96.72;Pachuca,20.1,-98.76;Puebla,19.04,-98.21;Puerto Vallarta,20.65,-105.23;Querétaro,20.59,-100.39;San Luis Potosí,22.16,-100.98;Tampico,22.23,-97.86;Tapachula,14.9,-92.26;Toluca,19.29,-99.65;Tuxtla Gutiérrez,16.75,-93.12;Uruapan,19.42,-102.06;Veracruz,19.17,-96.13;Villahermosa,17.99,-92.93;Xalapa,19.54,-96.92;Zacatecas,22.77,-102.58
America/Miquelon|Saint Pierre and Miquelon|Miquelon,47.05,-56.33
America/Moncton|New Brunswick Canada|Fredericton,45.96,-66.64;Moncton,46.09,-64.77;Saint John,45.27,-66.06
America/Monterrey|Mexico|Ciudad Victoria,23.74,-99.15;Monterrey,25.69,-100.32;Saltillo,25.42,-101;Torreón,25.54,-103.41
America/Montevideo|Uruguay|Montevideo,-34.9,-56.16;Paysandú,-32.32,-58.08;Punta del Este,-34.96,-54.95;Salto,-31.38,-57.97
America/Montserrat|Montserrat|Montserrat,16.72,-62.22
America/Nassau|Bahamas|Nassau,25.08,-77.35
America/New_York|Connecticut USA|Bridgeport,41.18,-73.19;Hartford,41.77,-72.67;New Haven,41.31,-72.93;Stamford,41.05,-73.54;Waterbury,41.56,-73.04
America/New_York|DC USA|Washington,38.91,-77.04
America/New_York|Delaware USA|Dover,39.16,-75.52;Wilmington,39.74,-75.55
America/New_York|Florida USA|Daytona Beach,29.21,-81.02;Fort Lauderdale,26.12,-80.14;Fort Myers,26.64,-81.87;Gainesville,29.65,-82.32;Hialeah,25.86,-80.28;Jacksonville,30.33,-81.66;Key West,24.56,-81.78;Miami,25.76,-80.19;Orlando,28.54,-81.38;Sarasota,27.34,-82.53;St. Petersburg,27.77,-82.64;Tallahassee,30.44,-84.28;Tampa,27.95,-82.46;West Palm Beach,26.72,-80.05
America/New_York|Georgia USA|Athens,33.96,-83.38;Atlanta,33.75,-84.39;Augusta,33.47,-81.97;Columbus,32.46,-84.99;Macon,32.84,-83.63;Savannah,32.08,-81.09
America/New_York|Kentucky USA|Lexington,38.04,-84.5
America/New_York|Maine USA|Bangor,44.8,-68.77;Portland,43.66,-70.26
America/New_York|Maryland USA|Annapolis,38.98,-76.49;Baltimore,39.29,-76.61;Frederick,39.41,-77.41;Salisbury,38.36,-75.6
America/New_York|Massachusetts USA|Boston,42.36,-71.06;Cambridge,42.37,-71.11;Lowell,42.63,-71.32;New Bedford,41.64,-70.93;Springfield,42.1,-72.59;Worcester,42.26,-71.8
America/New_York|New Hampshire USA|Concord,43.21,-71.54;Manchester,42.99,-71.46
America/New_York|New Jersey USA|Atlantic City,39.36,-74.42;Camden,39.93,-75.12;Jersey City,40.72,-74.04;Newark,40.74,-74.17;Paterson,40.92,-74.17;Trenton,40.22,-74.76
America/New_York|New York USA|Albany,42.65,-73.76;Bronx,40.84,-73.87;Brooklyn,40.68,-73.94;Buffalo,42.89,-78.88;Hempstead,40.71,-73.62;Ithaca,42.44,-76.5;New York,40.71,-74.01;Queens,40.73,-73.79;Rochester,43.16,-77.61;Staten Island,40.58,-74.15;Syracuse,43.05,-76.15;Utica,43.1,-75.23;Yonkers,40.93,-73.9
America/New_York|North Carolina USA|Asheville,35.6,-82.55;Charlotte,35.23,-80.84;Durham,35.99,-78.9;Fayetteville,35.05,-78.88;Greensboro,36.07,-79.79;Raleigh,35.78,-78.64;Wilmington,34.23,-77.94;Winston-Salem,36.1,-80.24
America/New_York|Ohio USA|Akron,41.08,-81.52;Canton,40.8,-81.38;Cincinnati,39.1,-84.51;Cleveland,41.5,-81.69;Columbus,39.96,-83;Dayton,39.76,-84.19;Toledo,41.65,-83.54;Youngstown,41.1,-80.65
America/New_York|Pennsylvania USA|Allentown,40.6,-75.47;Erie,42.13,-80.09;Harrisburg,40.27,-76.88;Lancaster,40.04,-76.31;Philadelphia,39.95,-75.17;Pittsburgh,40.44,-80;Reading,40.34,-75.93;Scranton,41.41,-75.66
America/New_York|Rhode Island USA|Providence,41.82,-71.41
America/New_York|South Carolina USA|Charleston,32.78,-79.93;Columbia,34,-81.03;Greenville,34.85,-82.4;Myrtle Beach,33.69,-78.89
America/New_York|Tennessee USA|Chattanooga,35.05,-85.31;Knoxville,35.96,-83.92
America/New_York|Vermont USA|Burlington,44.48,-73.21
America/New_York|Virginia USA|Alexandria,38.8,-77.05;Charlottesville,38.03,-78.48;Lynchburg,37.41,-79.14;Newport News,37.09,-76.47;Norfolk,36.85,-76.29;Richmond,37.54,-77.44;Roanoke,37.27,-79.94;Virginia Beach,36.85,-75.98
America/New_York|West Virginia USA|Charleston,38.35,-81.63;Huntington,38.42,-82.45;Morgantown,39.63,-79.96
America/Nome|USA|Nome,64.5,-165.4
America/Noronha|Brazil|Noronha,-3.85,-32.42
America/North_Dakota/Beulah|North Dakota USA|Beulah,47.25,-101.77
America/North_Dakota/Center|North Dakota USA|Center,47.1,-101.28
America/Nuuk|Greenland|Nuuk,64.18,-51.73
America/Ojinaga|Mexico|Ojinaga,29.57,-104.42
America/Panama|Panama|Colón,9.36,-79.9;David,8.43,-82.43;Panama City,8.98,-79.52
America/Paramaribo|Suriname|Paramaribo,5.83,-55.17
America/Phoenix|Arizona USA|Casa Grande,32.88,-111.76;Chandler,33.31,-111.84;Flagstaff,35.2,-111.65;Gilbert,33.35,-111.79;Glendale,33.54,-112.19;Goodyear,33.44,-112.36;Kingman,35.19,-114.05;Lake Havasu City,34.48,-114.32;Mesa,33.42,-111.83;Peoria,33.58,-112.24;Phoenix,33.45,-112.07;Prescott,34.54,-112.47;Scottsdale,33.49,-111.93;Sedona,34.87,-111.76;Sierra Vista,31.55,-110.3;Surprise,33.63,-112.37;Tempe,33.43,-111.94;Tucson,32.22,-110.97;Yuma,32.69,-114.62
America/Port-au-Prince|Haiti|Cap-Haïtien,19.76,-72.2;Gonaïves,19.45,-72.69;Port-au-Prince,18.59,-72.31
America/Port_of_Spain|Trinidad and Tobago|Chaguanas,10.52,-61.41;Port of Spain,10.65,-61.5;San Fernando,10.28,-61.47;Scarborough,11.18,-60.74
America/Porto_Velho|Brazil|Porto Velho,-8.76,-63.9
America/Puerto_Rico|Puerto Rico|Arecibo,18.47,-66.72;Bayamón,18.4,-66.15;Caguas,18.23,-66.04;Mayagüez,18.2,-67.14;Ponce,18.01,-66.61;San Juan,18.47,-66.11
America/Punta_Arenas|Chile|Punta Arenas,-53.16,-70.92
America/Rankin_Inlet|Canada|Rankin Inlet,62.82,-92.07
America/Recife|Brazil|Recife,-8.05,-34.88
America/Regina|Canada|Regina,50.45,-104.62
America/Regina|Saskatchewan Canada|Prince Albert,53.2,-105.75;Saskatoon,52.13,-106.67
America/Resolute|Canada|Resolute,74.68,-94.82
America/Rio_Branco|Brazil|Rio Branco,-9.97,-67.81
America/Santarem|Brazil|Santarem,-2.43,-54.87
America/Santiago|Chile|Antofagasta,-23.65,-70.4;Arica,-18.48,-70.31;Concepción,-36.83,-73.05;Iquique,-20.21,-70.15;La Serena,-29.9,-71.25;Puerto Montt,-41.47,-72.94;Rancagua,-34.17,-70.74;Santiago,-33.45,-70.67;Talca,-35.43,-71.66;Temuco,-38.74,-72.59;Valparaíso,-33.05,-71.61;Viña del Mar,-33.02,-71.55
America/Santo_Domingo|Dominican Republic|La Romana,18.43,-68.97;Puerto Plata,19.79,-70.69;Punta Cana,18.58,-68.41;San Pedro de Macorís,18.46,-69.31;Santiago,19.45,-70.7;Santo Domingo,18.49,-69.93
America/Sao_Paulo|Brazil|Belo Horizonte,-19.92,-43.94;Brasília,-15.79,-47.88;Campinas,-22.91,-47.06;Caxias do Sul,-29.17,-51.18;Curitiba,-25.43,-49.27;Florianópolis,-27.6,-48.55;Foz do Iguaçu,-25.55,-54.59;Goiânia,-16.68,-49.25;Guarulhos,-23.46,-46.53;Joinville,-26.3,-48.85;Juiz de Fora,-21.76,-43.35;Londrina,-23.31,-51.16;Maringá,-23.42,-51.94;Niterói,-22.88,-43.1;Pelotas,-31.77,-52.34;Porto Alegre,-30.03,-51.23;Ribeirão Preto,-21.18,-47.81;Rio de Janeiro,-22.91,-43.17;Santos,-23.96,-46.33;Sorocaba,-23.5,-47.46;São José dos Campos,-23.18,-45.88;São Paulo,-23.55,-46.63;Uberlândia,-18.92,-48.28;Vitória,-20.32,-40.34
America/Scoresbysund|Greenland|Scoresbysund,70.48,-21.97
America/Sitka|USA|Sitka,57.17,-135.3
America/Swift_Current|Canada|Swift Current,50.28,-107.83
America/Tegucigalpa|Honduras|La Ceiba,15.78,-86.79;San Pedro Sula,15.5,-88.03;Tegucigalpa,14.07,-87.19
America/Thule|Greenland|Thule,76.57,-68.78
America/Tijuana|Mexico|Ensenada,31.87,-116.6;Mexicali,32.62,-115.45;Tijuana,32.51,-117.04
America/Toronto|Canada|Montreal,45.5,-73.57;Ottawa,45.42,-75.7;Quebec City,46.81,-71.21;Toronto,43.65,-79.38
America/Toronto|Ontario Canada|Barrie,44.39,-79.69;Brampton,43.73,-79.76;Hamilton,43.26,-79.87;Kingston,44.23,-76.49;Kitchener,43.45,-80.49;London,42.98,-81.25;Mississauga,43.59,-79.64;St. Catharines,43.16,-79.24;Sudbury,46.49,-81;Thunder Bay,48.38,-89.25;Windsor,42.31,-83.04
America/Toronto|Quebec Canada|Gatineau,45.48,-75.7;Laval,45.61,-73.71;Saguenay,48.43,-71.07;Sherbrooke,45.4,-71.89;Trois-Rivières,46.34,-72.54
America/Tortola|Virgin Islands|Tortola,18.45,-64.62
America/Vancouver|British Columbia Canada|Kamloops,50.67,-120.33;Kelowna,49.89,-119.5;Nanaimo,49.17,-123.94;Prince George,53.92,-122.75;Surrey,49.19,-122.85
America/Vancouver|Canada|Vancouver,49.28,-123.12;Victoria,48.43,-123.37
America/Whitehorse|Canada|Whitehorse,60.72,-135.05
America/Winnipeg|Canada|Winnipeg,49.9,-97.14
America/Winnipeg|Manitoba Canada|Brandon,49.85,-99.95;Thompson,55.74,-97.86
America/Yakutat|USA|Yakutat,59.53,-139.72
Asia/Aden|Yemen|Aden,12.79,45.02;Sanaa,15.37,44.19;Taiz,13.58,44.02
Asia/Almaty|Kazakhstan|Almaty,43.24,76.89;Astana,51.17,71.43;Karaganda,49.81,73.1;Pavlodar,52.29,76.97;Shymkent,42.32,69.6
Asia/Amman|Jordan|Amman,31.96,35.95;Aqaba,29.53,35.01;Irbid,32.56,35.85;Zarqa,32.07,36.09
Asia/Anadyr|Russia|Anadyr,64.75,177.48
Asia/Aqtau|Kazakhstan|Aqtau,44.52,50.27
Asia/Aqtobe|Kazakhstan|Aktobe,50.28,57.17
Asia/Ashgabat|Turkmenistan|Ashgabat,37.95,58.38;Mary,37.6,61.83;Türkmenabat,39.07,63.58
Asia/Atyrau|Kazakhstan|Atyrau,47.12,51.88
Asia/Baghdad|Iraq|Baghdad,33.31,44.37;Basra,30.51,47.78;Erbil,36.19,44.01;Karbala,32.61,44.02;Kirkuk,35.47,44.39;Mosul,36.34,43.13;Najaf,32,44.33;Sulaymaniyah,35.56,45.44
Asia/Bahrain|Bahrain|Bahrain,26.38,50.58
Asia/Baku|Azerbaijan|Ganja,40.68,46.36;Sumqayit,40.59,49.67
Asia/Bangkok|Thailand|Ayutthaya,14.35,100.58;Bangkok,13.76,100.5;Chiang Mai,18.79,98.98;Chiang Rai,19.91,99.84;Hat Yai,7.01,100.47;Khon Kaen,16.43,102.84;Nakhon Ratchasima,14.97,102.1;Pattaya,12.93,100.88;Phuket,7.88,98.39;Udon Thani,17.41,102.79
Asia/Barnaul|Russia|Barnaul,53.37,83.75
Asia/Beirut|Lebanon|Beirut,33.89,35.5;Sidon,33.56,35.37;Tripoli,34.44,35.85;Zahlé,33.85,35.9
Asia/Bishkek|Kyrgyzstan|Bishkek,42.9,74.6;Osh,40.51,72.8
Asia/Brunei|Brunei|Brunei,4.93,114.92
Asia/Chita|Russia|Chita,52.05,113.47
Asia/Colombo|Sri Lanka|Colombo,6.93,79.86;Galle,6.03,80.22;Jaffna,9.66,80.01;Kandy,7.29,80.63;Negombo,7.21,79.84;Trincomalee,8.57,81.23
Asia/Damascus|Syria|Aleppo,36.2,37.16;Damascus,33.51,36.29;Hama,35.13,36.75;Homs,34.73,36.71;Latakia,35.52,35.79
Asia/Dhaka|Bangladesh|Barisal,22.7,90.37;Chittagong,22.36,91.78;Comilla,23.46,91.18;Dhaka,23.81,90.41;Khulna,22.85,89.54;Mymensingh,24.75,90.4;Rajshahi,24.37,88.6;Rangpur,25.74,89.28;Sylhet,24.89,91.87
Asia/Dili|East Timor|Dili,-8.55,125.58
Asia/Dubai|United Arab Emirates|Abu Dhabi,24.45,54.38;Ajman,25.41,55.44;Al Ain,24.21,55.74;Dubai,25.2,55.27;Sharjah,25.35,55.42
Asia/Dushanbe|Tajikistan|Dushanbe,38.58,68.8;Khujand,40.28,69.62
Asia/Gaza|Palestine|Gaza,31.5,34.47
Asia/Hebron|Palestine|Bethlehem,31.71,35.2;Hebron,31.53,35.1;Nablus,32.22,35.26;Ramallah,31.9,35.2
Asia/Ho_Chi_Minh|Vietnam|Bien Hoa,10.95,106.82;Can Tho,10.03,105.79;Da Lat,11.94,108.44;Da Nang,16.05,108.21;Hai Phong,20.86,106.68;Hanoi,21.03,105.85;Ho Chi Minh City,10.82,106.63;Hue,16.46,107.59;Nha Trang,12.24,109.19;Vung Tau,10.35,107.08
Asia/Hong_Kong|Hong Kong|Hong Kong,22.32,114.17;Kowloon,22.32,114.17
Asia/Hovd|Mongolia|Hovd,48.02,91.65
Asia/Irkutsk|Russia|Irkutsk,52.29,104.28;Ulan-Ude,51.83,107.58
Asia/Jakarta|Indonesia|Banda Aceh,5.55,95.32;Bandar Lampung,-5.45,105.27;Bandung,-6.92,107.61;Batam,1.13,104.05;Bekasi,-6.24,106.99;Bogor,-6.6,106.8;Cirebon,-6.73,108.55;Depok,-6.4,106.79;Jakarta,-6.21,106.85;Malang,-7.98,112.63;Medan,3.6,98.67;Padang,-0.95,100.35;Palembang,-2.98,104.76;Pekanbaru,0.51,101.45;Semarang,-6.99,110.42;Surabaya,-7.26,112.75;Surakarta,-7.57,110.83;Tangerang,-6.18,106.63;Yogyakarta,-7.8,110.36
Asia/Jayapura|Indonesia|Ambon,-3.7,128.18;Jayapura,-2.53,140.72
Asia/Jerusalem|Israel|Beersheba,31.25,34.79;Eilat,29.56,34.95;Haifa,32.79,34.99;Jerusalem,31.77,35.21;Nazareth,32.7,35.3;Netanya,32.33,34.86;Tel Aviv,32.08,34.78
Asia/Kabul|Afghanistan|Herat,34.35,62.2;Jalalabad,34.43,70.45;Kabul,34.56,69.21;Kandahar,31.62,65.71;Mazar-i-Sharif,36.71,67.11
Asia/Kamchatka|Russia|Kamchatka,53.02,158.65
Asia/Karachi|Pakistan|Bahawalpur,29.4,71.68;Faisalabad,31.42,73.08;Gujranwala,32.16,74.19;Hyderabad,25.4,68.36;Islamabad,33.68,73.05;Karachi,24.86,67;Lahore,31.55,74.34;Multan,30.2,71.47;Peshawar,34.02,71.52;Quetta,30.18,66.98;Rawalpindi,33.6,73.04;Sargodha,32.08,72.67;Sialkot,32.49,74.53;Sukkur,27.71,68.85
Asia/Kathmandu|Nepal|Bharatpur,27.68,84.43;Biratnagar,26.45,87.27;Kathmandu,27.72,85.32;Lalitpur,27.67,85.32;Pokhara,28.21,83.99
Asia/Khandyga|Russia|Khandyga,62.65,135.55
Asia/Kolkata|India|Agartala,23.83,91.28;Agra,27.18,78.01;Ahmedabad,23.02,72.57;Ajmer,26.45,74.64;Allahabad Prayagraj,25.44,81.85;Amritsar,31.63,74.87;Aurangabad,19.88,75.34;Bengaluru,12.97,77.59;Bhopal,23.26,77.41;Bhubaneswar,20.3,85.82;Chandigarh,30.73,76.78;Chennai,13.08,80.27;Coimbatore,11.02,76.96;Dehradun,30.32,78.03;Delhi,28.61,77.21;Dhanbad,23.8,86.43;Faridabad,28.41,77.32;Gangtok,27.33,88.61;Guntur,16.31,80.44;Gurugram,28.46,77.03;Guwahati,26.14,91.74;Gwalior,26.22,78.18;Haridwar,29.95,78.16;Hubballi,15.36,75.12;Hyderabad,17.39,78.49;Imphal,24.82,93.94;Indore,22.72,75.86;Jabalpur,23.18,79.99;Jaipur,26.91,75.79;Jalandhar,31.33,75.58;Jammu,32.73,74.86;Jamshedpur,22.8,86.2;Jodhpur,26.24,73.02;Kanpur,26.45,80.33;Kochi,9.93,76.27;Kolkata,22.57,88.36;Kota,25.21,75.86;Kozhikode,11.26,75.78;Lucknow,26.85,80.95;Ludhiana,30.9,75.86;Madurai,9.93,78.12;Mangaluru,12.91,74.86;Meerut,28.98,77.71;Mumbai,19.08,72.88;Mysuru,12.3,76.64;Nagpur,21.15,79.09;Nashik,20,73.79;Noida,28.54,77.39;Panaji,15.49,73.83;Patna,25.59,85.14;Puducherry,11.94,79.81;Pune,18.52,73.86;Raipur,21.25,81.63;Rajkot,22.3,70.8;Ranchi,23.34,85.31;Rishikesh,30.09,78.27;Salem,11.66,78.15;Shillong,25.57,91.88;Shimla,31.1,77.17;Siliguri,26.73,88.4;Solapur,17.66,75.91;Srinagar,34.08,74.8;Surat,21.17,72.83;Thane,19.22,72.98;Thiruvananthapuram,8.52,76.94;Thrissur,10.53,76.21;Tiruchirappalli,10.79,78.7;Tirupati,13.63,79.42;Udaipur,24.59,73.71;Vadodara,22.31,73.18;Varanasi,25.32,82.97;Vijayawada,16.51,80.65;Visakhapatnam,17.69,83.22;Warangal,17.97,79.59
Asia/Krasnoyarsk|Russia|Krasnoyarsk,56.01,92.87
Asia/Kuala_Lumpur|Malaysia|Alor Setar,6.12,100.37;George Town,5.41,100.33;Ipoh,4.6,101.08;Johor Bahru,1.49,103.74;Kota Bharu,6.13,102.24;Kuala Lumpur,3.14,101.69;Kuantan,3.81,103.33;Malacca,2.19,102.25;Petaling Jaya,3.11,101.61;Seremban,2.73,101.94;Shah Alam,3.07,101.52
Asia/Kuching|Malaysia|Kota Kinabalu,5.98,116.07;Kuching,1.55,110.35;Miri,4.4,113.99;Sandakan,5.84,118.12
Asia/Kuwait|Kuwait|Kuwait,29.33,47.98
Asia/Macau|Macao|Macao,22.2,113.55
Asia/Magadan|Russia|Magadan,59.57,150.8
Asia/Makassar|Indonesia|Balikpapan,-1.24,116.85;Banjarmasin,-3.32,114.59;Denpasar,-8.67,115.21;Kupang,-10.17,123.58;Makassar,-5.15,119.43;Manado,1.49,124.84;Mataram,-8.58,116.12;Samarinda,-0.5,117.15;Ubud,-8.51,115.26
Asia/Manila|Philippines|Angeles City,15.15,120.59;Antipolo,14.59,121.18;Bacolod,10.68,122.95;Baguio,16.4,120.6;Batangas City,13.76,121.06;Butuan,8.95,125.54;Cagayan de Oro,8.48,124.65;Caloocan,14.65,120.97;Cebu City,10.32,123.89;Davao City,7.19,125.46;Dumaguete,9.31,123.31;General Santos,6.11,125.17;Iloilo City,10.72,122.56;Laoag,18.2,120.59;Legazpi,13.14,123.74;Lucena,13.94,121.62;Makati,14.55,121.02;Manila,14.6,120.98;Naga,13.62,123.19;Olongapo,14.83,120.28;Pasig,14.58,121.08;Puerto Princesa,9.74,118.74;Quezon City,14.68,121.04;Tacloban,11.24,125;Taguig,14.52,121.05;Tuguegarao,17.61,121.73;Zamboanga City,6.91,122.07
Asia/Muscat|Oman|Muscat,23.6,58.58;Nizwa,22.93,57.53;Salalah,17.02,54.09;Sohar,24.35,56.71
Asia/Nicosia|Cyprus|Larnaca,34.92,33.62;Limassol,34.71,33.02;Paphos,34.77,32.42
Asia/Novokuznetsk|Russia|Novokuznetsk,53.75,87.12
Asia/Novosibirsk|Russia|Novosibirsk,55.03,82.92
Asia/Omsk|Russia|Omsk,54.99,73.37
Asia/Oral|Kazakhstan|Oral,51.22,51.35
Asia/Phnom_Penh|Cambodia|Battambang,13.1,103.2;Phnom Penh,11.56,104.92;Siem Reap,13.36,103.86;Sihanoukville,10.63,103.52
Asia/Pontianak|Indonesia|Pontianak,-0.03,109.33
Asia/Pyongyang|North Korea|Chongjin,41.8,129.78;Hamhung,39.92,127.54;Pyongyang,39.02,125.75
Asia/Qatar|Qatar|Doha,25.29,51.53
Asia/Qostanay|Kazakhstan|Qostanay,53.2,63.62
Asia/Qyzylorda|Kazakhstan|Qyzylorda,44.8,65.47
Asia/Riyadh|Saudi Arabia|Abha,18.22,42.5;Dammam,26.42,50.09;Jeddah,21.49,39.19;Mecca,21.39,39.86;Medina,24.47,39.61;Riyadh,24.71,46.68;Tabuk,28.38,36.57;Taif,21.27,40.42
Asia/Sakhalin|Russia|Sakhalin,46.97,142.7
Asia/Samarkand|Uzbekistan|Bukhara,39.77,64.42;Samarkand,39.65,66.96
Asia/Seoul|South Korea|Busan,35.18,129.08;Changwon,35.23,128.68;Cheongju,36.64,127.49;Daegu,35.87,128.6;Daejeon,36.35,127.38;Gwangju,35.16,126.85;Incheon,37.46,126.71;Jeju,33.5,126.53;Jeonju,35.82,127.15;Pohang,36.02,129.34;Seoul,37.57,126.98;Suwon,37.26,127.03;Ulsan,35.54,129.31
Asia/Shanghai|China|Beijing,39.9,116.41;Changchun,43.82,125.32;Changsha,28.23,112.94;Chengdu,30.57,104.07;Chongqing,29.56,106.55;Dalian,38.91,121.61;Dongguan,23.02,113.75;Foshan,23.02,113.12;Fuzhou,26.07,119.3;Guangzhou,23.13,113.26;Guilin,25.27,110.29;Guiyang,26.65,106.63;Haikou,20.04,110.32;Hangzhou,30.27,120.16;Harbin,45.8,126.53;Hefei,31.82,117.23;Hohhot,40.84,111.75;Jinan,36.65,117.12;Kunming,25.04,102.71;Lanzhou,36.06,103.83;Lhasa,29.65,91.14;Nanchang,28.68,115.86;Nanjing,32.06,118.8;Nanning,22.82,108.37;Ningbo,29.87,121.54;Qingdao,36.07,120.38;Shanghai,31.23,121.47;Shantou,23.35,116.68;Shenyang,41.8,123.43;Shenzhen,22.54,114.06;Shijiazhuang,38.04,114.51;Suzhou,31.3,120.59;Taiyuan,37.87,112.55;Tianjin,39.34,117.36;Wenzhou,28,120.67;Wuhan,30.59,114.31;Wuxi,31.49,120.31;Xiamen,24.48,118.09;Xining,36.62,101.78;Xi’an,34.34,108.94;Yinchuan,38.49,106.23;Zhengzhou,34.75,113.63;Zhuhai,22.27,113.58
Asia/Singapore|Singapore|Singapore,1.35,103.82
Asia/Srednekolymsk|Russia|Srednekolymsk,67.47,153.72
Asia/Taipei|Taiwan|Hsinchu,24.8,120.97;Hualien,23.98,121.6;Kaohsiung,22.63,120.3;Keelung,25.13,121.74;Taichung,24.15,120.67;Tainan,22.99,120.21;Taipei,25.03,121.57
Asia/Tashkent|Uzbekistan|Andijan,40.78,72.34;Fergana,40.39,71.78;Namangan,41,71.67;Tashkent,41.3,69.24
Asia/Tbilisi|Georgia|Batumi,41.65,41.64;Kutaisi,42.27,42.7;Tbilisi,41.72,44.79
Asia/Tehran|Iran|Ahvaz,31.32,48.67;Hamadan,34.8,48.52;Isfahan,32.65,51.67;Karaj,35.83,50.99;Kerman,30.28,57.08;Kermanshah,34.31,47.07;Mashhad,36.3,59.6;Qom,34.64,50.88;Rasht,37.28,49.58;Shiraz,29.59,52.58;Tabriz,38.08,46.29;Tehran,35.69,51.39;Urmia,37.55,45.08;Yazd,31.9,54.36
Asia/Thimphu|Bhutan|Paro,27.43,89.41
Asia/Tokyo|Japan|Asahikawa,43.77,142.36;Chiba,35.61,140.11;Fukuoka,33.59,130.4;Hakodate,41.77,140.73;Hiroshima,34.39,132.46;Kagoshima,31.6,130.56;Kanazawa,36.56,136.66;Kawasaki,35.53,139.7;Kobe,34.69,135.2;Kumamoto,32.8,130.71;Kyoto,35.01,135.77;Matsuyama,33.84,132.77;Nagano,36.65,138.18;Nagasaki,32.75,129.88;Nagoya,35.18,136.91;Naha,26.21,127.68;Nara,34.69,135.8;Niigata,37.92,139.04;Okayama,34.66,133.93;Osaka,34.69,135.5;Saitama,35.86,139.65;Sapporo,43.06,141.35;Sendai,38.27,140.87;Shizuoka,34.98,138.38;Tokyo,35.68,139.69;Yokohama,35.44,139.64
Asia/Tomsk|Russia|Tomsk,56.5,84.97
Asia/Ulaanbaatar|Mongolia|Darkhan,49.49,105.92;Erdenet,49.03,104.08;Ulaanbaatar,47.89,106.91
Asia/Urumqi|China|Kashgar,39.47,75.99;Ürümqi,43.83,87.62
Asia/Ust-Nera|Russia|Ust-Nera,64.55,143.22
Asia/Vientiane|Laos|Luang Prabang,19.89,102.13;Pakse,15.12,105.8;Vientiane,17.97,102.6
Asia/Vladivostok|Russia|Khabarovsk,48.48,135.07;Vladivostok,43.17,131.93
Asia/Yakutsk|Russia|Yakutsk,62.03,129.73
Asia/Yangon|Myanmar|Mandalay,21.96,96.09;Mawlamyine,16.49,97.63;Naypyidaw,19.76,96.08;Yangon,16.87,96.2
Asia/Yekaterinburg|Russia|Chelyabinsk,55.16,61.4;Perm,58.01,56.25;Tyumen,57.15,65.53;Ufa,54.74,55.97;Yekaterinburg,56.84,60.61
Asia/Yerevan|Armenia|Gyumri,40.79,43.85;Vanadzor,40.81,44.49;Yerevan,40.18,44.51
Atlantic/Azores|Portugal|Ponta Delgada,37.74,-25.67
Atlantic/Bermuda|Bermuda|Bermuda,32.28,-64.77
Atlantic/Canary|Spain|Las Palmas,28.12,-15.43;Santa Cruz de Tenerife,28.46,-16.25
Atlantic/Cape_Verde|Cape Verde|Cape Verde,14.92,-23.52
Atlantic/Faroe|Faroe Islands|Faroe,62.02,-6.77
Atlantic/Madeira|Portugal|Funchal,32.65,-16.91
Atlantic/Reykjavik|Iceland|Akureyri,65.68,-18.09;Reykjavík,64.15,-21.94
Atlantic/Stanley|Falkland Islands|Stanley,-51.7,-57.85
Australia/Adelaide|Australia|Adelaide,-34.93,138.6
Australia/Brisbane|Australia|Brisbane,-27.47,153.03;Cairns,-16.92,145.77;Gold Coast,-28.02,153.4;Mackay,-21.14,149.19;Rockhampton,-23.38,150.51;Sunshine Coast,-26.65,153.07;Toowoomba,-27.56,151.95;Townsville,-19.26,146.82
Australia/Broken_Hill|Australia|Broken Hill,-31.95,141.45
Australia/Darwin|Australia|Alice Springs,-23.7,133.88;Darwin,-12.46,130.84
Australia/Eucla|Australia|Eucla,-31.72,128.87
Australia/Hobart|Australia|Hobart,-42.88,147.33;Launceston,-41.44,147.14
Australia/Lindeman|Australia|Lindeman,-20.27,149
Australia/Lord_Howe|Australia|Lord Howe,-31.55,159.08
Australia/Melbourne|Australia|Ballarat,-37.56,143.85;Bendigo,-36.76,144.28;Geelong,-38.15,144.36;Melbourne,-37.81,144.96;Mildura,-34.18,142.16
Australia/Perth|Australia|Broome,-17.96,122.24;Bunbury,-33.33,115.64;Fremantle,-32.06,115.74;Kalgoorlie,-30.75,121.47;Perth,-31.95,115.86
Australia/Sydney|Australia|Albury,-36.08,146.92;Byron Bay,-28.64,153.61;Canberra,-35.28,149.13;Coffs Harbour,-30.3,153.11;Dubbo,-32.25,148.6;Newcastle,-32.93,151.78;Parramatta,-33.81,151;Sydney,-33.87,151.21;Wagga Wagga,-35.11,147.37;Wollongong,-34.42,150.89
Europe/Amsterdam|Netherlands|Amsterdam,52.37,4.9;Arnhem,51.98,5.91;Breda,51.59,4.78;Eindhoven,51.44,5.47;Groningen,53.22,6.57;Haarlem,52.38,4.64;Leiden,52.16,4.49;Maastricht,50.85,5.69;Nijmegen,51.84,5.86;Rotterdam,51.92,4.48;The Hague,52.08,4.31;Tilburg,51.56,5.09;Utrecht,52.09,5.12
Europe/Andorra|Andorra|Andorra,42.5,1.52
Europe/Astrakhan|Russia|Astrakhan,46.35,48.05
Europe/Athens|Greece|Athens,37.98,23.73;Chania,35.51,24.02;Heraklion,35.34,25.14;Ioannina,39.66,20.85;Larissa,39.64,22.42;Patras,38.25,21.73;Rhodes,36.43,28.22;Thessaloniki,40.64,22.94;Volos,39.36,22.94
Europe/Belgrade|Kosovo|Pristina,42.66,21.17;Prizren,42.21,20.74
Europe/Belgrade|Serbia|Belgrade,44.79,20.45;Kragujevac,44.01,20.91;Niš,43.32,21.9;Novi Sad,45.25,19.85
Europe/Berlin|Germany|Aachen,50.78,6.08;Augsburg,48.37,10.9;Berlin,52.52,13.4;Bielefeld,52.03,8.53;Bonn,50.74,7.1;Bremen,53.08,8.8;Chemnitz,50.83,12.92;Cologne,50.94,6.96;Dortmund,51.51,7.47;Dresden,51.05,13.74;Düsseldorf,51.23,6.78;Erfurt,50.98,11.03;Essen,51.46,7.01;Frankfurt,50.11,8.68;Freiburg,48,7.85;Hamburg,53.55,9.99;Hanover,52.37,9.74;Heidelberg,49.4,8.67;Karlsruhe,49.01,8.4;Kassel,51.31,9.48;Kiel,54.32,10.14;Leipzig,51.34,12.37;Lübeck,53.87,10.69;Magdeburg,52.13,11.63;Mainz,50,8.27;Mannheim,49.49,8.47;Munich,48.14,11.58;Münster,51.96,7.63;Nuremberg,49.45,11.08;Regensburg,49.01,12.1;Rostock,54.09,12.14;Saarbrücken,49.23,7;Stuttgart,48.78,9.18;Wiesbaden,50.08,8.24;Würzburg,49.79,9.95
Europe/Bratislava|Slovakia|Bratislava,48.15,17.12;Košice,48.72,21.26;Prešov,49,21.24;Žilina,49.22,18.74
Europe/Brussels|Belgium|Antwerp,51.22,4.4;Bruges,51.21,3.22;Brussels,50.85,4.35;Charleroi,50.41,4.44;Ghent,51.05,3.72;Leuven,50.88,4.7;Liège,50.63,5.57;Namur,50.47,4.87
Europe/Bucharest|Romania|Brașov,45.65,25.61;Bucharest,44.43,26.1;Cluj-Napoca,46.77,23.6;Constanța,44.17,28.64;Craiova,44.33,23.8;Galați,45.44,28.05;Iași,47.16,27.59;Oradea,47.05,21.92;Ploiești,44.94,26.02;Sibiu,45.8,24.15;Timișoara,45.75,21.23
Europe/Budapest|Hungary|Budapest,47.5,19.04;Debrecen,47.53,21.63;Győr,47.69,17.63;Miskolc,48.1,20.78;Pécs,46.07,18.23;Szeged,46.25,20.15
Europe/Chisinau|Moldova|Chisinau,47,28.83
Europe/Copenhagen|Denmark|Aalborg,57.05,9.92;Aarhus,56.16,10.2;Copenhagen,55.68,12.57;Esbjerg,55.47,8.45;Odense,55.4,10.39
Europe/Dublin|Ireland|Cork,51.9,-8.47;Dublin,53.35,-6.26;Galway,53.27,-9.06;Kilkenny,52.65,-7.25;Limerick,52.66,-8.63;Sligo,54.27,-8.47;Waterford,52.26,-7.11
Europe/Gibraltar|Gibraltar|Gibraltar,36.13,-5.35
Europe/Guernsey|Guernsey|Guernsey,49.45,-2.53
Europe/Helsinki|Finland|Espoo,60.21,24.66;Helsinki,60.17,24.94;Jyväskylä,62.24,25.75;Oulu,65.01,25.47;Rovaniemi,66.5,25.73;Tampere,61.5,23.79;Turku,60.45,22.27
Europe/Isle_of_Man|Isle of Man|Isle of Man,54.15,-4.47
Europe/Istanbul|Turkey|Adana,37,35.32;Antalya,36.9,30.71;Bursa,40.19,29.06;Diyarbakır,37.91,40.24;Erzurum,39.9,41.27;Eskişehir,39.78,30.52;Gaziantep,37.07,37.38;Kayseri,38.72,35.49;Konya,37.87,32.48;Mersin,36.8,34.63;Samsun,41.29,36.33;Trabzon,41,39.72;Van,38.5,43.37
Europe/Istanbul|Türkiye|Ankara,39.93,32.86;Istanbul,41.01,28.98;Izmir,38.42,27.14
Europe/Kaliningrad|Russia|Kaliningrad,54.71,20.51
Europe/Kirov|Russia|Kirov,58.6,49.65
Europe/Kyiv|Ukraine|Chernihiv,51.5,31.29;Chernivtsi,48.29,25.94;Dnipro,48.46,35.05;Donetsk,48.02,37.8;Ivano-Frankivsk,48.92,24.71;Kharkiv,49.99,36.23;Kherson,46.64,32.62;Kyiv,50.45,30.52;Lviv,49.84,24.03;Mariupol,47.1,37.54;Mykolaiv,46.98,31.99;Odesa,46.48,30.72;Poltava,49.59,34.55;Sumy,50.91,34.8;Ternopil,49.55,25.59;Uzhhorod,48.62,22.29;Vinnytsia,49.23,28.47;Zaporizhzhia,47.84,35.14
Europe/Lisbon|Portugal|Aveiro,40.64,-8.65;Braga,41.55,-8.42;Coimbra,40.21,-8.43;Faro,37.02,-7.93;Lisbon,38.72,-9.14;Porto,41.16,-8.63;Setúbal,38.52,-8.89;Évora,38.57,-7.91
Europe/Ljubljana|Slovenia|Celje,46.23,15.26;Ljubljana,46.05,14.52;Maribor,46.55,15.65
Europe/London|England UK|Bath,51.38,-2.36;Blackpool,53.82,-3.05;Bournemouth,50.72,-1.88;Bradford,53.79,-1.75;Brighton,50.82,-0.14;Cambridge,52.21,0.12;Coventry,52.41,-1.51;Derby,52.92,-1.48;Exeter,50.72,-3.53;Gloucester,51.86,-2.24;Hull,53.74,-0.33;Ipswich,52.06,1.16;Leicester,52.64,-1.13;Luton,51.88,-0.42;Middlesbrough,54.57,-1.23;Milton Keynes,52.04,-0.76;Newcastle upon Tyne,54.98,-1.61;Norwich,52.63,1.3;Nottingham,52.95,-1.15;Oxford,51.75,-1.26;Plymouth,50.38,-4.14;Portsmouth,50.8,-1.09;Preston,53.76,-2.7;Reading,51.45,-0.97;Sheffield,53.38,-1.47;Southampton,50.9,-1.4;Stoke-on-Trent,53,-2.18;Sunderland,54.91,-1.38;Swindon,51.56,-1.78;Wolverhampton,52.59,-2.13;York,53.96,-1.08
Europe/London|Northern Ireland|Belfast,54.6,-5.93
Europe/London|Northern Ireland UK|Derry,55,-7.32;Lisburn,54.51,-6.04
Europe/London|Scotland|Edinburgh,55.95,-3.19;Glasgow,55.86,-4.25
Europe/London|Scotland UK|Aberdeen,57.15,-2.09;Dundee,56.46,-2.97;Inverness,57.48,-4.22;Perth,56.4,-3.43;Stirling,56.12,-3.94
Europe/London|United Kingdom|Birmingham,52.48,-1.9;Bristol,51.45,-2.59;Leeds,53.8,-1.55;Liverpool,53.41,-2.98;London,51.51,-0.13;Manchester,53.48,-2.24
Europe/London|Wales|Cardiff,51.48,-3.18
Europe/London|Wales UK|Bangor,53.23,-4.13;Newport,51.58,-3;Swansea,51.62,-3.94;Wrexham,53.05,-2.99
Europe/Luxembourg|Luxembourg|Luxembourg,49.6,6.15
Europe/Madrid|Spain|A Coruña,43.36,-8.41;Alicante,38.35,-0.48;Almería,36.84,-2.46;Barcelona,41.39,2.17;Bilbao,43.26,-2.93;Cádiz,36.53,-6.29;Córdoba,37.89,-4.78;Gijón,43.53,-5.66;Granada,37.18,-3.6;Ibiza,38.91,1.43;Madrid,40.42,-3.7;Murcia,37.99,-1.13;Málaga,36.72,-4.42;Oviedo,43.36,-5.85;Palma,39.57,2.65;Pamplona,42.81,-1.65;Salamanca,40.97,-5.66;San Sebastián,43.32,-1.98;Santander,43.46,-3.8;Santiago de Compostela,42.88,-8.54;Seville,37.39,-5.98;Toledo,39.86,-4.03;Valencia,39.47,-0.38;Valladolid,41.65,-4.72;Vigo,42.24,-8.72;Zaragoza,41.65,-0.88
Europe/Malta|Malta|Malta,35.9,14.52
Europe/Mariehamn|Åland Islands|Mariehamn,60.1,19.95
Europe/Minsk|Belarus|Brest,52.1,23.7;Gomel,52.44,30.99;Grodno,53.68,23.83;Minsk,53.9,27.57;Mogilev,53.9,30.33;Vitebsk,55.19,30.2
Europe/Moscow|Russia|Arkhangelsk,64.54,40.54;Kazan,55.8,49.11;Krasnodar,45.04,38.98;Makhachkala,42.98,47.5;Moscow,55.76,37.62;Murmansk,68.97,33.08;Nizhny Novgorod,56.33,44;Rostov-on-Don,47.24,39.71;Saint Petersburg,59.93,30.34;Smolensk,54.78,32.05;Sochi,43.59,39.72;Tula,54.19,37.62;Voronezh,51.67,39.18;Yaroslavl,57.63,39.87
Europe/Oslo|Norway|Bergen,60.39,5.32;Kristiansand,58.15,8;Oslo,59.91,10.75;Stavanger,58.97,5.73;Tromsø,69.65,18.96;Trondheim,63.43,10.4
Europe/Paris|France|Ajaccio,41.93,8.74;Angers,47.47,-0.55;Avignon,43.95,4.81;Bordeaux,44.84,-0.58;Brest,48.39,-4.49;Caen,49.18,-0.37;Clermont-Ferrand,45.78,3.08;Dijon,47.32,5.04;Grenoble,45.19,5.72;Le Havre,49.49,0.11;Lille,50.63,3.06;Limoges,45.83,1.26;Lyon,45.76,4.84;Marseille,43.3,5.37;Metz,49.12,6.18;Montpellier,43.61,3.88;Nancy,48.69,6.18;Nantes,47.22,-1.55;Nice,43.7,7.27;Nîmes,43.84,4.36;Orléans,47.9,1.91;Paris,48.86,2.35;Perpignan,42.69,2.9;Reims,49.26,4.03;Rennes,48.11,-1.68;Rouen,49.44,1.1;Saint-Étienne,45.44,4.39;Strasbourg,48.57,7.75;Toulon,43.12,5.93;Toulouse,43.6,1.44;Tours,47.39,0.69
Europe/Podgorica|Montenegro|Podgorica,42.43,19.27
Europe/Prague|Czechia|Brno,49.2,16.61;Liberec,50.77,15.06;Olomouc,49.59,17.25;Ostrava,49.82,18.26;Plzeň,49.75,13.38;Prague,50.08,14.44
Europe/Riga|Latvia|Daugavpils,55.87,26.54;Liepāja,56.5,21.01;Riga,56.95,24.1
Europe/Rome|Italy|Ancona,43.62,13.52;Bari,41.12,16.87;Bergamo,45.7,9.67;Bologna,44.49,11.34;Bolzano,46.5,11.35;Brescia,45.54,10.22;Cagliari,39.22,9.12;Catania,37.5,15.09;Genoa,44.41,8.93;Lecce,40.35,18.17;Messina,38.19,15.55;Milan,45.46,9.19;Modena,44.65,10.93;Naples,40.85,14.27;Padua,45.41,11.88;Palermo,38.12,13.36;Parma,44.8,10.33;Perugia,43.11,12.39;Pescara,42.46,14.21;Pisa,43.72,10.4;Reggio Calabria,38.11,15.65;Rimini,44.06,12.57;Rome,41.9,12.5;Salerno,40.68,14.77;Siena,43.32,11.33;Taranto,40.46,17.25;Trieste,45.65,13.78;Turin,45.07,7.69;Venice,45.44,12.32;Verona,45.44,10.99
Europe/Samara|Russia|Samara,53.2,50.15
Europe/Sarajevo|Bosnia and Herzegovina|Banja Luka,44.77,17.19;Mostar,43.34,17.81;Sarajevo,43.87,18.42;Tuzla,44.54,18.67
Europe/Saratov|Russia|Saratov,51.53,46.03
Europe/Simferopol|Crimea|Sevastopol,44.62,33.53;Simferopol,44.95,34.1
Europe/Skopje|North Macedonia|Bitola,41.03,21.33;Ohrid,41.12,20.8;Skopje,41.98,21.43
Europe/Sofia|Bulgaria|Burgas,42.5,27.47;Plovdiv,42.14,24.75;Ruse,43.85,25.95;Sofia,42.7,23.32;Stara Zagora,42.43,25.63;Varna,43.21,27.91
Europe/Stockholm|Sweden|Gothenburg,57.71,11.97;Kiruna,67.86,20.23;Linköping,58.41,15.62;Luleå,65.58,22.15;Malmö,55.6,13;Stockholm,59.33,18.07;Umeå,63.83,20.26;Uppsala,59.86,17.64;Västerås,59.61,16.55;Örebro,59.27,15.21
Europe/Tallinn|Estonia|Narva,59.38,28.19;Tallinn,59.42,24.75;Tartu,58.38,26.72
Europe/Tirane|Albania|Durrës,41.32,19.45;Shkodër,42.07,19.51;Vlorë,40.47,19.49
Europe/Ulyanovsk|Russia|Ulyanovsk,54.33,48.4
Europe/Vienna|Austria|Graz,47.07,15.44;Innsbruck,47.27,11.39;Klagenfurt,46.62,14.31;Linz,48.31,14.29;Salzburg,47.81,13.06;Vienna,48.21,16.37
Europe/Vilnius|Lithuania|Kaunas,54.9,23.9;Klaipėda,55.7,21.14;Vilnius,54.68,25.32;Šiauliai,55.93,23.32
Europe/Volgograd|Russia|Volgograd,48.71,44.51
Europe/Warsaw|Poland|Białystok,53.13,23.16;Bydgoszcz,53.12,18.01;Częstochowa,50.8,19.12;Gdańsk,54.35,18.65;Katowice,50.26,19.02;Kraków,50.06,19.94;Lublin,51.25,22.57;Poznań,52.41,16.93;Rzeszów,50.04,22;Szczecin,53.43,14.55;Toruń,53.01,18.6;Warsaw,52.23,21.01;Wrocław,51.11,17.04;Łódź,51.76,19.46
Europe/Zagreb|Croatia|Dubrovnik,42.65,18.09;Osijek,45.55,18.7;Rijeka,45.33,14.44;Split,43.51,16.44;Zadar,44.12,15.23;Zagreb,45.82,15.98
Europe/Zurich|Switzerland|Basel,47.56,7.59;Bern,46.95,7.45;Geneva,46.2,6.14;Lausanne,46.52,6.63;Lucerne,47.05,8.31;Lugano,46,8.95;St. Gallen,47.42,9.37;Zurich,47.38,8.54
Indian/Antananarivo|Madagascar|Antananarivo,-18.92,47.52;Antsirabe,-19.87,47.03;Toamasina,-18.15,49.4
Indian/Chagos|British Indian Ocean Territory|Chagos,-7.33,72.42
Indian/Cocos|Cocos Islands|Cocos,-12.17,96.92
Indian/Comoro|Comoros|Comoro,-11.68,43.27
Indian/Kerguelen|French S. Terr.|Kerguelen,-49.35,70.22
Indian/Mahe|Seychelles|Mahe,-4.67,55.47
Indian/Maldives|Maldives|Maldives,4.17,73.5
Indian/Mauritius|Mauritius|Mauritius,-20.17,57.5
Indian/Mayotte|Mayotte|Mayotte,-12.78,45.23
Indian/Reunion|Réunion|Reunion,-20.87,55.47
Pacific/Apia|Samoa|Apia,-13.83,-171.73
Pacific/Auckland|New Zealand|Auckland,-36.85,174.76;Christchurch,-43.53,172.64;Dunedin,-45.87,170.5;Hamilton,-37.79,175.28;Invercargill,-46.41,168.35;Napier,-39.49,176.92;Nelson,-41.27,173.28;New Plymouth,-39.06,174.08;Palmerston North,-40.36,175.61;Queenstown,-45.03,168.66;Rotorua,-38.14,176.25;Tauranga,-37.69,176.17;Wellington,-41.29,174.78;Whangārei,-35.73,174.32
Pacific/Bougainville|Papua New Guinea|Bougainville,-6.22,155.57
Pacific/Chatham|New Zealand|Chatham,-43.95,-176.55
Pacific/Chuuk|Micronesia|Chuuk,7.42,151.78
Pacific/Easter|Chile|Easter,-27.15,-109.43
Pacific/Efate|Vanuatu|Efate,-17.67,168.42
Pacific/Fakaofo|Tokelau|Fakaofo,-9.37,-171.23
Pacific/Fiji|Fiji|Lautoka,-17.61,177.45;Nadi,-17.8,177.42;Suva,-18.14,178.44
Pacific/Funafuti|Tuvalu|Funafuti,-8.52,179.22
Pacific/Galapagos|Ecuador|Galapagos,-0.9,-89.6
Pacific/Gambier|French Polynesia|Gambier,-23.13,-134.95
Pacific/Guam|Guam|Hagåtña,13.47,144.75
Pacific/Honolulu|Hawaii USA|Hilo,19.72,-155.08;Honolulu,21.31,-157.86;Kahului,20.89,-156.47;Kailua-Kona,19.64,-156;Lihue,21.98,-159.37
Pacific/Kanton|Kiribati|Kanton,-2.78,-171.72
Pacific/Kiritimati|Kiribati|Kiritimati,1.87,-157.33
Pacific/Kosrae|Micronesia|Kosrae,5.32,162.98
Pacific/Kwajalein|Marshall Islands|Kwajalein,9.08,167.33
Pacific/Majuro|Marshall Islands|Majuro,7.15,171.2
Pacific/Marquesas|French Polynesia|Marquesas,-9,-139.5
Pacific/Midway|US minor outlying islands|Midway,28.22,-177.37
Pacific/Nauru|Nauru|Nauru,-0.52,166.92
Pacific/Niue|Niue|Niue,-19.02,-169.92
Pacific/Noumea|New Caledonia|Noumea,-22.27,166.45
Pacific/Pago_Pago|Samoa|Pago Pago,-14.27,-170.7
Pacific/Palau|Palau|Palau,7.33,134.48
Pacific/Pitcairn|Pitcairn|Pitcairn,-25.07,-130.08
Pacific/Pohnpei|Micronesia|Pohnpei,6.97,158.22
Pacific/Port_Moresby|Papua New Guinea|Lae,-6.73,147;Port Moresby,-9.5,147.17
Pacific/Rarotonga|Cook Islands|Rarotonga,-21.23,-159.77
Pacific/Saipan|Northern Mariana Islands|Saipan,15.2,145.75
Pacific/Tahiti|French Polynesia|Tahiti,-17.53,-149.57
Pacific/Tarawa|Kiribati|Tarawa,1.42,173
Pacific/Tongatapu|Tonga|Tongatapu,-21.13,-175.2
Pacific/Wake|US minor outlying islands|Wake,19.28,166.62
Pacific/Wallis|Wallis and Futuna|Wallis,-13.3,-176.17`.split('\n').forEach(l => { const [tz, r, cs] = l.split('|'); cs.split(';').forEach(x => { const [c, la, lo] = x.split(','); out.push({ name: c === r ? c : `${c}, ${r}`, lat: +la, lng: +lo, tz, aka: AKA[c] || '' }); }); });
return out.sort((a, b) => a.name.localeCompare(b.name)); })();
