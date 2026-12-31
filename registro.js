/* ─────────────────────────────────────────────────────────────────────────
   REGISTRO DEL CORVUS GIVEAWAY, EDICIÓN DRAGON BALL STARS · Corvus Collectibles
   Es el único archivo que cambia durante la campaña: se sube a GitHub
   reemplazando el anterior.

   FIGURAS  → [número, nombre, sobre el personaje, huella del QR]. La huella
              no revela el código del QR: sin la caja no se desbloquea nada.
   VENDIDAS → números que ya tienen dueño. Cada uno es un boleto (DBS-017)
              y en el catálogo sale en gris.
   EXTRAS   → boletos extra: "DBS-017-H" (repost de la figura en su historia
              etiquetando la tienda) o "DBS-017-C" (comentario con su código y
              su personaje favorito). Solo si siguen la cuenta en Instagram.
   Nunca se ponen nombres de clientes aquí: la página es pública.
   ───────────────────────────────────────────────────────────────────────── */

window.CAMPANA = {
  nombre: "Corvus Giveaway",
  edicion: "Edición Dragon Ball Stars",
  instagram: "corvuscollectibleshn",
  whatsapp: "50497740728",
  web: "corvuscollectibles.com",
  actualizado: "31/12/2026",
  ficha: ["Dragon Stars de Bandai", "17 cm (6.5 pulgadas)", "Más de 16 puntos de articulación", "Manos intercambiables", "En caja"],
  esferas: { dia: "domingo 10 de enero", hora: "8:00 p.m.", cierre: "sábado 9 de enero a las 11:59 p.m." },
  broly:   { dia: "domingo 24 de enero", hora: "8:00 p.m.", corte: "las 6:00 p.m. de ese domingo" }
};

