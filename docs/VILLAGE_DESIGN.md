# Diseño del pueblo (propuesta v0.1)

Estado: **propuesta de diseño** para revisión del autor. La biblia v0.5.1 deja abierto el nombre del pueblo y pide no inventar nombres propios sin validación, así que aquí solo hay nombres de oficio y de lugar genéricos (`Winkel`, `Station`, `Bakkerij`...). Nada de lo marcado "futuro" está implementado.

## 1. Principios

1. **Un pueblo neerlandés pequeño y creíble**: todo está a pocos pasos y cada edificio existe por una razón cotidiana (comer, viajar, aprender, cuidar). El jugador entiende dónde está sin leer un mapa.
2. **El lenguaje sale del lugar**: cada zona recurre a un vocabulario (ver tabla de la biblia, sección 2). Si un edificio no enseña ni cuenta nada, no entra.
3. **Orientación legible**: caminos anchos de tierra que conectan zonas, carteles en los cruces y el lago como punto de referencia (siempre al norte).
4. **El tren es el chiste recurrente** (biblia): la estación existe en el mapa pero está cerrada en los capítulos 1 y 2; toda alusión a ella debe hacer sonreír, no bloquear.
5. **Mapa protagonista**: no se añade nada que ensucie la lectura del mapa ni los pasos de misión (criterio de aceptación visual de la biblia).

## 2. Plano general (mapa actual 40 x 30 casillas)

```
x→   0         10        20        30        39
y=0  ARBOLES (borde)
 2   bosque oeste        ·   ·    bosque este
 4   bosque  [flores]   [ L A G O ]   bosque
 9           [flores]   [ L A G O ]   bosque    <- tas (31,8) + gran arbol (31,7)
11   ------- camino de la orilla (y=11) -------
12                          |  (ranger 31,12)
13   +--jardin vallado--+   |
14   | CASA MAMA        |   | CASA VECINA        WINKEL
17   | (3-7)            |   | (14-18)            (30-34, y16-19)
18   |  jardin (3-10)   |   |  x=21-22           puerta (32,19)
22   +------------------+---+----- camino principal (y=22-23) ------->
19                           ESTACION (25-29, y19-21)  puerta (26,21)
24+  (sur: espacio libre, ver ampliaciones)
```

- **Eje norte-sur** (x = 21-22): une la orilla del lago con el camino principal. Es la "calle mayor".
- **Eje este-oeste** (y = 22-23): une el jardin de mama con la zona comercial y, a futuro, con las vias.
- **Cruce principal** (21-22, 22-23): aqui va el primer cartel direccional.

## 3. Edificios y zonas

| Zona | Estado | Ubicacion | Para que existe | Lenguaje / escena |
|---|---|---|---|---|
| Casa de mama + jardin | Hecho | (3-7, 14-17), jardin (3-10, 18-25) | Encargos, regreso, Pikachu libre | begroeten, vragen, spelen, eten |
| Casa de la vecina | Hecho | (14-18, 14-17) | Pistas sociales del cap. 2 | links/rechts, gezien, buren |
| Winkel (supermercado) | Hecho | (30-34, 16-19) | Decisiones fisicas: buscar, contar, pagar | producten, hoeveelheden, prijzen |
| Lago + orilla | Hecho | (16-28, 4-10) | Descubrimiento, favores, mapa de referencia | bij, naast, kwijt, vinden |
| Bosque y gran arbol | Hecho | norte, este y oeste | Misterio de la bolsa, limite natural del mapa | zoeken, terugbrengen |
| Campo de flores | Hecho | (10-14, 4-9) | Resolucion del misterio de Pikachu (mariposa) | bloemen, vlinder |
| **Station** | **Nuevo (cerrado)** | (25-29, 19-21) | Chiste del tren; ancla para expansion | trein, station, perron |
| Carteles direccionales | **Nuevo** | cruce (21-22, 12) y (21-22, 22) | Orientacion y lectura de palabras reales | links, rechts, rechtdoor |
| Bakkerij | **Hecho (cap. 3)** | (13-17, 24-27), puerta (15,27); camino sur y=28 | Cap. 3: pedir pan caliente, horarios, numeros | open tot twaalf uur, twee, alstublieft |
| Hoog gras | **Hecho (extension)** | (24-36, 24-27) | Pokemon salvajes (15 % tras 4 pasos, desde el final del cap. 2) | wilde, vluchten |
| Basisschool | Futuro | oeste del pueblo | Palabras de clase, hacer amigos | leren, klas, vriend |
| Bibliotheek | Futuro | junto a la escuela | Leer carteles y libros en NL, vocabulario de lectura | boek, lenen, stil |
| Kerk + plein | Futuro | centro-sur | Plaza con mercado: precios, cantidades | markt, kopen, verkopen |
| Molen (molino) | Futuro | orilla este del lago | Postal tipica y mini-historia | draaien, wind, meel |
| Perron + vias | Futuro | este (x >= 36) | Capitulo del tren | trein, kaartje, vertrekken |

## 4. Regla de crecimiento

- El mapa crece **hacia el sur y el este**, nunca rompe lo ya construido (las coordenadas de misiones de los capitulos 1 y 2 no cambian).
- Cada capitulo nuevo abre **una** zona nueva y la conecta con un camino ya conocido. Nada de mundo abierto masivo (biblia, seccion 1).
- Los edificios nuevos usan los sprites de `assets/essentials/tilesets/Outside.png` ya registrados (casas de 5 x 4 casillas, puerta en la columna central) para no mezclar estilos.

## 5. Catalogo de la tienda y humor

El supermercado vende lo basico de un hogar neerlandes, con **cuatro productos por estante**: tres normales y uno gracioso. Los productos de las misiones (leche, pan integral, manzanas) no cambian de precio ni de estante.

| Estante | Productos | Producto gracioso |
|---|---|---|
| Zuivel | pak melk, yoghurt, kaas | ei ("Wat was er eerst: de kip of dit ei?") |
| Brood | bruinbrood, witbrood, krentenbol | croissant |
| Fruit | appel, banaan, peer | citroen ("Niet in je mond stoppen!") |

Reglas del humor (para que ayude a aprender y no estorbe):

1. Cada producto tiene **una frase corta** (NL + EN), visible al seleccionarlo en el estante. Nivel A1-A2.
2. El chiste usa vocabulario ya visto o del propio producto; nunca esconde una instruccion de la misión.
3. El **tren** y **Pikachu** son los dos chistes recurrentes; los empleados tienen humor seco (biblia, seccion 3).
4. Los PNJ rotan varias frases ambientales para no repetirse al hablar con ellos varias veces.

## 6. Proximos pasos propuestos

1. Validar con el autor: nombre del pueblo, si la estacion puede abrir en el cap. 3 y que edificio va primero.
2. Elegir la **Bakkerij** como primera ampliacion (reutiliza el estante de pan y los precios).
3. Pasar este plano a un archivo de datos (`data/village.json`) cuando haya mas de un mapa exterior, para no editar `src/world.js` a mano.
