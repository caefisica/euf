---
title: Vueltas de un electrón antes de decaer
topics: [atomos]
paper: true
---
# pt
O tempo de vida de um estado excitado do átomo de hidrogênio é cerca de $10\un{ns}$.

Considerando o modelo de Bohr, com o raio de Bohr $a_B=0{,}5\un{\text{Å}}$, o número de revoluções que o elétron executa ao redor do núcleo neste intervalo de tempo, quando seu número quântico principal é $n=2$, é da ordem de:

- [x] $10^7$.
- [ ] $10^3$.
- [ ] $10^9$.
- [ ] $10^{11}$.
- [ ] $10^5$.

# es
El tiempo de vida de un estado excitado del átomo de hidrógeno es de unos $10\un{ns}$.

En el modelo de Bohr, con el radio de Bohr $a_B=0{,}5\un{\text{Å}}$, el número de vueltas que el electrón da alrededor del núcleo en ese intervalo de tiempo, cuando su número cuántico principal es $n=2$, es del orden de:

# pistas
1. El número de vueltas es el tiempo de vida dividido entre el periodo de la órbita.
2. En el modelo de Bohr, $r_n=n^2a_B$, y la velocidad sale de la cuantización $mvr=n\hbar$.
3. El periodo es $2\pi r/v$. Calcula solo el orden de magnitud.

# errores

1. Exige un periodo de $10^{-11}\un s$. En $n=2$ el electrón da una vuelta en unos $10^{-15}\un s$.
2. Exige un periodo de $10^{-17}\un s$. El electrón tendría que ir a unos $10^8\un{m/s}$, cien veces más rápido que en $n=2$.
3. Exige un periodo de $10^{-19}\un s$. El electrón tendría que ir más rápido que la luz.
4. Exige un periodo de $10^{-13}\un s$. En $n=2$ el electrón da una vuelta en unos $10^{-15}\un s$, cien veces menos.

# solución
El número de vueltas es el tiempo disponible entre el periodo de la órbita, $N=\tau/T$. Hay que hallar el radio y la velocidad en el nivel $n=2$.

**Radio.** En el modelo de Bohr, $r_n=n^2a_B$:

$$r_2=4(0{,}5\un{\text{Å}})=2\un{\text{Å}}=2\times10^{-10}\un m$$

**Velocidad.** El momento angular está cuantizado, $mvr=n\hbar$. Con $n=2$:

$$v=\frac{2\hbar}{mr_2}$$

Con $\hbar\approx1{,}05\times10^{-34}\un{J\cdot s}$ y $m\approx9{,}1\times10^{-31}\un{kg}$,

$$v\approx\frac{2{,}1\times10^{-34}}{(9{,}1\times10^{-31})(2\times10^{-10})}\un{m/s}$$

El denominador es $1{,}8\times10^{-40}$, y queda

$$v\approx1{,}2\times10^6\un{m/s}$$

**Periodo.** Es la longitud de la órbita entre la velocidad:

$$T=\frac{2\pi r_2}{v}\approx\frac{1{,}3\times10^{-9}\un m}{1{,}2\times10^6\un{m/s}}$$

$$T\approx1{,}1\times10^{-15}\un s$$

**Número de vueltas.** Con $\tau=10\un{ns}=10^{-8}\un s$,

$$N=\frac{\tau}{T}\approx\frac{10^{-8}\un s}{1{,}1\times10^{-15}\un s}\approx9\times10^6$$

Es del orden de $10^7$.

**Comprobación.** En el modelo de Bohr la velocidad también es $v=\alpha c/n$, con $\alpha\approx1/137$. Para $n=2$ da $3\times10^8/274\approx1{,}1\times10^6\un{m/s}$, de acuerdo con el valor hallado.

**Error común.** Confundir los exponentes al dividir: $10^{-8}/10^{-15}=10^{7}$. Olvidar que $r$ crece con $n^2$ y $v$ baja con $1/n$ cambia el periodo en un factor $n^3=8$, casi un orden de magnitud.
