---
title: Operadores que conmutan y que anticonmutan
topics: [oscilador, identicas]
---

# pt

Seja o seguinte hamiltoniano representativo de um sistema físico:

$$\hat H=\hbar w_0\big(\hat a^\dagger\hat a+1/2\big).$$

Os autoestados deste hamiltoniano são denominados $|n\rangle$, são não-degenerados e satisfazem $\hat N|n\rangle=n|n\rangle$, onde $n$ é um número inteiro e $\hat N\equiv\hat a^\dagger\hat a$.

(a) Assuma que os operadores $\hat a$ e $\hat a^\dagger$ obedecem à relação de comutação $[\hat a,\hat a^\dagger]=1$. Mostre que os estados $\hat a|n\rangle$ e $\hat a^\dagger|n\rangle$ são autoestados de $\hat N$, usando as relações de comutação. Determine os autovalores correspondentes a estes estados, $n'$ e $n''$, respectivamente.

(b) Dado que todos os estados $|n\rangle$ são não degenerados, determine a constante de proporcionalidade entre os estados $\hat a|n\rangle$ e os estados $|n'\rangle$ encontrados no item (a). Dica: lembre que todos os estados são normalizados. Assuma que o valor esperado do hamiltoniano em qualquer de seus autoestados seja positivo, $\langle H\rangle\ge0$, e que $\hat a|0\rangle=0$. O que se pode concluir sobre o número de estados $|n\rangle$: ele é finito ou infinito?

(c) Assuma agora que os operadores $\hat a$ e $\hat a^\dagger$ obedecem à relação de anticomutação $\{\hat a,\hat a^\dagger\}=\hat a\hat a^\dagger+\hat a^\dagger\hat a=1$. Mostre que os estados $\hat a|n\rangle$ e $\hat a^\dagger|n\rangle$ são autoestados de $\hat N$, usando as relações de anticomutação, e determine os autovalores $n'$ e $n''$ correspondentes a estes estados. Dado que todos os estados $|n\rangle$ são não degenerados, determine a constante de proporcionalidade entre os estados $\hat a|n\rangle$ e esses estados $|n'\rangle$. Dica: lembre que todos os estados são normalizados.

(d) Assumindo, como no item (c), que os operadores $\hat a$ e $\hat a^\dagger$ obedecem à relação de anticomutação, que o valor esperado do hamiltoniano em qualquer de seus autoestados seja positivo, $\langle H\rangle\ge0$, e que $\hat a|0\rangle=0$, isto implica que o número de estados $|n\rangle$ é finito. Quais são estes únicos estados $|n\rangle$ não nulos neste caso?

# es

Sea el siguiente hamiltoniano, que representa un sistema físico:

$$\hat H=\hbar w_0\big(\hat a^\dagger\hat a+1/2\big).$$

Los autoestados de este hamiltoniano se llaman $|n\rangle$, son no degenerados y cumplen $\hat N|n\rangle=n|n\rangle$, donde $n$ es un número entero y $\hat N\equiv\hat a^\dagger\hat a$.

(a) Supón que los operadores $\hat a$ y $\hat a^\dagger$ obedecen la relación de conmutación $[\hat a,\hat a^\dagger]=1$. Muestra que los estados $\hat a|n\rangle$ y $\hat a^\dagger|n\rangle$ son autoestados de $\hat N$, con las relaciones de conmutación. Determina los autovalores que corresponden a estos estados, $n'$ y $n''$, respectivamente.

(b) Dado que todos los estados $|n\rangle$ son no degenerados, determina la constante de proporcionalidad entre los estados $\hat a|n\rangle$ y los estados $|n'\rangle$ hallados en (a). Sugerencia: recuerda que todos los estados están normalizados. Supón que el valor esperado del hamiltoniano en cualquiera de sus autoestados es positivo, $\langle H\rangle\ge0$, y que $\hat a|0\rangle=0$. ¿Qué se puede concluir sobre el número de estados $|n\rangle$: es finito o infinito?

(c) Supón ahora que los operadores $\hat a$ y $\hat a^\dagger$ obedecen la relación de anticonmutación $\{\hat a,\hat a^\dagger\}=\hat a\hat a^\dagger+\hat a^\dagger\hat a=1$. Muestra que los estados $\hat a|n\rangle$ y $\hat a^\dagger|n\rangle$ son autoestados de $\hat N$, con las relaciones de anticonmutación, y determina los autovalores $n'$ y $n''$ que corresponden a estos estados. Dado que todos los estados $|n\rangle$ son no degenerados, determina la constante de proporcionalidad entre los estados $\hat a|n\rangle$ y esos estados $|n'\rangle$. Sugerencia: recuerda que todos los estados están normalizados.

(d) Si se supone, como en (c), que los operadores $\hat a$ y $\hat a^\dagger$ obedecen la relación de anticonmutación, que el valor esperado del hamiltoniano en cualquiera de sus autoestados es positivo, $\langle H\rangle\ge0$, y que $\hat a|0\rangle=0$, el número de estados $|n\rangle$ es finito. ¿Cuáles son los únicos estados $|n\rangle$ no nulos en este caso?

