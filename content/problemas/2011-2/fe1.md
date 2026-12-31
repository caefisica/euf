---
title: Dos partículas en dos compartimentos
topics: [ensembles]
---

# pt

Considere um sistema formado por duas partículas distinguíveis, 1 e 2. Cada uma delas deve estar em um de dois compartimentos, A e B. A energia de uma partícula é zero quando ela se encontra no compartimento A, e $\varepsilon$ quando no compartimento B. Quando as duas partículas estão no mesmo compartimento, há um custo energético adicional $\Delta$. O sistema está em equilíbrio com um banho térmico à temperatura $T$.

(a) Quais são as possíveis configurações do sistema? Determine a energia de cada uma delas.

(b) Calcule a função de partição $Z$.

(c) Qual é a probabilidade de cada configuração?

(d) Calcule a energia média do sistema.

(e) Obtenha a entropia do sistema em termos de $Z$.

# es

Considera un sistema formado por dos partículas distinguibles, 1 y 2. Cada una debe estar en uno de dos compartimentos, A y B. La energía de una partícula es cero cuando está en el compartimento A, y $\varepsilon$ cuando está en el compartimento B. Cuando las dos partículas están en el mismo compartimento, hay un costo energético adicional $\Delta$. El sistema está en equilibrio con un baño térmico a temperatura $T$.

(a) ¿Cuáles son las configuraciones posibles del sistema? Determina la energía de cada una.

(b) Calcula la función de partición $Z$.

(c) ¿Cuál es la probabilidad de cada configuración?

(d) Calcula la energía media del sistema.

(e) Obtén la entropía del sistema en términos de $Z$.

# pistas

(a) Las partículas son distinguibles: intercambiarlas da otra configuración.

(b) $Z$ es la suma de $e^{-\beta E}$ sobre las configuraciones, con $\beta=1/k_BT$.

(c) $p_i=e^{-\beta E_i}/Z$.

(d) Suma $E_i\,p_i$.

(e) $F=-k_BT\ln Z$ y $S=-\partial F/\partial T$.

# resultados

(a) Son cuatro:

- las dos en A: $\Delta$
- 1 en A y 2 en B: $\varepsilon$
- 1 en B y 2 en A: $\varepsilon$
- las dos en B: $2\varepsilon+\Delta$

(b) $Z=e^{-\beta\Delta}+2e^{-\beta\varepsilon}\allowbreak+e^{-\beta(2\varepsilon+\Delta)}$, con $\beta=\dfrac1{k_BT}$

(c) Son cuatro:

- las dos en A: $e^{-\beta\Delta}/Z$
- 1 en A y 2 en B: $e^{-\beta\varepsilon}/Z$
- 1 en B y 2 en A: $e^{-\beta\varepsilon}/Z$
- las dos en B: $e^{-\beta(2\varepsilon+\Delta)}/Z$

(d) $\langle E\rangle=\dfrac1Z\big[\Delta e^{-\beta\Delta}+2\varepsilon e^{-\beta\varepsilon}\allowbreak+(2\varepsilon+\Delta)e^{-\beta(2\varepsilon+\Delta)}\big]$

(e) $S=k_B\ln Z+k_BT\,\dfrac{\partial\ln Z}{\partial T}$

# solución

(a) **Configuraciones.** Cada partícula tiene dos opciones, así que hay $2\times2=4$:

| 1 | 2 | Energía |
| --- | --- | --- |
| A | A | $\Delta$ |
| A | B | $\varepsilon$ |
| B | A | $\varepsilon$ |
| B | B | $2\varepsilon+\Delta$ |

(b) **Suma.** Con $\beta=1/k_BT$:

$$Z=e^{-\beta\Delta}+2e^{-\beta\varepsilon}\allowbreak+e^{-\beta(2\varepsilon+\Delta)}$$

(c) **Probabilidades.** Cada una es su término dividido por $Z$:

$$p_{AA}=\frac{e^{-\beta\Delta}}Z$$

$$p_{AB}=p_{BA}=\frac{e^{-\beta\varepsilon}}Z$$

$$p_{BB}=\frac{e^{-\beta(2\varepsilon+\Delta)}}Z$$

(d) **Promedio.**

$$\langle E\rangle=\Delta\,p_{AA}+2\varepsilon\,p_{AB}\allowbreak+(2\varepsilon+\Delta)\,p_{BB}$$

$$\begin{aligned}\langle E\rangle=\frac1Z\big[&\Delta e^{-\beta\Delta}+2\varepsilon e^{-\beta\varepsilon}\\&+(2\varepsilon+\Delta)e^{-\beta(2\varepsilon+\Delta)}\big]\end{aligned}$$

(e) **Energía libre.** $F=-k_BT\ln Z$:

$$S=-\frac{\partial F}{\partial T}=k_B\ln Z+k_BT\,\frac{\partial\ln Z}{\partial T}$$

**Con la energía media.** $\langle E\rangle=k_BT^2\,\partial\ln Z/\partial T$, así que también:

$$S=k_B\ln Z+\frac{\langle E\rangle}T$$
