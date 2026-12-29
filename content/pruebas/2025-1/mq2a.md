---
title: Probabilidad en una parte del pozo infinito
topics: [potenciales-1d]
paper: true
---
# pt
Uma partícula de massa $m$ está confinada em um poço de potencial infinito unidimensional com fronteiras em $x=0$ e $x=L$. A equação de Schrödinger independente do tempo dentro do poço é

$$-\frac{\hbar^2}{2m}\frac{d^2\psi(x)}{dx^2}=E\psi(x),$$

com as condições de contorno $\psi(0)=\psi(L)=0$ para a autofunção de energia $\psi(x)$ com energia $E$. Supondo que a partícula esteja no estado fundamental, assinale a alternativa que contém a probabilidade de encontrá-la na região $0\le x\le L/4$. Dica: consulte o formulário.

- [x] $1/4-1/(2\pi)$
- [ ] $1/4+1/(2\pi)$
- [ ] $-1/4+1/(2\pi)$
- [ ] $-1/4-1/(2\pi)$
- [ ] $1/2$

# es
Una partícula de masa $m$ está confinada en un pozo de potencial infinito unidimensional con fronteras en $x=0$ y $x=L$. La ecuación de Schrödinger independiente del tiempo dentro del pozo es

$$-\frac{\hbar^2}{2m}\frac{d^2\psi(x)}{dx^2}=E\psi(x),$$

con las condiciones de contorno $\psi(0)=\psi(L)=0$ para la autofunción de energía $\psi(x)$ con energía $E$. Supón que la partícula está en el estado fundamental y marca la alternativa que contiene la probabilidad de encontrarla en la región $0\le x\le L/4$. Pista del examen: consulta el formulario.

# pistas
1. El estado fundamental es medio período de seno: $\psi(x)=\sqrt{2/L}\sen(\pi x/L)$.
2. Antes de integrar, estima. La densidad es mayor en el centro del pozo. ¿La probabilidad queda por encima o por debajo de $1/4$?
3. $\sen^2\theta=\frac12(1-\cos2\theta)$.

# errores

1. Vale $0{,}41$, más de $\frac14$. Junto a la pared la densidad es baja, así que el primer cuarto debe tener menos de $\frac14$.
2. Vale $-0{,}09$, y una probabilidad no puede ser negativa. Es el resultado correcto con el signo cambiado.
3. Vale $-0{,}41$, y una probabilidad no puede ser negativa.
4. Es la probabilidad de encontrarla en toda la mitad izquierda, $0\le x\le L/2$. La región pedida es más pequeña.

# solución
La probabilidad de estar en una región es la integral de $|\psi|^2$ en ella.

**Estado fundamental.** Las soluciones que se anulan en $0$ y en $L$ son senos con un número entero de medias ondas. La de menor energía tiene una sola, y normalizada es

$$\psi(x)=\sqrt{\frac2L}\,\sen\frac{\pi x}{L}$$

**Integral.** La probabilidad de estar entre $0$ y $b$ es

$$P=\frac2L\int_0^b\sen^2\frac{\pi x}{L}\,\dd x$$

Usamos $\sen^2\theta=\frac12(1-\cos2\theta)$:

$$P=\frac1L\int_0^b\left(1-\cos\frac{2\pi x}{L}\right)\dd x$$

La primitiva del coseno es $\frac{L}{2\pi}\sen\frac{2\pi x}{L}$, que vale cero en $x=0$:

$$P=\frac bL-\frac{1}{2\pi}\sen\frac{2\pi b}{L}$$

**Región pedida.** Con $b=L/4$, $\sen(\pi/2)=1$ y

$$P=\frac14-\frac1{2\pi}\approx0{,}09$$

**Sin integrar.** La densidad se concentra en el centro, así que el primer cuarto tiene menos de $1/4$. De las alternativas, solo una es positiva y menor que $1/4$.