window.FIGURAS = [
  ["001", "Krillin", "El mejor amigo de Goku desde que entrenaron juntos con el Maestro Roshi.", "18b9a7717029b02e0cc46fafa28f6581fee561d4c838806e5a256541b42a806c"],
  ["002", "Vegeta Super Saiyajin Blue", "El príncipe de los Saiyajin con el ki de un dios: Super Saiyajin Blue.", "a0c39e53aac64f552e1d5758139ae241186898e832b8eb854e9e67b4497f6496"],
  ["003", "Goku Super Saiyajin Blue", "Goku con el ki divino del Super Saiyajin Blue, de Dragon Ball Super.", "5608307e33ba0185305fbc270b82d36f95789a40db655ce937d4418fe24246c2"],
  ["004", "Vegeta (Dragon Ball Super)", "El príncipe de los Saiyajin con su armadura de Dragon Ball Super.", "068b3b44b2a57ae551eeb4e3fa06d37be8872be4243b32c84505c4ebd1ded5a4"],
  ["005", "Beerus", "El Dios de la Destrucción del Universo 7, fan de la buena comida.", "a4ca3aad3fceff6aeb0485fbb86af4fb012d728a6bfed687d1c9b2dc13e6a081"],
  ["006", "Piccolo con capa", "El namekiano que entrenó a Gohan, con su capa y su turbante.", "c1643d67e0f6fa3e0b6b0d282fce9c617a889a5a3c32ac0843c509c8735ea6f8"],
  ["007", "Maestro Roshi", "El Maestro de las Tortugas, creador del Kamehameha.", "b218653aa23598c9096d9383cb10be5daf8882f1a7b8eb1d80d7c8e8af563020"],
  ["008", "Cabba Super Saiyajin", "El Saiyajin del Universo 6 que despertó el Super Saiyajin gracias a Vegeta.", "c089f03bbbdb01d3eed2e576cafefd1ad2c693fe7a04197d1d4101a2cf21f84b"],
  ["009", "Vegeta", "El príncipe de los Saiyajin en su forma base.", "bf5e7e3e0db8942a4de140eb66d691c77dd5ff10fa6b79174217e98ed93acd1e"],
  ["010", "Bardock", "El padre de Goku, el Saiyajin que se enfrentó a Freezer.", "1a25fd4be50da390e43ed9bf53f5d8058bdf41e54df95dbb275c43af39cb0a14"],
  ["011", "Gogeta Super Saiyajin", "La fusión de Goku y Vegeta con la Danza de la Fusión.", "3ab05461b5ec95724aa0262551ccc1220306c9269dc53107eb82ff1d20185f2d"],
  ["012", "Gotenks Super Saiyajin 3", "La fusión de Goten y Trunks, en Super Saiyajin 3.", "38ac758c9d5ba84d4d9b05e1c2d1b728d48fba7eac952da31263be128a8409b6"],
  ["013", "Cell forma final", "La forma final de Cell, el androide perfecto del Dr. Gero.", "ba64669feb8f73be8c4cd33d07ed55eb0612db2d2bfc7a1095eac29fc9e77ecc"],
  ["014", "Androide 18", "La androide del Dr. Gero que terminó casada con Krillin.", "15a43de7a2c5d3965db1faf8fe3fb4fb998c034ceaee4d3df1e9beb2f15c3e6e"],
  ["015", "Goku Ultra Instinto", "Goku en Ultra Instinto, la técnica de los dioses del Torneo del Poder.", "8c5e406f72e052ed8c2e520302ca574ffafd4737566519cb51cdba59852bbca1"],
  ["016", "Goku Ultra Instinto Señal", "La Señal del Ultra Instinto: el primer despertar de Goku en el Torneo del Poder.", "73dbf4c237984ca5ff52434ac6740b7c4e1f456e77c08dfd82d7a3ca78709e41"],
  ["017", "Kid Buu", "La forma original y más peligrosa de Majin Buu.", "06486be69d7cb84c6b9d757fdf457faf1e2622fee180ee93b32a6095bcd57a4f"],
  ["018", "Androide 17", "El gemelo de la 18: guardabosques y héroe del Torneo del Poder.", "a9e1dc548576e4e6719393ee221c05dc683270c78799627141100d0433d12301"],
  ["019", "Janemba", "El demonio del Otro Mundo que obligó a Goku y Vegeta a fusionarse en Gogeta.", "adf50e3849e6fcab04f2e5db85ba943828eaea9065fa3c8d1c9ea5e34deef53f"],
  ["020", "Vegito Super Saiyajin", "La fusión de Goku y Vegeta con los aretes Potara, en Super Saiyajin.", "6aaebc101958d5178226610e3aee5334552f8e60c9f77a60aa38ee4db5cf7c9a"],
  ["021", "Gogeta Super Saiyajin 4", "La fusión de Goku y Vegeta en Super Saiyajin 4, de Dragon Ball GT.", "9bff5976e3d4464b9b068193775bc3e2c73cd5e3c3584b643ccce1fee12e0ed8"],
  ["022", "Vegito", "La fusión Potara de Goku y Vegeta.", "27f2a775e8639985f33d10b2a51bc4a9c35a1dadee355ea5a1581ff2822be95b"],
  ["023", "Goku Super Saiyajin 3", "Goku en Super Saiyajin 3, con el cabello hasta la cintura.", "d06d72d22d4c428879b60fb1e8413f957f066b722804f4a8520afcc1954cd3f0"],
  ["024", "Broly", "El Saiyajin legendario de la película Dragon Ball Super: Broly.", "40cedd506586b8e0a7c2e5d1aeefa5b8da15e163b3da05b2ab3bf2f35f62f709"],
  ["025", "Broly Super Saiyajin", "Broly desatado en Super Saiyajin.", "6d105c97ae0d8d280f83fbbdda9549e8e442c995f7003226c7000b72f8e53275"],
  ["026", "Goku Black", "Zamasu en el cuerpo de Goku, el villano de la saga de Trunks del Futuro.", "c74873804825d544a7b0b522f52da1b72d2a09bcc2d6e5977f924086bf1a8fc8"],
  ["027", "Trunks del Futuro", "El hijo de Vegeta y Bulma que viajó desde el futuro.", "56ccab592dc657669e38935ca20f7a4c607be3f42efe9437975378da9b51724a"],
  ["028", "Hit", "El asesino legendario del Universo 6, capaz de saltarse el tiempo.", "b44ce509471330179799cc382de616218f13356c78627a60e3e9ac4682c453d1"],
  ["029", "Gogeta", "La fusión de Goku y Vegeta de la película Dragon Ball Super: Broly.", "e3001536f7222522f0e7c3b27f81daed33cc1b7655d74f2319ee5fcc5cb44c0d"],
  ["030", "Goku Super Saiyajin", "La primera transformación legendaria de Goku, en Namek.", "87ff69a32c285fcfee72b6df0b6e1d9e2b75057ab8a263e823c5485116077ae9"],
  ["031", "Cooler", "El hermano mayor de Freezer, en su forma final.", "34af79f290aa85d81204cb6af38a250a6739521541b8ff08d801a4275350fc8e"],
  ["032", "Gogeta Super Saiyajin Blue", "Gogeta en Super Saiyajin Blue, de la película Broly.", "3003bc5e497965e73f2ef30f32d3ae917a8f3fe72cab74b03bc34cbb81d9c450"],
  ["033", "Gohan Super Saiyajin 2", "Gohan en Super Saiyajin 2, el que derrotó a Cell.", "1d759cc27e4070789fd1a36cbec3e5a3098c0cb4a227f8b5712801ab99de6b84"],
  ["034", "Goku Black Super Saiyajin Rosé", "Goku Black en Super Saiyajin Rosé.", "279532729da400031884ad0d161a0e004c34f50af0b9248a69b017ea20eac83b"],
  ["035", "Gohan Místico", "Gohan con el poder que le despertó el Viejo Kaioshin.", "3b9ff78bb8549b8c030fc09b55ff04a6cd12db141eab052be23623ea17b92cb1"],
  ["036", "Goku Super Saiyajin 4", "Goku en Super Saiyajin 4, de Dragon Ball GT.", "d356b9204c6875e421ff5c5601fb7a436c332f8a3aade48ef15ef4265ace99d2"],
  ["037", "Vegeta Super Saiyajin 4", "Vegeta en Super Saiyajin 4, de Dragon Ball GT.", "ab13939bf4e4ae65e3634f15b9f9e5cc15ad18724650a8f8829aa5ee5599f30c"],
  ["038", "Gohan Super Saiyajin", "Gohan en Super Saiyajin.", "e3c0c219f43985e3458c01ada8b2bdaafafc595647e36bc0d37670452b3af43e"],
  ["039", "Gohan adulto Super Saiyajin", "Gohan adulto en Super Saiyajin.", "9d09e80af22534e0441ac5910a0d94a757bfe4a211e8a225eb4c5bf7d2ddaed7"],
  ["040", "Super Baby 2", "Baby, el parásito tsufur, dentro del cuerpo de Vegeta en Dragon Ball GT.", "1d78ae93e0c3943835ff0611dfb50c99546343c1c131554c7876f29680266dd6"]
];

/* Precio de cada figura en lempiras. Lo usa el catálogo. */
window.PRECIOS = {
  "001": 400, "002": 450, "003": 450, "004": 450, "005": 450, "006": 450, "007": 550, "008": 450, "009": 400, "010": 600, "011": 600, "012": 600, "013": 650, "014": 600, "015": 600, "016": 600, "017": 600, "018": 600, "019": 600, "020": 600, "021": 600, "022": 600, "023": 550, "024": 600, "025": 600, "026": 550, "027": 550, "028": 450, "029": 550, "030": 550, "031": 550, "032": 550, "033": 600, "034": 550, "035": 550, "036": 550, "037": 550, "038": 550, "039": 550, "040": 600
};

window.VENDIDAS = [
];

window.EXTRAS = [
];
