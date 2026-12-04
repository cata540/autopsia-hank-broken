// Clave "capitulo.parrafo". Cada plano: [frase en la que entra, pieza, props]. props.s = sello de certeza.
export type Plano = [number, string, Record<string, any>?];
const D = 'DOCUMENTADO', C = 'SE DICE', N = 'SIN PROBAR';

export const PLAN: Record<string, Plano[]> = {
  // 0. Arranque
  '0.0': [[0, 'Cifra', {n: 2001, plano: true, pie: 'muere en un hospital de Estados Unidos', s: D}], [1, 'Texto', {a: 'Nunca fue presidente', b: 'nunca tuvo un banco a su nombre'}], [2, 'Cifra', {n: 4600, pre: '+', suf: ' M $', pie: 'lo que vale hoy su familia', s: D}]],
  '0.1': [[0, 'Teorias', {hasta: -1}], [1, 'Teorias', {hasta: 0, activo: 0, entra: true}], [2, 'Teorias', {hasta: 1, activo: 1, entra: true}], [3, 'Teorias', {hasta: 2, activo: 2, entra: true}], [4, 'Texto', {a: 'Vamos a probarlas', b: 'contra los documentos'}]],
  '0.2': [[0, 'Texto', {a: 'Se llamaba', b: 'Carlos Hank González'}], [1, 'Texto', {a: '"El Profesor"'}]],
  '0.3': [[0, 'Cifra', {n: 1927, plano: true, pie: 'nace en Santiago Tianguistenco, Estado de México', s: D}], [1, 'Aula', {escrito: 'MAESTRO RURAL', texto: 'ATLACOMULCO, ESTADO DE MÉXICO'}], [2, 'Capitulo', {num: 'CERO', titulo: 'El profesor'}]],

  // 1. De la tiza al despacho
  '1.0': [[0, 'Texto', {a: 'Empieza en', b: 'la oficina de un municipio'}], [1, 'Cifra', {n: 1955, plano: true, pie: 'presidente municipal de Toluca, con 28 años', s: D}], [2, 'Cifra', {n: 1958, plano: true, pie: 'diputado federal', s: D}], [3, 'Cifra', {n: 1969, plano: true, pie: 'gobernador del Estado de México, con 42 años', s: D}]],
  '1.1': [[0, 'Documento', {cab: 'SUELDO DE GOBERNADOR', lineas: ['Cargo público, 1969', 'Sueldo fijado por ley', 'Modesto para el puesto'], marca: 1, s: D}], [1, 'Texto', {a: 'Guarda este dato', b: 'va a importar'}]],
  '1.2': [[0, 'Mapa', {rutas: [['atlacomulco', 'toluca']], puntos: ['atlacomulco'], vista: [-99.8, 19.5, 2200], texto: 'EL GRUPO ATLACOMULCO'}], [1, 'Flujo', {titulo: 'El Grupo Atlacomulco', nodos: [['ATLACOMULCO', 'mismo pueblo'], ['MISMAS ESCUELAS', ''], ['MISMOS PADRINOS', '']]}], [2, 'Texto', {a: 'Hank, uno de', b: 'sus nombres más fuertes'}]],
  '1.3': [[0, 'Llamada', {motivo: 'Si esta mezcla de política y dinero te está pareciendo turbia, suscríbete y activa la campanita'}]],
  '1.4': [[0, 'Barras', {titulo: 'Obra pública bajo su gobierno', barras: [['Sueldo oficial', 90, 'FIJADO POR LEY'], ['Contratos a empresas de su órbita', 1400, 'CRECEN CADA AÑO']], max: 1500}], [2, 'Texto', {a: 'Juez y parte', b: 'del mismo contrato'}], [3, 'Documento', {cab: 'CONFLICTO DE INTERÉS', lineas: ['Gobierno que firma', 'Empresa que cobra', 'Mismo apellido en ambos'], marca: 2, s: D}]],
  '1.5': [[0, 'Texto', {a: 'La versión', b: 'de la familia'}, ], [1, 'Documento', {cab: 'VERSIÓN DE LA FAMILIA', lineas: ['Gestor eficaz', 'Infraestructura real', 'No es corrupción'], marca: 0, s: C}]],
  '1.6': [[0, 'Cifra', {n: 1976, plano: true, pie: 'regente del Distrito Federal, sin pasar por las urnas', s: D}], [1, 'Mapa', {rutas: [], puntos: ['cdmx'], vista: [-99.13, 19.43, 4200], texto: 'CIUDAD DE MÉXICO · 1976-1982'}], [2, 'Texto', {a: 'Más gobierno,', b: 'más contratos'}]],
  '1.7': [[0, 'Documento', {cab: 'LA FRASE, SEGÚN SU OBITUARIO', lineas: ['"Un político pobre', 'es un pobre político."', '— Carlos Hank González'], marca: 1, s: D}], [1, 'Texto', {a: 'No significa', b: 'que robara'}], [2, 'Texto', {a: 'Riqueza y poder,', b: 'la misma cosa'}]],

  // 2. El imperio que sí se puede explicar
  '2.0': [[0, 'Texto', {a: 'La teoría', b: 'más amable'}]],
  '2.1': [[0, 'Flujo', {titulo: 'Dos familias, un negocio', nodos: [['HANK', 'política'], ['GONZÁLEZ BARRERA', 'Gruma · Banorte']], vuelta: 'CONSUEGROS'}], [1, 'Texto', {a: 'Agroindustria', b: 'y banca, unidas'}]],
  '2.2': [[0, 'Documento', {cab: 'GRUPO HERMES', lineas: ['Fundado por Carlos Hank Rhon', 'Agroindustria, hoteles', 'Infraestructura'], marca: 0, s: D}], [1, 'Cifra', {n: 2014, plano: true, pie: 'se anuncia la fusión con Banorte', s: D}], [2, 'Cifra', {n: 70, suf: '%', pie: 'de las acciones del grupo combinado, para Carlos Hank Rhon', s: D}]],
  '2.3': [[0, 'Ranking', {titulo: 'Forbes México · fortuna de la familia Hank', filas: [['2020', '1.450 M $'], ['2021', '2.050 M $'], ['2025', '4.000 M $'], ['2026', '4.600 M $']]}], [3, 'Texto', {a: 'Crecimiento real,', b: 'documentado'}]],
  '2.4': [[0, 'Hipodromo', {texto: 'HIPÓDROMO DE AGUA CALIENTE · TIJUANA'}], [1, 'Texto', {a: 'Jorge Hank Rhon,', b: 'otro hijo'}], [2, 'Documento', {cab: 'ESTADIO EN TOLUCA', lineas: ['Llevó durante años', 'el nombre del propio', 'gobernador que lo construyó'], marca: 1, s: D}], [3, 'Texto', {a: 'Todo se explica,', b: 'hasta aquí'}]],
  '2.5': [[0, 'Texto', {a: 'Si la historia', b: 'terminara aquí...'}], [1, 'Documento', {cab: 'EL SEGUNDO DOCUMENTO', lineas: ['Washington, 1997', 'Informe que se filtró', 'Estados Unidos quiso enterrar'], marca: 1, s: D}]],

  // 3. El informe que se filtró
  '3.0': [[0, 'Documento', {cab: 'NDIC · CENTRO NAL. DE INTELIGENCIA SOBRE DROGAS', lineas: ['Fines de 1997', 'Carlos Hank González', 'Hijos: Carlos y Jorge'], marca: 1, s: D}], [1, 'Texto', {a: 'Amenaza seria de', b: 'narcotráfico y lavado'}], [2, 'Documento', {cab: 'NOMBRES CITADOS', lineas: ['Félix Gallardo', 'Hermanos Arellano Félix', '"El Mayo" Zambada'], marca: 0, s: N}]],
  '3.1': [[0, 'Mapa', {rutas: [['washington', 'cdmx']], puntos: ['washington'], vista: [-90, 30, 1100], texto: 'SE FILTRA A LA PRENSA · 1999'}], [1, 'Documento', {cab: 'ASÍ LE LLAMÓ LA PRENSA', lineas: ['"Operación', 'Tigre Blanco"'], marca: 0, s: C}], [2, 'Texto', {a: 'El propio NDIC:', b: 'filtración no autorizada'}], [4, 'Texto', {a: 'La familia', b: 'lo negó siempre'}], [5, 'Documento', {cab: 'LO QUE NUNCA HUBO', lineas: ['Acusación formal', 'Detención', 'Sentencia'], marca: -1, s: N}]],
  '3.2': [[0, 'Texto', {a: 'Un informe filtrado', b: 'no es una condena'}], [1, 'Texto', {a: 'Sospecha de alto nivel,', b: 'nunca probada'}], [3, 'Texto', {a: 'Sin probar', s: N}]],
  '3.3': [[0, 'Texto', {a: 'Dos cosas', b: 'que no son lo mismo'}], [1, 'Texto', {a: 'Decenas de informes', b: 'nunca van a juicio'}]],
  '3.4': [[0, 'Cifra', {n: 1997, plano: true, pie: 'Hank sigue en cargos de confianza federales', s: D}], [1, 'Texto', {a: 'No le costó', b: 'el puesto'}]],
  '3.5': [[0, 'Documento', {cab: 'RESPUESTA DE LA FAMILIA · 1999', lineas: ['"Campaña de', 'desprestigio"', 'Rivales políticos'], marca: 1, s: C}], [2, 'Texto', {a: 'Ninguna corte', b: 'lo ha contradicho'}]],
  '3.6': [[0, 'Capitulo', {num: 'MEDIA', titulo: 'Queda lo peor'}], [1, 'Llamada', {motivo: 'Vamos ya por la mitad. Suscríbete y activa la campanita antes de seguir'}]],

  // 4. El hijo, el hipódromo y el periodista
  '4.0': [[0, 'Capitulo', {num: 'TRES', titulo: 'El hijo'}]],
  '4.1': [[0, 'Hipodromo', {texto: 'TIJUANA · HIPÓDROMO DE AGUA CALIENTE'}], [1, 'Texto', {a: 'Casinos y apuestas', b: 'por todo México'}], [2, 'Prensa', {cab: 'SEMANARIO ZETA · TIJUANA', titular: 'ABRIL DE 1988: ASESINAN A HÉCTOR FÉLIX MIRANDA', s: D}]],
  '4.2': [[0, 'Documento', {cab: 'LA INVESTIGACIÓN', lineas: ['José Antonio Vera Palestina', 'Escolta del hipódromo', 'Otro guardia del mismo lugar'], marca: 1, s: D}], [1, 'Documento', {cab: 'SENTENCIA', lineas: ['Ambos condenados', '25 a 27 años, según la fuente'], marca: 0, firma: 'CULPABLES', s: D}]],
  '4.3': [[0, 'Texto', {a: 'Blancornelas acusa:', b: 'Hank Rhon dio la orden', s: C}], [1, 'Teorias', {activo: 2, estado: ['', '', 'INVESTIGADO'], entra: true}], [4, 'Texto', {a: 'Lo ha negado', b: 'siempre'}], [5, 'Documento', {cab: 'AL SALIR DE PRISIÓN', lineas: ['Vera Palestina', 'vuelve a trabajar', 'para Jorge Hank Rhon'], marca: 1, s: D}]],
  '4.4': [[0, 'Texto', {a: 'Lo probado:', b: 'trabajaban para él'}], [1, 'Teorias', {activo: 2, estado: ['', '', 'SIN PROBAR LA ORDEN'], entra: true}], [3, 'Texto', {a: 'CIDH', b: 'involucrada'}]],
  '4.5': [[0, 'Documento', {cab: 'VERSIÓN DE JORGE HANK RHON', lineas: ['También víctima', 'Nunca dio esa orden', 'Lealtad, no confesión'], marca: 0, s: C}], [2, 'Texto', {a: 'Sin autor intelectual', b: 'identificado por sentencia'}]],

  // 5. El giro que no encaja
  '5.0': [[0, 'Texto', {a: 'Vuelve al dato:', b: 'el sueldo de gobernador'}], [1, 'Tiempo', {hitos: [['1969', 'sueldo oficial'], ['1975', 'fin de mandato']], activo: 1}], [2, 'Texto', {a: 'Sus empresas ya', b: 'ganaban esa obra'}], [4, 'Documento', {cab: 'EL PATRÓN MÁS SIMPLE', lineas: ['Contratista y gobierno', 'en la misma mesa', 'familiar'], marca: 1, s: D}]],
  '5.1': [[0, 'Teorias', {activo: -1, estado: ['SIN PROBAR', 'SIN PROBAR', 'SIN PROBAR'], hasta: 2}], [2, 'Texto', {a: 'La pregunta', b: 'incómoda de verdad'}], [3, 'Documento', {cab: 'RESPUESTA DOCUMENTADA', lineas: ['Estado y negocio familiar', 'se mezclaron todo el tiempo', 'de forma visible'], marca: 1, s: D}]],

  // 6. Y no pasó nada
  '6.0': [[0, 'Texto', {a: 'No perdió', b: 'ningún cargo'}], [1, 'Texto', {a: 'Siguió siendo', b: 'figura fuerte del PRI'}], [2, 'Mapa', {rutas: [], puntos: ['nueva'], vista: [-74, 40.7, 3000], texto: 'SUS ÚLTIMOS MESES, EN TRATAMIENTO'}]],
  '6.1': [[0, 'Documento', {cab: 'LO QUE NUNCA HUBO', lineas: ['Juicio', 'Cargos', 'Sentencia judicial'], marca: -1, s: D}], [3, 'Cifra', {n: 2001, plano: true, pie: 'muere el 11 de agosto, "el Profesor"', s: D}]],
  '6.2': [[0, 'Texto', {a: 'Su peso en el PRI', b: 'no se apagó'}], [2, 'Flujo', {titulo: 'El Grupo Atlacomulco sigue', nodos: [['GOBERNADOR', ''], ['GOBERNADOR', ''], ['GOBERNADOR', '']], vuelta: 'UNA GENERACIÓN TRAS OTRA'}]],
  '6.3': [[0, 'Barras', {titulo: 'Un maestro que llega a gobernar', barras: [['Municipio', 160, 'TOLUCA'], ['Estado', 900, '10+ MILLONES DE HABITANTES'], ['Capital', 1400, 'CIUDAD DE MÉXICO']], max: 1500}], [1, 'Texto', {a: 'No es', b: 'una anécdota'}]],

  // 7. Las grietas de hoy
  '7.0': [[0, 'Texto', {a: '25 años después,', b: 'sigue en el centro'}], [1, 'Documento', {cab: 'HOY', lineas: ['Carlos Hank Rhon', 'controla Grupo Hermes', 'y buena parte de Banorte'], marca: 1, s: D}], [2, 'Cifra', {n: 2015, plano: true, pie: 'el nieto preside Banorte', s: D}], [3, 'Ranking', {titulo: 'Forbes México · hoy', filas: [['2020', '1.450 M $'], ['2026', '4.600 M $']]}],],
  '7.1': [[0, 'Hipodromo', {texto: 'JORGE HANK RHON · ALCALDE DE TIJUANA, 2004-2007'}], [1, 'Documento', {cab: 'ACUSACIONES (NUNCA CONDENAS)', lineas: ['Lavado de dinero', 'Armas sin licencia', 'Tráfico de animales exóticos'], marca: -1, s: N}], [3, 'Texto', {a: 'El caso Félix Miranda,', b: 'sigue abierto'}]],
  '7.2': [[0, 'Mapa', {rutas: [['atlacomulco', 'toluca'], ['toluca', 'cdmx']], puntos: ['atlacomulco', 'toluca', 'cdmx'], vista: [-99.4, 19.5, 2600], texto: 'EL GRUPO ATLACOMULCO, DESPUÉS DE HANK'}], [1, 'Documento', {cab: 'LA MISMA CANTERA', lineas: ['Enrique Peña Nieto', 'Gobernador 2005-2011', 'Presidente 2012-2018'], marca: 1, s: D}]],
  '7.3': [[0, 'Documento', {cab: 'VERSIÓN DE LA FAMILIA, HOY', lineas: ['Prócer de la política', 'Rivales sin pruebas', 'Trabajo legítimo'], marca: 0, s: C}], [2, 'Texto', {a: 'Ni la confirman', b: 'ni la contradicen del todo'}]],

  // 8. El veredicto
  '8.0': [[0, 'Capitulo', {num: 'FINAL', titulo: 'El veredicto'}], [1, 'Teorias', {activo: 0, entra: true}], [2, 'Documento', {cab: 'TEORÍA 1', lineas: ['Negocios lícitos', 'Rastreables, reales'], marca: 0, firma: 'DOCUMENTADO', s: D}]],
  '8.1': [[0, 'Teorias', {activo: 1, entra: true}], [1, 'Documento', {cab: 'TEORÍA 2', lineas: ['Narcotráfico', 'Informe desautorizado', 'Nunca ante un tribunal'], marca: 0, firma: 'SIN PROBAR', s: N}]],
  '8.2': [[0, 'Teorias', {activo: 2, entra: true}], [1, 'Documento', {cab: 'TEORÍA 3', lineas: ['Asesinato de Félix Miranda', 'Ejecutores, condenados', '¿La orden? sin probar'], marca: 2, firma: 'A MEDIAS', s: N}]],
  '8.3': [[0, 'Balanza', {izq: 'SUELDO FIJADO POR LEY', der: 'EMPRESA GANANDO CONTRATOS', inclina: 0, texto: 'LA CUARTA CERTEZA', s: D}], [1, 'Texto', {a: 'Sin narcotráfico', b: 'ni asesinatos, ya explica mucho'}]],
  '8.4': [[0, 'Texto', {a: 'Lo curioso:', b: 'aquí no hubo una quiebra'}], [1, 'Barras', {titulo: 'Lo que nunca pasó', barras: [['Banco que cerrara', 0, 'NUNCA'], ['Fraude en portada', 0, 'NUNCA'], ['El imperio sigue', 1500, 'EN PIE, HOY']], max: 1600}], [3, 'Cifra', {n: 2026, plano: true, pie: 'casi 100 años después del aula de Atlacomulco', s: D}], [4, 'Texto', {a: 'Un sistema', b: 'que sigue vivo'}]],
  '8.5': [[0, 'Documento', {cab: 'LO QUE NUNCA EXPLICÓ', lineas: ['De dónde salió', 'el primer millón'], marca: -1, s: N}], [2, 'Texto', {a: '¿4.600 millones', b: 'sin mezclar nunca?'}], [3, 'Texto', {a: 'Dilo en', b: 'los comentarios'}]],
  '8.6': [[0, 'Llamada', {motivo: 'Suscríbete y activa la campanita para la siguiente autopsia', siguiente: 'Otro imperio que tampoco se cayó solo'}]],
};
