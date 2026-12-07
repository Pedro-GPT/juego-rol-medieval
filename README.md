# Juego de rol medieval 3D (título provisional: «Reinos de la Isla»)

**Jugar en línea:** https://pedro-gpt.github.io/juego-rol-medieval/

O abrir `index.html` con doble clic. Necesita **internet** para cargar Three.js (r128) y el cargador de modelos desde el CDN.
Diseño completo y decisiones: [docs/diseno.md](docs/diseno.md).

## Controles
**Móvil (se activa solo en pantallas táctiles, en horizontal):** pulgar izquierdo en cualquier punto de la mitad izquierda = joystick; arrastrar en la derecha = mirar; botones Atacar, Escudo/Arco (mantener), Correr (activa/desactiva), Agachar, Acción (E), Caballo, Arma (cambia a la siguiente que tengas), Mapa y Menú. Al empezar pide pantalla completa.

**Ordenador:**

| Tecla | Acción |
|---|---|
| Clic en el juego | capturar el ratón para mover la cámara (Esc lo suelta y abre el menú) |
| WASD / flechas | moverse (respecto a la cámara) |
| Mayús (mantener) | correr (solo hacia delante; no mientras te cubres o tensas el arco) |
| C | agacharse / levantarse: más lento, cámara más baja y los bandidos te ven desde menos lejos |
| Ratón | girar la cámara; el personaje mira hacia donde miras |
| Clic izquierdo | atacar (el arquero, con el cuchillo) |
| Clic derecho (mantener) | escudo (cuerpo a cuerpo) · tensar el arco 1,5 s y soltar (arquero); la flecha va al punto de mira |
| E | hablar con herrero / capitán / noble, abrir cofres, coger la reliquia |
| H | montar, bajar o llamar al caballo |
| 1 2 3 | cambiar de arma (cuerpo a cuerpo) o de arco (arquero) |
| M | mapa grande |
| Esc | menú de juego (Subir de nivel, Estado, Guardar) |

## Modelos 3D de los personajes (.glb)
1. En la web de modelos: ponle el **esqueleto** (paso Skeleton) y descárgalo desde **Pack** como **.glb** con *Shaded* y *PBR* marcados (2K). Llega un `nombre.glb.zip`; el bueno es `base_basic_pbr.glb`.
2. Reduce las texturas y déjalo en `modelos/` con el nombre del personaje (se ignoran espacios, guiones y guiones bajos):
   `node herramientas/reducir-texturas.js base_basic_pbr.glb modelos/cuerpo_a_cuerpo2.glb` (de ~11 MB a ~0,8 MB).
3. Doble clic en **`actualizar-modelos.bat`** (necesita Node). Mete los modelos dentro de `modelos/modelos.js`, que es lo que lee el juego.

Ya están, con textura: `cuerpo_a_cuerpo` 1 a 5, `arquero` y `arquero2`, las armas `cuchillo`, `espada` y `hacha`, y los escudos `escudo`, `escudo2` y `escudo3` (en `ARMAS_GLB` de `index.html` se ajusta dónde está el mango, hacia dónde va la punta y el tamaño de cada una). Faltan `arquero3` (malo) y `arquero4` (bueno).

Requisitos de los modelos (los actuales los cumplen):
- Esqueleto con nombres tipo Mixamo (`Hips`, `LeftArm`, `RightForeArm`, `RightHand`, `LeftUpLeg`…). El juego los mueve por código (andar, golpe, escudo, montar); no hace falta que traigan animaciones.
- En postura de T, de pie en el suelo, mirando hacia delante, de unos 1,9 m.
- Con la textura dentro del `.glb`. Si un modelo llega sin textura, el juego lo tiñe de un color por etapa.

Lo que aún no tiene modelo se dibuja con un muñeco de cajas (mago, NPC, caballo, y las armas de los NPC).

## Imágenes 2D (opcional)
Si para un personaje no hay `.glb` pero sí hay imagen en `imagenes/` (`arquero2.png`, etc.), se muestra como cartel plano.

## Qué hay en el prototipo
- Isla 3D de 400 × 300 m con colinas, playa como límite, 5 ciudades amuralladas (Brumaria, Roca Alta, Altamura, Puerto Sal, Hierroviejo), caminos, bosques.
- Cámara en tercera persona por encima del hombro, que se acerca si hay un muro, una casa o un árbol en medio.
- Cuerpo a cuerpo y arquero jugables; mago bloqueado (por diseñar).
- Herrería en cada ciudad (cartel de madera, comprar y reparar con espera y aviso), cuartel (alistarse con sueldo, cambiar de ciudad), noble con encargos (eliminar, sigilo, entrega) que se pueden traicionar.
- 7 campamentos de bandidos y 14 cofres escondidos (+1 por campamento).
- XP con barra blanca, subir de nivel con cinemática, 4 mejoras por clase, karma bueno/malo.
- Guerra: tu ciudad es atacada cada ~7 min (la primera a los 4); el cuerpo a cuerpo defiende la puerta y el arquero lo alto de la muralla.
- Guardado automático en el navegador cada 30 s.
