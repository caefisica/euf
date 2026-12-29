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

# errores

1. Pone $4\pi r$ en lugar de $2\pi r$, el largo de la circunferencia. En $r=b$ daría la mitad del campo de toda la corriente.
2. Suma las áreas en vez de restarlas. La sección del conductor es $\pi(b^2-a^2)$, porque el centro está hueco.
3. Pone $4\pi r$ en lugar de $2\pi r$ y suma las áreas. La sección del conductor es $\pi(b^2-a^2)$.
4. No se anula en $r=a$, y el hueco no encierra corriente. El área encerrada es $\pi(r^2-a^2)$.

# solución
La corriente tiene simetría cilíndrica, así que $\mathbf B$ da vueltas alrededor del eje y su módulo depende solo de $r$. La ley de Ampère en una circunferencia de radio $r$ lo relaciona con la corriente que esa circunferencia encierra.

**La densidad de corriente.** El material ocupa la región $a<r<b$, cuya sección tiene área $\pi b^2-\pi a^2$. La corriente se reparte de manera uniforme:

$$J=\frac{I}{\pi(b^2-a^2)}$$

**La corriente encerrada.** Una circunferencia de radio $r$, con $a<r<b$, encierra solo el anillo entre $a$ y $r$. Multiplicamos $J$ por el área de ese anillo, y $\pi$ se cancela:

$$I_{\mathrm{enc}}=J\,\pi(r^2-a^2)=I\,\frac{r^2-a^2}{b^2-a^2}$$

**La ley de Ampère.** $\mathbf B$ es tangente a la circunferencia y tiene el mismo módulo en toda ella, así que su circulación es $B\,(2\pi r)$. Dentro del material la permeabilidad es $\mu$:

$$B\,(2\pi r)=\mu I_{\mathrm{enc}}=\mu I\,\frac{r^2-a^2}{b^2-a^2}$$

Dividimos entre $2\pi r$:

$$B(r)=\frac{\mu I}{2\pi r}\,\frac{(r^2-a^2)}{(b^2-a^2)}$$

**Comprobación.** En $r=a$ da $B=0$, porque el hueco no encierra corriente. En $r=b$ el segundo factor vale 1 y queda $\mu I/(2\pi b)$, el campo de toda la corriente. Solo una opción cumple las dos condiciones.
