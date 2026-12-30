---
title: Estado fundamental del oscilador, sin y con perturbación
topics: [oscilador, perturbaciones]
---

# pt

A equação de Schrödinger independente do tempo para o problema unidimensional de uma partícula de massa $m$ sujeita a um potencial de oscilador harmônico é

$$\bigg(-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}+\frac12m\omega^2x^2\bigg)\psi_n(x)\allowbreak=E_n\psi_n(x),\quad\allowbreak n=0,1,2,\ldots$$

onde $\omega$ é a frequência angular do oscilador. Um método para se resolver essa equação consiste em expressá-la em termos do operador

$$a=\frac1{\sqrt2}\bigg(\sqrt{\frac{m\omega}\hbar}\,x+\sqrt{\frac\hbar{m\omega}}\,\frac d{dx}\bigg)$$

e de seu conjugado hermitiano.

(a) A função de onda do estado fundamental do oscilador satisfaz a equação diferencial $a\,\psi_0(x)=0$. Resolva esta última equação e determine $\psi_0(x)$ a menos de uma constante multiplicativa.

(b) Calcule essa constante normalizando $\psi_0(x)$.

(c) Obtenha o valor da energia do estado fundamental desse oscilador.

(d) Suponha, agora, que o oscilador seja perturbado pelo potencial

$$V(x)=V_0\exp\big(-x^2/b^2\big),$$

onde $V_0$ e $b$ são constantes reais. Usando teoria de perturbações de primeira ordem, calcule o deslocamento de energia do estado fundamental.

# es

La ecuación de Schrödinger independiente del tiempo para el problema unidimensional de una partícula de masa $m$ sujeta a un potencial de oscilador armónico es

$$\bigg(-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}+\frac12m\omega^2x^2\bigg)\psi_n(x)\allowbreak=E_n\psi_n(x),\quad\allowbreak n=0,1,2,\ldots$$

donde $\omega$ es la frecuencia angular del oscilador. Un método para resolver esta ecuación consiste en expresarla en términos del operador

$$a=\frac1{\sqrt2}\bigg(\sqrt{\frac{m\omega}\hbar}\,x+\sqrt{\frac\hbar{m\omega}}\,\frac d{dx}\bigg)$$

y de su conjugado hermítico.

(a) La función de onda del estado fundamental del oscilador cumple la ecuación diferencial $a\,\psi_0(x)=0$. Resuelve esta última ecuación y determina $\psi_0(x)$ salvo una constante multiplicativa.

(b) Calcula esa constante normalizando $\psi_0(x)$.

(c) Obtén el valor de la energía del estado fundamental de este oscilador.

(d) Supón, ahora, que el potencial

$$V(x)=V_0\exp\big(-x^2/b^2\big)$$

perturba el oscilador, donde $V_0$ y $b$ son constantes reales. Con teoría de perturbaciones de primer orden, calcula el desplazamiento de energía del estado fundamental.

# pistas

(a) Separa variables: $\dfrac{d\psi_0}{\psi_0}$ a un lado y $x\,dx$ al otro.

(b) $\displaystyle\int_{-\infty}^\infty e^{-\alpha x^2}dx=\sqrt{\dfrac\pi\alpha}$.

(c) Reemplaza $\psi_0$ en la ecuación de Schrödinger, o usa $H=\hbar\omega\big(a^\dagger a+\frac12\big)$.

(d) $\Delta E_0=\langle\psi_0|V|\psi_0\rangle$. Es otra integral gaussiana: suma los exponentes.

# resultados

(a) $\psi_0(x)=A\,e^{-m\omega x^2/2\hbar}$

(b) $A=\bigg(\dfrac{m\omega}{\pi\hbar}\bigg)^{1/4}$, salvo una fase

(c) $E_0=\dfrac{\hbar\omega}2$

(d) $\Delta E_0=\dfrac{V_0}{\sqrt{1+\dfrac\hbar{m\omega b^2}}}$

# solución

(a) **Ecuación de primer orden.** $a\,\psi_0=0$ da:

$$\sqrt{\frac\hbar{m\omega}}\,\frac{d\psi_0}{dx}=-\sqrt{\frac{m\omega}\hbar}\,x\,\psi_0$$

$$\frac{d\psi_0}{\psi_0}=-\frac{m\omega}\hbar\,x\,dx$$

**Integración.**

$$\ln\psi_0=-\frac{m\omega}{2\hbar}x^2+\text{cte}$$

$$\psi_0(x)=A\,e^{-m\omega x^2/2\hbar}$$

(b) **Normalización.** Es una gaussiana con $\alpha=m\omega/\hbar$:

$$|A|^2\int_{-\infty}^\infty e^{-m\omega x^2/\hbar}dx=|A|^2\sqrt{\frac{\pi\hbar}{m\omega}}=1$$

$$A=\bigg(\frac{m\omega}{\pi\hbar}\bigg)^{1/4}$$

(c) **Segunda derivada.** De (a), $\psi_0'=-\frac{m\omega}\hbar x\,\psi_0$. Se deriva otra vez:

$$\psi_0''=\bigg(\frac{m^2\omega^2}{\hbar^2}x^2-\frac{m\omega}\hbar\bigg)\psi_0$$

**En la ecuación de Schrödinger.**

$$-\frac{\hbar^2}{2m}\psi_0''=\bigg(-\frac12m\omega^2x^2+\frac{\hbar\omega}2\bigg)\psi_0$$

El término en $x^2$ cancela el potencial:

$$E_0=\frac{\hbar\omega}2$$

(d) **Primer orden.** Se suman los exponentes:

$$\Delta E_0=V_0\sqrt{\frac{m\omega}{\pi\hbar}}\int_{-\infty}^\infty e^{-\alpha x^2}dx$$

$$\alpha=\frac{m\omega}\hbar+\frac1{b^2}$$

**Integral.**

$$\Delta E_0=V_0\sqrt{\frac{m\omega}{\pi\hbar}}\sqrt{\frac\pi\alpha}=V_0\sqrt{\frac{m\omega/\hbar}{m\omega/\hbar+1/b^2}}$$

$$\Delta E_0=\frac{V_0}{\sqrt{1+\dfrac\hbar{m\omega b^2}}}$$

**Comprobación.** Si $b$ es muy grande, $V\approx V_0$ en toda la región del estado y $\Delta E_0\to V_0$.
