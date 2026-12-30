---
title: Una esfera sumergida colgada de una balanza
topics: [newton]
paper: false
---
# pt
Uma esfera de massa $m$ e volume $V$ está completamente mergulhada em um líquido e presa por uma haste de massa desprezível a um dos braços de uma balança de braços iguais, como mostra a figura.

![Balança de braços iguais. Do braço esquerdo pende um bloco de massa M no ar. Do braço direito pende uma esfera de massa m, mergulhada no líquido de um recipiente.](mc5a-balanza.svg)

É sabido que o volume de uma massa $m$ do líquido é igual a $5V/3$. Então a massa $M$ que deve ser suspensa no outro braço da balança para mantê-la em equilíbrio é:

- [x] $\dfrac25m$
- [ ] $m$
- [ ] $2m$
- [ ] $\dfrac35m$
- [ ] $\dfrac{3}{10}m$

# es
Una esfera de masa $m$ y volumen $V$ está completamente sumergida en un líquido y sujeta por una varilla de masa despreciable a uno de los brazos de una balanza de brazos iguales, como muestra la figura.

![Balanza de brazos iguales. Del brazo izquierdo cuelga un bloque de masa M en el aire. Del brazo derecho cuelga una esfera de masa m, sumergida en el líquido de un recipiente.](mc5a-balanza.svg)

Se sabe que el volumen de una masa $m$ del líquido es igual a $5V/3$. Entonces, la masa $M$ que se debe colgar del otro brazo de la balanza para mantenerla en equilibrio es:

# pistas
1. Los brazos son iguales, así que en equilibrio los dos lados tiran con la misma fuerza.
2. Del lado de la esfera, la fuerza es su peso menos el empuje, que es el peso del líquido desalojado.
3. La esfera desaloja un volumen $V$. Si una masa $m$ de líquido ocupa $5V/3$, ¿qué masa ocupa $V$?

# errores

1. Olvida el empuje del líquido. Equilibraría la esfera si estuviera en el aire.
2. El empuje va hacia arriba y alivia la varilla, así que $M$ debe ser menor que $m$.
3. Es la masa del líquido desalojado, la que da el empuje. Falta restarla de $m$.
4. Es la mitad del líquido desalojado. El empuje equivale a $\frac35m$, y lo que queda por equilibrar es $m-\frac35m=\frac25m$.

# solución
Llamamos $T$ a la fuerza con que la varilla tira hacia abajo del brazo derecho y $\rho_L$ a la densidad del líquido. Hay tres pasos: hallar el empuje sobre la esfera, hallar $T$ y equilibrar la balanza.

**Densidad del líquido.** Una masa $m$ de líquido ocupa un volumen $5V/3$, así que

$$\rho_L=\frac{m}{5V/3}=\frac{3}{5}\,\frac mV$$

**Empuje.** Según el principio de Arquímedes, el líquido empuja la esfera hacia arriba con una fuerza igual al peso del líquido desalojado. La esfera está sumergida por completo, y por eso desaloja su propio volumen $V$:

$$E=\rho_LVg=\frac{3}{5}\,\frac mV\cdot Vg=\frac{3}{5}\,mg$$

**Fuerza de la varilla.** La esfera está en reposo, así que las fuerzas sobre ella suman cero. Hacia arriba actúan el empuje y la varilla, y hacia abajo el peso:

$$T+E=mg$$

$$T=mg-\frac{3}{5}\,mg=\frac{2}{5}\,mg$$

La varilla no tiene masa, de modo que tira del brazo con esa misma fuerza $T$.

**Equilibrio de la balanza.** Los dos brazos miden lo mismo, digamos $b$. Los torques respecto del apoyo se equilibran si

$$Mg\,b=T\,b$$

Se cancela $b$ y se reemplaza $T$:

$$Mg=\frac{2}{5}\,mg\quad\Rightarrow\quad M=\frac{2}{5}\,m$$

**Comprobación.** La misma masa $m$ ocupa más volumen como líquido que como esfera. El líquido es menos denso que la esfera, que por eso se hunde y tira hacia abajo: $M$ debe estar entre $0$ y $m$.

**Error común.** $\frac{3}{5}\,m$ es la masa del líquido desalojado, la que da el empuje. Falta restarla de $m$.
