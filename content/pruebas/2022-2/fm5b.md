---
title: Una línea espectral de 500 nm corrida a 1000 nm
topics: [relatividad]
paper: false
---
# pt
Uma das linhas do espectro emitido por uma estrela que se move em relação à Terra sofre um desvio para o vermelho de $500\un{nm}$ para $1000\un{nm}$. Se apenas o efeito Doppler for o responsável por esse desvio, qual a velocidade da estrela em relação à Terra?

- [x] $0{,}60c$
- [ ] $0{,}80c$
- [ ] $0{,}125c$
- [ ] $0{,}33c$
- [ ] $c$

# es
Una de las líneas del espectro emitido por una estrella que se mueve respecto de la Tierra sufre un corrimiento al rojo de $500\un{nm}$ a $1000\un{nm}$. Si solo el efecto Doppler es responsable de ese corrimiento, ¿cuál es la velocidad de la estrella respecto de la Tierra?

# pistas
1. El corrimiento es del tamaño de la propia longitud de onda, así que hace falta el efecto Doppler relativista.
2. Para una fuente que se aleja, $\dfrac{\lambda}{\lambda_0}=\sqrt{\dfrac{1+\beta}{1-\beta}}$, con $\beta=v/c$.
3. Eleva al cuadrado la razón entre las dos longitudes de onda y despeja $\beta$.

# errores

1. Con $0{,}80c$ la longitud de onda se triplica y llega a $1500\un{nm}$. Aquí se duplica.
2. Con $0{,}125c$ la línea solo llegaría a unos $570\un{nm}$.
3. Olvida la raíz: usa $\frac{1+\beta}{1-\beta}=2$. Esa fracción es el cuadrado de la razón, $4$.
4. Usa la fórmula clásica $\Delta\lambda/\lambda=v/c$, que solo vale para $v\ll c$. Una estrella no puede alcanzar $c$.

# solución
La longitud de onda crece, así que la estrella se aleja. Usamos el efecto Doppler relativista, y lo deducimos para no confundir los signos.

**La distancia entre crestas.** Sea $T_0$ el periodo de la luz en el sistema de la estrella, con $\lambda_0=cT_0$. En la Tierra ese tiempo se dilata, y la estrella emite una cresta cada $\gamma T_0$. En ese tiempo la cresta anterior avanza $c\gamma T_0$ hacia nosotros y la estrella se aleja $v\gamma T_0$. La distancia entre crestas es la suma:

$$\lambda=\gamma T_0(c+v)=\gamma\lambda_0(1+\beta),\qquad\beta=\frac vc$$

**La razón.** Con $\gamma=1/\sqrt{(1-\beta)(1+\beta)}$, un factor $\sqrt{1+\beta}$ se cancela:

$$\frac{\lambda}{\lambda_0}=\frac{1+\beta}{\sqrt{(1-\beta)(1+\beta)}}=\sqrt{\frac{1+\beta}{1-\beta}}$$

**Los números.** La razón observada es $1000/500=2$. Elevamos al cuadrado y despejamos $\beta$:

$$\frac{1+\beta}{1-\beta}=4$$

$$1+\beta=4-4\beta\quad\Rightarrow\quad5\beta=3$$

$$\beta=0{,}60$$

La velocidad es $v=0{,}60c$.

**Comprobación.** $\sqrt{1{,}6/0{,}4}=\sqrt{4}=2$, la razón observada.

**Error común.** La fórmula clásica $\Delta\lambda/\lambda=v/c$ daría $v=c$. Solo vale para $v\ll c$, y una estrella no puede moverse a la velocidad de la luz.
