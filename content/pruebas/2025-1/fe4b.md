---
title: Cambio de entropía cuando una partícula cambia de nivel
topics: [entropia, ensembles]
paper: true
---
# pt
Considere uma coleção de $n$ sistemas distinguíveis de dois níveis, cada um constituído de uma única partícula. Nessa coleção, há inicialmente $n_1$ partículas no autoestado de energia $\varepsilon_1$ e $n_2$ partículas no autoestado de energia $\varepsilon_2$. Se ocorre uma única emissão quântica entre as populações, de forma que o número de partículas no autoestado $\varepsilon_1$ passa a ser $n_1-1$ e o número de partículas no autoestado $\varepsilon_2$ passa a ser $n_2+1$, a variação resultante na entropia microcanônica da coleção é:

- [x] $\kB\ln\dfrac{n_1}{(n_2+1)}$.
- [ ] $\kB$.
- [ ] $\kB\ln2$.
- [ ] $\kB\ln\dfrac{n_1}{n_2}$.
- [ ] $\kB\ln\dfrac{n_2}{(n_1+1)}$.

# es
Considera una colección de $n$ sistemas distinguibles de dos niveles, cada uno formado por una sola partícula. En esa colección hay inicialmente $n_1$ partículas en el autoestado de energía $\varepsilon_1$ y $n_2$ partículas en el autoestado de energía $\varepsilon_2$. Si ocurre una única emisión cuántica entre las poblaciones, de forma que el número de partículas en el autoestado $\varepsilon_1$ pasa a ser $n_1-1$ y el número de partículas en el autoestado $\varepsilon_2$ pasa a ser $n_2+1$, la variación resultante de la entropía microcanónica de la colección es:

# pistas
1. ¿De cuántas formas se pueden elegir las $n_1$ partículas que están en el nivel 1?
2. $\Delta S=\kB\ln(\Omega_f/\Omega_i)$. Casi todos los factoriales se cancelan.

# errores

1. No depende de las poblaciones. El número de formas de repartir las partículas sí cambia con $n_1$ y $n_2$.
2. Supone que el número de configuraciones se duplica. En realidad se multiplica por $\frac{n_1}{n_2+1}$, que depende de las poblaciones.
3. Es la aproximación para poblaciones grandes. Al pasar de $n_2!$ a $(n_2+1)!$ aparece el factor $n_2+1$, no $n_2$.
4. Es la variación en el proceso contrario, cuando una partícula pasa de $\varepsilon_2$ a $\varepsilon_1$.

# solución
La entropía microcanónica es $S=\kB\ln\Omega$, donde $\Omega$ es el número de microestados compatibles con las poblaciones dadas. Se cuenta $\Omega$ antes y después.

**Conteo.** Los $n$ sistemas son distinguibles. Un microestado dice cuáles de ellos están en $\varepsilon_1$. Hay que elegir $n_1$ entre $n=n_1+n_2$:

$$\Omega_i=\binom n{n_1}=\frac{n!}{n_1!\,n_2!}$$

Después de la emisión las poblaciones son $n_1-1$ y $n_2+1$. El total $n$ no cambia:

$$\Omega_f=\frac{n!}{(n_1-1)!\,(n_2+1)!}$$

**Variación de entropía.** La diferencia de logaritmos es el logaritmo del cociente:

$$\Delta S=\kB\ln\Omega_f-\kB\ln\Omega_i=\kB\ln\frac{\Omega_f}{\Omega_i}$$

**Cociente.** El factor $n!$ se cancela:

$$\frac{\Omega_f}{\Omega_i}=\frac{n_1!}{(n_1-1)!}\cdot\frac{n_2!}{(n_2+1)!}$$

Como $n_1!=n_1\,(n_1-1)!$, el primer factor es $n_1$. Como $(n_2+1)!=(n_2+1)\,n_2!$, el segundo es $1/(n_2+1)$:

$$\frac{\Omega_f}{\Omega_i}=\frac{n_1}{n_2+1}$$

**Resultado.**

$$\Delta S=\kB\ln\frac{n_1}{n_2+1}$$

**Comprobación.** Si $n_1=n$ y $n_2=0$, al inicio hay un solo microestado y al final hay $n$. La fórmula da $\kB\ln n$, como debe ser.

**Error común.** $\kB\ln(n_1/n_2)$ es la aproximación para poblaciones grandes. El resultado exacto lleva el $+1$.
