---
title: Cuatro expansiones de un gas ideal
topics: [procesos]
---

# pt

Um mol de um gás ideal simples está contido em um recipiente de volume inicial $v_0$ e pressão $p_0$. O gás ideal é descrito pelas equações $pv=RT$ e $u=cRT$, onde $p$ é a pressão, $v$ é o volume molar, $T$ a temperatura absoluta, $u$ é a energia molar; $R$ e $c$ são constantes. O gás se expande a partir desse estado inicial até o estado correspondente a um volume final $2v_0$ através de um dado processo. Determine o trabalho $W$ realizado pelo gás e o calor $Q$ recebido pelo gás para cada um dos processos listados abaixo. As respostas finais devem ser dadas apenas em termos de $(v_0,p_0)$ e de $c$.

(a) Expansão livre. Determine também a variação de temperatura $\Delta T$.

(b) Expansão quase-estática isentrópica. Obtenha também a pressão final $p_f$, utilizando o fato de que, nesse processo para um gás ideal, $pv^\gamma=$ constante, onde $\gamma=(c+1)/c$.

(c) Expansão quase-estática isobárica.

(d) Expansão quase-estática isotérmica.

# es

Un mol de un gas ideal simple está contenido en un recipiente de volumen inicial $v_0$ y presión $p_0$. El gas ideal se describe con las ecuaciones $pv=RT$ y $u=cRT$, donde $p$ es la presión, $v$ es el volumen molar, $T$ la temperatura absoluta, $u$ es la energía molar; $R$ y $c$ son constantes. El gas se expande desde ese estado inicial hasta el estado correspondiente a un volumen final $2v_0$ mediante un proceso dado. Determina el trabajo $W$ realizado por el gas y el calor $Q$ recibido por el gas en cada uno de los procesos siguientes. Las respuestas finales deben darse solo en términos de $(v_0,p_0)$ y de $c$.

(a) Expansión libre. Determina también la variación de temperatura $\Delta T$.

(b) Expansión cuasiestática isentrópica. Obtén también la presión final $p_f$, con el hecho de que, en ese proceso para un gas ideal, $pv^\gamma=$ constante, donde $\gamma=(c+1)/c$.

(c) Expansión cuasiestática isobárica.

(d) Expansión cuasiestática isotérmica.

# pistas

(a) El gas no empuja nada y está aislado.

(b) Sin calor, el trabajo sale de la energía interna. Escríbela como $u=c\,pv$.

(c) Usa $\Delta u=c\,\Delta(pv)$ y la primera ley.

(d) La energía interna no cambia. Integra $p=p_0v_0/v$.

# resultados

(a) $W=0$, $Q=0$ y $\Delta T=0$

(b) Los tres valores son:

- $p_f=2^{-(c+1)/c}\,p_0$
- $W=c\,p_0v_0\big(1-2^{-1/c}\big)$
- $Q=0$

(c) $W=p_0v_0$ y $Q=(c+1)\,p_0v_0$

(d) $W=Q=p_0v_0\ln2$

# solución

La primera ley es $\Delta u=Q-W$. Con las dos ecuaciones del gas, $u=cRT=c\,pv$.

(a) **Trabajo.** El gas se expande hacia el vacío, sin fuerza externa que vencer:

$$W=0$$

**Calor.** El recipiente está aislado y el proceso es muy rápido:

$$Q=0$$

**Temperatura.** Entonces $\Delta u=0$. Como $u$ depende solo de $T$:

$$\Delta T=0$$

(b) **Presión final.** De $p_0v_0^\gamma=p_f(2v_0)^\gamma$:

$$p_f=2^{-\gamma}p_0=2^{-(c+1)/c}\,p_0$$

**Calor.** En un proceso cuasiestático, $dQ=T\,ds$. Con entropía constante:

$$Q=0$$

**Trabajo.** Sale de la energía interna:

$$W=-\Delta u=c\,(p_0v_0-p_f\,2v_0)$$

$$W=c\,p_0v_0\big(1-2^{1-\gamma}\big)$$

Como $1-\gamma=-1/c$:

$$W=c\,p_0v_0\big(1-2^{-1/c}\big)$$

(c) **Trabajo.** Con $p=p_0$ constante:

$$W=p_0(2v_0-v_0)=p_0v_0$$

**Energía interna.**

$$\Delta u=c\,p_0(2v_0-v_0)=c\,p_0v_0$$

**Calor.**

$$Q=\Delta u+W=(c+1)\,p_0v_0$$

(d) **Energía interna.** Con $T$ constante, $\Delta u=0$ y $Q=W$.

**Trabajo.** En la isoterma, $pv=p_0v_0$:

$$W=\int_{v_0}^{2v_0}\frac{p_0v_0}v\,dv=p_0v_0\ln2$$

$$Q=p_0v_0\ln2$$

**Comprobación.** Con el mismo volumen final, el trabajo es el área bajo la curva $p(v)$. La isobara queda arriba, luego la isoterma y luego la isentrópica. Con $c=3/2$, los trabajos son $1$; $0{,}69$ y $0{,}56$, en unidades de $p_0v_0$.
