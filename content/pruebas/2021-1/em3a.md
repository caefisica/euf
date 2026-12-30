---
title: Dos capacitores cilíndricos y su energía
topics: [electrostatica]
paper: true
---
# pt
Considere dois capacitores cilíndricos, cada um deles formado por duas cascas cilíndricas coaxiais muito finas e longas, de comprimento $L$. A casca interna está carregada com carga $+Q$ e a casca externa está carregada com carga $-Q$. As cascas do primeiro capacitor têm raios $a$ e $b$, enquanto que as do segundo capacitor têm raios $a$ e $b'$ (considere $b>a$ e $b'>a$). Qual deve ser o valor de $b'$ para que a energia potencial elétrica total acumulada no campo elétrico do segundo capacitor seja metade da energia potencial elétrica total acumulada no campo elétrico do primeiro capacitor? Encontre $b'$ em termos de $a$ e $b$.

- [x] $b'=a^{\frac12}b^{\frac12}$
- [ ] $b'=\dfrac{b^2}{a}$
- [ ] $b'=\dfrac{b^3}{a^2}$
- [ ] $b'=\dfrac{b^2}{2a}$
- [ ] $b'=a^{\frac34}b^{\frac14}$

# es
Considera dos capacitores cilíndricos, cada uno formado por dos cáscaras cilíndricas coaxiales muy delgadas y largas, de longitud $L$. La cáscara interna tiene carga $+Q$ y la externa, carga $-Q$. Las cáscaras del primer capacitor tienen radios $a$ y $b$, y las del segundo tienen radios $a$ y $b'$ (considera $b>a$ y $b'>a$). ¿Cuánto debe valer $b'$ para que la energía potencial eléctrica total acumulada en el campo eléctrico del segundo capacitor sea la mitad de la acumulada en el campo eléctrico del primero? Expresa $b'$ en función de $a$ y $b$.

# pistas
1. Solo hay campo entre las cáscaras. La ley de Gauss da cómo depende de $r$.
2. La densidad de energía es $\epsilon_0E^2/2$. Intégrala en el volumen entre las cáscaras.
3. La carga es la misma en los dos capacitores, así que la energía es proporcional a $\ln(\text{radio externo}/a)$.

# errores

1. Pide el doble de energía en lugar de la mitad. Sale $b'>b$, y con la misma carga un volumen mayor guarda más energía.
2. Da el triple de energía, porque $\frac{b'}a=\left(\frac ba\right)^3$. Para guardar la mitad, $b'$ debe ser menor que $b$.
3. Con $b$ cercano a $a$ daría $b'\approx\frac a2$, menor que el radio interno. $b'$ tiene que estar entre $a$ y $b$.
4. Da la cuarta parte de la energía, porque $\frac{b'}a=\left(\frac ba\right)^{1/4}$. Para la mitad, el exponente es $\frac12$.

# solución
**El campo.** Las cáscaras son muy largas, así que el campo es radial y solo depende de la distancia $r$ al eje. Se aplica la ley de Gauss a un cilindro de radio $r$ y longitud $L$, con $a<r<b$. El flujo sale solo por la pared lateral, y la carga encerrada es $Q$:

$$E\,(2\pi rL)=\frac Q{\epsilon_0}\quad\Rightarrow\quad E=\frac Q{2\pi\epsilon_0Lr}$$

Dentro de la cáscara interna no hay carga encerrada, y fuera de la externa la carga total es cero. En esas dos regiones $E=0$.

**La energía.** La densidad de energía del campo es $u=\frac{\epsilon_0E^2}2$. Una capa de radio $r$ y espesor $\dd r$ tiene volumen $2\pi rL\,\dd r$:

$$U=\int_a^b\frac{\epsilon_0}2\left(\frac Q{2\pi\epsilon_0Lr}\right)^22\pi rL\,\dd r$$

Se simplifican las constantes y queda $\frac1r$ en el integrando:

$$U=\frac{Q^2}{4\pi\epsilon_0L}\int_a^b\frac{\dd r}r=\frac{Q^2}{4\pi\epsilon_0L}\ln\left(\frac ba\right)$$

**La condición.** El segundo capacitor tiene las mismas $Q$, $L$ y $a$. Su energía es la misma expresión con $b'$ en lugar de $b$. Se pide $U'=\frac U2$, y las constantes se cancelan:

$$\ln\left(\frac{b'}a\right)=\frac12\ln\left(\frac ba\right)=\ln\left(\sqrt{\frac ba}\right)$$

Los argumentos son iguales:

$$\frac{b'}a=\sqrt{\frac ba}\quad\Rightarrow\quad b'=a\sqrt{\frac ba}=a^{\frac12}b^{\frac12}$$

**Comprobación.** $b'$ es la media geométrica de $a$ y $b$, así que está entre los dos. Tiene sentido: con la misma carga el campo es el mismo, y para guardar menos energía hace falta menos volumen. Las opciones con $b'>b$ no pueden ser.

**Error común.** Pedir que la segunda energía sea el doble en lugar de la mitad. Sale $\frac{b'}a=\left(\frac ba\right)^2$, es decir, $b'=\frac{b^2}a$, que está entre las opciones.
