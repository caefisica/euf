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

# solución
La muestra tiene $m/M_A$ moles, es decir,

$$N=\frac{m}{M_A}N_A$$

núcleos. El número de núcleos sigue $N(t)=N(0)\,\ee^{-t/\tau}$, así que el ritmo de decaimiento es

$$R=-\frac{\dd N}{\dd t}=\frac N\tau=\frac{mN_A}{M_A\tau}$$

Al despejar,

$$\tau=\frac{mN_A}{RM_A}$$

**Comprobación.** $R$ es un número por unidad de tiempo, así que $N/R$ es un tiempo.

**Error común.** Aquí «vida media» es $\tau$, el tiempo promedio que vive un núcleo. No es el tiempo en que decae la mitad, que vale $\tau\ln2$ y en español también se llama a veces vida media.
