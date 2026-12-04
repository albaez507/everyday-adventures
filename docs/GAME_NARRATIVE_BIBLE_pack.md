# Everyday Adventures
## Game & Narrative Bible — v0.5.1 / borrador de diseño
**Fecha:** 4 de diciembre de 2026 · Proyecto personal de RPG de inmersión en holandés  
**Base:** prototipo HTML v0.4.3 · Idioma del mundo: neerlandés (NL) · Ayuda: inglés (EN)

> Una aventura cotidiana en un pueblo donde todos hablan holandés. El jugador aprende porque quiere hacer cosas, ayudar a las personas y vivir aventuras con Pikachu, no porque el juego le presente un examen.

## 1. Identidad y decisiones de diseño
El prototipo validó la legibilidad del mapa, el panel lateral, las misiones guiadas por mamá y la libertad de Pikachu en el patio. La dirección elegida es recuperar esa aventura familiar y añadir profundidad al diálogo, en vez de convertir el juego en un simulador de mantenimiento de necesidades.

**Canon del prototipo:** la casa, el patio, el pueblo, el supermercado, el lago y el bosque. Mamá inicia las aventuras. Pikachu juega libremente y solo acompaña al jugador cuando corresponde a la historia. El primer capítulo incluye compras, alimentación de Pikachu y ayuda al guardabosques; el segundo, la búsqueda de Pikachu. El jugador comienza con 10 euros.

**Propuestas de esta revisión:** guiones ampliados, detalles de personalidad, humor recurrente sobre el tren, conversación ambiental, dos modalidades de pago válidas y un pequeño misterio resuelto con la aparición de una mariposa. Estos detalles no están todavía implementados ni son canon definitivo; se incorporan para revisión y validación.

| Pilar | Regla |
|---|---|
| Aventura primero | Las misiones nacen de necesidades y deseos de personajes, no de una lista de ejercicios. |
| Mundo familiar | Las ubicaciones y personajes se repiten; sus conversaciones cambian según la historia. |
| Libertad expresiva | El jugador puede aceptar, preguntar, bromear o equivocarse. La trama principal conserva su dirección. |
| Aprendizaje contextual | El neerlandés sirve para comprender, decidir y actuar. La ayuda en inglés está a un botón. |
| Interfaz compacta | Mantener el estilo de v0.4.2–4.3: mapa protagonista, panel lateral visible, diálogo legible sin huecos enormes. |
| Pikachu autónomo | El compañero no es una barra de necesidades que obliga al jugador a detenerse; su relación se expresa narrativamente. |
| Economía comprensible | Comprar y recibir recompensas tiene consecuencias reales en inventario y saldo. |

**No es prioritario:** batallas completas, evoluciones, captura de cientos de Pokémon, supervivencia, ciclo de hambre constante, mundo abierto masivo ni voz generada por IA. Tampoco es necesario abandonar HTML para validar estos capítulos.

## 2. El mundo y sus reglas
El pueblo es pequeño y seguro, con un ritmo tranquilo. Su nombre queda abierto. La historia comienza en el exterior de casa, por la mañana; no hace falta una cinemática de presentación. El jugador conoce a mamá y a Pikachu desde el inicio. Los demás personajes son vecinos o trabajadores, no obstáculos pedagógicos.

| Lugar | Función narrativa | Lenguaje recurrente |
|---|---|---|
| Casa | Encargos, descanso, regreso y conversación familiar | begroeten, vragen, vertellen, helpen |
| Patio | Pikachu libre, alimento, cariño | spelen, honger, eten, komen |
| Supermercado | Decisiones físicas: buscar, seleccionar, contar, pagar | producten, hoeveelheden, prijzen, waar |
| Camino del pueblo | Vecinos, saludos, instrucciones | links, rechts, verderop, gezien |
| Lago y bosque | Pequeños descubrimientos, favores y misterio | bij, naast, kwijt, vinden, terugbrengen |
| Estación | Referencia cómica en estos capítulos, no ubicación implementada | trein, station; futura expansión |

### Bucle de juego
1. Un personaje plantea una situación con motivo narrativo.
2. El jugador comprende, pregunta o consulta ayuda lingüística.
3. Camina, selecciona objetos o conversa con alguien.
4. El mundo reacciona y la misión se completa mediante acciones verificadas.
5. El jugador regresa y cuenta qué ocurrió; se abre el siguiente acontecimiento.

No se debe abrir un diálogo automáticamente solo porque el jugador camina al lado de alguien; la interacción E mantiene el control. Los NPC pueden responder fuera del paso de misión actual, con frases ambientales que no alteran el estado.

## 3. Biblia de personajes
Los nombres de oficio se conservan como etiquetas del prototipo. No se asignan nombres propios nuevos sin validación del autor.

### Mama — `mama`
- **Rol:** figura familiar, motor de los dos primeros capítulos, punto de retorno emocional.
- **Deseo:** que su hijo sea responsable, disfrute del día y cuide a Pikachu. Tiene tareas domésticas propias.
- **Personalidad:** cálida, práctica, un poco firme. Si el jugador dice que se va al tren, puede bromear o regañarle sin humillarle. No habla como una profesora.
- **Voz:** `je/jij`, frases breves, preguntas reales; `Kom op`, `Goed zo`, `Tot straks`, `Doe eerst…`. Cuando se preocupa, baja el humor.
- **Relación:** el jugador es alguien de confianza; Pikachu forma parte de la familia. Recuerda hechos anteriores solo si ocurrieron.
- **Guion interpretativo:** alegría al saludar → petición concreta → reacción a la respuesta → confirmación de la lista; en C2 preocupación → pista → alivio al regreso. Pausas naturales y sonrisa discreta.
- **Límite:** no repetir la misma orden indefinidamente, no declarar mala una pregunta razonable, no inventar consecuencias que contradigan inventario o posición.

### Pikachu — `pikachu`
- **Rol:** compañero, fuente de ternura y aventura. No es una mascota de mantenimiento obligatorio.
- **Deseo:** jugar, comer algo rico y explorar cuando algo despierta su curiosidad.
- **Personalidad:** curioso, alegre, independiente, confiado con el jugador.
- **Voz y animación:** `Pika…`, `Pika!`, `Pika-pika!`; expresar acciones con orientación, pequeños saltos, mirar objetos, dormir y caminar. El narrador describe lo que ocurre en holandés. No poner frases humanas completas en boca de Pikachu.
- **Guion interpretativo:** C1 juega en el patio, se acerca a la mochila, acepta una manzana; C2 sale tras una mariposa, se alegra del encuentro y vuelve caminando con el jugador.
- **Estado:** libre en el patio, ausente, encontrado, acompañando, de regreso. La posición narrativa prevalece sobre cualquier animación ambiental. La barra de vínculo es informativa, no una penalización diaria.

