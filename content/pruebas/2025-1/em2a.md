---
title: Un campo vectorial que pueda ser magnético
topics: [magnetostatica, maxwell]
paper: false
---
# pt
Considere um campo vetorial dado por $\mathbf G(x,y)=a\cos(bx)\,\hat{\mathbf x}+cy\sen(bx)\,\hat{\mathbf y}$, onde $a$, $b$ e $c$ são constantes. Qual a relação entre as constantes para que $\mathbf G$ possa representar um campo magnético?

- [x] $c=ab$
- [ ] $b=-ac$
- [ ] $a=bc$
- [ ] $b=-2c$
- [ ] $b=2ac$

# es
Considera un campo vectorial dado por $\mathbf G(x,y)=a\cos(bx)\,\hat{\mathbf x}+cy\sen(bx)\,\hat{\mathbf y}$, donde $a$, $b$ y $c$ son constantes. ¿Qué relación debe haber entre las constantes para que $\mathbf G$ pueda representar un campo magnético?

# pistas
1. ¿Qué ecuación de Maxwell cumple todo campo magnético, sin importar qué corrientes lo crean?
2. No hay monopolos magnéticos: exige $\nabla\cdot\mathbf G=0$ en todo punto.

# errores

1. Intercambia $b$ y $c$, y además cambia el signo. Al derivar $a\cos(bx)$ aparece $-ab\sen(bx)$, y $c$ debe cancelarlo.
2. Intercambia $a$ y $c$. La derivada de $\cos(bx)$ multiplica por $b$, así que el producto es $ab$, no $bc$.
3. No contiene $a$. Si $a$ se duplica, la derivada de $G_x$ se duplica, y $c$ también tiene que duplicarse.
4. Intercambia $b$ y $c$, y agrega un 2 que no aparece en ninguna de las dos derivadas.

# solución
Todo campo magnético cumple $\nabla\cdot\mathbf B=0$, porque no existen cargas magnéticas. $\mathbf G$ tiene que cumplir lo mismo en todos los puntos.

**La divergencia.** Derivamos cada componente respecto de su propia coordenada:

$$\frac{\partial G_x}{\partial x}=\frac{\partial}{\partial x}\bigl[a\cos(bx)\bigr]=-ab\sen(bx)$$

$$\frac{\partial G_y}{\partial y}=\frac{\partial}{\partial y}\bigl[cy\sen(bx)\bigr]=c\sen(bx)$$

La suma es

$$\nabla\cdot\mathbf G=(c-ab)\sen(bx)$$

**La condición.** $\sen(bx)$ no es cero en todos los puntos. Para que la divergencia lo sea, el paréntesis debe anularse:

$$c=ab$$

El rotacional no pone ninguna condición: si no es cero, solo indica qué corriente hace falta para crear ese campo.

**Comprobación.** $a$ y $c\,y$ tienen las mismas unidades, y $b$ es el inverso de una longitud. Entonces $c$ tiene las unidades de $ab$. Esto descarta las demás opciones sin derivar nada.
