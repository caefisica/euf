---
title: Componente z posible con un momento angular de √6 ħ
topics: [atomos]
paper: false
---
# pt
Um átomo de hidrogênio encontra-se em um estado estacionário no qual o momento angular orbital do elétron tem módulo $\sqrt6\,\hbar$. Um valor possível para a componente $z$ do momento angular orbital do elétron é

- [x] $\hbar$
- [ ] $\sqrt6\,\hbar$
- [ ] $3\hbar$
- [ ] $\dfrac52\hbar$
- [ ] $\dfrac{\sqrt6}{2}\hbar$

# es
Un átomo de hidrógeno está en un estado estacionario en el que el momento angular orbital del electrón tiene módulo $\sqrt6\,\hbar$. Un valor posible para la componente $z$ del momento angular orbital del electrón es

# pistas
1. El módulo del momento angular orbital es $\hbar\sqrt{\ell(\ell+1)}$. ¿Qué $\ell$ da $\sqrt6$?
2. La componente $z$ solo toma los valores $m_\ell\hbar$.
3. $m_\ell$ es entero y va de $-\ell$ a $\ell$.

# errores
1. Pone todo el momento angular a lo largo de $z$. No se puede: $L_x$ y $L_y$ serían cero a la vez, y no conmutan con $L_z$.
2. Es mayor que el módulo, $\sqrt6\,\hbar\approx2{,}45\hbar$. Una componente no puede superar al vector.
3. El momento angular orbital solo tiene componentes enteras en unidades de $\hbar$. Además, $2{,}5\hbar$ es mayor que el módulo.
4. No es un múltiplo entero de $\hbar$. La componente $z$ no es una fracción cualquiera del módulo.

# solución
El módulo y la componente $z$ del momento angular orbital están cuantizados por los números $\ell$ y $m_\ell$.

**Número $\ell$.** El módulo es

$$L=\hbar\sqrt{\ell(\ell+1)}=\sqrt6\,\hbar\quad\Rightarrow\quad\ell(\ell+1)=6$$

La solución positiva es $\ell=2$.

**Componente $z$.** Vale $L_z=m_\ell\hbar$, con $m_\ell$ entero entre $-\ell$ y $\ell$:

$$L_z\in\{-2\hbar,\,-\hbar,\,0,\,\hbar,\,2\hbar\}$$

De los valores propuestos, solo $\hbar$ está en la lista.

**Comprobación.** El mayor valor de $L_z$ es $2\hbar$, menor que $\sqrt6\,\hbar\approx2{,}45\hbar$. El vector nunca queda alineado del todo con el eje $z$.