### Winkelmedewerker — `employee`
- **Rol:** empleado de tienda; conoce la ubicación de los productos, no completa compras por el jugador.
- **Personalidad:** servicial, tranquilo, acostumbrado a preguntas. Responde a lo que se pregunta, aunque no sea parte del encargo.
- **Voz:** cordial, directa, con expresiones como `Kan ik je helpen?`, `naast`, `in het koelvak`, `Vraag het gerust`. El jugador puede dirigirse a él con `u`.
- **Guion interpretativo:** saluda → orienta → confirma que la persona entendió solo cuando es necesario. Si hay un producto o cantidad incorrectos, ofrece una pista contextual sin moverlo a la cesta.
- **Límite:** no bloquear a quien prefiera mirar por su cuenta; no convertir el supermercado en un interrogatorio.

### Kassamedewerker — `cashier`
- **Rol:** cierre de compra y práctica de precios/pago.
- **Personalidad:** amable, eficiente, humor seco. No necesita saber quién es Pikachu.
- **Voz:** fórmulas típicas de comercio: `Dat is samen…`, `Wil je pinnen?`, `Wil je het bonnetje?`, `Fijne dag!`.
- **Guion interpretativo:** verifica compra → pregunta pago → confirma transacción → ofrece recibo → despedida. Puede reír ante una respuesta absurda y pedir una aclaración.
- **Límite:** no rechazar efectivo por ser distinto de la respuesta prevista; en este prototipo ambas modalidades usan un único saldo abstracto. No cobrar dos veces.

### Boswachter — `ranger`
- **Rol:** guardabosques, vínculo entre comunidad y naturaleza; primera aventura fuera del recado familiar.
- **Personalidad:** observador, paciente, agradecido. Guarda un cuaderno donde registra Pokémon vistos junto al lago (detalle propuesto).
- **Voz:** concreta, especialmente en direcciones; `Ik ben mijn tas kwijt`, `ten oosten van`, `rechts van`, `Bedankt`.
- **Guion interpretativo:** pide ayuda con una razón → ofrece ubicación → aclara una confusión → reconoce el esfuerzo → agradece y recompensa. No debe sonar autoritario ni infantilizar al jugador.
- **Potencial futuro:** ayudar a identificar huellas, animales o lugares; no es necesario construir esas mecánicas todavía.

### Buurvrouw — `neighbor`
- **Rol:** vecina recurrente que conoce el pueblo y sus pequeños acontecimientos.
- **Personalidad:** sociable, observadora y un poco conversadora; responde con calidez al jugador preocupado.
- **Voz:** saludos, preguntas naturales, pasado sencillo: `Ik heb hem gezien`, `Hij liep…`, `Wat kijk je bezorgd`.
- **Guion interpretativo:** saluda → escucha el problema → cuenta lo que vio → describe la ubicación → pide que le avisen cuando encuentren a Pikachu.
- **Límite:** sabe lo que vio, no toda la historia; no anticipar datos que el jugador aún no debería conocer.

### Jugador — `player`
- **Rol:** protagonista sin nombre o apariencia fijados; vive con mamá y conoce a Pikachu.
- **Personalidad:** se define mediante elecciones; puede ser responsable, bromista, curioso o algo distraído.
- **Voz:** neerlandés A1–A2, con respuestas cortas y naturales; no obligar a que siempre sea sumiso o responda como alumno. No crear un historial de personalidad rígido todavía.

### Narrador y lista de compras — `narrator`, `list`
No son NPC humanos. El narrador describe acciones observables (no pensamientos inventados del jugador), y la lista recuerda instrucciones concretas. Ambos usan frases breves, sin invadir el diálogo. El nombre del interlocutor debe distinguirlos claramente.

## 4. Sistema de diálogo y aprendizaje
### Escribir para una persona, no para un examen
Cada conversación tiene un objetivo narrativo, intención del personaje y al menos una posibilidad de expresión cuando sea apropiado. Los tipos de respuesta son:

| Tipo | Tratamiento |
|---|---|
| `natural` | Respuesta válida que hace avanzar o cierra la conversación. |
| `curious` | Pregunta, observación o petición de aclaración válida; no cuenta como error. |
| `playful` | Broma, preferencia o evasión; respuesta personalizada del NPC, sin penalizar automáticamente la comprensión. |
| `misunderstanding` | Contradice una pista factual; reformular y pedir aclaración, sin un mensaje genérico de fallo. |
| Acción de mundo incorrecta | Producto o cantidad incompatibles con la misión, ubicación equivocada; pista contextual, no se modifica el estado. |

Una broma sobre el tren no demuestra por sí misma que el jugador no entienda holandés. Registrar elección narrativa por separado de comprensión. Un acierto por selección múltiple tampoco demuestra dominio del idioma.

### Ayuda lingüística y progreso
- Mostrar NL por defecto. T abre la traducción EN de la frase activa; V muestra vocabulario contextual. Incluir traducción de las opciones en el panel de ayuda cuando el jugador la solicite, no siempre.
- Al cambiar de nodo se actualiza la ayuda; nunca mostrar traducción del nodo anterior. Cerrar el panel sin mover las opciones. Mantener el estilo compacto de v0.4.2–4.3.
- Vocabulario de cada escena: artículo cuando proceda, infinitivo de verbo, traducción EN y frase contextual. El JSON contiene un banco por escena; el agente debe seleccionar términos relevantes para el nodo activo.
- Evidencia de comprensión: instrucciones realmente ejecutadas (cantidad, lugar, objeto), resolución con o sin ayuda y reparaciones de malentendidos. Guardar evento de ayuda, intentos, solución y contexto. No contar cada frase de cortesía como un logro.
- Repetición con variación: C1 derecha del lago y C2 izquierda; C1 `gevonden` y C2 `gezien`; C1 petición presente y C2 relato en pasado. La historia es el contexto de recuperación, no una lista de palabras.
- Mantener nivel A1–A2 como objetivo de diseño, no afirmar certificación. Expresiones más largas como `ten oosten van` llevan pista sencilla (`rechts van het meer`). Una revisión posterior con un hablante nativo puede pulir naturalidad y dificultad.

## 5. Estructura de capítulos
### Capítulo 1 — Een dag met Pikachu
**Tema:** responsabilidad, pequeños favores y descubrimiento de la comunidad. **Inicio:** 09:00, casa, 10 euros, Pikachu libre. **Final:** compras entregadas, Pikachu alimentado, guardabosques ayudado. Duración objetivo por validar: 10–20 minutos.

| Paso | Situación | Resultado verificable |
|---|---|---|
| 0 | Mamá da encargo | Lista recibida |
| 1 | Leche | 1 pak melk en cesta |
| 2 | Pan | 1 bruinbrood en cesta |
| 3 | Fruta | 3 appels en cesta |
| 4 | Caja | Pago 5,05 €, saldo 4,95 €, compra en mochila |
| 5 | Pikachu | 1 manzana consumida, vínculo +2 |
| 6 | Guardabosques | Pista de la bolsa |
| 7 | Buscar bolsa | `tas` en mochila |
| 8 | Devolver bolsa | `tas` retirada, +2 €, vínculo +1 (regla actual) |
| 9 | Regreso | Entregar leche, pan y dos manzanas; saldo 6,95 € |

El vínculo +1 por ayudar al guardabosques se conserva por compatibilidad con el prototipo, aunque puede reconsiderarse: Pikachu no estuvo presente durante el favor. El monedero usa céntimos enteros. Si se permite comprar libremente en otra versión, el cálculo y diálogo de caja serán dinámicos.

