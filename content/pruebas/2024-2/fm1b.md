---
title: Voltaje en la resistencia de un capacitor iluminado
topics: [cuantos]
paper: false
---
# pt
A figura ilustra um circuito RC no vácuo conectado a uma bateria de diferença de potencial $V$. Sobre uma das placas do capacitor metálico (anodo) incide um feixe de luz gerado por uma fonte que emite uma taxa constante de $N$ fótons por segundo de frequência fixa. Considere dois valores distintos de frequências $f_1>f_2$, tais que as energias desses fótons são, respectivamente, maior e menor que a função trabalho do anodo. Qual dos gráficos abaixo melhor representa o valor da diferença de potencial $V'$ no voltímetro como função de $V$?

![Circuito em série com um resistor R, um capacitor de placas paralelas e uma bateria V. O voltímetro V′ está em paralelo com o resistor. O polo − da bateria está do lado da placa inferior, sobre a qual incide a luz.](fm1b-circuito.svg)

- [x] ```plot
  alt: "A curva 1 é nula até um V negativo, sobe e fica constante a partir de V = 0. A curva 2 é nula para todo V."
  x: "*V*"
  y: "*V*′"
  xs: [-114, 190]
  ys: [-19, 125]
  size: [250, 150]
  xticks: {0: "0"}
  yticks: {0: "0"}
  hlines: [0]
  vlines: [0]
  labels: [{at: [-62, 62], text: "1"}, {at: [141, 12], text: "2"}]
  curves: [{points: [[-95, 0], [-76, 0]], smooth: 0}, {points: [[-76, 0], [-64, 27], [-42, 52], [-20, 66], [0, 73], [34, 76]], smooth: 1}, {points: [[34, 76], [152, 76]], smooth: 0}, {points: [[-57, 0], [190, 0]], smooth: 0}]
  ```
- [ ] ```plot
  alt: "As curvas 1 e 2 são retas que passam pela origem. A reta 1 é mais inclinada."
  x: "*V*"
  y: "*V*′"
  xs: [-152, 152]
  ys: [-66, 78]
  size: [250, 150]
  xticks: {0: "0"}
  yticks: {0: "0"}
  hlines: [0]
  vlines: [0]
  labels: [{at: [24, 54], text: "1"}, {at: [100, 54], text: "2"}]
  curves: [{points: [[-47, -47], [57, 57]], smooth: 0}, {points: [[-133, -47], [152, 54]], smooth: 0}]
  ```
- [ ] ```plot
  alt: "A curva 1 é nula até um V negativo e depois cresce sem saturar. A curva 2 é nula até um V positivo, sobe e se junta à 1."
  x: "*V*"
  y: "*V*′"
  xs: [-142, 162]
  ys: [-19, 125]
  size: [250, 150]
  xticks: {0: "0"}
  yticks: {0: "0"}
  hlines: [0]
  vlines: [0]
  labels: [{at: [-97, 51], text: "1"}, {at: [9, 29], text: "2"}]
  curves: [{points: [[-123, 0], [-105, 0]], smooth: 0}, {points: [[-105, 0], [-89, 26], [-71, 39], [-28, 56], [0, 64], [78, 87], [161, 113]], smooth: 1}, {points: [[-85, 0], [28, 0]], smooth: 0}, {points: [[28, 0], [30, 27], [43, 59], [68, 79], [98, 93], [161, 113]], smooth: 1}]
  ```
- [ ] ```plot
  alt: "A curva 1 é nula até um V negativo, sobe e satura. A curva 2 é nula até um V positivo, sobe e satura no mesmo valor."
  x: "*V*"
  y: "*V*′"
  xs: [-113, 191]
  ys: [-19, 125]
  size: [250, 150]
  xticks: {0: "0"}
  yticks: {0: "0"}
  hlines: [0]
  vlines: [0]
  labels: [{at: [-65, 69], text: "1"}, {at: [18, 33], text: "2"}]
  curves: [{points: [[-94, 0], [-76, 0]], smooth: 0}, {points: [[-76, 0], [-63, 32], [-41, 65], [-13, 88], [32, 95]], smooth: 1}, {points: [[32, 95], [190, 95]], smooth: 0}, {points: [[-56, 0], [38, 0]], smooth: 0}, {points: [[38, 0], [49, 38], [69, 68], [97, 89], [147, 95]], smooth: 1}]
  ```
