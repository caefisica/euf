---
title: Colisiones de protones relativistas
topics: [relatividad]
---

# pt

O acelerador de partículas LHC ("Large Hadron Collider") produz feixes de prótons com velocidades relativísticas e energias (medidas no referencial do laboratório, $S$) da ordem de teraelétron-volts ($1{,}0\text{ TeV}=1{,}0\times10^{12}\text{ eV}$).

(a) Um próton possui energia relativística total igual a 5,0 TeV, medida no referencial $S$ do laboratório. Calcule a velocidade desse próton (no referencial $S$) considerando-se que a sua energia de repouso é igual a $1{,}0\text{ GeV}=1{,}0\times10^9\text{ eV}$. Dica: Como a velocidade do próton é muito próxima à velocidade da luz no vácuo, $c$, use $v=(1-\Delta)c$ e encontre o valor de $\Delta$. Lembre-se que $\sqrt{1-\varepsilon}\simeq1-\dfrac\varepsilon2$ se $\varepsilon\ll1$.

(b) Um próton $A$, com energia relativística total $E_A$, colide frontalmente com outro próton $B$ com a mesma energia e viajando em sentido contrário no referencial $S$. Suponha que esta colisão produza uma partícula $X$ não vista anteriormente através da reação $A+B\Rightarrow X$. Calcule a massa de repouso da partícula $X$ em termos de $E_A$.

(c) Em outro experimento, um próton $C$, com fator relativístico $\gamma$ (medido no referencial do laboratório $S$) e massa de repouso $m_0$, colide frontalmente com outro próton $D$ inicialmente em repouso. Suponha que esta colisão produza uma partícula $Y$ através da reação $C+D\Rightarrow Y$. Calcule a massa de repouso de $Y$ em termos de $\gamma$ e $m_0$.

# es

El acelerador de partículas LHC ("Large Hadron Collider") produce haces de protones con velocidades relativistas y energías (medidas en el sistema del laboratorio, $S$) del orden de teraelectronvoltios ($1{,}0\text{ TeV}=1{,}0\times10^{12}\text{ eV}$).

(a) Un protón tiene una energía relativista total de 5,0 TeV, medida en el sistema $S$ del laboratorio. Calcula la velocidad de este protón (en el sistema $S$) si su energía en reposo es $1{,}0\text{ GeV}=1{,}0\times10^9\text{ eV}$. Sugerencia: como la velocidad del protón es muy cercana a la de la luz en el vacío, $c$, usa $v=(1-\Delta)c$ y halla el valor de $\Delta$. Recuerda que $\sqrt{1-\varepsilon}\simeq1-\dfrac\varepsilon2$ si $\varepsilon\ll1$.

(b) Un protón $A$, con energía relativista total $E_A$, choca de frente con otro protón $B$ que tiene la misma energía y viaja en sentido contrario en el sistema $S$. Supón que este choque produce una partícula $X$ nunca antes vista mediante la reacción $A+B\Rightarrow X$. Calcula la masa en reposo de la partícula $X$ en términos de $E_A$.

(c) En otro experimento, un protón $C$, con factor relativista $\gamma$ (medido en el sistema del laboratorio $S$) y masa en reposo $m_0$, choca de frente con otro protón $D$ inicialmente en reposo. Supón que este choque produce una partícula $Y$ mediante la reacción $C+D\Rightarrow Y$. Calcula la masa en reposo de $Y$ en términos de $\gamma$ y $m_0$.

# pistas

(a) Calcula primero $\gamma=E/(m_0c^2)$ y despeja $v/c$.

(b) ¿Cuánto vale el momento total antes del choque? ¿Y la velocidad de $X$?

(c) Aquí $Y$ sale en movimiento. Usa $E^2-p^2c^2=M^2c^4$ con la energía y el momento totales.

# resultados

(a) $\Delta=2{,}0\times10^{-8}$; $v=(1-2{,}0\times10^{-8})c$

(b) $M_X=\dfrac{2E_A}{c^2}$

(c) $M_Y=m_0\sqrt{2(\gamma+1)}$

# solución

(a) **Factor relativista.**

$$\gamma=\frac E{m_0c^2}=\frac{5{,}0\times10^{12}}{1{,}0\times10^9}=5{,}0\times10^3$$

**Velocidad.** De $\gamma=1/\sqrt{1-v^2/c^2}$:

$$\frac vc=\sqrt{1-\frac1{\gamma^2}}\simeq1-\frac1{2\gamma^2}$$

$$\Delta=\frac1{2\gamma^2}=\frac1{2\cdot25\times10^6}=2{,}0\times10^{-8}$$

$$v=(1-2{,}0\times10^{-8})c$$

El protón es solo 6 m/s más lento que la luz.

(b) **Momento.** Los dos protones tienen la misma masa y la misma energía, así que sus momentos son iguales y opuestos. El total es cero y $X$ queda en reposo en $S$.

**Energía.** Toda la energía es energía en reposo de $X$:

$$2E_A=M_Xc^2$$

$$M_X=\frac{2E_A}{c^2}$$

(c) **Energía y momento totales.** $D$ solo aporta su energía en reposo:

$$E_Y=\gamma m_0c^2+m_0c^2=(\gamma+1)m_0c^2$$

$$p_Yc=\gamma m_0vc=m_0c^2\sqrt{\gamma^2-1}$$

**Masa.** Usamos $M_Y^2c^4=E_Y^2-p_Y^2c^2$:

$$M_Y^2=m_0^2\left[(\gamma+1)^2-(\gamma^2-1)\right]$$

$$M_Y^2=m_0^2\,(2\gamma+2)$$

$$M_Y=m_0\sqrt{2(\gamma+1)}$$

**Por qué se usan dos haces.** Con blanco fijo la masa crece solo como $\sqrt\gamma$. Con $\gamma=5000$ sale $M_Y\approx100\,m_0$, mientras que dos haces de esa energía dan $10\,000\,m_0$.
