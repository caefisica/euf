---
title: Carga que viaja paralela a un hilo cargado con corriente
topics: [magnetostatica, electrostatica]
paper: true
---
# pt
Em um certo instante uma partícula com carga $q$ se desloca com uma velocidade $\mathbf v$ cuja direção é paralela a um fio infinito contendo uma distribuição de carga linear $\lambda$ constante. A distância entre o fio e a partícula é igual a $R$. O fio também carrega uma corrente elétrica $I$ de mesmo sentido de $\mathbf v$. Qual deve ser a magnitude de $\mathbf v$ para que a partícula continue se deslocando paralelamente ao fio?

- [x] $v=\dfrac{\lambda}{\epsilon_0\mu_0I}$
- [ ] $v=\dfrac{\lambda}{2\pi\epsilon_0\mu_0I}$
- [ ] $v=\dfrac{\lambda}{4\pi\epsilon_0\mu_0I}$
- [ ] $v=\dfrac{4\pi\lambda}{\epsilon_0\mu_0I}$
- [ ] $v=\dfrac{2\pi\lambda}{\epsilon_0\mu_0I}$

# es
En cierto instante una partícula con carga $q$ se mueve con una velocidad $\mathbf v$ cuya dirección es paralela a un hilo infinito con una distribución lineal de carga $\lambda$ constante. La distancia entre el hilo y la partícula es $R$. El hilo también lleva una corriente eléctrica $I$ en el mismo sentido que $\mathbf v$. ¿Cuál debe ser la magnitud de $\mathbf v$ para que la partícula siga moviéndose paralela al hilo?

# pistas
1. Para que la partícula siga en línea recta, la fuerza total sobre ella debe ser cero.
2. El campo eléctrico del hilo sale de la ley de Gauss y el magnético, de la ley de Ampère. Los dos van como $1/R$.
3. Iguala $qE$ con $qvB$ y mira qué se cancela.

# errores

1. Olvida el $2\pi$ del campo magnético, $B=\mu_0I/(2\pi R)$. Con él, se cancela el $2\pi$ del campo eléctrico.
2. Pone el $4\pi$ de una carga puntual en el campo eléctrico y olvida el $2\pi$ del magnético. Para un hilo, los dos llevan $2\pi R$.
3. Olvida el $2\pi$ del campo eléctrico y pone $4\pi$ en el magnético. Para un hilo, los dos llevan $2\pi R$, y se cancela.
4. Olvida el $2\pi$ del campo eléctrico, $E=\lambda/(2\pi\epsilon_0R)$. Con él, se cancela el $2\pi$ del magnético.

# solución
La partícula sigue en línea recta si la fuerza de Lorentz $q(\mathbf E+\mathbf v\times\mathbf B)$ es cero. Hace falta el campo eléctrico de la carga del hilo y el campo magnético de su corriente, los dos a la distancia $R$.

**El campo eléctrico.** Por simetría es radial. Tomamos un cilindro de radio $R$ y largo $L$ alrededor del hilo, que encierra la carga $\lambda L$. El flujo sale solo por la pared lateral, y la ley de Gauss da

$$E\,(2\pi RL)=\frac{\lambda L}{\epsilon_0}\quad\Rightarrow\quad E=\frac{\lambda}{2\pi\epsilon_0R}$$

**El campo magnético.** Da vueltas alrededor del hilo. En una circunferencia de radio $R$, la ley de Ampère da

$$B\,(2\pi R)=\mu_0I\quad\Rightarrow\quad B=\frac{\mu_0I}{2\pi R}$$

**Las direcciones.** Tomamos $q$, $\lambda$ e $I$ positivas. La fuerza eléctrica aleja la partícula del hilo. Con el hilo y $\mathbf v$ a lo largo de $\hat z$, el campo magnético va en la dirección $\hat\varphi$, y como $\hat z\times\hat\varphi=-\hat\rho$, la fuerza magnética apunta hacia el hilo. Son opuestas, y pueden cancelarse. $\mathbf v$ es perpendicular a $\mathbf B$, así que la fuerza magnética vale $qvB$.

**El equilibrio.** Igualamos los módulos:

$$qE=qvB$$

$$\frac{\lambda}{2\pi\epsilon_0R}=\frac{\mu_0Iv}{2\pi R}$$

Se cancelan $q$, $R$ y $2\pi$, y queda $\lambda/\epsilon_0=\mu_0Iv$. Despejamos la velocidad:

$$v=\frac{\lambda}{\epsilon_0\mu_0I}$$

**Comprobación.** Como $\epsilon_0\mu_0=1/c^2$, el resultado equivale a $Iv=\lambda c^2$. $I$ se mide en $\mathrm{C/s}$ y $\lambda$ en $\mathrm{C/m}$, así que los dos lados tienen unidades de $\mathrm{C\,m/s^2}$.

**Error común.** Los factores $2\pi$ o $4\pi$ sobran: los dos campos tienen el mismo $2\pi R$ en el denominador.
