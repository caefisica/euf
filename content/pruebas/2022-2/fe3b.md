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

# errores

1. Con ese valor, $S_i=1$ es el doble de probable que $S_i=0$. Respecto de $S_i=-1$ sería cuatro veces más probable.
2. Multiplica por 2 en lugar de dividir: de $2\beta\mu_0h=\ln2$ sale $\frac12\ln2$. Con $\ln4$ la razón sería 16.
3. Sin campo, los tres estados son igual de probables y la razón es 1.
4. La razón sería $\ee^{2\ln\sqrt8}=8$, no 2.

# solución
Los iones están localizados y no interactúan, así que cada uno sigue la distribución de Boltzmann por separado.

**Probabilidad de cada estado.** Con $\epsilon=-\mu_0hS_i$ y la abreviatura $x=\beta\mu_0h$,

$$p(S_i)=\frac{\ee^{-\beta\epsilon}}{Z_1}=\frac{\ee^{xS_i}}{Z_1}$$

donde $Z_1=\ee^x+1+\ee^{-x}$ es la función de partición de un ion. Para los dos estados que se comparan,

$$p(1)=\frac{\ee^{x}}{Z_1},\qquad p(-1)=\frac{\ee^{-x}}{Z_1}$$

**Condición del enunciado.** Se pide $p(1)=2\,p(-1)$. En la razón, $Z_1$ se cancela:

$$\frac{p(1)}{p(-1)}=\frac{\ee^x}{\ee^{-x}}=\ee^{2x}=2$$

**Despeje.** Se toma el logaritmo de los dos lados:

$$2x=\ln2\quad\Rightarrow\quad x=\frac12\ln2$$

Como $\tfrac12\ln2=\ln2^{1/2}$,

$$\beta\mu_0h=\ln\sqrt2$$

**Comprobación.** Con $x=\ln\sqrt2$ los pesos de $S_i=1,0,-1$ son $1{,}414$, $1$ y $0{,}707$. El primero es el doble del último.

**Error común.** Contestar $\ln2$. Ese valor hace que $S_i=1$ sea el doble de probable que $S_i=0$, no que $S_i=-1$: entre $-1$ y $1$ la diferencia de energía es $2\mu_0h$.
