---
title: Espira de dos semicírculos en el mismo lado
topics: [magnetostatica]
paper: false
---
# pt
Uma espira situa-se no plano $xy$ e é formada por dois arcos de circunferência centrados na origem $C$ de raios $R_1$ e $R_2>R_1$ conectados por segmentos retos (ver figura). A corrente elétrica na espira é $I_0$ e tem sentido anti-horário no arco de maior raio ($R_2$) quando vista de cima ($z>0$). O campo magnético $\mathbf B$ na origem $C$ é dado por

![Dois semicírculos acima do centro C, um de raio R2 e outro de raio R1 dentro dele, unidos por dois segmentos retos horizontais. A corrente I0 vai para a esquerda no alto do arco maior e para a direita no alto do arco menor. O eixo z sai da página.](em5b-espira.svg)

- [x] $\mathbf B=\dfrac{\mu_0I_0}4$ $\left(\dfrac1{R_2}-\dfrac1{R_1}\right)\hat z$
- [ ] $\mathbf B=0$
- [ ] $\mathbf B=\dfrac{\mu_0I_0}4$ $\left(\dfrac1{R_1}-\dfrac1{R_2}\right)\hat z$
- [ ] $\mathbf B=\dfrac{\mu_0I_0}4$ $\left(\dfrac1{R_1}+\dfrac1{R_2}\right)\hat z$
- [ ] $\mathbf B=-\dfrac{\mu_0I_0}4$ $\left(\dfrac1{R_1}+\dfrac1{R_2}\right)\hat z$

# es
Una espira está en el plano $xy$ y está formada por dos arcos de circunferencia centrados en el origen $C$, de radios $R_1$ y $R_2>R_1$, unidos por segmentos rectos (ver figura). La corriente eléctrica en la espira es $I_0$ y tiene sentido antihorario en el arco de mayor radio ($R_2$), vista desde arriba ($z>0$). El campo magnético $\mathbf B$ en el origen $C$ es

![Dos semicírculos encima del centro C, uno de radio R2 y otro de radio R1 dentro de él, unidos por dos segmentos rectos horizontales. La corriente I0 va hacia la izquierda en lo alto del arco mayor y hacia la derecha en lo alto del arco menor. El eje z sale de la página.](em5b-espira.svg)

# pistas
1. Divide la espira en cuatro partes: dos arcos y dos segmentos rectos. Suma sus campos en $C$.
2. Los segmentos rectos apuntan hacia $C$. ¿Qué dice la ley de Biot-Savart cuando $\dd\boldsymbol\ell$ es paralelo a $\hat r$?
3. Una espira circular completa da $\mu_0I/2R$ en su centro. Usa la regla de la mano derecha para el sentido de cada arco.

# errores

1. Los campos de los dos arcos son opuestos, pero solo se anularían si los radios fueran iguales. El arco cercano produce un campo mayor.
2. Tiene los signos cambiados. El arco menor lleva la corriente en sentido horario, y su campo apunta hacia $-\hat z$.
3. Suma los campos como si los dos arcos llevaran la corriente en sentido antihorario. En el menor es horario.
4. Suma los campos como si los dos arcos llevaran la corriente en sentido horario. En el mayor es antihorario.

# solución
La ley de Biot-Savart da el campo de cada tramo $\dd\boldsymbol\ell$ de la espira. Con $r$ la distancia del tramo a $C$ y $\hat r$ el vector unitario que va del tramo a $C$,

$$\dd\mathbf B=\frac{\mu_0I_0}{4\pi}\,\frac{\dd\boldsymbol\ell\times\hat r}{r^2}$$

Sumamos por separado los segmentos rectos y los arcos.

**Segmentos rectos.** Su prolongación pasa por $C$, así que $\dd\boldsymbol\ell$ y $\hat r$ son paralelos, $\dd\boldsymbol\ell\times\hat r=0$, y no aportan.

**Arcos.** En un arco de radio $R$, $\dd\boldsymbol\ell$ es perpendicular a $\hat r$ y la distancia es siempre $R$. Todos los aportes van en la misma dirección, perpendicular al plano. La longitud de media circunferencia es $\pi R$:

$$B=\frac{\mu_0I_0}{4\pi R^2}\,(\pi R)=\frac{\mu_0I_0}{4R}$$

El arco menor da $\mu_0I_0/4R_1$ y el mayor, $\mu_0I_0/4R_2$.

**Sentido.** En el arco de radio $R_2$ la corriente es antihoraria y el campo apunta en $+\hat z$. En el arco de radio $R_1$ es horaria y el campo apunta en $-\hat z$:

$$\mathbf B=\frac{\mu_0I_0}{4}\left(\frac1{R_2}-\frac1{R_1}\right)\hat z$$

**Comprobación.** Como $R_1< R_2$, el resultado apunta en $-\hat z$: gana el arco más cercano. Con $R_1=R_2$ los dos arcos coinciden con corrientes opuestas y el campo es cero.

**Error común.** Poner el signo positivo al término mayor. La corriente del arco cercano es la horaria, y por eso $1/R_1$ lleva el signo menos.