- [ ] ```plot
  alt: "A curva 1 é nula até um V negativo e depois cresce sem saturar. A curva 2 é nula até um V negativo mais próximo de zero, sobe e se junta à 1 em V = 0."
  x: "*V*"
  y: "*V*′"
  xs: [-141, 163]
  ys: [-19, 125]
  size: [250, 150]
  xticks: {0: "0"}
  yticks: {0: "0"}
  hlines: [0]
  vlines: [0]
  labels: [{at: [-98, 51], text: "1"}, {at: [-51, 13], text: "2"}]
  curves: [{points: [[-124, 0], [-104, 0]], smooth: 0}, {points: [[-104, 0], [-88, 26], [-70, 39], [-27, 56], [0, 64], [85, 87], [161, 113]], smooth: 1}, {points: [[-85, 0], [-28, 0]], smooth: 0}, {points: [[-28, 0], [-27, 27], [-15, 51], [0, 64], [25, 71]], smooth: 1}]
  ```

# es
La figura muestra un circuito RC en el vacío conectado a una batería de diferencia de potencial $V$. Sobre una de las placas del capacitor metálico (ánodo) incide un haz de luz de una fuente que emite una tasa constante de $N$ fotones por segundo con frecuencia fija. Considera dos valores distintos de frecuencia, $f_1>f_2$, tales que las energías de esos fotones son, respectivamente, mayor y menor que la función trabajo del ánodo. ¿Cuál de los gráficos representa mejor el valor de la diferencia de potencial $V'$ en el voltímetro como función de $V$?

![Circuito en serie con una resistencia R, un capacitor de placas paralelas y una batería V. El voltímetro V′ está en paralelo con la resistencia. El polo − de la batería está del lado de la placa inferior, sobre la que incide la luz.](fm1b-circuito.svg)

- [x] ```plot
  alt: "La curva 1 es cero hasta un V negativo, sube y queda constante a partir de V = 0. La curva 2 es cero para todo V."
  x: "*V*"
  y: "*V*′"
  xs: [-114, 190]
  ys: [-19, 125]
  size: [250, 150]
  xticks: {0: "0"}
  yticks: {0: "0"}
  hlines: [0]
  vlines: [0]
  labels: [{at: [-62, 62], text: "1"}, {at: [141, 12], text: "2"}]
  curves: [{points: [[-95, 0], [-76, 0]], smooth: 0}, {points: [[-76, 0], [-64, 27], [-42, 52], [-20, 66], [0, 73], [34, 76]], smooth: 1}, {points: [[34, 76], [152, 76]], smooth: 0}, {points: [[-57, 0], [190, 0]], smooth: 0}]
  ```
- [ ] ```plot
  alt: "Las curvas 1 y 2 son rectas que pasan por el origen. La recta 1 es más empinada."
  x: "*V*"
  y: "*V*′"
  xs: [-152, 152]
  ys: [-66, 78]
  size: [250, 150]
  xticks: {0: "0"}
  yticks: {0: "0"}
  hlines: [0]
  vlines: [0]
  labels: [{at: [24, 54], text: "1"}, {at: [100, 54], text: "2"}]
  curves: [{points: [[-47, -47], [57, 57]], smooth: 0}, {points: [[-133, -47], [152, 54]], smooth: 0}]
  ```
- [ ] ```plot
  alt: "La curva 1 es cero hasta un V negativo y luego crece sin saturar. La curva 2 es cero hasta un V positivo, sube y se une a la 1."
  x: "*V*"
  y: "*V*′"
  xs: [-142, 162]
  ys: [-19, 125]
  size: [250, 150]
  xticks: {0: "0"}
  yticks: {0: "0"}
  hlines: [0]
  vlines: [0]
  labels: [{at: [-97, 51], text: "1"}, {at: [9, 29], text: "2"}]
  curves: [{points: [[-123, 0], [-105, 0]], smooth: 0}, {points: [[-105, 0], [-89, 26], [-71, 39], [-28, 56], [0, 64], [78, 87], [161, 113]], smooth: 1}, {points: [[-85, 0], [28, 0]], smooth: 0}, {points: [[28, 0], [30, 27], [43, 59], [68, 79], [98, 93], [161, 113]], smooth: 1}]
  ```
- [ ] ```plot
  alt: "La curva 1 es cero hasta un V negativo, sube y se satura. La curva 2 es cero hasta un V positivo, sube y se satura en el mismo valor."
  x: "*V*"
  y: "*V*′"
  xs: [-113, 191]
  ys: [-19, 125]
  size: [250, 150]
  xticks: {0: "0"}
  yticks: {0: "0"}
  hlines: [0]
  vlines: [0]
  labels: [{at: [-65, 69], text: "1"}, {at: [18, 33], text: "2"}]
  curves: [{points: [[-94, 0], [-76, 0]], smooth: 0}, {points: [[-76, 0], [-63, 32], [-41, 65], [-13, 88], [32, 95]], smooth: 1}, {points: [[32, 95], [190, 95]], smooth: 0}, {points: [[-56, 0], [38, 0]], smooth: 0}, {points: [[38, 0], [49, 38], [69, 68], [97, 89], [147, 95]], smooth: 1}]
  ```
