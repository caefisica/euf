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

# solución
Para medidas no correlacionadas se suman las varianzas, cada una con el cuadrado de su derivada:

$$\sigma_F^2=\left(\frac{\partial F}{\partial m}\right)^2\sigma_m^2+\left(\frac{\partial F}{\partial a}\right)^2\sigma_a^2$$

Con $F=ma$ las derivadas son $a$ y $m$:

$$\sigma_F^2=a^2\sigma_m^2+m^2\sigma_a^2$$

Dividimos entre $F^2=m^2a^2$ y sacamos la raíz:

$$\frac{\sigma_F}{F}=\sqrt{\left(\frac{\sigma_m}{m}\right)^2+\left(\frac{\sigma_a}{a}\right)^2}$$

**Comprobación.** Si $\sigma_a=0$, queda $\sigma_F/F=\sigma_m/m$: el error relativo de la masa pasa entero a la fuerza. Con errores de $3\,\%$ y $4\,\%$ resulta $5\,\%$.

**Error común.** La suma directa, que daría $7\,\%$, supone que los dos errores siempre empujan hacia el mismo lado. Eso no pasa si no están correlacionados.
