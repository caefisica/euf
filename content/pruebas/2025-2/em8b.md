---
title: Un imán cae por una espira con el polo sur abajo
topics: [induccion]
paper: false
---
# pt
Uma barra magnética cai através de uma espira, como ilustrado na figura, onde as setas na espira indicam o sentido da corrente convencional (positiva) e as letras S e N denotam, respectivamente, os polos sul e norte da barra magnética. O campo magnético da barra está, muito aproximadamente, na direção ao longo do comprimento da barra.

![Uma barra magnética vertical, com o polo N em cima e o polo S embaixo, cai em direção ao centro de uma espira horizontal. Vista de cima, a corrente positiva da espira circula no sentido anti-horário.](em8b-iman.svg)

Indique o gráfico que melhor representa a dependência temporal da corrente na espira ao longo da situação descrita.

- [x] ```plot
  alt: "A corrente começa em zero, desce até um mínimo negativo, passa por zero, sobe até um máximo positivo e volta a zero."
  x: "*t*"
  y: "*i*"
  xs: [0, 235]
  ys: [-75, 75]
  yticks: {0: "0"}
  hlines: [0]
  size: [250, 150]
  curves: [{smooth: true, points: [[0, 0], [20, -19], [40, -40], [55, -55], [69, -61], [80, -55], [90, -38], [106, 0], [122, 43], [141, 60], [168, 40], [210, 0]]}]
  ```
- [ ] ```plot
  alt: "A corrente começa em zero, sobe até um máximo positivo, passa por zero, desce até um mínimo negativo e volta a zero."
  x: "*t*"
  y: "*i*"
  xs: [0, 235]
  ys: [-75, 75]
  yticks: {0: "0"}
  hlines: [0]
  size: [250, 150]
  curves: [{smooth: true, points: [[0, 0], [20, 19], [40, 40], [55, 55], [69, 61], [80, 55], [90, 38], [106, 0], [122, -43], [141, -60], [168, -40], [210, 0]]}]
  ```
- [ ] ```plot
  alt: "A corrente sobe em linha reta, fica constante por um tempo e desce em linha reta até zero. Sempre positiva."
  x: "*t*"
  y: "*i*"
  xs: [0, 235]
  ys: [0, 110]
  yticks: {0: "0"}
  hlines: [0]
  size: [250, 150]
  curves: [{points: [[0, 0], [89, 84], [127, 84], [213, 0]]}]
  ```
- [ ] ```plot
  alt: "A corrente tem dois picos positivos iguais e toca zero entre eles."
  x: "*t*"
  y: "*i*"
  xs: [0, 235]
  ys: [0, 120]
  yticks: {0: "0"}
  hlines: [0]
  size: [250, 150]
  curves: [{smooth: true, points: [[4, 0], [30, 52], [50, 92], [66, 103], [82, 90], [97, 50], [109, 0]]}, {smooth: true, points: [[109, 0], [121, 50], [136, 90], [152, 103], [170, 90], [190, 52], [214, 0]]}]
  ```
- [ ] ```plot
  alt: "A corrente tem dois picos negativos iguais e toca zero entre eles."
  x: "*t*"
  y: "*i*"
  xs: [0, 235]
  ys: [-120, 30]
  yticks: {0: "0"}
  hlines: [0]
  size: [250, 150]
  curves: [{smooth: true, points: [[4, 0], [30, -52], [50, -92], [66, -103], [82, -90], [97, -50], [109, 0]]}, {smooth: true, points: [[109, 0], [121, -50], [136, -90], [152, -103], [170, -90], [190, -52], [214, 0]]}]
  ```

# es
Una barra magnética cae a través de una espira, como ilustra la figura. Las flechas en la espira indican el sentido de la corriente convencional (positiva), y las letras S y N indican, respectivamente, los polos sur y norte de la barra. El campo magnético de la barra tiene, con muy buena aproximación, la dirección del largo de la barra.

![Una barra magnética vertical, con el polo N arriba y el polo S abajo, cae hacia el centro de una espira horizontal. Vista desde arriba, la corriente positiva de la espira circula en sentido antihorario.](em8b-iman.svg)

Indica el gráfico que mejor representa cómo depende del tiempo la corriente en la espira a lo largo de la situación descrita.

# pistas
1. El flujo por la espira crece mientras la barra se acerca y disminuye mientras se aleja. ¿Puede la corriente tener el mismo signo en las dos etapas?
2. Las líneas de campo salen del polo norte y entran por el polo sur. ¿Hacia dónde apunta el campo de la barra en la espira?
3. Usa la ley de Lenz al acercarse la barra. Con la regla de la mano derecha, la corriente positiva de la figura crea un campo hacia arriba dentro de la espira.

# errores

1. Tiene los signos al revés. Así, la corriente atraería al imán cuando llega. Es lo que se vería con el polo N abajo.
2. Tiene un solo signo. Al salir el imán, el flujo deja de crecer y empieza a bajar, y la corriente se invierte.
3. Los dos picos tienen el mismo signo, pero el flujo primero crece y luego baja. Además, con el polo S abajo el primer pico es negativo.
4. El primer pico es correcto, pero le da el mismo signo a la salida. Ahí el flujo baja en lugar de crecer, y la corriente se invierte.

# solución
La barra cambia el flujo magnético por la espira, y eso induce una corriente. Por la ley de Lenz, el campo de esa corriente se opone al **cambio** del flujo.

**El signo de la corriente.** Con la regla de la mano derecha, la corriente positiva de la figura crea dentro de la espira un campo **hacia arriba**.

**El campo de la barra.** El polo S está abajo y las líneas de campo entran por él. Dentro de la barra van de S a N, también hacia arriba. El campo de la barra atraviesa la espira **hacia arriba**, tanto al acercarse como al alejarse.

1. **La barra se acerca.** El flujo hacia arriba crece. La corriente inducida se opone y crea un campo hacia abajo: $i<0$.
2. **La barra está a la mitad.** El flujo es máximo y por un instante no cambia: $i=0$.
3. **La barra se aleja.** El flujo hacia arriba disminuye. La corriente lo sostiene y crea un campo hacia arriba: $i>0$.

La corriente es primero **negativa** y después **positiva**.

**Comprobación.** Al acercarse, la espira tiene su cara sur arriba, frente al polo S de la barra: la repele. Al alejarse, la atrae. En las dos etapas frena la caída, como pide la conservación de la energía.

**Error común.** Usar la ley de Lenz solo en la llegada y dejar el mismo signo en la salida. El flujo deja de crecer y empieza a bajar, y la corriente se invierte.
