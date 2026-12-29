---
title: Probabilidad de medir una energía baja
topics: [formalismo, potenciales-1d]
paper: false
---
# pt
Uma partícula de massa $m$ move-se em uma dimensão sob a ação de um potencial $V(x)$. Esse potencial é do tipo caixa, sendo zero no intervalo $-a/2\le x\le a/2$ e infinito fora dele:

$$V(x)=\begin{cases}0,&-a/2\le x\le a/2\\\infty,&|x|>a/2\end{cases}$$

Aqui, $x$ é a posição da partícula. Denotando por $H$ o hamiltoniano do sistema, por $E_n$ os possíveis autovalores de energia e por $\ket{n}$ os respectivos autovetores, temos que $H\ket{n}=E_n\ket{n}$, com $E_n=n^2\pi^2\hbar^2/2m^2a^2$. Supondo que o vetor de estado normalizado dessa partícula no instante $t=0$ é

$$\ket{\psi(0)}=c_1\ket{1}+c_2\ket{2}+c_3\ket{3}+c_4\ket{4},$$

em que $c_n$ são constantes, qual é a probabilidade de obter um valor menor que $6\pi^2\hbar^2/m^2a^2$ em uma medida da energia da partícula nesse instante?

- [x] $1-|c_4|^2$
- [ ] $1-|c_4|^2-|c_3|^2$
- [ ] $1-|c_4|^2-|c_3|^2-|c_2|^2$
- [ ] $1$
- [ ] $0$

# es
Una partícula de masa $m$ se mueve en una dimensión bajo la acción de un potencial $V(x)$. Ese potencial es de tipo caja: vale cero en el intervalo $-a/2\le x\le a/2$ e infinito fuera de él:

$$V(x)=\begin{cases}0,&-a/2\le x\le a/2\\\infty,&|x|>a/2\end{cases}$$

Aquí, $x$ es la posición de la partícula. Llamamos $H$ al hamiltoniano del sistema, $E_n$ a los posibles autovalores de energía y $\ket{n}$ a los respectivos autovectores, de modo que $H\ket{n}=E_n\ket{n}$, con $E_n=n^2\pi^2\hbar^2/2m^2a^2$. Si el vector de estado normalizado de la partícula en el instante $t=0$ es

$$\ket{\psi(0)}=c_1\ket{1}+c_2\ket{2}+c_3\ket{3}+c_4\ket{4},$$

donde los $c_n$ son constantes, ¿cuál es la probabilidad de obtener un valor menor que $6\pi^2\hbar^2/m^2a^2$ al medir la energía de la partícula en ese instante?

# pistas
1. Compara $E_n$ con el límite: ¿para qué valores de $n$ se cumple $n^2/2< 6$?
2. La probabilidad de obtener $E_n$ es $|c_n|^2$, y todas suman 1.

# errores

1. Deja fuera $n=3$, pero su energía también cuenta: $\frac92=4{,}5$ es menor que 6.
2. Solo cuenta $n=1$. Las energías de $n=2$ y $n=3$, con factores $2$ y $4{,}5$, también son menores que 6.
3. Incluye $n=4$, cuya energía tiene el factor $\frac{16}2=8$, mayor que 6.
4. Los estados $n=1$, $2$ y $3$ tienen energías menores que el límite, así que la probabilidad no es cero.

# solución
Al medir la energía solo se obtienen los valores $E_n$. Comparamos cada uno con el límite, $E_n<6\pi^2\hbar^2/m^2a^2$. El factor $\pi^2\hbar^2/m^2a^2$ está en los dos lados y se cancela:

$$\frac{n^2}{2}< 6\quad\Rightarrow\quad n^2< 12\quad\Rightarrow\quad n=1,2,3$$

La probabilidad de medir $E_n$ es $|c_n|^2$. Como el estado está normalizado, $|c_1|^2+|c_2|^2+|c_3|^2+|c_4|^2=1$, y entonces

$$P=|c_1|^2+|c_2|^2+|c_3|^2=1-|c_4|^2$$

**Un detalle del enunciado.** La energía correcta del pozo es $E_n=n^2\pi^2\hbar^2/(2ma^2)$, con $m$ y no $m^2$. El límite tiene la misma errata, así que la comparación no cambia.
