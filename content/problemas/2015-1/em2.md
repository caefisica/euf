---
title: Onda en un medio conductor
topics: [ondas, materiales]
---

# pt

Um meio condutor tem condutividade elétrica $\sigma$, permeabilidade magnética $\mu_0$ e permissividade elétrica $\epsilon=K\epsilon_0$, em que $K$ é a constante dielétrica real. A equação de onda para o campo elétrico neste meio é dada por

$$\nabla^2\vec E-K\frac1{c^2}\frac{\partial^2\vec E}{\partial t^2}-\frac\sigma{\epsilon_0}\frac1{c^2}\frac{\partial\vec E}{\partial t}=0,$$

sendo $\frac1{c^2}=\mu_0\epsilon_0$.

(a) Mostre que a função de onda plana monocromática $\vec E(z,t)=\vec E_0e^{i(\omega t-\tilde qz)}$ é solução da equação diferencial acima. Encontre a relação entre o número de onda complexo, $\tilde q$, e a frequência angular, $\omega$, para que $\vec E(z,t)$ seja solução. Mostre também que $\tilde q$ se torna real no caso de um meio isolante.

(b) Encontre a constante dielétrica complexa, $\tilde K$, usando a relação entre o número de onda e a constante dielétrica, $\tilde q^2=\tilde K\frac{\omega^2}{c^2}$. Verifique que a parte real de $\tilde K$ é igual a $K$, como esperado, e explicite a parte imaginária de $\tilde K$.

(c) Faça a aproximação para baixas frequências na expressão da constante dielétrica complexa do item (b) e calcule o índice de refração complexo, $\tilde n=\sqrt{\tilde K}$. Mostre que as partes real e imaginária de $\tilde n$ são iguais neste caso.

(d) A profundidade de penetração da onda no meio condutor, $\delta$, é dada pelo inverso da parte imaginária do número de onda, $q_i$, ou seja, $\delta=1/q_i$. Lembre-se de que $\tilde q=\tilde n\frac\omega c$ e calcule a profundidade de penetração para a prata (Ag) na região de micro-ondas ($f=\frac\omega{2\pi}=10$ GHz), para a qual vale a aproximação do item (c). A condutividade da prata nesta faixa de frequências é $\sigma_{Ag}=3\times10^{+7}\ (\Omega m)^{-1}$. Aproxime o resultado do cálculo e obtenha a ordem de grandeza de $\delta_{Ag}$ (1 m, 10 cm, 1 cm ...).

# es

Un medio conductor tiene conductividad eléctrica $\sigma$, permeabilidad magnética $\mu_0$ y permitividad eléctrica $\epsilon=K\epsilon_0$, donde $K$ es la constante dieléctrica real. La ecuación de onda para el campo eléctrico en este medio es

$$\nabla^2\vec E-K\frac1{c^2}\frac{\partial^2\vec E}{\partial t^2}-\frac\sigma{\epsilon_0}\frac1{c^2}\frac{\partial\vec E}{\partial t}=0,$$

con $\frac1{c^2}=\mu_0\epsilon_0$.

(a) Muestra que la función de onda plana monocromática $\vec E(z,t)=\vec E_0e^{i(\omega t-\tilde qz)}$ es solución de la ecuación diferencial anterior. Encuentra la relación entre el número de onda complejo, $\tilde q$, y la frecuencia angular, $\omega$, para que $\vec E(z,t)$ sea solución. Muestra también que $\tilde q$ se vuelve real en un medio aislante.

(b) Encuentra la constante dieléctrica compleja, $\tilde K$, con la relación entre el número de onda y la constante dieléctrica, $\tilde q^2=\tilde K\frac{\omega^2}{c^2}$. Verifica que la parte real de $\tilde K$ es igual a $K$, como se espera, y da explícitamente la parte imaginaria de $\tilde K$.

(c) Haz la aproximación de bajas frecuencias en la expresión de la constante dieléctrica compleja del ítem (b) y calcula el índice de refracción complejo, $\tilde n=\sqrt{\tilde K}$. Muestra que las partes real e imaginaria de $\tilde n$ son iguales en este caso.

(d) La profundidad de penetración de la onda en el medio conductor, $\delta$, es el inverso de la parte imaginaria del número de onda, $q_i$, es decir, $\delta=1/q_i$. Recuerda que $\tilde q=\tilde n\frac\omega c$ y calcula la profundidad de penetración para la plata (Ag) en la región de microondas ($f=\frac\omega{2\pi}=10$ GHz), donde vale la aproximación del ítem (c). La conductividad de la plata en este intervalo de frecuencias es $\sigma_{Ag}=3\times10^{+7}\ (\Omega m)^{-1}$. Aproxima el resultado del cálculo y obtén el orden de magnitud de $\delta_{Ag}$ (1 m, 10 cm, 1 cm ...).

