---
title: Aire comprimido en un tubo en U
topics: [procesos]
---

# pt

Um tubo em forma de U (figura à esquerda) com seção transversal de área de 20 cm² e paredes diatérmicas (isto é, que permitem a passagem de calor) contém água (região cinza, densidade de $1{,}0\times10^3\text{ kg}/\text{m}^3$) e encontra-se aberto em suas extremidades à pressão atmosférica de aproximadamente $1{,}0\times10^5\text{ N}/\text{m}^2$ e a uma temperatura de $3{,}0\times10^2$ K, conforme a figura. Na extremidade direita, um êmbolo móvel, impermeável, sem atrito com as paredes e de espessura e massa desprezíveis é ajustado **na superfície do líquido**. A boca da outra extremidade é então vedada, aprisionando uma coluna de ar de altura $L_i=5{,}0$ cm. Um líquido denso X (região preta) é introduzido lentamente sobre o êmbolo, empurrado-o para baixo e, consequentemente, comprimindo o ar confinado na outra extremidade **em temperatura constante** (figura à direita). Quando a altura da coluna do líquido X é $H=5{,}0$ cm, a altura da coluna de ar na outra extremidade é $L_f=4{,}5$ cm. Suponha que o ar se comporte como um gás ideal.

![À esquerda, tubo em U com água no mesmo nível nos dois ramos e ar de altura Li no ramo esquerdo. À direita, o líquido X, de altura H, empurra a água para baixo no ramo direito e o ar do ramo esquerdo fica com altura Lf.](te1-tubo.svg)

(a) Qual é a pressão na coluna de ar aprisionado após a compressão?

(b) Qual foi o trabalho realizado sobre o ar aprisionado?

(c) Qual foi a quantidade de calor trocada entre o ar aprisionado e o ambiente?

(d) Ache a densidade do líquido X.

# es

Un tubo en forma de U (figura de la izquierda), con sección transversal de 20 cm² y paredes diatérmicas (es decir, que dejan pasar el calor), contiene agua (región gris, densidad $1{,}0\times10^3\text{ kg}/\text{m}^3$). Sus extremos están abiertos a la presión atmosférica, de aproximadamente $1{,}0\times10^5\text{ N}/\text{m}^2$, y a una temperatura de $3{,}0\times10^2$ K. En el extremo derecho se ajusta **en la superficie del líquido** un émbolo móvil, impermeable, sin fricción con las paredes y de espesor y masa despreciables. Luego se sella la boca del otro extremo, que atrapa una columna de aire de altura $L_i=5{,}0$ cm. Se vierte lentamente un líquido denso X (región negra) sobre el émbolo, que lo empuja hacia abajo y comprime el aire atrapado en el otro extremo **a temperatura constante** (figura de la derecha). Cuando la altura de la columna del líquido X es $H=5{,}0$ cm, la altura de la columna de aire es $L_f=4{,}5$ cm. Supón que el aire se comporta como un gas ideal.

![A la izquierda, tubo en U con agua al mismo nivel en las dos ramas y aire de altura Li en la rama izquierda. A la derecha, el líquido X, de altura H, empuja el agua hacia abajo en la rama derecha y el aire de la rama izquierda queda con altura Lf.](te1-tubo.svg)

(a) ¿Cuál es la presión en la columna de aire atrapado después de la compresión?

(b) ¿Cuál fue el trabajo realizado sobre el aire atrapado?

(c) ¿Cuánto calor intercambiaron el aire atrapado y el ambiente?

(d) Halla la densidad del líquido X.

# pistas

(a) A temperatura constante, $PV$ no cambia.

(b) La presión cambia durante la compresión: hay que integrar $-P\,dV$.

(c) ¿Cuánto cambia la energía interna de un gas ideal a temperatura constante?

(d) Iguala las presiones de los dos ramos a la altura del émbolo. El agua que baja en uno sube en el otro.

# resultados

(a) $P_f\approx1{,}1\times10^5\text{ N}/\text{m}^2$

(b) $W\approx1{,}1$ J

(c) El aire cede unos $1{,}1$ J al ambiente.

(d) $\rho_X\approx2{,}3\times10^4\text{ kg}/\text{m}^3$. Con $g=10\text{ m}/\text{s}^2$ sale $2{,}2\times10^4$.

# solución

(a) La sección $A$ es constante, así que el volumen es proporcional a la altura:

$$P_0AL_i=P_fAL_f$$

$$P_f=1{,}0\times10^5\cdot\frac{5{,}0}{4{,}5}=1{,}11\times10^5\text{ N}/\text{m}^2$$

(b) La compresión es lenta e isotérmica, con $P=P_0V_i/V$:

$$W=-\int_{V_i}^{V_f}P\,dV=P_0V_i\ln\frac{V_i}{V_f}$$

$$P_0V_i=10^5\cdot(20\times10^{-4})(0{,}050)=10\text{ J}$$

$$W=10\ln\frac{5{,}0}{4{,}5}\approx1{,}05\text{ J}$$

(c) La energía interna de un gas ideal solo depende de la temperatura:

$$\Delta U=Q+W=0\;\Rightarrow\;Q=-W\approx-1{,}05\text{ J}$$

El signo negativo indica que el calor sale del aire.

(d) **Desnivel del agua.** En la rama izquierda el agua sube $L_i-L_f=0{,}5$ cm. Como la sección es la misma, en la derecha baja otros $0{,}5$ cm. El desnivel es $h=1{,}0$ cm.

**Presiones a la altura del émbolo.** A la derecha está la columna X abierta a la atmósfera. A la izquierda, el aire comprimido y una altura $h$ de agua:

$$P_0+\rho_XgH=P_f+\rho_agh$$

$$\rho_X=\frac{P_f-P_0+\rho_agh}{gH}$$

Con $g=9{,}8\text{ m}/\text{s}^2$:

$$\rho_X=\frac{1{,}11\times10^4+98}{9{,}8\cdot0{,}050}\approx2{,}3\times10^4\text{ kg}/\text{m}^3$$

El agua desnivelada aporta menos del 1 %: casi todo el peso de X sirve para comprimir el aire.
