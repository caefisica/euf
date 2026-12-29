---
title: Magnetización de iones con tres valores de espín
topics: [ensembles]
paper: true
---
# pt
Considere um sistema formado por $N$ íons magnéticos localizados, em contato com um banho térmico a uma temperatura $T$ ($\beta=1/\kB T$). Cada íon pode assumir um dos valores possíveis de spin $S_z=0$, $+1$ e $-1$, com energias $0$, $\epsilon-\mu H$ e $\epsilon+\mu H$, respectivamente, sendo $\mu$ uma constante e $H$ a intensidade do campo magnético. A expressão para a magnetização $m(T,H,\mu)$ por íon é dada por

- [x] $m(T,H,\mu)=\dfrac{2\mu\sinh(\beta\mu H)}{e^{\beta\epsilon}+2\cosh(\beta\mu H)}$.
- [ ] $m(T,H,\mu)=\dfrac{2\mu\sinh(\beta\mu H)}{e^{\beta\epsilon}-2\cosh(\beta\mu H)}$.
- [ ] $m(T,H,\mu)=\dfrac{2\mu\cosh(\beta\mu H)}{e^{\beta\epsilon}-2\sinh(\beta\mu H)}$.
- [ ] $m(T,H,\mu)=\mu\tanh(\beta\mu H)$.
- [ ] $m(T,H,\mu)=\mu e^{-\beta\epsilon}\tanh(\beta\mu H)$.

# es
Considera un sistema formado por $N$ iones magnéticos localizados, en contacto con un baño térmico a una temperatura $T$ ($\beta=1/\kB T$). Cada ion puede tomar uno de los valores posibles de espín $S_z=0$, $+1$ y $-1$, con energías $0$, $\epsilon-\mu H$ y $\epsilon+\mu H$, respectivamente, donde $\mu$ es una constante y $H$ la intensidad del campo magnético. La expresión para la magnetización $m(T,H,\mu)$ por ion está dada por

# pistas
1. Los iones están localizados y no interactúan entre sí: basta la función de partición de uno solo.
2. Son tres términos, $e^{-\beta E}$ para cada energía. Junta los de $S_z=\pm1$ en una función hiperbólica.
3. El momento magnético vale $0$, $+\mu$ o $-\mu$. Promedia con los pesos de Boltzmann, o deriva $\ln z$ respecto de $H$.

# errores

1. Resta en el denominador. Los pesos de los tres estados se suman, y con el signo menos $m$ puede llegar a ser infinita.
2. Intercambia $\sinh$ y $\cosh$. Sin campo daría una magnetización distinta de cero, aunque los estados $+1$ y $-1$ serían igual de probables.
3. Es la magnetización de un ion con solo dos estados, $\pm1$. Falta el estado $S_z=0$.
4. Parte de un ion con solo dos estados y lo multiplica por $e^{-\beta\epsilon}$. El estado $S_z=0$ entra como un término más en la suma del denominador.

# solución
Los iones están localizados y no interactúan. Cada uno sigue por separado la distribución de Boltzmann: la probabilidad de un estado de energía $E$ es $e^{-\beta E}/z$.

**Función de partición de un ion.** Es la suma de $e^{-\beta E}$ sobre los tres estados, con energías $0$, $\epsilon-\mu H$ y $\epsilon+\mu H$:

$$z=1+e^{-\beta(\epsilon-\mu H)}+e^{-\beta(\epsilon+\mu H)}$$

Se saca el factor común $e^{-\beta\epsilon}$:

$$z=1+e^{-\beta\epsilon}\left(e^{\beta\mu H}+e^{-\beta\mu H}\right)$$

Como $e^y+e^{-y}=2\cosh y$,

$$z=1+2e^{-\beta\epsilon}\cosh(\beta\mu H)$$

**Momento de cada estado.** Un momento magnético $\mu_z$ en el campo $H$ tiene energía $-\mu_zH$. Al comparar con las energías dadas, el estado $S_z=+1$ tiene momento $+\mu$, el de $S_z=-1$ tiene $-\mu$ y el de $S_z=0$ no tiene.

**Magnetización.** Es el momento medio: cada momento por su probabilidad.

$$m=\frac{(0)\,1+(\mu)\,e^{-\beta(\epsilon-\mu H)}+(-\mu)\,e^{-\beta(\epsilon+\mu H)}}{z}$$

$$m=\frac{\mu e^{-\beta\epsilon}\left(e^{\beta\mu H}-e^{-\beta\mu H}\right)}{z}$$

Como $e^y-e^{-y}=2\sinh y$,

$$m=\frac{2\mu e^{-\beta\epsilon}\sinh(\beta\mu H)}{1+2e^{-\beta\epsilon}\cosh(\beta\mu H)}$$

Al multiplicar arriba y abajo por $e^{\beta\epsilon}$,

$$m=\frac{2\mu\sinh(\beta\mu H)}{e^{\beta\epsilon}+2\cosh(\beta\mu H)}$$

**Comprobación.** Con $H=0$ da $m=0$, porque no hay dirección preferida. Con un campo muy intenso, $\sinh$ y $\cosh$ se igualan y $m\to\mu$, el valor máximo.

**Error común.** $\mu\tanh(\beta\mu H)$ es la magnetización de un ion con solo dos estados, $\pm1$. Falta el estado $S_z=0$, que aporta el término $e^{\beta\epsilon}$ del denominador.
