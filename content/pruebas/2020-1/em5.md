---
title: Capacitancia de un conductor a partir de un contacto
topics: [electrostatica]
paper: true
---
# pt
Um condutor, inicialmente neutro, é posto em contato com um segundo condutor que está inicialmente carregado com carga $Q$ e potencial elétrico $V$. Após o contato ser estabelecido entre eles, verifica-se que o primeiro condutor adquire carga $q$. A capacitância do primeiro condutor é:

- [x] $\left(\dfrac{q}{Q-q}\right)\dfrac{Q}{V}$
- [ ] $\left(\dfrac{q}{Q+q}\right)\dfrac{q}{V}$
- [ ] $\left(\dfrac{Q+q}{q-Q}\right)\dfrac{Q}{V}$
- [ ] $\left(\dfrac{Q}{Q+q}\right)\dfrac{q}{V}$
- [ ] $\left(\dfrac{Q-q}{q}\right)\dfrac{q}{V}$

# es
Un conductor, inicialmente neutro, se pone en contacto con un segundo conductor que al inicio tiene carga $Q$ y potencial eléctrico $V$. Después de establecer el contacto, el primer conductor adquiere una carga $q$. La capacitancia del primer conductor es:

# pistas
1. Al tocarse, la carga pasa de uno a otro hasta que una magnitud se iguala. ¿Cuál?
2. La capacitancia del segundo conductor se conoce desde el inicio: $C_2=Q/V$.
3. La carga total se conserva. ¿Cuánta le queda al segundo conductor?

# errores

1. Si los dos conductores son iguales, $q=\frac Q2$ y la capacitancia debe ser $\frac QV$. Esta da $\frac Q{6V}$.
2. Es negativa, porque $q<Q$. Una capacitancia siempre es positiva.
3. Suma las cargas en lugar de restarlas. El segundo conductor cede $q$ y se queda con $Q-q$.
4. Es $\frac{Q-q}V$: divide la carga que le queda al segundo conductor entre su potencial inicial. Se pide $q$ entre el potencial final.

# solución
**Paso 1: el segundo conductor antes del contacto.** La capacitancia de un conductor es la razón entre su carga y su potencial, y solo depende de su forma. El segundo conductor empieza con carga $Q$ y potencial $V$:

$$C_2=\frac QV$$

**Paso 2: qué pasa en el contacto.** La carga pasa de un conductor al otro hasta que los dos tienen el mismo potencial, $V'$. La carga total se conserva: si el primero recibe $q$, al segundo le queda $Q-q$.

**Paso 3: el potencial final.** Lo calculamos con el segundo conductor, cuya capacitancia ya conocemos:

$$V'=\frac{Q-q}{C_2}=\frac{(Q-q)V}{Q}$$

**Paso 4: la capacitancia del primero.** Tiene carga $q$ y potencial $V'$:

$$C_1=\frac{q}{V'}=q\cdot\frac{Q}{(Q-q)V}=\left(\frac{q}{Q-q}\right)\frac QV$$

Despreciamos la influencia de un conductor sobre el otro, como hace el enunciado al hablar de la capacitancia de cada uno.

**Comprobación.** Si los conductores son iguales, la carga se reparte por mitades. Con $q=Q/2$ queda $C_1=Q/V=C_2$, como debe ser. Si el primero recibe muy poca carga, $q\ll Q$, su capacitancia es pequeña, $C_1\approx q/V$.

**Error común.** Usar $C_1=q/V$ siempre. El potencial después del contacto ya no es $V$, porque el segundo conductor perdió carga.
