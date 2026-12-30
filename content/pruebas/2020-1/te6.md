---
title: Dos iones de espín 1 con energía fija
topics: [ensembles, probabilidad]
paper: false
---
# pt
Considere um sistema formado por dois íons magnéticos de spin 1 interagindo com o campo externo $h$, cujo Hamiltoniano então é dado por

$$H=-g\mu_Bh(m_1+m_2),$$

onde $m_i$ são variáveis que indexam as projeções dos spins dos íons magnéticos: $m_i=0,\pm1$. O sistema está isolado e possui energia total fixa $E=-g\mu_Bh$.

Usando o postulado fundamental da mecânica estatística, podemos dizer que o número total de estados microscópicos acessíveis do sistema com essa energia e a probabilidade de ocorrência de qualquer particular configuração dentre estas são, respectivamente:

- [x] $2$ e $1/2$
- [ ] $4$ e $1/4$
- [ ] $4$ e $1/2$
- [ ] $9$ e $1/9$
- [ ] $9$ e $2/9$

# es
Considera un sistema formado por dos iones magnéticos de espín 1 que interactúan con el campo externo $h$. Su hamiltoniano es

$$H=-g\mu_Bh(m_1+m_2),$$

donde $m_i$ son variables que indican las proyecciones de los espines de los iones magnéticos: $m_i=0,\pm1$. El sistema está aislado y tiene energía total fija $E=-g\mu_Bh$.

Con el postulado fundamental de la mecánica estadística podemos decir que el número total de estados microscópicos accesibles del sistema con esa energía y la probabilidad de que ocurra una configuración particular entre ellas son, respectivamente:

- [x] $2$ y $1/2$
- [ ] $4$ y $1/4$
- [ ] $4$ y $1/2$
- [ ] $9$ y $1/9$
- [ ] $9$ y $2/9$

# pistas
1. La energía está fija. ¿Qué condición impone eso sobre $m_1+m_2$?
2. Escribe las parejas $(m_1,m_2)$ que cumplen esa condición.
3. En un sistema aislado, todos los estados accesibles son igualmente probables.

# errores

1. $4$ es el total de estados de dos espines $\frac12$. Con espín 1 y esta energía solo quedan dos: $(1,0)$ y $(0,1)$.
2. Los dos valores se contradicen: con $4$ estados igualmente probables, cada uno tendría $\frac14$. Con esta energía solo hay dos.
3. Cuenta los nueve estados posibles y olvida que la energía está fija. Solo dos cumplen $m_1+m_2=1$.
4. $\frac29$ sería la probabilidad de tener esta energía si los nueve estados fueran igualmente probables. Aquí la energía ya está fija.

# solución
**Paso 1: la condición sobre los espines.** La energía está fija en $E=-g\mu_Bh$. La igualamos al hamiltoniano:

$$-g\mu_Bh(m_1+m_2)=-g\mu_Bh$$

Dividimos entre $-g\mu_Bh$:

$$m_1+m_2=1$$

**Paso 2: contar los estados.** Cada $m_i$ puede valer $-1$, $0$ o $1$. Probamos los tres valores de $m_1$:

- Si $m_1=1$, hace falta $m_2=0$. Es posible.
- Si $m_1=0$, hace falta $m_2=1$. Es posible.
- Si $m_1=-1$, haría falta $m_2=2$. No existe.

Los estados accesibles son $(1,0)$ y $(0,1)$. Son distintos, porque dicen qué ion tiene cada proyección. Entonces $\Omega=2$.

**Paso 3: la probabilidad.** El postulado fundamental dice que, en un sistema aislado en equilibrio, todos los estados accesibles son igualmente probables:

$$P=\frac1\Omega=\frac12$$

**Comprobación.** Sin fijar la energía hay $3\times3=9$ estados. Los valores $m_1+m_2=2,1,0,-1,-2$ aparecen $1$, $2$, $3$, $2$ y $1$ veces, que suman $9$. El valor $1$ aparece dos veces, como contamos.

**Error común.** Responder $9$ y $1/9$ es contar todos los estados y olvidar que la energía está fija. $2/9$ sería la probabilidad de tener esta energía si los nueve estados fueran igualmente probables, que es otra pregunta.
