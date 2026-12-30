---
title: Fotones del máximo de la radiación cósmica de fondo, energía
topics: [cuantos]
paper: true
---
# pt
A temperatura da radiação cósmica de fundo é $2{,}73\un{K}$. Sua radiância espectral obedece à distribuição de Planck. Em função do comprimento de onda dos fótons ($\lambda$), a distribuição tem seu máximo em $\lambda=\lambda_m$. Qual a energia dos fótons cujo comprimento de onda é $\lambda_m$?

- [x] $1{,}17\times10^{-3}\un{eV}$
- [ ] $0{,}66\times10^{-3}\un{eV}$
- [ ] $1{,}17\times10^{-6}\un{eV}$
- [ ] $0{,}66\times10^{-6}\un{eV}$
- [ ] $0{,}12\un{eV}$

# es
La temperatura de la radiación cósmica de fondo es $2{,}73\un{K}$. Su radiancia espectral sigue la distribución de Planck. En función de la longitud de onda de los fotones ($\lambda$), la distribución tiene su máximo en $\lambda=\lambda_m$. ¿Cuál es la energía de los fotones cuya longitud de onda es $\lambda_m$?

# pistas
1. ¿Qué ley relaciona la temperatura de un cuerpo negro con la longitud de onda del máximo?
2. Ley de Wien: $\lambda_mT=2{,}898\times10^{-3}\un{m\,K}$.
3. Con $\lambda_m$ ya puedes hallar la energía: $E=hc/\lambda_m$, con $hc\approx1240\un{eV\,nm}$.

# errores

1. Corresponde al máximo de la distribución en función de la frecuencia. El enunciado pide el máximo en función de $\lambda$, que corresponde a otro fotón.
2. Es mil veces menor. Con $\lambda_m\approx1{,}06\un{mm}=1{,}06\times10^6\un{nm}$, la energía es de milésimas de eV.
3. Usa el máximo en función de la frecuencia y además se equivoca en un factor mil.
4. Es unas cien veces mayor. Correspondería a un cuerpo a temperatura ambiente, no a $2{,}73\un K$.

# solución
La radiación de un cuerpo negro a temperatura $T$, escrita en función de la longitud de onda, tiene su máximo donde dice la ley de Wien: $\lambda_mT=2{,}898\times10^{-3}\un{m\,K}$.

**Longitud de onda del máximo.**

$$\lambda_m=\frac{2{,}898\times10^{-3}\un{m\,K}}{2{,}73\un K}=1{,}06\times10^{-3}\un m$$

**Energía de esos fotones.** Un fotón tiene energía $E=hf$, y como $f=c/\lambda$, $E=hc/\lambda$. Conviene usar $hc=1240\un{eV\,nm}$ y pasar la longitud de onda a nanómetros. Un metro son $10^9\un{nm}$, así que $\lambda_m=1{,}06\times10^6\un{nm}$:

$$E=\frac{hc}{\lambda_m}=\frac{1240\un{eV\,nm}}{1{,}06\times10^6\un{nm}}$$

$$E\approx1{,}17\times10^{-3}\un{eV}$$

**Comprobación.** Con $\kB=8{,}62\times10^{-5}\un{eV/K}$ se tiene $\kB T\approx2{,}35\times10^{-4}\un{eV}$. En el máximo por longitud de onda, $E\approx4{,}97\,\kB T\approx1{,}17\times10^{-3}\un{eV}$.

**Error común.** $0{,}66\times10^{-3}\un{eV}$ corresponde al máximo de la distribución escrita en función de la frecuencia. Los dos máximos no están en el mismo fotón, porque $\dd f$ y $\dd\lambda$ no son proporcionales. El enunciado pide el de $\lambda$.
