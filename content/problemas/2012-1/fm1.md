---
title: Modelo de Bohr, litio ionizado y serie de Balmer
topics: [atomos]
---

# pt

(a) Utilize a relação de de Broglie para o comprimento de onda associado a uma partícula e obtenha a relação de quantização do momento angular de um elétron em movimento orbital atômico, no modelo de Bohr ($L=n\hbar$, com $n=1,2,3,\ldots$).

(b) Use a expressão acima para mostrar que as energias associadas aos estados eletrônicos permitidos em um átomo de hidrogênio são dadas por

$$E_n=-\frac{m_ee^4}{8\epsilon_0^2h^2n^2},$$

onde $e$ e $m_e$ são a carga e a massa do elétron, respectivamente.

(c) Calcule a energia de ionização do Lítio duplamente ionizado ($Z=3$) sabendo que a energia de ionização do hidrogênio é 13,6 eV.

(d) Em espectroscopia, a série de Balmer está associada a um subconjunto de transições nas quais o elétron do átomo de H vai de um estado excitado ao estado final caracterizado por $n_f=2$. Nesta série, a linha denominada por $H_\beta$ corresponde a transição a partir do estado com $n_i=4$. Estime o comprimento de onda da linha $H_\beta$ e situe a mesma em alguma região do espectro eletromagnético.

# es

(a) Usa la relación de De Broglie para la longitud de onda asociada a una partícula y obtén la relación de cuantización del momento angular de un electrón en movimiento orbital atómico, en el modelo de Bohr ($L=n\hbar$, con $n=1,2,3,\ldots$).

(b) Usa la expresión anterior para mostrar que las energías asociadas a los estados electrónicos permitidos en un átomo de hidrógeno son

$$E_n=-\frac{m_ee^4}{8\epsilon_0^2h^2n^2},$$

donde $e$ y $m_e$ son la carga y la masa del electrón, respectivamente.

(c) Calcula la energía de ionización del litio doblemente ionizado ($Z=3$) si la energía de ionización del hidrógeno es 13,6 eV.

(d) En espectroscopia, la serie de Balmer está asociada a un subconjunto de transiciones en las que el electrón del átomo de H va de un estado excitado al estado final caracterizado por $n_f=2$. En esta serie, la línea llamada $H_\beta$ corresponde a la transición desde el estado con $n_i=4$. Estima la longitud de onda de la línea $H_\beta$ y ubícala en alguna región del espectro electromagnético.

# pistas

(a) En una órbita estable cabe un número entero de longitudes de onda.

(b) La fuerza de Coulomb es la centrípeta. Elimina $v$ con $m_evr=n\hbar$ y halla $r_n$.

(c) Al $\text{Li}^{2+}$ le queda un solo electrón. Reemplaza $e^2$ por $Ze^2$ en la fuerza.

(d) $hc\approx1240\text{ eV·nm}$.

# resultados

(a) Tu respuesta debe incluir $2\pi r=n\lambda$ y $\lambda=\dfrac h{m_ev}$.

(b) Tu respuesta debe incluir:

- $r_n=\dfrac{\epsilon_0h^2n^2}{\pi m_ee^2}$
- $E=-\dfrac{e^2}{8\pi\epsilon_0r}$

(c) $122$ eV

(d) $\lambda\approx486$ nm, luz visible (azul verdosa)

# solución

(a) **Onda estacionaria.** La onda del electrón debe cerrarse sobre sí misma al dar una vuelta:

$$2\pi r=n\lambda=\frac{nh}{m_ev}$$

$$L=m_evr=\frac{nh}{2\pi}=n\hbar$$

(b) **Fuerza centrípeta.**

$$\frac{e^2}{4\pi\epsilon_0r^2}=\frac{m_ev^2}r\;\Rightarrow\;m_ev^2=\frac{e^2}{4\pi\epsilon_0r}$$

**Radio.** Con $v=n\hbar/m_er$:

$$\frac{n^2\hbar^2}{m_er^2}=\frac{e^2}{4\pi\epsilon_0r}$$

$$r_n=\frac{4\pi\epsilon_0\hbar^2n^2}{m_ee^2}=\frac{\epsilon_0h^2n^2}{\pi m_ee^2}$$

**Energía.** La cinética es la mitad de la potencial, con signo opuesto:

$$E=\frac{m_ev^2}2-\frac{e^2}{4\pi\epsilon_0r}=-\frac{e^2}{8\pi\epsilon_0r}$$

$$E_n=-\frac{e^2}{8\pi\epsilon_0}\cdot\frac{\pi m_ee^2}{\epsilon_0h^2n^2}=-\frac{m_ee^4}{8\epsilon_0^2h^2n^2}$$

(c) **Un electrón y un núcleo de carga $Ze$.** En la fuerza y en la energía potencial, $e^2$ pasa a ser $Ze^2$. Como $E_n$ lleva $(e^2)^2$:

$$E_n=-\frac{Z^2\cdot13{,}6\text{ eV}}{n^2}$$

**Ionización desde $n=1$.**

$$E_{ion}=3^2\cdot13{,}6\approx122\text{ eV}$$

(d) **Energía del fotón.**

$$\Delta E=13{,}6\bigg(\frac1{2^2}-\frac1{4^2}\bigg)=13{,}6\cdot\frac3{16}=2{,}55\text{ eV}$$

**Longitud de onda.**

$$\lambda=\frac{hc}{\Delta E}\approx\frac{1240\text{ eV·nm}}{2{,}55\text{ eV}}\approx486\text{ nm}$$

Está en el visible, que va de unos 400 a 700 nm, entre el azul y el verde.
