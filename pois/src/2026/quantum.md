desc: The quantum half of the POIS 2026 end-sem problem set, taught from zero and solved. Qubits, Pauli matrices, BB84, teleportation, no-cloning, EPR, the CHSH inequality and Shor's algorithm.
lead: Questions 8 to 28 of Problem Set 4. You need only vectors, 2 × 2 matrices and complex numbers. No physics is assumed.

These questions are more mechanical than the rest of the course. Most of them multiply small matrices or expand brackets. The bank's easy, medium and hard labels are repeated here.

{{times}}

## 5.1 Qubits and operators {#qubits 95}

An ordinary bit is 0 or 1. A **qubit** is a vector of length 1 with two complex entries. Two special ones play the roles of 0 and 1.

$$\ket0=\begin{pmatrix}1\\0\end{pmatrix}\qquad\ket1=\begin{pmatrix}0\\1\end{pmatrix}\qquad\ket\psi=\alpha\ket0+\beta\ket1=\begin{pmatrix}\alpha\\\beta\end{pmatrix}$$

with $|\alpha|^2+|\beta|^2=1$. The symbol $\ket\psi$ is read "ket psi", and just means a column vector named $\psi$.

| Symbol | Name | What it is |
|---|---|---|
| $\ket\psi$ | ket | a column vector |
| $\bra\psi$ | bra | the row vector with the complex conjugates, $(\alpha^*,\beta^*)$ |
| $\bk\phi\psi$ | inner product | row times column, which gives a number |
| $\kb\phi\psi$ | outer product | column times row, which gives a matrix |
| $A^\dagger$ | adjoint | transpose $A$ and conjugate every entry |
| $\ket a\ket b$ or $\ket a\otimes\ket b$ | tensor product | the state of two systems together, also written $\ket{ab}$ |

Two states are **orthogonal** if their inner product is 0. The set $\{\ket0,\ket1\}$ is an **orthonormal basis**, since both have length 1 and they are orthogonal. This one is called the computational basis. Another is the diagonal basis,

$$\ket+=\tfrac1{\sqrt2}(\ket0+\ket1)\qquad\ket-=\tfrac1{\sqrt2}(\ket0-\ket1).$$

**Measurement.** Measuring $\ket\psi$ in an orthonormal basis $\{\ket{v_0},\ket{v_1}\}$ gives outcome $i$ with probability $|\bk{v_i}\psi|^2$. Afterwards the state **is** $\ket{v_i}$. The original state is gone.

For example, measuring $\ket+$ in the computational basis gives 0 or 1 with probability $\frac12$ each. Measuring it in the diagonal basis gives $\ket+$ with certainty.

**Gates** are **unitary** matrices, which are those with $U^\dagger U=I$. They keep lengths and inner products the same, and can always be undone by $U^\dagger$.

| Gate | Matrix | What it does |
|---|---|---|
| $X$ | $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ | swaps $\ket0$ and $\ket1$ |
| $Z$ | $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ | turns $\ket1$ into $-\ket1$ |
| $Y$ | $\begin{pmatrix}0&-i\\i&0\end{pmatrix}$ | equals $iXZ$ |
| $H$ | $\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ | $\ket0\leftrightarrow\ket+$ and $\ket1\leftrightarrow\ket-$ |
| CNOT | on two qubits | $\ket{a,b}\mapsto\ket{a,\,a\oplus b}$, so it flips the second if the first is 1 |

More words. $A$ is **Hermitian** if $A^\dagger=A$, and **normal** if $A^\dagger A=AA^\dagger$. A **projector** onto a subspace with orthonormal basis $\ket1,\dots,\ket k$ is $P=\sum_i\kb ii$.

::: q PS4.8 | Three dependent vectors | compute
*Easy.* Show that the vectors $(1,-1)$, $(1,2)$ and $(2,1)$ are linearly dependent.
== ask
Find numbers, not all zero, that combine the three vectors to zero.
== use
Add the first two.
== write
- $(1,-1)+(1,2)=(2,1)$.
- So $1\cdot(1,-1)+1\cdot(1,2)-1\cdot(2,1)=(0,0)$, with coefficients $1,1,-1$ that are not all zero.
- Therefore the vectors are linearly dependent.
== note
Any three vectors in a two-dimensional space are dependent. Giving the explicit combination is still the safest answer.
:::

::: q PS4.9 | Pauli matrices as outer products | compute
*Easy.* Write each of the Pauli operators $X$, $Y$, $Z$ in outer-product notation $\kb\cdot\cdot$ in the basis $\ket0,\ket1$.
== ask
Write each matrix as a sum of "column times row" pieces.
== use
$\kb ij$ is the matrix with a single 1, in row $i$ and column $j$ (counting from 0).
== write
- $\kb ij$ has a 1 in row $i$, column $j$ and zeros elsewhere. For any matrix, $A=\sum_{i,j}A_{ij}\kb ij$, where $A_{ij}=\bra iA\ket j$.
- $X=\kb01+\kb10$.
- $Y=-i\,\kb01+i\,\kb10$.
- $Z=\kb00-\kb11$.
- **Check for $X$.** $X\ket0=\ket0\bk10+\ket1\bk00=0+\ket1=\ket1$, as it should be.
:::

::: q PS4.10 | Eigenvectors of the Pauli matrices | compute
*Medium.* Find the eigenvalues, eigenvectors and spectral representations $\sum_i\lambda_i\kb{v_i}{v_i}$ of $X$, $Y$ and $Z$.
== ask
For each matrix find the vectors that it only rescales, and the scaling factors. Then write the matrix in terms of them.
== use
Solve $\det(A-\lambda I)=0$. All three matrices have trace 0 and determinant $-1$, so they have the same eigenvalues.
== write
- For a $2\times2$ matrix $\det(A-\lambda I)=\lambda^2-(\operatorname{tr}A)\lambda+\det A$. For $X$, $Y$ and $Z$ this is $\lambda^2-1$. So the eigenvalues are $+1$ and $-1$ in every case.
- **$Z$.** $Z\ket0=\ket0$ and $Z\ket1=-\ket1$. So $Z=\kb00-\kb11$.
- **$X$.** For $\lambda=1$ we need $(b,a)=(a,b)$, so $a=b$, which gives $\ket+$. For $\lambda=-1$ we need $b=-a$, which gives $\ket-$.
- So $X=\kb++-\kb--$.
- **$Y$.** $Y(a,b)^T=(-ib,\ ia)^T$. For $\lambda=1$ we need $b=ia$, which gives $\ket{y_+}=\frac1{\sqrt2}(\ket0+i\ket1)$.
- For $\lambda=-1$ we need $b=-ia$, which gives $\ket{y_-}=\frac1{\sqrt2}(\ket0-i\ket1)$.
- So $Y=\kb{y_+}{y_+}-\kb{y_-}{y_-}$.
- **Orthogonal.** For example $\bk{y_+}{y_-}=\frac12(1+(-i)(-i))=\frac12(1-1)=0$. The bra conjugates $i$ into $-i$.
- **Check for $X$.** Put in the matrices of the two outer products.
- $$\kb++-\kb--=\tfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix}-\tfrac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}=\begin{pmatrix}0&1\\1&0\end{pmatrix}$$
:::

