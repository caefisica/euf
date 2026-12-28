---
title: Un campo vectorial que pueda ser magnético
topics: [magnetostatica, maxwell]
paper: false
---
# pt
Considere um campo vetorial dado por $\mathbf G(x,y)=a\sen(bx)\,\hat{\mathbf x}+cy\cos(bx)\,\hat{\mathbf y}$, onde $a$, $b$ e $c$ são constantes. Qual a relação entre as constantes para que $\mathbf G$ possa representar um campo magnético?

- [x] $c=-ab$
- [ ] $b=ac$
- [ ] $a=-bc$
- [ ] $b=-2c$
- [ ] $b=2ac$

# es
Considera un campo vectorial dado por $\mathbf G(x,y)=a\sen(bx)\,\hat{\mathbf x}+cy\cos(bx)\,\hat{\mathbf y}$, donde $a$, $b$ y $c$ son constantes. ¿Qué relación debe haber entre las constantes para que $\mathbf G$ pueda representar un campo magnético?

# pistas
1. ¿Qué ecuación de Maxwell cumple todo campo magnético, sin importar qué corrientes lo crean?
2. No hay monopolos magnéticos: exige $\nabla\cdot\mathbf G=0$ en todo punto.

# solución
Todo campo magnético cumple $\nabla\cdot\mathbf B=0$, porque no existen cargas magnéticas. $\mathbf G$ tiene que cumplir lo mismo en todos los puntos.

**La divergencia.** Derivamos cada componente respecto de su propia coordenada:

$$\frac{\partial G_x}{\partial x}=\frac{\partial}{\partial x}\bigl[a\sen(bx)\bigr]=ab\cos(bx)$$

$$\frac{\partial G_y}{\partial y}=\frac{\partial}{\partial y}\bigl[cy\cos(bx)\bigr]=c\cos(bx)$$

La suma es

$$\nabla\cdot\mathbf G=(c+ab)\cos(bx)$$

**La condición.** $\cos(bx)$ no es cero en todos los puntos. Para que la divergencia lo sea, el paréntesis debe anularse:

$$c=-ab$$

El rotacional no pone ninguna condición: si no es cero, solo indica qué corriente hace falta para crear ese campo.

**Comprobación.** $a$ y $c\,y$ tienen las mismas unidades, y $b$ es el inverso de una longitud. Entonces $c$ tiene las unidades de $ab$. Esto descarta las demás opciones sin derivar nada.
