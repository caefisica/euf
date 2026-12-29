---
title: Energía media a baja temperatura con niveles n²
topics: [ensembles]
paper: false
---
# pt
Considere uma partícula em contato com um reservatório térmico a uma temperatura $T$ ($\beta=1/\kB T$) e confinada em um certo potencial. Os níveis de energia permitidos para a partícula são discretos e dados por

$$E_n=\theta n^2,\qquad n=1,2,3,\dots,$$

sendo $\theta>0$ uma constante. A expressão para a energia média $u(\beta,\theta)$ da partícula no regime de baixas temperaturas, $\beta\theta\gg1$, é aproximadamente dada por

- [x] $u(\beta,\theta)=\theta(1+3e^{-3\beta\theta})$.
- [ ] $u(\beta,\theta)=\theta(1-3e^{-3\beta\theta})$.
- [ ] $u(\beta,\theta)=\theta(1+e^{-\beta\theta})$.
- [ ] $u(\beta,\theta)=\theta(1-e^{-\beta\theta})$.
- [ ] $u(\beta,\theta)=1/\beta$.

# es
Considera una partícula en contacto con un reservorio térmico a una temperatura $T$ ($\beta=1/\kB T$) y confinada en un cierto potencial. Los niveles de energía permitidos para la partícula son discretos y están dados por

$$E_n=\theta n^2,\qquad n=1,2,3,\dots,$$

donde $\theta>0$ es una constante. La expresión para la energía media $u(\beta,\theta)$ de la partícula en el régimen de bajas temperaturas, $\beta\theta\gg1$, está dada aproximadamente por

# pistas
1. A temperatura muy baja casi solo cuentan los dos primeros niveles.
2. ¿Cuánta energía separa el segundo nivel del primero?
3. La energía media es la del primer nivel más la separación por la probabilidad de estar en el segundo.

# errores

1. Tiene el signo cambiado. La energía media no puede ser menor que la del estado fundamental, $\theta$.
2. Usa el factor de la energía $E_1$. Lo que cuenta es la diferencia entre los dos primeros niveles, $4\theta-\theta=3\theta$.
3. Da una energía media menor que la del estado fundamental, $\theta$, y eso es imposible.
4. Es un resultado clásico, que vale a temperatura alta. A temperatura baja tendería a cero, y la energía mínima es $\theta$.

# solución
**Energía media.** La probabilidad del nivel $n$ es proporcional a $e^{-\beta E_n}$. El promedio es

$$u=\frac{\sum_nE_n\,e^{-\beta E_n}}{\sum_ne^{-\beta E_n}}$$

**Baja temperatura.** Los primeros niveles son $E_1=\theta$, $E_2=4\theta$ y $E_3=9\theta$. Respecto del fundamental, sus pesos son $1$, $e^{-3\beta\theta}$ y $e^{-8\beta\theta}$. Con $\beta\theta\gg1$ el tercero es mucho menor que el segundo, así que bastan los dos primeros niveles:

$$u\approx\frac{\theta e^{-\beta\theta}+4\theta e^{-4\beta\theta}}{e^{-\beta\theta}+e^{-4\beta\theta}}$$

Se divide arriba y abajo entre $e^{-\beta\theta}$. Con la abreviatura $\delta=e^{-3\beta\theta}$,

$$u\approx\theta\,\frac{1+4\delta}{1+\delta}$$

**Primer orden.** Como $\delta\ll1$, se usa $1/(1+\delta)\approx1-\delta$:

$$u\approx\theta(1+4\delta)(1-\delta)=\theta\left(1+3\delta-4\delta^2\right)$$

El término en $\delta^2$ se desprecia:

$$u\approx\theta\left(1+3e^{-3\beta\theta}\right)$$

**Comprobación.** Con $\beta\theta=2$, la suma sobre los niveles da $u=1{,}0074\,\theta$, y la fórmula aproximada también da $1{,}0074\,\theta$.

**Error común.** Elegir el signo menos. La energía media nunca puede ser menor que la del estado fundamental, $\theta$. Y $1/\beta$ es un resultado clásico, que no vale a temperatura baja.
