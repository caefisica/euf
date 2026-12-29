---
title: Resistencia que recibe la mayor potencia
topics: [circuitos]
paper: false
---
# pt
Um resistor de resistência $R$ é ligado em série a uma bateria com fem $\mathcal E$ e resistência interna $r$. Supondo que o valor de $r$ seja fixo, para qual valor de $R$ a taxa de dissipação de energia no resistor é máxima?

- [x] $R=r$
- [ ] $R=2r$
- [ ] $R=4r$
- [ ] $R=r/2$
- [ ] $R=r/4$

# es
Un resistor de resistencia $R$ se conecta en serie a una batería con fem $\mathcal E$ y resistencia interna $r$. Si el valor de $r$ es fijo, ¿para qué valor de $R$ es máxima la potencia que se disipa en el resistor?

# pistas
1. La corriente es $i=\mathcal E/(R+r)$. Escribe la potencia en el resistor, $P=i^2R$, como función de $R$.
2. $P$ se anula si $R=0$ y también si $R\to\infty$, así que tiene un máximo en el medio. Deriva e iguala a cero.

# errores

1. Da $P=\frac29\frac{\mathcal E^2}r\approx0{,}22\frac{\mathcal E^2}r$. Con $R=r$ la potencia es mayor: $0{,}25\frac{\mathcal E^2}r$.
2. Da $P=\frac4{25}\frac{\mathcal E^2}r=0{,}16\frac{\mathcal E^2}r$. Con una resistencia tan grande la corriente baja demasiado.
3. Da $P=\frac29\frac{\mathcal E^2}r\approx0{,}22\frac{\mathcal E^2}r$, lo mismo que $R=2r$. El máximo está entre los dos, en $R=r$.
4. Da $P=\frac4{25}\frac{\mathcal E^2}r=0{,}16\frac{\mathcal E^2}r$. La corriente es alta, pero casi toda la energía se queda en la resistencia interna.

# solución
Escribimos la potencia en función de $R$ y buscamos dónde se anula su derivada.

**La potencia.** Las dos resistencias están en serie, así que la corriente es $i=\mathcal E/(R+r)$. El resistor disipa

$$P(R)=i^2R=\frac{\mathcal E^2R}{(R+r)^2}$$

**La derivada.** Por la regla del cociente,

$$\frac{\dd P}{\dd R}=\mathcal E^2\,\frac{(R+r)^2-2R(R+r)}{(R+r)^4}$$

Cancelamos un factor $(R+r)$, y $(R+r)-2R=r-R$:

$$\frac{\dd P}{\dd R}=\mathcal E^2\,\frac{r-R}{(R+r)^3}$$

**El máximo.** Se anula cuando el numerador es cero, es decir, en $R=r$. La derivada es positiva para $R<r$ y negativa para $R>r$, así que es un máximo.

**Para recordar.** La mayor potencia se entrega cuando la resistencia externa iguala a la interna. En ese punto la batería pierde dentro de sí tanta energía como la que entrega.

**Error común.** Bajar $R$ aumenta la corriente, pero no siempre la potencia en el resistor: con $R=0$ la corriente es máxima y el resistor no recibe nada.
