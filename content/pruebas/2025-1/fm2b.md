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

# errores

1. Con un mol, $m=M_A$, el logaritmo da $N_A=0$. En ese caso $N_A$ debe ser el número de núcleos de la muestra, $R\tau$.
2. Con un mol, $m=M_A$, da $N_A=e\,R\tau$. En ese caso $N_A$ debe ser el número de núcleos de la muestra, $R\tau$, sin el factor $e$.
3. Con un mol, $m=M_A$, da $N_A=R\tau/e$. En ese caso $N_A$ debe ser el número de núcleos de la muestra, $R\tau$, sin dividir entre $e$.
4. Los datos alcanzan. La actividad da el número de núcleos, $N=R\tau$, y la masa da el número de moles, $m/M_A$.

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

**Despeje.** Multiplicamos por $M_A\tau$ y dividimos entre $m$:

$$N_A=\frac{RM_A}{m}\,\tau$$

**Comprobación.** $R$ es un número por unidad de tiempo, así que $R\tau$ es un número de núcleos. Al dividirlo entre los moles $m/M_A$ queda núcleos por mol.

**Error común.** Aquí «vida media» es $\tau$, el tiempo promedio que vive un núcleo. No es el tiempo en que decae la mitad, que vale $\tau\ln2$ y en español también se llama a veces vida media.
