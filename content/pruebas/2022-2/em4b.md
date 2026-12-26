---
title: Campo a la mitad del espesor de un conductor hueco
topics: [magnetostatica]
paper: true
---
# pt
Um condutor cilíndrico longo, de raio interno $a$, raio externo $b$ e permeabilidade $\mu$ transporta uma corrente elétrica $I$. Considere a densidade de corrente no condutor uniforme. Qual é o módulo do campo magnético $\mathbf B(r)$ em $r=(a+b)/2$, onde $r$ é a distância ao eixo de simetria do cilindro?

- [x] $B(r)=\dfrac{\mu I}{4\pi}\,\dfrac{[(a+b)^2-4a^2]}{(a+b)^2(b-a)}$
- [ ] $B(r)=\dfrac{\mu I}{2\pi}\,\dfrac{[(a-b)^2-a^2]}{(a+b)^2(b-a)}$
- [ ] $B(r)=\dfrac{\mu I}{2\pi}\,\dfrac{[(a-b)^2-4b^2]}{(a+b)(b-a)^2}$
- [ ] $B(r)=\dfrac{\mu I}{4\pi}\,\dfrac{[(a+b)^2-2a^2]}{(a+b)(b-a)^2}$
- [ ] $B(r)=\dfrac{\mu I}{2\pi}\,\dfrac{[(a+b)^2-2a^2]}{(a+b)^2(b-a)}$

# es
Un conductor cilíndrico largo, de radio interno $a$, radio externo $b$ y permeabilidad $\mu$, transporta una corriente eléctrica $I$. Considera que la densidad de corriente en el conductor es uniforme. ¿Cuál es el módulo del campo magnético $\mathbf B(r)$ en $r=(a+b)/2$, donde $r$ es la distancia al eje de simetría del cilindro?

# pistas
1. Usa la ley de Ampère con una circunferencia de radio $r$, centrada en el eje, que pase por dentro del material.
2. La corriente encerrada es $I$ por la razón entre las áreas de dos anillos: el que va de $a$ a $r$ y el que va de $a$ a $b$.
3. Reemplaza $r=(a+b)/2$ al final, y factoriza $b^2-a^2=(b-a)(b+a)$.

# solución
El punto $r=(a+b)/2$ está dentro del material. Con densidad de corriente uniforme, la corriente encerrada es proporcional al área:

$$I_{\mathrm{enc}}=I\,\frac{r^2-a^2}{b^2-a^2}$$

Por la ley de Ampère, $B\,(2\pi r)=\mu I_{\mathrm{enc}}$:

$$B(r)=\frac{\mu I}{2\pi r}\,\frac{r^2-a^2}{b^2-a^2}$$

Ahora reemplazamos $r=(a+b)/2$ en cada parte:

$$\frac{\mu I}{2\pi r}=\frac{\mu I}{\pi(a+b)}$$

$$r^2-a^2=\frac{(a+b)^2-4a^2}{4}$$

Con $b^2-a^2=(b-a)(a+b)$ queda

$$B=\frac{\mu I}{4\pi}\,\frac{[(a+b)^2-4a^2]}{(a+b)^2(b-a)}$$

**Comprobación.** Con $a=0$ el conductor es macizo y la fórmula da $\mu I/(4\pi b)$. Un cilindro macizo tiene $B=\mu Ir/(2\pi b^2)$, que en $r=b/2$ vale lo mismo.
