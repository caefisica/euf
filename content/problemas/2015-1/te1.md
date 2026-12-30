---
title: Émbolo que oscila sobre un gas
topics: [procesos]
---

# pt

Um recipiente cilíndrico de seção reta circular $A$ e base fixa foi posicionado verticalmente sobre uma superfície plana e preenchido com um gás ideal. Sobre sua extremidade superior, aberta, foi perfeitamente ajustado um êmbolo circular móvel de massa $M$. Suponha que o êmbolo permaneça orientado horizontalmente e só deslize para cima e para baixo, sem atrito, em contato com a parede interna do cilindro. Considere dada a razão $\gamma$ entre os calores específicos do gás a pressão constante e a volume constante.

(a) Calcule a pressão de equilíbrio para o gás no recipiente, sendo $p_0$ a pressão atmosférica.

(b) Escreva a expressão para a variação da pressão $p$ em termos da variação do volume $V$ decorrente de um pequeno deslocamento do êmbolo. Suponha que, para pequenos deslocamentos do êmbolo, os estados do gás sejam descritos por um processo quase-estático adiabático.

(c) Determine a força adicional exercida sobre o êmbolo quando o mesmo tiver um deslocamento $dx$ em relação à posição de equilíbrio.

(d) Obtenha a frequência angular para pequenas oscilações do êmbolo a partir da posição de equilíbrio, em termos de $V$, $A$, $M$, $p_0$ e $\gamma$.

# es

Un recipiente cilíndrico de sección circular $A$ y base fija se coloca verticalmente sobre una superficie plana y se llena con un gas ideal. En su extremo superior, abierto, se ajusta perfectamente un émbolo circular móvil de masa $M$. Supón que el émbolo permanece horizontal y solo se desliza hacia arriba y hacia abajo, sin fricción, en contacto con la pared interna del cilindro. La razón $\gamma$ entre los calores específicos del gas a presión constante y a volumen constante es un dato.

(a) Calcula la presión de equilibrio del gas en el recipiente, si $p_0$ es la presión atmosférica.

(b) Escribe la expresión de la variación de la presión $p$ en términos de la variación del volumen $V$ debida a un pequeño desplazamiento del émbolo. Supón que, para pequeños desplazamientos del émbolo, los estados del gas se describen con un proceso cuasiestático adiabático.

(c) Determina la fuerza adicional que se ejerce sobre el émbolo cuando tiene un desplazamiento $dx$ respecto de la posición de equilibrio.

(d) Obtén la frecuencia angular de las pequeñas oscilaciones del émbolo alrededor de la posición de equilibrio, en términos de $V$, $A$, $M$, $p_0$ y $\gamma$.

# pistas

(a) En equilibrio, la fuerza del gas sostiene el peso del émbolo y la fuerza de la atmósfera.

(b) Diferencia $pV^\gamma=$ constante.

(c) El volumen cambia en $dV=A\,dx$, y la fuerza en $A\,dp$.

(d) La fuerza de (c) tiene la forma $-k\,dx$.

# resultados

(a) $p=p_0+\dfrac{Mg}A$

(b) $dp=-\gamma\,\dfrac pV\,dV$

(c) $dF=-\dfrac{\gamma A(p_0A+Mg)}V\,dx$

(d) $\omega=\sqrt{\dfrac{\gamma A(p_0A+Mg)}{MV}}$

# solución

(a) El gas empuja el émbolo hacia arriba con $pA$. Hacia abajo actúan el peso y la atmósfera:

$$pA=p_0A+Mg$$

$$p=p_0+\frac{Mg}A$$

(b) En el proceso adiabático cuasiestático $pV^\gamma$ es constante. Al diferenciar:

$$V^\gamma\,dp+\gamma pV^{\gamma-1}\,dV=0$$

$$dp=-\gamma\,\frac pV\,dV$$

(c) Si el émbolo sube $dx$, el volumen aumenta $dV=A\,dx$. El peso y la fuerza de la atmósfera no cambian, así que la fuerza adicional es la del gas:

$$dF=A\,dp=-\frac{\gamma pA^2}V\,dx$$

Con la presión de (a):

$$dF=-\frac{\gamma A(p_0A+Mg)}V\,dx$$

El signo negativo indica que la fuerza devuelve el émbolo al equilibrio.

(d) Es una fuerza de resorte con $k=\gamma A(p_0A+Mg)/V$. La ecuación de movimiento es:

$$M\frac{d^2x}{dt^2}=-kx$$

$$\omega=\sqrt{\frac kM}=\sqrt{\frac{\gamma A(p_0A+Mg)}{MV}}$$

La respuesta incluye también $g$, por el peso del émbolo. Si $Mg\ll p_0A$, queda $\omega\approx A\sqrt{\gamma p_0/MV}$, solo con los datos del enunciado.
