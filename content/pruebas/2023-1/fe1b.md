---
title: Energía media de iones con tres valores de espín
topics: [ensembles]
paper: true
---
# pt
Considere um sistema formado por $N$ íons magnéticos localizados, em contato com um banho térmico a uma temperatura $T$ ($\beta=1/\kB T$). Cada íon pode assumir um dos valores possíveis de spin $S_z=0$, $+1$ e $-1$, com energias $0$, $\epsilon-\mu H$ e $\epsilon+\mu H$, respectivamente, sendo $\mu$ uma constante e $H$ a intensidade do campo magnético. A expressão para a energia média $u(T,H,\mu)$ por íon é dada por

- [x] $u(T,H,\mu)=$ $\dfrac{2e^{-\beta\epsilon}[\epsilon\cosh(\beta\mu H)-\mu H\sinh(\beta\mu H)]}{1+2e^{-\beta\epsilon}\cosh\beta\mu H}$.
- [ ] $u(T,H,\mu)=$ $\dfrac{2e^{-\beta\epsilon}[\epsilon\sinh(\beta\mu H)-\mu H\cosh(\beta\mu H)]}{1+2e^{-\beta\epsilon}\sinh\beta\mu H}$.
- [ ] $u(T,H,\mu)=$ $\dfrac{2\epsilon\cosh(\beta\mu H)}{e^{\beta\epsilon}+2\cosh\beta\mu H}$.
- [ ] $u(T,H,\mu)=$ $\mu H\tanh(\beta\mu H)$.
- [ ] $u(T,H,\mu)=$ $\mu He^{-\beta\epsilon}\tanh(\beta\mu H)$.

# es
Considera un sistema formado por $N$ iones magnéticos localizados, en contacto con un baño térmico a una temperatura $T$ ($\beta=1/\kB T$). Cada ion puede tomar uno de los valores posibles de espín $S_z=0$, $+1$ y $-1$, con energías $0$, $\epsilon-\mu H$ y $\epsilon+\mu H$, respectivamente, donde $\mu$ es una constante y $H$ la intensidad del campo magnético. La expresión para la energía media $u(T,H,\mu)$ por ion está dada por

# pistas
1. Escribe la función de partición de un solo ion, con sus tres estados.
2. La energía media es $u=-\partial\ln z/\partial\beta$, o el promedio de las tres energías con sus pesos.
3. Al derivar respecto de $\beta$ hay dos factores que dependen de $\beta$: la exponencial y la función hiperbólica.

# solución
**Función de partición de un ion.**

$$z=1+e^{-\beta(\epsilon-\mu H)}+e^{-\beta(\epsilon+\mu H)}$$

$$z=1+2e^{-\beta\epsilon}\cosh(\beta\mu H)$$

**Energía media.** Con $u=-\dfrac{1}{z}\dfrac{\partial z}{\partial\beta}$ y la derivada del producto,

$$-\frac{\partial z}{\partial\beta}=2e^{-\beta\epsilon}\left[\epsilon\cosh(\beta\mu H)-\mu H\sinh(\beta\mu H)\right]$$

Al dividir entre $z$,

$$u=\frac{2e^{-\beta\epsilon}\left[\epsilon\cosh(\beta\mu H)-\mu H\sinh(\beta\mu H)\right]}{1+2e^{-\beta\epsilon}\cosh(\beta\mu H)}$$

**Comprobación.** Con $H=0$ queda

$$u=\frac{2\epsilon e^{-\beta\epsilon}}{1+2e^{-\beta\epsilon}}$$

Es lo esperado para un estado de energía 0 y dos de energía $\epsilon$.

**Error común.** Derivar solo la exponencial. Así se pierde el término con $\sinh$, que es la energía de los iones en el campo, y queda $\dfrac{2\epsilon\cosh(\beta\mu H)}{e^{\beta\epsilon}+2\cosh(\beta\mu H)}$.
