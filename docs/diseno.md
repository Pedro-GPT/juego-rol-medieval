# Juego de rol medieval — documento de diseño

Título: **todavía sin decidir** (en el prototipo aparece «Reinos de la Isla» como provisional).
Origen: conversación con Pedro del 7 dic 2026. Este documento recoge lo que pidió y lo que se decidió al programarlo.

## Idea principal
- Rol medieval. Tu personaje se mueve por un país que es **una isla gigante rodeada de agua**. El límite está a unos metros del agua: no se puede pasar.
- El país está dividido en **ciudades-estado** rodeadas de **murallas**. Entre ciudades hay pasto y **caminos** que las conectan.
- Libertad: hacer misiones o no, hacerlas y después **matar a quien te la dio**, o hacerlas **a medias y traicionarle**.
- Caballo para ir más rápido, comprar armas, subir de nivel.
- Se sube de nivel con XP: misiones, **cofres escondidos** y **buenas puntuaciones** en misiones (más bajas en una misión de eliminación, misión hecha con sigilo…).
- Según la misión se gana más o menos dinero y a veces **objetos especiales** para mejorar el arma o monedas.
- Vida inicial **80**, en un **hexágono abajo a la izquierda**: **verde** arquero, **rojo** cuerpo a cuerpo, **morado** mago.

## Punto 1 — Experiencia
- Barra **blanca arriba**. Cada X puntos (prototipo: 150) = 1 nivel.
- Los niveles se guardan como puntos y se gastan cuando quieras (punto 5).

## Punto 2 — Personajes

### Cuerpo a cuerpo (hexágono rojo)
Aspecto según el **nivel de fuerza**:

| Fuerza | Archivo |
|---|---|
| 0 | `cuerpo a cuerpo` |
| 1–2 | `cuerpo a cuerpo 2` |
| 3–4 | `cuerpo a cuerpo 3` |
| 5 | `cuerpo a cuerpo 4` (malo) o `cuerpo a cuerpo 5` (bueno) |

Bueno = más del 50 % de decisiones buenas (no matar amigos, no asaltar puestos, no hacer nada malo).

Armas:
- **Cuchillo** (`cuchillo`): el más barato; la mitad de daño que la espada. Lo tienen todas las clases.
- **Espada** (`espada`): precio razonable, la más común, bastante daño.
- **Hacha** (`hacha`): el doble que la espada, la más cara.

Papel: soldado. Puede **alistarse** en el ejército de una ciudad (sueldo cada X tiempo) o ser **reclutado obligatoriamente** si la ciudad donde vive es atacada. Si en una misión del ejército matas a uno de tu bando, viene **un equipo a eliminarte** por actos contra el país.

Mejoras (XP):
1. **Fuerza**: +10 % de daño con cada mejora (coincide con el cambio de imagen).
2. **Defensa**: escudo + vida.
   - Nivel 0: `escudo` (el inicial).
   - Niveles 1–2: `escudo 2`, más duro que el de hierro; +5 % de vida en cada nivel.
   - Nivel 3 o más: `escudo 3`, de acero, rectangular tipo romano (formación tortuga). La vida sube **de golpe a 150**.
   - Uso: **botón derecho** mantenido. Mientras se usa, la velocidad baja un 50 %. Solo para los golpes que dan en el escudo (los de delante). Se puede atacar a la vez.
3. **Velocidad**: +5 % de velocidad de ataque y de movimiento por mejora.
4. **Tiempo de reacción**: con poca vida la pantalla se pone roja y se activa una **cámara lenta** (todo a la mitad salvo tú). Umbral 5 % de la vida, +2 % por nivel, hasta 15 %.

### Arquero (hexágono verde)
| Fuerza | Archivo |
|---|---|
| 0–1 | `arquero` |
| 2–4 | `arquero2` |
| 5 | `arquero3` (malo) o `arquero4` (bueno) |

Armas: cuchillo + arcos. **Flecha en la cabeza = doble daño.**
- **Arco básico** (`arco basico`): barato.
- **Arco de veneno** (`arco de veneno`): +5 % de daño; cada 2 s quita 1/3 de la vida **que le queda** al objetivo (no a los jefes).
- **Arco de hielo** (`arco de hielo`): como el de veneno, pero ralentiza al rival un 50 % durante 5 s por flecha y quita **1/6** cada 2 s. El efecto se para cuando al rival le queda 1/3 de su vida inicial (solo este arco; el veneno sigue).
- Uso: **mantener el botón derecho** para tensar (mínimo **1,5 s**) y soltar para disparar.