### Capítulo 2 — Waar is Pikachu?
**Tema:** curiosidad, preocupación y reencuentro. **Inicio:** mañana siguiente, progreso anterior conservado, patio sin Pikachu. **Final:** compañero encontrado y a salvo en casa. Duración objetivo por validar: 5–10 minutos.

| Paso | Situación | Resultado verificable |
|---|---|---|
| 10 | Mamá descubre ausencia | Buscar a la vecina |
| 11 | Vecina da información | Pista: flores, izquierda del lago |
| 12 | Encontrar a Pikachu | Compañero sigue al jugador, vínculo +1 |
| 13 | Volver a casa | Completar capítulo; Pikachu libre en patio |

La búsqueda debe ser una aventura ligera, no una amenaza aterradora. Contraste espacial con el capítulo anterior: bolsa a la derecha, Pikachu a la izquierda. Los NPC conservan memoria de la historia: la vecina puede felicitar al jugador tras el rescate.

## 6. Guion completo, listo para revisión e implementación
Convención: cada escena identifica su paso original, condición de entrada, objetivo, efecto de cierre y vocabulario. Cada nodo tiene un identificador local y texto NL/EN. Las respuestas apuntan a otro nodo local. Las etiquetas de acción final son eventos propuestos para que el motor los traduzca a cambios de estado; no son código ejecutable. Los nodos de error de producto o alimentación se activan desde la acción de mundo correspondiente, no necesariamente desde el diálogo inicial.


### C1_01 — Una petición de mamá
**Personaje:** `mama` · **Lugar:** Casa / patio · **Paso v0.4.3:** 0  
**Objetivo:** Aceptar el encargo y conocer la lista.  
**Entrada:** `chapter==1; step==0`  
**Cierre:** Aceptar la lista; activar compras, sin modificar dinero.  
**Vocabulario:** boodschappen doen=to do the grocery shopping; nodig hebben=to need; eerst=first; meenemen=to take along

#### `start` — Mama
**NL:** Goedemorgen! Heb je lekker geslapen? Pikachu speelt al in de tuin. Wil je voor mij boodschappen doen?  
**EN:** Good morning! Did you sleep well? Pikachu is already playing in the garden. Would you do the grocery shopping for me?

- **Ja, wat hebben we nodig?** — Yes, what do we need? → `list` (natural)
- **Ik ga liever naar het station.** — I would rather go to the station. → `train` (playful)
- **Mag ik nog even slapen?** — Can I sleep a little longer? → `bed` (playful)

#### `train` — Mama
**NL:** Het station? Heb je soms een trein te halen? We hebben thuis bijna niets meer te eten. Kun je eerst boodschappen doen?  
**EN:** The station? Do you have a train to catch or something? We hardly have any food left at home. Can you do the shopping first?

- **Goed, eerst de boodschappen.** — All right, shopping first. → `list` (natural)
- **Wat moet ik dan kopen?** — What should I buy, then? → `list` (natural)

#### `bed` — Mama
**NL:** Nog langer slapen? Je bent net wakker! Doe eerst de boodschappen. Daarna mag je uitrusten.  
**EN:** Sleep even longer? You just woke up! Do the shopping first. Then you can rest.

- **Oké, geef me het lijstje maar.** — Okay, give me the list. → `list` (natural)
- **Is Pikachu ook moe?** — Is Pikachu tired too? → `pet` (curious)

#### `pet` — Mama
**NL:** Nee hoor, hij is al de hele ochtend buiten. Volgens mij heeft hij vooral honger.  
**EN:** Not at all, he has been outside all morning. I think he is mostly hungry.

- **Dan ga ik snel naar de winkel.** — Then I will hurry to the shop. → `list` (natural)

#### `list` — Mama
**NL:** Neem één pak melk, één bruinbrood en drie appels mee. Je hebt tien euro. Pikachu mag hier blijven spelen.  
**EN:** Bring one carton of milk, one loaf of brown bread and three apples. You have ten euros. Pikachu can stay here and play.

- **Komt goed, mam!** — I’ll take care of it, Mom! → `bye` (natural)
- **Drie appels? Voor wie zijn die?** — Three apples? Who are they for? → `apples` (curious)

#### `apples` — Mama
**NL:** Eén is voor Pikachu. De andere twee zijn voor ons. Vergeet ze niet!  
**EN:** One is for Pikachu. The other two are for us. Don’t forget them!

- **Begrepen!** — Got it! → `bye` (natural)

#### `bye` — Mama
**NL:** Dank je wel. Tot straks!  
**EN:** Thank you. See you later!

*Evento de salida:* `accept_shopping_list`.


### C1_02 — Encontrar la leche
**Personaje:** `employee` · **Lugar:** Supermercado, lácteos · **Paso v0.4.3:** 1  
**Objetivo:** Pedir ayuda, elegir 1 leche (1,35 €).  
**Entrada:** `step==1; shop; dairy`  
**Cierre:** Añadir 1 milk a la cesta; avanzar solo tras la acción.  
**Vocabulario:** het pak=carton; naast=next to; staan=to stand/be located; de melk=milk

#### `start` — Winkelmedewerker
**NL:** Goedemorgen! Kan ik je ergens mee helpen?  
**EN:** Good morning! Can I help you with anything?

- **Waar staat de melk?** — Where is the milk? → `milk` (natural)
- **Waar staat de yoghurt?** — Where is the yogurt? → `yogurt` (curious)
- **Nee, dank u. Ik kijk even rond.** — No, thank you. I will look around. → `look` (natural)

#### `yogurt` — Winkelmedewerker
**NL:** De yoghurt staat hier, naast de melk. Zoek je misschien melk voor thuis?  
**EN:** The yogurt is here, next to the milk. Are you perhaps looking for milk to take home?

- **Ja, één pak melk.** — Yes, one carton of milk. → `milk` (natural)
- **Ik kijk op mijn lijstje.** — I’ll check my list. → `look` (natural)

#### `milk` — Winkelmedewerker
**NL:** De melk staat in het koelvak, naast de yoghurt. Eén pak kost één euro vijfendertig.  
**EN:** The milk is in the refrigerated section, next to the yogurt. One carton costs one euro thirty-five.

*Evento de salida:* `open_product_selection`.

#### `look` — Winkelmedewerker
**NL:** Prima! Als je iets niet kunt vinden, vraag het gerust.  
**EN:** Great! If you cannot find something, feel free to ask.

*Evento de salida:* `open_product_selection`.


### C1_03 — Elegir pan
**Personaje:** `list` · **Lugar:** Supermercado, panadería · **Paso v0.4.3:** 2  
**Objetivo:** Distinguir bruinbrood y witbrood; elegir 1 (2,20 €).  
**Entrada:** `step==2; shop`  
**Cierre:** Añadir 1 brown a cesta.  
**Vocabulario:** het bruinbrood=brown bread; het witbrood=white bread; geen=no/not any; liever=rather

#### `start` — Boodschappenlijst
**NL:** Eén bruinbrood. Geen witbrood, alsjeblieft.  
**EN:** One loaf of brown bread. No white bread, please.

