---
title: Pares de iones magnéticos acoplados
topics: [ensembles]
---

# pt

Um sistema de $N$ íons magnéticos está em contato com um reservatório térmico a uma temperatura $T$. Seja $\sigma_i$, com $i=1,2,\ldots,N$, a variável que representa a projeção do spin do i-ésimo íon na direção $z$ em unidades apropriadas. A variável $\sigma_i$ pode assumir os valores $+1$ ou $-1$. Considere que $N$ seja um número par. O sistema é descrito pelo Hamiltoniano

$$H=-J\sum_{k=1}^{N/2}\sigma_{2k-1}\sigma_{2k}-\mu_Bh\sum_{i=1}^N\sigma_i.$$

Segundo esse Hamiltoniano, cada íon possui momento magnético $\mu_B$ e está acoplado a um campo magnético externo $h$. Nele, vemos ainda que o primeiro íon só interage com o segundo, o terceiro só com o quarto, e assim sucessivamente, através de um acoplamento $J$.

(a) Calcule a função de partição para o caso $N=2$, ou seja, para um único par de íons. Sugestão: Determine primeiramente as energias associadas a cada um dos microestados $(\sigma_1,\sigma_2)$.

(b) Generalize sua resposta calculando agora a função de partição para um sistema de $N$ íons magnéticos. Ou seja, calcule a função de partição para um sistema contendo $N/2$ pares de íons.

(c) Calcule o momento magnético total médio do sistema de $N$ íons em função dos parâmetros externos $h$ e $T$, e das constantes $J$ e $\mu_B$.

(d) Qual o valor do momento magnético total médio no limite de $h\to0$? Esse sistema pode representar um material ferromagnético? Justifique a sua resposta.

# es

Un sistema de $N$ iones magnéticos está en contacto con un reservorio térmico a una temperatura $T$. Sea $\sigma_i$, con $i=1,2,\ldots,N$, la variable que representa la proyección del espín del ion $i$ en la dirección $z$ en unidades apropiadas. La variable $\sigma_i$ puede valer $+1$ o $-1$. Considera que $N$ es par. El sistema se describe con el hamiltoniano

$$H=-J\sum_{k=1}^{N/2}\sigma_{2k-1}\sigma_{2k}-\mu_Bh\sum_{i=1}^N\sigma_i.$$

Según este hamiltoniano, cada ion tiene momento magnético $\mu_B$ y está acoplado a un campo magnético externo $h$. Además, el primer ion solo interactúa con el segundo, el tercero solo con el cuarto, y así sucesivamente, mediante un acoplamiento $J$.

(a) Calcula la función de partición para $N=2$, es decir, para un solo par de iones. Sugerencia: determina primero las energías de cada microestado $(\sigma_1,\sigma_2)$.

(b) Generaliza tu respuesta: calcula la función de partición de un sistema de $N$ iones magnéticos, es decir, de $N/2$ pares de iones.

(c) Calcula el momento magnético total medio del sistema de $N$ iones en función de los parámetros externos $h$ y $T$, y de las constantes $J$ y $\mu_B$.

(d) ¿Cuánto vale el momento magnético total medio en el límite $h\to0$? ¿Este sistema puede representar un material ferromagnético? Justifica tu respuesta.

# pistas

(a) Un par tiene cuatro microestados. Suma $e^{-\beta E}$ sobre ellos, con $\beta=1/(k_BT)$.

(b) Los pares no interactúan entre sí. ¿Qué le pasa a la función de partición?

(c) El campo aparece en la energía como $-hM$, así que $\langle M\rangle=k_BT\,\dfrac{\partial\ln Z}{\partial h}$.

(d) Un ferromagneto conserva su magnetización sin campo externo.

# resultados

(a) Con $\beta=1/(k_BT)$:

$$Z_2=2e^{\beta J}\cosh(2\beta\mu_Bh)+2e^{-\beta J}$$

(b) $Z_N=Z_2^{N/2}$, con $Z_2$ el resultado de (a).

(c) $\langle M\rangle=N\mu_B\,\dfrac{\sinh(2\beta\mu_Bh)}{\cosh(2\beta\mu_Bh)+e^{-2\beta J}}$

(d) $\langle M\rangle\to0$. Tu respuesta debe decir que no es ferromagnético, porque no hay magnetización espontánea a ninguna temperatura $T>0$.

# solución

(a) **Energías.** Para un par, $E=-J\sigma_1\sigma_2-\mu_Bh(\sigma_1+\sigma_2)$:

| $(\sigma_1,\sigma_2)$ | $E$ |
| --- | --- |
| $(+,+)$ | $-J-2\mu_Bh$ |
| $(-,-)$ | $-J+2\mu_Bh$ |
| $(+,-)$ | $+J$ |
| $(-,+)$ | $+J$ |

**Suma.** Con $\beta=1/(k_BT)$:

$$Z_2=e^{\beta J}\left(e^{2\beta\mu_Bh}+e^{-2\beta\mu_Bh}\right)+2e^{-\beta J}$$

$$Z_2=2e^{\beta J}\cosh(2\beta\mu_Bh)+2e^{-\beta J}$$

(b) La energía total es la suma de las energías de los $N/2$ pares, que son independientes. Los iones están en posiciones fijas y son distinguibles, así que no hay factor $1/(N/2)!$:

$$Z_N=Z_2^{N/2}$$

$$Z_N=\left[2e^{\beta J}\cosh(2\beta\mu_Bh)+2e^{-\beta J}\right]^{N/2}$$

(c) El momento magnético es $M=\mu_B\sum_i\sigma_i$ y aparece en la energía como $-hM$. Por eso

$$\langle M\rangle=\frac1\beta\frac{\partial\ln Z_N}{\partial h}=\frac N{2\beta}\,\frac1{Z_2}\frac{\partial Z_2}{\partial h}$$

La derivada es

$$\frac{\partial Z_2}{\partial h}=4\beta\mu_B\,e^{\beta J}\sinh(2\beta\mu_Bh)$$

Sustituimos y dividimos numerador y denominador entre $2e^{\beta J}$:

$$\langle M\rangle=N\mu_B\,\frac{\sinh(2\beta\mu_Bh)}{\cosh(2\beta\mu_Bh)+e^{-2\beta J}}$$

**Comprobación.** Con $J=0$ queda $N\mu_B\tanh(\beta\mu_Bh)$, el resultado de iones libres.

(d) Cuando $h\to0$, el seno hiperbólico tiende a cero y el denominador tiende a $1+e^{-2\beta J}$, que no se anula:

$$\langle M\rangle\to0$$

**No puede representar un ferromagneto.** Un ferromagneto mantiene magnetización espontánea por debajo de una temperatura crítica. Aquí la magnetización sin campo es nula para todo $T>0$, sin importar el valor de $J$. El acoplamiento alinea los iones de cada par, pero nada alinea unos pares con otros. El sistema es paramagnético.