Mejoras: Fuerza +20 % por mejora · Defensa sin escudo, vida de 10 en 10 hasta 120 · Velocidad +10 % · Tiempo de reacción igual que el cuerpo a cuerpo.

### Mago (hexágono morado)
**Queda por diseñar.** En el prototipo aparece bloqueado.

## Punto 3 — Las ciudades
Murallas siempre. Pasto y caminos entre ciudades. En un reclutamiento obligatorio:
- Cuerpo a cuerpo: defiende a ras de suelo y ataca cuando se abren las puertas.
- Arquero: defiende desde lo alto de las murallas disparando hacia fuera.
- Mago: por especificar.

### Pregunta de Pedro: ¿ciudad entera generada o casa a casa?
| | A mano, casa a casa | Generada por el programa (procedural) |
|---|---|---|
| A favor | Cada ciudad se ve única; control total de dónde va cada cosa | Rápido; se pueden tener muchas ciudades; cambiar un número cambia todas; pesa poco |
| En contra | Muchísimo trabajo; cada cambio hay que repetirlo en todas | Las ciudades se parecen; hay que pulir el algoritmo para que no queden cosas raras |

**Decisión del prototipo: mixto.** El trazado (murallas, puertas, calles, casas) se genera; los sitios importantes (herrería, cuartel, plaza con el que da misiones) tienen un hueco fijo en cada ciudad. Así siempre se sabe dónde está la herrería. Se puede pasar a ciudades hechas a mano más tarde, una a una.

## Punto 4 — Reclutamiento obligatorio
Si te reclutan es porque tu ciudad está en guerra: misiones obligatorias para defenderla (o para atacar a otra, según la situación).
- Prototipo: cada cierto tiempo otra ciudad ataca **la ciudad donde vives**. Tienes 90 s para volver. Si no vuelves, eres **desertor** (mala acción + equipo que te persigue).
- Atacar a otra ciudad: **pendiente**.

## Punto 5 — Gastar la experiencia
Menú de juego (no el principal) → **Subir de nivel** → 4 opciones: Fuerza, Defensa, Velocidad, Tiempo de reacción.
Al elegir una: el nivel actual a la **izquierda**, el siguiente a la **derecha**; pulsas el de la derecha y sale una **mini cinemática**: el número viejo **explota** y el nuevo sale **de un salto encima de las cenizas**.

## Punto 6 — Armas y herrería
Una **herrería en cada ciudad**: establecimiento humilde con **cartel de madera "HERRERÍA"**. Hablas con el herrero, eliges qué reparar y ves el precio; aceptas, **esperas** y te sale un **aviso** cuando termina. También se compran ahí las armas.

## Decisiones tomadas al programar (revisables)
- **Juego 3D** (Pedro lo confirmó el 7 dic 2026; la primera versión era 2D desde arriba y se rehízo). Three.js r128, cámara en **tercera persona por encima del hombro**: el ratón gira la cámara y el personaje mira hacia donde apuntas.
- Personajes: los `.glb` de Pedro (`modelos/`). Ya están **cuerpo a cuerpo 1–5**; llegaron **sin textura**, así que se tiñen de un color por etapa. Se animan por código moviendo los huesos (no traen animaciones).
- Lo que aún no tiene modelo (arquero, NPC, caballo, armas, escudos) es un muñeco de cajas.
- La fuerza llega hasta 5; la ruta buena/mala se **fija** en el momento de llegar a fuerza 5.
- Las armas se desgastan al usarlas; rotas hacen la mitad de daño. Por eso hace falta la herrería.
- Objeto especial de misión/cofre: **piedra de afilar** (+10 % de daño al arma, hasta +50 %).
- Misiones del prototipo: eliminación (puntúa por bajas), sigilo (doble XP si no te detectan) y entrega (puedes quedarte el paquete).
- Las misiones en curso no se guardan al salir (sí nivel, oro, armas, karma…).

## Pendiente
- Diseñar el **mago**.
- Misiones de **ataque** a otras ciudades.
- Título del juego.
- Texturas de los 5 modelos de cuerpo a cuerpo (re-exportar el .glb con la imagen dentro).
- Modelos de arquero 1–4, mago, armas, escudos, NPC y caballo.
- Ambigüedades a confirmar: umbral exacto bueno/malo (cuerpo a cuerpo dice «más del 50 %», arquero dice «50 % o más mal → 3» y «más del 51 % bien → 4»); ¿el veneno dura para siempre o un tiempo?
