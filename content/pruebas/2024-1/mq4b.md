---
title: Energía media de una superposición en el oscilador
topics: [oscilador, formalismo]
paper: false
---
# pt
O operador Hamiltoniano de um oscilador harmônico quântico é dado por $H=\hbar\omega(a^\dagger a+1/2)$, com $a^\dagger a\ket{n}=n\ket{n}$ e $\ket{n}$ o autoestado de $H$ referente ao $n$-ésimo nível de energia do oscilador. Seja $\ket{\psi}=\sqrt{0{,}3}\ket{2}+\sqrt{0{,}7}\ket{3}$ o estado de sobreposição normalizado de um dado oscilador em um dado instante de tempo. O valor esperado da energia desse oscilador é

- [x] $3{,}2\,\hbar\omega$
- [ ] $3{,}2\,\hbar\omega^2$
- [ ] $0{,}5\,\hbar\omega$
- [ ] $0{,}5\,\hbar\omega^2$
- [ ] $\hbar\omega$

# es
El operador hamiltoniano de un oscilador armónico cuántico es $H=\hbar\omega(a^\dagger a+1/2)$, con $a^\dagger a\ket{n}=n\ket{n}$ y $\ket{n}$ el autoestado de $H$ correspondiente al $n$-ésimo nivel de energía del oscilador. Sea $\ket{\psi}=\sqrt{0{,}3}\ket{2}+\sqrt{0{,}7}\ket{3}$ el estado de superposición normalizado de cierto oscilador en cierto instante. El valor esperado de la energía de ese oscilador es

# pistas
1. ¿Qué energía tiene $\ket{2}$? ¿Y $\ket{3}$?
2. La probabilidad de cada energía es el módulo al cuadrado de su coeficiente.

# errores

1. Tiene el número correcto, pero $\hbar\omega^2$ no tiene unidades de energía.
2. Es la energía del nivel $n=0$, que no forma parte de este estado.
3. $\hbar\omega^2$ no tiene unidades de energía. Además, $0{,}5$ corresponde al nivel $n=0$, que no forma parte de este estado.
4. Queda por debajo de los dos niveles que forman el estado, $2{,}5\,\hbar\omega$ y $3{,}5\,\hbar\omega$.

# solución
Las energías son $E_n=\hbar\omega(n+\frac12)$: $E_2=2{,}5\,\hbar\omega$ y $E_3=3{,}5\,\hbar\omega$. Sus probabilidades son los coeficientes al cuadrado, $0{,}3$ y $0{,}7$. El valor esperado es la suma de cada energía por su probabilidad:

$$\mean{H}=\left(0{,}3\cdot2{,}5+0{,}7\cdot3{,}5\right)\hbar\omega$$

$$\mean{H}=\left(0{,}75+2{,}45\right)\hbar\omega=3{,}2\,\hbar\omega$$

**Comprobación.** El promedio cae entre $2{,}5\,\hbar\omega$ y $3{,}5\,\hbar\omega$, más cerca del nivel más probable. Las opciones con $\hbar\omega^2$ no tienen unidades de energía.

**Atajo.** $\mean{n}=2{,}7$, y basta sumarle $\frac12$.
