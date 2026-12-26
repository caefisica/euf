---
title: Constante de Avogadro a partir de la actividad
topics: [nuclear]
paper: false
---
# pt
Sabe-se que um certo elemento radiativo de massa molar $M_A$ decai apenas por decaimento alfa. Uma amostra pura desse elemento, com massa $m$, emite $R$ partículas alfa por unidade de tempo. Sendo $\tau$ a vida média desse elemento, qual seria a estimativa da constante de Avogadro utilizando esses dados?

- [x] $N_A=\dfrac{RM_A}{m}\tau$
- [ ] $N_A=R\tau\ln\left(\dfrac{M_A}{m}\right)$
- [ ] $N_A=R\tau\exp\left(\dfrac{M_A}{m}\right)$
- [ ] $N_A=R\tau\exp\left(-\dfrac{M_A}{m}\right)$
- [ ] Não há elementos suficientes para responder a essa pergunta.

# es
Se sabe que cierto elemento radiactivo de masa molar $M_A$ decae solo por decaimiento alfa. Una muestra pura de ese elemento, de masa $m$, emite $R$ partículas alfa por unidad de tiempo. Si $\tau$ es la vida media de ese elemento, ¿cuál sería la estimación de la constante de Avogadro con esos datos?

- [x] $N_A=\dfrac{RM_A}{m}\tau$
- [ ] $N_A=R\tau\ln\left(\dfrac{M_A}{m}\right)$
- [ ] $N_A=R\tau\exp\left(\dfrac{M_A}{m}\right)$
- [ ] $N_A=R\tau\exp\left(-\dfrac{M_A}{m}\right)$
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

$$N_A=\frac{RM_A}{m}\,\tau$$

**Comprobación.** $R$ es un número por unidad de tiempo, así que $R\tau$ es un número de núcleos. Al dividirlo entre los moles $m/M_A$ queda núcleos por mol.

**Error común.** Aquí «vida media» es $\tau$, el tiempo promedio que vive un núcleo. No es el tiempo en que decae la mitad, que vale $\tau\ln2$ y en español también se llama a veces vida media.
