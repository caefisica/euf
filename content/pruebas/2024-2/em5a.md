---
title: Espira de dos semicírculos en lados opuestos
topics: [magnetostatica]
paper: false
---
# pt
Uma espira situa-se no plano $xy$ e é formada por dois arcos de circunferência centrados na origem $C$ de raios $R_1$ e $R_2>R_1$ conectados por segmentos retos (ver figura). A corrente elétrica na espira é $I_0$ e tem sentido anti-horário no arco de maior raio ($R_2$) quando vista de cima ($z>0$). O campo magnético $\mathbf B$ na origem $C$ é dado por

![Um semicírculo de raio R2 acima do centro C e um semicírculo de raio R1 abaixo de C, unidos por dois segmentos retos horizontais. A corrente I0 vai para a esquerda no alto do arco maior e para a direita na base do arco menor. O eixo z sai da página.](em5a-espira.svg)

- [x] $\mathbf B=\dfrac{\mu_0I_0}4$ $\left(\dfrac1{R_1}+\dfrac1{R_2}\right)\hat z$
- [ ] $\mathbf B=0$
- [ ] $\mathbf B=-\dfrac{\mu_0I_0}4$ $\left(\dfrac1{R_1}+\dfrac1{R_2}\right)\hat z$
- [ ] $\mathbf B=\dfrac{\mu_0I_0}4$ $\left(\dfrac1{R_1}-\dfrac1{R_2}\right)\hat z$
- [ ] $\mathbf B=\dfrac{\mu_0I_0}4$ $\left(\dfrac1{R_2}-\dfrac1{R_1}\right)\hat z$

# es
Una espira está en el plano $xy$ y está formada por dos arcos de circunferencia centrados en el origen $C$, de radios $R_1$ y $R_2>R_1$, unidos por segmentos rectos (ver figura). La corriente eléctrica en la espira es $I_0$ y tiene sentido antihorario en el arco de mayor radio ($R_2$), vista desde arriba ($z>0$). El campo magnético $\mathbf B$ en el origen $C$ es

![Un semicírculo de radio R2 encima del centro C y un semicírculo de radio R1 debajo de C, unidos por dos segmentos rectos horizontales. La corriente I0 va hacia la izquierda en lo alto del arco mayor y hacia la derecha en la base del arco menor. El eje z sale de la página.](em5a-espira.svg)

# pistas
1. Divide la espira en cuatro partes: dos arcos y dos segmentos rectos. Suma sus campos en $C$.
2. Los segmentos rectos apuntan hacia $C$. ¿Qué dice la ley de Biot-Savart cuando $\dd\boldsymbol\ell$ es paralelo a $\hat r$?
3. Una espira circular completa da $\mu_0I/2R$ en su centro. Usa la regla de la mano derecha para el sentido de cada arco.

# solución
**Segmentos rectos.** Su prolongación pasa por $C$, así que $\dd\boldsymbol\ell\times\hat r=0$ y no aportan.

**Arcos.** Una circunferencia completa da $\mu_0I_0/2R$ en su centro. Cada arco es media circunferencia y da la mitad, $\mu_0I_0/4R$.

**Sentido.** La corriente rodea $C$ en sentido antihorario en los dos arcos: hacia la izquierda por arriba y hacia la derecha por abajo. Por la regla de la mano derecha, los dos campos apuntan en $+\hat z$ y se suman:

$$\mathbf B=\frac{\mu_0I_0}{4}\left(\frac1{R_1}+\frac1{R_2}\right)\hat z$$

**Comprobación.** Con $R_1=R_2=R$ queda $\mu_0I_0/2R$, el campo de una espira circular completa.

**Error común.** Restar los dos campos porque un arco está arriba y el otro abajo. Lo que cuenta es el sentido en que la corriente rodea a $C$.