::: q PS4.11 | Projectors, Hermitian and unitary matrices | count
*Medium.* (a) Show that any projector $P$ satisfies $P^2=P$. (b) Show that a normal matrix is Hermitian if and only if it has real eigenvalues. (c) Show that if $U$ and $V$ are unitary, then $U\otimes V$ is unitary.
== ask
Three short proofs from the definitions.
== use
(a) Multiply out, using $\bk ij=0$ for $i\ne j$. (b) The spectral theorem says that a normal matrix is $\sum_i\lambda_i\kb ii$ for some orthonormal basis. (c) $(A\otimes B)(C\otimes D)=AC\otimes BD$.
== write
**(a)**

- $P=\sum_{i=1}^k\kb ii$ with $\ket1,\dots,\ket k$ orthonormal.
- $P^2=\sum_{i,j}\ket i\bk ij\bra j$. Only the terms with $i=j$ survive, and $\bk ii=1$.
- So $P^2=\sum_i\kb ii=P$.

**(b)**

- $A$ is normal, so by the spectral theorem $A=\sum_i\lambda_i\kb ii$ with an orthonormal basis $\{\ket i\}$. Then $A^\dagger=\sum_i\lambda_i^*\kb ii$.
? $(\kb ii)^\dagger=\kb ii$, and the number $\lambda_i$ is conjugated.
- If all $\lambda_i$ are real, then $\lambda_i^*=\lambda_i$, so $A^\dagger=A$.
- If $A^\dagger=A$, apply both to $\ket i$. This gives $\lambda_i^*\ket i=\lambda_i\ket i$, so $\lambda_i^*=\lambda_i$ and $\lambda_i$ is real.

**(c)**

- $(U\otimes V)^\dagger=U^\dagger\otimes V^\dagger$ (proved in [[PS4.20]]).
- $(U\otimes V)^\dagger(U\otimes V)=U^\dagger U\otimes V^\dagger V=I\otimes I=I$.
- In the same way $(U\otimes V)(U\otimes V)^\dagger=UU^\dagger\otimes VV^\dagger=I$. So $U\otimes V$ is unitary.
:::

## 5.2 BB84 key distribution {#bb84 80}

**BB84** (Bennett and Brassard, 1984) lets two people make a shared secret key over a public quantum channel and a public, authenticated ordinary channel. Its security comes from physics and not from a hard problem.

Alice has a random data bit $a$ and a random basis bit $b$. She sends one of four states.

| | $a=0$ | $a=1$ |
|---|---|---|
| $b=0$, computational basis | $\ket0$ | $\ket1$ |
| $b=1$, diagonal basis | $\ket+$ | $\ket-$ |

1. Alice sends many qubits with random $a$ and $b$.
2. Bob measures each one in a basis $b'$ that he picks at random, and notes the result $a'$.
3. They announce the bases publicly, and keep only the positions where $b=b'$. This is about half of them.
4. They compare a random part of the kept bits in public. If too many differ, they stop, because someone has interfered.
5. They fix the remaining errors (information reconciliation) and shorten the key to remove what Eve may know (privacy amplification).

**Why it is secure.** Eve does not know the basis. If she measures in the wrong one, she disturbs the qubit, and then Bob gets a wrong bit half the time, even in the right basis. She guesses wrong half the time, so measuring everything causes 25% errors.

::: q PS4.12 | Matching bases give equal bits | compute
*Easy.* Alice sends $\ket{\psi_{a_kb_k}}$ with $\ket{\psi_{00}}=\ket0$, $\ket{\psi_{10}}=\ket1$, $\ket{\psi_{01}}=\ket+$, $\ket{\psi_{11}}=\ket-$. Bob measures in basis $b_k'$ and gets $a_k'$. There is no noise and no eavesdropper. Show that (a) if $b_k'\ne b_k$, then $a_k'$ is random and uncorrelated with $a_k$, and (b) if $b_k'=b_k$, then $a_k'=a_k$.
== ask
Compute Bob's outcome probabilities in each case.
== use
The probability of outcome $i$ is $|\bk{v_i}\psi|^2$. Every computational state has overlap $\pm\frac1{\sqrt2}$ with every diagonal state.
== write
**(a)**

