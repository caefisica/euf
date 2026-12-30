---
title: Máximo de radiación de un cuerpo que emite 16 veces más
topics: [cuantos]
paper: false
---
# pt
A radiância espectral de um corpo negro a uma temperatura $T$ é mostrada abaixo. Ela exibe um máximo em um certo comprimento de onda.

```plot
alt: "R_T em função do comprimento de onda. A curva parte de perto de zero em 200 nm, sobe até um máximo de 13 perto de 500 nm e desce devagar, passando por 5 em 1000 nm."
x: "*λ*"
xunit: "nm"
y: "*R_T*(*λ*)"
yunit: "10^5 J/s m²"
xs: [0, 2100]
ys: [0, 15]
xticks: {500: "500", 1000: "1000", 1500: "1500", 2000: "2000"}
yticks: {5: "5", 10: "10", 15: "15"}
size: [340, 220]
curves: [{smooth: true, points: [[200, 0.94], [240, 2.81], [280, 5.43], [320, 8.15], [360, 10.42], [400, 12.01], [440, 12.90], [480, 13.20], [520, 13.04], [560, 12.57], [600, 11.91], [640, 11.14], [680, 10.32], [720, 9.50], [760, 8.70], [800, 7.95], [840, 7.24], [880, 6.59], [920, 6.00], [960, 5.45], [1000, 4.96], [1040, 4.52], [1080, 4.11], [1120, 3.75], [1160, 3.42], [1200, 3.13], [1240, 2.86], [1280, 2.62], [1320, 2.41], [1360, 2.21], [1400, 2.03], [1440, 1.87], [1480, 1.73], [1520, 1.59], [1560, 1.47], [1600, 1.36], [1640, 1.26], [1680, 1.17], [1720, 1.09], [1760, 1.01], [1800, 0.94], [1840, 0.88], [1880, 0.82], [1920, 0.77], [1960, 0.72], [2000, 0.67]]}]
```

Considere agora um outro corpo negro cuja potência irradiada por unidade de área de sua superfície é 16 vezes maior que a do corpo negro acima. O máximo de sua radiância espectral ocorre aproximadamente em:

- [x] $250\un{nm}$.
- [ ] $500\un{nm}$.
- [ ] $1000\un{nm}$.
- [ ] $2000\un{nm}$.
- [ ] $8000\un{nm}$.

# es
Abajo se muestra la radiancia espectral de un cuerpo negro a una temperatura $T$. Tiene un máximo en cierta longitud de onda.

```plot
alt: "R_T en función de la longitud de onda. La curva parte de cerca de cero en 200 nm, sube hasta un máximo de 13 cerca de 500 nm y baja despacio, pasando por 5 en 1000 nm."
x: "*λ*"
xunit: "nm"
y: "*R_T*(*λ*)"
yunit: "10^5 J/s m²"
xs: [0, 2100]
ys: [0, 15]
xticks: {500: "500", 1000: "1000", 1500: "1500", 2000: "2000"}
yticks: {5: "5", 10: "10", 15: "15"}
size: [340, 220]
curves: [{smooth: true, points: [[200, 0.94], [240, 2.81], [280, 5.43], [320, 8.15], [360, 10.42], [400, 12.01], [440, 12.90], [480, 13.20], [520, 13.04], [560, 12.57], [600, 11.91], [640, 11.14], [680, 10.32], [720, 9.50], [760, 8.70], [800, 7.95], [840, 7.24], [880, 6.59], [920, 6.00], [960, 5.45], [1000, 4.96], [1040, 4.52], [1080, 4.11], [1120, 3.75], [1160, 3.42], [1200, 3.13], [1240, 2.86], [1280, 2.62], [1320, 2.41], [1360, 2.21], [1400, 2.03], [1440, 1.87], [1480, 1.73], [1520, 1.59], [1560, 1.47], [1600, 1.36], [1640, 1.26], [1680, 1.17], [1720, 1.09], [1760, 1.01], [1800, 0.94], [1840, 0.88], [1880, 0.82], [1920, 0.77], [1960, 0.72], [2000, 0.67]]}]
```

Considera ahora otro cuerpo negro cuya potencia radiada por unidad de área de su superficie es 16 veces mayor que la del cuerpo negro de arriba. El máximo de su radiancia espectral ocurre aproximadamente en:

# pistas
1. La potencia por unidad de área depende solo de la temperatura: $\sigma T^4$. ¿Cuántas veces más caliente está el segundo cuerpo?
2. La ley de Wien dice que $\lambda_{\text{máx}}T$ es constante.
3. Lee en el gráfico la longitud de onda del máximo.

# errores

1. Es el máximo del primer cuerpo. El segundo radia más, así que está más caliente y su máximo se desplaza.
2. Usa bien el factor $2$ de la temperatura, pero multiplica en lugar de dividir. Un cuerpo más caliente tiene el máximo en una longitud de onda menor.
3. Multiplica por $4$, la raíz cuadrada de $16$. La potencia va con $T^4$, así que $T$ solo se duplica, y la longitud de onda baja.
4. Multiplica por $16$ directamente. La potencia va con $T^4$, así que $T$ solo se duplica, y la longitud de onda baja.

# solución
La potencia radiada da la temperatura del segundo cuerpo, y la temperatura da la posición del máximo.

**La temperatura.** Por la ley de Stefan-Boltzmann, la potencia por unidad de área de un cuerpo negro es $\sigma T^4$. Sea $T'$ la temperatura del segundo cuerpo:

$$\sigma T'^4=16\,\sigma T^4$$

Se cancela $\sigma$ y se toma la raíz cuarta. Como $2^4=16$,

$$T'=2T$$

**La posición del máximo.** La ley de Wien dice que la longitud de onda del máximo es inversamente proporcional a la temperatura:

$$\lambda_{\text{máx}}T=\text{constante}$$

$$\lambda'_{\text{máx}}\,(2T)=\lambda_{\text{máx}}\,T\quad\Rightarrow\quad\lambda'_{\text{máx}}=\frac{\lambda_{\text{máx}}}{2}$$

**La lectura del gráfico.** El máximo de la curva está muy cerca de $500\un{nm}$:

$$\lambda'_{\text{máx}}\approx\frac{500\un{nm}}{2}=250\un{nm}$$

**Comprobación.** Un cuerpo más caliente emite su máximo en longitudes de onda más cortas, así que la respuesta debe ser menor que $500\un{nm}$. Con la constante de Wien, $2{,}9\times10^{-3}\un{m\cdot K}$, el primer cuerpo está a unos $5800\un K$, como la superficie del Sol, y el segundo a unos $11600\un K$.

**Error común.** Multiplicar la longitud de onda en lugar de dividirla, lo que da $1000\un{nm}$. También es un error usar el factor 16 directamente, porque la potencia no es proporcional a $T$ sino a $T^4$.
