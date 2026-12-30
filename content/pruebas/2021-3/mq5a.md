---
title: Operador de bajada sobre tres armónicos esféricos
topics: [momento-angular]
paper: false
---
# pt
Considere uma partícula sujeita a um potencial com simetria esférica. Em um dado instante, sua função de onda em coordenadas esféricas é dada por

$$\psi(r,\theta,\phi)=\frac{\hat L_-}{\hbar}\bigg[\sqrt{\frac i2}\,R_{10}(r)Y_{00}(\theta,\phi)\allowbreak+\sqrt{\frac13}\,R_{21}(r)Y_{1{-}1}(\theta,\phi)\allowbreak-\frac{1}{\sqrt6}\,R_{32}(r)Y_{20}(\theta,\phi)\bigg]$$

onde $\hat L_-$ é o operador não hermitiano de momentum angular definido como $\hat L_-\equiv\hat L_x-i\hat L_y$, $R_{nl}(r)$ representa a parte radial das autofunções de energia e $Y_{lm}(\theta,\phi)$ são os harmônicos esféricos. Qual a probabilidade de uma medida do quadrado do momentum angular total da partícula, realizada nesse instante, resultar no valor $2\hbar^2$?

- [x] $0$
- [ ] $1/2$
- [ ] $1/3$
- [ ] $1/6$
- [ ] $1$

# es
Considera una partícula sujeta a un potencial con simetría esférica. En cierto instante, su función de onda en coordenadas esféricas es

$$\psi(r,\theta,\phi)=\frac{\hat L_-}{\hbar}\bigg[\sqrt{\frac i2}\,R_{10}(r)Y_{00}(\theta,\phi)\allowbreak+\sqrt{\frac13}\,R_{21}(r)Y_{1{-}1}(\theta,\phi)\allowbreak-\frac{1}{\sqrt6}\,R_{32}(r)Y_{20}(\theta,\phi)\bigg]$$

donde $\hat L_-$ es el operador no hermítico de momento angular definido como $\hat L_-\equiv\hat L_x-i\hat L_y$, $R_{nl}(r)$ representa la parte radial de las autofunciones de energía y $Y_{lm}(\theta,\phi)$ son los armónicos esféricos. ¿Cuál es la probabilidad de que una medida del cuadrado del momento angular total de la partícula, realizada en ese instante, dé el valor $2\hbar^2$?

# pistas
1. El estado no es el corchete, sino lo que queda después de aplicar $\hat L_-$.
2. $\hat L_-$ baja $m$ en una unidad y no cambia $l$. ¿Qué hace con un estado que ya tiene $m=-l$?
3. El valor $2\hbar^2$ corresponde a $l=1$. Mira si queda algún término con ese $l$.

# errores

1. Es el cuadrado del primer coeficiente del corchete. Ese término tiene $l=0$, y además $\hat L_-$ lo anula.
2. Lee el coeficiente de $l=1$ en el corchete, sin aplicar $\hat L_-$. Ese término tiene $m=-1$, el menor posible, y $\hat L_-$ lo anula.
3. Es el cuadrado del coeficiente de $Y_{20}$. Ese término tiene $l=2$, y su valor es $6\hbar^2$, no $2\hbar^2$.
4. Lo seguro es medir $6\hbar^2$. Después de aplicar $\hat L_-$ solo queda el término con $l=2$.

# solución
La función de onda es el resultado de aplicar $\hat L_-/\hbar$ al corchete. Primero se aplica el operador a cada término y después se lee la probabilidad.

**El operador de bajada.** Actúa solo sobre los ángulos. Baja $m$ en una unidad y no cambia $l$:

$$\frac{\hat L_-}{\hbar}Y_{lm}=\sqrt{l(l+1)-m(m-1)}\;Y_{l,m-1}$$

**Primer término, $l=0$ y $m=0$.** El factor es $\sqrt{0-0}=0$. El término desaparece.

**Segundo término, $l=1$ y $m=-1$.** El factor es

$$\sqrt{1(2)-(-1)(-2)}=\sqrt{2-2}=0$$

También desaparece: $m=-1$ ya es el menor valor posible para $l=1$, y no se puede bajar más.

**Tercer término, $l=2$ y $m=0$.** El factor es

$$\sqrt{2(3)-0}=\sqrt6$$

y cancela al $1/\sqrt6$ del enunciado:

$$\psi=-\frac{1}{\sqrt6}\sqrt6\,R_{32}Y_{2,-1}=-R_{32}(r)Y_{2,-1}(\theta,\phi)$$

**La medida.** Los valores posibles de $L^2$ son $\hbar^2l(l+1)$. El valor $2\hbar^2$ corresponde a $l=1$. En $\psi$ solo hay $l=2$, así que una medida da $6\hbar^2$ con seguridad. La probabilidad de encontrar $2\hbar^2$ es $0$.

**Comprobación.** El estado que queda tiene norma 1, porque $R_{32}$ y $Y_{2,-1}$ están normalizadas y el coeficiente es $-1$. Las probabilidades suman 1 y no falta ningún término.

**Error común.** Leer las probabilidades en el corchete, sin aplicar $\hat L_-$. Eso daría $\frac13$ para $l=1$, que está entre las opciones.
