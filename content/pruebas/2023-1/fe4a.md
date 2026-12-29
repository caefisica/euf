---
title: Energía total de dos osciladores cuánticos
topics: [ensembles, probabilidad]
paper: false
---
# pt
Considere um sistema formado por dois osciladores harmônicos quânticos, localizados e não interagentes, cada um vibrando com frequência $\omega$, em contato com um reservatório térmico à temperatura $T$ ($\beta=1/\kB T$). A energia de cada oscilador é dada por

$$E_n=\hbar\omega n,\qquad n=0,1,2,\dots.$$

Se $x=e^{-\beta\hbar\omega}$, assinale a alternativa que corresponde à probabilidade de que a energia total (soma das energias dos dois osciladores) seja menor do que $4\hbar\omega$.

Dica: dado que os osciladores são não interagentes, a probabilidade de observar o sistema em uma configuração em que os osciladores harmônicos 1 e 2 são caracterizados pelos números quânticos $n_1$ e $n_2$ é $P_{n_1,n_2}=e^{-\beta(E_{n_1}+E_{n_2})}/\zeta^2$, sendo $\zeta=1+x+x^2+\dots=1/(1-x)$.

- [x] $(1-x)^2(1+2x+3x^2+4x^3)$.
- [ ] $(1-x)^2(1+2x+3x^2)$.
- [ ] $(1-x)^2(1+x+x^2+x^3)$.
- [ ] $5x^4(1-x)^2$.
- [ ] $4x^3(1-x)^2$.

# es
Considera un sistema formado por dos osciladores armónicos cuánticos, localizados y sin interacción entre ellos. Cada uno vibra con frecuencia $\omega$ y el sistema está en contacto con un reservorio térmico a la temperatura $T$ ($\beta=1/\kB T$). La energía de cada oscilador está dada por

$$E_n=\hbar\omega n,\qquad n=0,1,2,\dots.$$

Si $x=e^{-\beta\hbar\omega}$, marca la alternativa que corresponde a la probabilidad de que la energía total (suma de las energías de los dos osciladores) sea menor que $4\hbar\omega$.

Ayuda: como los osciladores no interactúan, la probabilidad de observar el sistema en una configuración en la que los osciladores armónicos 1 y 2 tienen los números cuánticos $n_1$ y $n_2$ es $P_{n_1,n_2}=e^{-\beta(E_{n_1}+E_{n_2})}/\zeta^2$, con $\zeta=1+x+x^2+\dots=1/(1-x)$.

# pistas
1. La probabilidad de una configuración solo depende de la suma $n_1+n_2$.
2. ¿De cuántas maneras puedes repartir una suma dada entre dos osciladores que se distinguen?
3. Suma los casos con total 0, 1, 2 y 3. «Menor que $4\hbar\omega$» no incluye el total 4.

# errores

1. Se detiene en $2\hbar\omega$. Un total de $3\hbar\omega$ también es menor que $4\hbar\omega$, y aporta $4x^3$.
2. Cuenta una sola configuración por cada total. $(1,0)$ y $(0,1)$ son distintas, y un total $k$ tiene $k+1$.
3. Es la probabilidad de que la energía sea exactamente $4\hbar\omega$, no menor.
4. Es la probabilidad de que la energía sea exactamente $3\hbar\omega$. Faltan los totales 0, 1 y 2.

# solución
La energía total es $\hbar\omega(n_1+n_2)$. Que sea menor que $4\hbar\omega$ significa $n_1+n_2\le3$. Se suman las probabilidades de todas las configuraciones con total 0, 1, 2 o 3.

**Probabilidad de una configuración.** Se reemplaza $E_n=\hbar\omega n$ en la fórmula de la ayuda:

$$e^{-\beta(E_{n_1}+E_{n_2})}=e^{-\beta\hbar\omega(n_1+n_2)}=x^{n_1+n_2}$$

Además $1/\zeta=1-x$. Si $k=n_1+n_2$ es el total,

$$P_{n_1,n_2}=\frac{x^{n_1+n_2}}{\zeta^2}=(1-x)^2x^k$$

Solo depende del total, así que falta contar cuántas configuraciones hay con cada $k$.

**Número de configuraciones.** Los osciladores están localizados y se distinguen. Para un total $k$, $n_1$ puede ir de 0 a $k$, y $n_2=k-n_1$ queda fijado: son $k+1$ maneras. Por ejemplo, para $k=2$ son $(0,2)$, $(1,1)$ y $(2,0)$.

| Total $k$ | Maneras | Aporte |
|---|---|---|
| 0 | 1 | $1$ |
| 1 | 2 | $2x$ |
| 2 | 3 | $3x^2$ |
| 3 | 4 | $4x^3$ |

**Suma.** El factor $(1-x)^2$ es común a todas:

$$P=(1-x)^2(1+2x+3x^2+4x^3)$$

**Comprobación.** Con $x=\frac12$ sale $\frac14\left(1+1+\frac34+\frac12\right)=\frac{13}{16}$. Es menor que 1, como debe ser. Con $x\to0$, temperatura muy baja, sale 1: los dos osciladores están en el estado fundamental.

**Error común.** Contar una sola configuración por cada total, que da $1+x+x^2+x^3$. Por ejemplo, $(1,0)$ y $(0,1)$ son configuraciones distintas.
