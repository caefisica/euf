---
title: Incertidumbre de una fuerza medida con F = ma
topics: [newton]
paper: false
---
# pt
O módulo da força $F$ que atua em um objeto pode ser obtido medindo-se tanto a massa $m$ do objeto quanto o módulo de sua aceleração $a$, com $F=ma$. Assuma que as medidas de $a$ e $m$ sejam descorrelacionadas e com incertezas $\sigma_a$ e $\sigma_m$, respectivamente. Neste caso, a incerteza para o módulo da força, normalizado por $F$, $\sigma_F/F$, é

- [x] $\sqrt{\left(\dfrac{\sigma_m}{m}\right)^2+\left(\dfrac{\sigma_a}{a}\right)^2}$
- [ ] $\dfrac{\sigma_m}{m}+\dfrac{\sigma_a}{a}$
- [ ] $\left(\dfrac{\sigma_m}{m}\right)^2+\left(\dfrac{\sigma_a}{a}\right)^2$
- [ ] $\sqrt{\dfrac{\sigma_m}{m}+\dfrac{\sigma_a}{a}}$
- [ ] $\dfrac{\sigma_m\sigma_a}{ma}$

# es
El módulo de la fuerza $F$ que actúa sobre un objeto se puede obtener midiendo la masa $m$ del objeto y el módulo de su aceleración $a$, con $F=ma$. Supón que las medidas de $a$ y $m$ no están correlacionadas y que sus incertidumbres son $\sigma_a$ y $\sigma_m$, respectivamente. En este caso, la incertidumbre del módulo de la fuerza, normalizada por $F$, $\sigma_F/F$, es

# pistas
1. Las medidas no están correlacionadas. ¿Se suman sus incertidumbres directamente, o sus varianzas?
2. La propagación de incertidumbres dice $\sigma_F^2=\left(\dfrac{\partial F}{\partial m}\right)^2\sigma_m^2+\left(\dfrac{\partial F}{\partial a}\right)^2\sigma_a^2$.

# errores

1. Suma los errores relativos, como si siempre empujaran hacia el mismo lado. Si no están correlacionados, se suman sus cuadrados.
2. Es $(\sigma_F/F)^2$. Falta sacar la raíz.
3. Saca la raíz sin haber elevado los errores al cuadrado. Si $\sigma_a=0$, daría $\sqrt{\sigma_m/m}$ en vez de $\sigma_m/m$.
4. Multiplica los errores relativos. Si $a$ fuera exacta, la fuerza no tendría error, aunque la masa sí lo tuviera.

# solución
**Propagación de errores.** Un error pequeño $\delta m$ en la masa y otro $\delta a$ en la aceleración cambian la fuerza en

$$\delta F=\frac{\partial F}{\partial m}\,\delta m+\frac{\partial F}{\partial a}\,\delta a$$

La varianza $\sigma_F^2$ es el promedio de $\delta F^2$. Al elevar al cuadrado aparece un término cruzado con $\delta m\,\delta a$. Las medidas no están correlacionadas, así que su promedio es cero y quedan los dos cuadrados:

$$\sigma_F^2=\left(\frac{\partial F}{\partial m}\right)^2\sigma_m^2+\left(\frac{\partial F}{\partial a}\right)^2\sigma_a^2$$

**Derivadas.** Con $F=ma$,

$$\frac{\partial F}{\partial m}=a,\qquad\frac{\partial F}{\partial a}=m$$

$$\sigma_F^2=a^2\sigma_m^2+m^2\sigma_a^2$$

**Error relativo.** Se divide entre $F^2=m^2a^2$. En el primer término se cancela $a^2$ y en el segundo $m^2$:

$$\frac{\sigma_F^2}{F^2}=\frac{\sigma_m^2}{m^2}+\frac{\sigma_a^2}{a^2}$$

Se saca la raíz:

$$\frac{\sigma_F}{F}=\sqrt{\left(\frac{\sigma_m}{m}\right)^2+\left(\frac{\sigma_a}{a}\right)^2}$$

**Comprobación.** Si $\sigma_a=0$, queda $\sigma_F/F=\sigma_m/m$: el error relativo de la masa pasa entero a la fuerza. Con errores de $3\,\%$ y $4\,\%$ resulta $5\,\%$.

**Error común.** La suma directa, que daría $7\,\%$, supone que los dos errores siempre empujan hacia el mismo lado. Eso no pasa si no están correlacionados.
