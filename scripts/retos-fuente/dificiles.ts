import { RetoF, sala, objeto, pers, pista } from './base';

/**
 * RETOS DIFÍCILES (9x9 · 9 personajes) — Marcelino Champagnat y los primeros hermanos.
 * Fuentes: André Lanfrey, Historia del Instituto de los Hermanos Maristas, T. 1 (FMS Studia 3, 2015)
 *          y «Tras las huellas de Marcelino Champagnat» (Misión Educativa Marista, 2023).
 * Orden de los textos: [castellano, gallego, portugués de Portugal].
 *
 * SUPOSICIÓN HISTÓRICA: los comentarios que empiezan así señalan personajes, lugares o detalles
 * inventados o no comprobados en las fuentes, puestos para completar el tablero de 9 personas.
 * Conviene revisarlos con Lanfrey antes de publicar.
 */
export const DIFICILES: RetoF[] = [
  // ───────────────────────── 019 ─────────────────────────
  {
    // Lanfrey T. 1, cap. 7 («Un suceso decisivo: la revolución de los días 27 a 29 de julio de 1830»)
    // y cap. 6 («El Sr. Séon, el Sr. Champagnat y la diócesis»).
    id: '019-HM',
    nivel: 'hard',
    rasgos: ['estilo_maria', 'espiritu_familia'],
    nombre: ['El superior de 1830', 'O superior de 1830', 'O superior de 1830'],
    categoria: ['Orígenes de la Sociedad de María', 'Orixes da Sociedade de María', 'Origens da Sociedade de Maria'],
    fuente: ['L’Hermitage · Lanfrey T. 1, caps. 6 y 7', 'L’Hermitage · Lanfrey T. 1, caps. 6 e 7', 'L’Hermitage · Lanfrey T. 1, caps. 6 e 7'],
    textoClave: [
      'El 18 de diciembre de 1830, en nombre de Mons. de Pins, el vicario general Cattet nombró a Marcelino «superior titular de la Sociedad de María» en la diócesis de Lyon.',
      'O 18 de decembro de 1830, en nome de Mons. de Pins, o vigario xeral Cattet nomeou a Marcelino «superior titular da Sociedade de María» na diocese de Lyon.',
      'A 18 de dezembro de 1830, em nome de D. de Pins, o vigário-geral Cattet nomeou Marcelino «superior titular da Sociedade de Maria» na diocese de Lyon.'
    ],
    contexto: [
      'La revolución parisina del 27 al 29 de julio de 1830 derribó a los Borbones, desató un violento anticlericalismo y dejó sin firmar la autorización legal de los hermanos, que ya estaba preparada para el rey. Fue una catástrofe para Mons. de Pins, legitimista convencido. Los maristas aprovecharon el desconcierto: el 22 de octubre, una carta de Jean-Claude Colin anunció que Belley era el «centro de unidad» e invitó a los presbíteros de L’Hermitage a elegirse un superior. Entre el 3 y el 8 de diciembre eligieron a Champagnat.',
      'A revolución parisiense do 27 ao 29 de xullo de 1830 derrubou os Borbóns, desatou un violento anticlericalismo e deixou sen asinar a autorización legal dos irmáns, que xa estaba preparada para o rei. Foi unha catástrofe para Mons. de Pins, lexitimista convencido. Os maristas aproveitaron o desconcerto: o 22 de outubro, unha carta de Jean-Claude Colin anunciou que Belley era o «centro de unidade» e invitou os presbíteros de L’Hermitage a elixir un superior. Entre o 3 e o 8 de decembro elixiron a Champagnat.',
      'A revolução de Paris de 27 a 29 de julho de 1830 derrubou os Bourbons, desencadeou um violento anticlericalismo e deixou por assinar a autorização legal dos irmãos, que já estava preparada para o rei. Foi uma catástrofe para D. de Pins, legitimista convicto. Os maristas aproveitaram a confusão: a 22 de outubro, uma carta de Jean-Claude Colin anunciou que Belley era o «centro de unidade» e convidou os presbíteros de L’Hermitage a escolherem um superior. Entre 3 e 8 de dezembro escolheram Champagnat.'
    ],
    explicacion: [
      'El responsable del nombramiento fue el vicario general Cattet. El arzobispado aceptó el hecho consumado de la elección y, el 18 de diciembre de 1830, Cattet nombró a Champagnat superior titular en nombre de Mons. de Pins, precisando que, como director de L’Hermitage, ya era superior de hecho. Los hermanos quedaron al margen de aquellas gestiones.',
      'O responsable do nomeamento foi o vigario xeral Cattet. O arcebispado aceptou o feito consumado da elección e, o 18 de decembro de 1830, Cattet nomeou a Champagnat superior titular en nome de Mons. de Pins, precisando que, como director de L’Hermitage, xa era superior de feito. Os irmáns quedaron á marxe daquelas xestións.',
      'O responsável pela nomeação foi o vigário-geral Cattet. O arcebispado aceitou o facto consumado da eleição e, a 18 de dezembro de 1830, Cattet nomeou Champagnat superior titular em nome de D. de Pins, precisando que, como diretor de L’Hermitage, já era superior de facto. Os irmãos ficaram à margem dessas diligências.'
    ],
    intro: [
      'Otoño de 1830. París ha derribado al rey, la autorización de los hermanos se ha quedado sin firma y en Lyon el arzobispo está abatido. Mientras tanto, en L’Hermitage, los presbíteros maristas eligen a un superior. Reconstruye dónde estaba cada uno y descubre quién firmó el nombramiento.',
      'Outono de 1830. París derrubou o rei, a autorización dos irmáns quedou sen sinatura e en Lyon o arcebispo está abatido. Mentres tanto, en L’Hermitage, os presbíteros maristas elixen un superior. Reconstrúe onde estaba cada quen e descobre quen asinou o nomeamento.',
      'Outono de 1830. Paris derrubou o rei, a autorização dos irmãos ficou por assinar e em Lyon o arcebispo está abatido. Entretanto, em L’Hermitage, os presbíteros maristas escolhem um superior. Reconstrói onde estava cada um e descobre quem assinou a nomeação.'
    ],
    epilogo: [
      '¡Caso resuelto! El nombramiento compensó mal la victoria del modelo de Colin: el centro de la Sociedad de María estaría en Belley. Aun así, el 8 de septiembre de 1831 los aspirantes maristas renovaron su consagración a María, como en Fourvière.',
      'Caso resolto! O nomeamento compensou mal a vitoria do modelo de Colin: o centro da Sociedade de María estaría en Belley. Aínda así, o 8 de setembro de 1831 os aspirantes maristas renovaron a súa consagración a María, coma en Fourvière.',
      'Caso resolvido! A nomeação compensou mal a vitória do modelo de Colin: o centro da Sociedade de Maria ficaria em Belley. Mesmo assim, a 8 de setembro de 1831 os aspirantes maristas renovaram a sua consagração a Maria, como em Fourvière.'
    ],
    salas: [
      // SUPOSICIÓN HISTÓRICA: las fuentes no dicen dónde recibió Marcelino el nombramiento; se sitúa en el arzobispado.
      sala('arzobispado', 'red', ['Arzobispado de Lyon', 'Arzobispado', 'Despacho de los vicarios generales.'], ['Arcebispado de Lyon', 'Arcebispado', 'Despacho dos vigarios xerais.'], ['Arcebispado de Lyon', 'Arcebispado', 'Gabinete dos vigários-gerais.']),
      sala('oratorio_pins', 'purple', ['Oratorio del arzobispo', 'Oratorio', 'Capilla privada de Mons. de Pins.'], ['Oratorio do arcebispo', 'Oratorio', 'Capela privada de Mons. de Pins.'], ['Oratório do arcebispo', 'Oratório', 'Capela privada de D. de Pins.']),
      sala('colegio_belley', 'blue', ['Colegio de Belley', 'Belley', 'Colegio que dirigía Jean-Claude Colin desde 1829.'], ['Colexio de Belley', 'Belley', 'Colexio que dirixía Jean-Claude Colin desde 1829.'], ['Colégio de Belley', 'Belley', 'Colégio que Jean-Claude Colin dirigia desde 1829.']),
      sala('fabrica_cintas', 'rose', ['Fábrica de cintas', 'Fábrica', 'Taller de L’Hermitage que vigilaba el Sr. Séon.'], ['Fábrica de cintas', 'Fábrica', 'Obradoiro de L’Hermitage que vixiaba o Sr. Séon.'], ['Fábrica de fitas', 'Fábrica', 'Oficina de L’Hermitage que o Sr. Séon vigiava.']),
      sala('clase_novicios', 'teal', ['Clase de los novicios', 'Clase', 'Aula de escritura, cálculo, canto y catecismo.'], ['Clase dos novicios', 'Clase', 'Aula de escritura, cálculo, canto e catecismo.'], ['Aula dos noviços', 'Aula', 'Sala de escrita, cálculo, canto e catecismo.']),
      sala('escritorio', 'stone', ['Escritorio de los capellanes', 'Escritorio', 'Mesa donde se redactaban reglas y estatutos.'], ['Escritorio dos capeláns', 'Escritorio', 'Mesa onde se redactaban regras e estatutos.'], ['Escritório dos capelães', 'Escritório', 'Mesa onde se redigiam regras e estatutos.']),
      sala('capilla_hermitage', 'indigo', ['Capilla de L’Hermitage', 'Capilla', 'Lugar de oración de hermanos y presbíteros.'], ['Capela de L’Hermitage', 'Capela', 'Lugar de oración de irmáns e presbíteros.'], ['Capela de L’Hermitage', 'Capela', 'Lugar de oração de irmãos e presbíteros.'])
    ],
    objetos: [
      objeto('arzobispado', '📜', ['Nombramiento', 'Documento del 18 de diciembre de 1830.'], ['Nomeamento', 'Documento do 18 de decembro de 1830.'], ['Nomeação', 'Documento de 18 de dezembro de 1830.']),
      objeto('colegio_belley', '✉️', ['Carta del 22 de octubre', 'Anuncia que Belley es el centro de unidad.'], ['Carta do 22 de outubro', 'Anuncia que Belley é o centro de unidade.'], ['Carta de 22 de outubro', 'Anuncia que Belley é o centro de unidade.']),
      objeto('fabrica_cintas', '🧵', ['Telar de cintas', 'Trabajo que ayudaba a sostener la casa.'], ['Tear de cintas', 'Traballo que axudaba a soster a casa.'], ['Tear de fitas', 'Trabalho que ajudava a sustentar a casa.']),
      objeto('escritorio', '📖', ['Estatutos de la Sociedad de María', 'Dieciséis artículos de letra de Pompallier.'], ['Estatutos da Sociedade de María', 'Dezaseis artigos con letra de Pompallier.'], ['Estatutos da Sociedade de Maria', 'Dezasseis artigos com letra de Pompallier.']),
      objeto('capilla_hermitage', '🕯️', ['Cirio', 'Luz ante la imagen de María.'], ['Cirio', 'Luz diante da imaxe de María.'], ['Círio', 'Luz diante da imagem de Maria.'])
    ],
    personajes: [
      pers('MC', 'arzobispado', 'V', '🧑‍🏫', ['Marcelino Champagnat', 'Director de L’Hermitage', 'Elegido por sus cohermanos, esperaba la respuesta de la diócesis.'], ['Marcelino Champagnat', 'Director de L’Hermitage', 'Elixido polos seus compañeiros, agardaba a resposta da diocese.'], ['Marcelino Champagnat', 'Diretor de L’Hermitage', 'Escolhido pelos seus confrades, aguardava a resposta da diocese.']),
      pers('CA', 'arzobispado', 'M', '✍️', ['Sr. Cattet', 'Vicario general de Lyon', 'Firmaba en nombre del arzobispo los asuntos de la Sociedad de María.'], ['Sr. Cattet', 'Vigario xeral de Lyon', 'Asinaba en nome do arcebispo os asuntos da Sociedade de María.'], ['Sr. Cattet', 'Vigário-geral de Lyon', 'Assinava em nome do arcebispo os assuntos da Sociedade de Maria.']),
      // SUPOSICIÓN HISTÓRICA: que Mons. de Pins rezara en su oratorio es un recurso del tablero.
      pers('PI', 'oratorio_pins', '', '👴', ['Mons. de Pins', 'Administrador apostólico de Lyon', 'Fiel a los Borbones, vivía la caída del rey como una catástrofe.'], ['Mons. de Pins', 'Administrador apostólico de Lyon', 'Fiel aos Borbóns, vivía a caída do rei como unha catástrofe.'], ['D. de Pins', 'Administrador apostólico de Lyon', 'Fiel aos Bourbons, vivia a queda do rei como uma catástrofe.']),
      pers('CO', 'colegio_belley', '', '🧔', ['Jean-Claude Colin', 'Superior del colegio', 'Quería que todos los maristas tuvieran su centro en su diócesis.'], ['Jean-Claude Colin', 'Superior do colexio', 'Quería que todos os maristas tivesen o seu centro na súa diocese.'], ['Jean-Claude Colin', 'Superior do colégio', 'Queria que todos os maristas tivessem o seu centro na sua diocese.']),
      pers('SE', 'fabrica_cintas', '', '🧑‍🦳', ['Étienne Séon', 'Presbítero de L’Hermitage', 'Se ocupaba de lo espiritual y de los telares, y soñaba con misionar.'], ['Étienne Séon', 'Presbítero de L’Hermitage', 'Ocupábase do espiritual e dos teares, e soñaba con misionar.'], ['Étienne Séon', 'Presbítero de L’Hermitage', 'Ocupava-se do espiritual e dos teares, e sonhava com missionar.']),
      pers('BO', 'clase_novicios', '', '👨‍🏫', ['Sr. Bourdin', 'Presbítero de L’Hermitage', 'Enseñaba a los novicios escritura, cálculo, canto y catecismo.'], ['Sr. Bourdin', 'Presbítero de L’Hermitage', 'Ensinaba aos novicios escritura, cálculo, canto e catecismo.'], ['Sr. Bourdin', 'Presbítero de L’Hermitage', 'Ensinava aos noviços escrita, cálculo, canto e catecismo.']),
      pers('PO', 'escritorio', '', '🧑‍💼', ['Jean-Baptiste Pompallier', 'Director espiritual', 'Hacía muchas reglas y puso por escrito unos estatutos de la Sociedad.'], ['Jean-Baptiste Pompallier', 'Director espiritual', 'Facía moitas regras e puxo por escrito uns estatutos da Sociedade.'], ['Jean-Baptiste Pompallier', 'Diretor espiritual', 'Fazia muitas regras e pôs por escrito uns estatutos da Sociedade.']),
      // SUPOSICIÓN HISTÓRICA: Lanfrey dice que los hermanos quedaron al margen; su lugar aquella semana es inventado.
      pers('FR', 'capilla_hermitage', '', '🧑‍🎓', ['Hermano François (Gabriel Rivat)', 'Hermano de L’Hermitage', 'Rezaba por la casa sin saber lo que se decidía entre los presbíteros.'], ['Irmán François (Gabriel Rivat)', 'Irmán de L’Hermitage', 'Rezaba pola casa sen saber o que se decidía entre os presbíteros.'], ['Irmão François (Gabriel Rivat)', 'Irmão de L’Hermitage', 'Rezava pela casa sem saber o que se decidia entre os presbíteros.']),
      pers('ST', 'capilla_hermitage', '', '🧑‍🍳', ['Hermano Stanislas', 'Hermano de la casa', 'Muy unido al fundador, llevaba un año con la sotana nueva de 1829.'], ['Irmán Stanislas', 'Irmán da casa', 'Moi unido ao fundador, levaba un ano coa sotana nova de 1829.'], ['Irmão Stanislas', 'Irmão da casa', 'Muito ligado ao fundador, usava havia um ano a sotaina nova de 1829.'])
    ],
    pistas: [
      pista('La revolución de julio impidió que el rey firmara la autorización legal de los hermanos.', 'A revolución de xullo impediu que o rei asinase a autorización legal dos irmáns.', 'A revolução de julho impediu que o rei assinasse a autorização legal dos irmãos.', 'PI'),
      pista('El 22 de octubre llegó una carta: Belley sería el centro de unidad y L’Hermitage debía elegir superior.', 'O 22 de outubro chegou unha carta: Belley sería o centro de unidade e L’Hermitage debía elixir superior.', 'A 22 de outubro chegou uma carta: Belley seria o centro de unidade e L’Hermitage devia escolher superior.', 'CO'),
      pista('Entre el 3 y el 8 de diciembre, los presbíteros de L’Hermitage eligieron a uno de ellos como rector provincial.', 'Entre o 3 e o 8 de decembro, os presbíteros de L’Hermitage elixiron un deles como reitor provincial.', 'Entre 3 e 8 de dezembro, os presbíteros de L’Hermitage escolheram um deles como reitor provincial.', 'MC,SE,BO,PO'),
      pista('Los hermanos fueron tenidos al margen de la elección del superior.', 'Os irmáns foron deixados á marxe da elección do superior.', 'Os irmãos foram deixados à margem da eleição do superior.', 'FR,ST'),
      pista('El arzobispado aceptó el hecho consumado: uno de sus vicarios generales firmó el nombramiento.', 'O arcebispado aceptou o feito consumado: un dos seus vigarios xerais asinou o nomeamento.', 'O arcebispado aceitou o facto consumado: um dos seus vigários-gerais assinou a nomeação.', 'CA,MC')
    ]
  },
  // ───────────────────────── 020 ─────────────────────────
  {
    // Lanfrey T. 1, cap. 8 (política y pedagogía; nota 390) y Tras las huellas, 5.11 (carta al hermano Hilarion, 18-3-1838).
    id: '020-HM',
    nivel: 'hard',
    rasgos: ['presencia', 'sencillez'],
    nombre: ['Marcelino en París', 'Marcelino en París', 'Marcelino em Paris'],
    categoria: ['La autorización legal', 'A autorización legal', 'A autorização legal'],
    fuente: ['L’Hermitage · Lanfrey T. 1, cap. 8; Tras las huellas, 5.11', 'L’Hermitage · Lanfrey T. 1, cap. 8; Tras las huellas, 5.11', 'L’Hermitage · Lanfrey T. 1, cap. 8; Tras las huellas, 5.11'],
    textoClave: [
      'En 1838 Marcelino pasó meses en París buscando la autorización legal de los Hermanos Maristas, pero el ministro solo quería autorizarlos para los municipios pequeños.',
      'En 1838 Marcelino pasou meses en París procurando a autorización legal dos Irmáns Maristas, pero o ministro só os quería autorizar para os concellos pequenos.',
      'Em 1838 Marcelino passou meses em Paris a procurar a autorização legal dos Irmãos Maristas, mas o ministro só os queria autorizar para os municípios pequenos.'
    ],
    contexto: [
      'El Estado protegía a los Hermanos de las Escuelas Cristianas y no quería reconocer nuevas sociedades de hermanos. El 2 de agosto de 1838, el hermano Anaclet escribió una carta de aprobación prudente: deseaba que el gobierno autorizara a los maristas «en las pequeñas localidades». Marcelino rechazó una autorización limitada a los municipios de menos de 1.000 habitantes, porque allí no podía vivir una comunidad de tres hermanos. Casi todas sus escuelas estaban en pueblos de 1.200 a 4.000 habitantes.',
      'O Estado protexía os Irmáns das Escolas Cristiás e non quería recoñecer novas sociedades de irmáns. O 2 de agosto de 1838, o irmán Anaclet escribiu unha carta de aprobación prudente: desexaba que o goberno autorizase os maristas «nas pequenas localidades». Marcelino rexeitou unha autorización limitada aos concellos de menos de 1.000 habitantes, porque alí non podía vivir unha comunidade de tres irmáns. Case todas as súas escolas estaban en vilas de 1.200 a 4.000 habitantes.',
      'O Estado protegia os Irmãos das Escolas Cristãs e não queria reconhecer novas sociedades de irmãos. A 2 de agosto de 1838, o irmão Anaclet escreveu uma carta de aprovação prudente: desejava que o governo autorizasse os maristas «nas pequenas localidades». Marcelino recusou uma autorização limitada aos municípios com menos de 1.000 habitantes, porque ali não podia viver uma comunidade de três irmãos. Quase todas as suas escolas ficavam em povoações de 1.200 a 4.000 habitantes.'
    ],
    explicacion: [
      'El responsable del fracaso fue el ministro de Instrucción Pública: quería imponer la autorización solo para los pequeños municipios, mientras un alto funcionario le pedía a Marcelino fundar en una población mayor. Al aceptar esto último, Marcelino dejó al ministro en contradicción consigo mismo, pero no obtuvo la autorización: su obra solo fue tolerada.',
      'O responsable do fracaso foi o ministro de Instrución Pública: quería impoñer a autorización só para os pequenos concellos, mentres un alto funcionario lle pedía a Marcelino fundar nunha poboación maior. Ao aceptar isto último, Marcelino deixou o ministro en contradición consigo mesmo, pero non obtivo a autorización: a súa obra só foi tolerada.',
      'O responsável pelo fracasso foi o ministro da Instrução Pública: queria impor a autorização apenas para os pequenos municípios, enquanto um alto funcionário pedia a Marcelino que fundasse numa povoação maior. Ao aceitar isto, Marcelino deixou o ministro em contradição consigo mesmo, mas não obteve a autorização: a sua obra foi apenas tolerada.'
    ],
    intro: [
      'París, 1838. Un sacerdote de campo, con sotana y sin contactos, recorre ministerios y despachos. En L’Hermitage, los hermanos esperan noticias. Alguien, desde su despacho, está cerrando la puerta a los Hermanos Maristas. Descubre dónde estaba cada uno y quién bloqueó la autorización.',
      'París, 1838. Un sacerdote do rural, con sotana e sen contactos, percorre ministerios e despachos. En L’Hermitage, os irmáns agardan novas. Alguén, desde o seu despacho, está pechando a porta aos Irmáns Maristas. Descobre onde estaba cada quen e quen bloqueou a autorización.',
      'Paris, 1838. Um padre do campo, de sotaina e sem conhecimentos, percorre ministérios e gabinetes. Em L’Hermitage, os irmãos aguardam notícias. Alguém, no seu gabinete, está a fechar a porta aos Irmãos Maristas. Descobre onde estava cada um e quem bloqueou a autorização.'
    ],
    epilogo: [
      '¡Caso resuelto! Marcelino volvió sin la autorización, pero no sin esperanza: «en la capital hay mucha más religión de lo que piensan las personas». La autorización llegaría en 1851, once años después de su muerte.',
      'Caso resolto! Marcelino volveu sen a autorización, pero non sen esperanza: «na capital hai moita máis relixión do que pensa a xente». A autorización chegaría en 1851, once anos despois da súa morte.',
      'Caso resolvido! Marcelino regressou sem a autorização, mas não sem esperança: «na capital há muito mais religião do que as pessoas pensam». A autorização chegaria em 1851, onze anos depois da sua morte.'
    ],
    salas: [
      // SUPOSICIÓN HISTÓRICA: Lanfrey no describe una entrevista en el ministerio; el lugar es un recurso del tablero.
      sala('ministerio', 'red', ['Ministerio de Instrucción Pública', 'Ministerio', 'Despacho del ministro en París.'], ['Ministerio de Instrución Pública', 'Ministerio', 'Despacho do ministro en París.'], ['Ministério da Instrução Pública', 'Ministério', 'Gabinete do ministro em Paris.']),
      sala('oficinas', 'stone', ['Oficinas del ministerio', 'Oficinas', 'Mesas de los altos funcionarios.'], ['Oficinas do ministerio', 'Oficinas', 'Mesas dos altos funcionarios.'], ['Repartições do ministério', 'Repartições', 'Secretárias dos altos funcionários.']),
      sala('casa_hec', 'blue', ['Casa de los Hermanos de las Escuelas Cristianas', 'Casa HEC', 'Sede de los hermanos de La Salle.'], ['Casa dos Irmáns das Escolas Cristiás', 'Casa HEC', 'Sede dos irmáns de La Salle.'], ['Casa dos Irmãos das Escolas Cristãs', 'Casa FEC', 'Sede dos irmãos de La Salle.']),
      sala('diligencia', 'amber', ['Parada de la diligencia', 'Parada', 'Alto en el camino hacia París.'], ['Parada da dilixencia', 'Parada', 'Alto no camiño cara a París.'], ['Paragem da diligência', 'Paragem', 'Paragem no caminho para Paris.']),
      sala('consejo', 'purple', ['Sala del consejo de L’Hermitage', 'Consejo', 'Donde se reunía el consejo cada domingo.'], ['Sala do consello de L’Hermitage', 'Consello', 'Onde se reunía o consello cada domingo.'], ['Sala do conselho de L’Hermitage', 'Conselho', 'Onde se reunia o conselho todos os domingos.']),
      sala('capilla_hermitage', 'indigo', ['Capilla de L’Hermitage', 'Capilla', 'Lugar de oración de la comunidad.'], ['Capela de L’Hermitage', 'Capela', 'Lugar de oración da comunidade.'], ['Capela de L’Hermitage', 'Capela', 'Lugar de oração da comunidade.']),
      sala('bosque', 'emerald', ['Bosques de L’Hermitage', 'Bosques', 'Arboledas a orillas del Gier.'], ['Bosques de L’Hermitage', 'Bosques', 'Arboredas á beira do Gier.'], ['Bosques de L’Hermitage', 'Bosques', 'Arvoredo nas margens do Gier.'])
    ],
    objetos: [
      objeto('ministerio', '🗂️', ['Expediente de autorización', 'Papeles de la petición de los Hermanos Maristas.'], ['Expediente de autorización', 'Papeis da petición dos Irmáns Maristas.'], ['Processo de autorização', 'Papéis do pedido dos Irmãos Maristas.']),
      objeto('casa_hec', '📚', ['Libros escolares', 'No se los vendieron al precio de sus propias escuelas.'], ['Libros escolares', 'Non llos venderon ao prezo das súas propias escolas.'], ['Livros escolares', 'Não lhos venderam ao preço das suas próprias escolas.']),
      objeto('diligencia', '🪙', ['Céntimo', 'Moneda prometida a cambio de aprender el catecismo.'], ['Céntimo', 'Moeda prometida a cambio de aprender o catecismo.'], ['Cêntimo', 'Moeda prometida em troca de aprender o catecismo.']),
      objeto('bosque', '🌳', ['Castaño', 'Árbol de los bosques junto al río.'], ['Castiñeiro', 'Árbore dos bosques xunto ao río.'], ['Castanheiro', 'Árvore dos bosques junto ao rio.'])
    ],
    personajes: [
      pers('MC', 'ministerio', 'V', '🧑‍🏫', ['Marcelino Champagnat', 'Fundador de los Hermanos Maristas', 'Iba de visita en visita con sotana, y nadie lo insultó.'], ['Marcelino Champagnat', 'Fundador dos Irmáns Maristas', 'Ía de visita en visita con sotana, e ninguén o insultou.'], ['Marcelino Champagnat', 'Fundador dos Irmãos Maristas', 'Ia de visita em visita de sotaina, e ninguém o insultou.']),
      // SUPOSICIÓN HISTÓRICA: Lanfrey no nombra al ministro de 1838; se supone Salvandy, a quien Marcelino escribió el 27-11-1837.
      pers('SA', 'ministerio', 'M', '🎩', ['Sr. de Salvandy', 'Ministro de Instrucción Pública', 'Solo admitía a los nuevos hermanos en los pueblos más pequeños.'], ['Sr. de Salvandy', 'Ministro de Instrución Pública', 'Só admitía os novos irmáns nas aldeas máis pequenas.'], ['Sr. de Salvandy', 'Ministro da Instrução Pública', 'Só admitia os novos irmãos nas terras mais pequenas.']),
      pers('AF', 'oficinas', '', '🧑‍💼', ['Alto funcionario', 'Empleado del ministerio', 'Pedía a Marcelino que fundara en una población más importante.'], ['Alto funcionario', 'Empregado do ministerio', 'Pedíalle a Marcelino que fundase nunha poboación máis importante.'], ['Alto funcionário', 'Funcionário do ministério', 'Pedia a Marcelino que fundasse numa povoação mais importante.']),
      pers('AN', 'casa_hec', '', '🧑‍⚖️', ['Hermano Anaclet', 'Hermano de las Escuelas Cristianas', 'Escribió una aprobación prudente para las pequeñas localidades.'], ['Irmán Anaclet', 'Irmán das Escolas Cristiás', 'Escribiu unha aprobación prudente para as pequenas localidades.'], ['Irmão Anaclet', 'Irmão das Escolas Cristãs', 'Escreveu uma aprovação prudente para as pequenas localidades.']),
      pers('NI', 'diligencia', '', '👦', ['Niño pobre', 'Chiquillo del camino', 'Marcelino le prometió un céntimo si aprendía el catecismo.'], ['Neno pobre', 'Rapaciño do camiño', 'Marcelino prometeulle un céntimo se aprendía o catecismo.'], ['Menino pobre', 'Miúdo do caminho', 'Marcelino prometeu-lhe um cêntimo se aprendesse o catecismo.']),
      pers('FR', 'consejo', '', '🧑‍🎓', ['Hermano François (Gabriel Rivat)', 'Brazo derecho del fundador', 'Llevaba la casa durante la ausencia de Marcelino.'], ['Irmán François (Gabriel Rivat)', 'Brazo dereito do fundador', 'Levaba a casa durante a ausencia de Marcelino.'], ['Irmão François (Gabriel Rivat)', 'Braço direito do fundador', 'Dirigia a casa durante a ausência de Marcelino.']),
      pers('MT', 'capilla_hermitage', '', '🧑‍🦳', ['Padre Matricon', 'Capellán de L’Hermitage', 'Nacido en el Bessat, vivía como un hermano más.'], ['Padre Matricon', 'Capelán de L’Hermitage', 'Nado no Bessat, vivía coma un irmán máis.'], ['Padre Matricon', 'Capelão de L’Hermitage', 'Nascido no Bessat, vivia como mais um irmão.']),
      pers('BE', 'capilla_hermitage', '', '🙏', ['Padre Besson', 'Padre marista', 'Ayudaba al capellán en la atención de los hermanos.'], ['Padre Besson', 'Padre marista', 'Axudaba o capelán na atención dos irmáns.'], ['Padre Besson', 'Padre marista', 'Ajudava o capelão no acompanhamento dos irmãos.']),
      // SUPOSICIÓN HISTÓRICA: Tras las huellas cita la carta al hermano Hilarion, pero no dónde estaba él.
      pers('HI', 'bosque', '', '🧑‍🌾', ['Hermano Hilarion', 'Hermano marista', 'Recibió una carta en la que Marcelino le hablaba de la presencia de Dios.'], ['Irmán Hilarion', 'Irmán marista', 'Recibiu unha carta na que Marcelino lle falaba da presenza de Deus.'], ['Irmão Hilarion', 'Irmão marista', 'Recebeu uma carta em que Marcelino lhe falava da presença de Deus.'])
    ],
    pistas: [
      pista('«He realizado mis visitas con sotana sin recibir ningún insulto; ni siquiera me han llamado jesuita» (carta del 27 de mayo de 1838).', '«Fixen as miñas visitas con sotana sen recibir ningún insulto; nin sequera me chamaron xesuíta» (carta do 27 de maio de 1838).', '«Fiz as minhas visitas de sotaina sem receber nenhum insulto; nem sequer me chamaram jesuíta» (carta de 27 de maio de 1838).', 'MC'),
      pista('Uno quería limitar la autorización a los pequeños municipios; otro le pedía fundar en una población mayor.', 'Un quería limitar a autorización aos pequenos concellos; outro pedíalle fundar nunha poboación maior.', 'Um queria limitar a autorização aos pequenos municípios; outro pedia-lhe que fundasse numa povoação maior.', 'SA,AF'),
      pista('El 2 de agosto de 1838 llegó una carta de los Hermanos de las Escuelas Cristianas.', 'O 2 de agosto de 1838 chegou unha carta dos Irmáns das Escolas Cristiás.', 'A 2 de agosto de 1838 chegou uma carta dos Irmãos das Escolas Cristãs.', 'AN'),
      pista('En las calles de París, Marcelino se sentía como en los bosques de L’Hermitage, escribió el 18 de marzo de 1838.', 'Nas rúas de París, Marcelino sentíase coma nos bosques de L’Hermitage, escribiu o 18 de marzo de 1838.', 'Nas ruas de Paris, Marcelino sentia-se como nos bosques de L’Hermitage, escreveu a 18 de março de 1838.', 'MC,HI'),
      pista('Un consejo reunía cada domingo al fundador, al capellán y al hermano François.', 'Un consello reunía cada domingo o fundador, o capelán e o irmán François.', 'Um conselho reunia todos os domingos o fundador, o capelão e o irmão François.', 'FR,MT')
    ]
  },
  // ───────────────────────── 021 ─────────────────────────
  {
    // Lanfrey T. 1, cap. 10 («Fusiones-absorciones de otras congregaciones (1842-1844)»).
    id: '021-HM',
    nivel: 'hard',
    rasgos: ['espiritu_familia', 'estilo_maria'],
    nombre: ['Los hermanos de Viviers', 'Os irmáns de Viviers', 'Os irmãos de Viviers'],
    categoria: ['Asumir la herencia', 'Asumir a herdanza', 'Assumir a herança'],
    fuente: ['L’Hermitage · Lanfrey T. 1, cap. 10', 'L’Hermitage · Lanfrey T. 1, cap. 10', 'L’Hermitage · Lanfrey T. 1, cap. 10'],
    textoClave: [
      'El 23 de junio de 1842, Mons. Guibert, obispo de Viviers, propuso al hermano François unir sus hermanos a los Hermanos Maristas.',
      'O 23 de xuño de 1842, Mons. Guibert, bispo de Viviers, propúxolle ao irmán François unir os seus irmáns aos Irmáns Maristas.',
      'A 23 de junho de 1842, D. Guibert, bispo de Viviers, propôs ao irmão François unir os seus irmãos aos Irmãos Maristas.'
    ],
    contexto: [
      'Tras la muerte de Champagnat, los Hermanos Maristas seguían sin autorización legal, pero tenían una identidad fuerte, mientras otras congregaciones autorizadas vegetaban. Desde marzo de 1842 se habían unido con los Hermanos de la Instrucción Cristiana de Saint-Paul-Trois-Châteaux, del Sr. Mazelier: cuatro maristas fueron enviados allí para transmitir el espíritu de L’Hermitage a unos cuarenta hermanos. El 15 de abril de 1844, Mons. Guibert firmó el contrato de unión, aprobado por el padre Colin, y se abrió un noviciado en La Bégude.',
      'Tras a morte de Champagnat, os Irmáns Maristas seguían sen autorización legal, pero tiñan unha identidade forte, mentres outras congregacións autorizadas vexetaban. Desde marzo de 1842 uníranse cos Irmáns da Instrución Cristiá de Saint-Paul-Trois-Châteaux, do Sr. Mazelier: catro maristas foron enviados alí para transmitir o espírito de L’Hermitage a uns corenta irmáns. O 15 de abril de 1844, Mons. Guibert asinou o contrato de unión, aprobado polo padre Colin, e abriuse un noviciado en La Bégude.',
      'Depois da morte de Champagnat, os Irmãos Maristas continuavam sem autorização legal, mas tinham uma identidade forte, enquanto outras congregações autorizadas definhavam. Desde março de 1842 tinham-se unido aos Irmãos da Instrução Cristã de Saint-Paul-Trois-Châteaux, do Sr. Mazelier: quatro maristas foram enviados para lá para transmitir o espírito de L’Hermitage a uns quarenta irmãos. A 15 de abril de 1844, D. Guibert assinou o contrato de união, aprovado pelo padre Colin, e abriu-se um noviciado em La Bégude.'
    ],
    explicacion: [
      'El responsable de la unión fue Mons. Guibert: apenas firmado el acuerdo con Valence, propuso al hermano François unir los hermanos de Viviers al Instituto. Los acuerdos fueron rápidos y, el 2 de octubre de 1844, 22 antiguos hermanos de Viviers hicieron voto de obediencia y 9 los votos perpetuos. El Instituto pasó a tener cuatro provincias y cinco noviciados.',
      'O responsable da unión foi Mons. Guibert: apenas asinado o acordo con Valence, propúxolle ao irmán François unir os irmáns de Viviers ao Instituto. Os acordos foron rápidos e, o 2 de outubro de 1844, 22 antigos irmáns de Viviers fixeron voto de obediencia e 9 os votos perpetuos. O Instituto pasou a ter catro provincias e cinco noviciados.',
      'O responsável pela união foi D. Guibert: mal assinado o acordo com Valence, propôs ao irmão François unir os irmãos de Viviers ao Instituto. Os acordos foram rápidos e, a 2 de outubro de 1844, 22 antigos irmãos de Viviers fizeram voto de obediência e 9 os votos perpétuos. O Instituto passou a ter quatro províncias e cinco noviciados.'
    ],
    intro: [
      'Verano de 1842. Hace dos años que murió el fundador y su obra, sin autorización legal, crece a toda velocidad. Acaba de firmarse la unión con Saint-Paul-Trois-Châteaux cuando llega otra propuesta desde el Ardèche. Descubre dónde estaba cada uno y quién quiso confiar sus hermanos a los maristas.',
      'Verán de 1842. Hai dous anos que morreu o fundador e a súa obra, sen autorización legal, medra a toda velocidade. Acaba de asinarse a unión con Saint-Paul-Trois-Châteaux cando chega outra proposta desde o Ardèche. Descobre onde estaba cada quen e quen quixo confiar os seus irmáns aos maristas.',
      'Verão de 1842. Há dois anos que o fundador morreu e a sua obra, sem autorização legal, cresce a toda a velocidade. Acaba de se assinar a união com Saint-Paul-Trois-Châteaux quando chega outra proposta do Ardèche. Descobre onde estava cada um e quem quis confiar os seus irmãos aos maristas.'
    ],
    epilogo: [
      '¡Caso resuelto! En 1844 el Instituto contaba 610 miembros: L’Hermitage, el Nord, Vauban, Saint-Paul y La Bégude. En solo cuatro años, los efectivos casi se habían doblado.',
      'Caso resolto! En 1844 o Instituto contaba 610 membros: L’Hermitage, o Nord, Vauban, Saint-Paul e La Bégude. En só catro anos, os efectivos case se dobraran.',
      'Caso resolvido! Em 1844 o Instituto contava 610 membros: L’Hermitage, o Nord, Vauban, Saint-Paul e La Bégude. Em apenas quatro anos, os efetivos quase tinham duplicado.'
    ],
    salas: [
      // SUPOSICIÓN HISTÓRICA: Lanfrey no dice cómo ni dónde se hizo la propuesta; se sitúa en el despacho del director general.
      sala('despacho', 'red', ['Despacho del director general', 'Despacho', 'Habitación de trabajo del hermano François en L’Hermitage.'], ['Despacho do director xeral', 'Despacho', 'Cuarto de traballo do irmán François en L’Hermitage.'], ['Gabinete do diretor-geral', 'Gabinete', 'Divisão de trabalho do irmão François em L’Hermitage.']),
      sala('procura', 'stone', ['Procura de L’Hermitage', 'Procura', 'Oficina de las cuentas de la casa.'], ['Procura de L’Hermitage', 'Procura', 'Oficina das contas da casa.'], ['Procuradoria de L’Hermitage', 'Procuradoria', 'Escritório das contas da casa.']),
      sala('casa_colin', 'blue', ['Residencia del padre Colin', 'Residencia', 'Casa del superior general de la Sociedad de María.'], ['Residencia do padre Colin', 'Residencia', 'Casa do superior xeral da Sociedade de María.'], ['Residência do padre Colin', 'Residência', 'Casa do superior-geral da Sociedade de Maria.']),
      sala('saint_paul', 'amber', ['Casa de Saint-Paul-Trois-Châteaux', 'Saint-Paul', 'Casa madre de los Hermanos de la Instrucción Cristiana.'], ['Casa de Saint-Paul-Trois-Châteaux', 'Saint-Paul', 'Casa nai dos Irmáns da Instrución Cristiá.'], ['Casa de Saint-Paul-Trois-Châteaux', 'Saint-Paul', 'Casa-mãe dos Irmãos da Instrução Cristã.']),
      sala('caminos_midi', 'orange', ['Caminos del Midi', 'Caminos', 'Rutas hacia las nuevas casas del sur.'], ['Camiños do Midi', 'Camiños', 'Rutas cara ás novas casas do sur.'], ['Caminhos do Midi', 'Caminhos', 'Estradas para as novas casas do sul.']),
      sala('noviciado_begude', 'teal', ['Noviciado de La Bégude', 'Noviciado', 'Casa de formación abierta tras la unión.'], ['Noviciado de La Bégude', 'Noviciado', 'Casa de formación aberta tras a unión.'], ['Noviciado de La Bégude', 'Noviciado', 'Casa de formação aberta depois da união.']),
      sala('capilla_begude', 'purple', ['Capilla de La Bégude', 'Capilla', 'Donde los hermanos de Viviers hicieron sus votos.'], ['Capela de La Bégude', 'Capela', 'Onde os irmáns de Viviers fixeron os seus votos.'], ['Capela de La Bégude', 'Capela', 'Onde os irmãos de Viviers fizeram os seus votos.'])
    ],
    objetos: [
      objeto('despacho', '✉️', ['Carta de Viviers', 'Propuesta de unión del 23 de junio de 1842.'], ['Carta de Viviers', 'Proposta de unión do 23 de xuño de 1842.'], ['Carta de Viviers', 'Proposta de união de 23 de junho de 1842.']),
      objeto('procura', '🧮', ['Libro de cuentas', 'Deudas de 60.000 francos tras la muerte del fundador.'], ['Libro de contas', 'Débedas de 60.000 francos tras a morte do fundador.'], ['Livro de contas', 'Dívidas de 60.000 francos depois da morte do fundador.']),
      objeto('casa_colin', '🖋️', ['Firma «Colin Sup»', 'Aprobación del contrato de unión.'], ['Sinatura «Colin Sup»', 'Aprobación do contrato de unión.'], ['Assinatura «Colin Sup»', 'Aprovação do contrato de união.']),
      objeto('saint_paul', '📜', ['Autorización de 1823', 'Permiso oficial de los hermanos de Valence.'], ['Autorización de 1823', 'Permiso oficial dos irmáns de Valence.'], ['Autorização de 1823', 'Licença oficial dos irmãos de Valence.']),
      objeto('capilla_begude', '🪢', ['Cordón', 'Signo entregado en el voto de obediencia.'], ['Cordón', 'Signo entregado no voto de obediencia.'], ['Cordão', 'Sinal entregue no voto de obediência.'])
    ],
    personajes: [
      pers('FR', 'despacho', 'V', '🧑‍🎓', ['Hermano François (Gabriel Rivat)', 'Director general', 'Sucesor del fundador, a menudo enfermo, prefería la prudencia.'], ['Irmán François (Gabriel Rivat)', 'Director xeral', 'Sucesor do fundador, a miúdo enfermo, prefería a prudencia.'], ['Irmão François (Gabriel Rivat)', 'Diretor-geral', 'Sucessor do fundador, muitas vezes doente, preferia a prudência.']),
      // SUPOSICIÓN HISTÓRICA: la presencia de Mons. Guibert en L’Hermitage es un recurso del tablero.
      pers('GU', 'despacho', 'M', '🧑‍⚖️', ['Mons. Guibert', 'Obispo de Viviers', 'Sus hermanos diocesanos no prosperaban y buscaba quién los acogiera.'], ['Mons. Guibert', 'Bispo de Viviers', 'Os seus irmáns diocesanos non prosperaban e buscaba quen os acollese.'], ['D. Guibert', 'Bispo de Viviers', 'Os seus irmãos diocesanos não prosperavam e procurava quem os acolhesse.']),
      pers('LM', 'procura', '', '🧾', ['Hermano Louis-Marie', 'Asistente, encargado de las finanzas', 'Desde 1842 llevaba las cuentas de una casa endeudada.'], ['Irmán Louis-Marie', 'Asistente, encargado das finanzas', 'Desde 1842 levaba as contas dunha casa endebedada.'], ['Irmão Louis-Marie', 'Assistente, encarregado das finanças', 'Desde 1842 tratava das contas de uma casa endividada.']),
      pers('CO', 'casa_colin', '', '🧔', ['Padre Jean-Claude Colin', 'Superior general de la Sociedad de María', 'Superior de los hermanos hasta 1845, nada importante se hacía sin él.'], ['Padre Jean-Claude Colin', 'Superior xeral da Sociedade de María', 'Superior dos irmáns ata 1845, nada importante se facía sen el.'], ['Padre Jean-Claude Colin', 'Superior-geral da Sociedade de Maria', 'Superior dos irmãos até 1845, nada de importante se fazia sem ele.']),
      pers('MZ', 'saint_paul', '', '👴', ['Sr. Mazelier', 'Superior de los hermanos de Saint-Paul', 'Su congregación estaba autorizada, pero le faltaban vocaciones.'], ['Sr. Mazelier', 'Superior dos irmáns de Saint-Paul', 'A súa congregación estaba autorizada, pero faltábanlle vocacións.'], ['Sr. Mazelier', 'Superior dos irmãos de Saint-Paul', 'A sua congregação estava autorizada, mas faltavam-lhe vocações.']),
      pers('JB', 'caminos_midi', '', '🚶', ['Hermano Jean-Baptiste', 'Asistente para el Midi', 'Se encargaba de las provincias del sur y viajaba sin descanso.'], ['Irmán Jean-Baptiste', 'Asistente para o Midi', 'Encargábase das provincias do sur e viaxaba sen descanso.'], ['Irmão Jean-Baptiste', 'Assistente para o Midi', 'Encarregava-se das províncias do sul e viajava sem descanso.']),
      // SUPOSICIÓN HISTÓRICA: Lanfrey dice que Louis-Bernardin llegó «a L’Hermitage» como provincial; aquí se le sitúa en La Bégude.
      pers('LB', 'noviciado_begude', '', '🧑‍🏫', ['Hermano Louis-Bernardin', 'Provincial', 'Llegó como provincial para formar a los nuevos novicios.'], ['Irmán Louis-Bernardin', 'Provincial', 'Chegou como provincial para formar os novos novicios.'], ['Irmão Louis-Bernardin', 'Provincial', 'Chegou como provincial para formar os novos noviços.']),
      pers('BE', 'capilla_begude', '', '🙏', ['Padre Besson', 'Capellán', 'Acompañó a los hermanos como capellán durante treinta años.'], ['Padre Besson', 'Capelán', 'Acompañou os irmáns como capelán durante trinta anos.'], ['Padre Besson', 'Capelão', 'Acompanhou os irmãos como capelão durante trinta anos.']),
      // SUPOSICIÓN HISTÓRICA: personaje anónimo que representa a los 22 antiguos hermanos de Viviers.
      pers('EV', 'capilla_begude', '', '🧑', ['Antiguo hermano de Viviers', 'Hermano diocesano', 'El 2 de octubre de 1844 prometió obediencia al nuevo Instituto.'], ['Antigo irmán de Viviers', 'Irmán diocesano', 'O 2 de outubro de 1844 prometeu obediencia ao novo Instituto.'], ['Antigo irmão de Viviers', 'Irmão diocesano', 'A 2 de outubro de 1844 prometeu obediência ao novo Instituto.'])
    ],
    pistas: [
      pista('Desde marzo de 1842, cuatro Hermanos Maristas fueron enviados a Saint-Paul para desarrollar el noviciado.', 'Desde marzo de 1842, catro Irmáns Maristas foron enviados a Saint-Paul para desenvolver o noviciado.', 'Desde março de 1842, quatro Irmãos Maristas foram enviados para Saint-Paul para desenvolver o noviciado.', 'MZ'),
      pista('El contrato de unión del 15 de abril de 1844 fue aprobado por el superior de la Sociedad de María.', 'O contrato de unión do 15 de abril de 1844 foi aprobado polo superior da Sociedade de María.', 'O contrato de união de 15 de abril de 1844 foi aprovado pelo superior da Sociedade de Maria.', 'CO'),
      pista('Un provincial y un capellán llegaron para la nueva provincia.', 'Un provincial e un capelán chegaron para a nova provincia.', 'Um provincial e um capelão chegaram para a nova província.', 'LB,BE'),
      pista('El 2 de octubre de 1844, 22 antiguos hermanos de Viviers hicieron voto de obediencia.', 'O 2 de outubro de 1844, 22 antigos irmáns de Viviers fixeron voto de obediencia.', 'A 2 de outubro de 1844, 22 antigos irmãos de Viviers fizeram voto de obediência.', 'EV'),
      pista('La propuesta llegó al Rdo. hermano François cuando apenas se había firmado el acuerdo con Valence.', 'A proposta chegoulle ao Rvdo. irmán François cando apenas se asinara o acordo con Valence.', 'A proposta chegou ao Rev.do irmão François quando mal se tinha assinado o acordo com Valence.', 'FR,GU')
    ]
  },
  // ───────────────────────── 022 ─────────────────────────
  {
    // Lanfrey T. 1, cap. 10 («Reconocimiento legal y capítulo general (1851-1854)»).
    id: '022-HM',
    nivel: 'hard',
    rasgos: ['amor_trabajo', 'espiritu_familia'],
    nombre: ['El segundo nacimiento', 'O segundo nacemento', 'O segundo nascimento'],
    categoria: ['La autorización legal', 'A autorización legal', 'A autorização legal'],
    fuente: ['L’Hermitage · Lanfrey T. 1, cap. 10', 'L’Hermitage · Lanfrey T. 1, cap. 10', 'L’Hermitage · Lanfrey T. 1, cap. 10'],
    textoClave: [
      'El 20 de junio de 1851, el príncipe-presidente Louis-Napoléon firmó el decreto que reconocía a los Hermanitos de María como establecimiento de utilidad pública.',
      'O 20 de xuño de 1851, o príncipe-presidente Louis-Napoléon asinou o decreto que recoñecía os Irmanciños de María como establecemento de utilidade pública.',
      'A 20 de junho de 1851, o príncipe-presidente Louis-Napoléon assinou o decreto que reconhecia os Irmãozinhos de Maria como estabelecimento de utilidade pública.'
    ],
    contexto: [
      'Champagnat había fracasado una y otra vez en obtener la autorización legal. Tras su muerte hubo nuevos intentos en 1841-1842 y en 1846, también fallidos. Caída la Monarquía de Julio en 1848, el hermano François reanudó las gestiones el 28 de febrero de 1849 ante el conde de Montalembert, defensor de la libertad de enseñanza, y el Sr. Falloux, promotor de la ley que pronto suprimiría el monopolio universitario. En enero de 1851, Mons. Parisis, obispo de Langres y diputado, hizo suya la causa marista.',
      'Champagnat fracasara unha e outra vez en obter a autorización legal. Tras a súa morte houbo novos intentos en 1841-1842 e en 1846, tamén fallidos. Caída a Monarquía de Xullo en 1848, o irmán François retomou as xestións o 28 de febreiro de 1849 ante o conde de Montalembert, defensor da liberdade de ensino, e o Sr. Falloux, promotor da lei que pronto suprimiría o monopolio universitario. En xaneiro de 1851, Mons. Parisis, bispo de Langres e deputado, fixo súa a causa marista.',
      'Champagnat tinha fracassado uma e outra vez na obtenção da autorização legal. Depois da sua morte houve novas tentativas em 1841-1842 e em 1846, também falhadas. Caída a Monarquia de Julho em 1848, o irmão François retomou as diligências a 28 de fevereiro de 1849 junto do conde de Montalembert, defensor da liberdade de ensino, e do Sr. Falloux, promotor da lei que em breve suprimiria o monopólio universitário. Em janeiro de 1851, D. Parisis, bispo de Langres e deputado, abraçou a causa marista.'
    ],
    explicacion: [
      'El responsable de la firma fue el príncipe-presidente Louis-Napoléon. En marzo de 1851, los hermanos François y Louis-Marie fueron a París para mover el asunto y, el 20 de junio, el decreto quedó firmado. Para el Instituto fue «como un segundo nacimiento»: llegó justo a tiempo para dar bases sólidas a una congregación que había casi triplicado su personal.',
      'O responsable da sinatura foi o príncipe-presidente Louis-Napoléon. En marzo de 1851, os irmáns François e Louis-Marie foron a París para mover o asunto e, o 20 de xuño, o decreto quedou asinado. Para o Instituto foi «coma un segundo nacemento»: chegou xusto a tempo para dar bases sólidas a unha congregación que case triplicara o seu persoal.',
      'O responsável pela assinatura foi o príncipe-presidente Louis-Napoléon. Em março de 1851, os irmãos François e Louis-Marie foram a Paris para fazer avançar o assunto e, a 20 de junho, o decreto ficou assinado. Para o Instituto foi «como um segundo nascimento»: chegou mesmo a tempo de dar bases sólidas a uma congregação que tinha quase triplicado o seu pessoal.'
    ],
    intro: [
      'Primavera de 1851. Lo que Marcelino no consiguió en vida está a punto de lograrse: dos hermanos han viajado a París, un obispo diputado defiende su causa y una firma puede cambiarlo todo. Descubre dónde estaba cada uno y quién firmó, por fin, la autorización.',
      'Primavera de 1851. O que Marcelino non conseguiu en vida está a piques de lograrse: dous irmáns viaxaron a París, un bispo deputado defende a súa causa e unha sinatura pode cambialo todo. Descobre onde estaba cada quen e quen asinou, por fin, a autorización.',
      'Primavera de 1851. O que Marcelino não conseguiu em vida está prestes a acontecer: dois irmãos viajaram até Paris, um bispo deputado defende a sua causa e uma assinatura pode mudar tudo. Descobre onde estava cada um e quem assinou, finalmente, a autorização.'
    ],
    epilogo: [
      '¡Caso resuelto! Con la autorización en la mano, el Instituto celebró su primer capítulo general (1852-1854) y se dio unas Reglas de gobierno. El 11 de junio de 1852, la carta del capítulo a todos los hermanos llevaba como primera firma la del «hermano François, superior general».',
      'Caso resolto! Coa autorización na man, o Instituto celebrou o seu primeiro capítulo xeral (1852-1854) e deuse unhas Regras de goberno. O 11 de xuño de 1852, a carta do capítulo a todos os irmáns levaba como primeira sinatura a do «irmán François, superior xeral».',
      'Caso resolvido! Com a autorização na mão, o Instituto celebrou o seu primeiro capítulo geral (1852-1854) e deu-se umas Regras de governo. A 11 de junho de 1852, a carta do capítulo a todos os irmãos levava como primeira assinatura a do «irmão François, superior-geral».'
    ],
    salas: [
      // SUPOSICIÓN HISTÓRICA: las fuentes no dicen que el hermano François estuviera presente en la firma.
      sala('eliseo', 'red', ['Despacho del príncipe-presidente', 'Presidencia', 'Donde se firmaban los decretos del gobierno.'], ['Despacho do príncipe-presidente', 'Presidencia', 'Onde se asinaban os decretos do goberno.'], ['Gabinete do príncipe-presidente', 'Presidência', 'Onde se assinavam os decretos do governo.']),
      // SUPOSICIÓN HISTÓRICA: el alojamiento de los hermanos en París no consta en las fuentes.
      sala('posada', 'stone', ['Alojamiento en París', 'Alojamiento', 'Cuarto modesto de los hermanos durante su viaje.'], ['Aloxamento en París', 'Aloxamento', 'Cuarto modesto dos irmáns durante a súa viaxe.'], ['Alojamento em Paris', 'Alojamento', 'Quarto modesto dos irmãos durante a viagem.']),
      sala('asamblea', 'blue', ['Asamblea Nacional', 'Asamblea', 'Cámara de los diputados de la Segunda República.'], ['Asemblea Nacional', 'Asemblea', 'Cámara dos deputados da Segunda República.'], ['Assembleia Nacional', 'Assembleia', 'Câmara dos deputados da Segunda República.']),
      sala('salon_falloux', 'amber', ['Salón del Sr. Falloux', 'Salón', 'Donde se preparaba la ley de libertad de enseñanza.'], ['Salón do Sr. Falloux', 'Salón', 'Onde se preparaba a lei de liberdade de ensino.'], ['Salão do Sr. Falloux', 'Salão', 'Onde se preparava a lei da liberdade de ensino.']),
      sala('hermitage', 'purple', ['Casa de L’Hermitage', 'L’Hermitage', 'Casa madre, ya demasiado pequeña para tantos hermanos.'], ['Casa de L’Hermitage', 'L’Hermitage', 'Casa nai, xa demasiado pequena para tantos irmáns.'], ['Casa de L’Hermitage', 'L’Hermitage', 'Casa-mãe, já pequena demais para tantos irmãos.']),
      sala('casa_colin', 'indigo', ['Residencia del padre Colin', 'Residencia', 'Casa del superior general de los Padres Maristas.'], ['Residencia do padre Colin', 'Residencia', 'Casa do superior xeral dos Padres Maristas.'], ['Residência do padre Colin', 'Residência', 'Casa do superior-geral dos Padres Maristas.']),
      sala('caminos', 'orange', ['Caminos de las visitas', 'Caminos', 'Rutas entre las casas del Centro y del Midi.'], ['Camiños das visitas', 'Camiños', 'Rutas entre as casas do Centro e do Midi.'], ['Caminhos das visitas', 'Caminhos', 'Estradas entre as casas do Centro e do Midi.'])
    ],
    objetos: [
      objeto('posada', '🧳', ['Maleta de viaje', 'Equipaje de los dos hermanos llegados en marzo.'], ['Maleta de viaxe', 'Equipaxe dos dous irmáns chegados en marzo.'], ['Mala de viagem', 'Bagagem dos dois irmãos chegados em março.']),
      objeto('hermitage', '📘', ['Borrador de la Regla', 'Los superiores trabajaban en ella desde hacía años.'], ['Borrador da Regra', 'Os superiores traballaban nela desde había anos.'], ['Rascunho da Regra', 'Os superiores trabalhavam nela havia anos.']),
      objeto('caminos', '🐴', ['Caballo', 'Montura del visitador.'], ['Cabalo', 'Montura do visitador.'], ['Cavalo', 'Montada do visitador.'])
    ],
    personajes: [
      pers('FR', 'eliseo', 'V', '🧑‍🎓', ['Hermano François (Gabriel Rivat)', 'Superior de los hermanos', 'Llevaba desde 1849 tocando puertas por la causa del Instituto.'], ['Irmán François (Gabriel Rivat)', 'Superior dos irmáns', 'Levaba desde 1849 petando en portas pola causa do Instituto.'], ['Irmão François (Gabriel Rivat)', 'Superior dos irmãos', 'Desde 1849 que batia a todas as portas pela causa do Instituto.']),
      pers('LN', 'eliseo', 'M', '🎖️', ['Louis-Napoléon Bonaparte', 'Príncipe-presidente', 'Tenía en su mano la firma que los maristas esperaban desde hacía décadas.'], ['Louis-Napoléon Bonaparte', 'Príncipe-presidente', 'Tiña na súa man a sinatura que os maristas agardaban había décadas.'], ['Louis-Napoléon Bonaparte', 'Príncipe-presidente', 'Tinha na mão a assinatura que os maristas esperavam havia décadas.']),
      pers('LM', 'posada', '', '🧾', ['Hermano Louis-Marie', 'Asistente', 'Viajó a París en marzo de 1851 para mover el asunto.'], ['Irmán Louis-Marie', 'Asistente', 'Viaxou a París en marzo de 1851 para mover o asunto.'], ['Irmão Louis-Marie', 'Assistente', 'Viajou para Paris em março de 1851 para fazer avançar o assunto.']),
      pers('PA', 'asamblea', '', '🧑‍⚖️', ['Mons. Parisis', 'Obispo de Langres y diputado', 'Desde enero de 1851 había hecho suya la causa marista.'], ['Mons. Parisis', 'Bispo de Langres e deputado', 'Desde xaneiro de 1851 fixera súa a causa marista.'], ['D. Parisis', 'Bispo de Langres e deputado', 'Desde janeiro de 1851 tinha abraçado a causa marista.']),
      pers('MO', 'asamblea', '', '🎩', ['Conde de Montalembert', 'Defensor de la libertad de enseñanza', 'Había recibido al hermano François en 1849.'], ['Conde de Montalembert', 'Defensor da liberdade de ensino', 'Recibira o irmán François en 1849.'], ['Conde de Montalembert', 'Defensor da liberdade de ensino', 'Tinha recebido o irmão François em 1849.']),
      pers('FA', 'salon_falloux', '', '🧑‍💼', ['Sr. Falloux', 'Promotor de la ley de 1850', 'Su ley iba a suprimir el monopolio de la Universidad.'], ['Sr. Falloux', 'Promotor da lei de 1850', 'A súa lei ía suprimir o monopolio da Universidade.'], ['Sr. Falloux', 'Promotor da lei de 1850', 'A sua lei ia suprimir o monopólio da Universidade.']),
      // SUPOSICIÓN HISTÓRICA: se supone que el hermano Jean-Baptiste se quedó en L’Hermitage durante el viaje a París.
      pers('JB', 'hermitage', '', '✒️', ['Hermano Jean-Baptiste', 'Asistente', 'Trabajaba con los demás superiores en la futura regla.'], ['Irmán Jean-Baptiste', 'Asistente', 'Traballaba cos demais superiores na futura regra.'], ['Irmão Jean-Baptiste', 'Assistente', 'Trabalhava com os outros superiores na futura regra.']),
      pers('CO', 'casa_colin', '', '🧔', ['Padre Jean-Claude Colin', 'Superior general de los Padres Maristas', 'Había dejado a los hermanos gobernarse con su propio superior.'], ['Padre Jean-Claude Colin', 'Superior xeral dos Padres Maristas', 'Deixara os irmáns gobernarse co seu propio superior.'], ['Padre Jean-Claude Colin', 'Superior-geral dos Padres Maristas', 'Tinha deixado os irmãos governarem-se com o seu próprio superior.']),
      pers('AV', 'caminos', '', '🚶', ['Hermano Avit', 'Visitador del Centro y del Midi', 'Desde 1848 recorría casi todas las casas del Instituto.'], ['Irmán Avit', 'Visitador do Centro e do Midi', 'Desde 1848 percorría case todas as casas do Instituto.'], ['Irmão Avit', 'Visitador do Centro e do Midi', 'Desde 1848 percorria quase todas as casas do Instituto.'])
    ],
    pistas: [
      pista('El 28 de febrero de 1849, el hermano François reanudó las gestiones ante un conde y un futuro legislador.', 'O 28 de febreiro de 1849, o irmán François retomou as xestións ante un conde e un futuro lexislador.', 'A 28 de fevereiro de 1849, o irmão François retomou as diligências junto de um conde e de um futuro legislador.', 'FR,MO,FA'),
      pista('En enero de 1851, un obispo diputado se tomó a pecho la causa marista.', 'En xaneiro de 1851, un bispo deputado tomou a peito a causa marista.', 'Em janeiro de 1851, um bispo deputado tomou a peito a causa marista.', 'PA'),
      pista('En marzo, dos hermanos se dirigieron a París para mover el asunto.', 'En marzo, dous irmáns dirixíronse a París para mover o asunto.', 'Em março, dois irmãos dirigiram-se a Paris para fazer avançar o assunto.', 'FR,LM'),
      pista('Desde 1845 el superior de los Padres Maristas había liberado a los hermanos de su dependencia.', 'Desde 1845 o superior dos Padres Maristas liberara os irmáns da súa dependencia.', 'Desde 1845 o superior dos Padres Maristas tinha libertado os irmãos da sua dependência.', 'CO'),
      pista('En septiembre de 1848, un hermano fue nombrado visitador único del Centro y del Midi.', 'En setembro de 1848, un irmán foi nomeado visitador único do Centro e do Midi.', 'Em setembro de 1848, um irmão foi nomeado visitador único do Centro e do Midi.', 'AV')
    ]
  },
  // ───────────────────────── 023 ─────────────────────────
  {
    // Lanfrey T. 1, cap. 10 («Una excepción a la tradición…» y «Unión relativa del director general con sus asistentes»).
    id: '023-HM',
    nivel: 'hard',
    rasgos: ['espiritu_familia', 'amor_trabajo'],
    nombre: ['El batán de L’Hermitage', 'O batán de L’Hermitage', 'O pisão de L’Hermitage'],
    categoria: ['Asumir la herencia', 'Asumir a herdanza', 'Assumir a herança'],
    fuente: ['L’Hermitage · Lanfrey T. 1, cap. 10', 'L’Hermitage · Lanfrey T. 1, cap. 10', 'L’Hermitage · Lanfrey T. 1, cap. 10'],
    textoClave: [
      'En una carta del 26 de mayo de 1841, el hermano Louis-Marie contó al hermano François que el padre Colin rechazaba con decisión el proyecto de un batán en L’Hermitage.',
      'Nunha carta do 26 de maio de 1841, o irmán Louis-Marie contoulle ao irmán François que o padre Colin rexeitaba con decisión o proxecto dun batán en L’Hermitage.',
      'Numa carta de 26 de maio de 1841, o irmão Louis-Marie contou ao irmão François que o padre Colin recusava com firmeza o projeto de um pisão em L’Hermitage.'
    ],
    contexto: [
      'Tras la muerte de Champagnat, los hermanos quedaron gobernados por un director general, el hermano François, y dos asistentes, Louis-Marie y Jean-Baptiste, sin que se hubieran definido sus poderes. Por encima de ellos estaba el padre Colin, superior general de la Sociedad de María. Unos apoyaban construir un batán en L’Hermitage; otros lo desaprobaban. La casa debía 60.000 francos, su situación ante París y Roma era precaria, ese año hubo muchas salidas y el público esperaba para ver cómo irían las cosas sin el fundador.',
      'Tras a morte de Champagnat, os irmáns quedaron gobernados por un director xeral, o irmán François, e dous asistentes, Louis-Marie e Jean-Baptiste, sen que se definisen os seus poderes. Por riba deles estaba o padre Colin, superior xeral da Sociedade de María. Uns apoiaban construír un batán en L’Hermitage; outros desaprobábano. A casa debía 60.000 francos, a súa situación ante París e Roma era precaria, ese ano houbo moitas saídas e o público agardaba para ver como irían as cousas sen o fundador.',
      'Depois da morte de Champagnat, os irmãos ficaram governados por um diretor-geral, o irmão François, e dois assistentes, Louis-Marie e Jean-Baptiste, sem que os seus poderes estivessem definidos. Acima deles estava o padre Colin, superior-geral da Sociedade de Maria. Uns apoiavam a construção de um pisão em L’Hermitage; outros desaprovavam-na. A casa devia 60.000 francos, a sua situação perante Paris e Roma era precária, nesse ano houve muitas saídas e o público esperava para ver como correriam as coisas sem o fundador.'
    ],
    explicacion: [
      'El responsable del rechazo fue el padre Colin. Ya en vida de Champagnat desconfiaba de su modo aventurado de administrar. Exigió pagar primero las deudas, reprochó que no se hubiera deliberado en consejo con los principales hermanos antes de presentarle el plano y el presupuesto, y añadió: «Están ustedes de viaje cada uno por su lado, no se entienden ni estando juntos». También pidió ser menos severos con los hermanos: «No dejarles nunca suponer que su salida les es indiferente».',
      'O responsable do rexeitamento foi o padre Colin. Xa en vida de Champagnat desconfiaba do seu xeito aventurado de administrar. Esixiu pagar primeiro as débedas, reprochou que non se deliberase en consello cos principais irmáns antes de presentarlle o plano e o orzamento, e engadiu: «Están vostedes de viaxe cada un polo seu lado, non se entenden nin estando xuntos». Tamén pediu ser menos severos cos irmáns: «Non deixarlles nunca supoñer que a súa saída lles é indiferente».',
      'O responsável pela recusa foi o padre Colin. Já em vida de Champagnat desconfiava do seu modo aventureiro de administrar. Exigiu pagar primeiro as dívidas, censurou que não se tivesse deliberado em conselho com os principais irmãos antes de lhe apresentarem a planta e o orçamento, e acrescentou: «Andam de viagem cada um para seu lado, não se entendem nem estando juntos». Pediu também menos severidade com os irmãos: «Nunca os deixem supor que a sua saída vos é indiferente».'
    ],
    intro: [
      'Primavera de 1841. Hace menos de un año que murió el fundador. En L’Hermitage, endeudada y sin autorización legal, unos sueñan con un batán junto al río y otros temen nuevas deudas. Alguien, desde lejos, va a decidir. Reconstruye dónde estaba cada uno y descubre quién echó abajo el proyecto.',
      'Primavera de 1841. Hai menos dun ano que morreu o fundador. En L’Hermitage, endebedada e sen autorización legal, uns soñan cun batán xunto ao río e outros temen novas débedas. Alguén, desde lonxe, vai decidir. Reconstrúe onde estaba cada quen e descobre quen botou abaixo o proxecto.',
      'Primavera de 1841. Faz menos de um ano que o fundador morreu. Em L’Hermitage, endividada e sem autorização legal, uns sonham com um pisão junto ao rio e outros temem novas dívidas. Alguém, de longe, vai decidir. Reconstrói onde estava cada um e descobre quem deitou abaixo o projeto.'
    ],
    epilogo: [
      '¡Caso resuelto! El batán no se construyó. En los años 1840-1844 el padre Colin fue clave para devolver la confianza a los hermanos y tranquilizar al público. Mientras tanto, el director general y sus asistentes aprendieron, a tientas, a repartirse el gobierno: los famosos «tres uno».',
      'Caso resolto! O batán non se construíu. Nos anos 1840-1844 o padre Colin foi clave para devolverlles a confianza aos irmáns e tranquilizar o público. Mentres tanto, o director xeral e os seus asistentes aprenderon, ás apalpadelas, a repartir o goberno: os famosos «tres un».',
      'Caso resolvido! O pisão não se construiu. Nos anos 1840-1844 o padre Colin foi decisivo para devolver a confiança aos irmãos e tranquilizar o público. Entretanto, o diretor-geral e os seus assistentes aprenderam, às apalpadelas, a repartir o governo: os famosos «três um».'
    ],
    salas: [
      // SUPOSICIÓN HISTÓRICA: Lanfrey no dice dónde habló Colin con el hermano Louis-Marie; se sitúa en la residencia de Colin.
      sala('residencia_colin', 'red', ['Residencia del padre Colin', 'Residencia', 'Casa del superior general de la Sociedad de María.'], ['Residencia do padre Colin', 'Residencia', 'Casa do superior xeral da Sociedade de María.'], ['Residência do padre Colin', 'Residência', 'Casa do superior-geral da Sociedade de Maria.']),
      sala('despacho', 'purple', ['Despacho del director general', 'Despacho', 'Habitación de trabajo del hermano François en L’Hermitage.'], ['Despacho do director xeral', 'Despacho', 'Cuarto de traballo do irmán François en L’Hermitage.'], ['Gabinete do diretor-geral', 'Gabinete', 'Divisão de trabalho do irmão François em L’Hermitage.']),
      // SUPOSICIÓN HISTÓRICA: Lanfrey no precisa dónde iría el batán; se supone junto al río, que movería la rueda.
      sala('orillas_gier', 'blue', ['Orillas del Gier', 'Orillas', 'Donde se pensaba instalar el batán.'], ['Beiras do Gier', 'Beiras', 'Onde se pensaba instalar o batán.'], ['Margens do Gier', 'Margens', 'Onde se pensava instalar o pisão.']),
      sala('caminos', 'orange', ['Caminos de las escuelas', 'Caminos', 'Rutas entre las casas de los hermanos.'], ['Camiños das escolas', 'Camiños', 'Rutas entre as casas dos irmáns.'], ['Caminhos das escolas', 'Caminhos', 'Estradas entre as casas dos irmãos.']),
      sala('capilla', 'indigo', ['Capilla de L’Hermitage', 'Capilla', 'Lugar de oración de la comunidad.'], ['Capela de L’Hermitage', 'Capela', 'Lugar de oración da comunidade.'], ['Capela de L’Hermitage', 'Capela', 'Lugar de oração da comunidade.']),
      // SUPOSICIÓN HISTÓRICA: oficina inventada para situar al padre Cholleton.
      sala('oficina_provincial', 'stone', ['Oficina del provincial', 'Provincial', 'Donde se trataban los asuntos de los hermanos.'], ['Oficina do provincial', 'Provincial', 'Onde se trataban os asuntos dos irmáns.'], ['Gabinete do provincial', 'Provincial', 'Onde se tratavam os assuntos dos irmãos.']),
      sala('escuela', 'teal', ['Escuela de pueblo', 'Escuela', 'Clase de un hermano maestro.'], ['Escola de aldea', 'Escola', 'Clase dun irmán mestre.'], ['Escola de aldeia', 'Escola', 'Sala de aula de um irmão professor.'])
    ],
    objetos: [
      objeto('despacho', '✉️', ['Carta del 26 de mayo de 1841', 'Relato de lo que dijo el padre Colin.'], ['Carta do 26 de maio de 1841', 'Relato do que dixo o padre Colin.'], ['Carta de 26 de maio de 1841', 'Relato do que disse o padre Colin.']),
      objeto('orillas_gier', '⚙️', ['Rueda del batán', 'Máquina para abatanar paños, aún en proyecto.'], ['Roda do batán', 'Máquina para abatanar panos, aínda en proxecto.'], ['Roda do pisão', 'Máquina para pisoar panos, ainda em projeto.']),
      objeto('caminos', '🐴', ['Caballo', 'Montura de los superiores en sus viajes.'], ['Cabalo', 'Montura dos superiores nas súas viaxes.'], ['Cavalo', 'Montada dos superiores nas suas viagens.'])
    ],
    personajes: [
      pers('LM', 'residencia_colin', 'V', '🧾', ['Hermano Louis-Marie', 'Asistente del director general', 'Escuchó al superior y lo contó todo por carta el 26 de mayo.'], ['Irmán Louis-Marie', 'Asistente do director xeral', 'Escoitou o superior e contouno todo por carta o 26 de maio.'], ['Irmão Louis-Marie', 'Assistente do diretor-geral', 'Ouviu o superior e contou tudo por carta a 26 de maio.']),
      pers('CO', 'residencia_colin', 'M', '🧔', ['Padre Jean-Claude Colin', 'Superior general de la Sociedad de María', 'Ya en vida de Champagnat desconfiaba de su modo aventurado de administrar.'], ['Padre Jean-Claude Colin', 'Superior xeral da Sociedade de María', 'Xa en vida de Champagnat desconfiaba do seu xeito aventurado de administrar.'], ['Padre Jean-Claude Colin', 'Superior-geral da Sociedade de Maria', 'Já em vida de Champagnat desconfiava do seu modo aventureiro de administrar.']),
      pers('FR', 'despacho', '', '🧑‍🎓', ['Hermano François (Gabriel Rivat)', 'Director general', 'Apoyaba el proyecto, aunque no tenía el empuje del fundador.'], ['Irmán François (Gabriel Rivat)', 'Director xeral', 'Apoiaba o proxecto, aínda que non tiña o empuxe do fundador.'], ['Irmão François (Gabriel Rivat)', 'Diretor-geral', 'Apoiava o projeto, embora não tivesse o arrojo do fundador.']),
      // SUPOSICIÓN HISTÓRICA: Lanfrey no identifica a este hermano Jean-Marie ni explica sus motivos.
      pers('JM', 'orillas_gier', '', '🧑‍🔧', ['Hermano Jean-Marie', 'Hermano de la casa', 'Veía en el batán un trabajo que ayudaría a sostener a la comunidad.'], ['Irmán Jean-Marie', 'Irmán da casa', 'Vía no batán un traballo que axudaría a soster a comunidade.'], ['Irmão Jean-Marie', 'Irmão da casa', 'Via no pisão um trabalho que ajudaria a sustentar a comunidade.']),
      // SUPOSICIÓN HISTÓRICA: se le sitúa de viaje por la frase de Colin; su paradero en mayo de 1841 no consta.
      pers('JB', 'caminos', '', '🚶', ['Hermano Jean-Baptiste', 'Asistente', 'Asmático y muy activo, desaprobaba el batán.'], ['Irmán Jean-Baptiste', 'Asistente', 'Asmático e moi activo, desaprobaba o batán.'], ['Irmão Jean-Baptiste', 'Assistente', 'Asmático e muito ativo, desaprovava o pisão.']),
      pers('SY', 'capilla', '', '🙏', ['Hermano Sylvestre', 'Hermano joven', 'Tentado de hacerse presbítero, dudaba de su vocación.'], ['Irmán Sylvestre', 'Irmán novo', 'Tentado de facerse presbítero, dubidaba da súa vocación.'], ['Irmão Sylvestre', 'Irmão jovem', 'Tentado a fazer-se presbítero, duvidava da sua vocação.']),
      // SUPOSICIÓN HISTÓRICA: la presencia del hermano Stanislas es un recurso del tablero.
      pers('ST', 'capilla', '', '🧑‍🍳', ['Hermano Stanislas', 'Hermano de la casa', 'Fiel compañero del fundador, rezaba por la obra huérfana.'], ['Irmán Stanislas', 'Irmán da casa', 'Fiel compañeiro do fundador, rezaba pola obra orfa.'], ['Irmão Stanislas', 'Irmão da casa', 'Fiel companheiro do fundador, rezava pela obra órfã.']),
      pers('CH', 'oficina_provincial', '', '👴', ['Padre Cholleton', 'Padre marista encargado de los hermanos', 'Cuando un hermano caía, le enseñaba enseguida la puerta.'], ['Padre Cholleton', 'Padre marista encargado dos irmáns', 'Cando un irmán caía, amosáballe axiña a porta.'], ['Padre Cholleton', 'Padre marista encarregado dos irmãos', 'Quando um irmão caía, mostrava-lhe logo a porta.']),
      // SUPOSICIÓN HISTÓRICA: el lugar del hermano Avit en 1841 no consta en las fuentes.
      pers('AV', 'escuela', '', '🧑‍🏫', ['Hermano Avit', 'Hermano maestro', 'Años después juzgaría que el director general no dominaba las voluntades.'], ['Irmán Avit', 'Irmán mestre', 'Anos despois xulgaría que o director xeral non dominaba as vontades.'], ['Irmão Avit', 'Irmão professor', 'Anos depois julgaria que o diretor-geral não dominava as vontades.'])
    ],
    pistas: [
      pista('El proyecto del batán parecía apoyado por el director general y por el hermano Jean-Marie.', 'O proxecto do batán parecía apoiado polo director xeral e polo irmán Jean-Marie.', 'O projeto do pisão parecia apoiado pelo diretor-geral e pelo irmão Jean-Marie.', 'FR,JM'),
      pista('Los dos asistentes, Jean-Baptiste y Louis-Marie, desaprobaban el batán.', 'Os dous asistentes, Jean-Baptiste e Louis-Marie, desaprobaban o batán.', 'Os dois assistentes, Jean-Baptiste e Louis-Marie, desaprovavam o pisão.', 'JB,LM'),
      pista('Ese mismo año hubo muchas salidas, y un hermano pidió hacerse presbítero.', 'Ese mesmo ano houbo moitas saídas, e un irmán pediu facerse presbítero.', 'Nesse mesmo ano houve muitas saídas, e um irmão pediu para se fazer presbítero.', 'SY'),
      pista('El superior de la Sociedad de María criticaba el rigor de quien despedía a los hermanos a la primera caída.', 'O superior da Sociedade de María criticaba o rigor de quen despedía os irmáns á primeira caída.', 'O superior da Sociedade de Maria criticava o rigor de quem despedia os irmãos à primeira queda.', 'CO,CH'),
      pista('«Están ustedes de viaje cada uno por su lado, no se entienden ni estando juntos.»', '«Están vostedes de viaxe cada un polo seu lado, non se entenden nin estando xuntos.»', '«Andam de viagem cada um para seu lado, não se entendem nem estando juntos.»', 'CO,LM'),
      pista('Un cronista escribiría que el director general era meticuloso y daba demasiada importancia a faltas ligeras.', 'Un cronista escribiría que o director xeral era meticuloso e lles daba demasiada importancia a faltas lixeiras.', 'Um cronista escreveria que o diretor-geral era meticuloso e dava demasiada importância a faltas ligeiras.', 'AV,FR')
    ]
  },
  // ───────────────────────── 024 ─────────────────────────
  {
    // Lanfrey T. 1, cap. 10 («Reconocimiento legal y capítulo general» y «Tiempo de crisis: el generalato del hermano François»).
    id: '024-HM',
    nivel: 'hard',
    rasgos: ['sencillez', 'espiritu_familia'],
    nombre: ['Los relojes del capítulo', 'Os reloxos do capítulo', 'Os relógios do capítulo'],
    categoria: ['Asumir la herencia', 'Asumir a herdanza', 'Assumir a herança'],
    fuente: ['L’Hermitage · Lanfrey T. 1, cap. 10', 'L’Hermitage · Lanfrey T. 1, cap. 10', 'L’Hermitage · Lanfrey T. 1, cap. 10'],
    textoClave: [
      'En la primera sesión del capítulo general (31 de mayo-15 de junio de 1852), unos pocos capitulares impidieron que los tres superiores prohibieran los relojes e hicieran votar por aclamación el uso de las medias de tela.',
      'Na primeira sesión do capítulo xeral (31 de maio-15 de xuño de 1852), uns poucos capitulares impediron que os tres superiores prohibisen os reloxos e fixesen votar por aclamación o uso das medias de tea.',
      'Na primeira sessão do capítulo geral (31 de maio-15 de junho de 1852), uns poucos capitulares impediram que os três superiores proibissem os relógios e fizessem votar por aclamação o uso das meias de pano.'
    ],
    contexto: [
      'Con la autorización legal de 1851, el Instituto, que casi había triplicado su personal, necesitaba una regla definitiva. Los superiores llevaban seis años trabajando en ella. Para el capítulo prepararon una lista de 68 elegibles que favorecía a los antiguos y a los directores, y muchos hermanos lo criticaron. En las sesiones, dos capitulares declararon que votarían todo lo que propusiera el régimen y dos tercios no se atrevían a tomar la palabra. Hubo sesiones movidas y quejas anónimas.',
      'Coa autorización legal de 1851, o Instituto, que case triplicara o seu persoal, necesitaba unha regra definitiva. Os superiores levaban seis anos traballando nela. Para o capítulo prepararon unha lista de 68 elixibles que favorecía os antigos e os directores, e moitos irmáns criticárono. Nas sesións, dous capitulares declararon que votarían todo o que propuxese o réxime e dous terzos non se atrevían a tomar a palabra. Houbo sesións axitadas e queixas anónimas.',
      'Com a autorização legal de 1851, o Instituto, que tinha quase triplicado o seu pessoal, precisava de uma regra definitiva. Os superiores trabalhavam nela havia seis anos. Para o capítulo prepararam uma lista de 68 elegíveis que favorecia os antigos e os diretores, e muitos irmãos criticaram-na. Nas sessões, dois capitulares declararam que votariam tudo o que o regime propusesse e dois terços não se atreviam a tomar a palavra. Houve sessões agitadas e queixas anónimas.'
    ],
    explicacion: [
      'El responsable fue el hermano Avit, secretario del capítulo. En sus Anales presume de haber sido uno de los capaces de hacer oposición que impidieron a los tres superiores prohibir los relojes y votar las medias de tela por aclamación. Hablaba según su conciencia, sin preocuparse de adulaciones, y algunos lo contaban, sin razón, entre los «rojos».',
      'O responsable foi o irmán Avit, secretario do capítulo. Nos seus Anais presume de ser un dos capaces de facer oposición que impediron aos tres superiores prohibir os reloxos e votar as medias de tea por aclamación. Falaba segundo a súa conciencia, sen preocuparse de adulacións, e algúns contábano, sen razón, entre os «vermellos».',
      'O responsável foi o irmão Avit, secretário do capítulo. Nos seus Anais gaba-se de ter sido um dos capazes de fazer oposição que impediram os três superiores de proibir os relógios e de votar as meias de pano por aclamação. Falava segundo a sua consciência, sem se preocupar com lisonjas, e alguns contavam-no, sem razão, entre os «vermelhos».'
    ],
    intro: [
      'Verano de 1852. Por primera vez, los hermanos se reúnen en capítulo general para darse una regla. Los superiores quieren orden y uniformidad; algunos capitulares, en cambio, se atreven a hablar. Alguien ha frenado dos propuestas del régimen. Descubre dónde estaba cada uno y quién salvó los relojes.',
      'Verán de 1852. Por primeira vez, os irmáns xúntanse en capítulo xeral para darse unha regra. Os superiores queren orde e uniformidade; algúns capitulares, en cambio, atrévense a falar. Alguén freou dúas propostas do réxime. Descobre onde estaba cada quen e quen salvou os reloxos.',
      'Verão de 1852. Pela primeira vez, os irmãos reúnem-se em capítulo geral para se darem uma regra. Os superiores querem ordem e uniformidade; alguns capitulares, pelo contrário, atrevem-se a falar. Alguém travou duas propostas do regime. Descobre onde estava cada um e quem salvou os relógios.'
    ],
    epilogo: [
      '¡Caso resuelto! El capítulo terminó en 1854 con unas Reglas de gobierno y un nuevo voto de estabilidad. Cuando Avit se levantó para emitirlo en 1856, «se produjo un rumor de sorpresa casi general». Aquellos debates afectaron mucho al hermano François, cuya salud empeoró.',
      'Caso resolto! O capítulo rematou en 1854 cunhas Regras de goberno e un novo voto de estabilidade. Cando Avit se ergueu para emitilo en 1856, «produciuse un rumor de sorpresa case xeral». Aqueles debates afectaron moito o irmán François, cuxa saúde empeorou.',
      'Caso resolvido! O capítulo terminou em 1854 com umas Regras de governo e um novo voto de estabilidade. Quando Avit se levantou para o emitir em 1856, «produziu-se um murmúrio de surpresa quase geral». Aqueles debates afetaram muito o irmão François, cuja saúde piorou.'
    ],
    salas: [
      // SUPOSICIÓN HISTÓRICA: la distribución de los personajes por las estancias es un recurso del tablero.
      sala('sala_capitular', 'red', ['Sala capitular', 'Sala capitular', 'Donde debatían los miembros del capítulo general.'], ['Sala capitular', 'Sala capitular', 'Onde debatían os membros do capítulo xeral.'], ['Sala capitular', 'Sala capitular', 'Onde debatiam os membros do capítulo geral.']),
      sala('sala_regimen', 'purple', ['Sala del régimen', 'Régimen', 'Donde se reunían los superiores.'], ['Sala do réxime', 'Réxime', 'Onde se reunían os superiores.'], ['Sala do regime', 'Regime', 'Onde se reuniam os superiores.']),
      sala('capilla', 'indigo', ['Capilla de L’Hermitage', 'Capilla', 'Lugar de oración de la comunidad.'], ['Capela de L’Hermitage', 'Capela', 'Lugar de oración da comunidade.'], ['Capela de L’Hermitage', 'Capela', 'Lugar de oração da comunidade.']),
      sala('archivo', 'stone', ['Archivo de L’Hermitage', 'Archivo', 'Papeles y escritos del fundador.'], ['Arquivo de L’Hermitage', 'Arquivo', 'Papeis e escritos do fundador.'], ['Arquivo de L’Hermitage', 'Arquivo', 'Papéis e escritos do fundador.']),
      sala('la_valla', 'amber', ['Casa de La Valla', 'La Valla', 'Primera casa de los hermanos.'], ['Casa de La Valla', 'La Valla', 'Primeira casa dos irmáns.'], ['Casa de La Valla', 'La Valla', 'Primeira casa dos irmãos.']),
      // SUPOSICIÓN HISTÓRICA: Lanfrey no dice desde dónde escribió el padre Lagniet.
      sala('casa_padres', 'blue', ['Casa de los Padres Maristas', 'Casa SM', 'Residencia de un padre consultado por los superiores.'], ['Casa dos Padres Maristas', 'Casa SM', 'Residencia dun padre consultado polos superiores.'], ['Casa dos Padres Maristas', 'Casa SM', 'Residência de um padre consultado pelos superiores.']),
      sala('refectorio', 'teal', ['Refectorio', 'Refectorio', 'Comedor de los capitulares.'], ['Refectorio', 'Refectorio', 'Comedor dos capitulares.'], ['Refeitório', 'Refeitório', 'Sala de jantar dos capitulares.'])
    ],
    objetos: [
      objeto('sala_capitular', '⌚', ['Reloj de bolsillo', 'Los superiores querían prohibir su uso.'], ['Reloxo de peto', 'Os superiores querían prohibir o seu uso.'], ['Relógio de bolso', 'Os superiores queriam proibir o seu uso.']),
      objeto('archivo', '📜', ['Escrito del fundador', 'Hoja que hablaba del voto de estabilidad.'], ['Escrito do fundador', 'Folla que falaba do voto de estabilidade.'], ['Escrito do fundador', 'Folha que falava do voto de estabilidade.']),
      objeto('casa_padres', '✉️', ['Carta del 14 de abril de 1852', 'Observaciones severas sobre el proyecto de regla.'], ['Carta do 14 de abril de 1852', 'Observacións severas sobre o proxecto de regra.'], ['Carta de 14 de abril de 1852', 'Observações severas sobre o projeto de regra.']),
      objeto('refectorio', '🧦', ['Medias de tela', 'Prenda que se quería imponer por aclamación.'], ['Medias de tea', 'Peza que se quería impor por aclamación.'], ['Meias de pano', 'Peça que se queria impor por aclamação.'])
    ],
    personajes: [
      pers('FR', 'sala_capitular', 'V', '🧑‍🎓', ['Hermano François (Gabriel Rivat)', 'Superior general', 'Presidía los debates, cada vez más afectado por sus dolores de cabeza.'], ['Irmán François (Gabriel Rivat)', 'Superior xeral', 'Presidía os debates, cada vez máis afectado polas súas dores de cabeza.'], ['Irmão François (Gabriel Rivat)', 'Superior-geral', 'Presidia aos debates, cada vez mais afetado pelas suas dores de cabeça.']),
      pers('AV', 'sala_capitular', 'M', '✍️', ['Hermano Avit', 'Secretario del capítulo', 'Hablaba según su conciencia, sin preocuparse de adulaciones.'], ['Irmán Avit', 'Secretario do capítulo', 'Falaba segundo a súa conciencia, sen preocuparse de adulacións.'], ['Irmão Avit', 'Secretário do capítulo', 'Falava segundo a sua consciência, sem se preocupar com lisonjas.']),
      pers('LM', 'sala_regimen', '', '🧾', ['Hermano Louis-Marie', 'Asistente', 'Controlaba de cerca los informes de las sesiones.'], ['Irmán Louis-Marie', 'Asistente', 'Controlaba de preto os informes das sesións.'], ['Irmão Louis-Marie', 'Assistente', 'Controlava de perto os relatórios das sessões.']),
      pers('JB', 'sala_regimen', '', '📘', ['Hermano Jean-Baptiste', 'Asistente', 'Llevaba seis años trabajando con los otros superiores en la regla.'], ['Irmán Jean-Baptiste', 'Asistente', 'Levaba seis anos traballando cos outros superiores na regra.'], ['Irmão Jean-Baptiste', 'Assistente', 'Trabalhava havia seis anos com os outros superiores na regra.']),
      pers('CO', 'capilla', '', '🧔', ['Padre Jean-Claude Colin', 'Superior general de los Padres Maristas', 'El 4 de junio dijo a los hermanos que Dios quería que tuvieran su propio superior.'], ['Padre Jean-Claude Colin', 'Superior xeral dos Padres Maristas', 'O 4 de xuño díxolles aos irmáns que Deus quería que tivesen o seu propio superior.'], ['Padre Jean-Claude Colin', 'Superior-geral dos Padres Maristas', 'A 4 de junho disse aos irmãos que Deus queria que tivessem o seu próprio superior.']),
      pers('SY', 'archivo', '', '🙏', ['Hermano Sylvestre', 'Hermano antiguo', 'Nunca había oído al fundador hablar del voto de estabilidad.'], ['Irmán Sylvestre', 'Irmán antigo', 'Nunca oíra o fundador falar do voto de estabilidade.'], ['Irmão Sylvestre', 'Irmão antigo', 'Nunca tinha ouvido o fundador falar do voto de estabilidade.']),
      pers('DV', 'la_valla', '', '😠', ['Director de la primera casa', 'Hermano director', 'Hacía campaña contra los superiores y acabó dejando la congregación.'], ['Director da primeira casa', 'Irmán director', 'Facía campaña contra os superiores e acabou deixando a congregación.'], ['Diretor da primeira casa', 'Irmão diretor', 'Fazia campanha contra os superiores e acabou por deixar a congregação.']),
      pers('LA', 'casa_padres', '', '🧑‍🦳', ['Padre Lagniet', 'Padre consultado', 'Juzgaba las reglas propuestas demasiado minuciosas.'], ['Padre Lagniet', 'Padre consultado', 'Xulgaba as regras propostas demasiado minuciosas.'], ['Padre Lagniet', 'Padre consultado', 'Julgava as regras propostas demasiado minuciosas.']),
      pers('HN', 'refectorio', '', '🧑', ['Hermano del Nord', 'Capitular', 'Reprochaba que los profesos no pudieran elegir a quienes gozaban de su confianza.'], ['Irmán do Nord', 'Capitular', 'Reprochaba que os profesos non puidesen elixir a quen gozaba da súa confianza.'], ['Irmão do Nord', 'Capitular', 'Censurava que os professos não pudessem eleger quem gozava da sua confiança.'])
    ],
    pistas: [
      pista('Un capitular del Nord, «de los más capaces de la época», criticó el modo de elegir a los miembros del capítulo.', 'Un capitular do Nord, «dos máis capaces da época», criticou o xeito de elixir os membros do capítulo.', 'Um capitular do Nord, «dos mais capazes da época», criticou o modo de eleger os membros do capítulo.', 'HN'),
      pista('El 14 de abril de 1852, un padre consultado respondió con observaciones severas al proyecto de regla.', 'O 14 de abril de 1852, un padre consultado respondeu con observacións severas ao proxecto de regra.', 'A 14 de abril de 1852, um padre consultado respondeu com observações severas ao projeto de regra.', 'LA'),
      pista('El 4 de junio, el superior de los Padres Maristas pronunció ante el capítulo un verdadero testamento espiritual.', 'O 4 de xuño, o superior dos Padres Maristas pronunciou ante o capítulo un verdadeiro testamento espiritual.', 'A 4 de junho, o superior dos Padres Maristas pronunciou perante o capítulo um verdadeiro testamento espiritual.', 'CO'),
      pista('Una carta pública del superior general, leída ante el capítulo, condenó duramente al director de La Valla.', 'Unha carta pública do superior xeral, lida ante o capítulo, condenou duramente o director de La Valla.', 'Uma carta pública do superior-geral, lida perante o capítulo, condenou duramente o diretor de La Valla.', 'FR,DV'),
      pista('Los informes de las sesiones no recogen nada de esto: un asistente los controlaba de cerca.', 'Os informes das sesións non recollen nada disto: un asistente controlábaos de preto.', 'Os relatórios das sessões não registam nada disto: um assistente controlava-os de perto.', 'LM'),
      pista('Ante cada capitular se hizo circular un escrito de puño y letra de Champagnat sobre el voto de estabilidad.', 'Ante cada capitular fíxose circular un escrito da man de Champagnat sobre o voto de estabilidade.', 'Perante cada capitular fez-se circular um escrito do punho de Champagnat sobre o voto de estabilidade.', 'SY,JB')
    ]
  },
  // ───────────────────────── 025 ─────────────────────────
  {
    // Lanfrey T. 1, cap. 10 («El hermano Louis-Marie y la construcción de Saint-Genis-Laval»).
    id: '025-HM',
    nivel: 'hard',
    rasgos: ['amor_trabajo', 'espiritu_familia'],
    nombre: ['La nueva casa madre', 'A nova casa nai', 'A nova casa-mãe'],
    categoria: ['Asumir la herencia', 'Asumir a herdanza', 'Assumir a herança'],
    fuente: ['Saint-Genis-Laval · Lanfrey T. 1, cap. 10', 'Saint-Genis-Laval · Lanfrey T. 1, cap. 10', 'Saint-Genis-Laval · Lanfrey T. 1, cap. 10'],
    textoClave: [
      'En 1853, el párroco de Saint-Genis-Laval sacó a los superiores de su indecisión: se ofreció como intermediario y, el 1 de julio, los hermanos compraron la propiedad del Montet por 230.000 francos.',
      'En 1853, o párroco de Saint-Genis-Laval sacou os superiores da súa indecisión: ofreceuse como intermediario e, o 1 de xullo, os irmáns compraron a propiedade do Montet por 230.000 francos.',
      'Em 1853, o pároco de Saint-Genis-Laval tirou os superiores da sua indecisão: ofereceu-se como intermediário e, a 1 de julho, os irmãos compraram a propriedade do Montet por 230.000 francos.'
    ],
    contexto: [
      'L’Hermitage, demasiado apartada y demasiado pequeña, ya no bastaba para un Instituto en pleno crecimiento. El hermano Louis-Marie, primer asistente, que había vivido poco tiempo allí con Champagnat, quería una casa madre en un lugar mucho más estratégico, cerca de Lyon. El párroco de Saint-Genis-Laval llegó para negociar la apertura de una escuela primaria y propuso servir de intermediario para comprar una hermosa propiedad de casi 12 hectáreas.',
      'L’Hermitage, demasiado apartada e demasiado pequena, xa non abondaba para un Instituto en pleno crecemento. O irmán Louis-Marie, primeiro asistente, que vivira pouco tempo alí con Champagnat, quería unha casa nai nun lugar moito máis estratéxico, preto de Lyon. O párroco de Saint-Genis-Laval chegou para negociar a apertura dunha escola primaria e propuxo servir de intermediario para mercar unha fermosa propiedade de case 12 hectáreas.',
      'L’Hermitage, demasiado afastada e demasiado pequena, já não bastava para um Instituto em pleno crescimento. O irmão Louis-Marie, primeiro assistente, que tinha vivido pouco tempo ali com Champagnat, queria uma casa-mãe num lugar muito mais estratégico, perto de Lyon. O pároco de Saint-Genis-Laval chegou para negociar a abertura de uma escola primária e propôs servir de intermediário para a compra de uma bela propriedade de quase 12 hectares.'
    ],
    explicacion: [
      'El responsable de la compra fue el párroco de Saint-Genis-Laval: vino a pedir una escuela y acabó desbloqueando la decisión de los superiores. De 1854 a 1858, bajo las órdenes del hermano Louis-Marie, se levantó un vasto edificio, y en agosto-septiembre de 1858 la comunidad de L’Hermitage se trasladó allí.',
      'O responsable da compra foi o párroco de Saint-Genis-Laval: veu pedir unha escola e acabou desbloqueando a decisión dos superiores. De 1854 a 1858, ás ordes do irmán Louis-Marie, ergueuse un vasto edificio, e en agosto-setembro de 1858 a comunidade de L’Hermitage trasladouse alí.',
      'O responsável pela compra foi o pároco de Saint-Genis-Laval: veio pedir uma escola e acabou por desbloquear a decisão dos superiores. De 1854 a 1858, sob as ordens do irmão Louis-Marie, ergueu-se um vasto edifício, e em agosto-setembro de 1858 a comunidade de L’Hermitage mudou-se para lá.'
    ],
    intro: [
      'Año 1853. Los hermanos no dejan de crecer y la vieja casa del valle del Gier se ha quedado pequeña. Los superiores dudan: ¿dónde construir la nueva casa madre? Un visitante inesperado va a inclinar la balanza. Descubre dónde estaba cada uno y quién abrió la puerta de Saint-Genis-Laval.',
      'Ano 1853. Os irmáns non deixan de medrar e a vella casa do val do Gier quedou pequena. Os superiores dubidan: onde construír a nova casa nai? Un visitante inesperado vai inclinar a balanza. Descobre onde estaba cada quen e quen abriu a porta de Saint-Genis-Laval.',
      'Ano de 1853. Os irmãos não param de crescer e a velha casa do vale do Gier ficou pequena. Os superiores hesitam: onde construir a nova casa-mãe? Um visitante inesperado vai fazer pender a balança. Descobre onde estava cada um e quem abriu a porta de Saint-Genis-Laval.'
    ],
    epilogo: [
      '¡Caso resuelto! En la asamblea del 18 al 20 de julio de 1860, el hermano François cedió la administración del Instituto al hermano Louis-Marie y se retiró a L’Hermitage, «el gran relicario del padre Champagnat». Desde entonces, la congregación tuvo un valle inspirado distinto de su centro de mando.',
      'Caso resolto! Na asemblea do 18 ao 20 de xullo de 1860, o irmán François cedeu a administración do Instituto ao irmán Louis-Marie e retirouse a L’Hermitage, «o gran relicario do padre Champagnat». Desde entón, a congregación tivo un val inspirado distinto do seu centro de mando.',
      'Caso resolvido! Na assembleia de 18 a 20 de julho de 1860, o irmão François cedeu a administração do Instituto ao irmão Louis-Marie e retirou-se para L’Hermitage, «o grande relicário do padre Champagnat». Desde então, a congregação passou a ter um vale inspirado distinto do seu centro de comando.'
    ],
    salas: [
      // SUPOSICIÓN HISTÓRICA: Lanfrey no dice con quién trató el párroco; se le hace hablar con el hermano Louis-Marie en la finca.
      sala('montet', 'red', ['Propiedad del Montet', 'Montet', 'Finca de casi 12 hectáreas en Saint-Genis-Laval.'], ['Propiedade do Montet', 'Montet', 'Leira de case 12 hectáreas en Saint-Genis-Laval.'], ['Propriedade do Montet', 'Montet', 'Quinta de quase 12 hectares em Saint-Genis-Laval.']),
      sala('obras', 'amber', ['Obras de la nueva casa', 'Obras', 'Vasto edificio levantado de 1854 a 1858.'], ['Obras da nova casa', 'Obras', 'Vasto edificio erguido de 1854 a 1858.'], ['Obras da nova casa', 'Obras', 'Vasto edifício construído de 1854 a 1858.']),
      sala('hermitage', 'purple', ['Casa de L’Hermitage', 'L’Hermitage', 'Antigua casa madre en un valle solitario.'], ['Casa de L’Hermitage', 'L’Hermitage', 'Antiga casa nai nun val solitario.'], ['Casa de L’Hermitage', 'L’Hermitage', 'Antiga casa-mãe num vale solitário.']),
      // SUPOSICIÓN HISTÓRICA: el lugar donde escribía el hermano Jean-Baptiste no consta.
      sala('escritorio', 'stone', ['Escritorio del asistente', 'Escritorio', 'Mesa donde se redactaban los libros del Instituto.'], ['Escritorio do asistente', 'Escritorio', 'Mesa onde se redactaban os libros do Instituto.'], ['Escritório do assistente', 'Escritório', 'Mesa onde se redigiam os livros do Instituto.']),
      sala('nord', 'blue', ['Provincia del Nord', 'Nord', 'Pequeña provincia del norte de Francia.'], ['Provincia do Nord', 'Nord', 'Pequena provincia do norte de Francia.'], ['Província do Nord', 'Nord', 'Pequena província do norte de França.']),
      sala('caminos', 'orange', ['Caminos de las visitas', 'Caminos', 'Rutas entre las casas del Centro y del Midi.'], ['Camiños das visitas', 'Camiños', 'Rutas entre as casas do Centro e do Midi.'], ['Caminhos das visitas', 'Caminhos', 'Estradas entre as casas do Centro e do Midi.'])
    ],
    objetos: [
      objeto('escritorio', '📘', ['Manuscrito de la Vida', 'Biografía del fundador escrita en 1854-1856.'], ['Manuscrito da Vida', 'Biografía do fundador escrita en 1854-1856.'], ['Manuscrito da Vida', 'Biografia do fundador escrita em 1854-1856.']),
      objeto('caminos', '🐴', ['Caballo', 'Montura del visitador.'], ['Cabalo', 'Montura do visitador.'], ['Cavalo', 'Montada do visitador.']),
      objeto('nord', '🗺️', ['Mapa de las escuelas', 'Casas de la provincia del norte.'], ['Mapa das escolas', 'Casas da provincia do norte.'], ['Mapa das escolas', 'Casas da província do norte.'])
    ],
    personajes: [
      pers('LM', 'montet', 'V', '🧾', ['Hermano Louis-Marie', 'Primer asistente', 'Quería una casa madre bien situada para una congregación en pleno crecimiento.'], ['Irmán Louis-Marie', 'Primeiro asistente', 'Quería unha casa nai ben situada para unha congregación en pleno crecemento.'], ['Irmão Louis-Marie', 'Primeiro assistente', 'Queria uma casa-mãe bem situada para uma congregação em pleno crescimento.']),
      pers('PA', 'montet', 'M', '⛪', ['Párroco de Saint-Genis-Laval', 'Cura del pueblo', 'Vino a negociar una escuela primaria y se ofreció como intermediario.'], ['Párroco de Saint-Genis-Laval', 'Cura da vila', 'Veu negociar unha escola primaria e ofreceuse como intermediario.'], ['Pároco de Saint-Genis-Laval', 'Padre da terra', 'Veio negociar uma escola primária e ofereceu-se como intermediário.']),
      pers('FR', 'hermitage', '', '🧑‍🎓', ['Hermano François (Gabriel Rivat)', 'Superior general', 'La grandeza del nuevo edificio le planteaba un problema.'], ['Irmán François (Gabriel Rivat)', 'Superior xeral', 'A grandeza do novo edificio supoñíalle un problema.'], ['Irmão François (Gabriel Rivat)', 'Superior-geral', 'A grandeza do novo edifício colocava-lhe um problema.']),
      pers('SY', 'hermitage', '', '🙏', ['Hermano Sylvestre', 'Hermano memorialista', 'Veía la antigua casa como una ciudad santa en un lugar solitario.'], ['Irmán Sylvestre', 'Irmán memorialista', 'Vía a antiga casa como unha cidade santa nun lugar solitario.'], ['Irmão Sylvestre', 'Irmão memorialista', 'Via a antiga casa como uma cidade santa num lugar solitário.']),
      pers('JB', 'escritorio', '', '✒️', ['Hermano Jean-Baptiste', 'Asistente para el Midi', 'Entre 1854 y 1856 redactaba la biografía del fundador.'], ['Irmán Jean-Baptiste', 'Asistente para o Midi', 'Entre 1854 e 1856 redactaba a biografía do fundador.'], ['Irmão Jean-Baptiste', 'Assistente para o Midi', 'Entre 1854 e 1856 redigia a biografia do fundador.']),
      pers('PS', 'nord', '', '🧑‍💼', ['Hermano Pascal', 'Nuevo asistente', 'Dirigía la pequeña provincia del norte de Francia.'], ['Irmán Pascal', 'Novo asistente', 'Dirixía a pequena provincia do norte de Francia.'], ['Irmão Pascal', 'Novo assistente', 'Dirigia a pequena província do norte de França.']),
      pers('AV', 'caminos', '', '🚶', ['Hermano Avit', 'Visitador', 'Siempre cáustico, no tenía ninguna prisa por ver la nueva construcción.'], ['Irmán Avit', 'Visitador', 'Sempre cáustico, non tiña ningunha présa por ver a nova construción.'], ['Irmão Avit', 'Visitador', 'Sempre cáustico, não tinha pressa nenhuma de ver a nova construção.']),
      // SUPOSICIÓN HISTÓRICA: personaje anónimo que representa a quienes levantaron el edificio.
      pers('CT', 'obras', '', '👷', ['Contratista', 'Constructor', 'Levantaba el edificio bajo las órdenes del primer asistente.'], ['Contratista', 'Construtor', 'Erguía o edificio ás ordes do primeiro asistente.'], ['Empreiteiro', 'Construtor', 'Erguia o edifício sob as ordens do primeiro assistente.']),
      // SUPOSICIÓN HISTÓRICA: personaje anónimo que representa a los hermanos que corrían a ver la casa.
      pers('HV', 'obras', '', '🧑', ['Hermano curioso', 'Hermano joven', 'Como la mayoría, se apresuró a ir a ver el nuevo edificio.'], ['Irmán curioso', 'Irmán novo', 'Coma a maioría, apresurouse a ir ver o novo edificio.'], ['Irmão curioso', 'Irmão jovem', 'Como a maioria, apressou-se a ir ver o novo edifício.'])
    ],
    pistas: [
      pista('En 1853, un párroco llegó a negociar la apertura de una escuela primaria.', 'En 1853, un párroco chegou para negociar a apertura dunha escola primaria.', 'Em 1853, um pároco chegou para negociar a abertura de uma escola primária.', 'PA'),
      pista('El 1 de julio de 1853 los hermanos compraron la propiedad por 230.000 francos.', 'O 1 de xullo de 1853 os irmáns compraron a propiedade por 230.000 francos.', 'A 1 de julho de 1853 os irmãos compraram a propriedade por 230.000 francos.', 'LM,PA'),
      pista('«Es muy natural que a la vaca le guste su ternero», diría el superior general del primer asistente.', '«É moi natural que á vaca lle guste o seu becerro», diría o superior xeral do primeiro asistente.', '«É muito natural que a vaca goste do seu vitelo», diria o superior-geral do primeiro assistente.', 'FR,LM'),
      pista('«Alguien se mostró fácil para autorizarlo», escribió el visitador sobre las visitas a la nueva construcción.', '«Alguén se amosou fácil para autorizalo», escribiu o visitador sobre as visitas á nova construción.', '«Alguém se mostrou fácil em autorizá-lo», escreveu o visitador sobre as visitas à nova construção.', 'AV,HV'),
      pista('Desde 1852, un asistente gobernaba el Midi y redactaba los libros del Instituto; otro, nuevo, dirigía el Nord.', 'Desde 1852, un asistente gobernaba o Midi e redactaba os libros do Instituto; outro, novo, dirixía o Nord.', 'Desde 1852, um assistente governava o Midi e redigia os livros do Instituto; outro, novo, dirigia o Nord.', 'JB,PS'),
      pista('Un memorialista describía la vieja casa del Gier como una «ciudad santa».', 'Un memorialista describía a vella casa do Gier como unha «cidade santa».', 'Um memorialista descrevia a velha casa do Gier como uma «cidade santa».', 'SY')
    ]
  },
  // ───────────────────────── 026 ─────────────────────────
  {
    // Lanfrey T. 1, cap. 11 («De la enseñanza de Champagnat a la Vida del Fundador» y «El hermano Jean-Baptiste»).
    id: '026-HM',
    nivel: 'hard',
    rasgos: ['presencia', 'espiritu_familia'],
    nombre: ['La memoria del fundador', 'A memoria do fundador', 'A memória do fundador'],
    categoria: ['Elaboración de la doctrina', 'Elaboración da doutrina', 'Elaboração da doutrina'],
    fuente: ['L’Hermitage · Lanfrey T. 1, cap. 11', 'L’Hermitage · Lanfrey T. 1, cap. 11', 'L’Hermitage · Lanfrey T. 1, cap. 11'],
    textoClave: [
      'Según el hermano Jean-Baptiste, su trabajo de biógrafo empezó con la visita del padre Maîtrepierre a L’Hermitage, dieciocho meses después de la muerte del fundador, para pedir en nombre del padre Colin que se recogieran notas sobre Champagnat.',
      'Segundo o irmán Jean-Baptiste, o seu traballo de biógrafo comezou coa visita do padre Maîtrepierre a L’Hermitage, dezaoito meses despois da morte do fundador, para pedir en nome do padre Colin que se recollesen notas sobre Champagnat.',
      'Segundo o irmão Jean-Baptiste, o seu trabalho de biógrafo começou com a visita do padre Maîtrepierre a L’Hermitage, dezoito meses depois da morte do fundador, para pedir em nome do padre Colin que se recolhessem notas sobre Champagnat.'
    ],
    contexto: [
      'Desde la muerte de Champagnat, el 6 de junio de 1840, los hermanos querían conservar su memoria. La circular del 10 de agosto de 1841 pidió enviar a la casa madre recuerdos, cartas, instrucciones y sentencias del fundador. El hermano François, director general y uno de sus primeros discípulos, no quiso encargarse de escribir la biografía por sus muchas ocupaciones y sus dolores de cabeza. La Vida apareció en 1856, «por uno de sus primeros discípulos», escrita sobre todo con testimonios de hermanos: hasta 105.',
      'Desde a morte de Champagnat, o 6 de xuño de 1840, os irmáns querían conservar a súa memoria. A circular do 10 de agosto de 1841 pediu enviar á casa nai lembranzas, cartas, instrucións e sentenzas do fundador. O irmán François, director xeral e un dos seus primeiros discípulos, non quixo encargarse de escribir a biografía polas súas moitas ocupacións e as súas dores de cabeza. A Vida apareceu en 1856, «por un dos seus primeiros discípulos», escrita sobre todo con testemuños de irmáns: ata 105.',
      'Desde a morte de Champagnat, a 6 de junho de 1840, os irmãos queriam conservar a sua memória. A circular de 10 de agosto de 1841 pediu que se enviassem para a casa-mãe recordações, cartas, instruções e sentenças do fundador. O irmão François, diretor-geral e um dos seus primeiros discípulos, não quis encarregar-se de escrever a biografia por causa das suas muitas ocupações e das suas dores de cabeça. A Vida saiu em 1856, «por um dos seus primeiros discípulos», escrita sobretudo com testemunhos de irmãos: até 105.'
    ],
    explicacion: [
      'El responsable del encargo fue el padre Maîtrepierre: con su visita, en nombre del padre Colin, el hermano Jean-Baptiste se puso a la obra. Lanfrey advierte que este relato no encaja del todo con otros documentos, porque el hermano François ya había empezado a reunir recuerdos desde 1840. La Vida, redactada en 1854-1856, es más obra de un grupo de discípulos que de un solo autor.',
      'O responsable do encargo foi o padre Maîtrepierre: coa súa visita, en nome do padre Colin, o irmán Jean-Baptiste púxose á obra. Lanfrey advirte que este relato non encaixa de todo con outros documentos, porque o irmán François xa comezara a xuntar lembranzas desde 1840. A Vida, redactada en 1854-1856, é máis obra dun grupo de discípulos ca dun só autor.',
      'O responsável pela encomenda foi o padre Maîtrepierre: com a sua visita, em nome do padre Colin, o irmão Jean-Baptiste deitou mãos à obra. Lanfrey adverte que este relato não encaixa de todo com outros documentos, porque o irmão François já tinha começado a reunir recordações desde 1840. A Vida, redigida em 1854-1856, é mais obra de um grupo de discípulos do que de um só autor.'
    ],
    intro: [
      'Invierno de 1841-1842. El fundador ha muerto y sus recuerdos están dispersos en cartas, cuadernos y memorias de hermanos. Alguien llega a L’Hermitage con un encargo que dará origen a la Vida del padre Champagnat. Descubre dónde estaba cada uno y quién puso en marcha la biografía.',
      'Inverno de 1841-1842. O fundador morreu e as súas lembranzas están espalladas en cartas, cadernos e memorias de irmáns. Alguén chega a L’Hermitage cun encargo que dará orixe á Vida do padre Champagnat. Descobre onde estaba cada quen e quen puxo en marcha a biografía.',
      'Inverno de 1841-1842. O fundador morreu e as suas recordações estão dispersas em cartas, cadernos e memórias de irmãos. Alguém chega a L’Hermitage com uma encomenda que dará origem à Vida do padre Champagnat. Descobre onde estava cada um e quem pôs em marcha a biografia.'
    ],
    epilogo: [
      '¡Caso resuelto! Desde 1886, la Vida fue la base de la biografía canónica para la beatificación, pese a las críticas del Sr. Bedoin, párroco de La Valla. Hay que leerla «con simpatía y circunspección»: es el reflejo de la enseñanza del fundador y de la tradición recogida por sus hermanos.',
      'Caso resolto! Desde 1886, a Vida foi a base da biografía canónica para a beatificación, malia as críticas do Sr. Bedoin, párroco de La Valla. Hai que lela «con simpatía e circunspección»: é o reflexo do ensino do fundador e da tradición recollida polos seus irmáns.',
      'Caso resolvido! Desde 1886, a Vida foi a base da biografia canónica para a beatificação, apesar das críticas do Sr. Bedoin, pároco de La Valla. É preciso lê-la «com simpatia e circunspeção»: é o reflexo do ensino do fundador e da tradição recolhida pelos seus irmãos.'
    ],
    salas: [
      // SUPOSICIÓN HISTÓRICA: Lanfrey no dice a quién habló Maîtrepierre; se le sitúa con el hermano Jean-Baptiste.
      sala('celda', 'red', ['Celda del hermano Jean-Baptiste', 'Celda', 'Mesa de trabajo del futuro biógrafo.'], ['Cela do irmán Jean-Baptiste', 'Cela', 'Mesa de traballo do futuro biógrafo.'], ['Cela do irmão Jean-Baptiste', 'Cela', 'Mesa de trabalho do futuro biógrafo.']),
      sala('despacho', 'purple', ['Despacho del director general', 'Despacho', 'Habitación de trabajo del hermano François.'], ['Despacho do director xeral', 'Despacho', 'Cuarto de traballo do irmán François.'], ['Gabinete do diretor-geral', 'Gabinete', 'Divisão de trabalho do irmão François.']),
      sala('residencia_colin', 'blue', ['Residencia del padre Colin', 'Residencia', 'Casa del superior general de la Sociedad de María.'], ['Residencia do padre Colin', 'Residencia', 'Casa do superior xeral da Sociedade de María.'], ['Residência do padre Colin', 'Residência', 'Casa do superior-geral da Sociedade de Maria.']),
      sala('hospederia', 'amber', ['Hospedería de L’Hermitage', 'Hospedería', 'Cuarto para los visitantes de la casa.'], ['Hospedaría de L’Hermitage', 'Hospedaría', 'Cuarto para os visitantes da casa.'], ['Hospedaria de L’Hermitage', 'Hospedaria', 'Quarto para os visitantes da casa.']),
      sala('huerto', 'emerald', ['Huerto de L’Hermitage', 'Huerto', 'Donde trabajaban los hermanos.'], ['Horta de L’Hermitage', 'Horta', 'Onde traballaban os irmáns.'], ['Horta de L’Hermitage', 'Horta', 'Onde trabalhavam os irmãos.']),
      sala('capilla', 'indigo', ['Capilla de L’Hermitage', 'Capilla', 'Lugar de oración de la comunidad.'], ['Capela de L’Hermitage', 'Capela', 'Lugar de oración da comunidade.'], ['Capela de L’Hermitage', 'Capela', 'Lugar de oração da comunidade.']),
      // SUPOSICIÓN HISTÓRICA: Lanfrey dice que Avit indagó sobre la familia Champagnat, no que fuera a Marlhes.
      sala('marlhes', 'teal', ['Casa natal de Marlhes', 'Marlhes', 'Hogar de la familia Champagnat.'], ['Casa natal de Marlhes', 'Marlhes', 'Fogar da familia Champagnat.'], ['Casa natal de Marlhes', 'Marlhes', 'Lar da família Champagnat.'])
    ],
    objetos: [
      objeto('despacho', '✉️', ['Circular del 10 de agosto de 1841', 'Pide a los hermanos sus recuerdos del fundador.'], ['Circular do 10 de agosto de 1841', 'Pídelles aos irmáns as súas lembranzas do fundador.'], ['Circular de 10 de agosto de 1841', 'Pede aos irmãos as suas recordações do fundador.']),
      objeto('hospederia', '📚', ['Cuadernos voluminosos', 'Notas de los hermanos sobre la vida de Champagnat.'], ['Cadernos voluminosos', 'Notas dos irmáns sobre a vida de Champagnat.'], ['Cadernos volumosos', 'Notas dos irmãos sobre a vida de Champagnat.']),
      objeto('huerto', '🥬', ['Azada', 'Herramienta del trabajo silencioso.'], ['Aixada', 'Ferramenta do traballo silencioso.'], ['Enxada', 'Ferramenta do trabalho silencioso.']),
      objeto('marlhes', '🏠', ['Registro familiar', 'Papeles de la familia del fundador.'], ['Rexistro familiar', 'Papeis da familia do fundador.'], ['Registo familiar', 'Papéis da família do fundador.'])
    ],
    personajes: [
      pers('JB', 'celda', 'V', '✒️', ['Hermano Jean-Baptiste', 'Asistente', 'Desde la Navidad de 1837 el fundador le invitaba a escribir la crónica.'], ['Irmán Jean-Baptiste', 'Asistente', 'Desde o Nadal de 1837 o fundador convidábao a escribir a crónica.'], ['Irmão Jean-Baptiste', 'Assistente', 'Desde o Natal de 1837 o fundador convidava-o a escrever a crónica.']),
      pers('MP', 'celda', 'M', '🧑‍💼', ['Padre Maîtrepierre', 'Padre marista', 'Llegó dieciocho meses después de la muerte del fundador con un encargo.'], ['Padre Maîtrepierre', 'Padre marista', 'Chegou dezaoito meses despois da morte do fundador cun encargo.'], ['Padre Maîtrepierre', 'Padre marista', 'Chegou dezoito meses depois da morte do fundador com uma encomenda.']),
      pers('FR', 'despacho', '', '🧑‍🎓', ['Hermano François (Gabriel Rivat)', 'Director general', 'Muy ocupado y con dolores de cabeza, no quiso escribir él la biografía.'], ['Irmán François (Gabriel Rivat)', 'Director xeral', 'Moi ocupado e con dores de cabeza, non quixo escribir el a biografía.'], ['Irmão François (Gabriel Rivat)', 'Diretor-geral', 'Muito ocupado e com dores de cabeça, não quis ser ele a escrever a biografia.']),
      pers('CO', 'residencia_colin', '', '🧔', ['Padre Jean-Claude Colin', 'Superior general de la Sociedad de María', 'En su nombre se pidió recoger notas sobre el padre Champagnat.'], ['Padre Jean-Claude Colin', 'Superior xeral da Sociedade de María', 'No seu nome pediuse recoller notas sobre o padre Champagnat.'], ['Padre Jean-Claude Colin', 'Superior-geral da Sociedade de Maria', 'Em seu nome pediu-se que se recolhessem notas sobre o padre Champagnat.']),
      pers('MA', 'hospederia', '', '📓', ['Padre Mayet', 'Padre marista', 'Muy preocupado por recoger fuentes sobre los orígenes de la Sociedad de María.'], ['Padre Mayet', 'Padre marista', 'Moi preocupado por recoller fontes sobre as orixes da Sociedade de María.'], ['Padre Mayet', 'Padre marista', 'Muito empenhado em recolher fontes sobre as origens da Sociedade de Maria.']),
      pers('BO', 'huerto', '', '🧑‍🌾', ['Hermano Bonaventure', 'Maestro de novicios', 'Según el fundador, sabía «el catecismo de la perfección religiosa».'], ['Irmán Bonaventure', 'Mestre de novicios', 'Segundo o fundador, sabía «o catecismo da perfección relixiosa».'], ['Irmão Bonaventure', 'Mestre de noviços', 'Segundo o fundador, sabia «o catecismo da perfeição religiosa».']),
      // SUPOSICIÓN HISTÓRICA: la presencia de Stanislas y Sylvestre juntos es un recurso del tablero.
      pers('ST', 'capilla', '', '🧑‍🍳', ['Hermano Stanislas', 'Testigo de los orígenes', 'Discípulo y compañero del fundador, guardaba muchos recuerdos.'], ['Irmán Stanislas', 'Testemuña das orixes', 'Discípulo e compañeiro do fundador, gardaba moitas lembranzas.'], ['Irmão Stanislas', 'Testemunha das origens', 'Discípulo e companheiro do fundador, guardava muitas recordações.']),
      pers('SY', 'capilla', '', '🙏', ['Hermano Sylvestre', 'Futuro memorialista', 'Amigo de lo maravilloso, veía milagros por todas partes.'], ['Irmán Sylvestre', 'Futuro memorialista', 'Amigo do marabilloso, vía milagres por todas partes.'], ['Irmão Sylvestre', 'Futuro memorialista', 'Amigo do maravilhoso, via milagres por toda a parte.']),
      pers('AV', 'marlhes', '', '🔎', ['Hermano Avit', 'Futuro analista', 'Indagaba sobre la familia del fundador y fechaba cada recuerdo.'], ['Irmán Avit', 'Futuro analista', 'Indagaba sobre a familia do fundador e databa cada lembranza.'], ['Irmão Avit', 'Futuro analista', 'Investigava a família do fundador e datava cada recordação.'])
    ],
    pistas: [
      pista('La circular del 10 de agosto de 1841 pidió a los hermanos enviar todos sus recuerdos del fundador.', 'A circular do 10 de agosto de 1841 pediu aos irmáns enviar todas as súas lembranzas do fundador.', 'A circular de 10 de agosto de 1841 pediu aos irmãos que enviassem todas as suas recordações do fundador.', 'FR'),
      pista('Un padre marista pidió, en nombre del superior de la Sociedad de María, recoger notas sobre Champagnat.', 'Un padre marista pediu, en nome do superior da Sociedade de María, recoller notas sobre Champagnat.', 'Um padre marista pediu, em nome do superior da Sociedade de Maria, que se recolhessem notas sobre Champagnat.', 'MP,CO'),
      pista('Del 19 al 25 de marzo de 1847, un visitante leyó la vida del fundador «como la de un padre del desierto».', 'Do 19 ao 25 de marzo de 1847, un visitante leu a vida do fundador «coma a dun pai do deserto».', 'De 19 a 25 de março de 1847, um visitante leu a vida do fundador «como a de um padre do deserto».', 'MA'),
      pista('El biógrafo escribió también esbozos de discípulos y compañeros del fundador muertos poco después que él.', 'O biógrafo escribiu tamén esbozos de discípulos e compañeiros do fundador mortos pouco despois ca el.', 'O biógrafo escreveu também esboços de discípulos e companheiros do fundador mortos pouco depois dele.', 'JB,ST'),
      pista('Un hermano descubrió que el padre del fundador se había adherido a la Revolución, algo que la Vida calló.', 'Un irmán descubriu que o pai do fundador se adherira á Revolución, algo que a Vida calou.', 'Um irmão descobriu que o pai do fundador tinha aderido à Revolução, algo que a Vida calou.', 'AV'),
      pista('Las memorias de un hermano recogían sobre todo la tradición oral de otro, al que veía como un apoyo providencial del fundador.', 'As memorias dun irmán recollían sobre todo a tradición oral doutro, ao que vía como un apoio providencial do fundador.', 'As memórias de um irmão recolhiam sobretudo a tradição oral de outro, que ele via como um apoio providencial do fundador.', 'SY,ST')
    ]
  },
  // ───────────────────────── 027 ─────────────────────────
  {
    // Lanfrey T. 1, cap. 13 («Roma: obstáculo imprevisto»).
    id: '027-HM',
    nivel: 'hard',
    rasgos: ['sencillez', 'espiritu_familia'],
    nombre: ['Las constituciones de Roma', 'As constitucións de Roma', 'As constituições de Roma'],
    categoria: ['La aprobación de Roma', 'A aprobación de Roma', 'A aprovação de Roma'],
    fuente: ['Saint-Genis-Laval · Lanfrey T. 1, cap. 13', 'Saint-Genis-Laval · Lanfrey T. 1, cap. 13', 'Saint-Genis-Laval · Lanfrey T. 1, cap. 13'],
    textoClave: [
      'El 9 de enero de 1863, Roma aprobó por cinco años las constituciones de los Hermanitos de María, pero no las del capítulo de 1862, sino las de Mons. Chaillot, en 69 artículos.',
      'O 9 de xaneiro de 1863, Roma aprobou por cinco anos as constitucións dos Irmanciños de María, pero non as do capítulo de 1862, senón as de Mons. Chaillot, en 69 artigos.',
      'A 9 de janeiro de 1863, Roma aprovou por cinco anos as constituições dos Irmãozinhos de Maria, mas não as do capítulo de 1862, e sim as de D. Chaillot, em 69 artigos.'
    ],
    contexto: [
      'Separados de los Padres Maristas, los hermanos necesitaban el reconocimiento canónico. En 1858 los hermanos François y Louis-Marie fueron a Roma sin obtener nada. El 9 de diciembre de 1859 llegó un rescripto laudatorio, pero con unas Observaciones que tiraban por tierra la organización de la autoridad: el gobierno parecía «demasiado absoluto». Antes, el 22 de febrero de 1858, el hermano Marie-Jubin había denunciado a Roma, a través del arzobispado de Lyon, cómo se habían elaborado las constituciones, y Mons. de Bonald pidió en 1859 que los hermanos volvieran a depender de los padres.',
      'Separados dos Padres Maristas, os irmáns necesitaban o recoñecemento canónico. En 1858 os irmáns François e Louis-Marie foron a Roma sen obter nada. O 9 de decembro de 1859 chegou un rescrito laudatorio, pero cunhas Observacións que botaban por terra a organización da autoridade: o goberno parecía «demasiado absoluto». Antes, o 22 de febreiro de 1858, o irmán Marie-Jubin denunciara a Roma, a través do arcebispado de Lyon, como se elaboraran as constitucións, e Mons. de Bonald pediu en 1859 que os irmáns volvesen depender dos padres.',
      'Separados dos Padres Maristas, os irmãos precisavam do reconhecimento canónico. Em 1858 os irmãos François e Louis-Marie foram a Roma sem nada obter. A 9 de dezembro de 1859 chegou um rescrito laudatório, mas com umas Observações que deitavam por terra a organização da autoridade: o governo parecia «demasiado absoluto». Antes, a 22 de fevereiro de 1858, o irmão Marie-Jubin tinha denunciado a Roma, através do arcebispado de Lyon, o modo como as constituições tinham sido elaboradas, e D. de Bonald pediu em 1859 que os irmãos voltassem a depender dos padres.'
    ],
    explicacion: [
      'El responsable fue Mons. Chaillot, consultor de la Congregación de Obispos y Regulares y ultramontano notorio. Autor de las Observaciones de 1859, recibió muy mal al hermano Louis-Marie en mayo de 1862, y el texto aprobado en 1863 fue el suyo: superior general por 12 años y no vitalicio, asistentes por 4 años, capítulo cada 4 años y un vicario provincial al frente de cada provincia.',
      'O responsable foi Mons. Chaillot, consultor da Congregación de Bispos e Regulares e ultramontano notorio. Autor das Observacións de 1859, recibiu moi mal o irmán Louis-Marie en maio de 1862, e o texto aprobado en 1863 foi o seu: superior xeral por 12 anos e non vitalicio, asistentes por 4 anos, capítulo cada 4 anos e un vigario provincial á fronte de cada provincia.',
      'O responsável foi D. Chaillot, consultor da Congregação dos Bispos e Regulares e ultramontano notório. Autor das Observações de 1859, recebeu muito mal o irmão Louis-Marie em maio de 1862, e o texto aprovado em 1863 foi o seu: superior-geral por 12 anos e não vitalício, assistentes por 4 anos, capítulo de 4 em 4 anos e um vigário provincial à frente de cada província.'
    ],
    intro: [
      'Roma, mayo de 1862. El hermano Louis-Marie vuelve a la Ciudad Eterna con las constituciones votadas por su capítulo. Pero en los despachos romanos alguien ya ha escrito otras. Descubre dónde estaba cada uno y quién impuso sus constituciones a los hermanos.',
      'Roma, maio de 1862. O irmán Louis-Marie volve á Cidade Eterna coas constitucións votadas polo seu capítulo. Pero nos despachos romanos alguén xa escribiu outras. Descobre onde estaba cada quen e quen lles impuxo as súas constitucións aos irmáns.',
      'Roma, maio de 1862. O irmão Louis-Marie volta à Cidade Eterna com as constituições votadas pelo seu capítulo. Mas nos gabinetes romanos alguém já escreveu outras. Descobre onde estava cada um e quem impôs as suas constituições aos irmãos.'
    ],
    epilogo: [
      '¡Caso resuelto! Mons. Parisis sacó a los superiores del atasco: si algunos puntos eran imposibles de practicar, se podía «suspender el ensayo práctico». En el capítulo del 20 de julio de 1863 se leyó el decreto, pero las constituciones romanas quedaron ocultas; dos o tres hermanos consiguieron una copia a escondidas.',
      'Caso resolto! Mons. Parisis sacou os superiores do atranco: se algúns puntos eran imposibles de practicar, podíase «suspender o ensaio práctico». No capítulo do 20 de xullo de 1863 leuse o decreto, pero as constitucións romanas quedaron ocultas; dous ou tres irmáns conseguiron unha copia ás agachadas.',
      'Caso resolvido! D. Parisis tirou os superiores do impasse: se alguns pontos eram impossíveis de praticar, podia-se «suspender o ensaio prático». No capítulo de 20 de julho de 1863 leu-se o decreto, mas as constituições romanas ficaram ocultas; dois ou três irmãos conseguiram uma cópia às escondidas.'
    ],
    salas: [
      sala('despacho_chaillot', 'red', ['Despacho de Mons. Chaillot', 'Despacho', 'Oficina del consultor romano.'], ['Despacho de Mons. Chaillot', 'Despacho', 'Oficina do consultor romano.'], ['Gabinete de D. Chaillot', 'Gabinete', 'Escritório do consultor romano.']),
      sala('secretaria', 'stone', ['Secretaría de Obispos y Regulares', 'Secretaría', 'Oficina de la congregación romana encargada de los religiosos.'], ['Secretaría de Bispos e Regulares', 'Secretaría', 'Oficina da congregación romana encargada dos relixiosos.'], ['Secretaria dos Bispos e Regulares', 'Secretaria', 'Repartição da congregação romana encarregada dos religiosos.']),
      // SUPOSICIÓN HISTÓRICA: el alojamiento de los hermanos en Roma no consta en las fuentes.
      sala('alojamiento', 'amber', ['Alojamiento romano', 'Alojamiento', 'Cuarto de los hermanos en Roma.'], ['Aloxamento romano', 'Aloxamento', 'Cuarto dos irmáns en Roma.'], ['Alojamento romano', 'Alojamento', 'Quarto dos irmãos em Roma.']),
      sala('procura', 'teal', ['Procura de los Padres Maristas', 'Procura', 'Oficina de su procurador en Roma.'], ['Procura dos Padres Maristas', 'Procura', 'Oficina do seu procurador en Roma.'], ['Procuradoria dos Padres Maristas', 'Procuradoria', 'Escritório do seu procurador em Roma.']),
      sala('arzobispado', 'purple', ['Arzobispado de Lyon', 'Arzobispado', 'Sede de Mons. de Bonald.'], ['Arcebispado de Lyon', 'Arcebispado', 'Sede de Mons. de Bonald.'], ['Arcebispado de Lyon', 'Arcebispado', 'Sede de D. de Bonald.']),
      // SUPOSICIÓN HISTÓRICA: Lanfrey no nombra la casa del padre Favre.
      sala('casa_general', 'blue', ['Casa general de los Padres Maristas', 'Casa general', 'Residencia de su superior en Lyon.'], ['Casa xeral dos Padres Maristas', 'Casa xeral', 'Residencia do seu superior en Lyon.'], ['Casa geral dos Padres Maristas', 'Casa geral', 'Residência do seu superior em Lyon.']),
      sala('saint_genis', 'orange', ['Casa madre de Saint-Genis-Laval', 'Saint-Genis', 'Nueva casa madre de los hermanos desde 1858.'], ['Casa nai de Saint-Genis-Laval', 'Saint-Genis', 'Nova casa nai dos irmáns desde 1858.'], ['Casa-mãe de Saint-Genis-Laval', 'Saint-Genis', 'Nova casa-mãe dos irmãos desde 1858.']),
      sala('hermitage', 'indigo', ['Casa de L’Hermitage', 'L’Hermitage', '«El gran relicario del padre Champagnat».'], ['Casa de L’Hermitage', 'L’Hermitage', '«O gran relicario do padre Champagnat».'], ['Casa de L’Hermitage', 'L’Hermitage', '«O grande relicário do padre Champagnat».'])
    ],
    objetos: [
      objeto('secretaria', '📜', ['Rescripto laudatorio', 'Primera etapa de la aprobación, del 9 de diciembre de 1859.'], ['Rescrito laudatorio', 'Primeira etapa da aprobación, do 9 de decembro de 1859.'], ['Rescrito laudatório', 'Primeira etapa da aprovação, de 9 de dezembro de 1859.']),
      objeto('arzobispado', '✉️', ['Carta del 16 de febrero de 1859', 'Pide someter de nuevo los hermanos a los padres.'], ['Carta do 16 de febreiro de 1859', 'Pide someter de novo os irmáns aos padres.'], ['Carta de 16 de fevereiro de 1859', 'Pede que os irmãos voltem a ser submetidos aos padres.']),
      objeto('alojamiento', '🧳', ['Maleta de viaje', 'Equipaje de los enviados de los hermanos.'], ['Maleta de viaxe', 'Equipaxe dos enviados dos irmáns.'], ['Mala de viagem', 'Bagagem dos enviados dos irmãos.']),
      objeto('saint_genis', '📝', ['Denuncia del 22 de febrero de 1858', 'Critica cómo se elaboraron las constituciones.'], ['Denuncia do 22 de febreiro de 1858', 'Critica como se elaboraron as constitucións.'], ['Denúncia de 22 de fevereiro de 1858', 'Critica o modo como se elaboraram as constituições.'])
    ],
    personajes: [
      pers('LM', 'despacho_chaillot', 'V', '🧾', ['Hermano Louis-Marie', 'Vicario del superior general', 'No quería ceder un ápice sobre el superior vitalicio, la pobreza y los provinciales.'], ['Irmán Louis-Marie', 'Vigario do superior xeral', 'Non quería ceder nin un chisco sobre o superior vitalicio, a pobreza e os provinciais.'], ['Irmão Louis-Marie', 'Vigário do superior-geral', 'Não queria ceder nem um pouco sobre o superior vitalício, a pobreza e os provinciais.']),
      pers('CH', 'despacho_chaillot', 'M', '🧑‍⚖️', ['Mons. Chaillot', 'Consultor romano', 'Ultramontano notorio, gozaba de un considerable poder oculto.'], ['Mons. Chaillot', 'Consultor romano', 'Ultramontano notorio, gozaba dun considerable poder oculto.'], ['D. Chaillot', 'Consultor romano', 'Ultramontano notório, gozava de um considerável poder oculto.']),
      pers('BI', 'secretaria', '', '🎩', ['Mons. Bizarri', 'Secretario de la congregación romana', 'Acusaba a los superiores de buscar demasiado poder.'], ['Mons. Bizarri', 'Secretario da congregación romana', 'Acusaba os superiores de buscaren demasiado poder.'], ['D. Bizarri', 'Secretário da congregação romana', 'Acusava os superiores de procurarem demasiado poder.']),
      pers('EU', 'alojamiento', '', '🧑', ['Hermano Euthyme', 'Asistente', 'Se quedó en la Ciudad Eterna hasta el 7 de septiembre, sin mayor éxito.'], ['Irmán Euthyme', 'Asistente', 'Quedou na Cidade Eterna ata o 7 de setembro, sen maior éxito.'], ['Irmão Euthyme', 'Assistente', 'Ficou na Cidade Eterna até 7 de setembro, sem maior êxito.']),
      pers('NI', 'procura', '', '🙏', ['Padre Nicolet', 'Procurador marista en Roma', 'Había avisado en 1858 de que a los hermanos «se les va a atar».'], ['Padre Nicolet', 'Procurador marista en Roma', 'Avisara en 1858 de que aos irmáns «se lles vai atar».'], ['Padre Nicolet', 'Procurador marista em Roma', 'Tinha avisado em 1858 de que os irmãos «vão ser amarrados».']),
      pers('BN', 'arzobispado', '', '👴', ['Mons. de Bonald', 'Arzobispo de Lyon', 'Creía que unos simples hermanos no tenían instrucción para dirigir novicios.'], ['Mons. de Bonald', 'Arcebispo de Lyon', 'Cría que uns simples irmáns non tiñan instrución para dirixir novicios.'], ['D. de Bonald', 'Arcebispo de Lyon', 'Julgava que simples irmãos não tinham instrução para dirigir noviços.']),
      pers('FA', 'casa_general', '', '🧔', ['Padre Favre', 'Superior general de los Padres Maristas', 'Presidió el capítulo de abril de 1862 y se sintió herido por la acogida.'], ['Padre Favre', 'Superior xeral dos Padres Maristas', 'Presidiu o capítulo de abril de 1862 e sentiuse ferido pola acollida.'], ['Padre Favre', 'Superior-geral dos Padres Maristas', 'Presidiu ao capítulo de abril de 1862 e sentiu-se ferido pelo acolhimento.']),
      pers('MJ', 'saint_genis', '', '✉️', ['Hermano Marie-Jubin', 'Futuro director provincial', 'Decía repetir lo que había oído a varios hermanos, incluso de los primeros.'], ['Irmán Marie-Jubin', 'Futuro director provincial', 'Dicía repetir o que oíra a varios irmáns, mesmo dos primeiros.'], ['Irmão Marie-Jubin', 'Futuro diretor provincial', 'Dizia repetir o que tinha ouvido a vários irmãos, até dos primeiros.']),
      pers('FR', 'hermitage', '', '🧑‍🎓', ['Hermano François (Gabriel Rivat)', 'Antiguo superior general', 'Desde 1860 vivía retirado en el «gran relicario» del fundador.'], ['Irmán François (Gabriel Rivat)', 'Antigo superior xeral', 'Desde 1860 vivía retirado no «gran relicario» do fundador.'], ['Irmão François (Gabriel Rivat)', 'Antigo superior-geral', 'Desde 1860 vivia retirado no «grande relicário» do fundador.'])
    ],
    pistas: [
      pista('En 1859, las Observaciones de un consultor romano encontraron el gobierno del Instituto «demasiado absoluto».', 'En 1859, as Observacións dun consultor romano atoparon o goberno do Instituto «demasiado absoluto».', 'Em 1859, as Observações de um consultor romano acharam o governo do Instituto «demasiado absoluto».', 'CH'),
      pista('«No deben olvidar que solo son simples laicos», dijo el secretario de la congregación romana.', '«Non deben esquecer que só son simples laicos», dixo o secretario da congregación romana.', '«Não devem esquecer que são apenas simples leigos», disse o secretário da congregação romana.', 'BI'),
      pista('El 22 de febrero de 1858, un hermano denunció a Roma, a través del arzobispado de Lyon, cómo se habían elaborado las constituciones.', 'O 22 de febreiro de 1858, un irmán denunciou a Roma, a través do arcebispado de Lyon, como se elaboraran as constitucións.', 'A 22 de fevereiro de 1858, um irmão denunciou a Roma, através do arcebispado de Lyon, o modo como as constituições tinham sido elaboradas.', 'MJ,BN'),
      pista('El capítulo del 22 al 25 de abril de 1862 fue presidido por el superior de los Padres Maristas.', 'O capítulo do 22 ao 25 de abril de 1862 foi presidido polo superior dos Padres Maristas.', 'O capítulo de 22 a 25 de abril de 1862 foi presidido pelo superior dos Padres Maristas.', 'FA'),
      pista('En mayo de 1862, el superior de los hermanos fue muy mal recibido por el autor de las Observaciones.', 'En maio de 1862, o superior dos irmáns foi moi mal recibido polo autor das Observacións.', 'Em maio de 1862, o superior dos irmãos foi muito mal recebido pelo autor das Observações.', 'LM,CH'),
      pista('El 6 de julio el superior volvió a Francia; su asistente se quedó en Roma dos meses más.', 'O 6 de xullo o superior volveu a Francia; o seu asistente quedou en Roma dous meses máis.', 'A 6 de julho o superior regressou a França; o seu assistente ficou em Roma mais dois meses.', 'LM,EU'),
      pista('El procurador de los Padres Maristas había recibido la orden de no decir nada a los hermanos, «muy susceptibles».', 'O procurador dos Padres Maristas recibira a orde de non dicirlles nada aos irmáns, «moi susceptibles».', 'O procurador dos Padres Maristas tinha recebido ordem de nada dizer aos irmãos, «muito suscetíveis».', 'NI,FA')
    ]
  },
  // ───────────────────────── 032 ─────────────────────────
  {
    // Lanfrey T. 1, cap. 21 («La ejecución de las congregaciones en varios actos», «Salidas masivas desde 1901»,
    // «Balance del año 1903», «La secularización como problema duradero»).
    id: '032-HM',
    nivel: 'hard',
    rasgos: ['espiritu_familia', 'sencillez'],
    nombre: ['¿Las obras o la congregación?', 'As obras ou a congregación?', 'As obras ou a congregação?'],
    categoria: ['Frente a la República laica', 'Fronte á República laica', 'Perante a República laica'],
    fuente: ['Saint-Genis-Laval · Lanfrey T. 1, cap. 21', 'Saint-Genis-Laval · Lanfrey T. 1, cap. 21', 'Saint-Genis-Laval · Lanfrey T. 1, cap. 21'],
    textoClave: [
      'En 1903, los superiores siguieron el plan del Sr. Auguste Prénat: hermanos secularizados de verdad, secularizados pro forma, ancianos en las casas madre y exiliados.',
      'En 1903, os superiores seguiron o plan do Sr. Auguste Prénat: irmáns secularizados de verdade, secularizados pro forma, anciáns nas casas nai e exiliados.',
      'Em 1903, os superiores seguiram o plano do Sr. Auguste Prénat: irmãos secularizados de verdade, secularizados pro forma, idosos nas casas-mães e exilados.'
    ],
    contexto: [
      'En junio de 1902, el ministerio Combes decidió terminar con las congregaciones. El 18 de marzo de 1903 se rechazó la autorización de los Hermanos Maristas y el 9 de abril un decreto anuló su reconocimiento de 1851. En las comunidades había dos bloques: unos querían salvar las obras en Francia secularizándose; otros, conservar la vida religiosa y el hábito, aunque fuera en el exilio. Desde Roma, el cardenal Ferrata dio el 9 de diciembre de 1902 instrucciones muy restrictivas sobre la secularización.',
      'En xuño de 1902, o ministerio Combes decidiu acabar coas congregacións. O 18 de marzo de 1903 rexeitouse a autorización dos Irmáns Maristas e o 9 de abril un decreto anulou o seu recoñecemento de 1851. Nas comunidades había dous bloques: uns querían salvar as obras en Francia secularizándose; outros, conservar a vida relixiosa e o hábito, aínda que fose no exilio. Desde Roma, o cardeal Ferrata deu o 9 de decembro de 1902 instrucións moi restritivas sobre a secularización.',
      'Em junho de 1902, o ministério Combes decidiu acabar com as congregações. A 18 de março de 1903 foi recusada a autorização dos Irmãos Maristas e a 9 de abril um decreto anulou o seu reconhecimento de 1851. Nas comunidades havia dois blocos: uns queriam salvar as obras em França secularizando-se; outros, conservar a vida religiosa e o hábito, ainda que no exílio. De Roma, o cardeal Ferrata deu a 9 de dezembro de 1902 instruções muito restritivas sobre a secularização.'
    ],
    explicacion: [
      'El plan que se impuso fue el de Auguste Prénat, secretario del Comité de Defensa de Saint-Étienne, aprobado por el arzobispado. Al recibir la orden de cierre, el director daba 15 días de vacaciones, pedía su carta de secularización, se vestía de civil y reabría la escuela con un nuevo contrato. El hermano Stanislas, director en Thizy, habría preferido esperar los acontecimientos aun a riesgo de ser expulsado por la fuerza, pero no le apoyaron ni las autoridades locales ni todos sus hermanos.',
      'O plan que se impuxo foi o de Auguste Prénat, secretario do Comité de Defensa de Saint-Étienne, aprobado polo arcebispado. Ao recibir a orde de peche, o director daba 15 días de vacacións, pedía a súa carta de secularización, vestíase de civil e reabría a escola cun novo contrato. O irmán Stanislas, director en Thizy, preferiría agardar os acontecementos aínda a risco de ser expulsado pola forza, pero non o apoiaron nin as autoridades locais nin todos os seus irmáns.',
      'O plano que se impôs foi o de Auguste Prénat, secretário do Comité de Defesa de Saint-Étienne, aprovado pelo arcebispado. Ao receber a ordem de encerramento, o diretor dava 15 dias de férias, pedia a sua carta de secularização, vestia-se à civil e reabria a escola com um novo contrato. O irmão Stanislas, diretor em Thizy, teria preferido esperar pelos acontecimentos, mesmo correndo o risco de ser expulso à força, mas não foi apoiado nem pelas autoridades locais nem por todos os seus irmãos.'
    ],
    intro: [
      'Thizy, primavera de 1903. El hermano director quiere resistir con el hábito puesto hasta el final, pero llega a su escuela un plan que lo cambia todo: ropa civil y nuevos contratos. Descubre dónde estaba cada uno y quién inspiró la secularización.',
      'Thizy, primavera de 1903. O irmán director quere resistir co hábito posto ata o final, pero chega á súa escola un plan que o cambia todo: roupa civil e novos contratos. Descobre onde estaba cada quen e quen inspirou a secularización.',
      'Thizy, primavera de 1903. O irmão diretor quer resistir de hábito vestido até ao fim, mas chega à sua escola um plano que muda tudo: roupa civil e novos contratos. Descobre onde estava cada um e quem inspirou a secularização.'
    ],
    epilogo: [
      '¡Caso resuelto! A finales de 1903, de las 605 escuelas maristas, 414 seguían dirigidas por hermanos secularizados. Unos 1.200 hermanos salieron de Francia, unos 1.000 dejaron la congregación, unos 1.500 se secularizaron y unos 450 ancianos o enfermos se quedaron en las casas provinciales. Los profesos resistieron: solo salió del instituto un 5 %.',
      'Caso resolto! A finais de 1903, das 605 escolas maristas, 414 seguían dirixidas por irmáns secularizados. Uns 1.200 irmáns saíron de Francia, uns 1.000 deixaron a congregación, uns 1.500 secularizáronse e uns 450 anciáns ou enfermos quedaron nas casas provinciais. Os profesos resistiron: só saíu do instituto un 5 %.',
      'Caso resolvido! No final de 1903, das 605 escolas maristas, 414 continuavam dirigidas por irmãos secularizados. Cerca de 1200 irmãos saíram de França, cerca de 1000 deixaram a congregação, cerca de 1500 secularizaram-se e cerca de 450 idosos ou doentes ficaram nas casas provinciais. Os professos resistiram: só 5 % saíram do instituto.'
    ],
    salas: [
      sala('thizy', 'red', ['Escuela de Thizy', 'Thizy', 'Escuela del Rhône dirigida por el hermano Stanislas.'], ['Escola de Thizy', 'Thizy', 'Escola do Rhône dirixida polo irmán Stanislas.'], ['Escola de Thizy', 'Thizy', 'Escola do Rhône dirigida pelo irmão Stanislas.']),
      sala('saint_genis', 'orange', ['Casa madre de Saint-Genis-Laval', 'Saint-Genis', 'Sede de los superiores hasta el exilio en Italia.'], ['Casa nai de Saint-Genis-Laval', 'Saint-Genis', 'Sede dos superiores ata o exilio en Italia.'], ['Casa-mãe de Saint-Genis-Laval', 'Saint-Genis', 'Sede dos superiores até ao exílio em Itália.']),
      sala('ministerio', 'blue', ['Gobierno Combes', 'Gobierno', 'Ministerio decidido a terminar con las congregaciones.'], ['Goberno Combes', 'Goberno', 'Ministerio decidido a acabar coas congregacións.'], ['Governo Combes', 'Governo', 'Ministério decidido a acabar com as congregações.']),
      sala('roma', 'purple', ['Congregación de Obispos y Regulares', 'Roma', 'Oficina romana que dio instrucciones sobre la secularización.'], ['Congregación de Bispos e Regulares', 'Roma', 'Oficina romana que deu instrucións sobre a secularización.'], ['Congregação dos Bispos e Regulares', 'Roma', 'Repartição romana que deu instruções sobre a secularização.']),
      sala('hermitage', 'indigo', ['Casa de L’Hermitage', 'L’Hermitage', 'Allí se enviaron unos cuarenta ancianos para protestar en caso de expulsión.'], ['Casa de L’Hermitage', 'L’Hermitage', 'Alí enviáronse uns corenta anciáns para protestar en caso de expulsión.'], ['Casa de L’Hermitage', 'L’Hermitage', 'Para ali foram enviados cerca de quarenta idosos para protestar em caso de expulsão.']),
      sala('saint_paul', 'amber', ['Provincia de Saint-Paul-Trois-Châteaux', 'Saint-Paul', 'Provincia del sur con muchos directores dispuestos a resistir.'], ['Provincia de Saint-Paul-Trois-Châteaux', 'Saint-Paul', 'Provincia do sur con moitos directores dispostos a resistir.'], ['Província de Saint-Paul-Trois-Châteaux', 'Saint-Paul', 'Província do sul com muitos diretores dispostos a resistir.']),
      sala('souvigny', 'teal', ['Escuela de Souvigny', 'Souvigny', 'Escuela que siguió abierta con un director secularizado.'], ['Escola de Souvigny', 'Souvigny', 'Escola que seguiu aberta cun director secularizado.'], ['Escola de Souvigny', 'Souvigny', 'Escola que continuou aberta com um diretor secularizado.']),
      sala('varennes', 'sky', ['Noviciado de Varennes', 'Varennes', 'Casa de formación que se fue vaciando desde diciembre de 1902.'], ['Noviciado de Varennes', 'Varennes', 'Casa de formación que se foi baleirando desde decembro de 1902.'], ['Noviciado de Varennes', 'Varennes', 'Casa de formação que se foi esvaziando desde dezembro de 1902.'])
    ],
    objetos: [
      objeto('ministerio', '📜', ['Decreto del 9 de abril de 1903', 'Anuló la autorización como asociación del año 1851.'], ['Decreto do 9 de abril de 1903', 'Anulou a autorización como asociación do ano 1851.'], ['Decreto de 9 de abril de 1903', 'Anulou a autorização como associação do ano de 1851.']),
      objeto('roma', '✉️', ['Instrucciones del 9 de diciembre de 1902', 'Los secularizados seguían siendo religiosos, con sus votos.'], ['Instrucións do 9 de decembro de 1902', 'Os secularizados seguían sendo relixiosos, cos seus votos.'], ['Instruções de 9 de dezembro de 1902', 'Os secularizados continuavam a ser religiosos, com os seus votos.']),
      objeto('varennes', '🚢', ['Pasaje a Siria', 'Para los novicios con permiso de sus padres para partir.'], ['Pasaxe a Siria', 'Para os novicios con permiso dos seus pais para partir.'], ['Passagem para a Síria', 'Para os noviços com autorização dos pais para partir.'])
    ],
    personajes: [
      // SUPOSICIÓN HISTÓRICA: Prénat no consta en Thizy; se le sitúa allí porque su plan decidió la suerte de la escuela.
      pers('ST', 'thizy', 'V', '🧑‍🏫', ['Hermano Stanislas (M. Subrin)', 'Hermano director', 'Habría preferido esperar los acontecimientos, aun a riesgo de ser expulsado por la fuerza.'], ['Irmán Stanislas (M. Subrin)', 'Irmán director', 'Preferiría agardar os acontecementos, aínda a risco de ser expulsado pola forza.'], ['Irmão Stanislas (M. Subrin)', 'Irmão diretor', 'Teria preferido esperar pelos acontecimentos, mesmo correndo o risco de ser expulso à força.']),
      pers('PN', 'thizy', 'M', '🎩', ['Auguste Prénat', 'Secretario del Comité de Defensa de Saint-Étienne', 'Deseaba una secularización amplia, real y no solo de fachada.'], ['Auguste Prénat', 'Secretario do Comité de Defensa de Saint-Étienne', 'Desexaba unha secularización ampla, real e non só de fachada.'], ['Auguste Prénat', 'Secretário do Comité de Defesa de Saint-Étienne', 'Desejava uma secularização ampla, real e não apenas de fachada.']),
      pers('TO', 'saint_genis', '', '👴', ['Hermano Théophane', 'Superior general', 'Los superiores ralentizaron todo lo posible y esperaron el recurso de casación.'], ['Irmán Théophane', 'Superior xeral', 'Os superiores atrasaron todo o posible e agardaron o recurso de casación.'], ['Irmão Théophane', 'Superior-geral', 'Os superiores atrasaram tudo o que puderam e esperaram pelo recurso de cassação.']),
      pers('CB', 'ministerio', '', '🧔', ['Émile Combes', 'Presidente del Consejo', 'Quince días después de formar gobierno, mandó cerrar 135 escuelas congregantes.'], ['Émile Combes', 'Presidente do Consello', 'Quince días despois de formar goberno, mandou pechar 135 escolas congregantes.'], ['Émile Combes', 'Presidente do Conselho', 'Quinze dias depois de formar governo, mandou encerrar 135 escolas congreganistas.']),
      pers('FE', 'roma', '', '🧑‍⚖️', ['Cardenal Ferrata', 'Cardenal de la curia', 'Advirtió que los secularizados seguían siendo religiosos, con casi las mismas obligaciones.'], ['Cardeal Ferrata', 'Cardeal da curia', 'Advertiu que os secularizados seguían sendo relixiosos, con case as mesmas obrigas.'], ['Cardeal Ferrata', 'Cardeal da cúria', 'Advertiu que os secularizados continuavam a ser religiosos, com quase as mesmas obrigações.']),
      // SUPOSICIÓN HISTÓRICA: Lanfrey cita su biografía manuscrita, pero no dónde vivía en 1903.
      pers('EG', 'hermitage', '', '✍️', ['Hermano Émile-Gabriel', 'Cronista', 'Escribió que los sucesos habían creado dos bloques entre los hermanos.'], ['Irmán Émile-Gabriel', 'Cronista', 'Escribiu que os sucesos crearan dous bloques entre os irmáns.'], ['Irmão Émile-Gabriel', 'Cronista', 'Escreveu que os acontecimentos tinham criado dois blocos entre os irmãos.']),
      pers('HE', 'saint_paul', '', '🧑', ['Hermano Hermeland', 'Testigo de 1902', 'Según él, casi todos los directores estaban «por la resistencia hasta la muerte».'], ['Irmán Hermeland', 'Testemuña de 1902', 'Segundo el, case todos os directores estaban «pola resistencia ata a morte».'], ['Irmão Hermeland', 'Testemunha de 1902', 'Segundo ele, quase todos os diretores estavam «pela resistência até à morte».']),
      pers('JE', 'souvigny', '', '🧑‍💼', ['Hermano Joseph-Eugène', 'Director secularizado', 'Se preguntaba si sus nuevos adjuntos se habían «escapado de la cárcel».'], ['Irmán Joseph-Eugène', 'Director secularizado', 'Preguntábase se os seus novos adxuntos «escaparan do cárcere».'], ['Irmão Joseph-Eugène', 'Diretor secularizado', 'Perguntava-se se os seus novos adjuntos tinham «fugido da prisão».']),
      // SUPOSICIÓN HISTÓRICA: personaje genérico, uno de los 29 novicios que partieron hacia Siria.
      pers('NV', 'varennes', '', '🧒', ['Novicio de Varennes', 'Joven en formación', 'Respondió a la llamada del 22 de abril y se embarcó hacia Oriente.'], ['Novicio de Varennes', 'Mozo en formación', 'Respondeu á chamada do 22 de abril e embarcou cara a Oriente.'], ['Noviço de Varennes', 'Jovem em formação', 'Respondeu ao chamamento de 22 de abril e embarcou para o Oriente.'])
    ],
    pistas: [
      pista('En junio de 1902, el nuevo gobierno ordenó cerrar 135 escuelas congregantes abiertas sin autorización.', 'En xuño de 1902, o novo goberno ordenou pechar 135 escolas congregantes abertas sen autorización.', 'Em junho de 1902, o novo governo ordenou o encerramento de 135 escolas congreganistas abertas sem autorização.', 'CB'),
      pista('Según el plan, el director daba 15 días de vacaciones, pedía la carta de secularización y se vestía de civil.', 'Segundo o plan, o director daba 15 días de vacacións, pedía a carta de secularización e vestíase de civil.', 'Segundo o plano, o diretor dava 15 dias de férias, pedia a carta de secularização e vestia-se à civil.', 'PN,JE'),
      pista('Aun rechazada la autorización, los superiores esperaron el resultado ante los tribunales.', 'Aínda rexeitada a autorización, os superiores agardaron o resultado ante os tribunais.', 'Mesmo recusada a autorização, os superiores esperaram pelo resultado nos tribunais.', 'TO'),
      pista('Las consignas de Roma eran poco claras: salvar en lo posible las obras y extenderse por América y las misiones.', 'As consignas de Roma eran pouco claras: salvar no posible as obras e estenderse por América e as misións.', 'As instruções de Roma eram pouco claras: salvar o mais possível as obras e estender-se pela América e pelas missões.', 'FE,TO'),
      pista('Unos querían no abandonar las obras; a otros les repugnaba muchísimo dejar el hábito religioso.', 'Uns querían non abandonar as obras; a outros repugnáballes moitísimo deixar o hábito relixioso.', 'Uns não queriam abandonar as obras; a outros repugnava-lhes muitíssimo deixar o hábito religioso.', 'EG,ST'),
      pista('En la provincia de Saint-Paul-Trois-Châteaux, casi todos los directores preferían resistir.', 'Na provincia de Saint-Paul-Trois-Châteaux, case todos os directores preferían resistir.', 'Na província de Saint-Paul-Trois-Châteaux, quase todos os diretores preferiam resistir.', 'HE'),
      pista('En abril de 1903 solo quedaban en el noviciado 30 jóvenes con permiso para partir; 29 se embarcaron.', 'En abril de 1903 só quedaban no noviciado 30 mozos con permiso para partir; 29 embarcaron.', 'Em abril de 1903 só restavam no noviciado 30 jovens com autorização para partir; 29 embarcaram.', 'NV')
    ]
  },
  // ───────────────────────── 033 ─────────────────────────
  {
    // Lanfrey T. 2, cap. 5 («Atenuar los efectos de la movilización», «Los hermanos insumisos») y cap. 6 (hermano Léonida).
    id: '033-HM',
    nivel: 'hard',
    rasgos: ['espiritu_familia', 'presencia'],
    nombre: ['Los alemanes se quedan', 'Os alemáns quédanse', 'Os alemães ficam'],
    categoria: ['Guerra y exilio', 'Guerra e exilio', 'Guerra e exílio'],
    fuente: ['Grugliasco · Lanfrey T. 2, cap. 5', 'Grugliasco · Lanfrey T. 2, cap. 5', 'Grugliasco · Lanfrey T. 2, cap. 5'],
    textoClave: [
      '«Los alemanes se quedan; si os vais, os suplantarán», advirtió en 1914 el cónsul de Francia en Río a los hermanos franceses movilizados.',
      '«Os alemáns quédanse; se marchades, suplantaranvos», advertiu en 1914 o cónsul de Francia en Río aos irmáns franceses mobilizados.',
      '«Os alemães ficam; se partirdes, ocuparão o vosso lugar», avisou em 1914 o cônsul de França no Rio os irmãos franceses mobilizados.'
    ],
    contexto: [
      'La movilización del 1 de agosto de 1914 afectaba en teoría a todos los varones franceses hasta los 48 años, también a los hermanos exiliados por las leyes de 1901 y los decretos de 1903. En las provincias jóvenes, como Brasil, el regreso en masa habría arruinado las obras; además, en Brasil Sur trabajaban unos cien hermanos alemanes. Los superiores decidieron no debatir la cuestión en comunidad, dejar marchar a quien insistiera y aconsejar quedarse a quien pidiera consejo.',
      'A mobilización do 1 de agosto de 1914 afectaba en teoría a todos os homes franceses ata os 48 anos, tamén aos irmáns exiliados polas leis de 1901 e os decretos de 1903. Nas provincias novas, como Brasil, o regreso en masa arruinaría as obras; ademais, en Brasil Sur traballaban uns cen irmáns alemáns. Os superiores decidiron non debater a cuestión en comunidade, deixar marchar a quen insistise e aconsellar quedar a quen pedise consello.',
      'A mobilização de 1 de agosto de 1914 abrangia em teoria todos os homens franceses até aos 48 anos, incluindo os irmãos exilados pelas leis de 1901 e pelos decretos de 1903. Nas províncias jovens, como o Brasil, o regresso em massa teria arruinado as obras; além disso, no Brasil Sul trabalhavam cerca de cem irmãos alemães. Os superiores decidiram não debater a questão em comunidade, deixar partir quem insistisse e aconselhar a ficar quem pedisse conselho.'
    ],
    explicacion: [
      'Quien inclinó la balanza fue el cónsul de Río: sin poder decir a los hermanos «quedaos», les advirtió de que los alemanes ocuparían su lugar. El hermano Marie-Nicet, él mismo insumiso, lo contó en su historia manuscrita del Instituto. Gracias también a una carta sin firma de un provincial a las autoridades francesas, solo volvieron de Brasil diecinueve hermanos; pero los insumisos, como Marie-Nicet, ya no pudieron regresar a Francia.',
      'Quen inclinou a balanza foi o cónsul de Río: sen poder dicirlles aos irmáns «quedade», advertiulles de que os alemáns ocuparían o seu lugar. O irmán Marie-Nicet, el mesmo insubmiso, contouno na súa historia manuscrita do Instituto. Grazas tamén a unha carta sen sinatura dun provincial ás autoridades francesas, só volveron do Brasil dezanove irmáns; pero os insubmisos, como Marie-Nicet, xa non puideron regresar a Francia.',
      'Quem fez pender a balança foi o cônsul do Rio: sem poder dizer aos irmãos «ficai», avisou-os de que os alemães ocupariam o seu lugar. O irmão Marie-Nicet, ele próprio refratário, contou-o na sua história manuscrita do Instituto. Graças também a uma carta sem assinatura de um provincial às autoridades francesas, só regressaram do Brasil dezanove irmãos; mas os refratários, como Marie-Nicet, nunca mais puderam voltar a França.'
    ],
    intro: [
      'Río de Janeiro, 1914. Llega la orden de movilización y los hermanos franceses dudan: ¿volver a luchar por la patria que los expulsó o quedarse con sus alumnos? Alguien pronuncia una frase decisiva. Descubre dónde estaba cada uno y quién convenció a los hermanos de quedarse.',
      'Río de Xaneiro, 1914. Chega a orde de mobilización e os irmáns franceses dubidan: volver loitar pola patria que os expulsou ou quedar cos seus alumnos? Alguén pronuncia unha frase decisiva. Descobre onde estaba cada quen e quen convenceu os irmáns de quedar.',
      'Rio de Janeiro, 1914. Chega a ordem de mobilização e os irmãos franceses hesitam: voltar para lutar pela pátria que os expulsou ou ficar com os seus alunos? Alguém pronuncia uma frase decisiva. Descobre onde estava cada um e quem convenceu os irmãos a ficar.'
    ],
    epilogo: [
      '¡Caso resuelto! Un informe de 1914 contaba 56 hermanos insumisos en Brasil Central y 23 en Brasil Sur. En 1929 el asunto quedó políticamente arreglado, pero hermanos como Marie-Nicet nunca regresaron a Francia. Las obras de Brasil, en cambio, siguieron adelante.',
      'Caso resolto! Un informe de 1914 contaba 56 irmáns insubmisos en Brasil Central e 23 en Brasil Sur. En 1929 o asunto quedou politicamente arranxado, pero irmáns como Marie-Nicet nunca regresaron a Francia. As obras do Brasil, en cambio, seguiron adiante.',
      'Caso resolvido! Um relatório de 1914 contava 56 irmãos refratários no Brasil Central e 23 no Brasil Sul. Em 1929 o assunto ficou politicamente resolvido, mas irmãos como Marie-Nicet nunca regressaram a França. As obras do Brasil, pelo contrário, continuaram.'
    ],
    salas: [
      sala('consulado', 'red', ['Consulado de Francia en Río', 'Consulado', 'Adonde acudían los franceses movilizados a informarse.'], ['Consulado de Francia en Río', 'Consulado', 'Onde acudían os franceses mobilizados para informarse.'], ['Consulado de França no Rio', 'Consulado', 'Onde os franceses mobilizados iam informar-se.']),
      sala('colegio', 'amber', ['Colegio San José de Río', 'Colegio', 'Colegio marista que visitó un senador francés en 1915.'], ['Colexio San Xosé de Río', 'Colexio', 'Colexio marista que visitou un senador francés en 1915.'], ['Colégio São José do Rio', 'Colégio', 'Colégio marista visitado por um senador francês em 1915.']),
      sala('nunciatura', 'purple', ['Nunciatura apostólica de Brasil', 'Nunciatura', 'Sede del representante del papa en el país.'], ['Nunciatura apostólica do Brasil', 'Nunciatura', 'Sede do representante do papa no país.'], ['Nunciatura apostólica do Brasil', 'Nunciatura', 'Sede do representante do papa no país.']),
      sala('casa_provincial', 'teal', ['Casa provincial de Brasil Central', 'Casa provincial', 'Gobierno de la provincia marista del Centro.'], ['Casa provincial de Brasil Central', 'Casa provincial', 'Goberno da provincia marista do Centro.'], ['Casa provincial do Brasil Central', 'Casa provincial', 'Governo da província marista do Centro.']),
      sala('brasil_sur', 'emerald', ['Provincia de Brasil Sur', 'Brasil Sur', 'Donde trabajaban unos cien hermanos alemanes.'], ['Provincia de Brasil Sur', 'Brasil Sur', 'Onde traballaban uns cen irmáns alemáns.'], ['Província do Brasil Sul', 'Brasil Sul', 'Onde trabalhavam cerca de cem irmãos alemães.']),
      sala('mexico', 'orange', ['Legación de Francia en México', 'Legación', 'Representación diplomática francesa en México.'], ['Legación de Francia en México', 'Legación', 'Representación diplomática francesa en México.'], ['Legação de França no México', 'Legação', 'Representação diplomática francesa no México.']),
      sala('grugliasco', 'indigo', ['Casa general de Grugliasco', 'Grugliasco', 'Sede de los superiores del Instituto en Italia desde el exilio.'], ['Casa xeral de Grugliasco', 'Grugliasco', 'Sede dos superiores do Instituto en Italia desde o exilio.'], ['Casa geral de Grugliasco', 'Grugliasco', 'Sede dos superiores do Instituto em Itália desde o exílio.']),
      sala('paris', 'blue', ['Despachos oficiales de París', 'París', 'Donde se trató el caso de los insumisos en 1925.'], ['Despachos oficiais de París', 'París', 'Onde se tratou o caso dos insubmisos en 1925.'], ['Gabinetes oficiais de Paris', 'Paris', 'Onde se tratou o caso dos refratários em 1925.'])
    ],
    objetos: [
      objeto('casa_provincial', '✉️', ['Carta sin firma', 'Justificaba la insumisión ante las autoridades francesas.'], ['Carta sen sinatura', 'Xustificaba a insubmisión ante as autoridades francesas.'], ['Carta sem assinatura', 'Justificava a recusa ante as autoridades francesas.']),
      objeto('grugliasco', '📜', ['Decisión en tres puntos', 'No debatir en comunidad, dejar marchar, aconsejar quedarse.'], ['Decisión en tres puntos', 'Non debater en comunidade, deixar marchar, aconsellar quedar.'], ['Decisão em três pontos', 'Não debater em comunidade, deixar partir, aconselhar a ficar.']),
      objeto('paris', '📁', ['Informe de 1925', 'Relato de las entrevistas con militares y políticos.'], ['Informe de 1925', 'Relato das entrevistas con militares e políticos.'], ['Relatório de 1925', 'Relato das entrevistas com militares e políticos.']),
      objeto('mexico', '🛂', ['Dispensa militar', 'Liberó a un joven hermano de toda obligación militar en 1915.'], ['Dispensa militar', 'Liberou un mozo irmán de toda obriga militar en 1915.'], ['Dispensa militar', 'Libertou um jovem irmão de qualquer obrigação militar em 1915.'])
    ],
    personajes: [
      // SUPOSICIÓN HISTÓRICA: Lanfrey no dice que Marie-Nicet estuviera en el consulado cuando el cónsul habló.
      pers('MN', 'consulado', 'V', '🧑‍🏫', ['Hermano Marie-Nicet', 'Hermano insumiso', 'No respondió a la movilización y ya nunca pudo volver a su país.'], ['Irmán Marie-Nicet', 'Irmán insubmiso', 'Non respondeu á mobilización e xa nunca puido volver ao seu país.'], ['Irmão Marie-Nicet', 'Irmão refratário', 'Não respondeu à mobilização e nunca mais pôde voltar ao seu país.']),
      pers('CR', 'consulado', 'M', '🎩', ['Cónsul de Río', 'Cónsul de Francia', 'Franco y lúcido, no podía decir «quedaos», pero lo dio a entender.'], ['Cónsul de Río', 'Cónsul de Francia', 'Franco e lúcido, non podía dicir «quedade», pero deuno a entender.'], ['Cônsul do Rio', 'Cônsul de França', 'Franco e lúcido, não podia dizer «ficai», mas deu-o a entender.']),
      pers('BA', 'colegio', '', '🧔', ['Senador Baudin', 'Senador en misión', 'Abandonar aquellas obras que honraban a Francia le parecía «un crimen o una gran estupidez».'], ['Senador Baudin', 'Senador en misión', 'Abandonar aquelas obras que honraban a Francia parecíalle «un crime ou unha gran estupidez».'], ['Senador Baudin', 'Senador em missão', 'Abandonar aquelas obras que honravam a França parecia-lhe «um crime ou uma grande estupidez».']),
      pers('NU', 'nunciatura', '', '🙏', ['Nuncio apostólico', 'Representante del papa', 'Le parecía ilógico volver a escondidas a un país que había rechazado sus servicios.'], ['Núncio apostólico', 'Representante do papa', 'Parecíalle ilóxico volver ás agachadas a un país que rexeitara os seus servizos.'], ['Núncio apostólico', 'Representante do papa', 'Parecia-lhe ilógico voltar às escondidas a um país que tinha recusado os seus serviços.']),
      // SUPOSICIÓN HISTÓRICA: Lanfrey no da el nombre del provincial que escribió la carta.
      pers('PV', 'casa_provincial', '', '🧑‍💼', ['Hermano provincial', 'Provincial del Centro', 'Escribió a las autoridades francesas para justificar a sus hermanos.'], ['Irmán provincial', 'Provincial do Centro', 'Escribiu ás autoridades francesas para xustificar os seus irmáns.'], ['Irmão provincial', 'Provincial do Centro', 'Escreveu às autoridades francesas para justificar os seus irmãos.']),
      // SUPOSICIÓN HISTÓRICA: personaje genérico.
      pers('HA', 'brasil_sur', '', '🧑', ['Hermano alemán', 'Uno de los cien de la provincia', 'Como sus compatriotas, no tenía que volver a Europa a luchar.'], ['Irmán alemán', 'Un dos cen da provincia', 'Coma os seus compatriotas, non tiña que volver a Europa a loitar.'], ['Irmão alemão', 'Um dos cem da província', 'Como os seus compatriotas, não tinha de voltar à Europa para combater.']),
      pers('LE', 'mexico', '', '🧒', ['Hermano Léonida (François Garrigue)', 'Joven hermano expatriado', 'Partió en 1902, antes de la edad militar, y fue dispensado de toda obligación en 1915.'], ['Irmán Léonida (François Garrigue)', 'Mozo irmán expatriado', 'Partiu en 1902, antes da idade militar, e foi dispensado de toda obriga en 1915.'], ['Irmão Léonida (François Garrigue)', 'Jovem irmão expatriado', 'Partiu em 1902, antes da idade militar, e foi dispensado de qualquer obrigação em 1915.']),
      pers('SR', 'grugliasco', '', '👴', ['Hermano Stratonique', 'Superior general', 'Pidió al ministro de la guerra dispensar a los hermanos declarados inútiles.'], ['Irmán Stratonique', 'Superior xeral', 'Pediulle ao ministro da guerra dispensar os irmáns declarados inútiles.'], ['Irmão Stratonique', 'Superior-geral', 'Pediu ao ministro da guerra que dispensasse os irmãos declarados inaptos.']),
      pers('JP', 'paris', '', '📋', ['Hermano Joseph Prosper', 'Enviado de los superiores', 'En 1925 se entrevistó con militares y hombres políticos por el caso de los insumisos.'], ['Irmán Joseph Prosper', 'Enviado dos superiores', 'En 1925 entrevistouse con militares e homes políticos polo caso dos insubmisos.'], ['Irmão Joseph Prosper', 'Enviado dos superiores', 'Em 1925 entrevistou-se com militares e políticos por causa dos refratários.'])
    ],
    pistas: [
      pista('La movilización del 1 de agosto de 1914 afectaba a todos los varones franceses hasta los 48 años.', 'A mobilización do 1 de agosto de 1914 afectaba a todos os homes franceses ata os 48 anos.', 'A mobilização de 1 de agosto de 1914 abrangia todos os homens franceses até aos 48 anos.', 'MN'),
      pista('En abril y mayo de 1915, un senador francés visitó el colegio marista de San José de Río.', 'En abril e maio de 1915, un senador francés visitou o colexio marista de San Xosé de Río.', 'Em abril e maio de 1915, um senador francês visitou o colégio marista de São José do Rio.', 'BA'),
      pista('Los provinciales del Centro consultaron al representante del papa en Brasil.', 'Os provinciais do Centro consultaron o representante do papa no Brasil.', 'Os provinciais do Centro consultaram o representante do papa no Brasil.', 'NU,PV'),
      pista('Los superiores pidieron abstenerse de debatir en comunidad esta cuestión candente.', 'Os superiores pediron absterse de debater en comunidade esta cuestión candente.', 'Os superiores pediram que não se debatesse em comunidade esta questão escaldante.', 'SR'),
      pista('Al empezar la guerra, de los 140 hermanos alemanes en misiones, 100 estaban en Brasil Sur.', 'Ao comezar a guerra, dos 140 irmáns alemáns en misións, 100 estaban en Brasil Sur.', 'No início da guerra, dos 140 irmãos alemães nas missões, 100 estavam no Brasil Sul.', 'HA'),
      pista('Los jóvenes que se marchaban al extranjero antes de ser llamados a filas quedaban dispensados si no volvían en diez años.', 'Os mozos que marchaban ao estranxeiro antes de ser chamados a filas quedaban dispensados se non volvían en dez anos.', 'Os jovens que partiam para o estrangeiro antes de serem chamados às fileiras ficavam dispensados se não voltassem durante dez anos.', 'LE'),
      pista('La carta del provincial no iba firmada y, por tanto, carecía de todo valor jurídico.', 'A carta do provincial non ía asinada e, polo tanto, carecía de todo valor xurídico.', 'A carta do provincial não estava assinada e, por isso, não tinha qualquer valor jurídico.', 'PV,JP')
    ]
  }
];
