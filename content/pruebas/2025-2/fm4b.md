---
title: Energía de Fermi a partir de la densidad de estados
topics: [moleculas]
paper: true
---
# pt
A densidade de estados eletrônicos em um metal como função da energia $E$ (medida a partir do fundo da banda de valência) é $g(E)=A\sqrt E$, onde $A$ é uma constante. Sendo $N$ o número total de estados ocupados, qual é o valor da energia de Fermi $E_F$? Desconsidere a degenerescência de spin e, para seus cálculos, considere temperatura nula $T=0$.

- [x] $E_F=\left(\dfrac{3N}{2A}\right)^{2/3}$.
- [ ] $E_F=\left(\dfrac NA\right)^2$.
- [ ] $E_F=\left(\dfrac{A}{2N}\right)^2$.
- [ ] $E_F=\left(\dfrac{2N}{3A}\right)^{2/3}$.
- [ ] $E_F=\dfrac NA$.

# es
La densidad de estados electrónicos en un metal en función de la energía $E$ (medida desde el fondo de la banda de valencia) es $g(E)=A\sqrt E$, donde $A$ es una constante. Si $N$ es el número total de estados ocupados, ¿cuál es el valor de la energía de Fermi $E_F$? No tomes en cuenta la degeneración de espín y, para tus cálculos, considera temperatura nula, $T=0$.

# pistas
1. A $T=0$ los estados se llenan desde el fondo de la banda hasta $E_F$, sin dejar huecos.
2. Escribe $N$ como la integral de $g(E)$ entre $0$ y $E_F$.
3. Despeja $E_F$ al final. Cuida la fracción y el exponente.

# errores

1. Sale de $N=A\sqrt{E_F}$, que es la densidad de estados en el nivel de Fermi. Falta integrarla desde cero.
2. Sale de derivar $g(E)$ en lugar de integrarla. Así, la energía de Fermi bajaría al aumentar $N$.
3. El exponente es correcto, pero la fracción está invertida. De $N=\frac23AE_F^{3/2}$ se despeja $E_F^{3/2}=\frac{3N}{2A}$.
4. Sale de $N=AE_F$, como si $g$ fuera la constante $A$. Al integrar $\sqrt E$ queda $E_F^{3/2}$.

# solución
La densidad de estados dice cuántos hay por unidad de energía: entre $E$ y $E+\dd E$ hay $g(E)\,\dd E$ estados. Los electrones son fermiones y no comparten estado, así que llenan los niveles desde abajo. A $T=0$ están llenos todos los estados con $E<E_F$ y vacíos los demás.

**La suma.** El número de estados ocupados es

$$N=\int_0^{E_F}g(E)\,\dd E=A\int_0^{E_F}E^{1/2}\,\dd E$$

La primitiva de $E^{1/2}$ es $\frac23E^{3/2}$, que vale cero en $E=0$:

$$N=\frac23AE_F^{3/2}$$

**Despeje.** Multiplicamos por $3/(2A)$ y elevamos los dos lados a $2/3$:

$$E_F^{3/2}=\frac{3N}{2A}\quad\Rightarrow\quad E_F=\left(\frac{3N}{2A}\right)^{2/3}$$

**Comprobación.** $g(E)\,\dd E$ no tiene unidades, así que $A$ va como energía a la $-3/2$. Entonces $N/A$ es energía a la $3/2$, y elevado a $2/3$ da una energía.

**Error común.** Al despejar es fácil invertir la fracción $2/3$ y escribir $2N/(3A)$. Los exponentes de las otras opciones no dan una energía.
