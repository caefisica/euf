---
title: Bomba que explota en tres fragmentos relativistas
topics: [relatividad]
paper: true
---
# pt
Uma bomba de massa de repouso $m$ explode e se fragmenta em três pedaços cujas massas de repouso são $m_1=\frac14m$, $m_2=\frac49m$ e $m_3=\frac{11}{36}m$. As velocidades dos fragmentos 1 e 2 no referencial da bomba imediatamente após a explosão são iguais a $\mathbf v_1=\frac45c\hat x$ e $\mathbf v_2=-\frac35c\hat x$, respectivamente, onde $c$ é a velocidade da luz no vácuo. Qual é a velocidade do terceiro fragmento?

- [x] $\mathbf v_3=\mathbf 0$
- [ ] $\mathbf v_3=-\dfrac{12}{55}c\hat x$
- [ ] $\mathbf v_3=\dfrac{12}{55}c\hat x$
- [ ] $\mathbf v_3=-\dfrac25c\hat x$
- [ ] $\mathbf v_3=\dfrac15c\hat x$

# es
Una bomba de masa en reposo $m$ explota y se rompe en tres pedazos cuyas masas en reposo son $m_1=\frac14m$, $m_2=\frac49m$ y $m_3=\frac{11}{36}m$. Las velocidades de los fragmentos 1 y 2 en el referencial de la bomba, justo después de la explosión, son $\mathbf v_1=\frac45c\hat x$ y $\mathbf v_2=-\frac35c\hat x$, respectivamente, donde $c$ es la velocidad de la luz en el vacío. ¿Cuál es la velocidad del tercer fragmento?

# pistas
1. En el referencial de la bomba, el momento lineal total es cero antes y después de la explosión.
2. Las velocidades son comparables con $c$. El momento de cada fragmento es $\gamma m\mathbf v$, no $m\mathbf v$.
3. Para $v=\frac35c$ se tiene $\gamma=\frac54$. Para $v=\frac45c$, $\gamma=\frac53$.

# errores

1. Usa el momento clásico $m\mathbf v$ y además se equivoca de signo. Con el factor $\gamma$, los momentos de los fragmentos 1 y 2 ya se cancelan.
2. Usa el momento clásico $m\mathbf v$, sin el factor $\gamma$. A estas velocidades hay que usar $\gamma m\mathbf v$.
3. Los momentos relativistas de los fragmentos 1 y 2 suman cero. Si el tercero se moviera, el momento total ya no sería cero.
4. Suma las velocidades, $\frac45c-\frac35c$. Lo que se conserva es el momento, no la suma de velocidades.

# solución
La bomba está en reposo, así que los momentos de los tres fragmentos suman cero. Cada uno vale $\mathbf p=\gamma m\mathbf v$, con $\gamma=1/\sqrt{1-v^2/c^2}$.

**Los factores $\gamma$.** Con $v_1=\frac45c$ y $v_2=\frac35c$:

$$\gamma_1=\frac1{\sqrt{1-\frac{16}{25}}}=\frac53,\qquad\gamma_2=\frac1{\sqrt{1-\frac9{25}}}=\frac54$$

**Los momentos.** El fragmento 2 va hacia $-\hat x$, y su momento es negativo:

$$p_1=\gamma_1m_1v_1=\frac53\cdot\frac14\cdot\frac45\,mc=\frac13\,mc$$

$$p_2=\gamma_2m_2v_2=-\frac54\cdot\frac49\cdot\frac35\,mc=-\frac13\,mc$$

Los dos momentos se cancelan. Entonces

$$\mathbf p_3=-(\mathbf p_1+\mathbf p_2)=\mathbf 0\quad\Rightarrow\quad\mathbf v_3=\mathbf 0$$

**Comprobación.** Los momentos se cancelan sin importar $m_3$, así que el resultado solo depende de los datos de los fragmentos 1 y 2.

**Error común.** Usar el momento clásico $m\mathbf v$ da

$$-\frac{m_1v_1+m_2v_2}{m_3}=-\frac{\frac15-\frac4{15}}{\frac{11}{36}}\,c=\frac{12}{55}\,c$$

**Un detalle del enunciado.** Las tres masas suman $m$, así que no queda energía en reposo para el movimiento. La conservación de la energía en el referencial de la bomba lo muestra:

$$\gamma_1m_1+\gamma_2m_2=\frac5{12}m+\frac59m=\frac{35}{36}m$$

Queda $\frac1{36}m$ para el tercer fragmento, y no los $\frac{11}{36}m$ que da el enunciado. Los datos no son compatibles con la energía. La respuesta oficial usa solo la conservación del momento, que no depende de $m_3$.
