---
title: Medio oscilador con una pared en el origen
topics: [oscilador, potenciales-1d]
paper: false
---
# pt
Uma partícula quântica move-se ao longo de uma linha reta, sendo a sua posição identificada pela variável $x$. A partícula está sujeita ao potencial

$$V(x)=\begin{cases}\infty,&x<0\\\frac12m\omega^2x^2,&x>0.\end{cases}$$

Analise as três afirmações seguintes sobre as energias dos estados estacionários do sistema e escolha abaixo a alternativa correta.

I. As energias são $E_n=\hbar\omega\,(n+1/2)$, $n=0,1,2,\dots$
II. As energias são $E_n=\hbar\omega\,(n+1/2)$, $n=1,3,5,\dots$
III. As energias são $E_n=\hbar\omega\,(n+1/2)$, $n=0,2,4,\dots$

- [x] Apenas a afirmação II está correta.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação III está correta.
- [ ] Todas as afirmações são equivalentes.
- [ ] Nenhuma das afirmações está correta.

# es
Una partícula cuántica se mueve a lo largo de una línea recta y su posición se identifica con la variable $x$. La partícula está sujeta al potencial

$$V(x)=\begin{cases}\infty,&x<0\\\frac12m\omega^2x^2,&x>0.\end{cases}$$

Analiza las tres afirmaciones siguientes sobre las energías de los estados estacionarios del sistema y elige la alternativa correcta.

I. Las energías son $E_n=\hbar\omega\,(n+1/2)$, $n=0,1,2,\dots$
II. Las energías son $E_n=\hbar\omega\,(n+1/2)$, $n=1,3,5,\dots$
III. Las energías son $E_n=\hbar\omega\,(n+1/2)$, $n=0,2,4,\dots$

- [x] Solo la afirmación II es correcta.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Todas las afirmaciones son equivalentes.
- [ ] Ninguna de las afirmaciones es correcta.

# pistas
1. ¿Cuánto debe valer $\psi$ en $x=0$, junto a la pared infinita?
2. Para $x>0$ la ecuación es la misma que la del oscilador completo. Las soluciones que decaen en el infinito ya las conoces.
3. Fíjate en la paridad de las autofunciones del oscilador completo.

# errores

1. Son las energías del oscilador completo, sin la pared. La pared exige $\psi(0)=0$, y solo la cumplen los $n$ impares.
2. Los estados con $n$ par no se anulan en $x=0$, y la pared exige que se anulen.
3. Las tres listas son distintas: dan energías mínimas diferentes. La correcta empieza en $n=1$, con $\frac32\hbar\omega$.
4. La II es correcta. Los estados impares del oscilador ya se anulan en $x=0$, así que cumplen la condición de la pared.

# solución
**Paso 1: la condición en la pared.** En $x<0$ el potencial es infinito, así que ahí $\psi=0$. La función de onda es continua, y por eso

$$\psi(0)=0$$

**Paso 2: la ecuación en $x>0$.** Es la misma que la del oscilador armónico completo:

$$-\frac{\hbar^2}{2m}\psi''+\frac12m\omega^2x^2\,\psi=E\psi$$

Además $\psi$ debe anularse cuando $x\to\infty$, para poder normalizarla.

**Paso 3: qué soluciones sirven.** Una solución del medio oscilador que cumple $\psi(0)=0$ se puede extender a $x<0$ como función impar, $\psi(-x)=-\psi(x)$. La extensión cumple la ecuación del oscilador completo en toda la recta, así que es una de sus autofunciones. Y al revés: toda autofunción impar del oscilador completo se anula en el origen y sirve aquí.

Las autofunciones del oscilador completo tienen la paridad de $n$:

- Con $n=0,2,4,\dots$ son pares. Tienen en $x=0$ un valor distinto de cero, y la pared no lo permite.
- Con $n=1,3,5,\dots$ son impares. Se anulan en $x=0$.

Solo quedan las impares, y conservan su energía:

$$E_n=\hbar\omega\left(n+\frac12\right),\quad n=1,3,5,\dots$$

La afirmación II es correcta, y las otras dos no: I incluye los $n$ pares y III tiene solo los pares.

**Comprobación.** El estado fundamental tiene $E_1=\frac32\hbar\omega$, más que el $\frac12\hbar\omega$ del oscilador completo. Es lo esperado: la pared encierra a la partícula en menos espacio y eso sube su energía. La primera autofunción, proporcional a $x\,e^{-m\omega x^2/2\hbar}$, no tiene ceros en $x>0$, como corresponde a un estado fundamental.

**Error común.** Elegir los $n$ pares porque incluyen el $n=0$. La gaussiana del estado fundamental tiene su máximo justo en $x=0$, donde la pared exige un cero.
