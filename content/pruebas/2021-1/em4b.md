---
title: Inductancia de dos hilos paralelos
topics: [induccion, magnetostatica]
paper: true
---
# pt
Considere dois fios longos paralelos, ambos com raio $a$. Os eixos centrais dos fios são separados por uma distância $D=20a$. Os fios transportam correntes elétricas iguais, mas com sentidos contrários. Desprezando o fluxo no interior dos fios, qual é a indutância $L$ de um comprimento $l$ deste par de fios?

- [x] $L=\dfrac{\mu_0l}{\pi}\ln(19)$
- [ ] $L=\dfrac{\mu_0l}{4\pi}\ln(19)$
- [ ] $L=\dfrac{\mu_0l}{\pi}\ln(21)$
- [ ] $L=\dfrac{\mu_0l}{4\pi}\ln(21)$
- [ ] $L=\dfrac{\mu_0l}{4\pi}\ln\left(\sqrt{19}\right)$

# es
Considera dos hilos largos y paralelos, los dos de radio $a$. Los ejes centrales de los hilos están separados una distancia $D=20a$. Los hilos llevan corrientes eléctricas iguales, pero de sentidos contrarios. Si se desprecia el flujo en el interior de los hilos, ¿cuál es la inductancia $L$ de un tramo de longitud $l$ de este par de hilos?

# pistas
1. La inductancia es $L=\Phi/I$. Halla el flujo por el rectángulo de longitud $l$ que queda entre los dos hilos.
2. Entre los hilos, ¿los campos de las dos corrientes se suman o se restan?
3. Con el origen en el eje de un hilo, la región sin metal empieza en su superficie y termina en la superficie del otro, no en su eje.

# errores

1. Es la cuarta parte. Cada hilo aporta $\frac{\mu_0l}{2\pi}$, y los dos flujos se suman: queda $\frac{\mu_0l}\pi$.
2. Integra hasta $D+a=21a$, el borde lejano del otro hilo. Así cuenta el flujo en el interior del metal, que hay que despreciar.
3. Integra hasta $D+a=21a$, el borde lejano del otro hilo, y además el factor es la cuarta parte del correcto, $\frac{\mu_0l}\pi$.
4. La raíz agrega un $\frac12$ que no aparece en la integral de $\frac1r$, y el factor $\frac{\mu_0l}{4\pi}$ ya era la cuarta parte del correcto.

# solución
**El campo de un hilo.** Un hilo largo con corriente $I$ produce, a una distancia $r$ de su eje y fuera del metal, el campo de la ley de Ampère:

$$B\,(2\pi r)=\mu_0I\quad\Rightarrow\quad B=\frac{\mu_0I}{2\pi r}$$

**El sentido de los dos campos.** Las corrientes son opuestas. En la región entre los hilos, la regla de la mano derecha da el mismo sentido para los dos campos, perpendicular al plano de los hilos. Los flujos se suman.

**El flujo de un hilo.** El área es un rectángulo de longitud $l$ en el plano de los hilos. Como se desprecia el flujo en el metal, va desde la superficie de un hilo, $r=a$, hasta la superficie del otro, $r=D-a=19a$. Una franja de ancho $\dd r$ tiene área $l\,\dd r$:

$$\Phi_1=\int_a^{19a}\frac{\mu_0I}{2\pi r}\,l\,\dd r=\frac{\mu_0Il}{2\pi}\ln(19)$$

**La inductancia.** Por simetría, el otro hilo aporta el mismo flujo, y $\Phi=2\Phi_1$. La inductancia es el flujo por unidad de corriente:

$$L=\frac\Phi I=\frac{2\Phi_1}I=\frac{\mu_0l}\pi\ln(19)$$

**Comprobación.** Como $\frac{\mu_0}\pi=4\times10^{-7}\ \mathrm{H/m}$ y $\ln19\approx2{,}9$, un metro de este par tiene $L\approx1{,}2\ \mathrm{\mu H}$, un valor normal para un cable de dos hilos.

**Error común.** Integrar hasta $D+a=21a$, el borde lejano del otro hilo. Eso cuenta el flujo dentro del metal, que el enunciado pide despreciar. Otro error es contar un solo hilo, que da $\frac{\mu_0l}{2\pi}$.
