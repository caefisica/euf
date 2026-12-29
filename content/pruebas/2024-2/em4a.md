---
title: Densidad de carga de un campo radial que crece como r²
topics: [electrostatica, maxwell]
paper: true
---
# pt
Em uma determinada região do espaço o campo elétrico é dado, em coordenadas esféricas, por $\mathbf E=\kappa r^2\hat r$, onde $\kappa$ é uma constante. Qual é a densidade de carga $\rho$ na região?

- [x] $\rho=4\kappa\epsilon_0r$
- [ ] $\rho=2\pi\kappa\epsilon_0r$
- [ ] $\rho=4\pi\kappa\epsilon_0r$
- [ ] $\rho=\kappa\epsilon_0r$
- [ ] $\rho=\pi\kappa\epsilon_0r$

# es
En cierta región del espacio el campo eléctrico está dado, en coordenadas esféricas, por $\mathbf E=\kappa r^2\hat r$, donde $\kappa$ es una constante. ¿Cuál es la densidad de carga $\rho$ en esa región?

# pistas
1. Conoces el campo en toda una región y buscas la densidad en cada punto. Usa la ley de Gauss en forma diferencial.
2. Para un campo radial, $\nabla\cdot\mathbf E=\dfrac{1}{r^2}\,\dfrac{\dd}{\dd r}\left(r^2E_r\right)$.

# errores

1. Deriva solo $\kappa r^2$, que da $2\kappa r$, y agrega un $\pi$. La divergencia es una derivada y no trae ningún $\pi$.
2. Agrega un $\pi$, quizá por el $4\pi$ del área de la esfera. En la divergencia ese factor se cancela.
3. Divide el campo entre $r$ sin derivar. Falta el 4 que sale de derivar $r^2E_r=\kappa r^4$.
4. Falta el 4 que sale de derivar $r^2E_r=\kappa r^4$, y sobra el $\pi$.

# solución
Conocemos el campo en todo punto y queremos la carga que lo produce. Eso lo da la ley de Gauss en forma diferencial:

$$\nabla\cdot\mathbf E=\frac{\rho}{\epsilon_0}$$

**La divergencia.** El campo solo tiene componente radial, $E_r=\kappa r^2$. En coordenadas esféricas su divergencia es

$$\nabla\cdot\mathbf E=\frac1{r^2}\,\frac{\dd}{\dd r}\left(r^2E_r\right)$$

Dentro de la derivada queda $r^2\cdot\kappa r^2=\kappa r^4$, y su derivada es $4\kappa r^3$:

$$\nabla\cdot\mathbf E=\frac{4\kappa r^3}{r^2}=4\kappa r$$

**La densidad.** Multiplicamos por $\epsilon_0$:

$$\rho=\epsilon_0\,\nabla\cdot\mathbf E=4\kappa\epsilon_0r$$

**Comprobación.** La carga dentro de una esfera de radio $r$ es

$$Q=\int_0^r4\kappa\epsilon_0r'\,4\pi r'^2\dd r'=4\pi\kappa\epsilon_0r^4$$

y $Q/(4\pi\epsilon_0r^2)=\kappa r^2$, el campo del enunciado.

**Error común.** Derivar solo $\kappa r^2$, sin el factor $r^2$, da $2\kappa\epsilon_0r$. En coordenadas esféricas el área de la esfera también crece con $r$.
