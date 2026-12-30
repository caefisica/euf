---
title: Gas clásico en el campo gravitatorio
topics: [ensembles]
---

# pt

Considere um gás de $N\gg1$ partículas pontuais **clássicas** de massa $m$ em uma caixa cúbica ($0\leq x\leq L$, $0\leq y\leq L$ e $0\leq z\leq L$) nas proximidades da superfície da Terra. As partículas estão sujeitas ao potencial gravitacional $V(z)=mgz$, onde $g$ é a aceleração gravitacional e $z$ é a altura da partícula em relação à superfície da Terra. O gás encontra-se em equilíbrio à temperatura $T$.

(a) Escreva a hamiltoniana de uma única partícula na caixa como função de suas coordenadas e das componentes do momento linear $p_x$, $p_y$ e $p_z$.

(b) Encontre a função de partição do sistema de $N$ partículas **clássicas**.

(c) Suponha que $mgL\ll k_BT$ e encontre a função de partição nesse regime. Você pode usar a seguinte aproximação: $e^{-x}\approx1-x$, se $x\ll1$.

(d) Obtenha a pressão do gás no regime do item (c) em função de $N$, $T$ e $V=L^3$.

# es

Considera un gas de $N\gg1$ partículas puntuales **clásicas** de masa $m$ en una caja cúbica ($0\leq x\leq L$, $0\leq y\leq L$ y $0\leq z\leq L$) cerca de la superficie de la Tierra. Las partículas están sujetas al potencial gravitatorio $V(z)=mgz$, donde $g$ es la aceleración de la gravedad y $z$ es la altura de la partícula respecto a la superficie de la Tierra. El gas está en equilibrio a la temperatura $T$.

(a) Escribe la hamiltoniana de una sola partícula en la caja en función de sus coordenadas y de las componentes del momento lineal $p_x$, $p_y$ y $p_z$.

(b) Encuentra la función de partición del sistema de $N$ partículas **clásicas**.

(c) Supón que $mgL\ll k_BT$ y encuentra la función de partición en ese régimen. Puedes usar la aproximación $e^{-x}\approx1-x$, si $x\ll1$.

(d) Obtén la presión del gas en el régimen de (c) en función de $N$, $T$ y $V=L^3$.

# pistas

(a) Suma la energía cinética y la potencial.

(b) Las partículas no interactúan: $Z_N=Z_1^N/N!$. En $Z_1$, separa las integrales de cada momento y de cada coordenada.

(c) Aplica la aproximación a $1-e^{-mgL/k_BT}$.

(d) $P=k_BT\,\partial\ln Z_N/\partial V$ a $T$ y $N$ constantes.

# resultados

(a) $H=\dfrac{p_x^2+p_y^2+p_z^2}{2m}+mgz$

(b) $Z_N=\dfrac{Z_1^N}{N!}$, con

$Z_1=\left(\dfrac{2\pi mk_BT}{h^2}\right)^{3/2}\dfrac{L^2k_BT}{mg}\allowbreak\left(1-e^{-mgL/k_BT}\right)$

(c) $Z_N\approx\dfrac1{N!}\left[\left(\dfrac{2\pi mk_BT}{h^2}\right)^{3/2}L^3\right]^N$

(d) $P=\dfrac{Nk_BT}V$

# solución

(a) $$H=\frac{p_x^2+p_y^2+p_z^2}{2m}+mgz$$

con $x$, $y$ y $z$ entre 0 y $L$.

(b) **Una partícula.** Con $\beta=1/k_BT$:

$$Z_1=\frac1{h^3}\int d^3p\,d^3r\;e^{-\beta H}$$

**Momentos.** Son tres integrales gaussianas iguales:

$$\int_{-\infty}^\infty e^{-\beta p^2/2m}dp=\sqrt{2\pi mk_BT}$$

**Posiciones.** Las de $x$ y $y$ dan $L$ cada una. La de $z$ es

$$\int_0^Le^{-\beta mgz}dz=\frac{k_BT}{mg}\left(1-e^{-mgL/k_BT}\right)$$

**Producto.**

$$\begin{aligned}Z_1={}&\left(\frac{2\pi mk_BT}{h^2}\right)^{3/2}\\&\times\frac{L^2k_BT}{mg}\left(1-e^{-mgL/k_BT}\right)\end{aligned}$$

**$N$ partículas.** No interactúan y son idénticas. El factor $1/N!$ evita contar varias veces el mismo estado:

$$Z_N=\frac{Z_1^N}{N!}$$

Sin ese factor cambia la entropía, pero no la presión.

(c) Con $x=mgL/k_BT\ll1$:

$$\frac{k_BT}{mg}\left(1-e^{-mgL/k_BT}\right)\approx\frac{k_BT}{mg}\,\frac{mgL}{k_BT}=L$$

$$Z_N\approx\frac1{N!}\left[\left(\frac{2\pi mk_BT}{h^2}\right)^{3/2}L^3\right]^N$$

Es la función de partición del gas ideal sin gravedad: la energía potencial apenas cambia entre el suelo y el techo de la caja.

(d) **Dependencia del volumen.** Con $V=L^3$:

$$\ln Z_N=N\ln V+(\text{términos sin }V)$$

**Presión.** De $F=-k_BT\ln Z_N$ y $P=-(\partial F/\partial V)_{T,N}$:

$$P=k_BT\frac{\partial\ln Z_N}{\partial V}=\frac{Nk_BT}V$$

Es la ecuación del gas ideal.
