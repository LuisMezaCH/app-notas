# APP-NOTAS REDISEÑADO

- [Ver página rediseñada en vivo ](https://LuisMezaCH.github.io/app-notas)

## Cambios aplicados

| Heurstica | Problema que encontraste | Cambios realizados |
| --------- | ------------------------ | ------------------ |
| Visibilidad del estado | No hay un mensaje de confirmación | Cada ves que registra una nota, manda un aviso de confirmación o error |
| Coincidencia con el mundo real | Permite guardar nota en blanco. | Ahora solo se puede guardar notas si se tienen todos los campos llenados correctamente. |
| Control y libertad | No existe un botón de "borrar". | Se agrego un botón para limpiar el formulario. |
| Prevención de errores | Limpiar formulario no tiene una ventana de confirmación | Se agrego una ventana de confirmación para prevenir acciones involuntarias. |
| Reconocer, no recordar | No facilita la información faltante. | Ahora lo campos vacios te alarman. |
| Accesibilidad | Texto y botones muy pequeños y sin contraste. | Se corrigio el tamaño del botón y colores del texto. |

## Cambios Justificados

### Ley Fitts

Los botones se diseñaron amplios, con buen espacio entre ellos y colócados en zonas de fácil alcance porque como dice la ley de Fitts: "Cuanto más grande y cercano, más facil de alcanzar."

### Ley Hick

La ley de Hick nos dice que "Entre más opciones existan, más tiempo demora el usuario en decidir", por ello al momento de aumentar los campos del formulario, solicitamos los datos esenciales para no saturar al usuario con muchas alternativas y que cada paso sea corto y rapido.

### Ley Miller

"Recordamos ~7 elementos a la vez", con ello, agrupamos información en bloques pequeños y logicos para las opciones de cada campo, logrando evitar mostrar grandes cantidades de datos sueltos que exijan recordar demasiado a la vez.