---
title: Eco de una onda en una nave que se aleja a 0,50c
topics: [relatividad]
paper: false
---
# pt
Uma onda eletromagnética de frequência $5{,}0\times10^{14}\un{Hz}$ é emitida por uma estação espacial em direção a uma espaçonave que se afasta com velocidade de $0{,}50c$, onde $c$ é a velocidade da luz no vácuo. A onda encontra a espaçonave e é refletida de volta para a estação. A onda refletida será detectada com qual frequência pela estação?

- [x] $1{,}7\times10^{14}\un{Hz}$
- [ ] $1{,}0\times10^{14}\un{Hz}$
- [ ] $2{,}5\times10^{14}\un{Hz}$
- [ ] $2{,}9\times10^{14}\un{Hz}$
- [ ] $5{,}0\times10^{14}\un{Hz}$

# es
Una estación espacial emite una onda electromagnética de frecuencia $5{,}0\times10^{14}\un{Hz}$ hacia una nave que se aleja con velocidad $0{,}50c$, donde $c$ es la velocidad de la luz en el vacío. La onda llega a la nave y se refleja de vuelta hacia la estación. ¿Con qué frecuencia detecta la estación la onda reflejada?

# pistas
1. Hay dos cambios de frecuencia: uno cuando la nave recibe la onda y otro cuando la estación recibe el reflejo.
2. En el sistema de la nave, la onda reflejada tiene la misma frecuencia que la recibida.
3. Para una fuente y un receptor que se alejan, $f'=f\sqrt{\dfrac{1-\beta}{1+\beta}}$, con $\beta=v/c$.

# errores

1. Correspondería a una nave que se aleja a unos $0{,}67c$. A $0{,}50c$ el factor de ida y vuelta es $1/3$.
2. Usa el efecto Doppler clásico y un solo trayecto: $5{,}0\,(1-0{,}50)$. Falta la corrección relativista y contar también la vuelta.
3. Es la frecuencia que recibe la nave. Al reflejarse, la onda vuelve desde una fuente que se aleja y la frecuencia baja otra vez.
4. Es la frecuencia emitida, sin efecto Doppler. Como la nave se aleja, la frecuencia baja a la ida y a la vuelta.

# solución
La onda hace dos viajes, y en cada uno la fuente y el receptor se alejan. El efecto Doppler relativista actúa dos veces. Llamamos $\beta=v/c$.

**Ida.** La estación emite con frecuencia $f$. La nave se aleja y recibe una frecuencia menor:

$$f_1=f\sqrt{\frac{1-\beta}{1+\beta}}$$

**Reflexión.** Para quien viaja en la nave, el espejo está quieto. La onda que sale tiene la misma frecuencia que la que llega, $f_1$.

**Vuelta.** La nave es ahora una fuente de frecuencia $f_1$ que se aleja de la estación con la misma velocidad. El factor aparece otra vez:

$$f_2=f_1\sqrt{\frac{1-\beta}{1+\beta}}$$

Al reemplazar $f_1$, las dos raíces iguales se multiplican y la raíz desaparece:

$$f_2=f\,\frac{1-\beta}{1+\beta}$$

**Valor.** Con $\beta=0{,}50$,

$$f_2=(5{,}0\times10^{14}\un{Hz})\,\frac{1-0{,}50}{1+0{,}50}$$

$$f_2=(5{,}0\times10^{14}\un{Hz})\,\frac{0{,}50}{1{,}50}\approx1{,}7\times10^{14}\un{Hz}$$

**Comprobación.** La nave se aleja, así que la frecuencia baja. Con $\beta=0$ se recupera $f$.

**Error común.** Contar solo la ida da $2{,}9\times10^{14}\un{Hz}$, que es la frecuencia que recibe la nave, no la estación.