# pistas

(a) Aplica $\hat N$ a $\hat a|n\rangle$ y cambia el orden con $\hat a^\dagger\hat a=\hat a\hat a^\dagger-1$.

(b) Calcula la norma de $\hat a|n\rangle$, que es $\langle n|\hat a^\dagger\hat a|n\rangle$. Luego mira si $\hat a^\dagger|n\rangle$ puede ser nulo.

(c) Es el mismo cálculo, con $\hat a^\dagger\hat a=1-\hat a\hat a^\dagger$.

(d) Las normas de $\hat a|n\rangle$ y de $\hat a^\dagger|n\rangle$ no pueden ser negativas.

# resultados

(a) $n'=n-1$ y $n''=n+1$. Tu respuesta debe llegar a:

- $\hat N\hat a|n\rangle=(n-1)\,\hat a|n\rangle$
- $\hat N\hat a^\dagger|n\rangle=(n+1)\,\hat a^\dagger|n\rangle$

(b) $\hat a|n\rangle=\sqrt n\,|n-1\rangle$, salvo una fase. El número de estados es infinito: $n=0,1,2,\ldots$

(c) $n'=n''=1-n$ y $\hat a|n\rangle=\sqrt n\,|1-n\rangle$, salvo una fase. Tu respuesta debe llegar a:

- $\hat N\hat a|n\rangle=(1-n)\,\hat a|n\rangle$
- $\hat N\hat a^\dagger|n\rangle=(1-n)\,\hat a^\dagger|n\rangle$

(d) $|0\rangle$ y $|1\rangle$

# solución

(a) **Estado $\hat a|n\rangle$.** Con $\hat a^\dagger\hat a=\hat a\hat a^\dagger-1$:

$$\hat N\hat a=(\hat a\hat a^\dagger-1)\hat a=\hat a(\hat N-1)$$

$$\hat N\hat a|n\rangle=(n-1)\,\hat a|n\rangle$$

**Estado $\hat a^\dagger|n\rangle$.** Con $\hat a\hat a^\dagger=\hat a^\dagger\hat a+1$:

$$\hat N\hat a^\dagger=\hat a^\dagger(\hat a\hat a^\dagger)=\hat a^\dagger(\hat N+1)$$

$$\hat N\hat a^\dagger|n\rangle=(n+1)\,\hat a^\dagger|n\rangle$$

Los autovalores son $n'=n-1$ y $n''=n+1$.

(b) **Constante.** Como no hay degeneración, $\hat a|n\rangle=c\,|n-1\rangle$. Se toma la norma:

$$|c|^2=\langle n|\hat a^\dagger\hat a|n\rangle=n$$

Con la fase elegida para que $c$ sea real y positiva:

$$\hat a|n\rangle=\sqrt n\,|n-1\rangle$$

**Hacia abajo.** $n=|c|^2\ge0$. Al aplicar $\hat a$ varias veces, $n$ baja de uno en uno hasta $|0\rangle$, donde $\hat a|0\rangle=0$ detiene la serie.

**Hacia arriba.** La norma de $\hat a^\dagger|n\rangle$ es:

$$\langle n|\hat a\hat a^\dagger|n\rangle=\langle n|\hat N+1|n\rangle=n+1$$

Nunca es cero, así que siempre hay un estado siguiente. El número de estados es infinito.

(c) **Estado $\hat a|n\rangle$.** Con $\hat a^\dagger\hat a=1-\hat a\hat a^\dagger$:

$$\hat N\hat a=(1-\hat a\hat a^\dagger)\hat a=\hat a(1-\hat N)$$

$$\hat N\hat a|n\rangle=(1-n)\,\hat a|n\rangle$$

**Estado $\hat a^\dagger|n\rangle$.** Con $\hat a\hat a^\dagger=1-\hat a^\dagger\hat a$:

$$\hat N\hat a^\dagger=\hat a^\dagger(\hat a\hat a^\dagger)=\hat a^\dagger(1-\hat N)$$

$$\hat N\hat a^\dagger|n\rangle=(1-n)\,\hat a^\dagger|n\rangle$$

Los dos autovalores son $n'=n''=1-n$.

**Constante.** La norma de $\hat a|n\rangle$ sigue siendo $\langle n|\hat N|n\rangle=n$:

$$\hat a|n\rangle=\sqrt n\,|1-n\rangle$$

(d) **Normas.** La de $\hat a|n\rangle$ es $n$, así que $n\ge0$. La de $\hat a^\dagger|n\rangle$ es:

$$\langle n|\hat a\hat a^\dagger|n\rangle=\langle n|1-\hat N|n\rangle=1-n\ge0$$

Entonces $0\le n\le1$. Como $n$ es entero, solo existen $|0\rangle$ y $|1\rangle$:

$$\hat a|1\rangle=|0\rangle,\qquad\hat a^\dagger|0\rangle=|1\rangle$$

$$\hat a|0\rangle=0,\qquad\hat a^\dagger|1\rangle=0$$

Es el principio de exclusión de Pauli: un estado de fermiones está vacío o tiene una sola partícula. Con conmutadores son bosones, sin límite de ocupación.
