---
title: Densidad de carga de un campo radial que crece como r³
topics: [electrostatica, maxwell]
paper: true
---
# pt
Em uma determinada região do espaço o campo elétrico é dado, em coordenadas esféricas, por $\mathbf E=\kappa r^3\hat r$, onde $\kappa$ é uma constante. Qual é a densidade de carga $\rho$ na região?

- [x] $\rho=5\kappa\epsilon_0r^2$
- [ ] $\rho=5\pi\kappa\epsilon_0r^2$
- [ ] $\rho=10\kappa\epsilon_0r^2$
- [ ] $\rho=10\pi\kappa\epsilon_0r^2$
- [ ] $\rho=4\pi\kappa\epsilon_0r^2$

# es
En cierta región del espacio el campo eléctrico está dado, en coordenadas esféricas, por $\mathbf E=\kappa r^3\hat r$, donde $\kappa$ es una constante. ¿Cuál es la densidad de carga $\rho$ en esa región?

# pistas
1. Conoces el campo en toda una región y buscas la densidad en cada punto. Usa la ley de Gauss en forma diferencial.
2. Para un campo radial, $\nabla\cdot\mathbf E=\dfrac{1}{r^2}\,\dfrac{\dd}{\dd r}\left(r^2E_r\right)$.

# errores

1. Agrega un $\pi$, quizá por el $4\pi$ del área de la esfera. En la divergencia ese factor se cancela.
2. Es el doble de lo correcto. Derivar $r^2E_r=\kappa r^5$ da un 5, y no hay otro factor 2.
3. Es el doble de lo correcto y además lleva un $\pi$, que no sale de ninguna derivada.
4. Es la carga encerrada, $4\pi\kappa\epsilon_0r^5$, dividida entre $r^3$. La densidad en un punto sale de derivar, no de dividir la carga total.

# solución
Conocemos el campo en todo punto y queremos la carga que lo produce. Eso lo da la ley de Gauss en forma diferencial:

$$\nabla\cdot\mathbf E=\frac{\rho}{\epsilon_0}$$

**La divergencia.** El campo solo tiene componente radial, $E_r=\kappa r^3$. En coordenadas esféricas su divergencia es

$$\nabla\cdot\mathbf E=\frac1{r^2}\,\frac{\dd}{\dd r}\left(r^2E_r\right)$$

Dentro de la derivada queda $r^2\cdot\kappa r^3=\kappa r^5$, y su derivada es $5\kappa r^4$:

$$\nabla\cdot\mathbf E=\frac{5\kappa r^4}{r^2}=5\kappa r^2$$

**La densidad.** Multiplicamos por $\epsilon_0$:

$$\rho=\epsilon_0\,\nabla\cdot\mathbf E=5\kappa\epsilon_0r^2$$

**Comprobación.** La carga dentro de una esfera de radio $r$ es

$$Q=\int_0^r5\kappa\epsilon_0r'^2\,4\pi r'^2\dd r'=4\pi\kappa\epsilon_0r^5$$

y $Q/(4\pi\epsilon_0r^2)=\kappa r^3$, el campo del enunciado.

**Error común.** Derivar solo $\kappa r^3$, sin el factor $r^2$, da $3\kappa\epsilon_0r^2$. En coordenadas esféricas el área de la esfera también crece con $r$.
