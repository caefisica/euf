---
title: Incertidumbre de una aceleración medida con a = F/m
topics: [newton]
paper: false
---
# pt
O módulo da aceleração $a$ de um objeto pode ser obtido medindo-se tanto a massa $m$ do objeto quanto o módulo da força $F$ que atua sobre ele, com $a=F/m$. Assuma que as medidas de $F$ e $m$ sejam descorrelacionadas e com incertezas $\sigma_F$ e $\sigma_m$, respectivamente. Neste caso, a incerteza para o módulo da aceleração, normalizado por $a$, $\sigma_a/a$, é

- [x] $\sqrt{\left(\dfrac{\sigma_m}{m}\right)^2+\left(\dfrac{\sigma_F}{F}\right)^2}$
- [ ] $\dfrac{\sigma_m}{m}+\dfrac{\sigma_F}{F}$
- [ ] $\left(\dfrac{\sigma_m}{m}\right)^2+\left(\dfrac{\sigma_F}{F}\right)^2$
- [ ] $\sqrt{\dfrac{\sigma_m}{m}+\dfrac{\sigma_F}{F}}$
- [ ] $\dfrac{\sigma_Fm}{\sigma_mF}$

# es
El módulo de la aceleración $a$ de un objeto se puede obtener midiendo la masa $m$ del objeto y el módulo de la fuerza $F$ que actúa sobre él, con $a=F/m$. Supón que las medidas de $F$ y $m$ no están correlacionadas y que sus incertidumbres son $\sigma_F$ y $\sigma_m$, respectivamente. En este caso, la incertidumbre del módulo de la aceleración, normalizada por $a$, $\sigma_a/a$, es

# pistas
1. Las medidas no están correlacionadas. ¿Se suman sus incertidumbres directamente, o sus varianzas?
2. La propagación de incertidumbres dice $\sigma_a^2=\left(\dfrac{\partial a}{\partial F}\right)^2\sigma_F^2+\left(\dfrac{\partial a}{\partial m}\right)^2\sigma_m^2$.
3. La derivada respecto de $m$ es negativa. ¿Importa el signo después de elevarla al cuadrado?

# errores

1. Suma los errores relativos, como si siempre se reforzaran. Si no están correlacionados, se suman sus cuadrados.
2. Es $(\sigma_a/a)^2$. Falta sacar la raíz.
3. Saca la raíz sin haber elevado los errores al cuadrado. Si $\sigma_m=0$, daría $\sqrt{\sigma_F/F}$ en vez de $\sigma_F/F$.
4. Divide los errores relativos, igual que se dividen $F$ y $m$. Con una masa casi exacta, el error de $a$ sería enorme.

# solución
**Propagación de errores.** Un error pequeño $\delta F$ en la fuerza y otro $\delta m$ en la masa cambian la aceleración en

$$\delta a=\frac{\partial a}{\partial F}\,\delta F+\frac{\partial a}{\partial m}\,\delta m$$

La varianza $\sigma_a^2$ es el promedio de $\delta a^2$. Al elevar al cuadrado aparece un término cruzado con $\delta F\,\delta m$. Las medidas no están correlacionadas, así que su promedio es cero y quedan los dos cuadrados:

$$\sigma_a^2=\left(\frac{\partial a}{\partial F}\right)^2\sigma_F^2+\left(\frac{\partial a}{\partial m}\right)^2\sigma_m^2$$

**Derivadas.** Con $a=F/m$,

$$\frac{\partial a}{\partial F}=\frac1m=\frac aF,\qquad\frac{\partial a}{\partial m}=-\frac{F}{m^2}=-\frac am$$

El signo menos desaparece al elevar al cuadrado:

$$\sigma_a^2=\frac{a^2}{F^2}\,\sigma_F^2+\frac{a^2}{m^2}\,\sigma_m^2$$

**Error relativo.** Se divide entre $a^2$ y se saca la raíz:

$$\frac{\sigma_a}{a}=\sqrt{\left(\frac{\sigma_m}{m}\right)^2+\left(\frac{\sigma_F}{F}\right)^2}$$

**Comprobación.** Si $\sigma_m=0$, queda $\sigma_a/a=\sigma_F/F$, como debe ser cuando $m$ es un número exacto. Con errores de $3\,\%$ y $4\,\%$ resulta $5\,\%$.

**Error común.** La suma directa, que daría $7\,\%$, supone que los dos errores siempre se refuerzan. Eso no pasa si no están correlacionados.
