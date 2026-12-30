---
title: Radiación térmica y unidades de Planck
topics: [cuantos]
---

# pt

A densidade de energia $u(T)$ da radiação eletromagnética em equilíbrio térmico à temperatura $T$ pode ser expressa (a partir de argumentos termodinâmicos) como

$$u(T)=\int_0^\infty\nu^3f\left(\frac\nu T\right)d\nu,\qquad(1)$$

onde $\nu$ é a frequência da radiação.

(a) **Apenas usando a Eq. (1)**, encontre $u(T)$ a menos de um fator (independente de $T$). Qual é a dimensão deste fator?

(b) Em 1900, Planck descobriu que

$$\nu^3f\left(\frac\nu T\right)=\frac{8\pi\nu^2}{c^3}\frac{h\nu}{e^{(h\nu/k_BT)}-1},$$

onde $h$ é a constante de Planck (que relaciona o quantum de energia e a frequência), $c$ é a velocidade da luz no vácuo e $k_B$ é a constante de Boltzmann.

**(i)** Discuta, sem demonstrar, o significado físico do fator $\frac{8\pi\nu^2}{c^3}d\nu$.

**(ii)** Determine o comportamento da distribuição de energia no limite em que a energia do fóton é muito menor do que a energia térmica $k_BT$.

**(iii)** Qual é o significado do resultado do item (ii) no contexto da física clássica?

(c) As constantes $c$, $\hbar=h/(2\pi)$ e a constante gravitacional $G$ podem ser usadas para definir unidades absolutas de tempo ($t_P$), distância ($l_P$) e massa ($m_P$). Determine essas grandezas em termos de produtos de potências de $\hbar$, $c$ e $G$. Determine também a **temperatura de Planck** $T_P$. Estime a ordem de grandeza de $t_P$, $l_P$, $m_P$ e $T_P$ no sistema internacional de unidades.

# es

La densidad de energía $u(T)$ de la radiación electromagnética en equilibrio térmico a la temperatura $T$ se puede expresar (a partir de argumentos termodinámicos) como

$$u(T)=\int_0^\infty\nu^3f\left(\frac\nu T\right)d\nu,\qquad(1)$$

donde $\nu$ es la frecuencia de la radiación.

(a) **Usando solo la ecuación (1)**, halla $u(T)$ salvo un factor (independiente de $T$). ¿Cuál es la dimensión de este factor?

(b) En 1900, Planck descubrió que

$$\nu^3f\left(\frac\nu T\right)=\frac{8\pi\nu^2}{c^3}\frac{h\nu}{e^{(h\nu/k_BT)}-1},$$

donde $h$ es la constante de Planck (que relaciona el cuanto de energía y la frecuencia), $c$ es la velocidad de la luz en el vacío y $k_B$ es la constante de Boltzmann.

**(i)** Discute, sin demostrarlo, el significado físico del factor $\frac{8\pi\nu^2}{c^3}d\nu$.

**(ii)** Determina el comportamiento de la distribución de energía en el límite en que la energía del fotón es mucho menor que la energía térmica $k_BT$.

**(iii)** ¿Cuál es el significado del resultado de (ii) en el contexto de la física clásica?

(c) Las constantes $c$, $\hbar=h/(2\pi)$ y la constante gravitacional $G$ se pueden usar para definir unidades absolutas de tiempo ($t_P$), distancia ($l_P$) y masa ($m_P$). Determina esas magnitudes como productos de potencias de $\hbar$, $c$ y $G$. Determina también la **temperatura de Planck** $T_P$. Estima el orden de magnitud de $t_P$, $l_P$, $m_P$ y $T_P$ en el sistema internacional de unidades.

# pistas

(a) Cambia de variable a $x=\nu/T$. ¿Cuántas veces sale $T$ de la integral?

(b) Para (ii), usa $e^\varepsilon\approx1+\varepsilon$. Para (iii), recuerda qué energía media da la equipartición a un oscilador.

(c) Escribe $t_P=G^\alpha\hbar^\beta c^\gamma$ e iguala las potencias de longitud, masa y tiempo. Con $t_P$, las otras salen rápido.

# resultados

(a) $u(T)=KT^4$, donde $K$ no depende de $T$

$K$ tiene dimensión de energía entre volumen y temperatura a la cuarta: $[K]=\mathrm{J\,m^{-3}\,K^{-4}}$

(b) **(i)** Tu respuesta debe decir que es el número de modos del campo electromagnético, por unidad de volumen, con frecuencia entre $\nu$ y $\nu+d\nu$.

**(ii)** $\nu^3f\left(\dfrac\nu T\right)\approx\dfrac{8\pi\nu^2}{c^3}k_BT$

**(iii)** Tu respuesta debe decir que cada modo tiene la energía media $k_BT$ que da la equipartición a un oscilador clásico.

(c) $t_P=\sqrt{\dfrac{\hbar G}{c^5}}\sim10^{-44}$ s

$l_P=\sqrt{\dfrac{\hbar G}{c^3}}\sim10^{-35}$ m

$m_P=\sqrt{\dfrac{\hbar c}G}\sim10^{-8}$ kg