- [ ] ```plot
  alt: "La curva 1 es cero hasta un V negativo y luego crece sin saturar. La curva 2 es cero hasta un V negativo más cercano a cero, sube y se une a la 1 en V = 0."
  x: "*V*"
  y: "*V*′"
  xs: [-141, 163]
  ys: [-19, 125]
  size: [250, 150]
  xticks: {0: "0"}
  yticks: {0: "0"}
  hlines: [0]
  vlines: [0]
  labels: [{at: [-98, 51], text: "1"}, {at: [-51, 13], text: "2"}]
  curves: [{points: [[-124, 0], [-104, 0]], smooth: 0}, {points: [[-104, 0], [-88, 26], [-70, 39], [-27, 56], [0, 64], [85, 87], [161, 113]], smooth: 1}, {points: [[-85, 0], [-28, 0]], smooth: 0}, {points: [[-28, 0], [-27, 27], [-15, 51], [0, 64], [25, 71]], smooth: 1}]
  ```

# pistas
1. El voltímetro mide $V'=RI$, así que basta saber cómo es la corriente estacionaria. En el vacío, ¿qué puede llevar carga de una placa a la otra?
2. Un electrón absorbe un solo fotón. ¿Qué pasa si la energía de ese fotón es menor que la función trabajo? ¿Ayuda aumentar $V$?
3. Con $f_1$, los electrones salen con energía cinética. Piensa qué ocurre con un $V$ negativo que los frena y con un $V$ positivo que ya los recoge a todos.

# errores

1. Trata el capacitor como una resistencia que cumple la ley de Ohm. La corriente que mide $V'=RI$ la llevan los electrones que arranca la luz, y con $f_2$ no hay ninguno.
2. $V'=RI$ no puede crecer sin límite, porque llegan $N$ fotones por segundo y arrancan un número fijo de electrones. Además, con $f_2$ siempre es cero.
3. La curva 1 es correcta, pero la 2 se enciende a partir de cierto voltaje. Si $hf_2<\phi$, ningún electrón sale de la placa, y $V$ no cambia eso.
4. Supone que $f_2$ también arranca electrones, con un potencial de frenado menor. Para eso haría falta $hf_2>\phi$. Tampoco satura $V'$.

# solución
El voltímetro está en paralelo con la resistencia, así que $V'=RI$. El gráfico de $V'$ tiene la misma forma que el de la corriente.

En régimen estacionario el capacitor está cargado. La única corriente posible es la de los electrones que la luz arranca de la placa inferior y que cruzan hasta la superior.

En el efecto fotoeléctrico, un fotón entrega toda su energía $hf$ a un solo electrón. Para salir de la placa, el electrón gasta al menos la función trabajo $\phi$.

**Frecuencia $f_2$.** Como $hf_2<\phi$, ningún fotón arranca electrones. Entonces $V'$ es cero para todo $V$. La batería no cambia esto, porque la energía la tiene que dar un solo fotón.

**Frecuencia $f_1$.** Los electrones salen con energía cinética de hasta

$$K_{\text{máx}}=hf_1-\phi>0$$

- Con $V>0$, la placa inferior es negativa y repele a los electrones hacia la otra placa. Llegan todos, y la corriente se satura en un valor fijado por $N$.
- Con $V=0$ todavía hay corriente, porque los electrones salen con energía cinética.
- Con $V<0$ el campo los frena. La corriente baja y se anula en el potencial de frenado:

$$eV_0=hf_1-\phi\quad\Rightarrow\quad V=-V_0$$

La curva 1 parte de un $V$ negativo, sube y se queda constante. La curva 2 es cero siempre.

**Comprobación.** Si llegan todos los electrones emitidos, el voltaje no puede pasar de $V'=R\,\eta Ne$, donde $\eta\le1$ es la fracción de fotones que arrancan un electrón. Es un tope que no depende de $V$, así que se descartan los gráficos que crecen sin límite.

**Error común.** Pensar que un $V$ grande arranca electrones aunque $hf_2<\phi$. Eso daría una curva 2 que se enciende a partir de cierto voltaje.

**Un detalle del enunciado.** El enunciado llama ánodo a la placa iluminada. En los libros, la placa que emite los electrones suele llamarse cátodo.