*Evento de salida:* `open_product_selection`.

#### `wrong_product` — Winkelmedewerker
**NL:** Dat is witbrood. Op je lijstje staat bruinbrood. Kijk eens naar het donkere brood.  
**EN:** That is white bread. Your list says brown bread. Have a look at the darker bread.

*Evento de salida:* `retry_product`.

#### `wrong_quantity` — Winkelmedewerker
**NL:** Heb je meer dan één brood nodig? Op je lijstje staat er maar één.  
**EN:** Do you need more than one loaf? Your list only says one.

*Evento de salida:* `retry_product`.


### C1_04 — Comprar fruta
**Personaje:** `list` · **Lugar:** Supermercado, fruta · **Paso v0.4.3:** 3  
**Objetivo:** Elegir 3 manzanas (0,50 € cada una).  
**Entrada:** `step==3; shop`  
**Cierre:** Añadir 3 apple a cesta.  
**Vocabulario:** de appel=apple; de banaan=banana; de peer=pear; liggen=to be located; drie=three

#### `start` — Boodschappenlijst
**NL:** Drie appels. Ze liggen naast de bananen. Eén appel is voor Pikachu.  
**EN:** Three apples. They are next to the bananas. One apple is for Pikachu.

*Evento de salida:* `open_product_selection`.

#### `wrong_product` — Winkelmedewerker
**NL:** Dat is ander fruit. Zoek de appels, naast de bananen.  
**EN:** That is a different kind of fruit. Look for the apples, next to the bananas.

*Evento de salida:* `retry_product`.

#### `wrong_quantity` — Winkelmedewerker
**NL:** Tel ze nog eens. Hoeveel appels staan er op je lijstje?  
**EN:** Count them again. How many apples are on your list?

*Evento de salida:* `retry_product`.


### C1_05 — Pagar en caja
**Personaje:** `cashier` · **Lugar:** Supermercado, caja · **Paso v0.4.3:** 4  
**Objetivo:** Comprender precio y modo de pago; recoger compras.  
**Entrada:** `step==4; cart == {milk:1,brown:1,apple:3}`  
**Cierre:** Cobrar 505 céntimos exactamente una vez; mover cesta a mochila.  
**Vocabulario:** samen=in total; betalen=to pay; pinnen=to pay by debit card; contant=cash; het bonnetje=receipt

#### `start` — Kassamedewerker
**NL:** Hallo! Dat is samen vijf euro en vijf cent. Wil je pinnen of contant betalen?  
**EN:** Hello! That is five euros and five cents in total. Would you like to pay by card or in cash?

- **Ik wil graag pinnen.** — I would like to pay by card. → `card` (natural)
- **Contant, graag.** — In cash, please. → `cash` (natural)
- **Kan ik met drie appels betalen?** — Can I pay with three apples? → `joke` (playful)

#### `joke` — Kassamedewerker
**NL:** Haha, die appels moet je juist afrekenen! Heb je een pinpas of contant geld?  
**EN:** Haha, those apples are what you need to pay for! Do you have a debit card or cash?

- **Met mijn pinpas, graag.** — With my debit card, please. → `card` (natural)
- **Ik betaal contant.** — I will pay in cash. → `cash` (natural)

#### `card` — Kassamedewerker
**NL:** Houd je pas tegen het apparaat. Gelukt! Wil je het bonnetje?  
**EN:** Hold your card against the terminal. It worked! Would you like the receipt?

- **Ja, graag.** — Yes, please. → `receipt` (natural)
- **Nee, dank u.** — No, thank you. → `bye` (natural)

#### `cash` — Kassamedewerker
**NL:** Van tien euro krijg je vier euro vijfennegentig terug. Wil je het bonnetje?  
**EN:** Out of ten euros you get four euros and ninety-five cents back. Would you like the receipt?

- **Ja, graag.** — Yes, please. → `receipt` (natural)
- **Nee, dank u.** — No, thank you. → `bye` (natural)

#### `receipt` — Kassamedewerker
**NL:** Hier is je bonnetje. Fijne dag!  
**EN:** Here is your receipt. Have a nice day!

*Evento de salida:* `pay_and_exit_enabled`.

#### `bye` — Kassamedewerker
**NL:** Geen probleem. Fijne dag!  
**EN:** No problem. Have a nice day!

*Evento de salida:* `pay_and_exit_enabled`.


### C1_06 — Una manzana para Pikachu
**Personaje:** `pikachu` · **Lugar:** Patio · **Paso v0.4.3:** 5  
**Objetivo:** Entender una necesidad y ofrecer 1 manzana.  
**Entrada:** `step==5; paid; bag.apple>=1`  
**Cierre:** Consumir 1 apple; fed=true; bond+2.  
**Vocabulario:** honger hebben=to be hungry; geven=to give; het eten=food; spelen=to play

#### `start` — Narrador
**NL:** Pikachu komt naar je toe. Hij kijkt naar je tas en ruikt de appels.  
**EN:** Pikachu comes toward you. He looks at your bag and smells the apples.

- **Heb je honger, Pikachu?** — Are you hungry, Pikachu? → `hungry` (natural)
- **Wil je spelen?** — Do you want to play? → `play` (curious)

#### `play` — Pikachu
**NL:** Pika…  
**EN:** Pika…

- **Eerst iets eten?** — Something to eat first? → `hungry` (natural)

#### `hungry` — Narrador
**NL:** Pikachu knikt en wijst naar de appels. Geef hem iets te eten.  
**EN:** Pikachu nods and points toward the apples. Give him something to eat.

*Evento de salida:* `open_feed_selection`.

#### `wrong_food` — Narrador
**NL:** Pikachu snuffelt aan het brood, maar kijkt weer naar de appels.  
**EN:** Pikachu sniffs the bread, but looks at the apples again.

*Evento de salida:* `retry_feed`.

#### `fed` — Pikachu
**NL:** Pika-pika!  
**EN:** Pika-pika!

*Evento de salida:* `finish_feed`.


### C1_07 — El guardabosques y la bolsa
**Personaje:** `ranger` · **Lugar:** Bosque, cerca del lago · **Paso v0.4.3:** 6  
**Objetivo:** Aceptar petición y entender ubicación.  
**Entrada:** `step==6; fed`  
**Cierre:** Activar búsqueda; marcar pista en diario.  
**Vocabulario:** kwijt zijn=to have lost; de tas=bag; ten oosten van=east of; de boom=tree

#### `start` — Boswachter
**NL:** Hé! Heb je even tijd? Ik ben mijn tas kwijt. Ik had hem net nog bij de grote boom.  
**EN:** Hey! Do you have a moment? I lost my bag. I had it just now by the big tree.

- **Ik kan hem wel zoeken.** — I can look for it. → `clue` (natural)
- **Wat zit er in de tas?** — What is in the bag? → `contents` (curious)
- **Ik ga liever naar huis.** — I would rather go home. → `reluctant` (playful)

#### `contents` — Boswachter
**NL:** Mijn brood en mijn schrift. Zonder mijn schrift kan ik mijn werk niet afmaken.  
**EN:** My bread and my notebook. Without my notebook I cannot finish my work.

