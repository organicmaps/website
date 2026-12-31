---
title: "¿Cómo instalo y uso Organic Maps en Linux con Flatpak?"
description: "Instala Organic Maps con Flatpak en Linux, descarga mapas sin conexión, planifica rutas y gestiona tus marcadores con los controles del escritorio."
updated: "2026-12-31"
slug: "cómo-uso-la-versión-flatpak-de-la-aplicación"
aliases:
  - "/es/faq/linux/how-to-use-flatpak/"
taxonomies:
  faq: ["linux"]
extra:
  order: 10
---

Una vez que tengas Flatpak y Flathub configurados, ejecuta el `flatpak install flathub app.organicmaps.desktop`. Abre Organic Maps desde el menú de aplicaciones.

Acerca la imagen con la rueda de desplazamiento o la barra de herramientas y descárgate el mapa de cada región que necesites. También puedes hacer clic en **Descargar mapas** en la barra de herramientas. Una vez descargados, los mapas funcionan sin conexión.

Pasa el cursor por encima de un botón para ver para qué sirve. Las versiones recientes de Linux usan GeoClue para localizar tu posición. Si tu ordenador es compatible con esta función y quieres ver tu posición en el mapa, autoriza el acceso a la ubicación cuando se te pida.

Para previsualizar una ruta, elige **Salida** en el menú de puntos de ruta y, a continuación, mantén pulsada la tecla Mayús y haz clic con el botón izquierdo en el punto de partida del mapa. Elige **Destino** (que aparece como «Finish point» en la captura de pantalla) y haz clic con la tecla Mayús pulsada en el punto final. Para navegar desde tu posición actual, empieza con una ruta vacía y establece solo el destino. Una vez que la app sepa dónde estás y la ruta esté lista, haz clic en **Seguir ruta**.

![Menú de puntos de ruta que muestra el punto de partida, el punto intermedio y el punto de llegada](nav_points.png)

Haz clic en **Borrar ruta** para eliminar la ruta y sus puntos.

![Botón «Borrar ruta» en la barra de herramientas](clear_route.png)

Para buscar un lugar, haz clic en la lupa e introduce un nombre o una dirección.

Para guardar un marcador, mantén pulsada la tecla Alt y haz clic con el botón derecho en un lugar. Haz clic en la estrella de la barra de herramientas para ver tus marcadores y tus tracks.

![Botón con forma de estrella para mostrar los marcadores y los tracks](view_bookmarks.png)

La aplicación de escritorio está en fase beta. Sus controles y funciones son diferentes a los de las aplicaciones móviles. Nos encantaría que nos ayudaras a mejorar la interfaz para Linux.
