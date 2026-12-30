---
title: Cuándo se conservan a la vez pz y Lz
topics: [formalismo, momento-angular]
paper: true
---
# pt
Considere uma partícula quântica de massa $m$ em três dimensões espaciais, descrita pelo hamiltoniano

$$\begin{aligned}\hat H={}&\frac{1}{2m}\big(\hat p_x^2+\hat p_y^2+\hat p_z^2\big)\\&+\frac12\big(k_x\hat x^2+k_y\hat y^2+k_z\hat z^2\big),\end{aligned}$$

com as únicas relações de comutação não nulas sendo $[\hat x,\hat p_x]=[\hat y,\hat p_y]=[\hat z,\hat p_z]=i\hbar$. Quais os vínculos sobre as constantes $k_x$, $k_y$ e $k_z$ para que o sistema tenha como quantidades conservadas simultaneamente as componentes $z$ do operador de momento linear, $\hat p_z$, e do operador de momento angular, $\hat L_z=\hat x\hat p_y-\hat y\hat p_x$?

- [x] $k_x=k_y$ e $k_z=0$
- [ ] $k_x=k_z$ e $k_y=0$
- [ ] $k_y=k_z$ e $k_x=0$
- [ ] $k_x=k_y=k_z\neq0$
- [ ] $k_y\neq0$ e $k_x=k_z=0$

# es
Considera una partícula cuántica de masa $m$ en tres dimensiones espaciales, descrita por el hamiltoniano

$$\begin{aligned}\hat H={}&\frac{1}{2m}\big(\hat p_x^2+\hat p_y^2+\hat p_z^2\big)\\&+\frac12\big(k_x\hat x^2+k_y\hat y^2+k_z\hat z^2\big),\end{aligned}$$

donde las únicas relaciones de conmutación distintas de cero son $[\hat x,\hat p_x]=[\hat y,\hat p_y]=[\hat z,\hat p_z]=i\hbar$. ¿Qué condiciones deben cumplir las constantes $k_x$, $k_y$ y $k_z$ para que se conserven a la vez las componentes $z$ del operador de momento lineal, $\hat p_z$, y del operador de momento angular, $\hat L_z=\hat x\hat p_y-\hat y\hat p_x$?

- [x] $k_x=k_y$ y $k_z=0$
- [ ] $k_x=k_z$ y $k_y=0$
- [ ] $k_y=k_z$ y $k_x=0$
- [ ] $k_x=k_y=k_z\neq0$
- [ ] $k_y\neq0$ y $k_x=k_z=0$

# pistas
1. Una cantidad que no depende del tiempo se conserva si conmuta con $\hat H$.
2. $\hat p_z$ se conserva si nada cambia al trasladar el sistema a lo largo de $z$.
3. $\hat L_z$ se conserva si nada cambia al girar el sistema alrededor de $z$. ¿Qué pide eso a $k_x$ y $k_y$?

# errores
1. Son las condiciones para conservar $\hat p_y$ y $\hat L_y$. El eje que se pide es $z$.
2. Son las condiciones para conservar $\hat p_x$ y $\hat L_x$. El eje que se pide es $z$.
3. Con las tres constantes iguales se conserva todo el momento angular, pero hay una fuerza $-k_zz$ a lo largo de $z$ y $\hat p_z$ no se conserva.
4. $k_z=0$ conserva $\hat p_z$, pero un potencial que solo depende de $y$ cambia al girar alrededor de $z$, así que $\hat L_z$ no se conserva.

# solución
Un operador que no depende del tiempo de forma explícita se conserva si conmuta con $\hat H$. Calculamos los dos conmutadores.

**Momento lineal.** $\hat p_z$ conmuta con todo salvo con $\hat z$. Con $[\hat z^2,\hat p_z]=2i\hbar\hat z$:

$$[\hat H,\hat p_z]=\frac{k_z}{2}\,[\hat z^2,\hat p_z]=i\hbar k_z\hat z$$

Es cero solo si $k_z=0$.

**Momento angular, parte cinética.** $\hat L_z$ genera los giros alrededor de $z$, y $\hat p_x^2+\hat p_y^2+\hat p_z^2$ no cambia al girar: conmutan.

**Momento angular, parte potencial.** Con $[\hat x^2,\hat p_x]=2i\hbar\hat x$ y $[\hat y^2,\hat p_y]=2i\hbar\hat y$:

$$[\hat x^2,\hat L_z]=-\hat y\,[\hat x^2,\hat p_x]=-2i\hbar\hat x\hat y$$

$$[\hat y^2,\hat L_z]=\hat x\,[\hat y^2,\hat p_y]=2i\hbar\hat x\hat y$$

$\hat z^2$ conmuta con $\hat L_z$. Reunimos los términos:

$$[\hat H,\hat L_z]=\frac{k_x}{2}(-2i\hbar\hat x\hat y)+\frac{k_y}{2}(2i\hbar\hat x\hat y)=i\hbar(k_y-k_x)\,\hat x\hat y$$

Es cero solo si $k_x=k_y$.

**Las dos condiciones.**

$$k_x=k_y,\qquad k_z=0$$

**Comprobación.** El potencial queda $\frac12k_x(x^2+y^2)$: solo depende de la distancia al eje $z$. No cambia al trasladarlo a lo largo de $z$ ni al girarlo alrededor de $z$.
