---
title: Quitar la pared y la razón de funciones de partición
topics: [ensembles, entropia]
paper: true
---
# pt
Considere duas situações possíveis para um gás clássico de partículas livres/ideais de massa $m$. Na situação I, o sistema é composto por dois compartimentos completamente isolados um do outro por uma parede (fixa, impermeável e adiabática), com $N/2$ átomos em cada compartimento de volume $V/2$ e ambos mantidos à temperatura $T$ uma vez que estão em contato com o mesmo reservatório térmico. Em uma situação II, a parede é removida, e agora o sistema em equilíbrio com o reservatório à temperatura $T$ tem os mesmos $N$ átomos que passam a ocupar o volume todo $V$. A razão entre as funções de partição na situação I e na situação II, $\dfrac{Z_{\mathrm I}}{Z_{\mathrm{II}}}$, é dada por:

- [x] $\dfrac{N!}{2^N(N/2)!^2}$
- [ ] Esta razão deve depender linearmente da temperatura
- [ ] $\dfrac{N!}{2^N}$
- [ ] $2^N$
- [ ] $\dfrac{N!}{(N/2)!^2}$

# es
Considera dos situaciones posibles para un gas clásico de partículas libres/ideales de masa $m$. En la situación I, el sistema se compone de dos compartimentos completamente aislados entre sí por una pared (fija, impermeable y adiabática), con $N/2$ átomos en cada compartimento de volumen $V/2$, ambos mantenidos a la temperatura $T$ porque están en contacto con el mismo reservorio térmico. En la situación II se quita la pared, y ahora el sistema, en equilibrio con el reservorio a temperatura $T$, tiene los mismos $N$ átomos, que pasan a ocupar todo el volumen $V$. La razón entre las funciones de partición de la situación I y de la situación II, $\dfrac{Z_{\mathrm I}}{Z_{\mathrm{II}}}$, es:

- [x] $\dfrac{N!}{2^N(N/2)!^2}$
- [ ] Esta razón debe depender linealmente de la temperatura
- [ ] $\dfrac{N!}{2^N}$
- [ ] $2^N$
- [ ] $\dfrac{N!}{(N/2)!^2}$

# pistas
1. Para $n$ átomos idénticos en un volumen $v$, $Z=\dfrac{1}{n!}\left(\dfrac{v}{\lambda^3}\right)^n$, donde $\lambda$ es la longitud de onda térmica y solo depende de $T$ y $m$.
2. Dos sistemas independientes tienen $Z=Z_1Z_2$.
3. Los factores $V^N$ y $\lambda^{3N}$ aparecen en las dos situaciones. Mira qué queda.

# errores

1. La temperatura solo aparece en $\lambda$. Las dos situaciones tienen $N$ átomos a la misma $T$, así que $\lambda^{3N}$ se cancela.
2. Falta dividir entre $(N/2)!^2$. En la situación I los átomos de cada compartimento también son idénticos entre sí.
3. Olvida los factoriales y además invierte la razón. Cada átomo tiene la mitad del volumen en I, y eso da $\frac1{2^N}$.
4. Falta el $2^N$. En la situación I cada átomo dispone de $\frac V2$, no de $V$.

# solución
**Un gas de $n$ átomos.** La función de partición de un átomo libre en un volumen $v$ es $\frac v{\lambda^3}$, con $\lambda=\frac h{\sqrt{2\pi mk_bT}}$, la longitud de onda térmica. Solo depende de $m$ y de $T$. Para $n$ átomos que no interactúan se multiplican los factores, y se divide entre $n!$ porque los átomos son idénticos:

$$Z(n,v)=\frac1{n!}\left(\frac v{\lambda^3}\right)^n$$

**Situación I.** Los dos compartimentos son independientes, y la función de partición total es el producto. Cada uno tiene $n=\frac N2$ átomos y $v=\frac V2$:

$$Z_{\mathrm I}=\left[\frac1{(N/2)!}\left(\frac V{2\lambda^3}\right)^{N/2}\right]^2$$

El cuadrado convierte el exponente $\frac N2$ en $N$, y el 2 del denominador sale como $2^N$:

$$Z_{\mathrm I}=\frac1{(N/2)!^2}\,\frac1{2^N}\left(\frac V{\lambda^3}\right)^N$$

**Situación II.** Sin pared hay $N$ átomos en el volumen $V$:

$$Z_{\mathrm{II}}=\frac1{N!}\left(\frac V{\lambda^3}\right)^N$$

**La razón.** El factor $\left(\frac V{\lambda^3}\right)^N$ es el mismo en las dos y se cancela, y con él toda la dependencia de la temperatura:

$$\frac{Z_{\mathrm I}}{Z_{\mathrm{II}}}=\frac{N!}{2^N(N/2)!^2}$$

**Comprobación.** La razón es la probabilidad de encontrar, sin pared, justo la mitad de los átomos en cada lado: $\frac{N!}{(N/2)!^2}$ formas de repartirlos, cada una con probabilidad $\frac1{2^N}$. Por eso es menor que 1. Con $N=2$ da $\frac24=\frac12$.

**Error común.** Olvidar los factoriales de los átomos idénticos, o el $2^N$, que viene de que cada compartimento tiene la mitad del volumen.
