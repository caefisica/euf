---
title: Pila que calienta un líquido, calor específico
topics: [procesos]
paper: false
---
# pt
Um líquido de massa $m$ deve ser aquecido por uma variação de temperatura $\Delta T$, sem alcançar a ebulição. Para isso, um resistor de resistência $R$ é conectado a uma pilha de resistência interna insignificante e força eletromotriz $\varepsilon$. O resistor é inserido no líquido em uma cuba, conforme mostrado na figura. O tempo $\Delta t$ necessário para alcançar a variação de temperatura é cronometrado. Se todo o calor gerado pelo resistor é transferido para o líquido, qual é o calor específico $c$ do líquido?

![Circuito com uma pilha ligada a um resistor mergulhado no líquido de uma cuba.](te1a-cuba.svg)

- [x] $c=\dfrac{\varepsilon^2\Delta t}{mR\Delta T}$
- [ ] $c=\dfrac{2\varepsilon^2\Delta t}{mR\Delta T}$
- [ ] $c=\dfrac{3\varepsilon^2\Delta t}{2mR\Delta T}$
- [ ] $c=\dfrac{\varepsilon^2\Delta t}{2mR\Delta T}$
- [ ] $c=\dfrac{\varepsilon^2\Delta t}{3mR\Delta T}$

# es
Se quiere calentar un líquido de masa $m$ hasta que su temperatura suba $\Delta T$, sin llegar a la ebullición. Para eso se conecta un resistor de resistencia $R$ a una pila de resistencia interna despreciable y fuerza electromotriz $\varepsilon$. El resistor se sumerge en el líquido dentro de una cuba, como muestra la figura. Se cronometra el tiempo $\Delta t$ necesario para lograr esa variación de temperatura. Si todo el calor que genera el resistor pasa al líquido, ¿cuál es el calor específico $c$ del líquido?

![Circuito con una pila conectada a un resistor sumergido en el líquido de una cuba.](te1a-cuba.svg)

# pistas
1. El calor que recibe el líquido es la energía que disipa el resistor en el tiempo $\Delta t$.
2. La tensión en el resistor es $\varepsilon$. Escribe la potencia en función de $\varepsilon$ y $R$.

# errores

1. Con ese calor específico, el líquido necesitaría el doble del calor que da el resistor, $\varepsilon^2\Delta t/R$.
2. Con ese calor específico, el líquido necesitaría 1,5 veces el calor que da el resistor, $\varepsilon^2\Delta t/R$.
3. Supone que solo la mitad del calor llega al líquido. El enunciado dice que pasa todo.
4. Supone que solo un tercio del calor llega al líquido. El enunciado dice que pasa todo.

# solución
La energía se conserva: el calor que genera el resistor en el tiempo $\Delta t$ es el que recibe el líquido.

**Potencia del resistor.** La pila no tiene resistencia interna, así que la tensión en el resistor es toda la fuerza electromotriz $\varepsilon$. Por la ley de Ohm la corriente es $i=\varepsilon/R$, y la potencia disipada es

$$P=\varepsilon i=\frac{\varepsilon^2}{R}$$

**Calor generado.** La potencia es constante, porque $\varepsilon$ y $R$ no cambian:

$$Q=P\,\Delta t=\frac{\varepsilon^2}{R}\,\Delta t$$

**Calor recibido por el líquido.** No llega a la ebullición, así que todo el calor sube su temperatura. Por la definición de calor específico,

$$Q=mc\,\Delta T$$

**Igualdad.** Según el enunciado, todo el calor pasa al líquido:

$$mc\,\Delta T=\frac{\varepsilon^2}{R}\,\Delta t$$

Se divide entre $m\,\Delta T$:

$$c=\frac{\varepsilon^2\,\Delta t}{mR\,\Delta T}$$

**Comprobación.** $\varepsilon^2\Delta t/R$ es una energía, y al dividirla entre una masa y una temperatura queda $\mathrm{J/(kg\,K)}$. Con los mismos $\varepsilon$, $R$ y $\Delta t$, un líquido que se calienta menos tiene mayor calor específico, como debe ser.
