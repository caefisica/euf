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

# solución
Los dos primeros niveles son $E_1=\theta$ y $E_2=8\theta$. La separación es $7\theta$. Con $\beta\theta\gg1$ los demás niveles casi no se ocupan:

$$u\approx\frac{\theta e^{-\beta\theta}+8\theta e^{-8\beta\theta}}{e^{-\beta\theta}+e^{-8\beta\theta}}=\theta\,\frac{1+8e^{-7\beta\theta}}{1+e^{-7\beta\theta}}$$

Como $e^{-7\beta\theta}$ es muy pequeño, $\dfrac{1}{1+e^{-7\beta\theta}}\approx1-e^{-7\beta\theta}$, y a primer orden

$$u\approx\theta\left(1+7e^{-7\beta\theta}\right)$$

**Comprobación.** Con $\beta\theta=1$, la suma sobre los niveles da $u=1{,}0064\,\theta$, y la fórmula aproximada también da $1{,}0064\,\theta$.

**Error común.** Usar $e^{-\beta\theta}$, el factor de la energía $E_1$. En el promedio solo importa la diferencia entre niveles, $7\theta$.
