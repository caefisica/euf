---
title: Vida media a partir de la actividad
topics: [nuclear]
paper: false
---
# pt
Sabe-se que um certo elemento radiativo de massa molar $M_A$ decai apenas por decaimento alfa. Uma amostra pura desse elemento, com massa $m$, emite $R$ partículas alfa por unidade de tempo. Sendo $N_A$ a constante de Avogadro, qual é a vida média desse elemento?

- [x] $\tau=\dfrac{mN_A}{RM_A}$
- [ ] $\tau=\dfrac1R\ln\left(\dfrac{mN_A}{M_A}\right)$
- [ ] $\tau=\dfrac1R\exp\left(\dfrac{mN_A}{M_A}\right)$
- [ ] $\tau=\dfrac1R\exp\left(-\dfrac{mN_A}{M_A}\right)$
- [ ] Não há elementos suficientes para responder a essa pergunta.

# es
Se sabe que cierto elemento radiactivo de masa molar $M_A$ decae solo por decaimiento alfa. Una muestra pura de ese elemento, de masa $m$, emite $R$ partículas alfa por unidad de tiempo. Si $N_A$ es la constante de Avogadro, ¿cuál es la vida media de ese elemento?

- [x] $\tau=\dfrac{mN_A}{RM_A}$
- [ ] $\tau=\dfrac1R\ln\left(\dfrac{mN_A}{M_A}\right)$
- [ ] $\tau=\dfrac1R\exp\left(\dfrac{mN_A}{M_A}\right)$
- [ ] $\tau=\dfrac1R\exp\left(-\dfrac{mN_A}{M_A}\right)$
- [ ] No hay datos suficientes para responder a esta pregunta.

# pistas
1. Cada núcleo que decae emite una partícula alfa. ¿Cuántos núcleos hay en la muestra?
2. En el decaimiento exponencial, el ritmo de decaimiento es $N/\tau$.

# errores

1. Pone un logaritmo donde va el número de núcleos, $N=\frac{mN_A}{M_A}$. Con el doble de masa, $R$ se duplica y $\tau$ no debe cambiar; aquí casi se reduce a la mitad.
2. Pone el número de núcleos en una exponencial. Para una muestra común es un número del orden de $10^{23}$, y $\tau$ saldría absurdamente grande.
3. Pone el número de núcleos en una exponencial negativa. Para una muestra común es un número del orden de $10^{23}$, y $\tau$ saldría prácticamente cero.
4. Los datos alcanzan. La masa da el número de núcleos, $N=\frac{mN_A}{M_A}$, y la actividad es $R=\frac N\tau$.

# solución
Cada núcleo que decae emite una partícula alfa. Por eso $R$ es también el número de núcleos que decaen por unidad de tiempo.

**Número de núcleos.** La muestra tiene $m/M_A$ moles, y cada mol tiene $N_A$ núcleos:

$$N=\frac{m}{M_A}N_A$$

**Ritmo de decaimiento.** El número de núcleos que quedan sigue la ley exponencial

$$N(t)=N(0)\,\ee^{-t/\tau}$$

Su derivada es

$$\frac{\dd N}{\dd t}=-\frac1\tau N(0)\,\ee^{-t/\tau}=-\frac N\tau$$

El signo menos dice que $N$ disminuye. Los decaimientos por unidad de tiempo son

$$R=-\frac{\dd N}{\dd t}=\frac N\tau=\frac{mN_A}{M_A\tau}$$

**Despeje.** Multiplicamos por $\tau$ y dividimos entre $R$:

$$\tau=\frac{mN_A}{RM_A}$$

**Comprobación.** $R$ es un número por unidad de tiempo, así que $N/R$ es un tiempo.

**Error común.** Aquí «vida media» es $\tau$, el tiempo promedio que vive un núcleo. No es el tiempo en que decae la mitad, que vale $\tau\ln2$ y en español también se llama a veces vida media.
