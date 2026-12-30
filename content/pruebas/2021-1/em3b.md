---
title: Energía de un capacitor cilíndrico
topics: [electrostatica]
paper: true
---
# pt
Um capacitor cilíndrico é formado por duas cascas cilíndricas coaxiais muito finas e longas, de comprimento $L$ e raios $a$ e $b$ ($b>a$). A casca interna está carregada com carga $+Q$ e a casca externa está carregada com carga $-Q$. Qual é a energia potencial elétrica total $U_{tot}$ armazenada no capacitor?

- [x] $U_{tot}=\dfrac{Q^2}{4\pi\epsilon_0L}\ln\left(\dfrac ba\right)$
- [ ] $U_{tot}=\dfrac{Q^2}{2\pi\epsilon_0L}\ln\left(\dfrac ba\right)$
- [ ] $U_{tot}=\dfrac{Q^2}{2\pi\epsilon_0L}\ln\left(\dfrac{b}{b-a}\right)$
- [ ] $U_{tot}=\dfrac{Q^2}{4\pi\epsilon_0L^2}(b-a)$ $\ln\left(\dfrac ba\right)$
- [ ] $U_{tot}=\dfrac{Q^2}{2\pi\epsilon_0L^2}(2b-a)$ $\ln\left(\dfrac{b}{b-a}\right)$

# es
Un capacitor cilíndrico está formado por dos cáscaras cilíndricas coaxiales muy delgadas y largas, de longitud $L$ y radios $a$ y $b$ ($b>a$). La cáscara interna tiene carga $+Q$ y la externa, carga $-Q$. ¿Cuál es la energía potencial eléctrica total $U_{tot}$ almacenada en el capacitor?

# pistas
1. Solo hay campo entre las cáscaras. La ley de Gauss da cómo depende de $r$.
2. Puedes integrar la densidad de energía $\epsilon_0E^2/2$ entre $a$ y $b$, o hallar la diferencia de potencial $V$ y usar $U=QV/2$.

# errores

1. Usa $U=QV$ y olvida el $\frac12$. Mientras el capacitor se carga, el potencial crece desde cero hasta $V$.
2. Se hace infinita cuando $b$ se acerca a $a$. En ese caso no queda volumen con campo, y la energía debe tender a cero.
3. Va con $\frac1{L^2}$. El campo va con $\frac1L$ y su cuadrado con $\frac1{L^2}$, pero el volumen aporta un $L$ y queda $\frac1L$.
4. Va con $\frac1{L^2}$, cuando debe ir con $\frac1L$. Además, se hace infinita cuando $b$ se acerca a $a$, y ahí la energía debe tender a cero.

# solución
**El campo.** Las cáscaras son muy largas, así que el campo es radial y solo depende de la distancia $r$ al eje. Se aplica la ley de Gauss a un cilindro de radio $r$ y longitud $L$, con $a<r<b$. El flujo sale solo por la pared lateral, y la carga encerrada es $Q$:

$$E\,(2\pi rL)=\frac Q{\epsilon_0}\quad\Rightarrow\quad E=\frac Q{2\pi\epsilon_0Lr}$$

Dentro de la cáscara interna no hay carga encerrada, y fuera de la externa la carga total es cero. En esas dos regiones $E=0$.

**La energía.** La densidad de energía del campo es $u=\frac{\epsilon_0E^2}2$. Una capa de radio $r$ y espesor $\dd r$ tiene volumen $2\pi rL\,\dd r$:

$$U=\int_a^b\frac{\epsilon_0}2\left(\frac Q{2\pi\epsilon_0Lr}\right)^22\pi rL\,\dd r$$

Se simplifican las constantes y queda $\frac1r$ en el integrando:

$$U=\frac{Q^2}{4\pi\epsilon_0L}\int_a^b\frac{\dd r}r=\frac{Q^2}{4\pi\epsilon_0L}\ln\left(\frac ba\right)$$

**Comprobación.** La diferencia de potencial entre las cáscaras es

$$V=\int_a^bE\,\dd r=\frac Q{2\pi\epsilon_0L}\ln\left(\frac ba\right)$$

y $U=\frac{QV}2$ da el mismo resultado. Además, cuando $b\to a$ no queda volumen con campo y la energía se anula.

**Error común.** Usar $U=QV$ y olvidar el $\frac12$. Sale el doble, que está entre las opciones. El $\frac12$ aparece porque, mientras el capacitor se carga, el potencial crece desde cero hasta $V$.
