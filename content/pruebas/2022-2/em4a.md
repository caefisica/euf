---
title: Campo dentro de un conductor cilíndrico hueco
topics: [magnetostatica]
paper: true
---
# pt
Um condutor cilíndrico longo, de raio interno $a$, raio externo $b$ e permeabilidade $\mu$ transporta uma corrente elétrica $I$. Considere a densidade de corrente no condutor uniforme. Qual é o módulo do campo magnético $\mathbf B(r)$ no interior do condutor, onde $r$ é a distância ao eixo de simetria do cilindro?

- [x] $B(r)=\dfrac{\mu I}{2\pi r}\,\dfrac{(r^2-a^2)}{(b^2-a^2)}$
- [ ] $B(r)=\dfrac{\mu I}{4\pi r}\,\dfrac{(r^2-a^2)}{(b^2-a^2)}$
- [ ] $B(r)=\dfrac{\mu I}{2\pi r}\,\dfrac{(r^2-a^2)}{(b^2+a^2)}$
- [ ] $B(r)=\dfrac{\mu I}{4\pi r}\,\dfrac{(r^2-a^2)}{(b^2+a^2)}$
- [ ] $B(r)=\dfrac{\mu I}{2\pi r}\,\dfrac{(r^2+a^2)}{(b^2-a^2)}$

# es
Un conductor cilíndrico largo, de radio interno $a$, radio externo $b$ y permeabilidad $\mu$, transporta una corriente eléctrica $I$. Considera que la densidad de corriente en el conductor es uniforme. ¿Cuál es el módulo del campo magnético $\mathbf B(r)$ en el interior del conductor, donde $r$ es la distancia al eje de simetría del cilindro?

# pistas
1. Usa la ley de Ampère con una circunferencia de radio $r$, centrada en el eje, que pase por dentro del material.
2. La corriente que encierra es solo la que pasa entre $a$ y $r$.
3. Con densidad uniforme, la corriente encerrada es proporcional al área del anillo que atraviesa.

# solución
El material ocupa la región $a<r<b$. La densidad de corriente es la corriente entre el área del anillo completo:

$$J=\frac{I}{\pi(b^2-a^2)}$$

Una circunferencia de radio $r$ encierra solo el anillo entre $a$ y $r$:

$$I_{\mathrm{enc}}=J\,\pi(r^2-a^2)=I\,\frac{r^2-a^2}{b^2-a^2}$$

Por la ley de Ampère en el material, $B\,(2\pi r)=\mu I_{\mathrm{enc}}$, y entonces

$$B(r)=\frac{\mu I}{2\pi r}\,\frac{(r^2-a^2)}{(b^2-a^2)}$$

**Comprobación.** En $r=a$ da $B=0$, porque el hueco no encierra corriente. En $r=b$ el segundo factor vale 1 y queda $\mu I/(2\pi b)$, el campo de toda la corriente. Solo una opción cumple las dos condiciones.
