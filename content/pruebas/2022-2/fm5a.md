---
title: Una línea espectral de 500 nm corrida a 1500 nm
topics: [relatividad]
paper: false
---
# pt
Uma das linhas do espectro emitido por uma estrela que se move em relação à Terra sofre um desvio para o vermelho de $500\un{nm}$ para $1500\un{nm}$. Se apenas o efeito Doppler for o responsável por esse desvio, qual a velocidade da estrela em relação à Terra?

- [x] $0{,}80c$
- [ ] $0{,}60c$
- [ ] $0{,}125c$
- [ ] $0{,}33c$
- [ ] $c$

# es
Una de las líneas del espectro emitido por una estrella que se mueve respecto de la Tierra sufre un corrimiento al rojo de $500\un{nm}$ a $1500\un{nm}$. Si solo el efecto Doppler es responsable de ese corrimiento, ¿cuál es la velocidad de la estrella respecto de la Tierra?

# pistas
1. El corrimiento es del tamaño de la propia longitud de onda, así que hace falta el efecto Doppler relativista.
2. Para una fuente que se aleja, $\dfrac{\lambda}{\lambda_0}=\sqrt{\dfrac{1+\beta}{1-\beta}}$, con $\beta=v/c$.
3. Eleva al cuadrado la razón entre las dos longitudes de onda y despeja $\beta$.

# errores

1. Con $0{,}60c$ la longitud de onda se duplica y llega a $1000\un{nm}$. Aquí se triplica.
2. Con $0{,}125c$ la línea solo llegaría a unos $570\un{nm}$.
3. Es $500/1500$, la razón de las longitudes de onda. Con $0{,}33c$ la línea solo llegaría a unos $710\un{nm}$.
4. Ninguna estrella puede alcanzar $c$. El corrimiento sería infinito.

# solución
La longitud de onda observada $\lambda=1500\un{nm}$ es mayor que la emitida $\lambda_0=500\un{nm}$, así que la estrella se aleja. Suponemos que lo hace en la línea de visión, con velocidad $v=\beta c$.

**De dónde sale la fórmula.** En el marco de la estrella pasa un tiempo $T_0=\lambda_0/c$ entre dos crestas. Visto desde la Tierra, ese tiempo se dilata:

$$\Delta t=\gamma T_0,\qquad\gamma=\frac1{\sqrt{1-\beta^2}}$$

En ese intervalo la primera cresta avanza $c\,\Delta t$ hacia la Tierra, y la estrella retrocede $v\,\Delta t$ antes de emitir la segunda. La distancia entre las dos crestas es la longitud de onda que se observa:

$$\lambda=c\,\Delta t+v\,\Delta t=(1+\beta)\,c\,\gamma T_0=(1+\beta)\,\gamma\lambda_0$$

Como $1-\beta^2=(1-\beta)(1+\beta)$,

$$\frac{\lambda}{\lambda_0}=\frac{1+\beta}{\sqrt{(1-\beta)(1+\beta)}}=\sqrt{\frac{1+\beta}{1-\beta}}$$

**Despejar $\beta$.** La razón observada es

$$\frac{\lambda}{\lambda_0}=\frac{1500\un{nm}}{500\un{nm}}=3$$

Se elevan al cuadrado los dos lados:

$$\frac{1+\beta}{1-\beta}=9$$

$$1+\beta=9-9\beta$$

$$10\beta=8$$

$$\beta=0{,}80$$

La velocidad es $v=0{,}80c$.

**Comprobación.** $\sqrt{1{,}8/0{,}2}=\sqrt{9}=3$, la razón observada.

**Error común.** La fórmula clásica $\Delta\lambda/\lambda_0=v/c$ daría $v=2c$, que es imposible. Con un corrimiento tan grande hay que usar la fórmula relativista.