- **Dan help ik je.** — Then I will help you. → `clue` (natural)

#### `reluctant` — Boswachter
**NL:** Dat begrijp ik. Het is niet ver. Als je toch langs het meer loopt, wil je dan even kijken?  
**EN:** I understand. It is not far. If you are walking past the lake anyway, could you take a quick look?

- **Goed, waar moet ik zoeken?** — All right, where should I look? → `clue` (natural)

#### `clue` — Boswachter
**NL:** Bij de grote boom, ten oosten van het meer. Dat is rechts van het meer.  
**EN:** By the big tree, east of the lake. That is to the right of the lake.

- **Rechts van het meer, begrepen.** — To the right of the lake, got it. → `bye` (natural)
- **Links van het meer?** — To the left of the lake? → `repair` (misunderstanding)

#### `repair` — Boswachter
**NL:** Nee, rechts. Als je op je kaart kijkt, is dat het oosten.  
**EN:** No, right. If you look at your map, that is east.

- **Ah, rechts!** — Ah, right! → `bye` (natural)

#### `bye` — Boswachter
**NL:** Bedankt. Ik wacht hier op je.  
**EN:** Thanks. I will wait here for you.

*Evento de salida:* `start_bag_search`.


### C1_08 — Encontrar la bolsa
**Personaje:** `narrator` · **Lugar:** Árbol grande al este del lago · **Paso v0.4.3:** 7  
**Objetivo:** Localizar la bolsa mediante una instrucción.  
**Entrada:** `step==7; at bag`  
**Cierre:** Añadir tas a mochila; activar devolución.  
**Vocabulario:** bij=near; gevonden=found; terugbrengen=to bring back

#### `start` — Narrador
**NL:** Onder de grote boom ligt een tas. Zou die van de boswachter zijn?  
**EN:** There is a bag under the big tree. Could it belong to the ranger?

- **Ik neem hem mee naar de boswachter.** — I will take it to the ranger. → `found` (natural)
- **Ik kijk of er een naam op staat.** — I will check whether there is a name on it. → `inspect` (curious)

#### `inspect` — Narrador
**NL:** Op de tas staat: Boswachter. Dit moet zijn tas zijn.  
**EN:** The bag says: Ranger. This must be his bag.

- **Ik breng hem terug.** — I will bring it back. → `found` (natural)

#### `found` — Narrador
**NL:** Je hebt de tas gevonden.  
**EN:** You found the bag.

*Evento de salida:* `pick_up_bag`.


### C1_09 — Devolver la bolsa
**Personaje:** `ranger` · **Lugar:** Bosque · **Paso v0.4.3:** 8  
**Objetivo:** Cerrar favor y recibir recompensa.  
**Entrada:** `step==8; bag.tas==1`  
**Cierre:** Quitar tas; +200 céntimos; bond+1 (comportamiento actual).  
**Vocabulario:** graag gedaan=you are welcome; de beloning=reward; helpen=to help

#### `start` — Boswachter
**NL:** Mijn tas! Waar heb je hem gevonden?  
**EN:** My bag! Where did you find it?

- **Bij de grote boom, rechts van het meer.** — By the big tree, to the right of the lake. → `thanks` (natural)
- **In de supermarkt.** — In the supermarket. → `repair` (misunderstanding)
- **Mag ik weten wat er in het schrift staat?** — May I know what is in the notebook? → `notes` (curious)

#### `repair` — Boswachter
**NL:** In de supermarkt? Gek, ik was vandaag alleen in het bos. Lag hij niet bij de grote boom?  
**EN:** In the supermarket? Strange, I was only in the woods today. Was it not by the big tree?

- **O ja, bij de boom!** — Oh yes, by the tree! → `thanks` (natural)

#### `notes` — Boswachter
**NL:** Ik schrijf op welke Pokémon ik bij het meer zie. Misschien laat ik je later eens meekijken.  
**EN:** I write down which Pokémon I see by the lake. Maybe I will let you have a look sometime.

- **Leuk! Hier is je tas.** — Nice! Here is your bag. → `thanks` (natural)

#### `thanks` — Boswachter
**NL:** Heel erg bedankt. Hier is twee euro voor je hulp.  
**EN:** Thank you very much. Here are two euros for your help.

- **Graag gedaan!** — You are welcome! → `bye` (natural)
- **Dank u wel!** — Thank you! → `bye` (natural)

#### `bye` — Boswachter
**NL:** Tot de volgende keer!  
**EN:** See you next time!

*Evento de salida:* `return_bag_reward`.


### C1_10 — Regreso a casa
**Personaje:** `mama` · **Lugar:** Casa · **Paso v0.4.3:** 9  
**Objetivo:** Contar lo realizado y entregar compras.  
**Entrada:** `step==9; fed; returned_bag`  
**Cierre:** Entregar leche, pan y dos manzanas; fin capítulo 1.  
**Vocabulario:** gedaan=done; gegeven=given; gevonden=found; geholpen=helped

#### `start` — Mama
**NL:** Daar ben je weer! Heb je alles gekocht? En heeft Pikachu gegeten?  
**EN:** There you are again! Did you buy everything? And has Pikachu eaten?

- **Ja, en ik heb de boswachter geholpen.** — Yes, and I helped the ranger. → `ranger` (natural)
- **Pikachu heeft een appel gekregen.** — Pikachu got an apple. → `apple` (natural)
- **Ik ben met de trein geweest.** — I went by train. → `train` (playful)

#### `train` — Mama
**NL:** Met de trein? En toch heb je melk, brood en appels bij je! Vertel eens: wat heb je echt gedaan?  
**EN:** By train? And yet you have milk, bread and apples with you! Tell me: what did you actually do?

- **Ik heb boodschappen gedaan.** — I did the shopping. → `apple` (natural)
- **Ik heb ook de boswachter geholpen.** — I also helped the ranger. → `ranger` (natural)

#### `ranger` — Mama
**NL:** Wat aardig van je! Wat was er gebeurd?  
**EN:** How kind of you! What happened?

- **Hij was zijn tas kwijt.** — He had lost his bag. → `apple` (natural)
- **Ik heb zijn tas gevonden.** — I found his bag. → `apple` (natural)

#### `apple` — Mama
**NL:** Goed zo. Dan zijn er nog twee appels voor ons. Zet de melk maar in de koelkast.  
**EN:** Well done. Then there are two apples left for us. Put the milk in the fridge.

- **Doe ik!** — I will! → `bye` (natural)

#### `bye` — Mama
**NL:** Dank je wel voor je hulp vandaag. Ga maar lekker uitrusten.  
**EN:** Thank you for your help today. Go and have a nice rest.

*Evento de salida:* `finish_chapter_1`.


### C2_01 — Pikachu no está
**Personaje:** `mama` · **Lugar:** Casa / patio · **Paso v0.4.3:** 10  
**Objetivo:** Descubrir ausencia y consultar a la vecina.  
**Entrada:** `chapter==2; step==10`  
**Cierre:** Activar búsqueda; Pikachu ausente del patio.  
**Vocabulario:** weg=gone; nergens=nowhere; gezien=seen; de buurvrouw=female neighbor

