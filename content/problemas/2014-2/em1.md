---
title: Cilindro y cáscara cargados en movimiento
topics: [electrostatica, magnetostatica]
---

# pt

![Corte de um cilindro maciço de raio a e densidade de carga ρ, dentro de uma casca cilíndrica coaxial de raio b e densidade superficial σ](em1-cilindro.svg)

(a) Um cilíndrico dielétrico maciço, de comprimento infinito e raio $a$, possui uma densidade de carga volumétrica uniforme e positiva $\rho$. Uma casca cilíndrica, também dielétrica, de raio $b>a$, com eixo comum ao cilindro, tem uma densidade de carga superficial uniforme e negativa $\sigma$, de forma que a carga total do cilidro mais casca, em certo comprimento, é zero, e portanto $\sigma=-\rho a^2/2b$. Calcule o campo elétrico $\vec E(r)$ para as regiões $r<a$, $a<r<b$ e $b<r$ sendo $r$ a distância ao eixo do cilindro.

(b) Considere em seguida que o conjunto cilindro mais casca se move para a direita com velocidade $\vec v$. O movimento dá origem a uma corrente elétrica $I=\pi a^2\rho v$ no cilindro maciço, para a direita e uniformemente distribuida na seção reta, de forma que a densidade de corrente fica sendo dada por $\vec J=\rho\vec v$. Da mesma forma, a casca em movimento dá origem a uma corrente de mesma intensidade $I$, mas em sentido contrário (para a esquerda). Calcule a indução magnética $\vec B$ para as regiões $r<a$, $a<r<b$ e $b<r$.

# es

![Corte de un cilindro macizo de radio a y densidad de carga ρ, dentro de una cáscara cilíndrica coaxial de radio b y densidad superficial σ](em1-cilindro.svg)

(a) Un cilindro dieléctrico macizo, de longitud infinita y radio $a$, tiene una densidad de carga volumétrica uniforme y positiva $\rho$. Una cáscara cilíndrica, también dieléctrica, de radio $b>a$ y con el mismo eje que el cilindro, tiene una densidad de carga superficial uniforme y negativa $\sigma$, de modo que la carga total del cilindro más la cáscara, en cierta longitud, es cero, y por lo tanto $\sigma=-\rho a^2/2b$. Calcula el campo eléctrico $\vec E(r)$ en las regiones $r<a$, $a<r<b$ y $b<r$, donde $r$ es la distancia al eje del cilindro.

(b) Considera ahora que el conjunto de cilindro y cáscara se mueve hacia la derecha con velocidad $\vec v$. El movimiento da origen a una corriente eléctrica $I=\pi a^2\rho v$ en el cilindro macizo, hacia la derecha y distribuida uniformemente en la sección, de modo que la densidad de corriente es $\vec J=\rho\vec v$. Del mismo modo, la cáscara en movimiento da origen a una corriente de la misma intensidad $I$, pero en sentido contrario (hacia la izquierda). Calcula la inducción magnética $\vec B$ en las regiones $r<a$, $a<r<b$ y $b<r$.

# pistas

(a) Aplica la ley de Gauss a un cilindro coaxial de radio $r$ y longitud $\ell$. ¿Qué carga encierra en cada región?

(b) Aplica la ley de Ampère a una circunferencia de radio $r$ centrada en el eje. ¿Qué corriente la atraviesa?

# resultados

(a) Radial, hacia fuera:

- $r<a$: $E=\dfrac{\rho r}{2\epsilon_0}$
- $a<r<b$: $E=\dfrac{\rho a^2}{2\epsilon_0r}$
- $r>b$: $E=0$

(b) En circunferencias alrededor del eje, según la mano derecha con el pulgar hacia $\vec v$:

- $r<a$: $B=\dfrac{\mu_0\rho vr}2$
- $a<r<b$: $B=\dfrac{\mu_0\rho va^2}{2r}$
- $r>b$: $B=0$

# solución

(a) El enunciado no da la permitividad de los dieléctricos, así que se toma la del vacío, $\epsilon_0$.

**Ley de Gauss.** Por simetría el campo es radial y depende solo de $r$. En un cilindro coaxial de radio $r$ y longitud $\ell$, solo la superficie lateral tiene flujo:

$$E\cdot2\pi r\ell=\frac{q_{int}}{\epsilon_0}$$

**Región $r<a$.** La carga encerrada es $\rho\pi r^2\ell$:

$$E=\frac{\rho r}{2\epsilon_0}$$

**Región $a<r<b$.** Queda encerrado todo el cilindro, con carga $\rho\pi a^2\ell$:

$$E=\frac{\rho a^2}{2\epsilon_0r}$$

**Región $r>b$.** Se suma la carga de la cáscara:

$$q_{int}=\rho\pi a^2\ell+\sigma\cdot2\pi b\ell=0$$

$$E=0$$

Como $\rho>0$, el campo apunta hacia fuera del eje.

(b) **Ley de Ampère.** Por simetría $\vec B$ forma circunferencias alrededor del eje:

$$B\cdot2\pi r=\mu_0I_{int}$$

**Región $r<a$.** La corriente encerrada es $J\pi r^2=\rho v\pi r^2$:

$$B=\frac{\mu_0\rho vr}2$$

**Región $a<r<b$.** Es toda la corriente del cilindro, $I=\pi a^2\rho v$:

$$B=\frac{\mu_0I}{2\pi r}=\frac{\mu_0\rho va^2}{2r}$$

**Región $r>b$.** Las dos corrientes se cancelan, $I-I=0$:

$$B=0$$

**Sentido.** Con el pulgar de la mano derecha hacia $\vec v$, los dedos dan el sentido de $\vec B$.

**Comprobación.** En las tres regiones $B=\mu_0\epsilon_0vE=vE/c^2$, la relación para una distribución de carga que se mueve con velocidad $\vec v$.
