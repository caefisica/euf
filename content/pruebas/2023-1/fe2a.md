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

# solución
Los dos primeros niveles son $E_1=\theta$ y $E_2=4\theta$. La separación es $3\theta$. Con $\beta\theta\gg1$ los demás niveles casi no se ocupan:

$$u\approx\frac{\theta e^{-\beta\theta}+4\theta e^{-4\beta\theta}}{e^{-\beta\theta}+e^{-4\beta\theta}}=\theta\,\frac{1+4e^{-3\beta\theta}}{1+e^{-3\beta\theta}}$$

Como $e^{-3\beta\theta}$ es muy pequeño, $\dfrac{1}{1+e^{-3\beta\theta}}\approx1-e^{-3\beta\theta}$, y a primer orden

$$u\approx\theta\left(1+3e^{-3\beta\theta}\right)$$

**Comprobación.** Con $\beta\theta=2$, la suma sobre los niveles da $u=1{,}0074\,\theta$, y la fórmula aproximada también da $1{,}0074\,\theta$.

**Error común.** Elegir el signo menos. La energía media nunca puede ser menor que la del estado fundamental, $\theta$. Y $1/\beta$ es un resultado clásico, que no vale a temperatura baja.
