---
title: Iones de espín 1 con anisotropía
topics: [ensembles]
---

# pt

Considere um sistema formado por $N$ íons magnéticos localizados de spin 1 em contato com um reservatório térmico à temperatura $T$. O sistema é descrito de forma simplificada pelo Hamiltoniano

$$H=D\sum_{i=1}^N\sigma_i^2-h\sum_{i=1}^N\sigma_i,$$

onde $\sigma_i$ é a projeção $z$ (adimensional) do spin $i$, que pode assumir os valores $0$, $+1$ e $-1$, $h>0$ é um campo magnético externo e $D>0$ é um termo de anisotropia.

(a) Determine a função de partição do sistema.

(b) Determine a energia livre de Helmholtz por íon como função da temperatura.

(c) Determine a energia interna por íon como função da temperatura.

(d) Suponha agora que $h=0$. Determine o calor específico como função da temperatura.

# es

Considera un sistema formado por $N$ iones magnéticos localizados de espín 1 en contacto con un reservorio térmico a temperatura $T$. El sistema se describe de forma simplificada con el hamiltoniano

$$H=D\sum_{i=1}^N\sigma_i^2-h\sum_{i=1}^N\sigma_i,$$

donde $\sigma_i$ es la proyección $z$ (adimensional) del espín $i$, que puede tomar los valores $0$, $+1$ y $-1$, $h>0$ es un campo magnético externo y $D>0$ es un término de anisotropía.

(a) Determina la función de partición del sistema.

(b) Determina la energía libre de Helmholtz por ion en función de la temperatura.

(c) Determina la energía interna por ion en función de la temperatura.

(d) Supón ahora que $h=0$. Determina el calor específico en función de la temperatura.

# pistas

(a) Los iones no interactúan, así que $Z=Z_1^N$. Suma los tres estados de un ion. ¿Hace falta el factor $1/N!$?

(b) $F=-k_BT\ln Z$.

(c) $u=-\dfrac1N\dfrac{\partial\ln Z}{\partial\beta}$.

(d) Pon $h=0$ en $u$ antes de derivar respecto a $T$.

# resultados

(a) $Z=\left[1+2e^{-\beta D}\cosh(\beta h)\right]^N$, con $\beta=1/k_BT$

(b) $f=-k_BT\ln\left[1+2e^{-\beta D}\cosh(\beta h)\right]$

(c) $u=\dfrac{2e^{-\beta D}[D\cosh(\beta h)-h\sinh(\beta h)]}{1+2e^{-\beta D}\cosh(\beta h)}$

(d) $c=k_B\left(\dfrac D{k_BT}\right)^2\dfrac{2e^{D/k_BT}}{\left(e^{D/k_BT}+2\right)^2}$, por ion

# solución

(a) **Un ion.** Sus energías son $\varepsilon(\sigma)=D\sigma^2-h\sigma$:

$$\varepsilon(0)=0$$

$$\varepsilon(\pm1)=D\mp h$$

**Función de partición de un ion.** Con $\beta=1/k_BT$:

$$Z_1=1+e^{-\beta(D-h)}+e^{-\beta(D+h)}$$

$$Z_1=1+2e^{-\beta D}\cosh(\beta h)$$

**Los $N$ iones.** No interactúan, y al estar localizados se distinguen por su posición, así que no hay factor $1/N!$:

$$Z=\left[1+2e^{-\beta D}\cosh(\beta h)\right]^N$$

(b) $F=-k_BT\ln Z$, dividida entre $N$:

$$f=-k_BT\ln\left[1+2e^{-\beta D}\cosh(\beta h)\right]$$

(c) La energía interna por ion es

$$u=-\frac1N\frac{\partial\ln Z}{\partial\beta}=-\frac1{Z_1}\frac{\partial Z_1}{\partial\beta}$$

**Derivada.**

$$\frac{\partial Z_1}{\partial\beta}=2e^{-\beta D}\left[-D\cosh(\beta h)+h\sinh(\beta h)\right]$$

**Resultado.**

$$u=\frac{2e^{-\beta D}\left[D\cosh(\beta h)-h\sinh(\beta h)\right]}{1+2e^{-\beta D}\cosh(\beta h)}$$

(d) **Energía con $h=0$.** Multiplicamos numerador y denominador por $e^{\beta D}$:

$$u=\frac{2De^{-\beta D}}{1+2e^{-\beta D}}=\frac{2D}{e^{\beta D}+2}$$

**Derivada.** Con $\dfrac{d\beta}{dT}=-\dfrac1{k_BT^2}$:

$$c=\frac{du}{dT}=-\frac{2D\cdot De^{\beta D}}{\left(e^{\beta D}+2\right)^2}\left(-\frac1{k_BT^2}\right)$$

$$c=k_B\left(\frac D{k_BT}\right)^2\frac{2e^{D/k_BT}}{\left(e^{D/k_BT}+2\right)^2}$$

**Comprobación.** $c\to0$ en los dos extremos. Si $k_BT\ll D$, no hay energía para salir de $\sigma=0$. Si $k_BT\gg D$, los tres estados ya están igual de poblados.