- **Alice uses the computational basis, Bob the diagonal one.** $\bk+0=\bk-0=\frac1{\sqrt2}$, and $\bk+1=\frac1{\sqrt2}$, $\bk-1=-\frac1{\sqrt2}$.
- So each outcome has probability $\left(\frac1{\sqrt2}\right)^2=\frac12$, for both $a_k=0$ and $a_k=1$.
- **Alice uses the diagonal basis, Bob the computational one.** The inner products are the conjugates of these, so again every probability is $\frac12$.
- So $\Pr[a_k'=0\mid a_k]=\frac12$ for both values of $a_k$. The result is a fair coin that is independent of $a_k$, which means that the correlation is zero.

**(b)**

- Now $\ket{\psi_{a_kb_k}}$ is one of the two vectors of the basis in which Bob measures.
- The probability of the outcome $a_k$ is $|\bk{\psi_{a_kb_k}}{\psi_{a_kb_k}}|^2=1$.
- The other outcome has probability 0, because the basis vectors are orthogonal. So $a_k'=a_k$ with certainty.
:::

::: q PS4.13 | The random sample test | count
*Medium.* Alice and Bob compare a random $n$ of their $2n$ bits. The probability of fewer than $\delta n$ errors in the check bits and more than $(\delta+\epsilon)n$ errors in the other $n$ bits is less than $\exp[-O(\epsilon^2n)]$ for large $n$. (1) Assume there are $\mu n$ errors in the $2n$ bits, $0\le\mu\le2$. If there are $\delta n$ errors on the check bits and $(\delta+\epsilon)n$ on the rest, show $\delta=(\mu-\epsilon)/2$. Use this to show $p\le\binom{2n}n^{-1}\binom{\mu n}{\delta n}\binom{(2-\mu)n}{(\delta+\epsilon)n}$. (2) With Stirling's approximation, show $p\le\exp[-O(\epsilon^2n)]$.
== ask
A random half of the bits is checked. Show that it is very unlikely for the checked half to look much better than the other half.
== use
Count the ways to choose the check bits. A check set of size $n$ with $\delta n$ wrong bits has $(1-\delta)n$ **right** bits. The printed bound has the wrong number in the last binomial.
== write
**The misprint**

- The last binomial should be $\binom{(2-\mu)n}{(1-\delta)n}$. A check set has $n$ bits. If $\delta n$ of them are errors, the other $(1-\delta)n$ come from the $(2-\mu)n$ correct bits.
- The printed version is false in general. Take $n=3$ with one error in total, and $\delta=0$. The error misses the check set with probability $\frac12$. The printed formula gives $\binom63^{-1}\binom10\binom51=\frac5{20}=\frac14$.

**(1)**

- The errors add up to $\delta n+(\delta+\epsilon)n=\mu n$. So $2\delta+\epsilon=\mu$ and $\delta=\frac{\mu-\epsilon}2$.
- The check set is a uniformly random $n$-subset of the $2n$ positions. There are $\binom{2n}n$ of them, all equally likely.
- Those with exactly $\delta n$ errors are made by choosing $\delta n$ of the $\mu n$ wrong positions and $(1-\delta)n$ of the $(2-\mu)n$ right ones.
- So $p=\binom{2n}n^{-1}\binom{\mu n}{\delta n}\binom{(2-\mu)n}{(1-\delta)n}$.

**(2)**

- Let $H(x)$ be the binary entropy, which is $-x\log_2x-(1-x)\log_2(1-x)$. Stirling's approximation gives two standard bounds.
- $\binom Nk\le 2^{NH(k/N)}$ and $\binom{2n}n\ge\dfrac{2^{2n}}{2n+1}$.
- The two fractions are $\dfrac{\delta}\mu=\dfrac12-\dfrac\epsilon{2\mu}$ and $\dfrac{1-\delta}{2-\mu}=\dfrac12+\dfrac\epsilon{2(2-\mu)}$.
? Put in $\delta=(\mu-\epsilon)/2$. Then $1-\delta=\frac{(2-\mu)+\epsilon}2$, and dividing by $2-\mu$ gives the second one.
- $H$ has its maximum 1 at $\frac12$, and $H(\frac12+x)\le 1-\frac{2x^2}{\ln2}$.
- So the exponent of 2 in the two binomials together is at most
- $$n\mu\left(1-\tfrac{\epsilon^2}{2\mu^2\ln2}\right)\quad\text{plus}\quad n(2-\mu)\left(1-\tfrac{\epsilon^2}{2(2-\mu)^2\ln2}\right)$$
- Added up, this is
- $$2n-\frac{\epsilon^2n}{2\ln2}\left(\frac1\mu+\frac1{2-\mu}\right)$$
- $\frac1\mu+\frac1{2-\mu}=\frac2{\mu(2-\mu)}\ge2$, because $\mu(2-\mu)\le1$. So the exponent is at most $n\left(2-\frac{\epsilon^2}{\ln2}\right)$.
- Therefore $p\le(2n+1)\,2^{-2n}\cdot2^{2n}\cdot2^{-\epsilon^2n/\ln2}=(2n+1)\,e^{-\epsilon^2n}$.
? $2^{-x/\ln2}=e^{-x}$.
- For the whole event, add this up over the at most $n+1$ possible numbers of check errors. Each has a gap of at least $\epsilon n$. The total is at most $(n+1)(2n+1)e^{-\epsilon^2n}=\exp[-O(\epsilon^2n)]$ for large $n$.
== note
If the exact question appears with the misprint, say in one line why $(1-\delta)n$ is right, and continue with it. The rest of the proof does not work with the printed form.
:::

::: q PS4.14 | Perfect distinguishing would break BB84 | attack
*Medium.* Show that if Eve could distinguish non-orthogonal quantum states perfectly, she could compromise BB84 and all QKD protocols based on the same principles. Explain precisely how she would get the full key without disturbing the channel, and why this conflicts with the no-cloning theorem.
== ask
Give Eve a magic box that tells which of the four states a qubit is in. Show that she reads everything and leaves no trace.
== use
If you know exactly which state a qubit was in, you can make a new one.
== write
- **Assumption.** Eve has a device that, given one of $\ket0,\ket1,\ket+,\ket-$, says with certainty which it is.
- **Attack.** Eve intercepts each qubit and uses the device. She learns both $a_k$ and $b_k$.
- She prepares a fresh qubit in exactly the same state $\ket{\psi_{a_kb_k}}$ and sends it to Bob.
- **No disturbance.** Bob receives exactly the state that Alice sent. So his results have the same probabilities as without Eve. The error rate in the check is 0, and Alice and Bob do not stop.
- **Full key.** They announce which positions they keep. Eve already knows every $a_k$, so she has the whole sifted key. Error correction and privacy amplification are done in public, so she can repeat them and gets the final key.
- **Other protocols.** Every QKD scheme of this kind encodes bits in non-orthogonal states, so that learning means disturbing. The same attack works on all of them.
- **Conflict with no-cloning.** The device identifies the state, and Eve could then prepare **two** copies of it. So the device would clone non-orthogonal states. By [[PS4.20]] no physical process can do this.
- So the device cannot exist, and BB84 is safe from this attack.
:::

## 5.3 Bell states and teleportation {#teleport 85}

Some two-qubit states cannot be written as one qubit times another. They are **entangled**. The four **Bell states** are the standard examples, and they form an orthonormal basis of the two-qubit space.

$$\ket{\beta_{00}}=\tfrac{\ket{00}+\ket{11}}{\sqrt2}\quad\ket{\beta_{01}}=\tfrac{\ket{01}+\ket{10}}{\sqrt2}$$

$$\ket{\beta_{10}}=\tfrac{\ket{00}-\ket{11}}{\sqrt2}\quad\ket{\beta_{11}}=\tfrac{\ket{01}-\ket{10}}{\sqrt2}$$

They are made from $\ket{xy}$ by a Hadamard gate on the first qubit, followed by a CNOT.

**General measurements.** A measurement is described by matrices $M_m$, one for each outcome $m$, with $\sum_mM_m^\dagger M_m=I$. Outcome $m$ has probability $\bra\psi M_m^\dagger M_m\ket\psi$, and the state becomes $M_m\ket\psi$ divided by its length. The matrices $E_m=M_m^\dagger M_m$ are the **POVM elements**. They fix the probabilities, but not the state afterwards.

**Order of gates.** In a circuit drawing, time runs from left to right. In a matrix product the rightmost matrix acts first. So "first $A$, then $B$" is the matrix $BA$.

::: q PS4.15 | Measuring in the Bell basis | compute
*Easy.* Show that the two-qubit circuit $(\text{CNOT with qubit 1 as control})\circ(H\otimes I)$, followed by a computational basis measurement, performs a measurement in the Bell basis. Show that its POVM elements are the four projectors onto the Bell states. What are the corresponding measurement operators?
== ask
Show that the circuit turns each Bell state into a different $\ket{xy}$. Measuring $xy$ then tells which Bell state it was.
== use
The circuit has to undo the one that makes Bell states. That one is $H$ then CNOT. So the measurement is **CNOT first, then $H$**.
== write
**The order of the gates**

- The formula must be read from left to right, as in a circuit drawing. First comes CNOT, then $H$ on qubit 1. As a matrix product, the circuit is $W=(H\otimes I)\,\text{CNOT}$.
- If it is read as a matrix product, $H$ acts first, and the claim is false. For example, $\text{CNOT}(H\otimes I)\ket{\beta_{00}}=\frac12(\ket{00}+\ket{11}+\ket{01}-\ket{10})$, which is not a basis state.

**What $W$ does to the Bell states**

- CNOT gives $\ket{\beta_{00}}\mapsto\frac{\ket{00}+\ket{10}}{\sqrt2}=\ket+\ket0$. Then $H$ gives $\ket0\ket0=\ket{00}$.
- $\ket{\beta_{01}}\mapsto\frac{\ket{01}+\ket{11}}{\sqrt2}=\ket+\ket1\mapsto\ket{01}$.
- $\ket{\beta_{10}}\mapsto\frac{\ket{00}-\ket{10}}{\sqrt2}=\ket-\ket0\mapsto\ket{10}$.
- $\ket{\beta_{11}}\mapsto\frac{\ket{01}-\ket{11}}{\sqrt2}=\ket-\ket1\mapsto\ket{11}$.
- So $W\ket{\beta_{xy}}=\ket{xy}$ for all $x,y$. $W$ is unitary, so also $W^\dagger\ket{xy}=\ket{\beta_{xy}}$.

**Measurement operators and POVM**

- The circuit applies $W$ and then projects onto $\ket{xy}$. So the measurement operators are $M_{xy}=\kb{xy}{xy}\,W$.
- $\bra{xy}W=(W^\dagger\ket{xy})^\dagger=\bra{\beta_{xy}}$. So $M_{xy}=\kb{xy}{\beta_{xy}}$.
- The POVM elements are $E_{xy}=M_{xy}^\dagger M_{xy}=\ket{\beta_{xy}}\bk{xy}{xy}\bra{\beta_{xy}}=\kb{\beta_{xy}}{\beta_{xy}}$.
- These are the projectors onto the four Bell states. They add up to $I$, because the Bell states form an orthonormal basis. So outcome $xy$ has probability $|\bk{\beta_{xy}}\psi|^2$, which is a measurement in the Bell basis.
== note
After this circuit the qubits are in the state $\ket{xy}$, not in $\ket{\beta_{xy}}$. To leave the Bell state behind, apply $W^\dagger$ afterwards. Then the measurement operators are $\kb{\beta_{xy}}{\beta_{xy}}$ themselves. The POVM is the same.
:::

**Density operators** describe a system whose state is not fully known. If the state is $\ket{\psi_i}$ with probability $p_i$, then $\rho=\sum_ip_i\kb{\psi_i}{\psi_i}$. A state that is certain, $\rho=\kb\psi\psi$, is called **pure**. The state $I/2$ is a qubit about which nothing is known.

**The reduced state** of one half of a pair $AB$ is found with the **partial trace**, which adds up over a basis of the other half. The rule to remember is

$$\operatorname{tr}_B\big(\kb{a_1}{a_2}\otimes\kb{b_1}{b_2}\big)=\kb{a_1}{a_2}\cdot\bk{b_2}{b_1}.$$

::: q PS4.16 | Half of a Bell state | compute
*Medium.* (a) $AB$ is in the state $\ket a\ket b$ with $\ket a,\ket b$ pure. Show that the reduced density operator of $A$ alone is a pure state. (b) For each of the four Bell states, compute the reduced density operator of each qubit. Comment on what this says about local distinguishability.
== ask
Find out what one person sees if they hold only one of the two qubits.
== use
Use the partial trace rule. In (b) the mixed terms vanish because $\bk01=0$.
== write
**(a)**

- $\rho^{AB}=\kb aa\otimes\kb bb$.
- $\rho^A=\operatorname{tr}_B(\rho^{AB})=\kb aa\cdot\bk bb=\kb aa$, because $\bk bb=1$. This is a pure state.

**(b)**

- Write $s=\pm1$. For $\frac{\ket{00}+s\ket{11}}{\sqrt2}$ the density operator $\rho$ is half of
- $$\kb{00}{00}+s\kb{00}{11}\quad+\ s\kb{11}{00}+\kb{11}{11}$$
- Trace out qubit 2. $\kb{00}{11}=\kb01\otimes\kb01$ contributes $\kb01\cdot\bk10=0$. The other mixed term vanishes in the same way.
- So $\rho^{1}=\frac12(\kb00+\kb11)=\frac I2$. By symmetry $\rho^2=\frac I2$.
- For $\frac{\ket{01}+s\ket{10}}{\sqrt2}$, the mixed terms vanish again. $\kb{01}{01}$ gives $\kb00$ and $\kb{10}{10}$ gives $\kb11$. So $\rho^1=\frac I2$ and $\rho^2=\frac I2$.
- **All four Bell states have reduced state $I/2$ on both qubits.**
- **Local distinguishability.** Someone who holds only one qubit sees $I/2$ in all four cases. Any measurement gives the same probabilities, so one person alone learns nothing about which Bell state it is.
- The information is only in the correlation between the two qubits. The states are orthogonal, so they can be distinguished perfectly by a joint measurement as in [[PS4.15]].
== note
The whole pair is in a pure state, which is perfectly known, while each half is completely random. This cannot happen with ordinary bits, and it is a sign of entanglement. If the two holders each measure and then compare their results, they can find one of the two bits of $xy$, but not both.
:::

**Teleportation** sends an unknown qubit $\ket\psi=\alpha\ket0+\beta\ket1$ from Alice to Bob, using one shared Bell state and two ordinary bits. Alice does a Bell measurement on $\ket\psi$ and her half of $\ket{\beta_{00}}$. Just before she measures, the three qubits are in the state

$$\tfrac12\big[\ket{00}(\alpha\ket0+\beta\ket1)+\ket{01}(\alpha\ket1+\beta\ket0)$$

$$+\ \ket{10}(\alpha\ket0-\beta\ket1)+\ket{11}(\alpha\ket1-\beta\ket0)\big].$$

Alice gets two bits $M_1M_2$ and sends them to Bob. He applies $X$ if $M_2=1$ and then $Z$ if $M_1=1$, and has $\ket\psi$. Nothing travels faster than light, since Bob's qubit is useless until the two bits arrive. Nothing is cloned either, because Alice's original was destroyed by the measurement.

::: q PS4.17 | Measurements can wait | count
*Medium.* Prove that these two circuits have the same behaviour on all inputs. **Circuit 1.** Apply a controlled-$U$ (control on qubit 1, target on qubit 2), then measure qubit 1 in the computational basis. **Circuit 2.** Measure qubit 1 first, then apply $U$ to qubit 2 if the outcome is 1. Explain how this is used in teleportation to move Alice's measurements to the end.
== ask
Show that it does not matter whether the control qubit is measured before or after the controlled gate.
== use
The measurement of qubit 1 uses the projectors $P_0=\kb00\otimes I$ and $P_1=\kb11\otimes I$. Show that they commute with the controlled-$U$.
== write
- Controlled-$U$ is $C=\kb00\otimes I+\kb11\otimes U$.
- Any two-qubit state can be written as $\ket\Psi=\ket0\ket{u}+\ket1\ket{v}$, where $\ket u$ and $\ket v$ are vectors that need not have length 1, with $\bk uu+\bk vv=1$.
- **Circuit 1.** $C\ket\Psi=\ket0\ket u+\ket1U\ket v$. Measuring qubit 1 gives
- outcome 0 with probability $\bk uu$, leaving $\ket0\ket u$ (rescaled to length 1),
- outcome 1 with probability $\bra vU^\dagger U\ket v=\bk vv$, leaving $\ket1U\ket v$ (rescaled).
- **Circuit 2.** Measuring $\ket\Psi$ first gives 0 with probability $\bk uu$, leaving $\ket0\ket u$. Then nothing is done.
- It gives 1 with probability $\bk vv$, leaving $\ket1\ket v$. Then $U$ is applied, which gives $\ket1U\ket v$.
- The probabilities and final states are the same in both circuits. So the circuits are equivalent on all pure inputs, and by linearity on all mixed ones.
? In operators, $P_0C=\kb00\otimes I=CP_0$ and $P_1C=\kb11\otimes U=CP_1$. This shows the same in one line, and also covers qubits that are entangled with a third system.
- **Teleportation.** Bob's corrections $X^{M_2}$ and $Z^{M_1}$ depend on Alice's measured bits. This is Circuit 2, with her qubits as controls.
- By the principle, replace them by a controlled-$X$ from Alice's second qubit and a controlled-$Z$ from her first qubit, and measure her qubits at the end. The final state of Bob's qubit is the same.
- The moved version is convenient for analysis, since everything before the end is one unitary. But it needs quantum gates between Alice and Bob. The original needs only two ordinary bits, which is the point of teleportation.
:::

## 5.4 No-cloning {#cloning 70}

An ordinary file can be copied as often as you like. An unknown qubit cannot be copied at all. This **no-cloning theorem** is the reason why quantum key distribution works.

::: def The no-cloning theorem
There is no unitary $U$ such that $U\ket\psi\ket0=\ket\psi\ket\psi$ for all states $\ket\psi$. Even for just two states $\ket\psi\ne\ket\phi$, up to a phase, it is possible only if they are orthogonal.
:::

::: q PS4.18 | Cloning and distinguishing are equivalent | reduce
*Easy.* Explain how a device that correctly identifies which of two non-orthogonal states $\ket\psi$ or $\ket\phi$ it was given could be used to build a device that clones them, in violation of no-cloning. Conversely, explain how a cloning device could be used to distinguish non-orthogonal states.
== ask
Build each device out of the other one.
== use
If you know which state it is, prepare as many as you want. If you can clone, make very many copies. Then the two cases become almost orthogonal.
== write
- **From distinguishing to cloning.** Give the unknown state to the identifying device. It answers "$\psi$" or "$\phi$" with certainty.
- Both states are known in advance, so we know how to prepare them. Prepare two fresh copies of the one that was named.
- The result is $\ket\psi\ket\psi$ or $\ket\phi\ket\phi$. This clones two non-orthogonal states, which the no-cloning theorem forbids.
- **From cloning to distinguishing.** Run the cloning device again and again, to make $n$ copies. The state is now $\ket\psi^{\otimes n}$ or $\ket\phi^{\otimes n}$.
- The inner product of these two is $\bk\psi\phi^n$. Since $|\bk\psi\phi|<1$, it goes to 0 as $n$ grows. So the two cases become as close to orthogonal as we want.
- Orthogonal states can be told apart by a measurement. So measuring the $n$ copies identifies the state with an error probability as small as we want.
? A direct test. Measure each copy in a basis that contains $\ket\psi$. If the state is $\psi$, every outcome is "$\psi$". If it is $\phi$, all $n$ outcomes are "$\psi$" only with probability $|\bk\psi\phi|^{2n}$.
- So each device gives the other, and neither can exist.
:::

::: q PS4.19 | A cloner for two orthogonal states | explain
*Medium.* $\ket\psi$ and $\ket\phi$ are orthogonal states of one qubit. Design a circuit with a data qubit in one of these states and a target qubit in $\ket0$, which outputs $\ket\psi\ket\psi$ or $\ket\phi\ket\phi$. Discuss why this works for orthogonal but not for non-orthogonal states. How is cloning of orthogonal states connected to accessible information?
== ask
CNOT already copies $\ket0$ and $\ket1$. Reduce the general case to this one.
== use
Rotate the two states to $\ket0$ and $\ket1$, copy with CNOT, and rotate both qubits back.
== write
- **The rotation.** Let $V=\kb0\psi+\kb1\phi$. Then $V\ket\psi=\ket0$ and $V\ket\phi=\ket1$. It is unitary, because it maps one orthonormal basis to another.
- **The circuit.** Apply $V$ to the data qubit, then CNOT (control data, target the $\ket0$ qubit), then $V^\dagger$ to both qubits. As a formula, $(V^\dagger\otimes V^\dagger)\,\text{CNOT}\,(V\otimes I)$.
- **Input $\ket\psi$.** $\ket\psi\ket0\to\ket0\ket0\to\ket0\ket0\to\ket\psi\ket\psi$.
- **Input $\ket\phi$.** $\ket\phi\ket0\to\ket1\ket0\to\ket1\ket1\to\ket\phi\ket\phi$.
- **Why orthogonality is needed.** A unitary keeps inner products. If $\bk\psi\phi\ne0$, no unitary can send them to $\ket0$ and $\ket1$, which have inner product 0. So $V$ does not exist.
- In general, cloning would require $\bk\psi\phi=\bk\psi\phi^2$, so $\bk\psi\phi$ is 0 or 1 ([[PS4.20]]).
- **What happens to other states.** With input $\alpha\ket\psi+\beta\ket\phi$ the circuit gives $\alpha\ket\psi\ket\psi+\beta\ket\phi\ket\phi$. This is entangled, and is not two copies of the input.
- **Accessible information** is the most that a measurement can reveal about which state was prepared. For two orthogonal states that are equally likely, it is one full bit. The measurement in the basis $\{\ket\psi,\ket\phi\}$ identifies the state.
- So orthogonal states carry ordinary information, and ordinary information can be copied.
- For non-orthogonal states it is less than one bit, by the Holevo bound. If cloning were possible, many copies would raise it to one bit ([[PS4.18]]). So the limit on accessible information and the impossibility of cloning are the same fact.
:::

::: q PS4.20 | Tensor products and the unitarity proof | count
*Medium.* Show that $(A\otimes B)^*=A^*\otimes B^*$, $(A\otimes B)^T=A^T\otimes B^T$ and $(A\otimes B)^\dagger=A^\dagger\otimes B^\dagger$. Explain why the last one is needed to prove no-cloning by unitarity. Show how a cloning unitary $U$ with $U\ket\psi\ket0=\ket\psi\ket\psi$ leads to a contradiction when $\ket\psi$ and $\ket\phi$ are non-orthogonal.
== ask
Prove three rules by looking at the matrix entries. Then take the inner product of two cloning equations.
== use
The entry of $A\otimes B$ in row $(i,k)$ and column $(j,l)$ is $A_{ij}B_{kl}$.
== write
- $(A\otimes B)_{(i,k),(j,l)}=A_{ij}B_{kl}$, where $i,j$ index $A$ and $k,l$ index $B$.
- **Conjugate.** $(A_{ij}B_{kl})^*=A_{ij}^*B_{kl}^*$, which is the entry of $A^*\otimes B^*$.
- **Transpose.** $(A\otimes B)^T_{(i,k),(j,l)}=(A\otimes B)_{(j,l),(i,k)}=A_{ji}B_{lk}=(A^T)_{ij}(B^T)_{kl}$, which is the entry of $A^T\otimes B^T$.
- **Adjoint.** Do both. $(A\otimes B)^\dagger=((A\otimes B)^T)^*=(A^T\otimes B^T)^*=A^\dagger\otimes B^\dagger$.

**No-cloning by unitarity**

- Suppose $U\ket\psi\ket0=\ket\psi\ket\psi$ and $U\ket\phi\ket0=\ket\phi\ket\phi$.
- Take the adjoint of the first equation. The adjoint rule gives $(\ket\psi\otimes\ket0)^\dagger=\bra\psi\otimes\bra0$, so $\bra\psi\bra0U^\dagger=\bra\psi\bra\psi$. **This step needs the identity.**
- Multiply this by the second equation.
- Left side: $\bra\psi\bra0U^\dagger U\ket\phi\ket0=\bk\psi\phi\,\bk00=\bk\psi\phi$, because $U^\dagger U=I$.
- Right side: $\bra\psi\bra\psi\,\ket\phi\ket\phi=\bk\psi\phi^2$.
- So $\bk\psi\phi=\bk\psi\phi^2$, which means that $\bk\psi\phi(1-\bk\psi\phi)=0$. So $\bk\psi\phi$ is 0 or 1.
- If it is 0 the states are orthogonal, and if it is 1 they are the same state. For two different non-orthogonal states neither is true, which is a contradiction. So $U$ does not exist.
:::

::: q PS4.21 | Linearity forbids cloning | count
*Hard.* A copying machine with data slot $\rho$ and target slot $\sigma$ acts by a linear map, $\rho\otimes\sigma\to\mathcal E(\rho\otimes\sigma)=\rho\otimes\rho$. Show that if $\rho_1\ne\rho_2$ satisfy $\mathcal E(\rho_1\otimes\sigma)=\rho_1\otimes\rho_1$ and $\mathcal E(\rho_2\otimes\sigma)=\rho_2\otimes\rho_2$, then for $\rho=p\rho_1+(1-p)\rho_2$ with $0<p<1$, $\mathcal E(\rho\otimes\sigma)=p(\rho_1\otimes\rho_1)+(1-p)(\rho_2\otimes\rho_2)\ne\rho\otimes\rho$.
== ask
If a machine copies two states, linearity forces what it does to their mixture. Show that this is not a copy of the mixture.
== use
Compute the difference of the two sides. It factors nicely.
== write
- Let $q=1-p$, so $\rho=p\rho_1+q\rho_2$.
- **Linearity.** $\rho\otimes\sigma=p(\rho_1\otimes\sigma)+q(\rho_2\otimes\sigma)$. So $\mathcal E(\rho\otimes\sigma)=p\,\rho_1\otimes\rho_1+q\,\rho_2\otimes\rho_2$.
- **What a copy would be.** $\rho\otimes\rho=p^2\rho_1\otimes\rho_1+pq\,\rho_1\otimes\rho_2+pq\,\rho_2\otimes\rho_1+q^2\rho_2\otimes\rho_2$.
- **The difference.** Use $p-p^2=pq$ and $q-q^2=pq$.
- The difference $\mathcal E(\rho\otimes\sigma)-\rho\otimes\rho$ is $pq$ times
- $$\rho_1\otimes\rho_1-\rho_1\otimes\rho_2\quad-\ \rho_2\otimes\rho_1+\rho_2\otimes\rho_2$$
- which factors into $(\rho_1-\rho_2)\otimes(\rho_1-\rho_2)$. So the difference is $pq\,(\rho_1-\rho_2)\otimes(\rho_1-\rho_2)$.
- $pq>0$ because $0<p<1$. And $\rho_1-\rho_2\ne0$, so the tensor product of this matrix with itself is not 0.
? If $D\ne0$ has an entry $D_{ij}\ne0$, then $D\otimes D$ has the entry $D_{ij}^2\ne0$.
- So $\mathcal E(\rho\otimes\sigma)\ne\rho\otimes\rho$. A linear machine that copies $\rho_1$ and $\rho_2$ fails on every proper mixture of them. So no linear machine copies all states.
== note
This is different from [[PS4.20]]. It uses only linearity, so it also covers machines that are not unitary, for example those that measure or throw things away. And it shows that a machine that copies two orthogonal states must fail on mixtures of them.
:::

## 5.5 Entanglement and Bell's inequality {#bell 65}

Two people who share an entangled pair get matching results, however far apart they are. Einstein, Podolsky and Rosen (1935) argued that the results must have been fixed in advance, like a pair of gloves put into two boxes. Bell found a test. If the results are fixed in advance, a certain average is at most 2. Quantum mechanics predicts $2\sqrt2$, and experiments agree with quantum mechanics.

The fact used for cheating in the next question is that $\ket{\beta_{00}}=\frac{\ket{00}+\ket{11}}{\sqrt2}=\frac{\ket{++}+\ket{--}}{\sqrt2}$. So if both people measure in the same basis, they get equal results, in **either** basis.

::: q PS4.22 | Cheating at quantum coin tossing | attack
*Easy.* In the BB84 coin-tossing protocol, Alice sends Bob photons that are all polarised in one basis, rectilinear or diagonal, and encode random bits. Describe how Alice can cheat with the EPR effect. (a) What does she transmit, and what does she keep? (b) After Bob announces his guess of her basis, what does she measure, and why does this help? (c) Why does the cheat need perfect detection and storage?
== ask
Alice should commit to a basis. Then Bob guesses it, and the coin shows whether he was right. With entangled pairs, Alice never commits to anything and decides after hearing the guess.
== use
Know the honest protocol first. Alice picks one random basis and sends random bits in it. Bob measures each photon in a random basis and keeps two tables. He guesses the basis. If he is right he wins. Alice then reveals her basis and bits, and Bob checks them against his table for that basis, which should agree completely.
== write
**(a)**

- Instead of single photons with a definite polarisation, Alice prepares entangled pairs in the state $\ket{\beta_{00}}=\frac{\ket{00}+\ket{11}}{\sqrt2}$.
- She sends one photon of each pair to Bob and **stores the other, without measuring it**. She has not chosen a basis.
- Bob notices nothing. His photon has reduced state $I/2$ ([[PS4.16]]). This is the same as for an honest Alice who sends random bits in either basis.

**(b)**

- Bob measures his photons and announces his guess of the basis.
- Alice claims that the **opposite** basis was the right one. She now measures all her stored photons in that opposite basis.
- The pairs are perfectly correlated in both bases. So her results equal Bob's results for all photons that he measured in that basis.
- She announces these results as her original bits. They match Bob's table completely, so his check succeeds.
- Alice wins every time and is never caught. An honest Alice wins only half the time. If she lied about her basis without entangled pairs, her bits would be wrong in about half of Bob's table.

**(c)**

- Alice must keep her photons, without disturbing them, until Bob has announced his guess. Every photon that is lost or damaged in storage leaves her without a result.
- Then she must detect every one of them. If a detector misses a photon, she has to guess the bit, and is wrong half the time.
- With $k$ missing photons that Bob checks, she escapes only with probability $2^{-k}$. Bob expects perfect agreement, so one mismatch exposes her.
- Photon storage and detectors with almost no loss were far out of reach in 1984, and are still hard. So Bennett and Brassard called the threat theoretical and not practical.
== note
The lesson is bigger than this protocol. Mayers, Lo and Chau later showed that unconditionally secure quantum bit commitment is impossible, with an attack of the same kind.
:::

::: q PS4.23 | The CHSH inequality | count
*Medium.* Alice measures one of $Q,R\in\{\pm1\}$ and Bob measures one of $S,T\in\{\pm1\}$. Assume local realism, which means that the values exist before the measurement and that Alice's measurement does not affect Bob's. (a) Show $QS+RS+RT-QT=(Q+R)S+(R-Q)T$. (b) Show that one of the two terms is 0, so the expression is $\pm2$. (c) Deduce $E[QS]+E[RS]+E[RT]-E[QT]\le2$.
== ask
Assume that all four values exist at once. Show that a certain combination can never be larger than 2, and so neither can its average.
== use
If $Q$ and $R$ are both $\pm1$, they are either equal or opposite.
== write
**(a)**

- Expand the right side. $(Q+R)S+(R-Q)T=QS+RS+RT-QT$, as required.

**(b)**

- **If $Q=R$**, then $R-Q=0$ and $Q+R=\pm2$. The expression is $\pm2S=\pm2$.
- **If $Q=-R$**, then $Q+R=0$ and $R-Q=2R=\pm2$. The expression is $\pm2T=\pm2$.
- So one term is always 0, and $QS+RS+RT-QT\in\{-2,+2\}$.

**(c)**

- By realism, the four values $(q,r,s,t)$ exist together before any measurement, with some probability $p(q,r,s,t)$. By locality this does not depend on who measures what.
- So the average of the whole expression is
- $$\sum_{q,r,s,t}p(q,r,s,t)\,(qs+rs+rt-qt)\le\sum_{q,r,s,t}p(q,r,s,t)\cdot2=2$$
- The average of a sum is the sum of the averages. So $E[QS]+E[RS]+E[RT]-E[QT]\le2$.
== note
Say where each assumption is used. Realism lets us write one probability $p(q,r,s,t)$ for all four values, although only two are measured in each run. Locality lets the same $S$ appear in both $QS$ and $RS$.
:::

::: q PS4.24 | Quantum mechanics breaks the bound | compute
*Medium.* Alice and Bob share $\ket\psi=\frac{\ket{01}-\ket{10}}{\sqrt2}$ and measure $Q=Z_1$, $R=X_1$, $S=\frac{-Z_2-X_2}{\sqrt2}$, $T=\frac{Z_2-X_2}{\sqrt2}$. (a) Compute $\langle QS\rangle,\langle RS\rangle,\langle RT\rangle,\langle QT\rangle$. (b) Show that $\langle QS\rangle+\langle RS\rangle+\langle RT\rangle-\langle QT\rangle=2\sqrt2$, which violates the Bell inequality of Problem 23 (the bank says "Problem 30"). (c) Which assumptions of local realism must be given up?
== ask
Compute four average values $\bra\psi(A\otimes B)\ket\psi$ and add them up.
== use
Only four basic averages are needed, for $Z\otimes Z$, $X\otimes X$, $Z\otimes X$ and $X\otimes Z$. Everything else follows by linearity.
== write
**Four basic averages**

- $Z\otimes Z\ket\psi=\frac{-\ket{01}+\ket{10}}{\sqrt2}=-\ket\psi$. So $\langle ZZ\rangle=-1$.
- $X\otimes X\ket\psi=\frac{\ket{10}-\ket{01}}{\sqrt2}=-\ket\psi$. So $\langle XX\rangle=-1$.
- $Z\otimes X\ket\psi=\frac{\ket{00}+\ket{11}}{\sqrt2}$, which is orthogonal to $\ket\psi$. So $\langle ZX\rangle=0$.
- $X\otimes Z\ket\psi=\frac{-\ket{11}-\ket{00}}{\sqrt2}$, also orthogonal. So $\langle XZ\rangle=0$.

**(a)**

- $\langle QS\rangle=\frac1{\sqrt2}(-\langle ZZ\rangle-\langle ZX\rangle)=\frac1{\sqrt2}(1-0)=\frac1{\sqrt2}$.
- $\langle RS\rangle=\frac1{\sqrt2}(-\langle XZ\rangle-\langle XX\rangle)=\frac1{\sqrt2}(0+1)=\frac1{\sqrt2}$.
- $\langle RT\rangle=\frac1{\sqrt2}(\langle XZ\rangle-\langle XX\rangle)=\frac1{\sqrt2}(0+1)=\frac1{\sqrt2}$.
- $\langle QT\rangle=\frac1{\sqrt2}(\langle ZZ\rangle-\langle ZX\rangle)=\frac1{\sqrt2}(-1-0)=-\frac1{\sqrt2}$.

**(b)**

- $\langle QS\rangle+\langle RS\rangle+\langle RT\rangle-\langle QT\rangle=\frac4{\sqrt2}=2\sqrt2\approx2.83$.
- This is larger than 2, so it violates the inequality of [[PS4.23]].

**(c)**

- The proof of the inequality used two assumptions. **Realism** says that the values of $Q,R,S,T$ exist before they are measured. **Locality** says that Alice's choice and result do not affect Bob's.
- Experiments agree with $2\sqrt2$. So at least one of the two must be given up. The inequality does not tell us which.
- The usual reading of quantum mechanics gives up realism, since results do not exist until the measurement. Other readings, such as Bohm's, keep realism and give up locality.
- In no case can Alice send a message this way. Bob's own results look like fair coin flips, whatever she does.
== note
$S$ and $T$ are valid $\pm1$ observables. For example $S^2=\frac{(Z+X)^2}2=\frac{Z^2+X^2+ZX+XZ}2=\frac{2I}2=I$, because $ZX=-XZ$.
:::

## 5.6 Shor's algorithm {#shor 60}

RSA is safe only as long as factoring is hard. **Shor's algorithm** factors $N$ quickly on a large quantum computer. Only one step of it is quantum.

::: def Order
For $\gcd(x,N)=1$, the **order** of $x$ modulo $N$ is the smallest $r\ge1$ with $x^r\equiv1\pmod N$.
:::

**From order to factors.** Suppose that $r$ is even and $y=x^{r/2}$. Then $y^2\equiv1$, so $N$ divides $y^2-1=(y-1)(y+1)$. If $y\not\equiv-1$, then $N$ divides neither bracket alone. So each bracket must contain a part of $N$, and $\gcd(y-1,N)$ and $\gcd(y+1,N)$ are proper factors.

::: def Shor's reduction
1. If $N$ is even, output 2.
2. If $N=a^b$ for integers $a\ge1$, $b\ge2$, output $a$.
3. Pick a random $x$ from 1 to $N-1$. If $\gcd(x,N)>1$, output it.
4. Find the order $r$ of $x$ modulo $N$. **This is the quantum step.**
5. If $r$ is even and $x^{r/2}\not\equiv-1\pmod N$, output $\gcd(x^{r/2}-1,N)$ or $\gcd(x^{r/2}+1,N)$. Otherwise go back to step 3.
:::

For an odd $N$ that is not a prime power, step 5 succeeds for at least half of all $x$.

::: q PS4.25 | The order of 5 modulo 21 | compute
*Easy.* Show that the order of $x=5$ modulo $N=21$ is 6. Verify that $5^6\equiv1\pmod{21}$ and that no smaller positive exponent works.
== ask
Compute the powers of 5 until you reach 1.
== use
Multiply the last result by 5 and reduce mod 21 each time.
== write
- $\gcd(5,21)=1$, so the order exists.

| $r$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $5^r\bmod21$ | 5 | 4 | 20 | 16 | 17 | **1** |

- For example $5^2=25\equiv4$, $5\cdot20=100=4\cdot21+16$, and $5\cdot17=85=4\cdot21+1$.
- $5^6\equiv1$, and none of $5^1,\dots,5^5$ is 1. So the order is $r=6$.
== note
Here $5^{3}\equiv20\equiv-1\pmod{21}$. So $x=5$ is one of the choices for which step 5 of Shor's algorithm fails, and another $x$ would have to be picked.
:::

::: q PS4.26 | Why 15 is the first interesting number | compute
*Easy.* Show that $N=15$ is the smallest composite number that is neither even nor a perfect power $a^b$ with $a\ge1$, $b\ge2$, so it is the smallest for which order finding is needed.
== ask
Check all smaller composite numbers, then check 15.
== use
List the composite numbers below 15.
== write
- The composite numbers below 15 are 4, 6, 8, 9, 10, 12 and 14.
- 4, 6, 8, 10, 12 and 14 are even, so step 1 finds the factor 2.
- $9=3^2$ is a perfect power, so step 2 finds the factor 3.
- $15=3\cdot5$ is composite and odd.
- It is not a perfect power. $3^2=9<15<16=4^2$, and $2^3=8<15<27=3^3$. For $b\ge4$ the smallest power with $a\ge2$ is $2^4=16>15$.
- So 15 is the smallest composite number that reaches the order-finding step.
:::

::: q PS4.27 | The multiplication operator is unitary | count
*Medium.* $U\ket y=\ket{xy\bmod N}$ for $0\le y\le2^L-1$, where $\gcd(x,N)=1$. For $N\le y\le2^L-1$, $U$ leaves $\ket y$ unchanged. Show that $U$ is unitary.
== ask
Show that $U$ only shuffles the basis states. A shuffle is always unitary.
== use
$x$ has an inverse modulo $N$. So multiplication by $x$ can be undone.
== write
- Define $\pi(y)=xy\bmod N$ for $0\le y<N$ and $\pi(y)=y$ for $N\le y<2^L$. Then $U\ket y=\ket{\pi(y)}$.
- **$\pi$ is one-to-one on $\{0,\dots,N-1\}$.** If $xy\equiv xy'\pmod N$, multiply by $x^{-1}$, which exists because $\gcd(x,N)=1$. Then $y\equiv y'$, and both are between 0 and $N-1$, so $y=y'$.
- $\pi$ maps $\{0,\dots,N-1\}$ to itself and is one-to-one, so it is a bijection of this finite set. On the numbers from $N$ up it is the identity.
- So $\pi$ is a bijection of the whole set $\{0,\dots,2^L-1\}$.
- **Unitary.** For basis states, $\bra{y'}U^\dagger U\ket y=\bk{\pi(y')}{\pi(y)}$. This is 1 if $\pi(y)=\pi(y')$, which means $y=y'$, and 0 otherwise.
- So $U^\dagger U=I$. $U$ is a square matrix, so $UU^\dagger=I$ as well, and $U$ is unitary.
- Its inverse is $U^\dagger\ket y=\ket{x^{-1}y\bmod N}$ for $y<N$.
:::

::: q PS4.28 | Factoring 91 with Shor | compute
*Hard.* Factor $N=91$ with quantum order finding. (1) Confirm that 91 is not even and not a perfect power. (2) Take $x=4$ and compute its order $r$ modulo 91. (3) Show that $x^{r/2}\bmod91=64\equiv-27$, so $x^{r/2}\not\equiv-1$ and the algorithm succeeds. (4) Compute $\gcd(x^{r/2}-1,N)$ and $\gcd(x^{r/2}+1,N)$. (5) Explain why the reduction is efficient only with a quantum computer.
== ask
Run Shor's algorithm by hand, and find the order by trying all powers.
== use
Powers of 4 modulo 91, then two greatest common divisors.
== write
**(1)**

- 91 is odd.
- It is not a square, since $9^2=81<91<100=10^2$. It is not a cube, since $4^3=64<91<125=5^3$.
- It is not a fourth power ($3^4=81<91<256=4^4$), a fifth power ($2^5=32<91<243=3^5$) or a sixth power ($2^6=64<91<729=3^6$). For $b\ge7$, $2^7=128>91$. So it is not a perfect power.

**(2)**

- $\gcd(4,91)=1$. The powers are

| $k$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $4^k\bmod91$ | 4 | 16 | 64 | 74 | 23 | **1** |

- For example $4\cdot64=256=2\cdot91+74$, $4\cdot74=296=3\cdot91+23$, and $4\cdot23=92=91+1$.
- The first 1 appears at $k=6$, so $r=6$.

**(3)**

- $r$ is even, and $x^{r/2}=4^3=64$. Since $64-91=-27$, $64\equiv-27\pmod{91}$.
- $-1\equiv90\ne64$. So $x^{r/2}\not\equiv-1$, and step 5 succeeds.

**(4)**

- $\gcd(63,91)$: $91=1\cdot63+28$, $63=2\cdot28+7$, $28=4\cdot7$. So it is $\mathbf7$.
- $\gcd(65,91)$: $91=1\cdot65+26$, $65=2\cdot26+13$, $26=2\cdot13$. So it is $\mathbf{13}$.
- $7\cdot13=91$, so 91 is factored.

**(5)**

- All other steps are fast on an ordinary computer. These are the parity test, the perfect power test, gcds, and powers modulo $N$. Their time is polynomial in the number of digits of $N$.
- Finding the order is different. The order can be almost as large as $N$, which is exponential in the number of digits. Trying all powers as above takes up to $N$ steps. No polynomial-time classical algorithm is known, and one would give fast factoring.
- A quantum computer computes $x^k\bmod N$ for a superposition of many $k$ at once. The result repeats with period $r$. The quantum Fourier transform turns this period into something that a measurement shows with good probability.
- This takes about $(\log N)^3$ gates. So with the quantum step the whole algorithm is polynomial.
:::

::: remember For this page
- Probability is the squared length of the inner product. Different BB84 bases always give $\frac12$.
- Unitaries keep inner products. This one fact proves no-cloning.
- The classical limit in CHSH is 2, and the quantum value is $2\sqrt2$.
- In Shor's algorithm only the order finding is quantum.
:::
