---
title: Quitar la pared y la energía libre
topics: [ensembles, potenciales]
paper: true
---
# pt
Considere duas situações possíveis para um gás clássico de partículas livres/ideais de massa $m$. Na situação I, o sistema é composto por dois compartimentos completamente isolados um do outro por uma parede (fixa, impermeável e adiabática), com $N/2$ átomos em cada compartimento de volume $V/2$ e ambos mantidos à temperatura $T$ uma vez que estão em contato com o mesmo reservatório térmico. Em uma situação II, a parede é removida, e agora o sistema em equilíbrio com o reservatório à temperatura $T$ tem os mesmos $N$ átomos que passam a ocupar o volume todo $V$. A diferença entre as energias livres de Helmholtz ($\Delta F=F_{II}-F_I$) nas duas situações é dada por:

- [x] $-k_b\ln\left(\dfrac{2^N(N/2)!^2}{N!}\right)T$
- [ ] Esta diferença não pode depender da temperatura
- [ ] Esta diferença depende da temperatura mas não linearmente
- [ ] $k_b\ln\left(\dfrac{2^N(N/2)!^2}{N!}\right)$
- [ ] $k_b\ln\left(\dfrac{2^N}{N!}\right)T$

# es
Considera dos situaciones posibles para un gas clásico de partículas libres/ideales de masa $m$. En la situación I, el sistema se compone de dos compartimentos completamente aislados entre sí por una pared (fija, impermeable y adiabática), con $N/2$ átomos en cada compartimento de volumen $V/2$, ambos mantenidos a la temperatura $T$ porque están en contacto con el mismo reservorio térmico. En la situación II se quita la pared, y ahora el sistema, en equilibrio con el reservorio a temperatura $T$, tiene los mismos $N$ átomos, que pasan a ocupar todo el volumen $V$. La diferencia entre las energías libres de Helmholtz ($\Delta F=F_{II}-F_I$) de las dos situaciones es:

- [x] $-k_b\ln\left(\dfrac{2^N(N/2)!^2}{N!}\right)T$
- [ ] Esta diferencia no puede depender de la temperatura
- [ ] Esta diferencia depende de la temperatura, pero no linealmente
- [ ] $k_b\ln\left(\dfrac{2^N(N/2)!^2}{N!}\right)$
- [ ] $k_b\ln\left(\dfrac{2^N}{N!}\right)T$

# pistas
1. Para $n$ átomos idénticos en un volumen $v$, $Z=\dfrac{1}{n!}\left(\dfrac{v}{\lambda^3}\right)^n$, donde $\lambda$ es la longitud de onda térmica y solo depende de $T$ y $m$.
2. Dos sistemas independientes tienen $Z=Z_1Z_2$.
3. La energía libre es $F=-k_bT\ln Z$. La diferencia de dos logaritmos es el logaritmo de una razón.

# errores

1. La razón entre las funciones de partición no depende de $T$, pero $F=-k_bT\ln Z$ sí. La diferencia es proporcional a $T$.
2. En $\ln Z$ la temperatura se cancela al restar, porque las dos situaciones tienen la misma $\lambda$. Solo queda el factor $T$ de delante, y la dependencia es lineal.
3. Es $\Delta S$, no $\Delta F$. Faltan el factor $T$ y el signo menos: quitar la pared aumenta la entropía y baja la energía libre.
4. Falta $(N/2)!^2$, porque los átomos de cada compartimento también son idénticos entre sí. También falta el signo menos de $F=-k_bT\ln Z$.

# solución
**Un gas de $n$ átomos.** La función de partición de un átomo libre en un volumen $v$ es $\frac v{\lambda^3}$, con $\lambda=\frac h{\sqrt{2\pi mk_bT}}$, la longitud de onda térmica. Solo depende de $m$ y de $T$. Para $n$ átomos que no interactúan se multiplican los factores, y se divide entre $n!$ porque los átomos son idénticos:

$$Z(n,v)=\frac1{n!}\left(\frac v{\lambda^3}\right)^n$$

**Situación I.** Los dos compartimentos son independientes, y la función de partición total es el producto. Cada uno tiene $n=\frac N2$ átomos y $v=\frac V2$:

$$Z_{\mathrm I}=\left[\frac1{(N/2)!}\left(\frac V{2\lambda^3}\right)^{N/2}\right]^2$$

El cuadrado convierte el exponente $\frac N2$ en $N$, y el 2 del denominador sale como $2^N$:

$$Z_{\mathrm I}=\frac1{(N/2)!^2}\,\frac1{2^N}\left(\frac V{\lambda^3}\right)^N$$

**Situación II.** Sin pared hay $N$ átomos en el volumen $V$:

$$Z_{\mathrm{II}}=\frac1{N!}\left(\frac V{\lambda^3}\right)^N$$

**La energía libre.** En el ensemble canónico $F=-k_bT\ln Z$. La diferencia de logaritmos es el logaritmo de la razón:

$$\Delta F=F_{II}-F_I=-k_bT\ln\frac{Z_{\mathrm{II}}}{Z_{\mathrm I}}$$

El factor $\left(\frac V{\lambda^3}\right)^N$ es el mismo en las dos y se cancela:

$$\frac{Z_{\mathrm{II}}}{Z_{\mathrm I}}=\frac{2^N(N/2)!^2}{N!}$$

$$\Delta F=-k_b\ln\left(\frac{2^N(N/2)!^2}{N!}\right)T$$

El logaritmo no depende de $T$, así que $\Delta F$ es lineal en la temperatura.

**Comprobación.** Con $N=2$ el argumento es $\frac42=2$ y $\Delta F=-k_bT\ln2$. Es negativa, como debe ser: al quitar una restricción a temperatura fija, la energía libre no puede aumentar.

**Error común.** Perder el factor $T$. Sin él, el resultado tiene unidades de entropía. De hecho, como la energía interna no cambia, $\Delta S=-\frac{\Delta F}T=k_b\ln\left(\frac{2^N(N/2)!^2}{N!}\right)$.
