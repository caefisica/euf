---
title: Cuerpo que se calienta con un reservorio
topics: [entropia]
---

# pt

Um corpo de capacidade térmica a pressão constante, $C_P$ (independente da temperatura), que se encontra inicialmente na temperatura $T_1$, é colocado em contato térmico com um reservatório térmico na temperatura $T_2$, sendo $x\equiv T_1/T_2<1$. Após o equilíbrio térmico ter sido atingido, determine:

(a) A variação da entropia do corpo.

(b) A variação da entropia do reservatório.

(c) A variação da entropia do Universo.

(d) Verifique se o resultado obtido no item (c) está de acordo com a 2ª lei da termodinâmica.

# es

Un cuerpo de capacidad térmica a presión constante $C_P$ (independiente de la temperatura), que está inicialmente a la temperatura $T_1$, se pone en contacto térmico con un reservorio térmico a la temperatura $T_2$, con $x\equiv T_1/T_2<1$. Después de alcanzado el equilibrio térmico, determina:

(a) La variación de la entropía del cuerpo.

(b) La variación de la entropía del reservorio.

(c) La variación de la entropía del universo.

(d) Verifica si el resultado de (c) está de acuerdo con la segunda ley de la termodinámica.

# pistas

(a) Imagina un calentamiento reversible, con $dS=C_P\,dT/T$. ¿Cuál es la temperatura final?

(b) El reservorio cede el calor que recibe el cuerpo, siempre a $T_2$.

(c) Suma las dos y escribe todo con $x$.

(d) Estudia el signo de $x-1-\ln x$ para $0<x<1$.

# resultados

(a) $\Delta S_c=-C_P\ln x$

(b) $\Delta S_r=-C_P(1-x)$

(c) $\Delta S_u=C_P(x-1-\ln x)$

(d) Sí. Tu respuesta debe demostrar que $x-1-\ln x>0$ para $0<x<1$.

# solución

(a) **Entropía del cuerpo.** El reservorio no cambia de temperatura, así que el cuerpo termina a $T_2$. La entropía depende solo de los estados inicial y final, y se calcula con un calentamiento reversible a presión constante:

$$\Delta S_c=\int_{T_1}^{T_2}\frac{C_P\,dT}T=C_P\ln\frac{T_2}{T_1}$$

$$\Delta S_c=-C_P\ln x$$

Es positiva, porque $x<1$.

(b) **Calor cedido.** El cuerpo recibe $Q=C_P(T_2-T_1)$, y el reservorio cede ese calor a temperatura constante:

$$\Delta S_r=-\frac Q{T_2}=-C_P\,\frac{T_2-T_1}{T_2}$$

$$\Delta S_r=-C_P(1-x)$$

(c) **Suma.**

$$\Delta S_u=\Delta S_c+\Delta S_r=C_P(x-1-\ln x)$$

(d) **Signo.** Sea $f(x)=x-1-\ln x$. En $x=1$ vale cero, y su derivada es:

$$f'(x)=1-\frac1x<0\qquad\text{para }0<x<1$$

$f$ decrece hasta llegar a cero en $x=1$, así que antes es positiva:

$$\Delta S_u>0$$

Está de acuerdo con la segunda ley: el calor pasa entre temperaturas distintas y el proceso es irreversible. Solo si $T_1=T_2$ la variación es cero.
