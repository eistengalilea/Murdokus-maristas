import { Reto } from '../types';

/**
 * RETOS DE HISTORIA MARISTA — DIFICILES (9x9)
 * Archivo GENERADO por scripts/generar-retos.ts a partir de scripts/retos-fuente. No editar a mano.
 */
export const RETOS_MARISTA_DIFICILES: Reto[] = [
  {
    "id": "019-HM",
    "nombre": "El superior de 1830",
    "datos_juego": {
      "Tamano_Cuadricula": "9x9",
      "gridSize": 9,
      "categoria": "Orígenes de la Sociedad de María",
      "rasgos": [
        "estilo_maria",
        "espiritu_familia"
      ],
      "fuenteHistorica": "L’Hermitage · Lanfrey T. 1, caps. 6 y 7",
      "textoClave": "El 18 de diciembre de 1830, en nombre de Mons. de Pins, el vicario general Cattet nombró a Marcelino «superior titular de la Sociedad de María» en la diócesis de Lyon.",
      "contextoHistorico": "La revolución parisina del 27 al 29 de julio de 1830 derribó a los Borbones, desató un violento anticlericalismo y dejó sin firmar la autorización legal de los hermanos, que ya estaba preparada para el rey. Fue una catástrofe para Mons. de Pins, legitimista convencido. Los maristas aprovecharon el desconcierto: el 22 de octubre, una carta de Jean-Claude Colin anunció que Belley era el «centro de unidad» e invitó a los presbíteros de L’Hermitage a elegirse un superior. Entre el 3 y el 8 de diciembre eligieron a Champagnat.",
      "solucionExplicacion": "El responsable del nombramiento fue el vicario general Cattet. El arzobispado aceptó el hecho consumado de la elección y, el 18 de diciembre de 1830, Cattet nombró a Champagnat superior titular en nombre de Mons. de Pins, precisando que, como director de L’Hermitage, ya era superior de hecho. Los hermanos quedaron al margen de aquellas gestiones.",
      "storyIntro": "Otoño de 1830. París ha derribado al rey, la autorización de los hermanos se ha quedado sin firma y en Lyon el arzobispo está abatido. Mientras tanto, en L’Hermitage, los presbíteros maristas eligen a un superior. Reconstruye dónde estaba cada uno y descubre quién firmó el nombramiento.",
      "epilogue": "¡Caso resuelto! El nombramiento compensó mal la victoria del modelo de Colin: el centro de la Sociedad de María estaría en Belley. Aun así, el 8 de septiembre de 1831 los aspirantes maristas renovaron su consagración a María, como en Fourvière.",
      "subtitle": "Orígenes de la Sociedad de María · L’Hermitage · 9x9",
      "badge": "EL SUPERIOR DE 1830 · 9x9",
      "victimId": "MC",
      "murdererId": "CA",
      "rooms": {
        "arzobispado": {
          "id": "arzobispado",
          "name": "Arzobispado de Lyon",
          "shortName": "Arzobispado",
          "bgColor": "bg-red-100/70",
          "borderColor": "border-red-700/60",
          "textColor": "text-red-950",
          "tagColor": "bg-red-800 text-red-100",
          "description": "Despacho de los vicarios generales."
        },
        "oratorio_pins": {
          "id": "oratorio_pins",
          "name": "Oratorio del arzobispo",
          "shortName": "Oratorio",
          "bgColor": "bg-purple-100/70",
          "borderColor": "border-purple-700/60",
          "textColor": "text-purple-950",
          "tagColor": "bg-purple-800 text-purple-100",
          "description": "Capilla privada de Mons. de Pins."
        },
        "colegio_belley": {
          "id": "colegio_belley",
          "name": "Colegio de Belley",
          "shortName": "Belley",
          "bgColor": "bg-blue-100/70",
          "borderColor": "border-blue-700/60",
          "textColor": "text-blue-950",
          "tagColor": "bg-blue-800 text-blue-100",
          "description": "Colegio que dirigía Jean-Claude Colin desde 1829."
        },
        "fabrica_cintas": {
          "id": "fabrica_cintas",
          "name": "Fábrica de cintas",
          "shortName": "Fábrica",
          "bgColor": "bg-rose-100/70",
          "borderColor": "border-rose-700/60",
          "textColor": "text-rose-950",
          "tagColor": "bg-rose-800 text-rose-100",
          "description": "Taller de L’Hermitage que vigilaba el Sr. Séon."
        },
        "clase_novicios": {
          "id": "clase_novicios",
          "name": "Clase de los novicios",
          "shortName": "Clase",
          "bgColor": "bg-teal-100/70",
          "borderColor": "border-teal-700/60",
          "textColor": "text-teal-950",
          "tagColor": "bg-teal-800 text-teal-100",
          "description": "Aula de escritura, cálculo, canto y catecismo."
        },
        "escritorio": {
          "id": "escritorio",
          "name": "Escritorio de los capellanes",
          "shortName": "Escritorio",
          "bgColor": "bg-stone-100/70",
          "borderColor": "border-stone-700/60",
          "textColor": "text-stone-950",
          "tagColor": "bg-stone-800 text-stone-100",
          "description": "Mesa donde se redactaban reglas y estatutos."
        },
        "capilla_hermitage": {
          "id": "capilla_hermitage",
          "name": "Capilla de L’Hermitage",
          "shortName": "Capilla",
          "bgColor": "bg-indigo-100/70",
          "borderColor": "border-indigo-700/60",
          "textColor": "text-indigo-950",
          "tagColor": "bg-indigo-800 text-indigo-100",
          "description": "Lugar de oración de hermanos y presbíteros."
        }
      },
      "cellRooms": [
        [
          "arzobispado",
          "arzobispado",
          "oratorio_pins",
          "oratorio_pins",
          "oratorio_pins",
          "oratorio_pins",
          "oratorio_pins",
          "oratorio_pins",
          "oratorio_pins"
        ],
        [
          "arzobispado",
          "arzobispado",
          "oratorio_pins",
          "colegio_belley",
          "colegio_belley",
          "colegio_belley",
          "colegio_belley",
          "colegio_belley",
          "oratorio_pins"
        ],
        [
          "arzobispado",
          "arzobispado",
          "oratorio_pins",
          "colegio_belley",
          "fabrica_cintas",
          "colegio_belley",
          "colegio_belley",
          "colegio_belley",
          "colegio_belley"
        ],
        [
          "oratorio_pins",
          "oratorio_pins",
          "oratorio_pins",
          "escritorio",
          "fabrica_cintas",
          "colegio_belley",
          "colegio_belley",
          "colegio_belley",
          "colegio_belley"
        ],
        [
          "oratorio_pins",
          "escritorio",
          "escritorio",
          "escritorio",
          "fabrica_cintas",
          "clase_novicios",
          "colegio_belley",
          "colegio_belley",
          "clase_novicios"
        ],
        [
          "oratorio_pins",
          "escritorio",
          "escritorio",
          "fabrica_cintas",
          "fabrica_cintas",
          "clase_novicios",
          "clase_novicios",
          "clase_novicios",
          "clase_novicios"
        ],
        [
          "escritorio",
          "escritorio",
          "escritorio",
          "escritorio",
          "fabrica_cintas",
          "clase_novicios",
          "capilla_hermitage",
          "capilla_hermitage",
          "capilla_hermitage"
        ],
        [
          "escritorio",
          "escritorio",
          "escritorio",
          "escritorio",
          "fabrica_cintas",
          "capilla_hermitage",
          "capilla_hermitage",
          "capilla_hermitage",
          "capilla_hermitage"
        ],
        [
          "escritorio",
          "fabrica_cintas",
          "fabrica_cintas",
          "fabrica_cintas",
          "fabrica_cintas",
          "capilla_hermitage",
          "capilla_hermitage",
          "capilla_hermitage",
          "capilla_hermitage"
        ]
      ],
      "blockedObjects": {
        "2,0": {
          "emoji": "📜",
          "name": "Nombramiento",
          "evidenceCode": "EV-01",
          "description": "Documento del 18 de diciembre de 1830."
        },
        "1,3": {
          "emoji": "✉️",
          "name": "Carta del 22 de octubre",
          "evidenceCode": "EV-02",
          "description": "Anuncia que Belley es el centro de unidad."
        },
        "5,4": {
          "emoji": "🧵",
          "name": "Telar de cintas",
          "evidenceCode": "EV-03",
          "description": "Trabajo que ayudaba a sostener la casa."
        },
        "4,2": {
          "emoji": "📖",
          "name": "Estatutos de la Sociedad de María",
          "evidenceCode": "EV-04",
          "description": "Dieciséis artículos de letra de Pompallier."
        },
        "7,6": {
          "emoji": "🕯️",
          "name": "Cirio",
          "evidenceCode": "EV-05",
          "description": "Luz ante la imagen de María."
        }
      },
      "suspects": [
        {
          "id": "MC",
          "name": "Marcelino Champagnat",
          "role": "Director de L’Hermitage",
          "avatar": "🧑‍🏫",
          "color": "from-amber-600 to-amber-800",
          "isVictim": true,
          "clueText": "Elegido por sus cohermanos, esperaba la respuesta de la diócesis.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "arzobispado"
            },
            {
              "tipo": "borde",
              "lado": "norte"
            },
            {
              "tipo": "esteDe",
              "sospechoso": "CA"
            }
          ]
        },
        {
          "id": "CA",
          "name": "Sr. Cattet",
          "role": "Vicario general de Lyon",
          "avatar": "✍️",
          "color": "from-red-600 to-red-800",
          "isMurderer": true,
          "clueText": "Firmaba en nombre del arzobispo los asuntos de la Sociedad de María.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "arzobispado"
            }
          ]
        },
        {
          "id": "PI",
          "name": "Mons. de Pins",
          "role": "Administrador apostólico de Lyon",
          "avatar": "👴",
          "color": "from-blue-600 to-blue-800",
          "clueText": "Fiel a los Borbones, vivía la caída del rey como una catástrofe.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "oratorio_pins"
            },
            {
              "tipo": "filaObjeto",
              "objeto": "2,0"
            }
          ]
        },
        {
          "id": "CO",
          "name": "Jean-Claude Colin",
          "role": "Superior del colegio",
          "avatar": "🧔",
          "color": "from-emerald-600 to-emerald-800",
          "clueText": "Quería que todos los maristas tuvieran su centro en su diócesis.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "colegio_belley"
            }
          ]
        },
        {
          "id": "SE",
          "name": "Étienne Séon",
          "role": "Presbítero de L’Hermitage",
          "avatar": "🧑‍🦳",
          "color": "from-purple-600 to-purple-800",
          "clueText": "Se ocupaba de lo espiritual y de los telares, y soñaba con misionar.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "fabrica_cintas"
            },
            {
              "tipo": "filaObjeto",
              "objeto": "4,2"
            }
          ]
        },
        {
          "id": "BO",
          "name": "Sr. Bourdin",
          "role": "Presbítero de L’Hermitage",
          "avatar": "👨‍🏫",
          "color": "from-stone-600 to-stone-800",
          "clueText": "Enseñaba a los novicios escritura, cálculo, canto y catecismo.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "clase_novicios"
            },
            {
              "tipo": "esteDe",
              "sospechoso": "CO"
            },
            {
              "tipo": "columnaObjeto",
              "objeto": "7,6"
            }
          ]
        },
        {
          "id": "PO",
          "name": "Jean-Baptiste Pompallier",
          "role": "Director espiritual",
          "avatar": "🧑‍💼",
          "color": "from-teal-600 to-teal-800",
          "clueText": "Hacía muchas reglas y puso por escrito unos estatutos de la Sociedad.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "escritorio"
            }
          ]
        },
        {
          "id": "FR",
          "name": "Hermano François (Gabriel Rivat)",
          "role": "Hermano de L’Hermitage",
          "avatar": "🧑‍🎓",
          "color": "from-rose-600 to-rose-800",
          "clueText": "Rezaba por la casa sin saber lo que se decidía entre los presbíteros.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "capilla_hermitage"
            },
            {
              "tipo": "filaObjeto",
              "objeto": "7,6"
            }
          ]
        },
        {
          "id": "ST",
          "name": "Hermano Stanislas",
          "role": "Hermano de la casa",
          "avatar": "🧑‍🍳",
          "color": "from-indigo-600 to-indigo-800",
          "clueText": "Muy unido al fundador, llevaba un año con la sotana nueva de 1829.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "capilla_hermitage"
            },
            {
              "tipo": "borde",
              "lado": "este"
            }
          ]
        }
      ],
      "clues": [
        {
          "id": "c1",
          "text": "La revolución de julio impidió que el rey firmara la autorización legal de los hermanos.",
          "narrative": "",
          "relatedSuspects": [
            "PI"
          ]
        },
        {
          "id": "c2",
          "text": "El 22 de octubre llegó una carta: Belley sería el centro de unidad y L’Hermitage debía elegir superior.",
          "narrative": "",
          "relatedSuspects": [
            "CO"
          ]
        },
        {
          "id": "c3",
          "text": "Entre el 3 y el 8 de diciembre, los presbíteros de L’Hermitage eligieron a uno de ellos como rector provincial.",
          "narrative": "",
          "relatedSuspects": [
            "MC",
            "SE",
            "BO",
            "PO"
          ]
        },
        {
          "id": "c4",
          "text": "Los hermanos fueron tenidos al margen de la elección del superior.",
          "narrative": "",
          "relatedSuspects": [
            "FR",
            "ST"
          ]
        },
        {
          "id": "c5",
          "text": "El arzobispado aceptó el hecho consumado: uno de sus vicarios generales firmó el nombramiento.",
          "narrative": "",
          "relatedSuspects": [
            "CA",
            "MC"
          ]
        }
      ],
      "solution": {
        "MC": {
          "row": 0,
          "col": 1
        },
        "CA": {
          "row": 1,
          "col": 0
        },
        "PI": {
          "row": 2,
          "col": 2
        },
        "CO": {
          "row": 3,
          "col": 5
        },
        "SE": {
          "row": 4,
          "col": 4
        },
        "BO": {
          "row": 5,
          "col": 6
        },
        "PO": {
          "row": 6,
          "col": 3
        },
        "FR": {
          "row": 7,
          "col": 7
        },
        "ST": {
          "row": 8,
          "col": 8
        }
      }
    }
  },
  {
    "id": "020-HM",
    "nombre": "Marcelino en París",
    "datos_juego": {
      "Tamano_Cuadricula": "9x9",
      "gridSize": 9,
      "categoria": "La autorización legal",
      "rasgos": [
        "presencia",
        "sencillez"
      ],
      "fuenteHistorica": "L’Hermitage · Lanfrey T. 1, cap. 8; Tras las huellas, 5.11",
      "textoClave": "En 1838 Marcelino pasó meses en París buscando la autorización legal de los Hermanos Maristas, pero el ministro solo quería autorizarlos para los municipios pequeños.",
      "contextoHistorico": "El Estado protegía a los Hermanos de las Escuelas Cristianas y no quería reconocer nuevas sociedades de hermanos. El 2 de agosto de 1838, el hermano Anaclet escribió una carta de aprobación prudente: deseaba que el gobierno autorizara a los maristas «en las pequeñas localidades». Marcelino rechazó una autorización limitada a los municipios de menos de 1.000 habitantes, porque allí no podía vivir una comunidad de tres hermanos. Casi todas sus escuelas estaban en pueblos de 1.200 a 4.000 habitantes.",
      "solucionExplicacion": "El responsable del fracaso fue el ministro de Instrucción Pública: quería imponer la autorización solo para los pequeños municipios, mientras un alto funcionario le pedía a Marcelino fundar en una población mayor. Al aceptar esto último, Marcelino dejó al ministro en contradicción consigo mismo, pero no obtuvo la autorización: su obra solo fue tolerada.",
      "storyIntro": "París, 1838. Un sacerdote de campo, con sotana y sin contactos, recorre ministerios y despachos. En L’Hermitage, los hermanos esperan noticias. Alguien, desde su despacho, está cerrando la puerta a los Hermanos Maristas. Descubre dónde estaba cada uno y quién bloqueó la autorización.",
      "epilogue": "¡Caso resuelto! Marcelino volvió sin la autorización, pero no sin esperanza: «en la capital hay mucha más religión de lo que piensan las personas». La autorización llegaría en 1851, once años después de su muerte.",
      "subtitle": "La autorización legal · L’Hermitage · 9x9",
      "badge": "MARCELINO EN PARÍS · 9x9",
      "victimId": "MC",
      "murdererId": "SA",
      "rooms": {
        "ministerio": {
          "id": "ministerio",
          "name": "Ministerio de Instrucción Pública",
          "shortName": "Ministerio",
          "bgColor": "bg-red-100/70",
          "borderColor": "border-red-700/60",
          "textColor": "text-red-950",
          "tagColor": "bg-red-800 text-red-100",
          "description": "Despacho del ministro en París."
        },
        "oficinas": {
          "id": "oficinas",
          "name": "Oficinas del ministerio",
          "shortName": "Oficinas",
          "bgColor": "bg-stone-100/70",
          "borderColor": "border-stone-700/60",
          "textColor": "text-stone-950",
          "tagColor": "bg-stone-800 text-stone-100",
          "description": "Mesas de los altos funcionarios."
        },
        "casa_hec": {
          "id": "casa_hec",
          "name": "Casa de los Hermanos de las Escuelas Cristianas",
          "shortName": "Casa HEC",
          "bgColor": "bg-blue-100/70",
          "borderColor": "border-blue-700/60",
          "textColor": "text-blue-950",
          "tagColor": "bg-blue-800 text-blue-100",
          "description": "Sede de los hermanos de La Salle."
        },
        "diligencia": {
          "id": "diligencia",
          "name": "Parada de la diligencia",
          "shortName": "Parada",
          "bgColor": "bg-amber-100/70",
          "borderColor": "border-amber-700/60",
          "textColor": "text-amber-950",
          "tagColor": "bg-amber-800 text-amber-100",
          "description": "Alto en el camino hacia París."
        },
        "consejo": {
          "id": "consejo",
          "name": "Sala del consejo de L’Hermitage",
          "shortName": "Consejo",
          "bgColor": "bg-purple-100/70",
          "borderColor": "border-purple-700/60",
          "textColor": "text-purple-950",
          "tagColor": "bg-purple-800 text-purple-100",
          "description": "Donde se reunía el consejo cada domingo."
        },
        "capilla_hermitage": {
          "id": "capilla_hermitage",
          "name": "Capilla de L’Hermitage",
          "shortName": "Capilla",
          "bgColor": "bg-indigo-100/70",
          "borderColor": "border-indigo-700/60",
          "textColor": "text-indigo-950",
          "tagColor": "bg-indigo-800 text-indigo-100",
          "description": "Lugar de oración de la comunidad."
        },
        "bosque": {
          "id": "bosque",
          "name": "Bosques de L’Hermitage",
          "shortName": "Bosques",
          "bgColor": "bg-emerald-100/70",
          "borderColor": "border-emerald-700/60",
          "textColor": "text-emerald-950",
          "tagColor": "bg-emerald-800 text-emerald-100",
          "description": "Arboledas a orillas del Gier."
        }
      },
      "cellRooms": [
        [
          "ministerio",
          "ministerio",
          "ministerio",
          "ministerio",
          "oficinas",
          "oficinas",
          "casa_hec",
          "casa_hec",
          "casa_hec"
        ],
        [
          "ministerio",
          "ministerio",
          "ministerio",
          "oficinas",
          "oficinas",
          "oficinas",
          "casa_hec",
          "casa_hec",
          "casa_hec"
        ],
        [
          "bosque",
          "diligencia",
          "diligencia",
          "diligencia",
          "oficinas",
          "oficinas",
          "casa_hec",
          "casa_hec",
          "casa_hec"
        ],
        [
          "bosque",
          "diligencia",
          "diligencia",
          "diligencia",
          "oficinas",
          "oficinas",
          "casa_hec",
          "consejo",
          "consejo"
        ],
        [
          "bosque",
          "bosque",
          "diligencia",
          "diligencia",
          "diligencia",
          "consejo",
          "consejo",
          "consejo",
          "consejo"
        ],
        [
          "bosque",
          "bosque",
          "diligencia",
          "consejo",
          "diligencia",
          "consejo",
          "consejo",
          "consejo",
          "consejo"
        ],
        [
          "bosque",
          "bosque",
          "diligencia",
          "consejo",
          "consejo",
          "consejo",
          "capilla_hermitage",
          "capilla_hermitage",
          "capilla_hermitage"
        ],
        [
          "bosque",
          "bosque",
          "diligencia",
          "consejo",
          "capilla_hermitage",
          "capilla_hermitage",
          "capilla_hermitage",
          "capilla_hermitage",
          "capilla_hermitage"
        ],
        [
          "bosque",
          "bosque",
          "bosque",
          "bosque",
          "capilla_hermitage",
          "capilla_hermitage",
          "capilla_hermitage",
          "capilla_hermitage",
          "capilla_hermitage"
        ]
      ],
      "blockedObjects": {
        "1,1": {
          "emoji": "🗂️",
          "name": "Expediente de autorización",
          "evidenceCode": "EV-01",
          "description": "Papeles de la petición de los Hermanos Maristas."
        },
        "2,8": {
          "emoji": "📚",
          "name": "Libros escolares",
          "evidenceCode": "EV-02",
          "description": "No se los vendieron al precio de sus propias escuelas."
        },
        "2,1": {
          "emoji": "🪙",
          "name": "Céntimo",
          "evidenceCode": "EV-03",
          "description": "Moneda prometida a cambio de aprender el catecismo."
        },
        "4,0": {
          "emoji": "🌳",
          "name": "Castaño",
          "evidenceCode": "EV-04",
          "description": "Árbol de los bosques junto al río."
        }
      },
      "suspects": [
        {
          "id": "MC",
          "name": "Marcelino Champagnat",
          "role": "Fundador de los Hermanos Maristas",
          "avatar": "🧑‍🏫",
          "color": "from-amber-600 to-amber-800",
          "isVictim": true,
          "clueText": "Iba de visita en visita con sotana, y nadie lo insultó.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "ministerio"
            },
            {
              "tipo": "oesteDe",
              "sospechoso": "NI"
            },
            {
              "tipo": "esteDe",
              "sospechoso": "SA"
            }
          ]
        },
        {
          "id": "SA",
          "name": "Sr. de Salvandy",
          "role": "Ministro de Instrucción Pública",
          "avatar": "🎩",
          "color": "from-red-600 to-red-800",
          "isMurderer": true,
          "clueText": "Solo admitía a los nuevos hermanos en los pueblos más pequeños.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "ministerio"
            },
            {
              "tipo": "surDe",
              "sospechoso": "MC"
            }
          ]
        },
        {
          "id": "AF",
          "name": "Alto funcionario",
          "role": "Empleado del ministerio",
          "avatar": "🧑‍💼",
          "color": "from-blue-600 to-blue-800",
          "clueText": "Pedía a Marcelino que fundara en una población más importante.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "oficinas"
            },
            {
              "tipo": "filaObjeto",
              "objeto": "2,1"
            }
          ]
        },
        {
          "id": "AN",
          "name": "Hermano Anaclet",
          "role": "Hermano de las Escuelas Cristianas",
          "avatar": "🧑‍⚖️",
          "color": "from-emerald-600 to-emerald-800",
          "clueText": "Escribió una aprobación prudente para las pequeñas localidades.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "casa_hec"
            }
          ]
        },
        {
          "id": "NI",
          "name": "Niño pobre",
          "role": "Chiquillo del camino",
          "avatar": "👦",
          "color": "from-purple-600 to-purple-800",
          "clueText": "Marcelino le prometió un céntimo si aprendía el catecismo.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "diligencia"
            }
          ]
        },
        {
          "id": "FR",
          "name": "Hermano François (Gabriel Rivat)",
          "role": "Brazo derecho del fundador",
          "avatar": "🧑‍🎓",
          "color": "from-stone-600 to-stone-800",
          "clueText": "Llevaba la casa durante la ausencia de Marcelino.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "consejo"
            }
          ]
        },
        {
          "id": "MT",
          "name": "Padre Matricon",
          "role": "Capellán de L’Hermitage",
          "avatar": "🧑‍🦳",
          "color": "from-teal-600 to-teal-800",
          "clueText": "Nacido en el Bessat, vivía como un hermano más.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "capilla_hermitage"
            },
            {
              "tipo": "borde",
              "lado": "este"
            }
          ]
        },
        {
          "id": "BE",
          "name": "Padre Besson",
          "role": "Padre marista",
          "avatar": "🙏",
          "color": "from-rose-600 to-rose-800",
          "clueText": "Ayudaba al capellán en la atención de los hermanos.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "capilla_hermitage"
            },
            {
              "tipo": "oesteDe",
              "sospechoso": "AN"
            },
            {
              "tipo": "esteDe",
              "sospechoso": "AF"
            }
          ]
        },
        {
          "id": "HI",
          "name": "Hermano Hilarion",
          "role": "Hermano marista",
          "avatar": "🧑‍🌾",
          "color": "from-indigo-600 to-indigo-800",
          "clueText": "Recibió una carta en la que Marcelino le hablaba de la presencia de Dios.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "bosque"
            },
            {
              "tipo": "oesteDe",
              "sospechoso": "MC"
            },
            {
              "tipo": "borde",
              "lado": "sur"
            }
          ]
        }
      ],
      "clues": [
        {
          "id": "c1",
          "text": "«He realizado mis visitas con sotana sin recibir ningún insulto; ni siquiera me han llamado jesuita» (carta del 27 de mayo de 1838).",
          "narrative": "",
          "relatedSuspects": [
            "MC"
          ]
        },
        {
          "id": "c2",
          "text": "Uno quería limitar la autorización a los pequeños municipios; otro le pedía fundar en una población mayor.",
          "narrative": "",
          "relatedSuspects": [
            "SA",
            "AF"
          ]
        },
        {
          "id": "c3",
          "text": "El 2 de agosto de 1838 llegó una carta de los Hermanos de las Escuelas Cristianas.",
          "narrative": "",
          "relatedSuspects": [
            "AN"
          ]
        },
        {
          "id": "c4",
          "text": "En las calles de París, Marcelino se sentía como en los bosques de L’Hermitage, escribió el 18 de marzo de 1838.",
          "narrative": "",
          "relatedSuspects": [
            "MC",
            "HI"
          ]
        },
        {
          "id": "c5",
          "text": "Un consejo reunía cada domingo al fundador, al capellán y al hermano François.",
          "narrative": "",
          "relatedSuspects": [
            "FR",
            "MT"
          ]
        }
      ],
      "solution": {
        "MC": {
          "row": 0,
          "col": 2
        },
        "SA": {
          "row": 1,
          "col": 0
        },
        "AF": {
          "row": 2,
          "col": 4
        },
        "AN": {
          "row": 3,
          "col": 6
        },
        "NI": {
          "row": 4,
          "col": 3
        },
        "FR": {
          "row": 5,
          "col": 7
        },
        "MT": {
          "row": 6,
          "col": 8
        },
        "BE": {
          "row": 7,
          "col": 5
        },
        "HI": {
          "row": 8,
          "col": 1
        }
      }
    }
  },
  {
    "id": "021-HM",
    "nombre": "Los hermanos de Viviers",
    "datos_juego": {
      "Tamano_Cuadricula": "9x9",
      "gridSize": 9,
      "categoria": "Asumir la herencia",
      "rasgos": [
        "espiritu_familia",
        "estilo_maria"
      ],
      "fuenteHistorica": "L’Hermitage · Lanfrey T. 1, cap. 10",
      "textoClave": "El 23 de junio de 1842, Mons. Guibert, obispo de Viviers, propuso al hermano François unir sus hermanos a los Hermanos Maristas.",
      "contextoHistorico": "Tras la muerte de Champagnat, los Hermanos Maristas seguían sin autorización legal, pero tenían una identidad fuerte, mientras otras congregaciones autorizadas vegetaban. Desde marzo de 1842 se habían unido con los Hermanos de la Instrucción Cristiana de Saint-Paul-Trois-Châteaux, del Sr. Mazelier: cuatro maristas fueron enviados allí para transmitir el espíritu de L’Hermitage a unos cuarenta hermanos. El 15 de abril de 1844, Mons. Guibert firmó el contrato de unión, aprobado por el padre Colin, y se abrió un noviciado en La Bégude.",
      "solucionExplicacion": "El responsable de la unión fue Mons. Guibert: apenas firmado el acuerdo con Valence, propuso al hermano François unir los hermanos de Viviers al Instituto. Los acuerdos fueron rápidos y, el 2 de octubre de 1844, 22 antiguos hermanos de Viviers hicieron voto de obediencia y 9 los votos perpetuos. El Instituto pasó a tener cuatro provincias y cinco noviciados.",
      "storyIntro": "Verano de 1842. Hace dos años que murió el fundador y su obra, sin autorización legal, crece a toda velocidad. Acaba de firmarse la unión con Saint-Paul-Trois-Châteaux cuando llega otra propuesta desde el Ardèche. Descubre dónde estaba cada uno y quién quiso confiar sus hermanos a los maristas.",
      "epilogue": "¡Caso resuelto! En 1844 el Instituto contaba 610 miembros: L’Hermitage, el Nord, Vauban, Saint-Paul y La Bégude. En solo cuatro años, los efectivos casi se habían doblado.",
      "subtitle": "Asumir la herencia · L’Hermitage · 9x9",
      "badge": "LOS HERMANOS DE VIVIERS · 9x9",
      "victimId": "FR",
      "murdererId": "GU",
      "rooms": {
        "despacho": {
          "id": "despacho",
          "name": "Despacho del director general",
          "shortName": "Despacho",
          "bgColor": "bg-red-100/70",
          "borderColor": "border-red-700/60",
          "textColor": "text-red-950",
          "tagColor": "bg-red-800 text-red-100",
          "description": "Habitación de trabajo del hermano François en L’Hermitage."
        },
        "procura": {
          "id": "procura",
          "name": "Procura de L’Hermitage",
          "shortName": "Procura",
          "bgColor": "bg-stone-100/70",
          "borderColor": "border-stone-700/60",
          "textColor": "text-stone-950",
          "tagColor": "bg-stone-800 text-stone-100",
          "description": "Oficina de las cuentas de la casa."
        },
        "casa_colin": {
          "id": "casa_colin",
          "name": "Residencia del padre Colin",
          "shortName": "Residencia",
          "bgColor": "bg-blue-100/70",
          "borderColor": "border-blue-700/60",
          "textColor": "text-blue-950",
          "tagColor": "bg-blue-800 text-blue-100",
          "description": "Casa del superior general de la Sociedad de María."
        },
        "saint_paul": {
          "id": "saint_paul",
          "name": "Casa de Saint-Paul-Trois-Châteaux",
          "shortName": "Saint-Paul",
          "bgColor": "bg-amber-100/70",
          "borderColor": "border-amber-700/60",
          "textColor": "text-amber-950",
          "tagColor": "bg-amber-800 text-amber-100",
          "description": "Casa madre de los Hermanos de la Instrucción Cristiana."
        },
        "caminos_midi": {
          "id": "caminos_midi",
          "name": "Caminos del Midi",
          "shortName": "Caminos",
          "bgColor": "bg-orange-100/70",
          "borderColor": "border-orange-700/60",
          "textColor": "text-orange-950",
          "tagColor": "bg-orange-800 text-orange-100",
          "description": "Rutas hacia las nuevas casas del sur."
        },
        "noviciado_begude": {
          "id": "noviciado_begude",
          "name": "Noviciado de La Bégude",
          "shortName": "Noviciado",
          "bgColor": "bg-teal-100/70",
          "borderColor": "border-teal-700/60",
          "textColor": "text-teal-950",
          "tagColor": "bg-teal-800 text-teal-100",
          "description": "Casa de formación abierta tras la unión."
        },
        "capilla_begude": {
          "id": "capilla_begude",
          "name": "Capilla de La Bégude",
          "shortName": "Capilla",
          "bgColor": "bg-purple-100/70",
          "borderColor": "border-purple-700/60",
          "textColor": "text-purple-950",
          "tagColor": "bg-purple-800 text-purple-100",
          "description": "Donde los hermanos de Viviers hicieron sus votos."
        }
      },
      "cellRooms": [
        [
          "despacho",
          "despacho",
          "despacho",
          "despacho",
          "despacho",
          "despacho",
          "despacho",
          "despacho",
          "procura"
        ],
        [
          "despacho",
          "despacho",
          "casa_colin",
          "despacho",
          "despacho",
          "saint_paul",
          "saint_paul",
          "despacho",
          "procura"
        ],
        [
          "despacho",
          "casa_colin",
          "casa_colin",
          "casa_colin",
          "saint_paul",
          "saint_paul",
          "saint_paul",
          "procura",
          "procura"
        ],
        [
          "casa_colin",
          "casa_colin",
          "casa_colin",
          "casa_colin",
          "saint_paul",
          "procura",
          "procura",
          "procura",
          "procura"
        ],
        [
          "casa_colin",
          "casa_colin",
          "casa_colin",
          "saint_paul",
          "saint_paul",
          "saint_paul",
          "saint_paul",
          "saint_paul",
          "procura"
        ],
        [
          "caminos_midi",
          "caminos_midi",
          "caminos_midi",
          "caminos_midi",
          "caminos_midi",
          "capilla_begude",
          "noviciado_begude",
          "noviciado_begude",
          "procura"
        ],
        [
          "caminos_midi",
          "caminos_midi",
          "caminos_midi",
          "caminos_midi",
          "caminos_midi",
          "capilla_begude",
          "noviciado_begude",
          "noviciado_begude",
          "noviciado_begude"
        ],
        [
          "caminos_midi",
          "capilla_begude",
          "capilla_begude",
          "capilla_begude",
          "capilla_begude",
          "capilla_begude",
          "noviciado_begude",
          "noviciado_begude",
          "noviciado_begude"
        ],
        [
          "caminos_midi",
          "caminos_midi",
          "capilla_begude",
          "capilla_begude",
          "capilla_begude",
          "capilla_begude",
          "noviciado_begude",
          "noviciado_begude",
          "noviciado_begude"
        ]
      ],
      "blockedObjects": {
        "0,4": {
          "emoji": "✉️",
          "name": "Carta de Viviers",
          "evidenceCode": "EV-01",
          "description": "Propuesta de unión del 23 de junio de 1842."
        },
        "0,8": {
          "emoji": "🧮",
          "name": "Libro de cuentas",
          "evidenceCode": "EV-02",
          "description": "Deudas de 60.000 francos tras la muerte del fundador."
        },
        "4,0": {
          "emoji": "🖋️",
          "name": "Firma «Colin Sup»",
          "evidenceCode": "EV-03",
          "description": "Aprobación del contrato de unión."
        },
        "1,6": {
          "emoji": "📜",
          "name": "Autorización de 1823",
          "evidenceCode": "EV-04",
          "description": "Permiso oficial de los hermanos de Valence."
        },
        "7,5": {
          "emoji": "🪢",
          "name": "Cordón",
          "evidenceCode": "EV-05",
          "description": "Signo entregado en el voto de obediencia."
        }
      },
      "suspects": [
        {
          "id": "FR",
          "name": "Hermano François (Gabriel Rivat)",
          "role": "Director general",
          "avatar": "🧑‍🎓",
          "color": "from-amber-600 to-amber-800",
          "isVictim": true,
          "clueText": "Sucesor del fundador, a menudo enfermo, prefería la prudencia.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "despacho"
            },
            {
              "tipo": "norteDe",
              "sospechoso": "GU"
            },
            {
              "tipo": "oesteDe",
              "sospechoso": "JB"
            }
          ]
        },
        {
          "id": "GU",
          "name": "Mons. Guibert",
          "role": "Obispo de Viviers",
          "avatar": "🧑‍⚖️",
          "color": "from-red-600 to-red-800",
          "isMurderer": true,
          "clueText": "Sus hermanos diocesanos no prosperaban y buscaba quién los acogiera.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "despacho"
            }
          ]
        },
        {
          "id": "LM",
          "name": "Hermano Louis-Marie",
          "role": "Asistente, encargado de las finanzas",
          "avatar": "🧾",
          "color": "from-blue-600 to-blue-800",
          "clueText": "Desde 1842 llevaba las cuentas de una casa endeudada.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "procura"
            }
          ]
        },
        {
          "id": "CO",
          "name": "Padre Jean-Claude Colin",
          "role": "Superior general de la Sociedad de María",
          "avatar": "🧔",
          "color": "from-emerald-600 to-emerald-800",
          "clueText": "Superior de los hermanos hasta 1845, nada importante se hacía sin él.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "casa_colin"
            },
            {
              "tipo": "borde",
              "lado": "oeste"
            },
            {
              "tipo": "norteDe",
              "sospechoso": "MZ"
            }
          ]
        },
        {
          "id": "MZ",
          "name": "Sr. Mazelier",
          "role": "Superior de los hermanos de Saint-Paul",
          "avatar": "👴",
          "color": "from-purple-600 to-purple-800",
          "clueText": "Su congregación estaba autorizada, pero le faltaban vocaciones.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "saint_paul"
            }
          ]
        },
        {
          "id": "JB",
          "name": "Hermano Jean-Baptiste",
          "role": "Asistente para el Midi",
          "avatar": "🚶",
          "color": "from-stone-600 to-stone-800",
          "clueText": "Se encargaba de las provincias del sur y viajaba sin descanso.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "caminos_midi"
            }
          ]
        },
        {
          "id": "LB",
          "name": "Hermano Louis-Bernardin",
          "role": "Provincial",
          "avatar": "🧑‍🏫",
          "color": "from-teal-600 to-teal-800",
          "clueText": "Llegó como provincial para formar a los nuevos novicios.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "noviciado_begude"
            },
            {
              "tipo": "oesteDe",
              "sospechoso": "GU"
            },
            {
              "tipo": "surDe",
              "sospechoso": "JB"
            }
          ]
        },
        {
          "id": "BE",
          "name": "Padre Besson",
          "role": "Capellán",
          "avatar": "🙏",
          "color": "from-rose-600 to-rose-800",
          "clueText": "Acompañó a los hermanos como capellán durante treinta años.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "capilla_begude"
            },
            {
              "tipo": "junto_objeto",
              "objeto": "7,5"
            },
            {
              "tipo": "oesteDe",
              "sospechoso": "MZ"
            }
          ]
        },
        {
          "id": "EV",
          "name": "Antiguo hermano de Viviers",
          "role": "Hermano diocesano",
          "avatar": "🧑",
          "color": "from-indigo-600 to-indigo-800",
          "clueText": "El 2 de octubre de 1844 prometió obediencia al nuevo Instituto.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "capilla_begude"
            },
            {
              "tipo": "esteDe",
              "sospechoso": "JB"
            }
          ]
        }
      ],
      "clues": [
        {
          "id": "c1",
          "text": "Desde marzo de 1842, cuatro Hermanos Maristas fueron enviados a Saint-Paul para desarrollar el noviciado.",
          "narrative": "",
          "relatedSuspects": [
            "MZ"
          ]
        },
        {
          "id": "c2",
          "text": "El contrato de unión del 15 de abril de 1844 fue aprobado por el superior de la Sociedad de María.",
          "narrative": "",
          "relatedSuspects": [
            "CO"
          ]
        },
        {
          "id": "c3",
          "text": "Un provincial y un capellán llegaron para la nueva provincia.",
          "narrative": "",
          "relatedSuspects": [
            "LB",
            "BE"
          ]
        },
        {
          "id": "c4",
          "text": "El 2 de octubre de 1844, 22 antiguos hermanos de Viviers hicieron voto de obediencia.",
          "narrative": "",
          "relatedSuspects": [
            "EV"
          ]
        },
        {
          "id": "c5",
          "text": "La propuesta llegó al Rdo. hermano François cuando apenas se había firmado el acuerdo con Valence.",
          "narrative": "",
          "relatedSuspects": [
            "FR",
            "GU"
          ]
        }
      ],
      "solution": {
        "FR": {
          "row": 0,
          "col": 1
        },
        "GU": {
          "row": 1,
          "col": 7
        },
        "LM": {
          "row": 2,
          "col": 8
        },
        "CO": {
          "row": 3,
          "col": 0
        },
        "MZ": {
          "row": 4,
          "col": 5
        },
        "JB": {
          "row": 5,
          "col": 2
        },
        "LB": {
          "row": 6,
          "col": 6
        },
        "BE": {
          "row": 7,
          "col": 4
        },
        "EV": {
          "row": 8,
          "col": 3
        }
      }
    }
  },
  {
    "id": "022-HM",
    "nombre": "El segundo nacimiento",
    "datos_juego": {
      "Tamano_Cuadricula": "9x9",
      "gridSize": 9,
      "categoria": "La autorización legal",
      "rasgos": [
        "amor_trabajo",
        "espiritu_familia"
      ],
      "fuenteHistorica": "L’Hermitage · Lanfrey T. 1, cap. 10",
      "textoClave": "El 20 de junio de 1851, el príncipe-presidente Louis-Napoléon firmó el decreto que reconocía a los Hermanitos de María como establecimiento de utilidad pública.",
      "contextoHistorico": "Champagnat había fracasado una y otra vez en obtener la autorización legal. Tras su muerte hubo nuevos intentos en 1841-1842 y en 1846, también fallidos. Caída la Monarquía de Julio en 1848, el hermano François reanudó las gestiones el 28 de febrero de 1849 ante el conde de Montalembert, defensor de la libertad de enseñanza, y el Sr. Falloux, promotor de la ley que pronto suprimiría el monopolio universitario. En enero de 1851, Mons. Parisis, obispo de Langres y diputado, hizo suya la causa marista.",
      "solucionExplicacion": "El responsable de la firma fue el príncipe-presidente Louis-Napoléon. En marzo de 1851, los hermanos François y Louis-Marie fueron a París para mover el asunto y, el 20 de junio, el decreto quedó firmado. Para el Instituto fue «como un segundo nacimiento»: llegó justo a tiempo para dar bases sólidas a una congregación que había casi triplicado su personal.",
      "storyIntro": "Primavera de 1851. Lo que Marcelino no consiguió en vida está a punto de lograrse: dos hermanos han viajado a París, un obispo diputado defiende su causa y una firma puede cambiarlo todo. Descubre dónde estaba cada uno y quién firmó, por fin, la autorización.",
      "epilogue": "¡Caso resuelto! Con la autorización en la mano, el Instituto celebró su primer capítulo general (1852-1854) y se dio unas Reglas de gobierno. El 11 de junio de 1852, la carta del capítulo a todos los hermanos llevaba como primera firma la del «hermano François, superior general».",
      "subtitle": "La autorización legal · L’Hermitage · 9x9",
      "badge": "EL SEGUNDO NACIMIENTO · 9x9",
      "victimId": "FR",
      "murdererId": "LN",
      "rooms": {
        "eliseo": {
          "id": "eliseo",
          "name": "Despacho del príncipe-presidente",
          "shortName": "Presidencia",
          "bgColor": "bg-red-100/70",
          "borderColor": "border-red-700/60",
          "textColor": "text-red-950",
          "tagColor": "bg-red-800 text-red-100",
          "description": "Donde se firmaban los decretos del gobierno."
        },
        "posada": {
          "id": "posada",
          "name": "Alojamiento en París",
          "shortName": "Alojamiento",
          "bgColor": "bg-stone-100/70",
          "borderColor": "border-stone-700/60",
          "textColor": "text-stone-950",
          "tagColor": "bg-stone-800 text-stone-100",
          "description": "Cuarto modesto de los hermanos durante su viaje."
        },
        "asamblea": {
          "id": "asamblea",
          "name": "Asamblea Nacional",
          "shortName": "Asamblea",
          "bgColor": "bg-blue-100/70",
          "borderColor": "border-blue-700/60",
          "textColor": "text-blue-950",
          "tagColor": "bg-blue-800 text-blue-100",
          "description": "Cámara de los diputados de la Segunda República."
        },
        "salon_falloux": {
          "id": "salon_falloux",
          "name": "Salón del Sr. Falloux",
          "shortName": "Salón",
          "bgColor": "bg-amber-100/70",
          "borderColor": "border-amber-700/60",
          "textColor": "text-amber-950",
          "tagColor": "bg-amber-800 text-amber-100",
          "description": "Donde se preparaba la ley de libertad de enseñanza."
        },
        "hermitage": {
          "id": "hermitage",
          "name": "Casa de L’Hermitage",
          "shortName": "L’Hermitage",
          "bgColor": "bg-purple-100/70",
          "borderColor": "border-purple-700/60",
          "textColor": "text-purple-950",
          "tagColor": "bg-purple-800 text-purple-100",
          "description": "Casa madre, ya demasiado pequeña para tantos hermanos."
        },
        "casa_colin": {
          "id": "casa_colin",
          "name": "Residencia del padre Colin",
          "shortName": "Residencia",
          "bgColor": "bg-indigo-100/70",
          "borderColor": "border-indigo-700/60",
          "textColor": "text-indigo-950",
          "tagColor": "bg-indigo-800 text-indigo-100",
          "description": "Casa del superior general de los Padres Maristas."
        },
        "caminos": {
          "id": "caminos",
          "name": "Caminos de las visitas",
          "shortName": "Caminos",
          "bgColor": "bg-orange-100/70",
          "borderColor": "border-orange-700/60",
          "textColor": "text-orange-950",
          "tagColor": "bg-orange-800 text-orange-100",
          "description": "Rutas entre las casas del Centro y del Midi."
        }
      },
      "cellRooms": [
        [
          "eliseo",
          "eliseo",
          "eliseo",
          "asamblea",
          "posada",
          "posada",
          "posada",
          "posada",
          "posada"
        ],
        [
          "eliseo",
          "eliseo",
          "eliseo",
          "asamblea",
          "posada",
          "posada",
          "posada",
          "posada",
          "posada"
        ],
        [
          "eliseo",
          "eliseo",
          "asamblea",
          "asamblea",
          "posada",
          "posada",
          "posada",
          "posada",
          "posada"
        ],
        [
          "eliseo",
          "asamblea",
          "asamblea",
          "asamblea",
          "asamblea",
          "asamblea",
          "salon_falloux",
          "salon_falloux",
          "caminos"
        ],
        [
          "hermitage",
          "hermitage",
          "asamblea",
          "hermitage",
          "asamblea",
          "asamblea",
          "salon_falloux",
          "salon_falloux",
          "caminos"
        ],
        [
          "hermitage",
          "hermitage",
          "hermitage",
          "hermitage",
          "asamblea",
          "asamblea",
          "salon_falloux",
          "salon_falloux",
          "caminos"
        ],
        [
          "hermitage",
          "hermitage",
          "hermitage",
          "hermitage",
          "casa_colin",
          "casa_colin",
          "salon_falloux",
          "caminos",
          "caminos"
        ],
        [
          "casa_colin",
          "casa_colin",
          "casa_colin",
          "casa_colin",
          "casa_colin",
          "casa_colin",
          "caminos",
          "caminos",
          "caminos"
        ],
        [
          "casa_colin",
          "casa_colin",
          "casa_colin",
          "casa_colin",
          "casa_colin",
          "casa_colin",
          "casa_colin",
          "caminos",
          "caminos"
        ]
      ],
      "blockedObjects": {
        "1,5": {
          "emoji": "🧳",
          "name": "Maleta de viaje",
          "evidenceCode": "EV-01",
          "description": "Equipaje de los dos hermanos llegados en marzo."
        },
        "5,3": {
          "emoji": "📘",
          "name": "Borrador de la Regla",
          "evidenceCode": "EV-02",
          "description": "Los superiores trabajaban en ella desde hacía años."
        },
        "7,7": {
          "emoji": "🐴",
          "name": "Caballo",
          "evidenceCode": "EV-03",
          "description": "Montura del visitador."
        }
      },
      "suspects": [
        {
          "id": "FR",
          "name": "Hermano François (Gabriel Rivat)",
          "role": "Superior de los hermanos",
          "avatar": "🧑‍🎓",
          "color": "from-amber-600 to-amber-800",
          "isVictim": true,
          "clueText": "Llevaba desde 1849 tocando puertas por la causa del Instituto.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "eliseo"
            }
          ]
        },
        {
          "id": "LN",
          "name": "Louis-Napoléon Bonaparte",
          "role": "Príncipe-presidente",
          "avatar": "🎖️",
          "color": "from-red-600 to-red-800",
          "isMurderer": true,
          "clueText": "Tenía en su mano la firma que los maristas esperaban desde hacía décadas.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "eliseo"
            },
            {
              "tipo": "norteDe",
              "sospechoso": "LM"
            },
            {
              "tipo": "filaObjeto",
              "objeto": "1,5"
            },
            {
              "tipo": "esteDe",
              "sospechoso": "FR"
            }
          ]
        },
        {
          "id": "LM",
          "name": "Hermano Louis-Marie",
          "role": "Asistente",
          "avatar": "🧾",
          "color": "from-blue-600 to-blue-800",
          "clueText": "Viajó a París en marzo de 1851 para mover el asunto.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "posada"
            }
          ]
        },
        {
          "id": "PA",
          "name": "Mons. Parisis",
          "role": "Obispo de Langres y diputado",
          "avatar": "🧑‍⚖️",
          "color": "from-emerald-600 to-emerald-800",
          "clueText": "Desde enero de 1851 había hecho suya la causa marista.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "asamblea"
            },
            {
              "tipo": "norteDe",
              "sospechoso": "MO"
            },
            {
              "tipo": "esteDe",
              "sospechoso": "LN"
            }
          ]
        },
        {
          "id": "MO",
          "name": "Conde de Montalembert",
          "role": "Defensor de la libertad de enseñanza",
          "avatar": "🎩",
          "color": "from-purple-600 to-purple-800",
          "clueText": "Había recibido al hermano François en 1849.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "asamblea"
            },
            {
              "tipo": "oesteDe",
              "sospechoso": "CO"
            }
          ]
        },
        {
          "id": "FA",
          "name": "Sr. Falloux",
          "role": "Promotor de la ley de 1850",
          "avatar": "🧑‍💼",
          "color": "from-stone-600 to-stone-800",
          "clueText": "Su ley iba a suprimir el monopolio de la Universidad.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "salon_falloux"
            },
            {
              "tipo": "filaObjeto",
              "objeto": "5,3"
            }
          ]
        },
        {
          "id": "JB",
          "name": "Hermano Jean-Baptiste",
          "role": "Asistente",
          "avatar": "✒️",
          "color": "from-teal-600 to-teal-800",
          "clueText": "Trabajaba con los demás superiores en la futura regla.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "hermitage"
            },
            {
              "tipo": "esteDe",
              "sospechoso": "PA"
            }
          ]
        },
        {
          "id": "CO",
          "name": "Padre Jean-Claude Colin",
          "role": "Superior general de los Padres Maristas",
          "avatar": "🧔",
          "color": "from-rose-600 to-rose-800",
          "clueText": "Había dejado a los hermanos gobernarse con su propio superior.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "casa_colin"
            }
          ]
        },
        {
          "id": "AV",
          "name": "Hermano Avit",
          "role": "Visitador del Centro y del Midi",
          "avatar": "🚶",
          "color": "from-indigo-600 to-indigo-800",
          "clueText": "Desde 1848 recorría casi todas las casas del Instituto.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "caminos"
            },
            {
              "tipo": "borde",
              "lado": "sur"
            },
            {
              "tipo": "oesteDe",
              "sospechoso": "LM"
            }
          ]
        }
      ],
      "clues": [
        {
          "id": "c1",
          "text": "El 28 de febrero de 1849, el hermano François reanudó las gestiones ante un conde y un futuro legislador.",
          "narrative": "",
          "relatedSuspects": [
            "FR",
            "MO",
            "FA"
          ]
        },
        {
          "id": "c2",
          "text": "En enero de 1851, un obispo diputado se tomó a pecho la causa marista.",
          "narrative": "",
          "relatedSuspects": [
            "PA"
          ]
        },
        {
          "id": "c3",
          "text": "En marzo, dos hermanos se dirigieron a París para mover el asunto.",
          "narrative": "",
          "relatedSuspects": [
            "FR",
            "LM"
          ]
        },
        {
          "id": "c4",
          "text": "Desde 1845 el superior de los Padres Maristas había liberado a los hermanos de su dependencia.",
          "narrative": "",
          "relatedSuspects": [
            "CO"
          ]
        },
        {
          "id": "c5",
          "text": "En septiembre de 1848, un hermano fue nombrado visitador único del Centro y del Midi.",
          "narrative": "",
          "relatedSuspects": [
            "AV"
          ]
        }
      ],
      "solution": {
        "FR": {
          "row": 0,
          "col": 0
        },
        "LN": {
          "row": 1,
          "col": 1
        },
        "LM": {
          "row": 2,
          "col": 8
        },
        "PA": {
          "row": 3,
          "col": 2
        },
        "MO": {
          "row": 4,
          "col": 4
        },
        "FA": {
          "row": 5,
          "col": 6
        },
        "JB": {
          "row": 6,
          "col": 3
        },
        "CO": {
          "row": 7,
          "col": 5
        },
        "AV": {
          "row": 8,
          "col": 7
        }
      }
    }
  },
  {
    "id": "023-HM",
    "nombre": "El batán de L’Hermitage",
    "datos_juego": {
      "Tamano_Cuadricula": "9x9",
      "gridSize": 9,
      "categoria": "Asumir la herencia",
      "rasgos": [
        "espiritu_familia",
        "amor_trabajo"
      ],
      "fuenteHistorica": "L’Hermitage · Lanfrey T. 1, cap. 10",
      "textoClave": "En una carta del 26 de mayo de 1841, el hermano Louis-Marie contó al hermano François que el padre Colin rechazaba con decisión el proyecto de un batán en L’Hermitage.",
      "contextoHistorico": "Tras la muerte de Champagnat, los hermanos quedaron gobernados por un director general, el hermano François, y dos asistentes, Louis-Marie y Jean-Baptiste, sin que se hubieran definido sus poderes. Por encima de ellos estaba el padre Colin, superior general de la Sociedad de María. Unos apoyaban construir un batán en L’Hermitage; otros lo desaprobaban. La casa debía 60.000 francos, su situación ante París y Roma era precaria, ese año hubo muchas salidas y el público esperaba para ver cómo irían las cosas sin el fundador.",
      "solucionExplicacion": "El responsable del rechazo fue el padre Colin. Ya en vida de Champagnat desconfiaba de su modo aventurado de administrar. Exigió pagar primero las deudas, reprochó que no se hubiera deliberado en consejo con los principales hermanos antes de presentarle el plano y el presupuesto, y añadió: «Están ustedes de viaje cada uno por su lado, no se entienden ni estando juntos». También pidió ser menos severos con los hermanos: «No dejarles nunca suponer que su salida les es indiferente».",
      "storyIntro": "Primavera de 1841. Hace menos de un año que murió el fundador. En L’Hermitage, endeudada y sin autorización legal, unos sueñan con un batán junto al río y otros temen nuevas deudas. Alguien, desde lejos, va a decidir. Reconstruye dónde estaba cada uno y descubre quién echó abajo el proyecto.",
      "epilogue": "¡Caso resuelto! El batán no se construyó. En los años 1840-1844 el padre Colin fue clave para devolver la confianza a los hermanos y tranquilizar al público. Mientras tanto, el director general y sus asistentes aprendieron, a tientas, a repartirse el gobierno: los famosos «tres uno».",
      "subtitle": "Asumir la herencia · L’Hermitage · 9x9",
      "badge": "EL BATÁN DE L’HERMITAGE · 9x9",
      "victimId": "LM",
      "murdererId": "CO",
      "rooms": {
        "residencia_colin": {
          "id": "residencia_colin",
          "name": "Residencia del padre Colin",
          "shortName": "Residencia",
          "bgColor": "bg-red-100/70",
          "borderColor": "border-red-700/60",
          "textColor": "text-red-950",
          "tagColor": "bg-red-800 text-red-100",
          "description": "Casa del superior general de la Sociedad de María."
        },
        "despacho": {
          "id": "despacho",
          "name": "Despacho del director general",
          "shortName": "Despacho",
          "bgColor": "bg-purple-100/70",
          "borderColor": "border-purple-700/60",
          "textColor": "text-purple-950",
          "tagColor": "bg-purple-800 text-purple-100",
          "description": "Habitación de trabajo del hermano François en L’Hermitage."
        },
        "orillas_gier": {
          "id": "orillas_gier",
          "name": "Orillas del Gier",
          "shortName": "Orillas",
          "bgColor": "bg-blue-100/70",
          "borderColor": "border-blue-700/60",
          "textColor": "text-blue-950",
          "tagColor": "bg-blue-800 text-blue-100",
          "description": "Donde se pensaba instalar el batán."
        },
        "caminos": {
          "id": "caminos",
          "name": "Caminos de las escuelas",
          "shortName": "Caminos",
          "bgColor": "bg-orange-100/70",
          "borderColor": "border-orange-700/60",
          "textColor": "text-orange-950",
          "tagColor": "bg-orange-800 text-orange-100",
          "description": "Rutas entre las casas de los hermanos."
        },
        "capilla": {
          "id": "capilla",
          "name": "Capilla de L’Hermitage",
          "shortName": "Capilla",
          "bgColor": "bg-indigo-100/70",
          "borderColor": "border-indigo-700/60",
          "textColor": "text-indigo-950",
          "tagColor": "bg-indigo-800 text-indigo-100",
          "description": "Lugar de oración de la comunidad."
        },
        "oficina_provincial": {
          "id": "oficina_provincial",
          "name": "Oficina del provincial",
          "shortName": "Provincial",
          "bgColor": "bg-stone-100/70",
          "borderColor": "border-stone-700/60",
          "textColor": "text-stone-950",
          "tagColor": "bg-stone-800 text-stone-100",
          "description": "Donde se trataban los asuntos de los hermanos."
        },
        "escuela": {
          "id": "escuela",
          "name": "Escuela de pueblo",
          "shortName": "Escuela",
          "bgColor": "bg-teal-100/70",
          "borderColor": "border-teal-700/60",
          "textColor": "text-teal-950",
          "tagColor": "bg-teal-800 text-teal-100",
          "description": "Clase de un hermano maestro."
        }
      },
      "cellRooms": [
        [
          "residencia_colin",
          "residencia_colin",
          "residencia_colin",
          "residencia_colin",
          "residencia_colin",
          "caminos",
          "caminos",
          "orillas_gier",
          "orillas_gier"
        ],
        [
          "residencia_colin",
          "residencia_colin",
          "residencia_colin",
          "residencia_colin",
          "caminos",
          "caminos",
          "caminos",
          "caminos",
          "orillas_gier"
        ],
        [
          "despacho",
          "despacho",
          "despacho",
          "despacho",
          "despacho",
          "capilla",
          "capilla",
          "caminos",
          "orillas_gier"
        ],
        [
          "despacho",
          "despacho",
          "despacho",
          "despacho",
          "capilla",
          "capilla",
          "capilla",
          "caminos",
          "orillas_gier"
        ],
        [
          "despacho",
          "despacho",
          "despacho",
          "capilla",
          "capilla",
          "capilla",
          "capilla",
          "caminos",
          "orillas_gier"
        ],
        [
          "despacho",
          "despacho",
          "despacho",
          "oficina_provincial",
          "capilla",
          "capilla",
          "capilla",
          "caminos",
          "orillas_gier"
        ],
        [
          "despacho",
          "oficina_provincial",
          "oficina_provincial",
          "oficina_provincial",
          "capilla",
          "capilla",
          "caminos",
          "caminos",
          "orillas_gier"
        ],
        [
          "oficina_provincial",
          "oficina_provincial",
          "oficina_provincial",
          "oficina_provincial",
          "oficina_provincial",
          "oficina_provincial",
          "escuela",
          "caminos",
          "orillas_gier"
        ],
        [
          "oficina_provincial",
          "oficina_provincial",
          "oficina_provincial",
          "oficina_provincial",
          "oficina_provincial",
          "escuela",
          "escuela",
          "escuela",
          "escuela"
        ]
      ],
      "blockedObjects": {
        "2,1": {
          "emoji": "✉️",
          "name": "Carta del 26 de mayo de 1841",
          "evidenceCode": "EV-01",
          "description": "Relato de lo que dijo el padre Colin."
        },
        "4,8": {
          "emoji": "⚙️",
          "name": "Rueda del batán",
          "evidenceCode": "EV-02",
          "description": "Máquina para abatanar paños, aún en proyecto."
        },
        "6,6": {
          "emoji": "🐴",
          "name": "Caballo",
          "evidenceCode": "EV-03",
          "description": "Montura de los superiores en sus viajes."
        }
      },
      "suspects": [
        {
          "id": "LM",
          "name": "Hermano Louis-Marie",
          "role": "Asistente del director general",
          "avatar": "🧾",
          "color": "from-amber-600 to-amber-800",
          "isVictim": true,
          "clueText": "Escuchó al superior y lo contó todo por carta el 26 de mayo.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "residencia_colin"
            }
          ]
        },
        {
          "id": "CO",
          "name": "Padre Jean-Claude Colin",
          "role": "Superior general de la Sociedad de María",
          "avatar": "🧔",
          "color": "from-red-600 to-red-800",
          "isMurderer": true,
          "clueText": "Ya en vida de Champagnat desconfiaba de su modo aventurado de administrar.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "residencia_colin"
            },
            {
              "tipo": "oesteDe",
              "sospechoso": "LM"
            },
            {
              "tipo": "junto_objeto",
              "objeto": "2,1"
            }
          ]
        },
        {
          "id": "FR",
          "name": "Hermano François (Gabriel Rivat)",
          "role": "Director general",
          "avatar": "🧑‍🎓",
          "color": "from-blue-600 to-blue-800",
          "clueText": "Apoyaba el proyecto, aunque no tenía el empuje del fundador.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "despacho"
            },
            {
              "tipo": "filaObjeto",
              "objeto": "2,1"
            }
          ]
        },
        {
          "id": "JM",
          "name": "Hermano Jean-Marie",
          "role": "Hermano de la casa",
          "avatar": "🧑‍🔧",
          "color": "from-emerald-600 to-emerald-800",
          "clueText": "Veía en el batán un trabajo que ayudaría a sostener a la comunidad.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "orillas_gier"
            },
            {
              "tipo": "norteDe",
              "sospechoso": "JB"
            }
          ]
        },
        {
          "id": "JB",
          "name": "Hermano Jean-Baptiste",
          "role": "Asistente",
          "avatar": "🚶",
          "color": "from-purple-600 to-purple-800",
          "clueText": "Asmático y muy activo, desaprobaba el batán.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "caminos"
            }
          ]
        },
        {
          "id": "SY",
          "name": "Hermano Sylvestre",
          "role": "Hermano joven",
          "avatar": "🙏",
          "color": "from-stone-600 to-stone-800",
          "clueText": "Tentado de hacerse presbítero, dudaba de su vocación.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "capilla"
            },
            {
              "tipo": "esteDe",
              "sospechoso": "ST"
            },
            {
              "tipo": "surDe",
              "sospechoso": "JB"
            }
          ]
        },
        {
          "id": "ST",
          "name": "Hermano Stanislas",
          "role": "Hermano de la casa",
          "avatar": "🧑‍🍳",
          "color": "from-teal-600 to-teal-800",
          "clueText": "Fiel compañero del fundador, rezaba por la obra huérfana.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "capilla"
            },
            {
              "tipo": "filaObjeto",
              "objeto": "6,6"
            }
          ]
        },
        {
          "id": "CH",
          "name": "Padre Cholleton",
          "role": "Padre marista encargado de los hermanos",
          "avatar": "👴",
          "color": "from-rose-600 to-rose-800",
          "clueText": "Cuando un hermano caía, le enseñaba enseguida la puerta.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "oficina_provincial"
            },
            {
              "tipo": "esteDe",
              "sospechoso": "LM"
            }
          ]
        },
        {
          "id": "AV",
          "name": "Hermano Avit",
          "role": "Hermano maestro",
          "avatar": "🧑‍🏫",
          "color": "from-indigo-600 to-indigo-800",
          "clueText": "Años después juzgaría que el director general no dominaba las voluntades.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "escuela"
            },
            {
              "tipo": "surDe",
              "sospechoso": "CH"
            },
            {
              "tipo": "columnaObjeto",
              "objeto": "6,6"
            }
          ]
        }
      ],
      "clues": [
        {
          "id": "c1",
          "text": "El proyecto del batán parecía apoyado por el director general y por el hermano Jean-Marie.",
          "narrative": "",
          "relatedSuspects": [
            "FR",
            "JM"
          ]
        },
        {
          "id": "c2",
          "text": "Los dos asistentes, Jean-Baptiste y Louis-Marie, desaprobaban el batán.",
          "narrative": "",
          "relatedSuspects": [
            "JB",
            "LM"
          ]
        },
        {
          "id": "c3",
          "text": "Ese mismo año hubo muchas salidas, y un hermano pidió hacerse presbítero.",
          "narrative": "",
          "relatedSuspects": [
            "SY"
          ]
        },
        {
          "id": "c4",
          "text": "El superior de la Sociedad de María criticaba el rigor de quien despedía a los hermanos a la primera caída.",
          "narrative": "",
          "relatedSuspects": [
            "CO",
            "CH"
          ]
        },
        {
          "id": "c5",
          "text": "«Están ustedes de viaje cada uno por su lado, no se entienden ni estando juntos.»",
          "narrative": "",
          "relatedSuspects": [
            "CO",
            "LM"
          ]
        },
        {
          "id": "c6",
          "text": "Un cronista escribiría que el director general era meticuloso y daba demasiada importancia a faltas ligeras.",
          "narrative": "",
          "relatedSuspects": [
            "AV",
            "FR"
          ]
        }
      ],
      "solution": {
        "LM": {
          "row": 0,
          "col": 2
        },
        "CO": {
          "row": 1,
          "col": 1
        },
        "FR": {
          "row": 2,
          "col": 0
        },
        "JM": {
          "row": 3,
          "col": 8
        },
        "JB": {
          "row": 4,
          "col": 7
        },
        "SY": {
          "row": 5,
          "col": 5
        },
        "ST": {
          "row": 6,
          "col": 4
        },
        "CH": {
          "row": 7,
          "col": 3
        },
        "AV": {
          "row": 8,
          "col": 6
        }
      }
    }
  },
  {
    "id": "024-HM",
    "nombre": "Los relojes del capítulo",
    "datos_juego": {
      "Tamano_Cuadricula": "9x9",
      "gridSize": 9,
      "categoria": "Asumir la herencia",
      "rasgos": [
        "sencillez",
        "espiritu_familia"
      ],
      "fuenteHistorica": "L’Hermitage · Lanfrey T. 1, cap. 10",
      "textoClave": "En la primera sesión del capítulo general (31 de mayo-15 de junio de 1852), unos pocos capitulares impidieron que los tres superiores prohibieran los relojes e hicieran votar por aclamación el uso de las medias de tela.",
      "contextoHistorico": "Con la autorización legal de 1851, el Instituto, que casi había triplicado su personal, necesitaba una regla definitiva. Los superiores llevaban seis años trabajando en ella. Para el capítulo prepararon una lista de 68 elegibles que favorecía a los antiguos y a los directores, y muchos hermanos lo criticaron. En las sesiones, dos capitulares declararon que votarían todo lo que propusiera el régimen y dos tercios no se atrevían a tomar la palabra. Hubo sesiones movidas y quejas anónimas.",
      "solucionExplicacion": "El responsable fue el hermano Avit, secretario del capítulo. En sus Anales presume de haber sido uno de los capaces de hacer oposición que impidieron a los tres superiores prohibir los relojes y votar las medias de tela por aclamación. Hablaba según su conciencia, sin preocuparse de adulaciones, y algunos lo contaban, sin razón, entre los «rojos».",
      "storyIntro": "Verano de 1852. Por primera vez, los hermanos se reúnen en capítulo general para darse una regla. Los superiores quieren orden y uniformidad; algunos capitulares, en cambio, se atreven a hablar. Alguien ha frenado dos propuestas del régimen. Descubre dónde estaba cada uno y quién salvó los relojes.",
      "epilogue": "¡Caso resuelto! El capítulo terminó en 1854 con unas Reglas de gobierno y un nuevo voto de estabilidad. Cuando Avit se levantó para emitirlo en 1856, «se produjo un rumor de sorpresa casi general». Aquellos debates afectaron mucho al hermano François, cuya salud empeoró.",
      "subtitle": "Asumir la herencia · L’Hermitage · 9x9",
      "badge": "LOS RELOJES DEL CAPÍTULO · 9x9",
      "victimId": "FR",
      "murdererId": "AV",
      "rooms": {
        "sala_capitular": {
          "id": "sala_capitular",
          "name": "Sala capitular",
          "shortName": "Sala capitular",
          "bgColor": "bg-red-100/70",
          "borderColor": "border-red-700/60",
          "textColor": "text-red-950",
          "tagColor": "bg-red-800 text-red-100",
          "description": "Donde debatían los miembros del capítulo general."
        },
        "sala_regimen": {
          "id": "sala_regimen",
          "name": "Sala del régimen",
          "shortName": "Régimen",
          "bgColor": "bg-purple-100/70",
          "borderColor": "border-purple-700/60",
          "textColor": "text-purple-950",
          "tagColor": "bg-purple-800 text-purple-100",
          "description": "Donde se reunían los superiores."
        },
        "capilla": {
          "id": "capilla",
          "name": "Capilla de L’Hermitage",
          "shortName": "Capilla",
          "bgColor": "bg-indigo-100/70",
          "borderColor": "border-indigo-700/60",
          "textColor": "text-indigo-950",
          "tagColor": "bg-indigo-800 text-indigo-100",
          "description": "Lugar de oración de la comunidad."
        },
        "archivo": {
          "id": "archivo",
          "name": "Archivo de L’Hermitage",
          "shortName": "Archivo",
          "bgColor": "bg-stone-100/70",
          "borderColor": "border-stone-700/60",
          "textColor": "text-stone-950",
          "tagColor": "bg-stone-800 text-stone-100",
          "description": "Papeles y escritos del fundador."
        },
        "la_valla": {
          "id": "la_valla",
          "name": "Casa de La Valla",
          "shortName": "La Valla",
          "bgColor": "bg-amber-100/70",
          "borderColor": "border-amber-700/60",
          "textColor": "text-amber-950",
          "tagColor": "bg-amber-800 text-amber-100",
          "description": "Primera casa de los hermanos."
        },
        "casa_padres": {
          "id": "casa_padres",
          "name": "Casa de los Padres Maristas",
          "shortName": "Casa SM",
          "bgColor": "bg-blue-100/70",
          "borderColor": "border-blue-700/60",
          "textColor": "text-blue-950",
          "tagColor": "bg-blue-800 text-blue-100",
          "description": "Residencia de un padre consultado por los superiores."
        },
        "refectorio": {
          "id": "refectorio",
          "name": "Refectorio",
          "shortName": "Refectorio",
          "bgColor": "bg-teal-100/70",
          "borderColor": "border-teal-700/60",
          "textColor": "text-teal-950",
          "tagColor": "bg-teal-800 text-teal-100",
          "description": "Comedor de los capitulares."
        }
      },
      "cellRooms": [
        [
          "capilla",
          "capilla",
          "sala_capitular",
          "sala_capitular",
          "sala_capitular",
          "sala_capitular",
          "sala_capitular",
          "sala_capitular",
          "sala_capitular"
        ],
        [
          "capilla",
          "capilla",
          "sala_capitular",
          "sala_regimen",
          "sala_capitular",
          "sala_capitular",
          "sala_capitular",
          "sala_capitular",
          "sala_capitular"
        ],
        [
          "capilla",
          "capilla",
          "sala_regimen",
          "sala_regimen",
          "sala_regimen",
          "sala_regimen",
          "casa_padres",
          "archivo",
          "archivo"
        ],
        [
          "capilla",
          "capilla",
          "capilla",
          "sala_regimen",
          "sala_regimen",
          "sala_regimen",
          "casa_padres",
          "archivo",
          "archivo"
        ],
        [
          "capilla",
          "capilla",
          "la_valla",
          "sala_regimen",
          "sala_regimen",
          "casa_padres",
          "casa_padres",
          "archivo",
          "archivo"
        ],
        [
          "capilla",
          "la_valla",
          "la_valla",
          "casa_padres",
          "sala_regimen",
          "casa_padres",
          "casa_padres",
          "archivo",
          "archivo"
        ],
        [
          "la_valla",
          "la_valla",
          "la_valla",
          "casa_padres",
          "casa_padres",
          "casa_padres",
          "refectorio",
          "archivo",
          "archivo"
        ],
        [
          "la_valla",
          "la_valla",
          "la_valla",
          "casa_padres",
          "casa_padres",
          "refectorio",
          "refectorio",
          "archivo",
          "archivo"
        ],
        [
          "la_valla",
          "la_valla",
          "refectorio",
          "refectorio",
          "refectorio",
          "refectorio",
          "refectorio",
          "archivo",
          "archivo"
        ]
      ],
      "blockedObjects": {
        "0,2": {
          "emoji": "⌚",
          "name": "Reloj de bolsillo",
          "evidenceCode": "EV-01",
          "description": "Los superiores querían prohibir su uso."
        },
        "3,7": {
          "emoji": "📜",
          "name": "Escrito del fundador",
          "evidenceCode": "EV-02",
          "description": "Hoja que hablaba del voto de estabilidad."
        },
        "3,6": {
          "emoji": "✉️",
          "name": "Carta del 14 de abril de 1852",
          "evidenceCode": "EV-03",
          "description": "Observaciones severas sobre el proyecto de regla."
        },
        "8,3": {
          "emoji": "🧦",
          "name": "Medias de tela",
          "evidenceCode": "EV-04",
          "description": "Prenda que se quería imponer por aclamación."
        }
      },
      "suspects": [
        {
          "id": "FR",
          "name": "Hermano François (Gabriel Rivat)",
          "role": "Superior general",
          "avatar": "🧑‍🎓",
          "color": "from-amber-600 to-amber-800",
          "isVictim": true,
          "clueText": "Presidía los debates, cada vez más afectado por sus dolores de cabeza.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "sala_capitular"
            },
            {
              "tipo": "filaObjeto",
              "objeto": "0,2"
            }
          ]
        },
        {
          "id": "AV",
          "name": "Hermano Avit",
          "role": "Secretario del capítulo",
          "avatar": "✍️",
          "color": "from-red-600 to-red-800",
          "isMurderer": true,
          "clueText": "Hablaba según su conciencia, sin preocuparse de adulaciones.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "sala_capitular"
            }
          ]
        },
        {
          "id": "LM",
          "name": "Hermano Louis-Marie",
          "role": "Asistente",
          "avatar": "🧾",
          "color": "from-blue-600 to-blue-800",
          "clueText": "Controlaba de cerca los informes de las sesiones.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "sala_regimen"
            }
          ]
        },
        {
          "id": "JB",
          "name": "Hermano Jean-Baptiste",
          "role": "Asistente",
          "avatar": "📘",
          "color": "from-emerald-600 to-emerald-800",
          "clueText": "Llevaba seis años trabajando con los otros superiores en la regla.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "sala_regimen"
            }
          ]
        },
        {
          "id": "CO",
          "name": "Padre Jean-Claude Colin",
          "role": "Superior general de los Padres Maristas",
          "avatar": "🧔",
          "color": "from-purple-600 to-purple-800",
          "clueText": "El 4 de junio dijo a los hermanos que Dios quería que tuvieran su propio superior.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "capilla"
            }
          ]
        },
        {
          "id": "SY",
          "name": "Hermano Sylvestre",
          "role": "Hermano antiguo",
          "avatar": "🙏",
          "color": "from-stone-600 to-stone-800",
          "clueText": "Nunca había oído al fundador hablar del voto de estabilidad.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "archivo"
            },
            {
              "tipo": "oesteDe",
              "sospechoso": "FR"
            }
          ]
        },
        {
          "id": "DV",
          "name": "Director de la primera casa",
          "role": "Hermano director",
          "avatar": "😠",
          "color": "from-teal-600 to-teal-800",
          "clueText": "Hacía campaña contra los superiores y acabó dejando la congregación.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "la_valla"
            },
            {
              "tipo": "borde",
              "lado": "oeste"
            }
          ]
        },
        {
          "id": "LA",
          "name": "Padre Lagniet",
          "role": "Padre consultado",
          "avatar": "🧑‍🦳",
          "color": "from-rose-600 to-rose-800",
          "clueText": "Juzgaba las reglas propuestas demasiado minuciosas.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "casa_padres"
            },
            {
              "tipo": "junto_objeto",
              "objeto": "8,3"
            }
          ]
        },
        {
          "id": "HN",
          "name": "Hermano del Nord",
          "role": "Capitular",
          "avatar": "🧑",
          "color": "from-indigo-600 to-indigo-800",
          "clueText": "Reprochaba que los profesos no pudieran elegir a quienes gozaban de su confianza.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "refectorio"
            },
            {
              "tipo": "junto_objeto",
              "objeto": "8,3"
            },
            {
              "tipo": "esteDe",
              "sospechoso": "LM"
            }
          ]
        }
      ],
      "clues": [
        {
          "id": "c1",
          "text": "Un capitular del Nord, «de los más capaces de la época», criticó el modo de elegir a los miembros del capítulo.",
          "narrative": "",
          "relatedSuspects": [
            "HN"
          ]
        },
        {
          "id": "c2",
          "text": "El 14 de abril de 1852, un padre consultado respondió con observaciones severas al proyecto de regla.",
          "narrative": "",
          "relatedSuspects": [
            "LA"
          ]
        },
        {
          "id": "c3",
          "text": "El 4 de junio, el superior de los Padres Maristas pronunció ante el capítulo un verdadero testamento espiritual.",
          "narrative": "",
          "relatedSuspects": [
            "CO"
          ]
        },
        {
          "id": "c4",
          "text": "Una carta pública del superior general, leída ante el capítulo, condenó duramente al director de La Valla.",
          "narrative": "",
          "relatedSuspects": [
            "FR",
            "DV"
          ]
        },
        {
          "id": "c5",
          "text": "Los informes de las sesiones no recogen nada de esto: un asistente los controlaba de cerca.",
          "narrative": "",
          "relatedSuspects": [
            "LM"
          ]
        },
        {
          "id": "c6",
          "text": "Ante cada capitular se hizo circular un escrito de puño y letra de Champagnat sobre el voto de estabilidad.",
          "narrative": "",
          "relatedSuspects": [
            "SY",
            "JB"
          ]
        }
      ],
      "solution": {
        "FR": {
          "row": 0,
          "col": 8
        },
        "AV": {
          "row": 1,
          "col": 6
        },
        "LM": {
          "row": 2,
          "col": 2
        },
        "JB": {
          "row": 3,
          "col": 5
        },
        "CO": {
          "row": 4,
          "col": 1
        },
        "SY": {
          "row": 5,
          "col": 7
        },
        "DV": {
          "row": 6,
          "col": 0
        },
        "LA": {
          "row": 7,
          "col": 3
        },
        "HN": {
          "row": 8,
          "col": 4
        }
      }
    }
  },
  {
    "id": "025-HM",
    "nombre": "La nueva casa madre",
    "datos_juego": {
      "Tamano_Cuadricula": "9x9",
      "gridSize": 9,
      "categoria": "Asumir la herencia",
      "rasgos": [
        "amor_trabajo",
        "espiritu_familia"
      ],
      "fuenteHistorica": "Saint-Genis-Laval · Lanfrey T. 1, cap. 10",
      "textoClave": "En 1853, el párroco de Saint-Genis-Laval sacó a los superiores de su indecisión: se ofreció como intermediario y, el 1 de julio, los hermanos compraron la propiedad del Montet por 230.000 francos.",
      "contextoHistorico": "L’Hermitage, demasiado apartada y demasiado pequeña, ya no bastaba para un Instituto en pleno crecimiento. El hermano Louis-Marie, primer asistente, que había vivido poco tiempo allí con Champagnat, quería una casa madre en un lugar mucho más estratégico, cerca de Lyon. El párroco de Saint-Genis-Laval llegó para negociar la apertura de una escuela primaria y propuso servir de intermediario para comprar una hermosa propiedad de casi 12 hectáreas.",
      "solucionExplicacion": "El responsable de la compra fue el párroco de Saint-Genis-Laval: vino a pedir una escuela y acabó desbloqueando la decisión de los superiores. De 1854 a 1858, bajo las órdenes del hermano Louis-Marie, se levantó un vasto edificio, y en agosto-septiembre de 1858 la comunidad de L’Hermitage se trasladó allí.",
      "storyIntro": "Año 1853. Los hermanos no dejan de crecer y la vieja casa del valle del Gier se ha quedado pequeña. Los superiores dudan: ¿dónde construir la nueva casa madre? Un visitante inesperado va a inclinar la balanza. Descubre dónde estaba cada uno y quién abrió la puerta de Saint-Genis-Laval.",
      "epilogue": "¡Caso resuelto! En la asamblea del 18 al 20 de julio de 1860, el hermano François cedió la administración del Instituto al hermano Louis-Marie y se retiró a L’Hermitage, «el gran relicario del padre Champagnat». Desde entonces, la congregación tuvo un valle inspirado distinto de su centro de mando.",
      "subtitle": "Asumir la herencia · Saint-Genis-Laval · 9x9",
      "badge": "LA NUEVA CASA MADRE · 9x9",
      "victimId": "LM",
      "murdererId": "PA",
      "rooms": {
        "montet": {
          "id": "montet",
          "name": "Propiedad del Montet",
          "shortName": "Montet",
          "bgColor": "bg-red-100/70",
          "borderColor": "border-red-700/60",
          "textColor": "text-red-950",
          "tagColor": "bg-red-800 text-red-100",
          "description": "Finca de casi 12 hectáreas en Saint-Genis-Laval."
        },
        "obras": {
          "id": "obras",
          "name": "Obras de la nueva casa",
          "shortName": "Obras",
          "bgColor": "bg-amber-100/70",
          "borderColor": "border-amber-700/60",
          "textColor": "text-amber-950",
          "tagColor": "bg-amber-800 text-amber-100",
          "description": "Vasto edificio levantado de 1854 a 1858."
        },
        "hermitage": {
          "id": "hermitage",
          "name": "Casa de L’Hermitage",
          "shortName": "L’Hermitage",
          "bgColor": "bg-purple-100/70",
          "borderColor": "border-purple-700/60",
          "textColor": "text-purple-950",
          "tagColor": "bg-purple-800 text-purple-100",
          "description": "Antigua casa madre en un valle solitario."
        },
        "escritorio": {
          "id": "escritorio",
          "name": "Escritorio del asistente",
          "shortName": "Escritorio",
          "bgColor": "bg-stone-100/70",
          "borderColor": "border-stone-700/60",
          "textColor": "text-stone-950",
          "tagColor": "bg-stone-800 text-stone-100",
          "description": "Mesa donde se redactaban los libros del Instituto."
        },
        "nord": {
          "id": "nord",
          "name": "Provincia del Nord",
          "shortName": "Nord",
          "bgColor": "bg-blue-100/70",
          "borderColor": "border-blue-700/60",
          "textColor": "text-blue-950",
          "tagColor": "bg-blue-800 text-blue-100",
          "description": "Pequeña provincia del norte de Francia."
        },
        "caminos": {
          "id": "caminos",
          "name": "Caminos de las visitas",
          "shortName": "Caminos",
          "bgColor": "bg-orange-100/70",
          "borderColor": "border-orange-700/60",
          "textColor": "text-orange-950",
          "tagColor": "bg-orange-800 text-orange-100",
          "description": "Rutas entre las casas del Centro y del Midi."
        }
      },
      "cellRooms": [
        [
          "hermitage",
          "hermitage",
          "hermitage",
          "montet",
          "montet",
          "montet",
          "montet",
          "montet",
          "montet"
        ],
        [
          "hermitage",
          "hermitage",
          "hermitage",
          "hermitage",
          "montet",
          "montet",
          "montet",
          "montet",
          "montet"
        ],
        [
          "hermitage",
          "hermitage",
          "hermitage",
          "hermitage",
          "hermitage",
          "escritorio",
          "montet",
          "nord",
          "montet"
        ],
        [
          "escritorio",
          "escritorio",
          "hermitage",
          "escritorio",
          "escritorio",
          "escritorio",
          "nord",
          "nord",
          "nord"
        ],
        [
          "escritorio",
          "escritorio",
          "escritorio",
          "escritorio",
          "nord",
          "nord",
          "nord",
          "nord",
          "nord"
        ],
        [
          "escritorio",
          "escritorio",
          "obras",
          "obras",
          "nord",
          "nord",
          "nord",
          "nord",
          "nord"
        ],
        [
          "obras",
          "obras",
          "obras",
          "obras",
          "caminos",
          "caminos",
          "caminos",
          "caminos",
          "nord"
        ],
        [
          "obras",
          "obras",
          "obras",
          "obras",
          "obras",
          "caminos",
          "caminos",
          "caminos",
          "caminos"
        ],
        [
          "obras",
          "obras",
          "obras",
          "obras",
          "caminos",
          "caminos",
          "caminos",
          "caminos",
          "caminos"
        ]
      ],
      "blockedObjects": {
        "3,4": {
          "emoji": "📘",
          "name": "Manuscrito de la Vida",
          "evidenceCode": "EV-01",
          "description": "Biografía del fundador escrita en 1854-1856."
        },
        "8,7": {
          "emoji": "🐴",
          "name": "Caballo",
          "evidenceCode": "EV-02",
          "description": "Montura del visitador."
        },
        "5,7": {
          "emoji": "🗺️",
          "name": "Mapa de las escuelas",
          "evidenceCode": "EV-03",
          "description": "Casas de la provincia del norte."
        }
      },
      "suspects": [
        {
          "id": "LM",
          "name": "Hermano Louis-Marie",
          "role": "Primer asistente",
          "avatar": "🧾",
          "color": "from-amber-600 to-amber-800",
          "isVictim": true,
          "clueText": "Quería una casa madre bien situada para una congregación en pleno crecimiento.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "montet"
            },
            {
              "tipo": "norteDe",
              "sospechoso": "PA"
            }
          ]
        },
        {
          "id": "PA",
          "name": "Párroco de Saint-Genis-Laval",
          "role": "Cura del pueblo",
          "avatar": "⛪",
          "color": "from-red-600 to-red-800",
          "isMurderer": true,
          "clueText": "Vino a negociar una escuela primaria y se ofreció como intermediario.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "montet"
            },
            {
              "tipo": "oesteDe",
              "sospechoso": "AV"
            },
            {
              "tipo": "esteDe",
              "sospechoso": "LM"
            }
          ]
        },
        {
          "id": "FR",
          "name": "Hermano François (Gabriel Rivat)",
          "role": "Superior general",
          "avatar": "🧑‍🎓",
          "color": "from-blue-600 to-blue-800",
          "clueText": "La grandeza del nuevo edificio le planteaba un problema.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "hermitage"
            },
            {
              "tipo": "columnaObjeto",
              "objeto": "3,4"
            }
          ]
        },
        {
          "id": "SY",
          "name": "Hermano Sylvestre",
          "role": "Hermano memorialista",
          "avatar": "🙏",
          "color": "from-emerald-600 to-emerald-800",
          "clueText": "Veía la antigua casa como una ciudad santa en un lugar solitario.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "hermitage"
            }
          ]
        },
        {
          "id": "JB",
          "name": "Hermano Jean-Baptiste",
          "role": "Asistente para el Midi",
          "avatar": "✒️",
          "color": "from-purple-600 to-purple-800",
          "clueText": "Entre 1854 y 1856 redactaba la biografía del fundador.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "escritorio"
            }
          ]
        },
        {
          "id": "PS",
          "name": "Hermano Pascal",
          "role": "Nuevo asistente",
          "avatar": "🧑‍💼",
          "color": "from-stone-600 to-stone-800",
          "clueText": "Dirigía la pequeña provincia del norte de Francia.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "nord"
            },
            {
              "tipo": "junto_objeto",
              "objeto": "5,7"
            }
          ]
        },
        {
          "id": "AV",
          "name": "Hermano Avit",
          "role": "Visitador",
          "avatar": "🚶",
          "color": "from-teal-600 to-teal-800",
          "clueText": "Siempre cáustico, no tenía ninguna prisa por ver la nueva construcción.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "caminos"
            }
          ]
        },
        {
          "id": "CT",
          "name": "Contratista",
          "role": "Constructor",
          "avatar": "👷",
          "color": "from-rose-600 to-rose-800",
          "clueText": "Levantaba el edificio bajo las órdenes del primer asistente.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "obras"
            },
            {
              "tipo": "surDe",
              "sospechoso": "AV"
            },
            {
              "tipo": "norteDe",
              "sospechoso": "HV"
            },
            {
              "tipo": "esteDe",
              "sospechoso": "SY"
            }
          ]
        },
        {
          "id": "HV",
          "name": "Hermano curioso",
          "role": "Hermano joven",
          "avatar": "🧑",
          "color": "from-indigo-600 to-indigo-800",
          "clueText": "Como la mayoría, se apresuró a ir a ver el nuevo edificio.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "obras"
            },
            {
              "tipo": "borde",
              "lado": "oeste"
            }
          ]
        }
      ],
      "clues": [
        {
          "id": "c1",
          "text": "En 1853, un párroco llegó a negociar la apertura de una escuela primaria.",
          "narrative": "",
          "relatedSuspects": [
            "PA"
          ]
        },
        {
          "id": "c2",
          "text": "El 1 de julio de 1853 los hermanos compraron la propiedad por 230.000 francos.",
          "narrative": "",
          "relatedSuspects": [
            "LM",
            "PA"
          ]
        },
        {
          "id": "c3",
          "text": "«Es muy natural que a la vaca le guste su ternero», diría el superior general del primer asistente.",
          "narrative": "",
          "relatedSuspects": [
            "FR",
            "LM"
          ]
        },
        {
          "id": "c4",
          "text": "«Alguien se mostró fácil para autorizarlo», escribió el visitador sobre las visitas a la nueva construcción.",
          "narrative": "",
          "relatedSuspects": [
            "AV",
            "HV"
          ]
        },
        {
          "id": "c5",
          "text": "Desde 1852, un asistente gobernaba el Midi y redactaba los libros del Instituto; otro, nuevo, dirigía el Nord.",
          "narrative": "",
          "relatedSuspects": [
            "JB",
            "PS"
          ]
        },
        {
          "id": "c6",
          "text": "Un memorialista describía la vieja casa del Gier como una «ciudad santa».",
          "narrative": "",
          "relatedSuspects": [
            "SY"
          ]
        }
      ],
      "solution": {
        "LM": {
          "row": 0,
          "col": 5
        },
        "PA": {
          "row": 1,
          "col": 6
        },
        "FR": {
          "row": 2,
          "col": 4
        },
        "SY": {
          "row": 3,
          "col": 2
        },
        "JB": {
          "row": 4,
          "col": 1
        },
        "PS": {
          "row": 5,
          "col": 8
        },
        "AV": {
          "row": 6,
          "col": 7
        },
        "CT": {
          "row": 7,
          "col": 3
        },
        "HV": {
          "row": 8,
          "col": 0
        }
      }
    }
  },
  {
    "id": "026-HM",
    "nombre": "La memoria del fundador",
    "datos_juego": {
      "Tamano_Cuadricula": "9x9",
      "gridSize": 9,
      "categoria": "Elaboración de la doctrina",
      "rasgos": [
        "presencia",
        "espiritu_familia"
      ],
      "fuenteHistorica": "L’Hermitage · Lanfrey T. 1, cap. 11",
      "textoClave": "Según el hermano Jean-Baptiste, su trabajo de biógrafo empezó con la visita del padre Maîtrepierre a L’Hermitage, dieciocho meses después de la muerte del fundador, para pedir en nombre del padre Colin que se recogieran notas sobre Champagnat.",
      "contextoHistorico": "Desde la muerte de Champagnat, el 6 de junio de 1840, los hermanos querían conservar su memoria. La circular del 10 de agosto de 1841 pidió enviar a la casa madre recuerdos, cartas, instrucciones y sentencias del fundador. El hermano François, director general y uno de sus primeros discípulos, no quiso encargarse de escribir la biografía por sus muchas ocupaciones y sus dolores de cabeza. La Vida apareció en 1856, «por uno de sus primeros discípulos», escrita sobre todo con testimonios de hermanos: hasta 105.",
      "solucionExplicacion": "El responsable del encargo fue el padre Maîtrepierre: con su visita, en nombre del padre Colin, el hermano Jean-Baptiste se puso a la obra. Lanfrey advierte que este relato no encaja del todo con otros documentos, porque el hermano François ya había empezado a reunir recuerdos desde 1840. La Vida, redactada en 1854-1856, es más obra de un grupo de discípulos que de un solo autor.",
      "storyIntro": "Invierno de 1841-1842. El fundador ha muerto y sus recuerdos están dispersos en cartas, cuadernos y memorias de hermanos. Alguien llega a L’Hermitage con un encargo que dará origen a la Vida del padre Champagnat. Descubre dónde estaba cada uno y quién puso en marcha la biografía.",
      "epilogue": "¡Caso resuelto! Desde 1886, la Vida fue la base de la biografía canónica para la beatificación, pese a las críticas del Sr. Bedoin, párroco de La Valla. Hay que leerla «con simpatía y circunspección»: es el reflejo de la enseñanza del fundador y de la tradición recogida por sus hermanos.",
      "subtitle": "Elaboración de la doctrina · L’Hermitage · 9x9",
      "badge": "LA MEMORIA DEL FUNDADOR · 9x9",
      "victimId": "JB",
      "murdererId": "MP",
      "rooms": {
        "celda": {
          "id": "celda",
          "name": "Celda del hermano Jean-Baptiste",
          "shortName": "Celda",
          "bgColor": "bg-red-100/70",
          "borderColor": "border-red-700/60",
          "textColor": "text-red-950",
          "tagColor": "bg-red-800 text-red-100",
          "description": "Mesa de trabajo del futuro biógrafo."
        },
        "despacho": {
          "id": "despacho",
          "name": "Despacho del director general",
          "shortName": "Despacho",
          "bgColor": "bg-purple-100/70",
          "borderColor": "border-purple-700/60",
          "textColor": "text-purple-950",
          "tagColor": "bg-purple-800 text-purple-100",
          "description": "Habitación de trabajo del hermano François."
        },
        "residencia_colin": {
          "id": "residencia_colin",
          "name": "Residencia del padre Colin",
          "shortName": "Residencia",
          "bgColor": "bg-blue-100/70",
          "borderColor": "border-blue-700/60",
          "textColor": "text-blue-950",
          "tagColor": "bg-blue-800 text-blue-100",
          "description": "Casa del superior general de la Sociedad de María."
        },
        "hospederia": {
          "id": "hospederia",
          "name": "Hospedería de L’Hermitage",
          "shortName": "Hospedería",
          "bgColor": "bg-amber-100/70",
          "borderColor": "border-amber-700/60",
          "textColor": "text-amber-950",
          "tagColor": "bg-amber-800 text-amber-100",
          "description": "Cuarto para los visitantes de la casa."
        },
        "huerto": {
          "id": "huerto",
          "name": "Huerto de L’Hermitage",
          "shortName": "Huerto",
          "bgColor": "bg-emerald-100/70",
          "borderColor": "border-emerald-700/60",
          "textColor": "text-emerald-950",
          "tagColor": "bg-emerald-800 text-emerald-100",
          "description": "Donde trabajaban los hermanos."
        },
        "capilla": {
          "id": "capilla",
          "name": "Capilla de L’Hermitage",
          "shortName": "Capilla",
          "bgColor": "bg-indigo-100/70",
          "borderColor": "border-indigo-700/60",
          "textColor": "text-indigo-950",
          "tagColor": "bg-indigo-800 text-indigo-100",
          "description": "Lugar de oración de la comunidad."
        },
        "marlhes": {
          "id": "marlhes",
          "name": "Casa natal de Marlhes",
          "shortName": "Marlhes",
          "bgColor": "bg-teal-100/70",
          "borderColor": "border-teal-700/60",
          "textColor": "text-teal-950",
          "tagColor": "bg-teal-800 text-teal-100",
          "description": "Hogar de la familia Champagnat."
        }
      },
      "cellRooms": [
        [
          "celda",
          "celda",
          "celda",
          "celda",
          "celda",
          "celda",
          "celda",
          "celda",
          "despacho"
        ],
        [
          "hospederia",
          "hospederia",
          "celda",
          "huerto",
          "celda",
          "despacho",
          "celda",
          "despacho",
          "despacho"
        ],
        [
          "hospederia",
          "huerto",
          "huerto",
          "huerto",
          "despacho",
          "despacho",
          "despacho",
          "despacho",
          "despacho"
        ],
        [
          "hospederia",
          "hospederia",
          "huerto",
          "huerto",
          "residencia_colin",
          "residencia_colin",
          "residencia_colin",
          "despacho",
          "residencia_colin"
        ],
        [
          "hospederia",
          "hospederia",
          "hospederia",
          "huerto",
          "huerto",
          "residencia_colin",
          "residencia_colin",
          "residencia_colin",
          "residencia_colin"
        ],
        [
          "capilla",
          "hospederia",
          "hospederia",
          "huerto",
          "huerto",
          "residencia_colin",
          "residencia_colin",
          "residencia_colin",
          "residencia_colin"
        ],
        [
          "capilla",
          "capilla",
          "capilla",
          "huerto",
          "capilla",
          "marlhes",
          "marlhes",
          "marlhes",
          "marlhes"
        ],
        [
          "capilla",
          "capilla",
          "capilla",
          "capilla",
          "capilla",
          "marlhes",
          "marlhes",
          "marlhes",
          "marlhes"
        ],
        [
          "capilla",
          "marlhes",
          "marlhes",
          "marlhes",
          "marlhes",
          "marlhes",
          "marlhes",
          "marlhes",
          "marlhes"
        ]
      ],
      "blockedObjects": {
        "3,7": {
          "emoji": "✉️",
          "name": "Circular del 10 de agosto de 1841",
          "evidenceCode": "EV-01",
          "description": "Pide a los hermanos sus recuerdos del fundador."
        },
        "4,1": {
          "emoji": "📚",
          "name": "Cuadernos voluminosos",
          "evidenceCode": "EV-02",
          "description": "Notas de los hermanos sobre la vida de Champagnat."
        },
        "4,3": {
          "emoji": "🥬",
          "name": "Azada",
          "evidenceCode": "EV-03",
          "description": "Herramienta del trabajo silencioso."
        },
        "6,8": {
          "emoji": "🏠",
          "name": "Registro familiar",
          "evidenceCode": "EV-04",
          "description": "Papeles de la familia del fundador."
        }
      },
      "suspects": [
        {
          "id": "JB",
          "name": "Hermano Jean-Baptiste",
          "role": "Asistente",
          "avatar": "✒️",
          "color": "from-amber-600 to-amber-800",
          "isVictim": true,
          "clueText": "Desde la Navidad de 1837 el fundador le invitaba a escribir la crónica.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "celda"
            },
            {
              "tipo": "norteDe",
              "sospechoso": "MP"
            }
          ]
        },
        {
          "id": "MP",
          "name": "Padre Maîtrepierre",
          "role": "Padre marista",
          "avatar": "🧑‍💼",
          "color": "from-red-600 to-red-800",
          "isMurderer": true,
          "clueText": "Llegó dieciocho meses después de la muerte del fundador con un encargo.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "celda"
            }
          ]
        },
        {
          "id": "FR",
          "name": "Hermano François (Gabriel Rivat)",
          "role": "Director general",
          "avatar": "🧑‍🎓",
          "color": "from-blue-600 to-blue-800",
          "clueText": "Muy ocupado y con dolores de cabeza, no quiso escribir él la biografía.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "despacho"
            },
            {
              "tipo": "junto_objeto",
              "objeto": "3,7"
            }
          ]
        },
        {
          "id": "CO",
          "name": "Padre Jean-Claude Colin",
          "role": "Superior general de la Sociedad de María",
          "avatar": "🧔",
          "color": "from-emerald-600 to-emerald-800",
          "clueText": "En su nombre se pidió recoger notas sobre el padre Champagnat.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "residencia_colin"
            }
          ]
        },
        {
          "id": "MA",
          "name": "Padre Mayet",
          "role": "Padre marista",
          "avatar": "📓",
          "color": "from-purple-600 to-purple-800",
          "clueText": "Muy preocupado por recoger fuentes sobre los orígenes de la Sociedad de María.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "hospederia"
            },
            {
              "tipo": "junto_objeto",
              "objeto": "4,3"
            }
          ]
        },
        {
          "id": "BO",
          "name": "Hermano Bonaventure",
          "role": "Maestro de novicios",
          "avatar": "🧑‍🌾",
          "color": "from-stone-600 to-stone-800",
          "clueText": "Según el fundador, sabía «el catecismo de la perfección religiosa».",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "huerto"
            }
          ]
        },
        {
          "id": "ST",
          "name": "Hermano Stanislas",
          "role": "Testigo de los orígenes",
          "avatar": "🧑‍🍳",
          "color": "from-teal-600 to-teal-800",
          "clueText": "Discípulo y compañero del fundador, guardaba muchos recuerdos.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "capilla"
            },
            {
              "tipo": "filaObjeto",
              "objeto": "6,8"
            }
          ]
        },
        {
          "id": "SY",
          "name": "Hermano Sylvestre",
          "role": "Futuro memorialista",
          "avatar": "🙏",
          "color": "from-rose-600 to-rose-800",
          "clueText": "Amigo de lo maravilloso, veía milagros por todas partes.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "capilla"
            },
            {
              "tipo": "esteDe",
              "sospechoso": "ST"
            }
          ]
        },
        {
          "id": "AV",
          "name": "Hermano Avit",
          "role": "Futuro analista",
          "avatar": "🔎",
          "color": "from-indigo-600 to-indigo-800",
          "clueText": "Indagaba sobre la familia del fundador y fechaba cada recuerdo.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "marlhes"
            },
            {
              "tipo": "columnaObjeto",
              "objeto": "4,3"
            }
          ]
        }
      ],
      "clues": [
        {
          "id": "c1",
          "text": "La circular del 10 de agosto de 1841 pidió a los hermanos enviar todos sus recuerdos del fundador.",
          "narrative": "",
          "relatedSuspects": [
            "FR"
          ]
        },
        {
          "id": "c2",
          "text": "Un padre marista pidió, en nombre del superior de la Sociedad de María, recoger notas sobre Champagnat.",
          "narrative": "",
          "relatedSuspects": [
            "MP",
            "CO"
          ]
        },
        {
          "id": "c3",
          "text": "Del 19 al 25 de marzo de 1847, un visitante leyó la vida del fundador «como la de un padre del desierto».",
          "narrative": "",
          "relatedSuspects": [
            "MA"
          ]
        },
        {
          "id": "c4",
          "text": "El biógrafo escribió también esbozos de discípulos y compañeros del fundador muertos poco después que él.",
          "narrative": "",
          "relatedSuspects": [
            "JB",
            "ST"
          ]
        },
        {
          "id": "c5",
          "text": "Un hermano descubrió que el padre del fundador se había adherido a la Revolución, algo que la Vida calló.",
          "narrative": "",
          "relatedSuspects": [
            "AV"
          ]
        },
        {
          "id": "c6",
          "text": "Las memorias de un hermano recogían sobre todo la tradición oral de otro, al que veía como un apoyo providencial del fundador.",
          "narrative": "",
          "relatedSuspects": [
            "SY",
            "ST"
          ]
        }
      ],
      "solution": {
        "JB": {
          "row": 0,
          "col": 5
        },
        "MP": {
          "row": 1,
          "col": 6
        },
        "FR": {
          "row": 2,
          "col": 7
        },
        "CO": {
          "row": 3,
          "col": 8
        },
        "MA": {
          "row": 4,
          "col": 2
        },
        "BO": {
          "row": 5,
          "col": 4
        },
        "ST": {
          "row": 6,
          "col": 0
        },
        "SY": {
          "row": 7,
          "col": 1
        },
        "AV": {
          "row": 8,
          "col": 3
        }
      }
    }
  },
  {
    "id": "027-HM",
    "nombre": "Las constituciones de Roma",
    "datos_juego": {
      "Tamano_Cuadricula": "9x9",
      "gridSize": 9,
      "categoria": "La aprobación de Roma",
      "rasgos": [
        "sencillez",
        "espiritu_familia"
      ],
      "fuenteHistorica": "Saint-Genis-Laval · Lanfrey T. 1, cap. 13",
      "textoClave": "El 9 de enero de 1863, Roma aprobó por cinco años las constituciones de los Hermanitos de María, pero no las del capítulo de 1862, sino las de Mons. Chaillot, en 69 artículos.",
      "contextoHistorico": "Separados de los Padres Maristas, los hermanos necesitaban el reconocimiento canónico. En 1858 los hermanos François y Louis-Marie fueron a Roma sin obtener nada. El 9 de diciembre de 1859 llegó un rescripto laudatorio, pero con unas Observaciones que tiraban por tierra la organización de la autoridad: el gobierno parecía «demasiado absoluto». Antes, el 22 de febrero de 1858, el hermano Marie-Jubin había denunciado a Roma, a través del arzobispado de Lyon, cómo se habían elaborado las constituciones, y Mons. de Bonald pidió en 1859 que los hermanos volvieran a depender de los padres.",
      "solucionExplicacion": "El responsable fue Mons. Chaillot, consultor de la Congregación de Obispos y Regulares y ultramontano notorio. Autor de las Observaciones de 1859, recibió muy mal al hermano Louis-Marie en mayo de 1862, y el texto aprobado en 1863 fue el suyo: superior general por 12 años y no vitalicio, asistentes por 4 años, capítulo cada 4 años y un vicario provincial al frente de cada provincia.",
      "storyIntro": "Roma, mayo de 1862. El hermano Louis-Marie vuelve a la Ciudad Eterna con las constituciones votadas por su capítulo. Pero en los despachos romanos alguien ya ha escrito otras. Descubre dónde estaba cada uno y quién impuso sus constituciones a los hermanos.",
      "epilogue": "¡Caso resuelto! Mons. Parisis sacó a los superiores del atasco: si algunos puntos eran imposibles de practicar, se podía «suspender el ensayo práctico». En el capítulo del 20 de julio de 1863 se leyó el decreto, pero las constituciones romanas quedaron ocultas; dos o tres hermanos consiguieron una copia a escondidas.",
      "subtitle": "La aprobación de Roma · Saint-Genis-Laval · 9x9",
      "badge": "LAS CONSTITUCIONES DE ROMA · 9x9",
      "victimId": "LM",
      "murdererId": "CH",
      "rooms": {
        "despacho_chaillot": {
          "id": "despacho_chaillot",
          "name": "Despacho de Mons. Chaillot",
          "shortName": "Despacho",
          "bgColor": "bg-red-100/70",
          "borderColor": "border-red-700/60",
          "textColor": "text-red-950",
          "tagColor": "bg-red-800 text-red-100",
          "description": "Oficina del consultor romano."
        },
        "secretaria": {
          "id": "secretaria",
          "name": "Secretaría de Obispos y Regulares",
          "shortName": "Secretaría",
          "bgColor": "bg-stone-100/70",
          "borderColor": "border-stone-700/60",
          "textColor": "text-stone-950",
          "tagColor": "bg-stone-800 text-stone-100",
          "description": "Oficina de la congregación romana encargada de los religiosos."
        },
        "alojamiento": {
          "id": "alojamiento",
          "name": "Alojamiento romano",
          "shortName": "Alojamiento",
          "bgColor": "bg-amber-100/70",
          "borderColor": "border-amber-700/60",
          "textColor": "text-amber-950",
          "tagColor": "bg-amber-800 text-amber-100",
          "description": "Cuarto de los hermanos en Roma."
        },
        "procura": {
          "id": "procura",
          "name": "Procura de los Padres Maristas",
          "shortName": "Procura",
          "bgColor": "bg-teal-100/70",
          "borderColor": "border-teal-700/60",
          "textColor": "text-teal-950",
          "tagColor": "bg-teal-800 text-teal-100",
          "description": "Oficina de su procurador en Roma."
        },
        "arzobispado": {
          "id": "arzobispado",
          "name": "Arzobispado de Lyon",
          "shortName": "Arzobispado",
          "bgColor": "bg-purple-100/70",
          "borderColor": "border-purple-700/60",
          "textColor": "text-purple-950",
          "tagColor": "bg-purple-800 text-purple-100",
          "description": "Sede de Mons. de Bonald."
        },
        "casa_general": {
          "id": "casa_general",
          "name": "Casa general de los Padres Maristas",
          "shortName": "Casa general",
          "bgColor": "bg-blue-100/70",
          "borderColor": "border-blue-700/60",
          "textColor": "text-blue-950",
          "tagColor": "bg-blue-800 text-blue-100",
          "description": "Residencia de su superior en Lyon."
        },
        "saint_genis": {
          "id": "saint_genis",
          "name": "Casa madre de Saint-Genis-Laval",
          "shortName": "Saint-Genis",
          "bgColor": "bg-orange-100/70",
          "borderColor": "border-orange-700/60",
          "textColor": "text-orange-950",
          "tagColor": "bg-orange-800 text-orange-100",
          "description": "Nueva casa madre de los hermanos desde 1858."
        },
        "hermitage": {
          "id": "hermitage",
          "name": "Casa de L’Hermitage",
          "shortName": "L’Hermitage",
          "bgColor": "bg-indigo-100/70",
          "borderColor": "border-indigo-700/60",
          "textColor": "text-indigo-950",
          "tagColor": "bg-indigo-800 text-indigo-100",
          "description": "«El gran relicario del padre Champagnat»."
        }
      },
      "cellRooms": [
        [
          "alojamiento",
          "alojamiento",
          "despacho_chaillot",
          "despacho_chaillot",
          "despacho_chaillot",
          "despacho_chaillot",
          "despacho_chaillot",
          "despacho_chaillot",
          "secretaria"
        ],
        [
          "alojamiento",
          "alojamiento",
          "despacho_chaillot",
          "despacho_chaillot",
          "despacho_chaillot",
          "despacho_chaillot",
          "despacho_chaillot",
          "secretaria",
          "secretaria"
        ],
        [
          "alojamiento",
          "alojamiento",
          "alojamiento",
          "alojamiento",
          "secretaria",
          "secretaria",
          "secretaria",
          "secretaria",
          "secretaria"
        ],
        [
          "alojamiento",
          "alojamiento",
          "alojamiento",
          "procura",
          "procura",
          "procura",
          "secretaria",
          "secretaria",
          "secretaria"
        ],
        [
          "alojamiento",
          "alojamiento",
          "procura",
          "procura",
          "procura",
          "arzobispado",
          "secretaria",
          "arzobispado",
          "casa_general"
        ],
        [
          "alojamiento",
          "alojamiento",
          "alojamiento",
          "procura",
          "procura",
          "arzobispado",
          "arzobispado",
          "arzobispado",
          "casa_general"
        ],
        [
          "alojamiento",
          "saint_genis",
          "saint_genis",
          "saint_genis",
          "saint_genis",
          "saint_genis",
          "saint_genis",
          "arzobispado",
          "casa_general"
        ],
        [
          "saint_genis",
          "saint_genis",
          "saint_genis",
          "hermitage",
          "saint_genis",
          "hermitage",
          "hermitage",
          "casa_general",
          "casa_general"
        ],
        [
          "hermitage",
          "hermitage",
          "hermitage",
          "hermitage",
          "hermitage",
          "hermitage",
          "hermitage",
          "casa_general",
          "casa_general"
        ]
      ],
      "blockedObjects": {
        "3,7": {
          "emoji": "📜",
          "name": "Rescripto laudatorio",
          "evidenceCode": "EV-01",
          "description": "Primera etapa de la aprobación, del 9 de diciembre de 1859."
        },
        "4,7": {
          "emoji": "✉️",
          "name": "Carta del 16 de febrero de 1859",
          "evidenceCode": "EV-02",
          "description": "Pide someter de nuevo los hermanos a los padres."
        },
        "6,0": {
          "emoji": "🧳",
          "name": "Maleta de viaje",
          "evidenceCode": "EV-03",
          "description": "Equipaje de los enviados de los hermanos."
        },
        "6,5": {
          "emoji": "📝",
          "name": "Denuncia del 22 de febrero de 1858",
          "evidenceCode": "EV-04",
          "description": "Critica cómo se elaboraron las constituciones."
        }
      },
      "suspects": [
        {
          "id": "LM",
          "name": "Hermano Louis-Marie",
          "role": "Vicario del superior general",
          "avatar": "🧾",
          "color": "from-amber-600 to-amber-800",
          "isVictim": true,
          "clueText": "No quería ceder un ápice sobre el superior vitalicio, la pobreza y los provinciales.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "despacho_chaillot"
            },
            {
              "tipo": "norteDe",
              "sospechoso": "CH"
            }
          ]
        },
        {
          "id": "CH",
          "name": "Mons. Chaillot",
          "role": "Consultor romano",
          "avatar": "🧑‍⚖️",
          "color": "from-red-600 to-red-800",
          "isMurderer": true,
          "clueText": "Ultramontano notorio, gozaba de un considerable poder oculto.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "despacho_chaillot"
            }
          ]
        },
        {
          "id": "BI",
          "name": "Mons. Bizarri",
          "role": "Secretario de la congregación romana",
          "avatar": "🎩",
          "color": "from-blue-600 to-blue-800",
          "clueText": "Acusaba a los superiores de buscar demasiado poder.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "secretaria"
            },
            {
              "tipo": "esteDe",
              "sospechoso": "FR"
            }
          ]
        },
        {
          "id": "EU",
          "name": "Hermano Euthyme",
          "role": "Asistente",
          "avatar": "🧑",
          "color": "from-emerald-600 to-emerald-800",
          "clueText": "Se quedó en la Ciudad Eterna hasta el 7 de septiembre, sin mayor éxito.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "alojamiento"
            },
            {
              "tipo": "filaObjeto",
              "objeto": "3,7"
            },
            {
              "tipo": "borde",
              "lado": "oeste"
            }
          ]
        },
        {
          "id": "NI",
          "name": "Padre Nicolet",
          "role": "Procurador marista en Roma",
          "avatar": "🙏",
          "color": "from-purple-600 to-purple-800",
          "clueText": "Había avisado en 1858 de que a los hermanos «se les va a atar».",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "procura"
            },
            {
              "tipo": "esteDe",
              "sospechoso": "LM"
            },
            {
              "tipo": "oesteDe",
              "sospechoso": "CH"
            }
          ]
        },
        {
          "id": "BN",
          "name": "Mons. de Bonald",
          "role": "Arzobispo de Lyon",
          "avatar": "👴",
          "color": "from-stone-600 to-stone-800",
          "clueText": "Creía que unos simples hermanos no tenían instrucción para dirigir novicios.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "arzobispado"
            },
            {
              "tipo": "columnaObjeto",
              "objeto": "3,7"
            }
          ]
        },
        {
          "id": "FA",
          "name": "Padre Favre",
          "role": "Superior general de los Padres Maristas",
          "avatar": "🧔",
          "color": "from-teal-600 to-teal-800",
          "clueText": "Presidió el capítulo de abril de 1862 y se sintió herido por la acogida.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "casa_general"
            },
            {
              "tipo": "filaObjeto",
              "objeto": "6,0"
            }
          ]
        },
        {
          "id": "MJ",
          "name": "Hermano Marie-Jubin",
          "role": "Futuro director provincial",
          "avatar": "✉️",
          "color": "from-rose-600 to-rose-800",
          "clueText": "Decía repetir lo que había oído a varios hermanos, incluso de los primeros.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "saint_genis"
            }
          ]
        },
        {
          "id": "FR",
          "name": "Hermano François (Gabriel Rivat)",
          "role": "Antiguo superior general",
          "avatar": "🧑‍🎓",
          "color": "from-indigo-600 to-indigo-800",
          "clueText": "Desde 1860 vivía retirado en el «gran relicario» del fundador.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "hermitage"
            },
            {
              "tipo": "columnaObjeto",
              "objeto": "6,5"
            }
          ]
        }
      ],
      "clues": [
        {
          "id": "c1",
          "text": "En 1859, las Observaciones de un consultor romano encontraron el gobierno del Instituto «demasiado absoluto».",
          "narrative": "",
          "relatedSuspects": [
            "CH"
          ]
        },
        {
          "id": "c2",
          "text": "«No deben olvidar que solo son simples laicos», dijo el secretario de la congregación romana.",
          "narrative": "",
          "relatedSuspects": [
            "BI"
          ]
        },
        {
          "id": "c3",
          "text": "El 22 de febrero de 1858, un hermano denunció a Roma, a través del arzobispado de Lyon, cómo se habían elaborado las constituciones.",
          "narrative": "",
          "relatedSuspects": [
            "MJ",
            "BN"
          ]
        },
        {
          "id": "c4",
          "text": "El capítulo del 22 al 25 de abril de 1862 fue presidido por el superior de los Padres Maristas.",
          "narrative": "",
          "relatedSuspects": [
            "FA"
          ]
        },
        {
          "id": "c5",
          "text": "En mayo de 1862, el superior de los hermanos fue muy mal recibido por el autor de las Observaciones.",
          "narrative": "",
          "relatedSuspects": [
            "LM",
            "CH"
          ]
        },
        {
          "id": "c6",
          "text": "El 6 de julio el superior volvió a Francia; su asistente se quedó en Roma dos meses más.",
          "narrative": "",
          "relatedSuspects": [
            "LM",
            "EU"
          ]
        },
        {
          "id": "c7",
          "text": "El procurador de los Padres Maristas había recibido la orden de no decir nada a los hermanos, «muy susceptibles».",
          "narrative": "",
          "relatedSuspects": [
            "NI",
            "FA"
          ]
        }
      ],
      "solution": {
        "LM": {
          "row": 0,
          "col": 2
        },
        "CH": {
          "row": 1,
          "col": 4
        },
        "BI": {
          "row": 2,
          "col": 6
        },
        "EU": {
          "row": 3,
          "col": 0
        },
        "NI": {
          "row": 4,
          "col": 3
        },
        "BN": {
          "row": 5,
          "col": 7
        },
        "FA": {
          "row": 6,
          "col": 8
        },
        "MJ": {
          "row": 7,
          "col": 1
        },
        "FR": {
          "row": 8,
          "col": 5
        }
      }
    }
  },
  {
    "id": "032-HM",
    "nombre": "¿Las obras o la congregación?",
    "datos_juego": {
      "Tamano_Cuadricula": "9x9",
      "gridSize": 9,
      "categoria": "Frente a la República laica",
      "rasgos": [
        "espiritu_familia",
        "sencillez"
      ],
      "fuenteHistorica": "Saint-Genis-Laval · Lanfrey T. 1, cap. 21",
      "textoClave": "En 1903, los superiores siguieron el plan del Sr. Auguste Prénat: hermanos secularizados de verdad, secularizados pro forma, ancianos en las casas madre y exiliados.",
      "contextoHistorico": "En junio de 1902, el ministerio Combes decidió terminar con las congregaciones. El 18 de marzo de 1903 se rechazó la autorización de los Hermanos Maristas y el 9 de abril un decreto anuló su reconocimiento de 1851. En las comunidades había dos bloques: unos querían salvar las obras en Francia secularizándose; otros, conservar la vida religiosa y el hábito, aunque fuera en el exilio. Desde Roma, el cardenal Ferrata dio el 9 de diciembre de 1902 instrucciones muy restrictivas sobre la secularización.",
      "solucionExplicacion": "El plan que se impuso fue el de Auguste Prénat, secretario del Comité de Defensa de Saint-Étienne, aprobado por el arzobispado. Al recibir la orden de cierre, el director daba 15 días de vacaciones, pedía su carta de secularización, se vestía de civil y reabría la escuela con un nuevo contrato. El hermano Stanislas, director en Thizy, habría preferido esperar los acontecimientos aun a riesgo de ser expulsado por la fuerza, pero no le apoyaron ni las autoridades locales ni todos sus hermanos.",
      "storyIntro": "Thizy, primavera de 1903. El hermano director quiere resistir con el hábito puesto hasta el final, pero llega a su escuela un plan que lo cambia todo: ropa civil y nuevos contratos. Descubre dónde estaba cada uno y quién inspiró la secularización.",
      "epilogue": "¡Caso resuelto! A finales de 1903, de las 605 escuelas maristas, 414 seguían dirigidas por hermanos secularizados. Unos 1.200 hermanos salieron de Francia, unos 1.000 dejaron la congregación, unos 1.500 se secularizaron y unos 450 ancianos o enfermos se quedaron en las casas provinciales. Los profesos resistieron: solo salió del instituto un 5 %.",
      "subtitle": "Frente a la República laica · Saint-Genis-Laval · 9x9",
      "badge": "¿LAS OBRAS O LA CONGREGACIÓN? · 9x9",
      "victimId": "ST",
      "murdererId": "PN",
      "rooms": {
        "thizy": {
          "id": "thizy",
          "name": "Escuela de Thizy",
          "shortName": "Thizy",
          "bgColor": "bg-red-100/70",
          "borderColor": "border-red-700/60",
          "textColor": "text-red-950",
          "tagColor": "bg-red-800 text-red-100",
          "description": "Escuela del Rhône dirigida por el hermano Stanislas."
        },
        "saint_genis": {
          "id": "saint_genis",
          "name": "Casa madre de Saint-Genis-Laval",
          "shortName": "Saint-Genis",
          "bgColor": "bg-orange-100/70",
          "borderColor": "border-orange-700/60",
          "textColor": "text-orange-950",
          "tagColor": "bg-orange-800 text-orange-100",
          "description": "Sede de los superiores hasta el exilio en Italia."
        },
        "ministerio": {
          "id": "ministerio",
          "name": "Gobierno Combes",
          "shortName": "Gobierno",
          "bgColor": "bg-blue-100/70",
          "borderColor": "border-blue-700/60",
          "textColor": "text-blue-950",
          "tagColor": "bg-blue-800 text-blue-100",
          "description": "Ministerio decidido a terminar con las congregaciones."
        },
        "roma": {
          "id": "roma",
          "name": "Congregación de Obispos y Regulares",
          "shortName": "Roma",
          "bgColor": "bg-purple-100/70",
          "borderColor": "border-purple-700/60",
          "textColor": "text-purple-950",
          "tagColor": "bg-purple-800 text-purple-100",
          "description": "Oficina romana que dio instrucciones sobre la secularización."
        },
        "hermitage": {
          "id": "hermitage",
          "name": "Casa de L’Hermitage",
          "shortName": "L’Hermitage",
          "bgColor": "bg-indigo-100/70",
          "borderColor": "border-indigo-700/60",
          "textColor": "text-indigo-950",
          "tagColor": "bg-indigo-800 text-indigo-100",
          "description": "Allí se enviaron unos cuarenta ancianos para protestar en caso de expulsión."
        },
        "saint_paul": {
          "id": "saint_paul",
          "name": "Provincia de Saint-Paul-Trois-Châteaux",
          "shortName": "Saint-Paul",
          "bgColor": "bg-amber-100/70",
          "borderColor": "border-amber-700/60",
          "textColor": "text-amber-950",
          "tagColor": "bg-amber-800 text-amber-100",
          "description": "Provincia del sur con muchos directores dispuestos a resistir."
        },
        "souvigny": {
          "id": "souvigny",
          "name": "Escuela de Souvigny",
          "shortName": "Souvigny",
          "bgColor": "bg-teal-100/70",
          "borderColor": "border-teal-700/60",
          "textColor": "text-teal-950",
          "tagColor": "bg-teal-800 text-teal-100",
          "description": "Escuela que siguió abierta con un director secularizado."
        },
        "varennes": {
          "id": "varennes",
          "name": "Noviciado de Varennes",
          "shortName": "Varennes",
          "bgColor": "bg-sky-100/70",
          "borderColor": "border-sky-700/60",
          "textColor": "text-sky-950",
          "tagColor": "bg-sky-800 text-sky-100",
          "description": "Casa de formación que se fue vaciando desde diciembre de 1902."
        }
      },
      "cellRooms": [
        [
          "saint_genis",
          "saint_genis",
          "saint_genis",
          "ministerio",
          "thizy",
          "thizy",
          "thizy",
          "thizy",
          "thizy"
        ],
        [
          "saint_genis",
          "saint_genis",
          "saint_genis",
          "ministerio",
          "ministerio",
          "thizy",
          "thizy",
          "thizy",
          "thizy"
        ],
        [
          "saint_genis",
          "saint_genis",
          "ministerio",
          "ministerio",
          "ministerio",
          "ministerio",
          "ministerio",
          "thizy",
          "thizy"
        ],
        [
          "saint_genis",
          "saint_genis",
          "saint_genis",
          "ministerio",
          "ministerio",
          "ministerio",
          "ministerio",
          "roma",
          "thizy"
        ],
        [
          "saint_paul",
          "saint_paul",
          "saint_paul",
          "hermitage",
          "hermitage",
          "ministerio",
          "roma",
          "roma",
          "roma"
        ],
        [
          "saint_paul",
          "saint_paul",
          "saint_paul",
          "saint_paul",
          "hermitage",
          "hermitage",
          "hermitage",
          "roma",
          "varennes"
        ],
        [
          "souvigny",
          "souvigny",
          "saint_paul",
          "saint_paul",
          "roma",
          "roma",
          "roma",
          "roma",
          "varennes"
        ],
        [
          "souvigny",
          "souvigny",
          "souvigny",
          "saint_paul",
          "roma",
          "roma",
          "varennes",
          "roma",
          "varennes"
        ],
        [
          "souvigny",
          "souvigny",
          "souvigny",
          "varennes",
          "varennes",
          "varennes",
          "varennes",
          "varennes",
          "varennes"
        ]
      ],
      "blockedObjects": {
        "2,2": {
          "emoji": "📜",
          "name": "Decreto del 9 de abril de 1903",
          "evidenceCode": "EV-01",
          "description": "Anuló la autorización como asociación del año 1851."
        },
        "6,5": {
          "emoji": "✉️",
          "name": "Instrucciones del 9 de diciembre de 1902",
          "evidenceCode": "EV-02",
          "description": "Los secularizados seguían siendo religiosos, con sus votos."
        },
        "8,4": {
          "emoji": "🚢",
          "name": "Pasaje a Siria",
          "evidenceCode": "EV-03",
          "description": "Para los novicios con permiso de sus padres para partir."
        }
      },
      "suspects": [
        {
          "id": "ST",
          "name": "Hermano Stanislas (M. Subrin)",
          "role": "Hermano director",
          "avatar": "🧑‍🏫",
          "color": "from-amber-600 to-amber-800",
          "isVictim": true,
          "clueText": "Habría preferido esperar los acontecimientos, aun a riesgo de ser expulsado por la fuerza.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "thizy"
            },
            {
              "tipo": "columnaObjeto",
              "objeto": "6,5"
            },
            {
              "tipo": "norteDe",
              "sospechoso": "PN"
            }
          ]
        },
        {
          "id": "PN",
          "name": "Auguste Prénat",
          "role": "Secretario del Comité de Defensa de Saint-Étienne",
          "avatar": "🎩",
          "color": "from-red-600 to-red-800",
          "isMurderer": true,
          "clueText": "Deseaba una secularización amplia, real y no solo de fachada.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "thizy"
            }
          ]
        },
        {
          "id": "TO",
          "name": "Hermano Théophane",
          "role": "Superior general",
          "avatar": "👴",
          "color": "from-blue-600 to-blue-800",
          "clueText": "Los superiores ralentizaron todo lo posible y esperaron el recurso de casación.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "saint_genis"
            },
            {
              "tipo": "filaObjeto",
              "objeto": "2,2"
            },
            {
              "tipo": "borde",
              "lado": "oeste"
            }
          ]
        },
        {
          "id": "CB",
          "name": "Émile Combes",
          "role": "Presidente del Consejo",
          "avatar": "🧔",
          "color": "from-emerald-600 to-emerald-800",
          "clueText": "Quince días después de formar gobierno, mandó cerrar 135 escuelas congregantes.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "ministerio"
            },
            {
              "tipo": "surDe",
              "sospechoso": "PN"
            }
          ]
        },
        {
          "id": "FE",
          "name": "Cardenal Ferrata",
          "role": "Cardenal de la curia",
          "avatar": "🧑‍⚖️",
          "color": "from-purple-600 to-purple-800",
          "clueText": "Advirtió que los secularizados seguían siendo religiosos, con casi las mismas obligaciones.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "roma"
            },
            {
              "tipo": "oesteDe",
              "sospechoso": "PN"
            },
            {
              "tipo": "esteDe",
              "sospechoso": "NV"
            }
          ]
        },
        {
          "id": "EG",
          "name": "Hermano Émile-Gabriel",
          "role": "Cronista",
          "avatar": "✍️",
          "color": "from-stone-600 to-stone-800",
          "clueText": "Escribió que los sucesos habían creado dos bloques entre los hermanos.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "hermitage"
            },
            {
              "tipo": "oesteDe",
              "sospechoso": "NV"
            },
            {
              "tipo": "surDe",
              "sospechoso": "FE"
            }
          ]
        },
        {
          "id": "HE",
          "name": "Hermano Hermeland",
          "role": "Testigo de 1902",
          "avatar": "🧑",
          "color": "from-teal-600 to-teal-800",
          "clueText": "Según él, casi todos los directores estaban «por la resistencia hasta la muerte».",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "saint_paul"
            }
          ]
        },
        {
          "id": "JE",
          "name": "Hermano Joseph-Eugène",
          "role": "Director secularizado",
          "avatar": "🧑‍💼",
          "color": "from-rose-600 to-rose-800",
          "clueText": "Se preguntaba si sus nuevos adjuntos se habían «escapado de la cárcel».",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "souvigny"
            }
          ]
        },
        {
          "id": "NV",
          "name": "Novicio de Varennes",
          "role": "Joven en formación",
          "avatar": "🧒",
          "color": "from-indigo-600 to-indigo-800",
          "clueText": "Respondió a la llamada del 22 de abril y se embarcó hacia Oriente.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "varennes"
            },
            {
              "tipo": "borde",
              "lado": "sur"
            }
          ]
        }
      ],
      "clues": [
        {
          "id": "c1",
          "text": "En junio de 1902, el nuevo gobierno ordenó cerrar 135 escuelas congregantes abiertas sin autorización.",
          "narrative": "",
          "relatedSuspects": [
            "CB"
          ]
        },
        {
          "id": "c2",
          "text": "Según el plan, el director daba 15 días de vacaciones, pedía la carta de secularización y se vestía de civil.",
          "narrative": "",
          "relatedSuspects": [
            "PN",
            "JE"
          ]
        },
        {
          "id": "c3",
          "text": "Aun rechazada la autorización, los superiores esperaron el resultado ante los tribunales.",
          "narrative": "",
          "relatedSuspects": [
            "TO"
          ]
        },
        {
          "id": "c4",
          "text": "Las consignas de Roma eran poco claras: salvar en lo posible las obras y extenderse por América y las misiones.",
          "narrative": "",
          "relatedSuspects": [
            "FE",
            "TO"
          ]
        },
        {
          "id": "c5",
          "text": "Unos querían no abandonar las obras; a otros les repugnaba muchísimo dejar el hábito religioso.",
          "narrative": "",
          "relatedSuspects": [
            "EG",
            "ST"
          ]
        },
        {
          "id": "c6",
          "text": "En la provincia de Saint-Paul-Trois-Châteaux, casi todos los directores preferían resistir.",
          "narrative": "",
          "relatedSuspects": [
            "HE"
          ]
        },
        {
          "id": "c7",
          "text": "En abril de 1903 solo quedaban en el noviciado 30 jóvenes con permiso para partir; 29 se embarcaron.",
          "narrative": "",
          "relatedSuspects": [
            "NV"
          ]
        }
      ],
      "solution": {
        "ST": {
          "row": 0,
          "col": 5
        },
        "PN": {
          "row": 1,
          "col": 8
        },
        "TO": {
          "row": 2,
          "col": 0
        },
        "CB": {
          "row": 3,
          "col": 3
        },
        "FE": {
          "row": 4,
          "col": 7
        },
        "EG": {
          "row": 5,
          "col": 4
        },
        "HE": {
          "row": 6,
          "col": 2
        },
        "JE": {
          "row": 7,
          "col": 1
        },
        "NV": {
          "row": 8,
          "col": 6
        }
      }
    }
  },
  {
    "id": "033-HM",
    "nombre": "Los alemanes se quedan",
    "datos_juego": {
      "Tamano_Cuadricula": "9x9",
      "gridSize": 9,
      "categoria": "Guerra y exilio",
      "rasgos": [
        "espiritu_familia",
        "presencia"
      ],
      "fuenteHistorica": "Grugliasco · Lanfrey T. 2, cap. 5",
      "textoClave": "«Los alemanes se quedan; si os vais, os suplantarán», advirtió en 1914 el cónsul de Francia en Río a los hermanos franceses movilizados.",
      "contextoHistorico": "La movilización del 1 de agosto de 1914 afectaba en teoría a todos los varones franceses hasta los 48 años, también a los hermanos exiliados por las leyes de 1901 y los decretos de 1903. En las provincias jóvenes, como Brasil, el regreso en masa habría arruinado las obras; además, en Brasil Sur trabajaban unos cien hermanos alemanes. Los superiores decidieron no debatir la cuestión en comunidad, dejar marchar a quien insistiera y aconsejar quedarse a quien pidiera consejo.",
      "solucionExplicacion": "Quien inclinó la balanza fue el cónsul de Río: sin poder decir a los hermanos «quedaos», les advirtió de que los alemanes ocuparían su lugar. El hermano Marie-Nicet, él mismo insumiso, lo contó en su historia manuscrita del Instituto. Gracias también a una carta sin firma de un provincial a las autoridades francesas, solo volvieron de Brasil diecinueve hermanos; pero los insumisos, como Marie-Nicet, ya no pudieron regresar a Francia.",
      "storyIntro": "Río de Janeiro, 1914. Llega la orden de movilización y los hermanos franceses dudan: ¿volver a luchar por la patria que los expulsó o quedarse con sus alumnos? Alguien pronuncia una frase decisiva. Descubre dónde estaba cada uno y quién convenció a los hermanos de quedarse.",
      "epilogue": "¡Caso resuelto! Un informe de 1914 contaba 56 hermanos insumisos en Brasil Central y 23 en Brasil Sur. En 1929 el asunto quedó políticamente arreglado, pero hermanos como Marie-Nicet nunca regresaron a Francia. Las obras de Brasil, en cambio, siguieron adelante.",
      "subtitle": "Guerra y exilio · Grugliasco · 9x9",
      "badge": "LOS ALEMANES SE QUEDAN · 9x9",
      "victimId": "MN",
      "murdererId": "CR",
      "rooms": {
        "consulado": {
          "id": "consulado",
          "name": "Consulado de Francia en Río",
          "shortName": "Consulado",
          "bgColor": "bg-red-100/70",
          "borderColor": "border-red-700/60",
          "textColor": "text-red-950",
          "tagColor": "bg-red-800 text-red-100",
          "description": "Adonde acudían los franceses movilizados a informarse."
        },
        "colegio": {
          "id": "colegio",
          "name": "Colegio San José de Río",
          "shortName": "Colegio",
          "bgColor": "bg-amber-100/70",
          "borderColor": "border-amber-700/60",
          "textColor": "text-amber-950",
          "tagColor": "bg-amber-800 text-amber-100",
          "description": "Colegio marista que visitó un senador francés en 1915."
        },
        "nunciatura": {
          "id": "nunciatura",
          "name": "Nunciatura apostólica de Brasil",
          "shortName": "Nunciatura",
          "bgColor": "bg-purple-100/70",
          "borderColor": "border-purple-700/60",
          "textColor": "text-purple-950",
          "tagColor": "bg-purple-800 text-purple-100",
          "description": "Sede del representante del papa en el país."
        },
        "casa_provincial": {
          "id": "casa_provincial",
          "name": "Casa provincial de Brasil Central",
          "shortName": "Casa provincial",
          "bgColor": "bg-teal-100/70",
          "borderColor": "border-teal-700/60",
          "textColor": "text-teal-950",
          "tagColor": "bg-teal-800 text-teal-100",
          "description": "Gobierno de la provincia marista del Centro."
        },
        "brasil_sur": {
          "id": "brasil_sur",
          "name": "Provincia de Brasil Sur",
          "shortName": "Brasil Sur",
          "bgColor": "bg-emerald-100/70",
          "borderColor": "border-emerald-700/60",
          "textColor": "text-emerald-950",
          "tagColor": "bg-emerald-800 text-emerald-100",
          "description": "Donde trabajaban unos cien hermanos alemanes."
        },
        "mexico": {
          "id": "mexico",
          "name": "Legación de Francia en México",
          "shortName": "Legación",
          "bgColor": "bg-orange-100/70",
          "borderColor": "border-orange-700/60",
          "textColor": "text-orange-950",
          "tagColor": "bg-orange-800 text-orange-100",
          "description": "Representación diplomática francesa en México."
        },
        "grugliasco": {
          "id": "grugliasco",
          "name": "Casa general de Grugliasco",
          "shortName": "Grugliasco",
          "bgColor": "bg-indigo-100/70",
          "borderColor": "border-indigo-700/60",
          "textColor": "text-indigo-950",
          "tagColor": "bg-indigo-800 text-indigo-100",
          "description": "Sede de los superiores del Instituto en Italia desde el exilio."
        },
        "paris": {
          "id": "paris",
          "name": "Despachos oficiales de París",
          "shortName": "París",
          "bgColor": "bg-blue-100/70",
          "borderColor": "border-blue-700/60",
          "textColor": "text-blue-950",
          "tagColor": "bg-blue-800 text-blue-100",
          "description": "Donde se trató el caso de los insumisos en 1925."
        }
      },
      "cellRooms": [
        [
          "nunciatura",
          "nunciatura",
          "colegio",
          "colegio",
          "colegio",
          "consulado",
          "consulado",
          "consulado",
          "consulado"
        ],
        [
          "nunciatura",
          "nunciatura",
          "colegio",
          "colegio",
          "colegio",
          "colegio",
          "consulado",
          "consulado",
          "consulado"
        ],
        [
          "nunciatura",
          "nunciatura",
          "colegio",
          "colegio",
          "colegio",
          "colegio",
          "consulado",
          "consulado",
          "consulado"
        ],
        [
          "nunciatura",
          "nunciatura",
          "casa_provincial",
          "casa_provincial",
          "casa_provincial",
          "grugliasco",
          "grugliasco",
          "consulado",
          "consulado"
        ],
        [
          "nunciatura",
          "nunciatura",
          "casa_provincial",
          "casa_provincial",
          "casa_provincial",
          "grugliasco",
          "grugliasco",
          "brasil_sur",
          "brasil_sur"
        ],
        [
          "nunciatura",
          "nunciatura",
          "casa_provincial",
          "casa_provincial",
          "casa_provincial",
          "grugliasco",
          "grugliasco",
          "brasil_sur",
          "brasil_sur"
        ],
        [
          "mexico",
          "mexico",
          "mexico",
          "mexico",
          "grugliasco",
          "grugliasco",
          "grugliasco",
          "brasil_sur",
          "brasil_sur"
        ],
        [
          "mexico",
          "mexico",
          "mexico",
          "mexico",
          "grugliasco",
          "grugliasco",
          "paris",
          "brasil_sur",
          "paris"
        ],
        [
          "paris",
          "paris",
          "paris",
          "paris",
          "paris",
          "paris",
          "paris",
          "paris",
          "paris"
        ]
      ],
      "blockedObjects": {
        "5,4": {
          "emoji": "✉️",
          "name": "Carta sin firma",
          "evidenceCode": "EV-01",
          "description": "Justificaba la insumisión ante las autoridades francesas."
        },
        "4,5": {
          "emoji": "📜",
          "name": "Decisión en tres puntos",
          "evidenceCode": "EV-02",
          "description": "No debatir en comunidad, dejar marchar, aconsejar quedarse."
        },
        "8,6": {
          "emoji": "📁",
          "name": "Informe de 1925",
          "evidenceCode": "EV-03",
          "description": "Relato de las entrevistas con militares y políticos."
        },
        "7,3": {
          "emoji": "🛂",
          "name": "Dispensa militar",
          "evidenceCode": "EV-04",
          "description": "Liberó a un joven hermano de toda obligación militar en 1915."
        }
      },
      "suspects": [
        {
          "id": "MN",
          "name": "Hermano Marie-Nicet",
          "role": "Hermano insumiso",
          "avatar": "🧑‍🏫",
          "color": "from-amber-600 to-amber-800",
          "isVictim": true,
          "clueText": "No respondió a la movilización y ya nunca pudo volver a su país.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "consulado"
            },
            {
              "tipo": "esteDe",
              "sospechoso": "HA"
            },
            {
              "tipo": "borde",
              "lado": "norte"
            }
          ]
        },
        {
          "id": "CR",
          "name": "Cónsul de Río",
          "role": "Cónsul de Francia",
          "avatar": "🎩",
          "color": "from-red-600 to-red-800",
          "isMurderer": true,
          "clueText": "Franco y lúcido, no podía decir «quedaos», pero lo dio a entender.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "consulado"
            }
          ]
        },
        {
          "id": "BA",
          "name": "Senador Baudin",
          "role": "Senador en misión",
          "avatar": "🧔",
          "color": "from-blue-600 to-blue-800",
          "clueText": "Abandonar aquellas obras que honraban a Francia le parecía «un crimen o una gran estupidez».",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "colegio"
            },
            {
              "tipo": "surDe",
              "sospechoso": "CR"
            }
          ]
        },
        {
          "id": "NU",
          "name": "Nuncio apostólico",
          "role": "Representante del papa",
          "avatar": "🙏",
          "color": "from-emerald-600 to-emerald-800",
          "clueText": "Le parecía ilógico volver a escondidas a un país que había rechazado sus servicios.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "nunciatura"
            },
            {
              "tipo": "borde",
              "lado": "oeste"
            }
          ]
        },
        {
          "id": "PV",
          "name": "Hermano provincial",
          "role": "Provincial del Centro",
          "avatar": "🧑‍💼",
          "color": "from-purple-600 to-purple-800",
          "clueText": "Escribió a las autoridades francesas para justificar a sus hermanos.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "casa_provincial"
            },
            {
              "tipo": "filaObjeto",
              "objeto": "4,5"
            },
            {
              "tipo": "oesteDe",
              "sospechoso": "BA"
            }
          ]
        },
        {
          "id": "HA",
          "name": "Hermano alemán",
          "role": "Uno de los cien de la provincia",
          "avatar": "🧑",
          "color": "from-stone-600 to-stone-800",
          "clueText": "Como sus compatriotas, no tenía que volver a Europa a luchar.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "brasil_sur"
            }
          ]
        },
        {
          "id": "LE",
          "name": "Hermano Léonida (François Garrigue)",
          "role": "Joven hermano expatriado",
          "avatar": "🧒",
          "color": "from-teal-600 to-teal-800",
          "clueText": "Partió en 1902, antes de la edad militar, y fue dispensado de toda obligación en 1915.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "mexico"
            }
          ]
        },
        {
          "id": "SR",
          "name": "Hermano Stratonique",
          "role": "Superior general",
          "avatar": "👴",
          "color": "from-rose-600 to-rose-800",
          "clueText": "Pidió al ministro de la guerra dispensar a los hermanos declarados inútiles.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "grugliasco"
            },
            {
              "tipo": "surDe",
              "sospechoso": "LE"
            }
          ]
        },
        {
          "id": "JP",
          "name": "Hermano Joseph Prosper",
          "role": "Enviado de los superiores",
          "avatar": "📋",
          "color": "from-indigo-600 to-indigo-800",
          "clueText": "En 1925 se entrevistó con militares y hombres políticos por el caso de los insumisos.",
          "pistasPosicion": [
            {
              "tipo": "estancia",
              "estancia": "paris"
            },
            {
              "tipo": "columnaObjeto",
              "objeto": "4,5"
            }
          ]
        }
      ],
      "clues": [
        {
          "id": "c1",
          "text": "La movilización del 1 de agosto de 1914 afectaba a todos los varones franceses hasta los 48 años.",
          "narrative": "",
          "relatedSuspects": [
            "MN"
          ]
        },
        {
          "id": "c2",
          "text": "En abril y mayo de 1915, un senador francés visitó el colegio marista de San José de Río.",
          "narrative": "",
          "relatedSuspects": [
            "BA"
          ]
        },
        {
          "id": "c3",
          "text": "Los provinciales del Centro consultaron al representante del papa en Brasil.",
          "narrative": "",
          "relatedSuspects": [
            "NU",
            "PV"
          ]
        },
        {
          "id": "c4",
          "text": "Los superiores pidieron abstenerse de debatir en comunidad esta cuestión candente.",
          "narrative": "",
          "relatedSuspects": [
            "SR"
          ]
        },
        {
          "id": "c5",
          "text": "Al empezar la guerra, de los 140 hermanos alemanes en misiones, 100 estaban en Brasil Sur.",
          "narrative": "",
          "relatedSuspects": [
            "HA"
          ]
        },
        {
          "id": "c6",
          "text": "Los jóvenes que se marchaban al extranjero antes de ser llamados a filas quedaban dispensados si no volvían en diez años.",
          "narrative": "",
          "relatedSuspects": [
            "LE"
          ]
        },
        {
          "id": "c7",
          "text": "La carta del provincial no iba firmada y, por tanto, carecía de todo valor jurídico.",
          "narrative": "",
          "relatedSuspects": [
            "PV",
            "JP"
          ]
        }
      ],
      "solution": {
        "MN": {
          "row": 0,
          "col": 8
        },
        "CR": {
          "row": 1,
          "col": 6
        },
        "BA": {
          "row": 2,
          "col": 3
        },
        "NU": {
          "row": 3,
          "col": 0
        },
        "PV": {
          "row": 4,
          "col": 2
        },
        "HA": {
          "row": 5,
          "col": 7
        },
        "LE": {
          "row": 6,
          "col": 1
        },
        "SR": {
          "row": 7,
          "col": 4
        },
        "JP": {
          "row": 8,
          "col": 5
        }
      }
    }
  }
];
