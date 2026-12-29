---
title: Mayor potencia que entrega una batería
topics: [circuitos]
paper: false
---
# pt
Um resistor de resistência $R$ é ligado em série a uma bateria com fem $\mathcal E$ e resistência interna $r$. Supondo que o valor de $r$ seja fixo, qual é a taxa máxima de dissipação de energia no resistor?

- [x] $P=\dfrac{\mathcal E^2}{4r}$
- [ ] $P=\dfrac{\mathcal E^2}{r}$
- [ ] $P=\dfrac{\mathcal E^2}{2r}$
- [ ] $P=\dfrac{2\mathcal E^2}{r}$
- [ ] $P=\dfrac{4\mathcal E^2}{r}$

# es
Un resistor de resistencia $R$ se conecta en serie a una batería con fem $\mathcal E$ y resistencia interna $r$. Si el valor de $r$ es fijo, ¿cuál es la potencia máxima que se puede disipar en el resistor?

# pistas
1. La corriente es $i=\mathcal E/(R+r)$. Escribe la potencia en el resistor, $P=i^2R$, como función de $R$.
2. $P$ se anula si $R=0$ y también si $R\to\infty$, así que tiene un máximo en el medio. Deriva e iguala a cero.

# errores

1. Es la potencia con la batería en cortocircuito, $R=0$. Toda se disipa dentro de la batería y el resistor no recibe nada.
2. Es la potencia total que entrega la fem cuando $R=r$. La mitad se queda en la resistencia interna.
3. Es más de lo que la fem puede entregar. Su potencia es $\mathcal Ei$, y la corriente nunca pasa de $\mathcal E/r$.
4. Pone el 4 en el numerador. Es más de lo que la fem puede entregar, que como máximo es $\mathcal E^2/r$.

# solución
Escribimos la potencia en función de $R$, buscamos dónde se anula su derivada y evaluamos la potencia ahí.

**La potencia.** Las dos resistencias están en serie, así que la corriente es $i=\mathcal E/(R+r)$. El resistor disipa

$$P(R)=i^2R=\frac{\mathcal E^2R}{(R+r)^2}$$

**La derivada.** Por la regla del cociente,

$$\frac{\dd P}{\dd R}=\mathcal E^2\,\frac{(R+r)^2-2R(R+r)}{(R+r)^4}$$

Cancelamos un factor $(R+r)$, y $(R+r)-2R=r-R$:

$$\frac{\dd P}{\dd R}=\mathcal E^2\,\frac{r-R}{(R+r)^3}$$

**El máximo.** Se anula en $R=r$. La derivada es positiva para $R<r$ y negativa para $R>r$, así que es un máximo. Al reemplazar $R=r$,

$$P_{\text{máx}}=\frac{\mathcal E^2r}{(2r)^2}=\frac{\mathcal E^2}{4r}$$

**Para recordar.** La mayor potencia se entrega cuando la resistencia externa iguala a la interna. En ese punto la batería pierde dentro de sí tanta energía como la que entrega.

**Error común.** $\mathcal E^2/r$ es la potencia que la batería disipa en su interior cuando está en cortocircuito, con $R=0$. Ahí el resistor no recibe nada.
