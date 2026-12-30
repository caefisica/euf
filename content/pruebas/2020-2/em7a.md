---
title: Conductor con forma de frijol en un campo uniforme
topics: [electrostatica]
paper: false
---
# pt
Um condutor neutro na forma de um caroço de feijão é posto em uma região do espaço onde há um campo elétrico uniforme $\vec E_0$. A presença deste condutor gera contribuições adicionais ao campo elétrico, dando origem a um novo campo elétrico total $\vec E$.

Para regiões bem distantes do condutor, as contribuições adicionais devido ao condutor $|\vec E-\vec E_0|$ decaem com a distância $r$ como:

- [x] $|\vec E-\vec E_0|\propto r^{-3}$
- [ ] $|\vec E-\vec E_0|\propto r^{-1}$
- [ ] $|\vec E-\vec E_0|\propto r^{-2}$
- [ ] $|\vec E-\vec E_0|\propto r^{-4}$
- [ ] $|\vec E-\vec E_0|\propto\ee^{-r/r_0}$, onde $r_0$ é proporcional às dimensões do condutor.

# es
Un conductor neutro con forma de frijol se coloca en una región del espacio donde hay un campo eléctrico uniforme $\vec E_0$. La presencia de este conductor genera contribuciones adicionales al campo eléctrico y da origen a un nuevo campo eléctrico total $\vec E$.

En regiones muy alejadas del conductor, las contribuciones adicionales debidas al conductor $|\vec E-\vec E_0|$ decaen con la distancia $r$ como:

- [x] $|\vec E-\vec E_0|\propto r^{-3}$
- [ ] $|\vec E-\vec E_0|\propto r^{-1}$
- [ ] $|\vec E-\vec E_0|\propto r^{-2}$
- [ ] $|\vec E-\vec E_0|\propto r^{-4}$
- [ ] $|\vec E-\vec E_0|\propto\ee^{-r/r_0}$, donde $r_0$ es proporcional a las dimensiones del conductor.

# pistas
1. Lejos de una distribución de cargas, la forma exacta no importa. Usa la expansión multipolar y busca el primer término que no se anula.
2. El conductor es neutro. ¿Qué término elimina eso?
3. El campo externo separa las cargas del conductor: unas van hacia un lado y las opuestas hacia el otro.

# errores

1. Así decae el potencial de una carga, o el campo de una línea infinita. El conductor es pequeño y neutro.
2. Así decae el campo de una carga neta, y el conductor es neutro. También es como decae el potencial del dipolo, pero se pide el campo.
3. Así decae el campo de un cuadrupolo. El campo externo separa las cargas del conductor y crea un dipolo, que domina a grandes distancias.
4. Un decaimiento exponencial necesita cargas libres alrededor que apantallen el campo. Aquí fuera del conductor no hay ninguna.

# solución
**De dónde viene la contribución.** El campo $\vec E_0$ mueve cargas en el conductor y las acumula en su superficie. La diferencia $\vec E-\vec E_0$ es el campo de esas cargas inducidas.

**Lejos del conductor.** El campo de cualquier distribución limitada de cargas se puede escribir como una suma de términos que decaen cada vez más rápido:

- monopolo, con la carga total $Q$: campo $\propto Q/r^2$;
- dipolo, con el momento dipolar $p$: campo $\propto p/r^3$;
- cuadrupolo: campo $\propto1/r^4$, y así sucesivamente.

A grandes distancias domina el primero que no sea cero.

**Qué términos quedan.** El conductor es neutro, así que $Q=0$ y el monopolo desaparece. El dipolo no: $\vec E_0$ empuja las cargas positivas hacia un lado y las negativas hacia el otro, y eso crea un momento $\vec p\ne0$. Entonces

$$|\vec E-\vec E_0|\propto\frac1{r^3}$$

La forma de frijol cambia el valor de $\vec p$ y los términos siguientes, pero no la potencia de $r$.

**Comprobación.** Para una esfera conductora de radio $R$ la solución es exacta: $\vec p=4\pi\epsilon_0R^3\vec E_0$, y su campo decae como $r^{-3}$.

**Error común.** Elegir $r^{-2}$. Así decae el **potencial** del dipolo. El campo es su derivada y tiene una potencia más.