#### `start` — Mama
**NL:** Goedemorgen! Heb jij Pikachu gezien? Ik kan hem nergens in de tuin vinden.  
**EN:** Good morning! Have you seen Pikachu? I cannot find him anywhere in the garden.

- **Nee, is hij weg?** — No, is he gone? → `clue` (natural)
- **Misschien slaapt hij nog.** — Maybe he is still asleep. → `sleep` (curious)
- **Ik ga eerst brood kopen.** — I will buy bread first. → `bread` (playful)

#### `sleep` — Mama
**NL:** Ik heb op zijn favoriete plekje gekeken. Hij is daar niet. Misschien weet de buurvrouw iets.  
**EN:** I checked his favorite spot. He is not there. Maybe the neighbor knows something.

- **Ik ga het haar vragen.** — I will ask her. → `clue` (natural)

#### `bread` — Mama
**NL:** We hebben nog brood van gisteren. Pikachu vinden is nu belangrijker.  
**EN:** We still have bread from yesterday. Finding Pikachu is more important right now.

- **Je hebt gelijk.** — You are right. → `clue` (natural)

#### `clue` — Mama
**NL:** Vraag aan de buurvrouw of zij hem heeft gezien. Ze stond vanochtend buiten.  
**EN:** Ask the neighbor if she has seen him. She was outside this morning.

*Evento de salida:* `ask_neighbor`.


### C2_02 — La vecina vio algo
**Personaje:** `neighbor` · **Lugar:** Camino del pueblo · **Paso v0.4.3:** 11  
**Objetivo:** Preguntar en pasado y comprender orientación.  
**Entrada:** `step==11; near neighbor`  
**Cierre:** Activar pista: flores a la izquierda del lago.  
**Vocabulario:** vanochtend=this morning; lopen=to walk; links van=to the left of; de bloemen=flowers

#### `start` — Buurvrouw
**NL:** Goedemorgen! Wat kijk je bezorgd. Is er iets?  
**EN:** Good morning! You look worried. Is something wrong?

- **Heeft u Pikachu gezien?** — Have you seen Pikachu? → `seen` (natural)
- **Weet u waar de supermarkt is?** — Do you know where the supermarket is? → `shop` (playful)
- **Pikachu is niet in de tuin.** — Pikachu is not in the garden. → `seen` (natural)

#### `shop` — Buurvrouw
**NL:** Die is verderop, maar zoek je niet je kleine gele vriendje? Ik zag hem vanochtend.  
**EN:** It is further down the road, but aren’t you looking for your little yellow friend? I saw him this morning.

- **Waar heeft u hem gezien?** — Where did you see him? → `seen` (natural)

#### `seen` — Buurvrouw
**NL:** Ja, hij liep naar het meer. Hij rende achter een vlinder aan. Kijk bij de bloemen, links van het meer.  
**EN:** Yes, he walked toward the lake. He ran after a butterfly. Look by the flowers, to the left of the lake.

- **Bij de bloemen, links van het meer.** — By the flowers, to the left of the lake. → `bye` (natural)
- **Rechts van het meer?** — To the right of the lake? → `repair` (misunderstanding)
- **Was hij alleen?** — Was he alone? → `alone` (curious)

#### `alone` — Buurvrouw
**NL:** Ja, hij was alleen. Hij zag er vrolijk uit, hoor.  
**EN:** Yes, he was alone. He looked cheerful, though.

- **Dank u, ik ga kijken.** — Thank you, I will have a look. → `bye` (natural)

#### `repair` — Buurvrouw
**NL:** Nee, links. Aan de kant waar de bloemen groeien, niet bij de grote boom.  
**EN:** No, left. On the side where the flowers grow, not by the big tree.

- **Ah, bij de bloemen.** — Ah, by the flowers. → `bye` (natural)

#### `bye` — Buurvrouw
**NL:** Succes! Laat je het even weten als je hem gevonden hebt?  
**EN:** Good luck! Will you let me know when you have found him?

*Evento de salida:* `search_flowers`.


### C2_03 — Reencuentro junto al lago
**Personaje:** `pikachu` · **Lugar:** Flores, izquierda del lago · **Paso v0.4.3:** 12  
**Objetivo:** Encontrar al compañero e invitarlo a volver.  
**Entrada:** `step==12; near flowers`  
**Cierre:** petFollowing=true; bond+1; activar regreso.  
**Vocabulario:** daar ben je=there you are; meekomen=to come along; thuis=home; ongerust=worried

#### `start` — Narrador
**NL:** Tussen de bloemen hoor je iets ritselen. Pikachu springt tevoorschijn!  
**EN:** You hear something rustling among the flowers. Pikachu jumps out!

- **Daar ben je, Pikachu!** — There you are, Pikachu! → `pet` (natural)
- **Heb je een vlinder gezien?** — Did you see a butterfly? → `butterfly` (curious)

#### `butterfly` — Narrador
**NL:** Pikachu wijst naar een vlinder boven de bloemen en springt vrolijk op en neer.  
**EN:** Pikachu points to a butterfly above the flowers and jumps up and down happily.

- **Wat leuk! Maar mama wacht op ons.** — How nice! But Mom is waiting for us. → `pet` (natural)

#### `pet` — Pikachu
**NL:** Pika!  
**EN:** Pika!

- **Kom maar mee naar huis.** — Come home with me. → `follow` (natural)
- **Wil je hier blijven spelen?** — Do you want to stay here and play? → `stay` (curious)

#### `stay` — Narrador
**NL:** Pikachu kijkt nog even naar de bloemen. Dan komt hij naast je staan.  
**EN:** Pikachu looks at the flowers for a moment. Then he comes to stand beside you.

- **Kom, mama is ongerust.** — Come on, Mom is worried. → `follow` (natural)

#### `follow` — Narrador
**NL:** Pikachu loopt met je mee.  
**EN:** Pikachu walks along with you.

*Evento de salida:* `start_following`.


### C2_04 — De vuelta con mamá
**Personaje:** `mama` · **Lugar:** Casa · **Paso v0.4.3:** 13  
**Objetivo:** Narrar dónde estaba Pikachu y concluir capítulo.  
**Entrada:** `step==13; petFollowing; near home`  
**Cierre:** Terminar capítulo 2; Pikachu vuelve al patio.  
**Vocabulario:** jullie=you plural; weer=again; waar=where; de vlinder=butterfly

#### `start` — Mama
**NL:** Daar zijn jullie! Wat ben ik blij. Waar heb je Pikachu gevonden?  
**EN:** There you both are! I am so glad. Where did you find Pikachu?

- **Bij de bloemen, links van het meer.** — By the flowers, to the left of the lake. → `why` (natural)
- **Op het station.** — At the station. → `train` (playful)
- **Bij de grote boom.** — By the big tree. → `repair` (misunderstanding)

#### `train` — Mama
**NL:** Het station alweer? Volgens mij wil jij heel graag met de trein! Maar waar was Pikachu echt?  
**EN:** The station again? I think you really want to take the train! But where was Pikachu really?

- **Bij het meer.** — By the lake. → `why` (natural)

