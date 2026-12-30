---
title: Rotor rígido en un campo magnético
topics: [momento-angular]
paper: false
---
# pt
O hamiltoniano de um rotor rígido sob a ação de um campo magnético pode ser escrito em termos das componentes $L_x$, $L_y$ e $L_z$ do momento angular,

$$H=AL^2+B\hbar L_z,$$

onde $A$ e $B$ são constantes reais e $L^2=L_x^2+L_y^2+L_z^2$. Analise as três afirmações abaixo sobre esse sistema e escolha a alternativa correta.

I. Para $A\neq0$ e $B\neq0$, o hamiltoniano $H$ e o operador $L_x$ são observáveis compatíveis.
II. Para $A\neq0$ e $B=0$, os níveis de energia são discretos, podendo apresentar degenerescências.
III. O estado $\ket\psi=\ket{2,1}$, onde $\ket{l,m}$ são os autovetores simultâneos dos operadores $L^2$ e $L_z$, é um autoestado do hamiltoniano com autovalor $E=(4A+B)\hbar^2$

- [x] Apenas a afirmação II está correta.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação III está correta.
- [ ] Apenas as afirmações I e II estão corretas.
- [ ] Apenas as afirmações II e III estão corretas.

# es
El hamiltoniano de un rotor rígido bajo la acción de un campo magnético se puede escribir en términos de las componentes $L_x$, $L_y$ y $L_z$ del momento angular,

$$H=AL^2+B\hbar L_z,$$

donde $A$ y $B$ son constantes reales y $L^2=L_x^2+L_y^2+L_z^2$. Analiza las tres afirmaciones sobre este sistema y elige la alternativa correcta.

I. Para $A\neq0$ y $B\neq0$, el hamiltoniano $H$ y el operador $L_x$ son observables compatibles.
II. Para $A\neq0$ y $B=0$, los niveles de energía son discretos y pueden presentar degeneraciones.
III. El estado $\ket\psi=\ket{2,1}$, donde $\ket{l,m}$ son los autovectores simultáneos de los operadores $L^2$ y $L_z$, es un autoestado del hamiltoniano con autovalor $E=(4A+B)\hbar^2$

- [x] Solo la afirmación II es correcta.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Solo las afirmaciones I y II son correctas.
- [ ] Solo las afirmaciones II y III son correctas.

# pistas
1. Dos observables son compatibles si conmutan. $L^2$ conmuta con las tres componentes. ¿Y $L_z$ con $L_x$?
2. Con $B=0$ queda $H=AL^2$. ¿De qué número cuántico depende la energía?
3. Recuerda que $L^2\ket{l,m}=\hbar^2l(l+1)\ket{l,m}$ y $L_z\ket{l,m}=\hbar m\ket{l,m}$.

# errores

1. La I es falsa: $L_x$ no conmuta con $L_z$, que aparece en $H$. Y la II es correcta: con $B=0$ la energía solo depende de $l$.
2. La III es falsa: usa $l^2=4$ en lugar de $l(l+1)=6$. Y la II es correcta: con $B=0$ la energía solo depende de $l$.
3. La I es falsa. $L_x$ conmuta con $L^2$, pero no con $L_z$, y $H$ contiene los dos.
4. La III es falsa. Usa $l^2=4$ en lugar de $l(l+1)=6$: la energía es $(6A+B)\hbar^2$.

# solución
Se revisa cada afirmación por separado.

**I es falsa.** Dos observables son compatibles si conmutan. $L^2$ conmuta con todas las componentes del momento angular, y solo queda el otro término:

$$[H,L_x]=A[L^2,L_x]+B\hbar[L_z,L_x]$$

La regla de conmutación es $[L_z,L_x]=i\hbar L_y$:

$$[H,L_x]=0+B\hbar\,(i\hbar L_y)=i\hbar^2BL_y$$

Con $B\neq0$ no es cero, así que no son compatibles.

**II es verdadera.** Con $B=0$ queda $H=AL^2$. Los estados $\ket{l,m}$ son sus autoestados, con energía

$$E_l=A\hbar^2l(l+1),\qquad l=0,1,2,\ldots$$

Los valores son discretos. La energía no depende de $m$, y para cada $l$ hay $2l+1$ valores de $m$, de $-l$ a $l$. Todos los niveles con $l\geq1$ están degenerados.

**III es falsa.** El estado $\ket{2,1}$ sí es autoestado de $H$, porque lo es de $L^2$ y de $L_z$. Falta ver el autovalor, con $l=2$ y $m=1$:

$$L^2\ket{2,1}=\hbar^2\,2(2+1)\ket{2,1}=6\hbar^2\ket{2,1}$$

$$L_z\ket{2,1}=\hbar\ket{2,1}$$

$$E=A(6\hbar^2)+B\hbar(\hbar)=(6A+B)\hbar^2$$

El enunciado dice $4A$, no $6A$.

Solo la II es correcta.

**Comprobación.** Con $B\neq0$ la energía es $E=A\hbar^2l(l+1)+B\hbar^2m$. El campo separa los $2l+1$ estados de cada nivel, como en el efecto Zeeman, y la degeneración de la II desaparece.

**Error común.** Dar por buena la III usando $l^2=4$ en lugar de $l(l+1)=6$.
