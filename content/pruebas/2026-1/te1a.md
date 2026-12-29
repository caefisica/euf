---
title: Expansión isotérmica de un gas de van der Waals, de 2b a 6b
topics: [procesos]
paper: true
annulled: true
---
# pt
Um certo gás real tem inicialmente volume molar $v_0$ e temperatura $T$ (maior do que a temperatura crítica da transição líquido-gás). Ele pode ser tratado como um gás de van der Waals, cujas equações de estado para a pressão $p$ e para a energia interna molar $u$ são

$$p=\frac{RT}{v-b}-\frac{a}{v^2}\qquad\text{e}\qquad u=RcT-\frac av,$$

sendo $R$ a constante dos gases ideais e $a$, $b$ e $c$ constantes positivas. O gás realiza uma *expansão isotérmica* entre os volumes molares $v_0=2b$ e $v_f=6b$, com sua energia interna variando de $u_0$ até $u_f$. Nesse processo, o trabalho molar $W$ realizado pelo gás e a variação de energia interna molar $\Delta u=u_f-u_0$ são tais que:

- [x] $W=RT\ln 5-\dfrac{a}{3b}$ e $\Delta u>0$.
- [ ] $W=0$ e $\Delta u<0$.
- [ ] $W=RT\ln 3$ e $\Delta u=0$.
- [ ] $W=RT\ln 3-\dfrac{2a}{3b}$ e $\Delta u<0$.
- [ ] $W=RT\ln 3+\dfrac{2a}{3b}$ e $\Delta u>0$.

# es
Cierto gas real tiene al inicio volumen molar $v_0$ y temperatura $T$ (mayor que la temperatura crítica de la transición líquido-gas). Se puede tratar como un gas de van der Waals, cuyas ecuaciones de estado para la presión $p$ y para la energía interna molar $u$ son

$$p=\frac{RT}{v-b}-\frac{a}{v^2}\qquad\text{y}\qquad u=RcT-\frac av,$$

donde $R$ es la constante de los gases ideales y $a$, $b$ y $c$ son constantes positivas. El gas realiza una *expansión isotérmica* entre los volúmenes molares $v_0=2b$ y $v_f=6b$, y su energía interna varía de $u_0$ a $u_f$. En este proceso, el trabajo molar $W$ realizado por el gas y la variación de energía interna molar $\Delta u=u_f-u_0$ son tales que:

- [x] $W=RT\ln 5-\dfrac{a}{3b}$ y $\Delta u>0$.
- [ ] $W=0$ y $\Delta u<0$.
- [ ] $W=RT\ln 3$ y $\Delta u=0$.
- [ ] $W=RT\ln 3-\dfrac{2a}{3b}$ y $\Delta u<0$.
- [ ] $W=RT\ln 3+\dfrac{2a}{3b}$ y $\Delta u>0$.

# pistas
1. A temperatura constante, el trabajo por mol es $W=\displaystyle\int_{v_0}^{v_f}p\,\dd v$. El gas no es ideal: usa la $p$ del enunciado.
2. La energía interna de este gas también depende del volumen. ¿Qué término de $u$ cambia si $T$ es constante?
3. Al integrar el primer término de $p$ aparece $\ln(v-b)$, no $\ln v$.

# errores
1. $W=0$ es una expansión libre, sin nada que empujar. Aquí el gas se expande a temperatura constante y empuja contra una presión.
2. Es el resultado de un gas ideal, con $a=b=0$. En el gas real la energía interna también depende del volumen.
3. Integra $RT/v$ en lugar de $RT/(v-b)$, duplica el término de $a$ y se equivoca en el signo de $\Delta u$: al separarse, las moléculas que se atraen ganan energía potencial.
4. Integra $RT/v$ en lugar de $RT/(v-b)$ y suma el término de $a$. La atracción entre las moléculas baja la presión, así que resta trabajo.

# solución
El trabajo se calcula integrando la presión, y $\Delta u$ sale directo de la ecuación de estado para $u$.

**Trabajo por mol.** Si la expansión es reversible, la presión del gas está definida en todo momento y $W=\int p\dd v$:

$$W=\int_{v_0}^{v_f}\left(\frac{RT}{v-b}-\frac{a}{v^2}\right)\dd v$$

**Las dos integrales.** Como $T$ es constante, $RT$ sale de la primera:

$$\int_{v_0}^{v_f}\frac{RT}{v-b}\dd v=RT\ln\frac{v_f-b}{v_0-b}$$

Una primitiva de $-1/v^2$ es $1/v$:

$$\int_{v_0}^{v_f}\left(-\frac a{v^2}\right)\dd v=a\left(\frac1{v_f}-\frac1{v_0}\right)$$

**Volúmenes.** Con $v_0=2b$ y $v_f=6b$, el logaritmo tiene

$$\frac{v_f-b}{v_0-b}=\frac{5b}{b}=5$$

y el segundo término es

$$\frac ab\left(\frac16-\frac12\right)=-\frac a{3b}$$

Entonces

$$W=RT\ln 5-\frac{a}{3b}$$

**Energía interna.** El término $RcT$ es igual al inicio y al final, y se cancela en la resta:

$$\Delta u=-\frac{a}{v_f}+\frac{a}{v_0}=\frac ab\left(\frac12-\frac{1}{6}\right)=\frac{a}{3b}$$

Como $a$ y $b$ son positivas, $\Delta u>0$.

**Comprobación.** El calor recibido es $Q=W+\Delta u=RT\ln 5$. Los términos con $a$ se cancelan. Tiene sentido: la atracción entre moléculas guarda como energía interna justo lo que le resta al trabajo.

**Error común.** Integrar $RT/v$ en lugar de $RT/(v-b)$ da $\ln 3$: es olvidar el volumen $b$ que ocupan las moléculas.

**Un detalle del enunciado.** Esta pregunta fue anulada. La prueba publicada no dice por qué. El cálculo llega a la respuesta que está marcada, pero supone una expansión reversible, algo que el enunciado no aclara.
