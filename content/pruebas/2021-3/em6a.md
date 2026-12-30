---
title: Dos esferas conductoras unidas por un hilo
topics: [electrostatica]
paper: false
---
# pt
Duas esferas condutoras de raios $R_A$ e $R_B<R_A$ distam de $d\gg R_A$ mas estão em contato elétrico por um fio condutor muito fino. Se $E_A$ é a magnitude do campo elétrico imediatamente fora da superfície da esfera de raio $R_A$, a magnitude do campo elétrico imediatamente fora da outra esfera é

- [x] $(R_A/R_B)\,E_A$
- [ ] $(R_B/R_A)^2\,E_A$
- [ ] $(R_AR_B)^{1/2}\,E_A/d$
- [ ] $(1+\ln R_B/R_A)\,E_A$
- [ ] $(R_B/R_A)\,E_A$

# es
Dos esferas conductoras de radios $R_A$ y $R_B<R_A$ están separadas una distancia $d\gg R_A$, pero en contacto eléctrico por un hilo conductor muy fino. Si $E_A$ es la magnitud del campo eléctrico justo fuera de la superficie de la esfera de radio $R_A$, la magnitud del campo eléctrico justo fuera de la otra esfera es

# pistas
1. ¿Qué magnitud es igual en dos conductores conectados, en equilibrio?
2. Como están muy lejos, cada esfera se comporta como si estuviera sola: $V=\dfrac{Q}{4\pi\epsilon_0R}$.
3. Escribe el campo en la superficie en función de $V$ y $R$.

# errores

1. Supone cargas iguales y además invierte la razón. El hilo iguala los potenciales, no las cargas.
2. Depende de $d$. Con las esferas muy lejos una de otra, el campo en la superficie de cada una solo depende de su carga y su radio.
3. El logaritmo aparece en el potencial de un hilo o de un cilindro. El de una esfera es $V=ER$, sin logaritmo.
4. Invierte la razón. Con el mismo potencial, $E=V/R$, así que el campo es mayor en la esfera pequeña.

# solución
Las dos esferas y el hilo forman un solo conductor. En equilibrio, todos los puntos de un conductor están al mismo potencial: si no, las cargas seguirían moviéndose por el hilo.

$$V_A=V_B$$

**Cada esfera por separado.** Como $d\gg R_A$, el potencial que una esfera crea en la otra es muy pequeño, y cada una se comporta como si estuviera sola. El hilo es muy fino y casi no tiene carga. En la superficie de una esfera de radio $R$ y carga $Q$,

$$V=\frac{Q}{4\pi\epsilon_0R},\qquad E=\frac{Q}{4\pi\epsilon_0R^2}$$

**Campo en función del potencial.** Las dos fórmulas difieren en un factor $R$:

$$E=\frac VR\quad\Rightarrow\quad V=ER$$

**Igualar los potenciales.** Se escribe $V_A=V_B$ con los campos:

$$E_AR_A=E_BR_B$$

$$E_B=\frac{R_A}{R_B}\,E_A$$

**Comprobación.** Como $R_B<R_A$, el campo es mayor en la esfera pequeña. Es el efecto de las puntas: donde un conductor se curva más, el campo es más intenso.

**Error común.** Suponer que las cargas son iguales, lo que da $E_B=(R_A/R_B)^2E_A$. Lo que se iguala es el potencial. De $Q=4\pi\epsilon_0RV$, la carga es proporcional al radio, y la esfera grande se queda con más.
