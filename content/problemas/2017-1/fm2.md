---
title: Electrón que excita un átomo de hidrógeno
topics: [atomos, cuantos]
---

# pt

Um elétron com energia cinética $E_\text{cin}=22$ eV colide com um átomo de hidrogênio que se encontra inicialmente no estado fundamental. Apenas uma parte da energia do elétron incidente é transferida para o átomo, que passa para um estado excitado com número quântico $n$. Decorrido um intervalo de tempo $\Delta t$ após a colisão, o átomo decai para o estado fundamental, emitindo um fóton com energia igual a 10,2 eV.

(a) Usando a aproximação não relativística, determine o comprimento de onda de de Broglie $\lambda$ do elétron incidente.

(b) Determine o número quântico $n$ do estado excitado do átomo de hidrogênio.

(c) Calcule a incerteza na energia do fóton emitido sabendo que $\Delta t=10^{-8}$ s.

(d) Justifique a aproximação não relativística utilizada no item (a).

# es

Un electrón con energía cinética $E_\text{cin}=22$ eV choca con un átomo de hidrógeno que está inicialmente en el estado fundamental. Solo una parte de la energía del electrón incidente pasa al átomo, que queda en un estado excitado con número cuántico $n$. Tras un intervalo de tiempo $\Delta t$ después del choque, el átomo decae al estado fundamental y emite un fotón de 10,2 eV.

(a) Con la aproximación no relativista, determina la longitud de onda de De Broglie $\lambda$ del electrón incidente.

(b) Determina el número cuántico $n$ del estado excitado del átomo de hidrógeno.

(c) Calcula la incertidumbre en la energía del fotón emitido si $\Delta t=10^{-8}$ s.

(d) Justifica la aproximación no relativista usada en (a).

# pistas

(a) $\lambda=h/p$ con $p=\sqrt{2m_eE_\text{cin}}$. Es cómodo usar $hc=1240$ eV·nm y $m_ec^2=0{,}511$ MeV.

(b) Los niveles son $E_n=-13{,}6\ \text{eV}/n^2$. La energía del fotón es $E_n-E_1$.

(c) $\Delta E\,\Delta t\ge\hbar/2$, y $\Delta t$ es el tiempo que dura el estado excitado.

(d) Compara la energía cinética con la energía en reposo del electrón.

# resultados

(a) $\lambda=\dfrac h{\sqrt{2m_eE_\text{cin}}}\approx0{,}26\ \text{nm}$

(b) $n=2$

(c) $\Delta E\ge\dfrac\hbar{2\Delta t}\approx3\times10^{-8}\ \text{eV}$. La estimación $\hbar/\Delta t\approx7\times10^{-8}$ eV también vale.

(d) Tu respuesta debe decir que $E_\text{cin}=22$ eV es mucho menor que $m_ec^2=511$ keV, o que $v/c\approx0{,}009\ll1$.

# solución

(a) **Momento.** De $E_\text{cin}=p^2/2m_e$ sale $p=\sqrt{2m_eE_\text{cin}}$. Multiplicamos por $c$ para trabajar en eV:

$$pc=\sqrt{2(m_ec^2)E_\text{cin}}$$

$$pc=\sqrt{2(5{,}11\times10^5)(22)}\approx4{,}74\times10^3\ \text{eV}$$

**Longitud de onda.**

$$\lambda=\frac hp=\frac{hc}{pc}=\frac{1240\ \text{eV·nm}}{4{,}74\times10^3\ \text{eV}}$$

$$\lambda\approx0{,}26\ \text{nm}$$

(b) El fotón se lleva la diferencia entre los dos niveles:

$$13{,}6\left(1-\frac1{n^2}\right)=10{,}2$$

$$\frac1{n^2}=1-\frac{10{,}2}{13{,}6}=\frac14\;\Rightarrow\;n=2$$

(c) El estado excitado dura $\Delta t$, así que su energía tiene una incertidumbre mínima, y el fotón la hereda. El estado fundamental es estable y no aporta ninguna:

$$\Delta E\ge\frac\hbar{2\Delta t}=\frac{6{,}58\times10^{-16}\ \text{eV·s}}{2(10^{-8}\ \text s)}$$

$$\Delta E\ge3{,}3\times10^{-8}\ \text{eV}$$

Es unas $3\times10^{-9}$ veces la energía del fotón.

(d) **Energías.** La energía cinética es muy pequeña frente a la energía en reposo:

$$\frac{E_\text{cin}}{m_ec^2}=\frac{22}{5{,}11\times10^5}\approx4\times10^{-5}$$

**Velocidad.**

$$\frac vc=\frac{pc}{m_ec^2}=\frac{4{,}74\times10^3}{5{,}11\times10^5}\approx0{,}009$$

**Error que se comete.** El momento relativista cumple $(pc)^2=E_\text{cin}^2+2m_ec^2E_\text{cin}$. El término que ignoramos, $E_\text{cin}^2$, cambia $\lambda$ en una parte en $10^5$.
