---
title: Pozo infinito con números cuánticos muy grandes
topics: [atomos]
paper: false
---
# pt
Considere uma partícula de massa $m$ confinada a uma região unidimensional $0\leq x\leq a$ em um poço quadrado com barreiras de altura infinita em $x=0$ e $x=a$. Seja $\Delta E_n=E_{n+1}-E_n>0$ a separação de energia entre níveis consecutivos. Considere também a probabilidade $P_n$ de que a partícula no $n$-ésimo autoestado de energia se encontre no intervalo $a/4\leq x\leq3a/4$, ou seja, na metade central do poço. Em relação à separação de energia relativa $\Delta E_n/E_n$ e a probabilidade $P_n$, é correto afirmar que no limite de valores muito grandes de $n$:

- [x] $\Delta E_n/E_n$ tende para zero e $P_n$ converge para $1/2$.
- [ ] $\Delta E_n/E_n$ diverge e $P_n$ converge para $1/2$.
- [ ] $\Delta E_n/E_n$ diverge e $P_n$ converge para $1$.
- [ ] $\Delta E_n/E_n$ tende para $1$ e $P_n$ converge para zero.
- [ ] $\Delta E_n/E_n$ tende para zero e $P_n$ converge para $1$.

# es
Considera una partícula de masa $m$ confinada en una región unidimensional $0\leq x\leq a$, en un pozo cuadrado con barreras de altura infinita en $x=0$ y $x=a$. Sea $\Delta E_n=E_{n+1}-E_n>0$ la separación de energía entre niveles consecutivos. Considera también la probabilidad $P_n$ de que la partícula en el $n$-ésimo autoestado de energía se encuentre en el intervalo $a/4\leq x\leq3a/4$, es decir, en la mitad central del pozo. Sobre la separación relativa de energía $\Delta E_n/E_n$ y la probabilidad $P_n$, es correcto afirmar que en el límite de valores muy grandes de $n$:

- [x] $\Delta E_n/E_n$ tiende a cero y $P_n$ converge a $1/2$.
- [ ] $\Delta E_n/E_n$ diverge y $P_n$ converge a $1/2$.
- [ ] $\Delta E_n/E_n$ diverge y $P_n$ converge a $1$.
- [ ] $\Delta E_n/E_n$ tiende a $1$ y $P_n$ converge a cero.
- [ ] $\Delta E_n/E_n$ tiende a cero y $P_n$ converge a $1$.

# pistas
1. Con $n$ muy grande, el resultado debe parecerse al de una partícula clásica que rebota entre dos paredes.
2. En este pozo $E_n\propto n^2$. Calcula $(n+1)^2-n^2$ y divide entre $n^2$.
3. $|\psi_n|^2$ oscila entre cero y un máximo. ¿Qué queda cuando las oscilaciones son muy finas?

# errores

1. $P_n$ es correcta, pero la que crece sin límite es $\Delta E_n$. Dividida entre $E_n$ queda $\frac{2n+1}{n^2}$, que tiende a cero.
2. $\frac{\Delta E_n}{E_n}=\frac{2n+1}{n^2}$ tiende a cero. Y con $n$ grande la partícula se reparte por igual en todo el pozo: en la mitad del ancho está la mitad de la probabilidad.
3. $\frac{\Delta E_n}{E_n}=\frac{2n+1}{n^2}$ tiende a cero, no a $1$. Y la probabilidad de la mitad central no puede desaparecer: con $n$ grande se reparte por igual.
4. La primera parte es correcta. Pero con $n$ grande la partícula se reparte por igual en todo el pozo, y a la mitad central le toca $\frac12$.

# solución
**Paso 1: la separación relativa.** Las energías del pozo infinito son

$$E_n=\frac{n^2\pi^2\hbar^2}{2ma^2}$$

En la razón $\Delta E_n/E_n$ el factor $\pi^2\hbar^2/(2ma^2)$ se cancela:

$$\frac{\Delta E_n}{E_n}=\frac{(n+1)^2-n^2}{n^2}=\frac{2n+1}{n^2}=\frac2n+\frac{1}{n^2}$$

Los dos términos tienden a cero cuando $n$ crece.

**Paso 2: la probabilidad en la mitad central.** Las autofunciones son $\psi_n=\sqrt{2/a}\,\sen(n\pi x/a)$, y

$$P_n=\frac2a\int_{a/4}^{3a/4}\sen^2\frac{n\pi x}{a}\,\dd x$$

Usamos $\sen^2s=\frac12(1-\cos2s)$:

$$P_n=\frac1a\int_{a/4}^{3a/4}\left(1-\cos\frac{2n\pi x}{a}\right)\dd x$$

El $1$ aporta $\frac1a\cdot\frac a2=\frac12$. El coseno aporta

$$-\frac{1}{2n\pi}\left[\sen\frac{2n\pi x}{a}\right]_{a/4}^{3a/4}$$

$$=-\frac{1}{2n\pi}\left(\sen\frac{3n\pi}{2}-\sen\frac{n\pi}{2}\right)$$

Los senos están entre $-1$ y $1$, así que ese término no pasa de $\dfrac{1}{n\pi}$ y tiende a cero. Entonces

$$P_n\longrightarrow\frac12$$

La respuesta es que $\Delta E_n/E_n$ tiende a cero y $P_n$ converge a $1/2$.

**Comprobación.** Es lo que pide el principio de correspondencia. Una partícula clásica va y viene entre las paredes con rapidez constante, y pasa la mitad del tiempo en la mitad del pozo. Además su energía puede tomar cualquier valor, como si los niveles estuvieran pegados. Con $n=1$ la fórmula da $P_1=\frac12+\frac1\pi\approx0{,}82$, lejos del caso clásico.

**Error común.** Mirar $\Delta E_n$ en vez de $\Delta E_n/E_n$. La separación sola crece sin límite, como $2n+1$. Lo que se hace pequeño es la separación comparada con la energía.