$T_P=\sqrt{\dfrac{\hbar c^5}{Gk_B^2}}\sim10^{32}$ K

# solución

(a) La función $f$ solo depende de $\nu/T$. Cambiamos de variable: $x=\nu/T$, con $\nu=xT$ y $d\nu=T\,dx$. Los límites no cambian:

$$u(T)=\int_0^\infty(xT)^3f(x)\,T\,dx=T^4\int_0^\infty x^3f(x)\,dx$$

La integral que queda es un número que no depende de $T$. La llamamos $K$:

$$u(T)=KT^4$$

Es la ley de Stefan-Boltzmann, y sale sin conocer $f$.

**Dimensión.** Como $u$ es energía por volumen:

$$[K]=\frac{[\text{energía}]}{[\text{longitud}]^3[\text{temperatura}]^4}$$

Con $[\text{energía}]=ML^2\tau^{-2}$, donde $\tau$ es el tiempo y $\Theta$ la temperatura, también es $[K]=ML^{-1}\tau^{-2}\Theta^{-4}$.

(b) **(i)** El campo en una cavidad se descompone en modos normales, y cada uno es un oscilador con su frecuencia. El factor $\frac{8\pi\nu^2}{c^3}d\nu$ es el **número de modos por unidad de volumen** con frecuencia entre $\nu$ y $\nu+d\nu$. Ya incluye las dos polarizaciones de la luz.

El otro factor, $\frac{h\nu}{e^{h\nu/k_BT}-1}$, es entonces la energía media de cada modo.

**(ii)** Si $h\nu\ll k_BT$, el exponente es pequeño y $e^{h\nu/k_BT}\approx1+h\nu/k_BT$. La energía media de un modo queda:

$$\frac{h\nu}{e^{h\nu/k_BT}-1}\approx\frac{h\nu}{h\nu/k_BT}=k_BT$$

Entonces la distribución es:

$$\nu^3f\left(\frac\nu T\right)\approx\frac{8\pi\nu^2}{c^3}k_BT$$

Es la ley de Rayleigh-Jeans, donde ya no aparece $h$.

**(iii)** Es lo que da la física clásica con el **teorema de equipartición**. Cada término cuadrático de la energía aporta $\frac12k_BT$. Un oscilador tiene dos, el cinético y el potencial, así que su energía media es $k_BT$ para cualquier frecuencia.

La física clásica aplica ese valor a todas las frecuencias. Como el número de modos crece con $\nu^2$, la energía total sería infinita. La fórmula de Planck lo evita, porque los modos con $h\nu\gg k_BT$ casi no tienen energía.

(c) **Dimensiones de las constantes.** Con $L$, $M$ y $\tau$ para longitud, masa y tiempo:

$$[G]=L^3M^{-1}\tau^{-2},\quad[\hbar]=ML^2\tau^{-1},\quad[c]=L\tau^{-1}$$

**Tiempo.** Buscamos $t_P=G^\alpha\hbar^\beta c^\gamma$. Las potencias de cada dimensión deben coincidir:

$$\begin{aligned}L:&\quad3\alpha+2\beta+\gamma=0\\M:&\quad-\alpha+\beta=0\\\tau:&\quad-2\alpha-\beta-\gamma=1\end{aligned}$$

La segunda da $\alpha=\beta$. La primera da entonces $\gamma=-5\alpha$, y la tercera, $-3\alpha+5\alpha=1$. Por lo tanto, $\alpha=\beta=\frac12$ y $\gamma=-\frac52$:

$$t_P=\sqrt{\frac{\hbar G}{c^5}}$$

**Distancia.** Es lo que recorre la luz en ese tiempo:

$$l_P=ct_P=\sqrt{\frac{\hbar G}{c^3}}$$

**Masa.** Como $\hbar$ es energía por tiempo, $\hbar/t_P$ es una energía, y dividida entre $c^2$ es una masa:

$$m_P=\frac\hbar{c^2t_P}=\sqrt{\frac{\hbar c}G}$$

**Temperatura.** Dividimos la energía $m_Pc^2$ entre $k_B$:

$$T_P=\frac{m_Pc^2}{k_B}=\sqrt{\frac{\hbar c^5}{Gk_B^2}}$$

**Valores.** Usamos $\hbar\approx10^{-34}$ J s, $G\approx7\times10^{-11}$ N m²/kg², $c=3\times10^8$ m/s y $k_B\approx1{,}4\times10^{-23}$ J/K:

$$t_P\approx\sqrt{\frac{7\times10^{-45}}{2{,}4\times10^{42}}}\approx5\times10^{-44}\text{ s}$$

$$l_P=ct_P\approx1{,}6\times10^{-35}\text{ m}$$

$$m_P\approx\sqrt{\frac{3\times10^{-26}}{7\times10^{-11}}}\approx2\times10^{-8}\text{ kg}$$

$$T_P\approx\frac{2\times10^{-8}\cdot9\times10^{16}}{1{,}4\times10^{-23}}\approx1{,}4\times10^{32}\text{ K}$$

Los órdenes de magnitud son $10^{-44}$ s, $10^{-35}$ m, $10^{-8}$ kg y $10^{32}$ K.
