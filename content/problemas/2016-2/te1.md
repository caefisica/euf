---
title: Calor específico con un calorímetro
topics: [procesos]
---

# pt

Um estudante quer determinar o calor específico $c_x$ de uma substância $x$ desconhecida. Para isso, dispõe de um calorímetro, que é um dispositivo que idealmente não troca calor com o ambiente. A capacidade térmica $K$ do calorímetro é conhecida. O calorímetro encontra-se inicialmente à temperatura ambiente $T_{amb}$. O procedimento experimental adotado consiste em colocar uma massa conhecida de água $m_{H_2O}$ à temperatura ambiente $T_{amb}$ no calorímetro, adicionar uma massa conhecida da substância $x$, $m_x$, inicialmente a uma temperatura $T_x>T_{amb}$ e medir a temperatura final de equilíbrio $T_{eq}$. Se necessário, use $\sqrt2\approx1{,}4$ e $\sqrt{26}\approx5{,}1$.

(a) Escreva a equação necessária para obter $c_x$ a partir das grandezas fornecidas.

(b) Considerando $K=30{,}0$ cal/°C, o calor específico da água $c_{H_2O}=1{,}0$ cal/(g °C) e utilizando $m_{H_2O}=50{,}0$ g, $m_x=200$ g, $T_x=37{,}8$ °C, $T_{amb}=25{,}0\pm0{,}1$ °C, o estudante determinou que a temperatura final de equilíbrio do sistema foi de $T_{eq}=27{,}8\pm0{,}1$ °C. Calcule $c_x$. Expresse seu resultado com o erro associado ao valor de $c_x$.

# es

Un estudiante quiere determinar el calor específico $c_x$ de una sustancia desconocida $x$. Para eso dispone de un calorímetro, un dispositivo que idealmente no intercambia calor con el ambiente. La capacidad térmica $K$ del calorímetro es conocida. El calorímetro está al inicio a la temperatura ambiente $T_{amb}$. El procedimiento consiste en poner en el calorímetro una masa conocida de agua $m_{H_2O}$ a la temperatura ambiente $T_{amb}$, añadir una masa conocida de la sustancia $x$, $m_x$, que está al inicio a una temperatura $T_x>T_{amb}$, y medir la temperatura final de equilibrio $T_{eq}$. Si hace falta, usa $\sqrt2\approx1{,}4$ y $\sqrt{26}\approx5{,}1$.

(a) Escribe la ecuación necesaria para obtener $c_x$ a partir de las magnitudes dadas.

(b) Con $K=30{,}0$ cal/°C, el calor específico del agua $c_{H_2O}=1{,}0$ cal/(g °C), $m_{H_2O}=50{,}0$ g, $m_x=200$ g, $T_x=37{,}8$ °C y $T_{amb}=25{,}0\pm0{,}1$ °C, el estudiante determinó que la temperatura final de equilibrio del sistema fue $T_{eq}=27{,}8\pm0{,}1$ °C. Calcula $c_x$. Expresa tu resultado con el error asociado al valor de $c_x$.

# pistas

(a) El calor que pierde la sustancia lo ganan dos cosas, no una.

(b) Halla primero el error de cada diferencia de temperaturas. En un cociente se combinan los errores relativos.

# resultados

(a) $c_x=\dfrac{(K+m_{H_2O}c_{H_2O})(T_{eq}-T_{amb})}{m_x(T_x-T_{eq})}$

(b) $c_x=(0{,}112\pm0{,}006)$ cal/(g °C)

# solución

(a) El calorímetro no intercambia calor con el ambiente, así que todo el calor que cede la sustancia lo reciben el agua y el propio calorímetro.

**Calor cedido.** La sustancia pasa de $T_x$ a $T_{eq}$:

$$Q_{ced}=m_xc_x(T_x-T_{eq})$$

**Calor recibido.** El agua y el calorímetro pasan de $T_{amb}$ a $T_{eq}$:

$$Q_{rec}=(m_{H_2O}c_{H_2O}+K)(T_{eq}-T_{amb})$$

Igualamos los dos y despejamos:

$$c_x=\frac{(K+m_{H_2O}c_{H_2O})(T_{eq}-T_{amb})}{m_x(T_x-T_{eq})}$$

(b) **Valor.** Las dos diferencias de temperatura son $27{,}8-25{,}0=2{,}8$ °C y $37{,}8-27{,}8=10{,}0$ °C:

$$c_x=\frac{(30{,}0+50{,}0)\cdot2{,}8}{200\cdot10{,}0}=0{,}40\cdot0{,}28=0{,}112$$

en cal/(g °C).

**Error de cada diferencia.** Los errores de una resta se suman en cuadratura:

$$\sigma(T_{eq}-T_{amb})=\sqrt{0{,}1^2+0{,}1^2}=0{,}1\sqrt2\approx0{,}14$$

En $T_x-T_{eq}$ solo $T_{eq}$ tiene error, así que es $0{,}1$.

**Error del cociente.** Se suman en cuadratura los errores relativos:

$$\frac{\sigma_c}{c_x}=\sqrt{\left(\frac{0{,}14}{2{,}8}\right)^2+\left(\frac{0{,}1}{10{,}0}\right)^2}$$

El primero es $0{,}05$ y el segundo $0{,}01$:

$$\frac{\sigma_c}{c_x}=\sqrt{25\times10^{-4}+10^{-4}}=\sqrt{26}\times10^{-2}\approx0{,}051$$

$$\sigma_c\approx0{,}051\cdot0{,}112\approx0{,}006$$

**Resultado.** El error tiene una cifra significativa, y el valor termina en el mismo decimal:

$$c_x=(0{,}112\pm0{,}006)\text{ cal/(g °C)}$$

**Un detalle.** $T_{eq}$ aparece en las dos diferencias, así que sus errores no son del todo independientes. Si se deriva $c_x$ respecto a cada temperatura, sale $0{,}0065$. La $\sqrt{26}$ del enunciado muestra que el examen espera la cuenta de arriba.
