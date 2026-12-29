---
title: Medida de Lz con parte angular cos θ sen 2φ
topics: [momento-angular]
paper: false
---
# pt
A parte angular da função de onda de uma determinada partícula movendo-se em um potencial central é dada por

$$\psi(\theta,\varphi)=\sqrt{\frac3{4\pi}}\cos\theta\sin2\varphi,$$

em que $\theta$ e $\varphi$ são os ângulos polares e azimutal, respectivamente. Quais são os resultados possíveis de medidas da componente $z$ do momento angular orbital $L_z$ dessa partícula?

- [x] $-2\hbar$ e $2\hbar$
- [ ] $0$
- [ ] $-\hbar$ e $\hbar$
- [ ] $-\hbar$, $0$ e $\hbar$
- [ ] $-\hbar/2$ e $\hbar/2$

# es
La parte angular de la función de onda de una partícula que se mueve en un potencial central es

$$\psi(\theta,\varphi)=\sqrt{\frac3{4\pi}}\cos\theta\sen2\varphi,$$

donde $\theta$ y $\varphi$ son los ángulos polar y azimutal, respectivamente. ¿Cuáles son los resultados posibles al medir la componente $z$ del momento angular orbital, $L_z$, de esta partícula?

- [x] $-2\hbar$ y $2\hbar$
- [ ] $0$
- [ ] $-\hbar$ y $\hbar$
- [ ] $-\hbar$, $0$ y $\hbar$
- [ ] $-\hbar/2$ y $\hbar/2$

# pistas
1. Los autoestados de $L_z$ dependen de $\varphi$ como $e^{im\varphi}$, con autovalor $m\hbar$ y $m$ entero.
2. Escribe el seno como suma de exponenciales. ¿Qué valores de $m$ aparecen?

# errores

1. Es el promedio de muchas medidas, no un resultado posible. La función no tiene componente con $m=0$.
2. Olvida el 2 de $\sen2\varphi$. Esos resultados son los de $\sen\varphi$, formado con $e^{\pm i\varphi}$.
3. Son los valores que permite $l=1$. Aquí la función solo contiene $e^{2i\varphi}$ y $e^{-2i\varphi}$, es decir, $m=\pm2$.
4. Los valores semienteros son del espín. En el momento angular orbital, $m$ es entero, porque la función tiene que repetirse al dar una vuelta completa.

# solución
Los resultados posibles de una medida son los autovalores cuyas autofunciones aparecen en el estado. El operador es $L_z=-i\hbar\,\partial/\partial\varphi$, y sus autofunciones van como $e^{im\varphi}$:

$$L_z\,e^{im\varphi}=-i\hbar\,(im)\,e^{im\varphi}=m\hbar\,e^{im\varphi}$$

El autovalor es $m\hbar$. Solo importa la dependencia en $\varphi$:

$$\sen2\varphi=\frac{e^{2i\varphi}-e^{-2i\varphi}}{2i}$$

Aparecen $m=2$ y $m=-2$, y ningún otro. Los resultados posibles son $-2\hbar$ y $2\hbar$.

**Comprobación.** Los dos coeficientes tienen el mismo módulo, así que cada resultado tiene probabilidad $\frac12$ y $\mean{L_z}=0$. Es lo esperado para una función de onda real.

**Error común.** Responder $0$ porque el promedio es nulo. El promedio no es un resultado posible: aquí la componente $m=0$ no aparece.

**Un detalle del enunciado.** El factor $\sqrt{\frac3{4\pi}}$ no normaliza esta función, haría falta $\sqrt{\frac3{2\pi}}$. No cambia los resultados posibles.
