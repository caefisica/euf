---
title: Energía media a baja temperatura con niveles n³
topics: [ensembles]
paper: false
---
# pt
Considere uma partícula em contato com um reservatório térmico a uma temperatura $T$ ($\beta=1/\kB T$) e confinada em certo potencial. Os níveis de energia permitidos para a partícula são discretos e dados por

$$E_n=\theta n^3,\qquad n=1,2,3,\dots,$$

sendo $\theta>0$ uma constante. A expressão para a energia média $u(\beta,\theta)$ da partícula no regime de baixas temperaturas, $\beta\theta\gg1$, é aproximadamente dada por

- [x] $u(\beta,\theta)=\theta(1+7e^{-7\beta\theta})$.
- [ ] $u(\beta,\theta)=\theta(1-7e^{-7\beta\theta})$.
- [ ] $u(\beta,\theta)=\theta(1+e^{-\beta\theta})$.
- [ ] $u(\beta,\theta)=\theta(1-e^{-\beta\theta})$.
- [ ] $u(\beta,\theta)=1/\beta$.

# es
Considera una partícula en contacto con un reservorio térmico a una temperatura $T$ ($\beta=1/\kB T$) y confinada en cierto potencial. Los niveles de energía permitidos para la partícula son discretos y están dados por

$$E_n=\theta n^3,\qquad n=1,2,3,\dots,$$

donde $\theta>0$ es una constante. La expresión para la energía media $u(\beta,\theta)$ de la partícula en el régimen de bajas temperaturas, $\beta\theta\gg1$, está dada aproximadamente por

# pistas
1. ¿Puede la energía media ser menor que la del nivel más bajo?
2. Quédate con los dos primeros niveles y calcula la diferencia entre ellos.
3. La probabilidad del segundo nivel, comparada con la del primero, es $e^{-\beta(E_2-E_1)}$.

# errores

1. Tiene el signo cambiado. La energía media no puede ser menor que la del estado fundamental, $\theta$.
2. Usa el factor de la energía $E_1$. Lo que cuenta es la diferencia entre los dos primeros niveles, $8\theta-\theta=7\theta$.
3. Da una energía media menor que la del estado fundamental, $\theta$, y eso es imposible.
4. Tiene la forma de un resultado clásico. A temperatura baja tendería a cero, y la energía mínima es $\theta$.

# solución
**Energía media.** La probabilidad del nivel $n$ es proporcional a $e^{-\beta E_n}$. El promedio es

$$u=\frac{\sum_nE_n\,e^{-\beta E_n}}{\sum_ne^{-\beta E_n}}$$

**Baja temperatura.** Los primeros niveles son $E_1=\theta$, $E_2=8\theta$ y $E_3=27\theta$. Respecto del fundamental, sus pesos son $1$, $e^{-7\beta\theta}$ y $e^{-26\beta\theta}$. Con $\beta\theta\gg1$ el tercero es mucho menor que el segundo, así que bastan los dos primeros niveles:

$$u\approx\frac{\theta e^{-\beta\theta}+8\theta e^{-8\beta\theta}}{e^{-\beta\theta}+e^{-8\beta\theta}}$$

Se divide arriba y abajo entre $e^{-\beta\theta}$. Con la abreviatura $\delta=e^{-7\beta\theta}$,

$$u\approx\theta\,\frac{1+8\delta}{1+\delta}$$

**Primer orden.** Como $\delta\ll1$, se usa $1/(1+\delta)\approx1-\delta$:

$$u\approx\theta(1+8\delta)(1-\delta)=\theta\left(1+7\delta-8\delta^2\right)$$

El término en $\delta^2$ se desprecia:

$$u\approx\theta\left(1+7e^{-7\beta\theta}\right)$$

**Comprobación.** Con $\beta\theta=1$, la suma sobre los niveles da $u=1{,}0064\,\theta$, y la fórmula aproximada también da $1{,}0064\,\theta$.

**Error común.** Usar $e^{-\beta\theta}$, el factor de la energía $E_1$. En el promedio solo importa la diferencia entre niveles, $7\theta$.
