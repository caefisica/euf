---
title: Estado después de medir una energía degenerada
topics: [formalismo]
paper: true
---
# pt
Suponha que o operador Hamiltoniano de um certo sistema quântico, quando expresso na sua base ortonormal, tenha o seguinte comportamento:

$$\begin{aligned}\hat H\ket1&=E_o\ket1\\\hat H\ket2&=E_o\ket2\\\hat H\ket3&=2E_o\ket3\\\hat H\ket4&=4E_o\ket4.\end{aligned}$$

Supondo que esse sistema possa ser preparado no estado

$$\ket\psi=\frac{1}{\sqrt6}\ket1+\frac{1}{\sqrt2}\ket2+\frac12\ket3+\frac{1}{\sqrt{12}}\ket4,$$

se uma medida da energia for feita e encontrar o valor $E_o$, qual será o estado do sistema imediatamente após a medida?

- [x] $\dfrac12\ket1+\dfrac{\sqrt3}{2}\ket2$
- [ ] $\dfrac{1}{\sqrt2}\ket1+\dfrac{1}{\sqrt2}\ket2$
- [ ] $\dfrac{1}{\sqrt2}\ket1-\dfrac{1}{\sqrt2}\ket2$
- [ ] $\dfrac{3}{\sqrt2}\ket1-\dfrac12\ket2$
- [ ] $\dfrac{\sqrt3}{2}\ket1+\dfrac12\ket2$

# es
Supón que el operador hamiltoniano de cierto sistema cuántico, expresado en su base ortonormal, actúa así:

$$\begin{aligned}\hat H\ket1&=E_o\ket1\\\hat H\ket2&=E_o\ket2\\\hat H\ket3&=2E_o\ket3\\\hat H\ket4&=4E_o\ket4.\end{aligned}$$

Supón que ese sistema se puede preparar en el estado

$$\ket\psi=\frac{1}{\sqrt6}\ket1+\frac{1}{\sqrt2}\ket2+\frac12\ket3+\frac{1}{\sqrt{12}}\ket4.$$

Si se mide la energía y se encuentra el valor $E_o$, ¿cuál será el estado del sistema inmediatamente después de la medida?

# pistas
1. ¿Qué estados de la base tienen energía $E_o$?
2. La medida proyecta el estado sobre el subespacio de esa energía. Dentro del subespacio no cambia las proporciones.
3. Al final vuelve a normalizar.

# errores

1. Pone coeficientes iguales. La medida no distingue $\ket1$ de $\ket2$, así que conserva la proporción que tenían, de $1$ a $\sqrt3$.
2. Cambia el signo de $\ket2$ y pone coeficientes iguales. La medida conserva la proporción y la fase que tenían.
3. No está normalizado: $\frac92+\frac14$ no es $1$. Además, cambia el signo de $\ket2$.
4. Intercambia los coeficientes. En el estado inicial $\ket2$ pesa más que $\ket1$, y después de medir sigue siendo así.

# solución
**Paso 1: qué estados tienen energía $E_o$.** La lista del enunciado muestra dos: $\ket1$ y $\ket2$. El nivel $E_o$ es degenerado.

**Paso 2: proyectar.** Al medir la energía y obtener $E_o$, el estado se proyecta sobre el subespacio de esa energía. El proyector es $\hat P=\ket1\bra1+\ket2\bra2$. Borra $\ket3$ y $\ket4$ y deja lo demás como estaba:

$$\hat P\ket\psi=\frac{1}{\sqrt6}\ket1+\frac{1}{\sqrt2}\ket2$$

**Paso 3: normalizar.** La norma al cuadrado de esa parte es la probabilidad de obtener $E_o$:

$$P(E_o)=\frac16+\frac12=\frac16+\frac36=\frac23$$

El estado después de la medida es $\hat P\ket\psi/\sqrt{P(E_o)}$. Dividir entre $\sqrt{2/3}$ es multiplicar por $\sqrt{3/2}$:

$$\sqrt{\frac32}\cdot\frac{1}{\sqrt6}=\sqrt{\frac{3}{12}}=\frac12$$

$$\sqrt{\frac32}\cdot\frac{1}{\sqrt2}=\sqrt{\frac34}=\frac{\sqrt3}{2}$$

El estado final es

$$\ket{\psi'}=\frac12\ket1+\frac{\sqrt3}{2}\ket2$$

**Comprobación.** Está normalizado: $\frac14+\frac34=1$. La razón entre el segundo coeficiente y el primero es $\sqrt3$, igual que en el estado original, donde $\frac{1/\sqrt2}{1/\sqrt6}=\sqrt3$.

**Error común.** Poner coeficientes iguales, $\frac{1}{\sqrt2}$ y $\frac{1}{\sqrt2}$. Medir la energía no distingue $\ket1$ de $\ket2$, así que no cambia la proporción entre ellos.
