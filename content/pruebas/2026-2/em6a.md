---
title: Propagación de ondas en un metal según su frecuencia de plasma
topics: [ondas]
paper: false
---
# pt
Em um certo regime de frequência $\omega$, a dispersão de ondas eletromagnéticas em metais é caracterizada pela relação de dispersão $\omega^2=c^2k^2+\omega_P^2$, onde $c$ é a velocidade da luz no vácuo, $k$ é o módulo do vetor de onda e $\omega_P$ é a frequência de plasma, um parâmetro característico do meio. Com base nesta relação de dispersão, podemos afirmar que:

- [x] Para $\omega>\omega_P$, a onda eletromagnética se propaga no metal com velocidade de fase maior do que $c$, mas velocidade de grupo menor do que $c$.
- [ ] $\omega_P$ é uma frequência de corte e só há propagação de ondas eletromagnéticas no metal para $\omega=\omega_P$.
- [ ] $\omega_P$ é uma frequência de corte e só há propagação de ondas eletromagnéticas em um metal para $\omega<\omega_P$.
- [ ] Para $\omega<\omega_P$, a onda eletromagnética se propaga no metal com velocidade de fase maior do que $c$, mas velocidade de grupo menor do que $c$.
- [ ] A relação entre $\omega$ e $\omega_P$ não tem qualquer consequência para a propagação de ondas eletromagnéticas em um metal.

# es
En cierto régimen de frecuencia $\omega$, la dispersión de ondas electromagnéticas en metales está dada por la relación $\omega^2=c^2k^2+\omega_P^2$, donde $c$ es la velocidad de la luz en el vacío, $k$ es el módulo del vector de onda y $\omega_P$ es la frecuencia de plasma, un parámetro característico del medio. A partir de esta relación de dispersión, podemos afirmar que:

- [x] Para $\omega>\omega_P$, la onda electromagnética se propaga en el metal con velocidad de fase mayor que $c$, pero velocidad de grupo menor que $c$.
- [ ] $\omega_P$ es una frecuencia de corte y solo hay propagación de ondas electromagnéticas en el metal para $\omega=\omega_P$.
- [ ] $\omega_P$ es una frecuencia de corte y solo hay propagación de ondas electromagnéticas en un metal para $\omega<\omega_P$.
- [ ] Para $\omega<\omega_P$, la onda electromagnética se propaga en el metal con velocidad de fase mayor que $c$, pero velocidad de grupo menor que $c$.
- [ ] La relación entre $\omega$ y $\omega_P$ no tiene ninguna consecuencia para la propagación de ondas electromagnéticas en un metal.

# pistas
1. Despeja $k^2$. ¿Qué pasa con $k$ si $\omega<\omega_P$?
2. Una onda se propaga cuando $k$ es real. Si es imaginario, la amplitud decae dentro del metal.
3. La velocidad de fase es $\omega/k$ y la de grupo, $\dd\omega/\dd k$.

# errores
1. En $\omega=\omega_P$ justo se tiene $k=0$: es el límite entre propagarse y no propagarse, no la única frecuencia permitida.
2. Invierte el papel de la frecuencia de corte. Por debajo de $\omega_P$, $k$ es imaginario y la onda se atenúa.
3. Las velocidades son las correctas, pero para $\omega>\omega_P$. Por debajo de $\omega_P$ no hay una onda que se propague.
4. $\omega_P$ decide el signo de $k^2$, y con él si la onda se propaga o se atenúa. Por eso los metales reflejan la luz visible y dejan pasar frecuencias más altas.

# solución
La relación de dispersión dice qué valor de $k$ tiene cada frecuencia. Una onda $e^{i(kx-\omega t)}$ se propaga si $k$ es real.

**Frecuencia de corte.** Despejamos $k$:

$$k=\frac{\sqrt{\omega^2-\omega_P^2}}{c}$$

Si $\omega>\omega_P$, $k$ es real y la onda se propaga. Si $\omega<\omega_P$, el radicando es negativo, $k=i\kappa$ y la amplitud decae como $e^{-\kappa x}$: no hay propagación.

**Velocidad de fase para $\omega>\omega_P$.**

$$v_f=\frac\omega k=\frac{c\,\omega}{\sqrt{\omega^2-\omega_P^2}}=\frac{c}{\sqrt{1-\omega_P^2/\omega^2}}>c$$

El denominador es menor que 1, así que $v_f$ supera a $c$.

**Velocidad de grupo.** Derivamos $\omega^2=c^2k^2+\omega_P^2$ respecto a $k$:

$$2\omega\,\frac{\dd\omega}{\dd k}=2c^2k$$

Despejamos:

$$v_g=\frac{\dd\omega}{\dd k}=\frac{c^2k}{\omega}=\frac{c^2}{v_f}<c$$

Para $\omega>\omega_P$, la onda se propaga con velocidad de fase mayor que $c$ y velocidad de grupo menor que $c$.

**Comprobación.** $v_f\,v_g=c^2$: si una es mayor que $c$, la otra es menor. No contradice la relatividad, porque la energía y la información viajan con la velocidad de grupo.
