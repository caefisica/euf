---
title: Fotones del máximo de la radiación cósmica de fondo, frecuencia
topics: [cuantos]
paper: true
---
# pt
A temperatura da radiação cósmica de fundo é $2{,}73\un{K}$. Sua radiância espectral obedece à distribuição de Planck. Em função do comprimento de onda dos fótons ($\lambda$), a distribuição tem seu máximo em $\lambda=\lambda_m$. Qual a frequência dos fótons cujo comprimento de onda é $\lambda_m$?

- [x] $283\un{GHz}$
- [ ] $0{,}16\un{GHz}$
- [ ] $0{,}28\un{GHz}$
- [ ] $160\un{GHz}$
- [ ] $28{,}3\un{THz}$

# es
La temperatura de la radiación cósmica de fondo es $2{,}73\un{K}$. Su radiancia espectral sigue la distribución de Planck. En función de la longitud de onda de los fotones ($\lambda$), la distribución tiene su máximo en $\lambda=\lambda_m$. ¿Cuál es la frecuencia de los fotones cuya longitud de onda es $\lambda_m$?

# pistas
1. ¿Qué ley relaciona la temperatura de un cuerpo negro con la longitud de onda del máximo?
2. Ley de Wien: $\lambda_mT=2{,}898\times10^{-3}\un{m\,K}$.
3. Con $\lambda_m$ ya puedes hallar la frecuencia: $f=c/\lambda_m$.

# errores

1. Usa el máximo en función de la frecuencia, $160\un{GHz}$, y además se equivoca en un factor mil al pasar a gigahercios.
2. Se equivoca en un factor mil al pasar a gigahercios: $2{,}83\times10^{11}\un{Hz}$ son $283\un{GHz}$.
3. Es el máximo de la distribución en función de la frecuencia. El enunciado pide el máximo en función de $\lambda$, que corresponde a otro fotón.
4. Es cien veces mayor. Correspondería a un cuerpo a $273\un K$, no a $2{,}73\un K$.

# solución
La radiación de un cuerpo negro a temperatura $T$, escrita en función de la longitud de onda, tiene su máximo donde dice la ley de Wien: $\lambda_mT=2{,}898\times10^{-3}\un{m\,K}$.

**Longitud de onda del máximo.**

$$\lambda_m=\frac{2{,}898\times10^{-3}\un{m\,K}}{2{,}73\un K}=1{,}06\times10^{-3}\un m$$

**Frecuencia de esos fotones.** En el vacío, $c=\lambda f$ para cualquier fotón:

$$f=\frac{c}{\lambda_m}=\frac{3{,}00\times10^8\un{m/s}}{1{,}06\times10^{-3}\un m}$$

$$f\approx2{,}83\times10^{11}\un{Hz}$$

Como $1\un{GHz}=10^9\un{Hz}$, son $283\un{GHz}$.

**Comprobación.** Una longitud de onda de $1\un{mm}$ corresponde a $300\un{GHz}$. Aquí es un poco mayor, así que la frecuencia es un poco menor.

**Error común.** $160\un{GHz}$ es el máximo de la distribución escrita en función de la frecuencia. Los dos máximos no están en el mismo fotón, porque $\dd f$ y $\dd\lambda$ no son proporcionales. El enunciado pide el de $\lambda$.
