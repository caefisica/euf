---
title: Expansión libre de un gas de van der Waals al triple de volumen
topics: [procesos]
paper: true
---
# pt
Um certo gás real ocupa um recipiente com paredes adiabáticas a uma temperatura $T_0$ com volume molar $v_0$. Uma descrição aproximada é tratá-lo como um gás de van der Waals, cuja energia interna por mol é dada por

$$u=RcT-\frac av,$$

onde $R$, $a$ e $c$ são constantes. O gás realiza uma **expansão livre** entre os volumes molares $v_0$ e $v_f=3v_0$, atingindo dessa forma a temperatura final $T_f$. O trabalho $W$ realizado pelo gás neste processo e a temperatura final $T_f$ são

- [x] $W=0$ e $T_f=T_0-\dfrac{2a}{3v_0Rc}$.
- [ ] $W=0$ e $T_f=T_0+\dfrac{2a}{3v_0Rc}$.
- [ ] $W=RT\ln\left(\dfrac{3v_0-b}{v_0-b}\right)+\dfrac{2a}{3v_0}$ e $T_f=T_0$.
- [ ] $W=0$ e $T_f=T_0$.
- [ ] $W=RT\ln\left(\dfrac{3v_0-b}{v_0-b}\right)+\dfrac{2a}{3v_0}$ e $T_f=T_0-\dfrac{2a}{3v_0Rc}$.

# es
Cierto gas real ocupa un recipiente con paredes adiabáticas a una temperatura $T_0$ con volumen molar $v_0$. Una descripción aproximada es tratarlo como un gas de van der Waals, cuya energía interna por mol es

$$u=RcT-\frac av,$$

donde $R$, $a$ y $c$ son constantes. El gas realiza una **expansión libre** entre los volúmenes molares $v_0$ y $v_f=3v_0$, y así llega a la temperatura final $T_f$. El trabajo $W$ que hace el gas en este proceso y la temperatura final $T_f$ son

- [x] $W=0$ y $T_f=T_0-\dfrac{2a}{3v_0Rc}$.
- [ ] $W=0$ y $T_f=T_0+\dfrac{2a}{3v_0Rc}$.
- [ ] $W=RT\ln\left(\dfrac{3v_0-b}{v_0-b}\right)+\dfrac{2a}{3v_0}$ y $T_f=T_0$.
- [ ] $W=0$ y $T_f=T_0$.
- [ ] $W=RT\ln\left(\dfrac{3v_0-b}{v_0-b}\right)+\dfrac{2a}{3v_0}$ y $T_f=T_0-\dfrac{2a}{3v_0Rc}$.

# pistas
1. En una expansión libre el gas entra en el vacío. ¿Contra qué fuerza hace trabajo?
2. Las paredes son adiabáticas. Con la primera ley, mira qué cantidad se conserva.
3. Iguala $u(T_0,v_0)$ con $u(T_f,3v_0)$ y despeja $T_f$. Aquí $u$ depende también del volumen, a diferencia del gas ideal.

# errores

1. Tiene el signo cambiado. Al expandirse, $-a/v$ aumenta, y como $u$ no cambia, el término $RcT$ tiene que bajar.
2. Trata el proceso como una isoterma cuasiestática. En una expansión libre el gas no empuja nada, así que $W=0$.
3. Vale para un gas ideal, cuya energía solo depende de $T$. Aquí la energía también depende de $v$, por el término $-a/v$.
4. La temperatura es correcta, pero el trabajo no. En una expansión libre el gas no empuja nada, así que $W=0$.

# solución
La primera ley dice qué pasa con la energía interna. Con la expresión de $u$, eso fija la temperatura final.

**Trabajo.** En una expansión libre el gas pasa a un espacio vacío. No hay presión externa que lo frene, y no empuja nada:

$$W=0$$

**Calor.** Las paredes son adiabáticas, así que $Q=0$.

**Primera ley.** El cambio de energía interna es

$$\Delta u=Q-W=0\quad\Rightarrow\quad u_f=u_0$$

**Igualdad de energías.** Se evalúa $u=RcT-a/v$ en los dos estados, con $v_f=3v_0$:

$$RcT_f-\frac{a}{3v_0}=RcT_0-\frac{a}{v_0}$$

Se pasa $a/3v_0$ a la derecha:

$$RcT_f=RcT_0-\frac a{v_0}+\frac a{3v_0}=RcT_0-\frac{2a}{3v_0}$$

Se divide entre $Rc$:

$$T_f=T_0-\frac{2a}{3v_0Rc}$$

**Comprobación.** El gas se enfría. Al separarse, las moléculas que se atraen ganan energía potencial, y esa energía sale de la cinética. Con $a=0$ no hay atracción y queda $T_f=T_0$, como en el gas ideal.

**Error común.** Usar la expresión con el logaritmo, que viene de integrar $P\dd v$ en una isoterma. Aquí el proceso no es cuasiestático y el gas no empuja nada.

**Un detalle del enunciado.** La constante $b$ que aparece en algunas alternativas no se define. Es el volumen excluido de la ecuación de van der Waals.
