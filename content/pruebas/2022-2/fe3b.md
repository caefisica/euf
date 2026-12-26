---
title: Campo para una razón dada entre dos estados de espín
topics: [ensembles]
paper: false
---
# pt
Um sistema formado por $N$ íons magnéticos localizados está em contato com um banho térmico à temperatura $T$ ($\beta=1/k_BT$). Cada íon tem energia dada por $\epsilon=-\mu_0hS_i$, onde $\mu_0$, $h$ e $S_i$ denotam, respectivamente, o magneton de Bohr, a intensidade do campo magnético e a variável de spin, esta última assumindo os valores $S_i=-1,0,1$. Supondo $h$ constante, o valor de $\beta\mu_0h$ para o qual a probabilidade de um íon estar no estado $S_i=1$ é o dobro daquela associada ao estado $S_i=-1$ é dado por

- [x] $\beta\mu_0h=\ln\sqrt2$
- [ ] $\beta\mu_0h=\ln2$
- [ ] $\beta\mu_0h=\ln4$
- [ ] $\beta\mu_0h=0$
- [ ] $\beta\mu_0h=\ln\sqrt8$

# es
Un sistema formado por $N$ iones magnéticos localizados está en contacto con un baño térmico a temperatura $T$ ($\beta=1/k_BT$). La energía de cada ion es $\epsilon=-\mu_0hS_i$, donde $\mu_0$, $h$ y $S_i$ son, respectivamente, el magnetón de Bohr, la intensidad del campo magnético y la variable de espín, que toma los valores $S_i=-1,0,1$. Si $h$ es constante, el valor de $\beta\mu_0h$ para el que la probabilidad de que un ion esté en el estado $S_i=1$ es el doble de la del estado $S_i=-1$ es

# pistas
1. La probabilidad de cada estado es proporcional a $\ee^{-\beta\epsilon}$.
2. Al dividir dos probabilidades, la función de partición se cancela.
3. ¿Cuánto vale la diferencia de energía entre $S_i=-1$ y $S_i=1$?

# solución
Con $x=\beta\mu_0h$, los pesos de $S_i=1$ y $S_i=-1$ son $\ee^{x}$ y $\ee^{-x}$. La función de partición se cancela en la razón:

$$\frac{p(1)}{p(-1)}=\frac{\ee^x}{\ee^{-x}}=\ee^{2x}=2$$

Entonces

$$x=\beta\mu_0h=\frac{\ln2}{2}=\ln\sqrt2$$

**Comprobación.** Con $x=\ln\sqrt2$ los pesos de $S_i=1,0,-1$ son $1{,}414$, $1$ y $0{,}707$. El primero es el doble del último.

**Error común.** Contestar $\ln2$. Ese valor hace que $S_i=1$ sea el doble de probable que $S_i=0$, no que $S_i=-1$: entre $-1$ y $1$ la diferencia de energía es $2\mu_0h$.
