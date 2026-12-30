---
title: Partícula sin espín en un potencial coulombiano
topics: [hidrogeno, momento-angular, formalismo]
paper: false
---
# pt
Considere uma partícula de carga $q$, sem spin, na presença de um potencial Coulombiano. Sendo $\hat H$ o Hamiltoniano do sistema, $\hat L_x$, $\hat L_y$ e $\hat L_z$ as componentes do operador momentum angular total, com $\hat L^2=\hat L_x^2+\hat L_y^2+\hat L_z^2$ e $\hat L_\pm=\hat L_x\pm i\hat L_y$, escolha abaixo a alternativa correta.

- [x] A simetria esférica do potencial Coulombiano implica que o Hamiltoniano do sistema tem invariância rotacional e, portanto, que $\left[\hat H,\hat L^2\right]=0$.
- [ ] O espectro de energia deste sistema apresenta apenas valores discretos.
- [ ] O momentum angular total deste sistema só se conserva quando a partícula está em um estado ligado.
- [ ] A solução da equação de Schrödinger revela que nos estados estacionários a partícula descreve órbitas circulares ou elípticas bem definidas.
- [ ] O fato de que $[\hat L_\pm,\hat L^2]=0$ permite dizer que os operadores $\hat L_+$, $\hat L_-$ e $L^2$ são observáveis compatíveis.

# es
Considera una partícula de carga $q$, sin espín, en presencia de un potencial coulombiano. $\hat H$ es el hamiltoniano del sistema y $\hat L_x$, $\hat L_y$ y $\hat L_z$ son las componentes del operador momento angular total, con $\hat L^2=\hat L_x^2+\hat L_y^2+\hat L_z^2$ y $\hat L_\pm=\hat L_x\pm i\hat L_y$. Elige la alternativa correcta.

- [x] La simetría esférica del potencial coulombiano implica que el hamiltoniano del sistema tiene invariancia rotacional y, por lo tanto, que $\left[\hat H,\hat L^2\right]=0$.
- [ ] El espectro de energía de este sistema tiene solo valores discretos.
- [ ] El momento angular total de este sistema solo se conserva cuando la partícula está en un estado ligado.
- [ ] La solución de la ecuación de Schrödinger revela que en los estados estacionarios la partícula describe órbitas circulares o elípticas bien definidas.
- [ ] El hecho de que $[\hat L_\pm,\hat L^2]=0$ permite decir que los operadores $\hat L_+$, $\hat L_-$ y $L^2$ son observables compatibles.

# pistas
1. El potencial solo depende de la distancia $r$. ¿Qué cantidad se conserva cuando nada distingue una dirección de otra?
2. Piensa también en los estados con $E>0$, como los de un electrón que pasa cerca de un núcleo.
3. Para ser un observable, un operador debe ser hermítico.

# errores

1. Solo los estados ligados, con $E<0$, tienen energías discretas. Con $E>0$ la partícula no está atrapada y el espectro es continuo.
2. El momento angular se conserva por la simetría esférica del potencial. Vale para cualquier estado, ligado o no.
3. Es la imagen del modelo de Bohr. La ecuación de Schrödinger da probabilidades de posición, no órbitas definidas.
4. $\hat L_+$ y $\hat L_-$ no son hermíticos, así que no representan observables. Además, no conmutan entre sí.

# solución
**La correcta: la simetría esférica implica $[\hat H,\hat L^2]=0$.** El hamiltoniano es

$$\hat H=\frac{\hat p^2}{2m}+V(r)$$

La energía cinética depende solo de $\hat p^2$ y el potencial depende solo de la distancia $r$. Ninguno de los dos cambia si giramos el sistema. El operador que genera las rotaciones alrededor del eje $j$ es $\hat L_j$, así que la invariancia se escribe

$$[\hat H,\hat L_x]=[\hat H,\hat L_y]=[\hat H,\hat L_z]=0$$

De ahí sale el conmutador con cada cuadrado:

$$[\hat H,\hat L_j^2]=[\hat H,\hat L_j]\hat L_j+\hat L_j[\hat H,\hat L_j]=0$$

Sumamos los tres y queda $[\hat H,\hat L^2]=0$.

**El espectro solo tiene valores discretos: falsa.** Los estados ligados, con $E<0$, tienen energías discretas. Pero una partícula con $E>0$ llega desde lejos, se desvía y se va. Esos estados de dispersión pueden tener cualquier energía positiva: forman un espectro continuo.

**El momento angular solo se conserva en un estado ligado: falsa.** La conservación viene de $[\hat H,\hat L_j]=0$, que es una propiedad del hamiltoniano. Vale para cualquier estado.

**En los estados estacionarios hay órbitas bien definidas: falsa.** Un estado estacionario da una densidad de probabilidad que no cambia con el tiempo, no una trayectoria. Las órbitas son del modelo de Bohr.

**$\hat L_+$, $\hat L_-$ y $\hat L^2$ son observables compatibles: falsa.** El conmutador $[\hat L_\pm,\hat L^2]=0$ es correcto, pero la conclusión no. Un observable debe ser hermítico, y

$$\hat L_+^\dagger=(\hat L_x+i\hat L_y)^\dagger=\hat L_x-i\hat L_y=\hat L_-$$

Como $\hat L_+^\dagger\neq\hat L_+$, no es un observable. Además $\hat L_+$ y $\hat L_-$ no conmutan entre sí: $[\hat L_+,\hat L_-]=2\hbar\hat L_z$.

**Comprobación.** En el átomo de hidrógeno los estados se etiquetan con $n$, $l$ y $m$. Eso solo es posible porque $\hat H$, $\hat L^2$ y $\hat L_z$ conmutan entre sí.

**Error común.** Pensar solo en los niveles del hidrógeno y olvidar que un electrón libre también puede pasar cerca del núcleo.
