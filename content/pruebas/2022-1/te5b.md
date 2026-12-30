---
title: Dos osciladores que interactúan, probabilidad del estado fundamental
topics: [ensembles]
paper: false
---
# pt
Considere um sistema formado por dois osciladores harmônicos (quânticos) 1 e 2 interagentes e de mesma frequência natural $\omega$, caracterizados por números quânticos $n_1$ e $n_2$, respectivamente, ambos em contato com um mesmo reservatório térmico de temperatura $T$. A energia do sistema vale $\hbar\omega(n_1+n_2)$ se $n_1\ne n_2$ e $\hbar\omega(n_1+n_2)+\Delta$ se $n_1=n_2$, sendo $\Delta>0$ uma constante. Assinale a alternativa que contém a expressão correta para a probabilidade de o sistema ocupar o estado fundamental, supondo o regime de baixas temperaturas $[\beta=(\kB T)^{-1}\gg1]$.

- [x] $\dfrac{e^{-\beta\Delta}}{e^{-\beta\Delta}+2e^{-\beta\hbar\omega}}$
- [ ] $\dfrac{e^{-\beta\Delta}}{e^{-\beta\Delta}+e^{-\beta\hbar\omega}}$
- [ ] $\dfrac{1}{e^{-\beta\Delta}+2e^{-\beta\hbar\omega}}$
- [ ] $\dfrac{1}{e^{-\beta\Delta}+e^{-\beta\hbar\omega}}$
- [ ] $\dfrac{2e^{-\beta\hbar\omega}}{e^{-\beta\Delta}+2e^{-\beta\hbar\omega}}$

# es
Considera un sistema formado por dos osciladores armónicos (cuánticos) 1 y 2 que interactúan y tienen la misma frecuencia natural $\omega$. Sus números cuánticos son $n_1$ y $n_2$, respectivamente, y ambos están en contacto con un mismo reservorio térmico de temperatura $T$. La energía del sistema vale $\hbar\omega(n_1+n_2)$ si $n_1\ne n_2$ y $\hbar\omega(n_1+n_2)+\Delta$ si $n_1=n_2$, donde $\Delta>0$ es una constante. Marca la alternativa que contiene la expresión correcta para la probabilidad de que el sistema ocupe el estado fundamental, en el régimen de bajas temperaturas $[\beta=(\kB T)^{-1}\gg1]$.

# pistas
1. A baja temperatura solo cuentan los estados de menor energía. Haz una lista de los pares $(n_1,n_2)$ más bajos.
2. ¿Cuánto vale la energía de $(0,0)$? Ahí $n_1=n_2$.
3. ¿Cuántos estados tienen $n_1+n_2=1$?

# errores

1. Cuenta un solo estado de energía $\hbar\omega$. Hay dos, $(1,0)$ y $(0,1)$.
2. Toma como cero la energía de $(0,0)$, que es $\Delta$. El numerador debe ser $e^{-\beta\Delta}$, el mismo término que aparece en $Z$.
3. Tiene dos errores: toma como cero la energía de $(0,0)$, que es $\Delta$, y cuenta un solo estado de energía $\hbar\omega$, cuando hay dos.
4. Es la probabilidad de estar en $(1,0)$ o en $(0,1)$. Se pide la de $(0,0)$.

# solución
La función de partición es la suma de los factores de Boltzmann $e^{-\beta E}$ de todos los estados. Cada par $(n_1,n_2)$ es un estado, con $n_1,n_2=0,1,2,\ldots$ A baja temperatura solo pesan los de menor energía, así que se empieza por ellos.

**Los estados más bajos.** La energía es $\hbar\omega(n_1+n_2)$, y se suma $\Delta$ solo cuando $n_1=n_2$:

| $(n_1,n_2)$ | Energía |
| --- | --- |
| $(0,0)$ | $\Delta$ |
| $(1,0)$ y $(0,1)$ | $\hbar\omega$ |
| $(2,0)$ y $(0,2)$ | $2\hbar\omega$ |
| $(1,1)$ | $2\hbar\omega+\Delta$ |

**Qué términos quedan.** La suma empieza así:

$$Z=e^{-\beta\Delta}+2e^{-\beta\hbar\omega}+2e^{-2\beta\hbar\omega}\allowbreak+e^{-\beta(2\hbar\omega+\Delta)}+\cdots$$

Con $\beta\hbar\omega\gg1$, el tercer término es $e^{-\beta\hbar\omega}$ veces el segundo, es decir, mucho menor. El cuarto es menor todavía. Se conservan los dos primeros:

$$Z(T)\approx e^{-\beta\Delta}+2e^{-\beta\hbar\omega}$$

**La probabilidad.** El estado fundamental es $(0,0)$, con energía $\Delta$. En equilibrio con un reservorio, la probabilidad de un estado es su factor de Boltzmann dividido entre $Z$:

$$P_0=\frac{e^{-\beta\Delta}}{Z}=\frac{e^{-\beta\Delta}}{e^{-\beta\Delta}+2e^{-\beta\hbar\omega}}$$

**Comprobación.** Al dividir arriba y abajo entre $e^{-\beta\Delta}$ queda $P_0=\left[1+2e^{-\beta(\hbar\omega-\Delta)}\right]^{-1}$, que tiende a 1 cuando $T\to0$, si $\Delta<\hbar\omega$.

**Error común.** Poner 1 en el numerador. La energía de $(0,0)$ no es cero, es $\Delta$.

**Un detalle del enunciado.** $\beta$ tiene unidades, así que "baja temperatura" quiere decir $\beta\hbar\omega\gg1$. Además, $(0,0)$ es el estado fundamental solo si $\Delta<\hbar\omega$, algo que el enunciado no dice.