#### `repair` — Mama
**NL:** Bij de boom waar je gisteren de tas vond, of bij de bloemen aan de andere kant?  
**EN:** By the tree where you found the bag yesterday, or by the flowers on the other side?

- **Bij de bloemen, aan de linkerkant.** — By the flowers, on the left side. → `why` (natural)

#### `why` — Mama
**NL:** Wat deed hij daar helemaal alleen?  
**EN:** What was he doing there all by himself?

- **Hij rende achter een vlinder aan.** — He ran after a butterfly. → `bye` (natural)
- **Hij was aan het spelen.** — He was playing. → `bye` (natural)

#### `bye` — Mama
**NL:** Ach, nieuwsgierig als altijd. Fijn dat je weer thuis bent, Pikachu. En bedankt dat je hem hebt gezocht.  
**EN:** Oh, curious as always. I am glad you are home again, Pikachu. And thanks for looking for him.

*Evento de salida:* `finish_chapter_2`.


## 7. Diálogos ambientales y continuidad
Estas líneas son propuestas; no cambian de paso, no otorgan dinero ni crean puntos lingüísticos por repetición. Se pueden usar durante la exploración libre.

- **mama · c1 shopping active:** Heb je het lijstje nog? Neem je tijd, maar vergeet de appels niet. — *Do you still have the list? Take your time, but don’t forget the apples.*
- **mama · after chapter 2:** Laat Pikachu maar lekker in de tuin spelen. — *Let Pikachu enjoy playing in the garden.*
- **employee · shopping active; any shelf:** De zuivel staat links, het brood in het midden en het fruit rechts. — *The dairy is on the left, the bread in the middle and the fruit on the right.*
- **cashier · before basket complete:** Ben je al klaar met winkelen? Kijk nog even op je lijstje. — *Are you done shopping? Take another look at your list.*
- **cashier · after payment:** Alles betaald! De uitgang is daar beneden. — *Everything is paid for! The exit is down there.*
- **neighbor · chapter 1:** Goedemorgen! Wat een mooi weer vandaag, hè? — *Good morning! Lovely weather today, isn’t it?*
- **neighbor · after chapter 2:** Heb je hem gevonden? Wat fijn! Geef Pikachu maar een aai van mij. — *Did you find him? How lovely! Give Pikachu a little pet from me.*
- **ranger · before c1 bag quest:** Blijf op de paden bij het meer. Daar kun je mooi wandelen. — *Stay on the paths by the lake. It is nice to walk there.*
- **ranger · after bag returned:** Mijn schrift is weer terecht. Bedankt, hoor! — *My notebook is back where it belongs. Thanks again!*
- **pikachu · garden; before feeding:** Pikachu speelt in de tuin. Hij kijkt nieuwsgierig naar je. — *Pikachu is playing in the garden. He looks at you curiously.*
- **pikachu · garden; after feeding:** Pikachu ligt tevreden in het gras. — *Pikachu lies contentedly in the grass.*
- **pikachu · chapter 2; following:** Pikachu loopt vrolijk met je mee. — *Pikachu happily walks along with you.*

## 8. Arquitectura del siguiente prototipo (v0.5)
**Decisión propuesta:** seguir en HTML para validar guion, interfaz y reacciones; no migrar a Godot todavía. No introducir otra mecánica grande hasta que ambos capítulos funcionen con los nuevos diálogos.

### Separación de responsabilidades
- `dialogues_chapters_01_02.json`: 14 escenas, nodos NL/EN, opciones, tipos, eventos, vocabulario y líneas ambientales. Es contenido propuesto, separado del HTML.
- `DialogueController`: resuelve escena/nodo, muestra respuestas y ayudas, y envía el evento de salida al controlador de misiones.
- `QuestController`: controla las condiciones de entrada y salida, verifica acciones reales, aplica cambios una sola vez. Las cadenas `entry` y `completion` del JSON son especificaciones para el desarrollador, no expresiones a evaluar con `eval`.
- `WorldController`: mapa, NPC, productos, jardín, colisiones y seguimiento de Pikachu; ejecuta eventos autorizados.
- `LearningTracker`: guarda ayudas, reparaciones, acciones verificadas y elecciones narrativas por separado. Conservar lectura del registro actual mediante adaptador.
- `GameState`: capítulo, paso, saldo en céntimos, mochila, cesta, vínculo, ubicación/estado de Pikachu y flags de progreso. Guardado local puede añadirse después de validar la transición de estados.

El JSON acompaña esta biblia para facilitar la implementación. Un agente debe adaptar los eventos al HTML v0.4.3 y añadir controladores de producto/alimentación con callbacks para sus nodos alternativos. No sustituir simplemente `lessons` por este archivo: el esquema es diferente. Si se mantiene un HTML autónomo, incrustar los datos al empaquetar o servir desde localhost para evitar restricciones de `fetch` con `file://`.

### Criterios de aceptación antes de avanzar
| Prueba | Resultado esperado |
|---|---|
| Mamá: aceptar, mencionar tren, pedir dormir | Cada respuesta produce una reacción propia; todas las rutas escritas llevan al encargo. |
| Preguntar por yogur o inspeccionar bolsa | Exploración válida, no error lingüístico automático. |
| Seleccionar leche/pan/fruta equivocados | Pista contextual; cesta no alterada; reintento posible. |
| Pago con tarjeta/efectivo, con/sin recibo | Ambas opciones válidas, cargo de 5,05 € una sola vez. |
| Alimentar y devolver bolsa | Inventario coherente, saldo 6,95 € tras recompensa. |
| Buscar a Pikachu antes de hablar con la vecina | Sin completar el paso prematuramente; pista narrativa o interacción ambiental. |
| Diálogo ambiental antes/después de misión | No cambia el capítulo ni permite duplicar recompensas. |
| Ayuda NL/EN y vocabulario en ramas | Contenido correcto para cada nodo y controles compactos; sin saltos al abrir ayuda. |
| Final de capítulo 2 | Pikachu vuelve al patio, estado anterior conservado, misión completa. |
| Regresión de movimiento | Recorrer ambos capítulos desde el inicio, sin teletransportar al jugador. |

### Roadmap inmediato
1. Implementar los guiones en v0.5 sobre una copia de v0.4.3. Verificar todas las ramas y eventos, incluyendo los caminos que no son errores.
2. Jugar los capítulos y ajustar ritmo, longitud de frases y humor. Preferir cortar texto sobrante antes de añadir más misiones.
3. Validar aprendizaje con tres sesiones: primera con ayuda libre, segunda con variación de pistas y tercera con una situación cotidiana parecida fuera del juego. Medir acciones comprendidas, no solo respuestas marcadas.
4. Escribir capítulos 3–5 cuando este flujo esté validado. Posibles temas (no canon): entregar un paquete, preparar una celebración, tomar un tren por primera vez. El chiste del tren puede convertirse entonces en una recompensa narrativa.
5. Evaluar Godot cuando la arquitectura de datos, diálogo, navegación y misiones sea estable. Usar los recursos Gen 2, PokéAPI y SpriteCollab solo después de comprobar consistencia visual, procedencia y condiciones de uso.

## 9. Art Direction & Game Engine — recursos y estrategia de integración

