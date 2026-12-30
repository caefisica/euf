---
title: Átomos localizados con cuatro estados
topics: [ensembles, entropia]
---

# pt

Considere um sistema formado por $N$ átomos localizados e independentes. Cada átomo tem quatro estados quânticos possíveis: o primeiro estado tem energia 0, o segundo e terceiro estados são degenerados com energia $2\varepsilon$ e o quarto e último estado tem energia $3\varepsilon$ ($\varepsilon>0$). O sistema encontra-se em equilíbrio à temperatura $T$.

(a) Calcule a energia livre de Helmholtz do sistema.

(b) Calcule a energia interna por partícula do sistema.

(c) Calcule a entropia do sistema.

(d) Obtenha a entropia por partícula do sistema nos limites $T\to0$ e $T\to\infty$. Interprete fisicamente os resultados.

# es

Considera un sistema formado por $N$ átomos localizados e independientes. Cada átomo tiene cuatro estados cuánticos posibles: el primero tiene energía 0, el segundo y el tercero son degenerados con energía $2\varepsilon$ y el cuarto y último tiene energía $3\varepsilon$ ($\varepsilon>0$). El sistema está en equilibrio a la temperatura $T$.

(a) Calcula la energía libre de Helmholtz del sistema.

(b) Calcula la energía interna por partícula del sistema.

(c) Calcula la entropía del sistema.

(d) Obtén la entropía por partícula del sistema en los límites $T\to0$ y $T\to\infty$. Interpreta físicamente los resultados.

# pistas

(a) Suma $e^{-\beta E}$ sobre los cuatro estados de un átomo. Como están localizados, los átomos son distinguibles.

(b) $u=-\partial\ln z/\partial\beta$.

(c) Usa $F=U-TS$.

(d) ¿Cuántos estados están ocupados en cada límite?

# resultados

(a) $F=-Nk_BT\ln z$, con $z=1+2e^{-2\beta\varepsilon}+e^{-3\beta\varepsilon}$ y $\beta=1/(k_BT)$.

(b) $u=\varepsilon\,\dfrac{4e^{-2\beta\varepsilon}+3e^{-3\beta\varepsilon}}{z}$

(c) $S=Nk_B\ln z+\dfrac{Nu}{T}$, con los $z$ y $u$ anteriores.

(d) $s\to0$ cuando $T\to0$ y $s\to k_B\ln4$ cuando $T\to\infty$. Tu respuesta debe decir que en frío todos los átomos están en el único estado fundamental, y que en caliente los cuatro estados son igual de probables.

# solución

(a) **Un átomo.** Con $\beta=1/(k_BT)$ y dos estados de energía $2\varepsilon$:

$$z=1+2e^{-2\beta\varepsilon}+e^{-3\beta\varepsilon}$$

**El sistema.** Los átomos son independientes y, al estar localizados, distinguibles. Por eso $Z=z^N$, sin dividir entre $N!$:

$$F=-k_BT\ln Z=-Nk_BT\ln z$$

(b) $$u=-\frac{\partial\ln z}{\partial\beta}=-\frac1z\frac{\partial z}{\partial\beta}$$

$$u=\varepsilon\,\frac{4e^{-2\beta\varepsilon}+3e^{-3\beta\varepsilon}}{1+2e^{-2\beta\varepsilon}+e^{-3\beta\varepsilon}}$$

(c) De $F=U-TS$, con $U=Nu$:

$$S=\frac{U-F}{T}=Nk_B\ln z+\frac{Nu}{T}$$

$$\begin{aligned}S={}&Nk_B\ln\left(1+2e^{-2\beta\varepsilon}+e^{-3\beta\varepsilon}\right)\\&+\frac{N\varepsilon}{T}\,\frac{4e^{-2\beta\varepsilon}+3e^{-3\beta\varepsilon}}{1+2e^{-2\beta\varepsilon}+e^{-3\beta\varepsilon}}\end{aligned}$$

(d) **$T\to0$.** $\beta\varepsilon\to\infty$ y las exponenciales se anulan, así que $z\to1$. En $u/T$, la exponencial $e^{-2\varepsilon/(k_BT)}$ va a cero más rápido de lo que crece $1/T$:

$$s\to k_B\ln1+0=0$$

Todos los átomos están en el estado fundamental, que es único. Hay un solo microestado, como pide la tercera ley.

**$T\to\infty$.** $\beta\varepsilon\to0$ y las exponenciales tienden a 1. Entonces $z\to4$, $u\to7\varepsilon/4$ y $u/T\to0$:

$$s\to k_B\ln4$$

La energía térmica es mucho mayor que las diferencias entre niveles. Los cuatro estados de cada átomo son igual de probables.