# pistas

(a) Sustituye la onda en la ecuación: cada $\partial_t$ da un factor $i\omega$ y cada $\partial_z$ un factor $-i\tilde q$.

(b) Saca $\omega^2/c^2$ como factor común en la relación de (a).

(c) A baja frecuencia domina el término con $1/\omega$. Escribe $-i=e^{-i\pi/2}$ para sacar la raíz.

(d) Usa el módulo de la parte imaginaria. Con $1/c^2=\mu_0\epsilon_0$, $\delta$ queda solo con $\mu_0$, $\sigma$ y $\omega$.

# resultados

(a) $\tilde q^2=\dfrac{\omega^2}{c^2}\bigg(K-\dfrac{i\sigma}{\epsilon_0\omega}\bigg)$; si $\sigma=0$, $\tilde q=\sqrt K\,\omega/c$ es real

(b) $\tilde K=K-\dfrac{i\sigma}{\epsilon_0\omega}$, con parte imaginaria $-\dfrac\sigma{\epsilon_0\omega}$

(c) $\tilde n=\sqrt{\dfrac\sigma{2\epsilon_0\omega}}\,(1-i)$: las dos partes tienen el mismo módulo

(d) $\delta=\sqrt{\dfrac2{\mu_0\sigma\omega}}\approx0{,}9\ \mu$m, del orden de $10^{-6}$ m

# solución

(a) **Derivadas de la onda.** La onda solo depende de $z$ y $t$:

$$\nabla^2\vec E=-\tilde q^2\vec E$$

$$\frac{\partial\vec E}{\partial t}=i\omega\vec E,\qquad\frac{\partial^2\vec E}{\partial t^2}=-\omega^2\vec E$$

**Sustitución.** Cada término es un número por $\vec E$:

$$\bigg(-\tilde q^2+\frac{K\omega^2}{c^2}-\frac{i\sigma\omega}{\epsilon_0c^2}\bigg)\vec E=0$$

La onda es solución si el paréntesis es cero:

$$\tilde q^2=\frac{\omega^2}{c^2}\bigg(K-\frac{i\sigma}{\epsilon_0\omega}\bigg)$$

**Aislante.** Con $\sigma=0$, $\tilde q=\sqrt K\,\omega/c$, que es real: la onda no se atenúa.

(b) Al comparar con $\tilde q^2=\tilde K\omega^2/c^2$:

$$\tilde K=K-\frac{i\sigma}{\epsilon_0\omega}$$

La parte real es $K$, y la imaginaria es $-\sigma/\epsilon_0\omega$. El signo negativo viene de escribir la onda como $e^{i(\omega t-\tilde qz)}$: así la amplitud decrece al avanzar.

(c) **Baja frecuencia.** Cuando $\sigma/\epsilon_0\omega\gg K$, domina la parte imaginaria:

$$\tilde K\approx-\frac{i\sigma}{\epsilon_0\omega}$$

**Raíz.** Con $-i=e^{-i\pi/2}$:

$$\sqrt{-i}=e^{-i\pi/4}=\frac{1-i}{\sqrt2}$$

$$\tilde n=\sqrt{\frac\sigma{2\epsilon_0\omega}}\,(1-i)$$

Las partes real e imaginaria tienen el mismo módulo, $\sqrt{\sigma/2\epsilon_0\omega}$.

(d) **Expresión.** La parte imaginaria de $\tilde q=\tilde n\,\omega/c$ tiene módulo:

$$q_i=\frac\omega c\sqrt{\frac\sigma{2\epsilon_0\omega}}=\sqrt{\frac{\mu_0\sigma\omega}2}$$

El campo decrece como $e^{-q_iz}$, y:

$$\delta=\frac1{q_i}=\sqrt{\frac2{\mu_0\sigma\omega}}$$

**Valores.** Con $\mu_0=4\pi\times10^{-7}$ H/m y $\omega=2\pi\times10^{10}$ s$^{-1}$:

$$\mu_0\sigma\omega=8\pi^2\times3\times10^{10}\approx2{,}4\times10^{12}\ \text{m}^{-2}$$

$$\delta\approx\sqrt{\frac2{2{,}4\times10^{12}}}\approx9\times10^{-7}\ \text{m}$$

La profundidad es del orden de $10^{-6}$ m, un micrómetro.

**Comprobación.** $\sigma/\epsilon_0\omega\approx5\times10^7$, mucho mayor que cualquier $K$ razonable: la aproximación de (c) vale.
