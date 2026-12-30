---
title: Capa antirreflectante sobre vidrio
topics: [ondas]
paper: false
---
# pt
Uma camada fina de um material transparente de índice de refração 1,30 cobre a superfície de um vidro de índice de refração 1,50.

Qual deve ser a espessura mínima da camada para que não haja reflexão de luz monocromática de comprimento de onda de 520 nm que incide normalmente na camada?

- [x] 100 nm
- [ ] 130 nm
- [ ] 200 nm
- [ ] 260 nm
- [ ] 400 nm

# es
Una capa delgada de un material transparente de índice de refracción 1,30 cubre la superficie de un vidrio de índice de refracción 1,50.

¿Cuál debe ser el espesor mínimo de la capa para que no haya reflexión de luz monocromática de longitud de onda de 520 nm que incide normalmente sobre la capa?

# pistas
1. Interfieren dos rayos reflejados: uno en la cara de arriba de la capa y otro en la frontera con el vidrio. Se busca que se cancelen.
2. Un reflejo se invierte cuando la luz rebota en un medio de mayor índice. Revisa si eso pasa en una cara, en la otra o en ambas.
3. Dentro de la capa, la longitud de onda es $\lambda/n$, y el segundo rayo la recorre de ida y vuelta.

# errores

1. Usa la longitud de onda en el aire. Dentro de la capa es $\frac{520}{1{,}30}=400\un{nm}$, y el espesor es la cuarta parte.
2. Cuenta una sola inversión de fase. Las dos reflexiones ocurren hacia un índice mayor, así que las dos invierten la onda. Con $200\un{nm}$ la reflexión es máxima.
3. Es media longitud de onda en el aire. Hay que usar la de dentro de la capa, $400\un{nm}$, y basta un cuarto.
4. Es una longitud de onda completa dentro de la capa. Las dos ondas reflejadas salen en fase y la reflexión es máxima.

# solución
**Los dos reflejos.** Una parte de la luz se refleja en la superficie de la capa, y otra entra y se refleja en el vidrio. Para que no haya reflexión, las dos deben cancelarse.

**Las inversiones.** Un reflejo se invierte cuando la luz llega a un medio con índice mayor. Los índices crecen en el camino: aire (1,00), capa (1,30) y vidrio (1,50). Los dos reflejos se invierten, y eso no crea diferencia entre ellos.

**La diferencia de camino.** Solo cuenta el recorrido extra del segundo reflejo. A incidencia normal, atraviesa la capa de ida y de vuelta: $2e$, donde $e$ es el espesor. Dentro de la capa, la longitud de onda es $\lambda/n$. Las ondas se cancelan si el recorrido extra es un número impar de medias longitudes de onda:

$$2e=\left(m+\frac12\right)\frac\lambda n,\qquad m=0,1,2,\dots$$

**El espesor mínimo.** Corresponde a $m=0$:

$$2e=\frac\lambda{2n}\quad\Rightarrow\quad e=\frac\lambda{4n}$$

$$e=\frac{520\un{nm}}{4(1{,}30)}=\frac{520\un{nm}}{5{,}2}=100\un{nm}$$

**Comprobación.** Dentro de la capa, $\lambda/n=520/1{,}30=400\un{nm}$. El recorrido de ida y vuelta es $200\un{nm}$, justo media longitud de onda.

**Error común.** Usar la longitud de onda en el aire da $520/4=130\un{nm}$. Contar una sola inversión da $200\un{nm}$. Las dos están entre las opciones.