### Dirección visual acordada
- Priorizar claridad del flow, narrativa, interacciones y formato de diálogo antes que fidelidad gráfica. El HTML v0.4.3 es la referencia de experiencia, no un diseño gráfico definitivo.
- Estética top-down retro inspirada en Pokémon Gold/Silver/Crystal; pixel art nítido, paleta coherente, escala consistente y personajes legibles. Mantener el panel derecho con el retrato animado del Pokémon, dinero, mochila, vínculo y progreso.
- Conservar el diálogo compacto de v0.4.2–4.3: ayuda NL→EN y vocabulario bajo demanda; no reservar un gran espacio vacío ni desplazar las respuestas al mostrar ayuda.
- Pikachu vive libremente en el patio; sus animaciones y movimientos deben expresar personalidad, no crear obligaciones de mantenimiento constante.

### Repositorios prioritarios seleccionados en la exploración previa
| Recurso | Enlace | Uso previsto |
|---|---|---|
| Pokémon Gen 2 Style Tilemap | https://github.com/nikouu/Pokemon-gen-2-style-tilemap | Base visual de pueblo, caminos, vegetación, edificios y exteriores. Revisar tamaños de tiles y cobertura de interiores. |
| PokéAPI Sprites | https://github.com/PokeAPI/sprites | Retratos y sprites originales, iconos y animaciones de combate. Priorizar Crystal para coherencia visual, Showdown como alternativa. |
| PMD SpriteCollab | https://github.com/PMDCollab/SpriteCollab — https://sprites.pmdcollab.org/ | Animaciones de compañeros para exploración, reposo y acciones. Revisar metadatos XML, tamaño, anclaje y animaciones disponibles por criatura. |

### Recursos complementarios considerados (no obligatorios)
| Recurso | Enlace | Uso previsto |
|---|---|---|
| Team Aqua's Asset Repo | https://github.com/TeamAquasHideout/Team-Aquas-Asset-Repo | Alternativa estilo GBA, escenarios y personajes. |
| Eevee Expo — Graphics | https://eeveeexpo.com/resources/categories/6/ | Tilesets de interiores, edificios y elementos personalizados. |
| Ekat's Public Gen 3 Tilesets | https://eeveeexpo.com/resources/621/ | Exteriores de estilo GBA. |
| Ekat's Tiny Interior Tilesets | https://eeveeexpo.com/resources/625/ | Interiores domésticos y comerciales. |
| Cozy Supermarket | https://coppercrumb.itch.io/cozy-supermarket | Referencia/pack de supermercado y alimentos. |
| Modern Supermarket & Mini-Mart | https://chuckyassets.itch.io/modern-supermarket-tileset | Alternativa de productos y estanterías. |
| Modern Supermarket RPG | https://bubbabba.itch.io/modern-supermarket | Otra alternativa para interiores comerciales. |
| PokeSprite | https://github.com/msikma/pokesprite | Iconos de objetos e inventario Pokémon. |
| Pokémon Godot Essentials | https://github.com/Kurokamori/Pokemon-Godot-Essentials | Referencia de arquitectura de fangames, no dependencia decidida. |
| PokeBuilder | https://github.com/Mu-L/PokeBuilder | Referencia para terrenos y tilesets en Godot. |
| RPG Language GB (repositorio privado propio) | https://github.com/albaez507/rpg-language-gb | Candidato de reutilización: Godot, GameData, GameState, mapas, misiones y paquetes visuales JSON. Requiere acceso autorizado. |

Los enlaces recogen los recursos considerados durante el diseño; no constituyen una auditoría actualizada de cada licencia, disponibilidad o compatibilidad. No descargar indiscriminadamente ni asumir permisos por estar en GitHub. Revisar licencia, atribución, procedencia de sprites individuales y derechos de Pokémon; mantener privado el prototipo personal y no publicar assets sin autorización.

### Estrategia de integración
1. Implementar primero el Narrative Engine v0.5 sobre una copia del HTML v0.4.3 y ejecutar las pruebas de aceptación. No reemplazar el flow validado para adaptar un pack gráfico.
2. Crear una prueba visual pequeña: casa, patio, un camino, mamá y Pikachu. Comparar Gen 2 con los sprites PMD a la misma escala antes de ampliar mapas. No mezclar paletas y resoluciones sin una adaptación deliberada.
3. Mantener assets externos separados del código y del contenido narrativo. Propuesta de carpetas: `assets/tilesets/`, `assets/characters/`, `assets/pokemon/`, `assets/items/`, `assets/audio/`; registrar fuente, licencia, autor y modificaciones por recurso en `assets/ASSET_SOURCES.md`.
4. Para PokéAPI, usar identificadores de criatura estables (Pikachu: 25). Ejemplo de sprite animado de Crystal ya considerado: `sprites/pokemon/versions/generation-ii/crystal/animated/25.gif`. Para animaciones PMD, mapear estados como idle, walk, sleep y acciones específicas a los sprites disponibles; no confundir un sprite de combate con uno de desplazamiento.
5. Mantener datos de diálogos, misiones, progreso y estado independientes del renderizador. Preferir assets locales y evitar dependencia de red durante la partida. Si el HTML se abre por `file://`, empaquetar los datos o servir mediante localhost según la arquitectura.
6. Evaluar Godot después de validar los dos capítulos ampliados. El proyecto privado `rpg-language-gb` utiliza Godot 4.7, viewport 480×360, filtrado nearest y carga JSON mediante GameData, según la inspección anterior. No se ha comprobado una migración directa ni que todos sus sistemas sean compatibles. Crear un proyecto separado o rama experimental; no modificar Het Water ni el RPG original sin autorización.

**Criterio de aceptación visual:** mejorar la apariencia sin alterar la claridad del mapa, el panel lateral, el diálogo compacto, las reacciones de personajes ni el progreso de misiones. El jugador debe poder completar ambos capítulos con o sin los assets definitivos.

## 10. Estado y fuentes internas
- Fuente de continuidad: `everyday_adventure_v4_3/index.html`, especialmente `goods`, `lessons`, `reactions`, `GameState` representado por `s`, `start`, `choose`, `take`, `feed`, `next` y renderizado de diálogos. Se inspeccionó el HTML local del prototipo para preparar esta ampliación.
- Propuestas nuevas: la personalidad detallada, frases completas, mariposa, cuaderno del guardabosques, efectivo y recibo, diálogo ambiental, esquema JSON y pruebas de aceptación. No representan funcionalidades ya implementadas.
- Verificación realizada: integridad estructural del JSON, identificadores únicos por escena, textos NL/EN presentes, destinos válidos y rutas acíclicas que alcanzan un evento terminal. Los guiones aún no se ejecutaron dentro del juego ni se sometieron a revisión lingüística nativa.
- Alcance legal: fangame personal no oficial. Mantener el prototipo privado y no asumir derechos de publicación o comercialización de los assets o personajes de Pokémon. Los gráficos no son necesarios para validar esta biblia.

**Regla de oro:** El jugador debe sentir que vive una aventura con gente que habla holandés, y no que está respondiendo preguntas para desbloquear la siguiente pantalla.
