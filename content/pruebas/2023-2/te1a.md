---
title: Pila que calienta un líquido, fuerza electromotriz
topics: [procesos]
paper: false
---
# pt
Um líquido de massa $m$ e calor específico $c$ deve ser aquecido por uma variação de temperatura $\Delta T$, sem alcançar a ebulição. Para isso, um resistor de resistência $R$ é conectado a uma pilha de resistência interna insignificante. O resistor é inserido no líquido em uma cuba, conforme mostrado na figura. O tempo $\Delta t$ necessário para alcançar a variação de temperatura é cronometrado. Se todo o calor gerado pelo resistor é transferido para o líquido, qual é a força eletromotriz da pilha?

![Circuito com uma pilha ligada a um resistor mergulhado no líquido de uma cuba.](te1a-cuba.svg)

- [x] $\varepsilon=\sqrt{\dfrac{R\,m\,c\,\Delta T}{\Delta t}}$
- [ ] $\varepsilon=\sqrt{\dfrac{2R\,m\,c\,\Delta T}{\Delta t}}$
- [ ] $\varepsilon=3\sqrt{\dfrac{R\,m\,c\,\Delta T}{\Delta t}}$
- [ ] $\varepsilon=\sqrt{\dfrac{3R\,m\,c\,\Delta T}{\Delta t}}$
- [ ] $\varepsilon=2\sqrt{\dfrac{R\,m\,c\,\Delta T}{\Delta t}}$

# es
Se quiere calentar un líquido de masa $m$ y calor específico $c$ hasta que su temperatura suba $\Delta T$, sin llegar a la ebullición. Para eso se conecta un resistor de resistencia $R$ a una pila de resistencia interna despreciable. El resistor se sumerge en el líquido dentro de una cuba, como muestra la figura. Se cronometra el tiempo $\Delta t$ necesario para lograr esa variación de temperatura. Si todo el calor que genera el resistor pasa al líquido, ¿cuál es la fuerza electromotriz de la pila?

![Circuito con una pila conectada a un resistor sumergido en el líquido de una cuba.](te1a-cuba.svg)

# pistas
1. Compara dos energías: la que entrega el resistor en el tiempo $\Delta t$ y la que necesita el líquido.
2. Como la pila no tiene resistencia interna, toda la fuerza electromotriz cae en $R$. ¿Qué potencia disipa el resistor?

# errores

1. Con esa fuerza electromotriz, el resistor daría el doble del calor necesario. Todo el calor pasa al líquido, así que no sobra nada.
2. Con esa fuerza electromotriz, el resistor daría 9 veces el calor necesario, porque la potencia depende de $\varepsilon^2$.
3. Con esa fuerza electromotriz, el resistor daría el triple del calor necesario. Todo el calor pasa al líquido, así que no sobra nada.
4. Con esa fuerza electromotriz, el resistor daría 4 veces el calor necesario, porque la potencia depende de $\varepsilon^2$.

# solución
La energía se conserva: el calor que genera el resistor en el tiempo $\Delta t$ es el que recibe el líquido.

**Potencia del resistor.** La pila no tiene resistencia interna, así que la tensión en el resistor es toda la fuerza electromotriz $\varepsilon$. Por la ley de Ohm la corriente es $i=\varepsilon/R$, y la potencia disipada es

$$P=\varepsilon i=\frac{\varepsilon^2}{R}$$

**Calor generado.** La potencia es constante, porque $\varepsilon$ y $R$ no cambian:

$$Q=P\,\Delta t=\frac{\varepsilon^2}{R}\,\Delta t$$

**Calor recibido por el líquido.** No llega a la ebullición, así que todo el calor sube su temperatura:

$$Q=mc\,\Delta T$$

**Igualdad.** Según el enunciado, todo el calor pasa al líquido:

$$\frac{\varepsilon^2}{R}\,\Delta t=mc\,\Delta T$$

Se multiplica por $R$ y se divide entre $\Delta t$:

$$\varepsilon^2=\frac{R\,m\,c\,\Delta T}{\Delta t}$$

$$\varepsilon=\sqrt{\frac{R\,m\,c\,\Delta T}{\Delta t}}$$

**Comprobación.** $mc\,\Delta T/\Delta t$ es una potencia. Una resistencia por una potencia es una tensión al cuadrado, y la raíz da volts. Además, calentar más rápido (menor $\Delta t$) exige una pila de mayor tensión.
