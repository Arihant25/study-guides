desc: The quantum half of the POIS 2026 end-sem problem set, taught from zero and solved. Qubits, Pauli matrices, BB84, teleportation, no-cloning, EPR, the CHSH inequality and Shor's algorithm.
lead: What changes when a message is carried by tiny particles of light? You need no physics for this page. It solves questions 8 to 28 of Problem Set 4.

An ordinary message can be copied without anybody knowing. A message written on single particles of light cannot, because reading a particle can change it. So two people can notice when somebody is listening. You will use that fact again and again on this page.

The word "quantum" sounds frightening, but in these questions you mostly multiply 2 × 2 matrices and expand brackets. That is easier than it sounds. All the maths you need is in [[5.1]], including complex numbers.

Section [[5.6]] is different. There you see how a quantum computer could break RSA. The matrices are hardly needed for it, so you can even start there.

{{times}}

## 5.1 Qubits and operators {#qubits 110}

### In simple words

You do not have to understand physics for this page. Treat it as a chapter on 2 × 2 matrices with unusual symbols.

A normal bit is like a coin lying on the table, heads or tails. A **qubit** is like a spinning coin. While it spins, it is a mixture of both. When you slap your hand on it, it shows heads or tails, and the spinning is over. Looking at a qubit is called **measuring**. It gives 0 or 1, and it destroys the mixture.

In maths, the mixture is written as a column of two numbers, $\alpha$ and $\beta$. The chance of getting 0 is $\vert\alpha\vert^2$, and the chance of getting 1 is $\vert\beta\vert^2$. The two chances must add up to 1.

For example, take the column with entries $0.6$ and $0.8$. The chance of 0 is $0.36$ and the chance of 1 is $0.64$, which add up to 1.

**Complex numbers.** The entries may contain $i$, with $i^2=-1$. The **conjugate** $z^*$ replaces $i$ by $-i$, so $(2+3i)^*=2-3i$. The size is $\vert a+bi\vert^2=a^2+b^2$, so $\vert i\vert^2=1$.

**Matrix times vector.** Go along the row of the matrix and down the column of the vector, multiply the pairs and add them up.

$$\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}ax+by\\cx+dy\end{pmatrix}$$

**The strange brackets.** $\ket0$ is only a name for a column vector. The same thing lying on its side is a row vector, written $\bra0$. Put a row before a column, $\bk01$, and you get a number. Put a column before a row, $\kb01$, and you get a matrix.

**The tensor product** $\otimes$ describes two qubits together. Two qubits have four basic states, $\ket{00},\ket{01},\ket{10},\ket{11}$, so the column has 4 entries. An operator $A\otimes B$ means "do $A$ to the first qubit and $B$ to the second".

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

::: q PS4.8 | Three dependent vectors | compute | easy
Show that the vectors $(1,-1)$, $(1,2)$ and $(2,1)$ are linearly dependent.
== ask
Three arrows are given in the plane. Show that one of them can be made from the other two. This is called **linearly dependent**.
== use
Add the first two.
== idea
Add the first two arrows, entry by entry. $1+1=2$ and $-1+2=1$. So the sum is $(2,1)$, which is the third arrow.

So the third arrow gives no new direction. In the usual form, bring everything to one side. "First plus second minus third is zero", with the factors $1,1,-1$.

"Dependent" means that you can get zero with factors that are not all zero. We have found such factors, and the question is done. In a plane this is always possible for three arrows, since two directions are enough to reach every point.
== write
- $(1,-1)+(1,2)=(2,1)$.
- So $1\cdot(1,-1)+1\cdot(1,2)-1\cdot(2,1)=(0,0)$, with coefficients $1,1,-1$ that are not all zero.
- Therefore the vectors are linearly dependent.
== note
Any three vectors in a two-dimensional space are dependent. Giving the explicit combination is still the safest answer.
:::

::: q PS4.9 | Pauli matrices as outer products | compute | easy
Write each of the Pauli operators $X$, $Y$, $Z$ in outer-product notation $\kb\cdot\cdot$ in the basis $\ket0,\ket1$.
== ask
Write the three matrices $X$, $Y$ and $Z$ using the brackets $\ket\cdot\bra\cdot$ in place of the square table.
== use
$\kb ij$ is the matrix with a single 1, in row $i$ and column $j$ (counting from 0).
== idea
$\kb01$ is "column times row". Multiply it out and you get a table with a single 1, at row 0, column 1, and zeros elsewhere.

$$\kb01=\begin{pmatrix}1\\0\end{pmatrix}\begin{pmatrix}0&1\end{pmatrix}=\begin{pmatrix}0&1\\0&0\end{pmatrix}$$

So the four products $\kb00,\kb01,\kb10,\kb11$ are like four boxes, one for each place in the table. To write a matrix, look at each entry and put it in front of its box.

$X$ has a 1 at (0,1) and a 1 at (1,0). So $X=\kb01+\kb10$. The other two are done in the same way.

There is also a nice way to read it. $\kb10$ means "take 0 and make it 1". So $X$ says "0 becomes 1 and 1 becomes 0".
== write
- $\kb ij$ has a 1 in row $i$, column $j$ and zeros elsewhere. For any matrix, $A=\sum_{i,j}A_{ij}\kb ij$, where $A_{ij}=\bra iA\ket j$.
- $X=\kb01+\kb10$.
- $Y=-i\,\kb01+i\,\kb10$.
- $Z=\kb00-\kb11$.
- **Check for $X$.** $X\ket0=\ket0\bk10+\ket1\bk00=0+\ket1=\ket1$, as it should be.
:::

::: q PS4.10 | Eigenvectors of the Pauli matrices | compute | medium
Find the eigenvalues, eigenvectors and spectral representations $\sum_i\lambda_i\kb{v_i}{v_i}$ of $X$, $Y$ and $Z$.
== ask
For most vectors, a matrix turns them into another direction. Some special vectors keep their direction and only get multiplied by a number. These are the **eigenvectors**, and the numbers are the **eigenvalues**. Find them for $X$, $Y$ and $Z$.
== use
Solve $\det(A-\lambda I)=0$. All three matrices have trace 0 and determinant $-1$, so they have the same eigenvalues.
== idea
**The numbers.** For a 2 × 2 matrix you get them from the equation $\lambda^2-(\text{trace})\lambda+\text{determinant}=0$. The **trace** is the sum of the diagonal, and the **determinant** is $ad-bc$. For all three matrices the trace is 0 and the determinant is $-1$. So $\lambda^2=1$, and $\lambda$ is $+1$ or $-1$.

**The vectors.**

- $Z$ leaves $\ket0$ as it is and puts a minus before $\ket1$. So these two are its eigenvectors, with $+1$ and $-1$.
- $X$ swaps the two entries. Which vectors do not change under a swap? Those with equal entries, $(1,1)$. Which ones only change the sign? $(1,-1)$. Divide by $\sqrt2$ so that the length is 1, and you have $\ket+$ and $\ket-$.
- $Y$ works in the same way, with an $i$ in one of the entries.

**Spectral representation** means writing the matrix as "eigenvalue times (column × row of the eigenvector)", added up. It is only a way of putting the result together.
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

::: q PS4.11 | Projectors, Hermitian and unitary matrices | count | medium
(a) Show that any projector $P$ satisfies $P^2=P$. (b) Show that a normal matrix is Hermitian if and only if it has real eigenvalues. (c) Show that if $U$ and $V$ are unitary, then $U\otimes V$ is unitary.
== ask
Three short proofs. (a) A projector applied twice does the same as once. (b) A normal matrix equals its own adjoint exactly when its eigenvalues are real. (c) If two matrices are unitary, so is their tensor product.
== use
(a) Multiply out, using $\bk ij=0$ for $i\ne j$. (b) The spectral theorem says that a normal matrix is $\sum_i\lambda_i\kb ii$ for some orthonormal basis. (c) $(A\otimes B)(C\otimes D)=AC\otimes BD$.
== idea
For (a), think of the shadow of a chair on the floor at noon. If you took the shadow of that shadow, you would get the same shadow again. A projector behaves in the same way. When you multiply $P$ by itself, every mixed product $\bk ij$ is 0 while every $\bk ii$ is 1. So only the original terms remain.

For (b), the spectral theorem lets us write the matrix as a sum of "eigenvalue × projector". Taking the adjoint leaves the projectors as they are and conjugates the eigenvalues. The matrix is therefore equal to its own adjoint exactly when each eigenvalue is equal to its own conjugate. Since $a+bi=a-bi$ is possible only when $b=0$, this happens only for real numbers.

For (c), recall that $U$ is unitary when $U^\dagger$ undoes it. $U\otimes V$ means doing $U$ to the first qubit and $V$ to the second. If you can undo each of them separately, you can undo them together.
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

## 5.2 BB84 key distribution {#bb84 95}

### In simple words

Alice and Bob want a shared secret key, and the attacker has unlimited computing power. Quantum physics can help, since **looking at a qubit can change it**. So if Eve listens, she leaves traces.

Imagine four kinds of arrows on a card, ↑ → ↗ ↘. There are two kinds of readers. The straight reader can tell ↑ from →. The slanted reader can tell ↗ from ↘. If you put a slanted arrow into the straight reader, it shows ↑ or → **at random**. The card is changed to what it has shown. What was there before is lost.

**BB84** uses this.

1. Alice sends many cards. For each she tosses two coins, one for the bit and one for the kind of arrow (straight or slanted).
2. Bob does not know the kind, so he chooses a reader at random for each card.
3. Afterwards they talk on the phone and compare only the *kinds*, not the bits. Where the kinds agree, they have the same bit. They throw the rest away.
4. They compare a few of the bits openly. If there are many mistakes, Eve was listening.

In the symbols below, the straight arrows are $\ket0,\ket1$ and the slanted ones are $\ket+,\ket-$. A "basis" is a kind of reader.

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

**Why it is secure.** Eve does not know the basis. If she measures in the wrong one, she disturbs the qubit. Then Bob gets a wrong bit half the time, even in the right basis. She guesses wrong half the time, so measuring everything causes 25% errors.

::: q PS4.12 | Matching bases give equal bits | compute | easy
Alice sends $\ket{\psi_{a_kb_k}}$ with $\ket{\psi_{00}}=\ket0$, $\ket{\psi_{10}}=\ket1$, $\ket{\psi_{01}}=\ket+$, $\ket{\psi_{11}}=\ket-$. Bob measures in basis $b_k'$ and gets $a_k'$. There is no noise and no eavesdropper. Show that (a) if $b_k'\ne b_k$, then $a_k'$ is random and uncorrelated with $a_k$, and (b) if $b_k'=b_k$, then $a_k'=a_k$.
== ask
Show by calculation that (a) with the wrong reader Bob gets a pure coin toss and (b) with the right reader he gets exactly Alice's bit.
== use
The probability of outcome $i$ is $|\bk{v_i}\psi|^2$. Every computational state has overlap $\pm\frac1{\sqrt2}$ with every diagonal state.
== idea
Only one rule is needed. The chance of an outcome is the **square of the inner product** of the two vectors.

For (a), let Alice send $\ket0=(1,0)$ while Bob uses the slanted reader, whose first vector is $\ket+=\frac1{\sqrt2}(1,1)$. The inner product is $\frac1{\sqrt2}(1\cdot1+1\cdot0)=\frac1{\sqrt2}$, and its square is $\frac12$, which leaves $\frac12$ for the other outcome as well. You get the same two numbers when Alice sends $\ket1$, so Bob's result tells him nothing about her bit.

For (b), Alice sends $\ket0$ and Bob uses the straight reader. The inner product of $\ket0$ with itself is 1, and so he gets 0 for certain. The other outcome has inner product 0 and therefore never occurs.

Do this for all four states that Alice can send, and you have answered the whole question.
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

::: q PS4.13 | The random sample test | count | hard bank:medium
Alice and Bob compare a random $n$ of their $2n$ bits. The probability of fewer than $\delta n$ errors in the check bits and more than $(\delta+\epsilon)n$ errors in the other $n$ bits is less than $\exp[-O(\epsilon^2n)]$ for large $n$. (1) Assume there are $\mu n$ errors in the $2n$ bits, $0\le\mu\le2$. If there are $\delta n$ errors on the check bits and $(\delta+\epsilon)n$ on the rest, show $\delta=(\mu-\epsilon)/2$. Use this to show $p\le\binom{2n}n^{-1}\binom{\mu n}{\delta n}\binom{(2-\mu)n}{(\delta+\epsilon)n}$. (2) With Stirling's approximation, show $p\le\exp[-O(\epsilon^2n)]$.
== ask
Alice and Bob have $2n$ bits and compare a random half of them openly. If that half has few mistakes, they believe that the other half is good too. Show that they are wrong only with a tiny chance. The formula printed in the question has a mistake, so you also have to correct it.
== use
Count the ways to choose the check bits. A check set of size $n$ with $\delta n$ wrong bits has $(1-\delta)n$ **right** bits. The printed bound has the wrong number in the last binomial.
== idea
An exit poll works because, if you ask a randomly chosen half of the voters, the other half will hardly have voted very differently. This question asks you to put a number on that "hardly".

Part (1) is only counting. Imagine a bag with $2n$ balls, of which $\mu n$ are red (these are the mistakes) and the rest are white. You draw $n$ balls and ask for the chance that exactly $\delta n$ of them are red. From school you know that this is

$$\frac{(\text{ways for red})\times(\text{ways for white})}{\text{all ways to draw }n}$$

If $\delta n$ of your $n$ balls are red, then $n-\delta n=(1-\delta)n$ of them must be white. The question paper has $(\delta+\epsilon)n$ in this place. This is a mistake, as the small example with $n=3$ in the answer shows. The symbol $\binom Nk$, read "N choose k", is the number of ways to choose $k$ things out of $N$.

Part (2) asks how small this chance is. Large binomials are awkward, so we replace each of them by a power of 2 using a standard formula. In the exponent the parts $2n$ and $-2n$ cancel. What remains is about $-\epsilon^2n$, so the chance falls very quickly as $n$ grows. The function $H(x)$ in this step is called the entropy. All you need to know about it here is that it has its highest value, 1, at $\frac12$ and goes down on both sides.

If you are short of time, learn part (1) with the correction. Those are the surest marks in the question.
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

::: q PS4.14 | Perfect distinguishing would break BB84 | attack | medium
Show that if Eve could distinguish non-orthogonal quantum states perfectly, she could compromise BB84 and all QKD protocols based on the same principles. Explain precisely how she would get the full key without disturbing the channel, and why this conflicts with the no-cloning theorem.
== ask
Imagine Eve gets hold of a magic device that can look at a qubit and say which of the four BB84 states it is in, without ever being wrong. Show that she could then read the whole key without Alice or Bob noticing anything. Then explain why nobody can build such a device.
== use
If you know exactly which state a qubit was in, you can make a new one.
== idea
The only reason Eve gets caught in BB84 is that she has to guess which reader to use. Whenever she guesses wrong she spoils the card. If she can read the kind of arrow along with its direction from the device, there is nothing left to guess.

So what would she do with it? She stops each card on the way, uses the device on it and then sends Bob a fresh card with the same arrow. As far as Bob can tell he has received Alice's card. When the two of them compare a few bits later on, everything matches and they go ahead with a key that Eve also has.

Now for why it cannot exist. Once you know exactly which arrow is on a card, nothing stops you from drawing it on two fresh cards instead of one. So Eve's device could be used to copy unknown qubits. We know from the no-cloning theorem in [[5.4]] that this is impossible, so the device must be impossible too. Notice that we never said anything about how powerful Eve's computer is. That is what makes BB84 different from RSA.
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

## 5.3 Bell states and teleportation {#teleport 100}

### In simple words

Take a pair of gloves and put each glove in its own box. Send one box to Delhi and one to Chennai. Whoever opens the box in Delhi and sees a left glove knows at once that the one in Chennai is a right glove. Two **entangled** qubits are linked in a similar way. Each one alone gives a random result, but the two results fit together. With qubits it goes further than with gloves, and [[5.5]] shows how.

$\frac{\ket{00}+\ket{11}}{\sqrt2}$ is read as "either both are 0 or both are 1, each with chance $\frac12$". The number $\frac1{\sqrt2}$ is there because its square is $\frac12$.

The four **Bell states** are the four standard pairs of this kind. "Measuring in the Bell basis" means asking which of the four you have.

**How a gate works on two qubits.** Work through the terms one by one. CNOT flips the second bit if the first one is 1. So $\ket{00}$ stays as it is, and $\ket{11}$ becomes $\ket{10}$. $H$ turns $\ket0$ into $\ket+$, $\ket1$ into $\ket-$, and also back again.

Some two-qubit states cannot be written as one qubit times another. They are **entangled**. The four **Bell states** are the standard examples, and they form an orthonormal basis of the two-qubit space.

$$\ket{\beta_{00}}=\tfrac{\ket{00}+\ket{11}}{\sqrt2}\quad\ket{\beta_{01}}=\tfrac{\ket{01}+\ket{10}}{\sqrt2}$$

$$\ket{\beta_{10}}=\tfrac{\ket{00}-\ket{11}}{\sqrt2}\quad\ket{\beta_{11}}=\tfrac{\ket{01}-\ket{10}}{\sqrt2}$$

They are made from $\ket{xy}$ by a Hadamard gate on the first qubit, followed by a CNOT.

**General measurements.** A measurement is described by matrices $M_m$, one for each outcome $m$, with $\sum_mM_m^\dagger M_m=I$. Outcome $m$ has probability $\bra\psi M_m^\dagger M_m\ket\psi$, and the state becomes $M_m\ket\psi$ divided by its length. The matrices $E_m=M_m^\dagger M_m$ are the **POVM elements**. They fix the probabilities, but not the state afterwards.

**Order of gates.** In a circuit drawing, time runs from left to right. In a matrix product the rightmost matrix acts first. So "first $A$, then $B$" is the matrix $BA$.

::: q PS4.15 | Measuring in the Bell basis | compute | easy
Show that the two-qubit circuit $(\text{CNOT with qubit 1 as control})\circ(H\otimes I)$, followed by a computational basis measurement, performs a measurement in the Bell basis. Show that its POVM elements are the four projectors onto the Bell states. What are the corresponding measurement operators?
== ask
A small circuit with two gates is followed by an ordinary measurement. Show that together they tell you which of the four Bell states you had. Then write down the matrices that describe this measurement.
== use
The circuit has to undo the one that makes Bell states. That one is $H$ then CNOT. So the measurement is **CNOT first, then $H$**.
== idea
An ordinary measurement can only tell apart $\ket{00},\ket{01},\ket{10}$ and $\ket{11}$. So the circuit has to **translate** each Bell state into one of these.

Follow the first one. $\frac{\ket{00}+\ket{11}}{\sqrt2}$ goes through CNOT. The first term stays $\ket{00}$ and the second becomes $\ket{10}$. Now the second qubit is 0 in both terms, and the first is $\frac{\ket0+\ket1}{\sqrt2}=\ket+$. Then $H$ turns $\ket+$ into $\ket0$. The result is $\ket{00}$. Do the same for the other three, and you get $\ket{01},\ket{10}$ and $\ket{11}$.

**Careful with the order.** CNOT has to come first and then $H$. If you read the formula in the question as a matrix product, you get the opposite order. Say in one line that you read it from left to right, as in a circuit diagram.

**The matrices.** "First translate, then look" is the operator $M_{xy}=\kb{xy}{\beta_{xy}}$. The part $\bra{\beta_{xy}}$ measures how much of Bell state $xy$ is there, and the result is the state $\ket{xy}$. A **POVM element** is $M^\dagger M$, in which only the measuring part is left. Here it is $\kb{\beta_{xy}}{\beta_{xy}}$, the projector onto that Bell state.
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

::: q PS4.16 | Half of a Bell state | compute | medium
(a) $AB$ is in the state $\ket a\ket b$ with $\ket a,\ket b$ pure. Show that the reduced density operator of $A$ alone is a pure state. (b) For each of the four Bell states, compute the reduced density operator of each qubit. Comment on what this says about local distinguishability.
== ask
Two qubits are in a known state, but you hold only **one** of them. What can you say about your qubit alone? Do this (a) for a pair with no link, and (b) for the four Bell states.
== use
Use the partial trace rule. In (b) the mixed terms vanish because $\bk01=0$.
== idea
A **density matrix** $\rho$ is a way of writing down that you do not know exactly which state you have. If the state is $\ket0$ or $\ket1$ with chance $\frac12$ each, the matrix is $\frac12\kb00+\frac12\kb11=\frac I2$. That is nothing but a coin toss.

The **partial trace** is the calculation for "forget the other qubit". Terms in which the other qubit is *the same* on both sides are kept. Terms in which it is *different* are dropped.

In (a) the two qubits are not linked in any way. When you forget the other one, your own is still $\ket a$, which is a pure state.

In (b), take $\frac{\ket{00}+\ket{11}}{\sqrt2}$ and forget the second qubit. The mixed terms have a 0 on one side and a 1 on the other, so they are dropped. You are left with "0 with chance $\frac12$, 1 with chance $\frac12$", which is $\frac I2$.

The same $\frac I2$ comes out for **all four** Bell states. If you are holding only one half of a pair, you see a fair coin toss in every case and have no way of telling which of the four it is. The words "local distinguishability" in the question are asking about exactly this. To tell them apart you need both qubits, because the difference is in how the two results fit together.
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

::: q PS4.17 | Measurements can wait | count | medium
Prove that these two circuits have the same behaviour on all inputs. **Circuit 1.** Apply a controlled-$U$ (control on qubit 1, target on qubit 2), then measure qubit 1 in the computational basis. **Circuit 2.** Measure qubit 1 first, then apply $U$ to qubit 2 if the outcome is 1. Explain how this is used in teleportation to move Alice's measurements to the end.
== ask
Circuit 1 uses the first qubit to control a gate, and measures it afterwards. Circuit 2 measures it first, and then applies the gate only if the result was 1. Show that both do the same.
== use
The measurement of qubit 1 uses the projectors $P_0=\kb00\otimes I$ and $P_1=\kb11\otimes I$. Show that they commute with the controlled-$U$.
== idea
Write any state of two qubits as "first is 0, and then something" plus "first is 1, and then something else", $\ket0\ket u+\ket1\ket v$.

**Circuit 1.** The gate changes only the second part, so $\ket v$ becomes $U\ket v$. Then measure. You get 0 with the rest $\ket u$, or 1 with the rest $U\ket v$.

**Circuit 2.** Measure first. You get 0 with the rest $\ket u$, or 1 with the rest $\ket v$. In the second case apply $U$, and the rest is $U\ket v$.

Both give the same results. The chances are the same too, since $U$ does not change the length of a vector.

It is like "if it rains, take an umbrella". It makes no difference whether you decide it automatically and look at the sky later, or look first and then decide.

**In teleportation**, Bob repairs his qubit according to Alice's two results. By this rule we may also let Alice's qubits control the repair directly and measure them at the very end. This is easier to calculate with. In practice it is done the first way, since then only two ordinary bits have to be sent.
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

## 5.4 No-cloning {#cloning 85}

### In simple words

You can photocopy a page. Can you copy an unknown qubit too? To copy it you would have to know what it is. To know that, you would have to measure it, and measuring changes it. Maybe somebody could build a cleverer machine that copies without measuring? By the **no-cloning theorem** there is no such machine.

It is enough to know one property of quantum machines for the proof. **They do not change the inner product of two states.** The inner product is a number for how similar two states are. It is 1 if they are the same and 0 if they are completely different (orthogonal), so 0.7 is somewhere in between.

Now suppose that two states have the similarity 0.7. After copying, you have two of each, and their similarity is $0.7\times0.7=0.49$. But the machine is not allowed to change the number. $0.7\ne0.49$, so the machine does not exist. It would work only for numbers with $s=s^2$, and these are 0 and 1.

An ordinary file can be copied as often as you like. An unknown qubit cannot be copied at all. This **no-cloning theorem** is the reason why quantum key distribution works.

::: def The no-cloning theorem
There is no unitary $U$ such that $U\ket\psi\ket0=\ket\psi\ket\psi$ for all states $\ket\psi$. Even for just two states $\ket\psi\ne\ket\phi$, up to a phase, it is possible only if they are orthogonal.
:::

::: q PS4.18 | Cloning and distinguishing are equivalent | reduce | medium bank:easy
Explain how a device that correctly identifies which of two non-orthogonal states $\ket\psi$ or $\ket\phi$ it was given could be used to build a device that clones them, in violation of no-cloning. Conversely, explain how a cloning device could be used to distinguish non-orthogonal states.
== ask
Two imaginary machines. One can tell two similar states apart without mistakes. The other can copy them. Show that if you had one of them, you could build the other.
== use
If you know which state it is, prepare as many as you want. If you can clone, make very many copies. Then the two cases become almost orthogonal.
== idea
**From telling apart to copying.** Suppose the output of the first machine is $\psi$. You know what $\psi$ looks like, so you make two new ones. Done, that is a copy.

It is like recognising a tune after hearing it once. If you know which tune it is, you can play it as often as you like.

**From copying to telling apart.** You have one unknown qubit, and it is $\psi$ or $\phi$. From a single one you cannot say for sure, since they are similar. So make a thousand copies and measure for each of them whether it is $\psi$.

- If it is $\psi$, you get "yes" all thousand times.
- If it is $\phi$, you get "yes" each time only with a chance below 1, say 0.5. Getting it all thousand times is practically impossible.

So now you know which one it is. In symbols, the similarity of a thousand copies is $\bk\psi\phi^{1000}$, which is almost 0. Both machines therefore exist or do not exist together, and by no-cloning they do not.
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

::: q PS4.19 | A cloner for two orthogonal states | explain | medium
$\ket\psi$ and $\ket\phi$ are orthogonal states of one qubit. Design a circuit with a data qubit in one of these states and a target qubit in $\ket0$, which outputs $\ket\psi\ket\psi$ or $\ket\phi\ket\phi$. Discuss why this works for orthogonal but not for non-orthogonal states. How is cloning of orthogonal states connected to accessible information?
== ask
For two states that are **completely different** (orthogonal), copying is possible. Draw the circuit. Say why it does not work for similar states. Then say what this has to do with the amount of information one can read out.
== use
Rotate the two states to $\ket0$ and $\ket1$, copy with CNOT, and rotate both qubits back.
== idea
CNOT can already copy $\ket0$ and $\ket1$. It flips the empty second qubit exactly when the first one is 1, so $\ket1\ket0$ becomes $\ket1\ket1$ while $\ket0\ket0$ stays as it is.

If you are given two other states at right angles, make a small detour. First rotate, so that $\ket\psi$ becomes $\ket0$ and $\ket\phi$ becomes $\ket1$. Then copy with CNOT, and after that rotate both qubits back.

With two similar states you cannot even take the first step. A rotation does not change angles. $\ket0$ and $\ket1$ are at right angles, so only states that were at right angles to begin with can be turned into them.

**Accessible information** is how much you can find out about the state by measuring it. When the two states are at right angles, one measurement tells them apart with certainty, which is one full bit. Such a state is no different from an ordinary bit, and ordinary bits can be copied. When the states are similar you can never be fully sure, and so you get less than one bit. If copying were possible, you could make a thousand copies and raise it to a full bit. This is another way of seeing why copying is impossible.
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

::: q PS4.20 | Tensor products and the unitarity proof | count | medium
Show that $(A\otimes B)^*=A^*\otimes B^*$, $(A\otimes B)^T=A^T\otimes B^T$ and $(A\otimes B)^\dagger=A^\dagger\otimes B^\dagger$. Explain why the last one is needed to prove no-cloning by unitarity. Show how a cloning unitary $U$ with $U\ket\psi\ket0=\ket\psi\ket\psi$ leads to a contradiction when $\ket\psi$ and $\ket\phi$ are non-orthogonal.
== ask
First three rules for the tensor product, about conjugate, transpose and adjoint. Then use the third one to prove the no-cloning theorem.
== use
The entry of $A\otimes B$ in row $(i,k)$ and column $(j,l)$ is $A_{ij}B_{kl}$.
== idea
**The three rules.** Every entry of $A\otimes B$ is "an entry of $A$ times an entry of $B$". Conjugating a product conjugates both factors. Transposing means swapping row and column, and it happens in $A$ and in $B$ at the same time. The adjoint is both of these together. So nothing more than "look at one entry" is needed.

**No-cloning.** Suppose a machine $U$ copies both $\psi$ and $\phi$. Write down both equations.

$$U\ket\psi\ket0=\ket\psi\ket\psi\qquad U\ket\phi\ket0=\ket\phi\ket\phi$$

Take the inner product of the two equations, left side with left side and right side with right side. (To do that, the first equation has to be turned on its side, and here you need the third rule.)

- **Left side.** $U$ does not change inner products, so it is just $\bk\psi\phi$.
- **Right side.** Two copies give $\bk\psi\phi$ times $\bk\psi\phi$.

So the number $s=\bk\psi\phi$ has to satisfy $s=s^2$. Only 0 and 1 do that. 0 means orthogonal and 1 means the same state. For anything in between there is no such machine.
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

::: q PS4.21 | Linearity forbids cloning | count | hard
A copying machine with data slot $\rho$ and target slot $\sigma$ acts by a linear map, $\rho\otimes\sigma\to\mathcal E(\rho\otimes\sigma)=\rho\otimes\rho$. Show that if $\rho_1\ne\rho_2$ satisfy $\mathcal E(\rho_1\otimes\sigma)=\rho_1\otimes\rho_1$ and $\mathcal E(\rho_2\otimes\sigma)=\rho_2\otimes\rho_2$, then for $\rho=p\rho_1+(1-p)\rho_2$ with $0<p<1$, $\mathcal E(\rho\otimes\sigma)=p(\rho_1\otimes\rho_1)+(1-p)(\rho_2\otimes\rho_2)\ne\rho\otimes\rho$.
== ask
Another proof, which uses only that the machine is **linear**. It copies two states $\rho_1$ and $\rho_2$ correctly. Show that it then must fail for a mixture of the two.
== use
Compute the difference of the two sides. It factors nicely.
== idea
**Linear** means that if you put in a mixture, you get out the same mixture of the results. If $\rho$ is "half $\rho_1$, half $\rho_2$", then the output is "half (two copies of $\rho_1$), half (two copies of $\rho_2$)".

Is this two copies of $\rho$? No. Think of two coins.

- **What the machine gives.** Both coins are heads, or both are tails. They are always equal.
- **What real copies would be.** Two separate coins. They can also be different, such as heads and tails.

So the results are not the same, and the machine fails.

The calculation shows the same thing. Multiply out $\rho\otimes\rho$ as you would multiply out $(a+b)(a+b)$. You get four terms, with the mixed ones among them. The machine's output has only two. Subtract them, and the difference can be written as $p(1-p)$ times $(\rho_1-\rho_2)\otimes(\rho_1-\rho_2)$. This is zero only if $\rho_1=\rho_2$ or if there is no real mixture.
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
This is different from [[PS4.20]]. It uses only linearity. So it also covers machines that are not unitary, for example those that measure or throw things away. And it shows that a machine that copies two orthogonal states must fail on mixtures of them.
:::

## 5.5 Entanglement and Bell's inequality {#bell 80}

### In simple words

Remember the gloves in two boxes. The Delhi glove was a left glove all along, even before anyone opened the box. Is it the same with entangled qubits? Was the result already fixed in advance and only hidden from us?

Einstein believed that it was. This belief is called **local realism**. "Realism" means that the results exist before anyone looks. "Local" means that what Alice does in Delhi cannot affect Bob in Chennai at that moment.

John Bell found a way to test it. He described a game with scores. If the results are fixed in advance, the average score can be **at most 2**. Quantum physics predicts about **2.83**. The experiment has been done many times, and the result agrees with quantum physics. So these pairs are not like gloves.

$E[\dots]$ means "the average of". $\langle QS\rangle$ means the same thing in quantum calculations.

Two people who share an entangled pair get matching results, however far apart they are. Einstein, Podolsky and Rosen (1935) argued that the results must have been fixed in advance, like a pair of gloves put into two boxes. Bell found a test. If the results are fixed in advance, a certain average is at most 2. Quantum mechanics predicts $2\sqrt2$, and experiments agree with quantum mechanics.

The fact used for cheating in the next question is that $\ket{\beta_{00}}=\frac{\ket{00}+\ket{11}}{\sqrt2}=\frac{\ket{++}+\ket{--}}{\sqrt2}$. So if both people measure in the same basis, they get equal results, in **either** basis.

::: q PS4.22 | Cheating at quantum coin tossing | attack | medium bank:easy
In the BB84 coin-tossing protocol, Alice sends Bob photons that are all polarised in one basis, rectilinear or diagonal, and encode random bits. Describe how Alice can cheat with the EPR effect. (a) What does she transmit, and what does she keep? (b) After Bob announces his guess of her basis, what does she measure, and why does this help? (c) Why does the cheat need perfect detection and storage?
== ask
Alice and Bob want to toss a coin over the phone, and neither trusts the other. In this method Alice fixes a "kind of arrow" in secret, and Bob wins if he guesses it. Show how Alice can cheat with entangled pairs.
== use
Know the honest protocol first. Alice picks one random basis and sends random bits in it. Bob measures each photon in a random basis and keeps two tables. He guesses the basis. If he is right he wins. Alice then reveals her basis and bits. Bob checks them against his table for that basis, which should agree completely.
== idea
**The fair method.** Alice chooses a kind, straight or slanted, and sends many photons of that kind. Bob reads each photon with a random reader and notes the results in two lists, one for each reader. Then he guesses the kind. If he is right, he wins. Then Alice says which bits she had sent, and Bob compares them with his list for that kind. This is meant to stop her from lying.

**The cheat.** Alice does not decide at all. She makes linked pairs, keeps one photon of each pair and sends the other. When Bob says "I guess straight", she says, "Sorry, it was slanted."

Now she needs the right bits for the slanted kind. She reads *her* photons with the slanted reader. The pairs are linked, so she gets exactly what Bob has in his slanted list. Bob compares, everything fits, and he believes her.

**(c) Why must everything be perfect?** She has to keep the photons until Bob has spoken. If some get lost, she has to guess those bits, and each guess is wrong with chance $\frac12$. One wrong bit, and Bob knows that she has cheated.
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

::: q PS4.23 | The CHSH inequality | count | medium
Alice measures one of $Q,R\in\{\pm1\}$ and Bob measures one of $S,T\in\{\pm1\}$. Assume local realism, which means that the values exist before the measurement and that Alice's measurement does not affect Bob's. (a) Show $QS+RS+RT-QT=(Q+R)S+(R-Q)T$. (b) Show that one of the two terms is 0, so the expression is $\pm2$. (c) Deduce $E[QS]+E[RS]+E[RT]-E[QT]\le2$.
== ask
Four values $Q,R,S,T$ are each $+1$ or $-1$. If they all exist in advance, a certain combination of them is at most 2 on average. Prove it.
== use
If $Q$ and $R$ are both $\pm1$, they are either equal or opposite.
== idea
**(a)** is school algebra. Multiply out the right side and compare.

**(b)** Look at $(Q+R)S+(R-Q)T$. $Q$ and $R$ are each $+1$ or $-1$.

- If they are equal, then $R-Q=0$ and the second part goes away. The first part is $\pm2$ times $\pm1$.
- If they are opposite, then $Q+R=0$ and the first part goes away. The second part is $\pm2$ times $\pm1$.

In both cases the result is $+2$ or $-2$. Try it with $Q=1,R=-1,S=1,T=1$. You get $0\cdot1+(-2)\cdot1=-2$.

**(c)** If a number is never above 2, then its average is also not above 2. If nobody in the class has more than 80 marks, the average cannot be 85.

This step looks simple, but in it we use the assumption that all four values exist at the same time. In reality Alice measures only one of $Q,R$ and Bob only one of $S,T$. Say this in your answer.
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

::: q PS4.24 | Quantum mechanics breaks the bound | compute | medium
Alice and Bob share $\ket\psi=\frac{\ket{01}-\ket{10}}{\sqrt2}$ and measure $Q=Z_1$, $R=X_1$, $S=\frac{-Z_2-X_2}{\sqrt2}$, $T=\frac{Z_2-X_2}{\sqrt2}$. (a) Compute $\langle QS\rangle,\langle RS\rangle,\langle RT\rangle,\langle QT\rangle$. (b) Show that $\langle QS\rangle+\langle RS\rangle+\langle RT\rangle-\langle QT\rangle=2\sqrt2$, which violates the Bell inequality of Problem 23 (the bank says "Problem 30"). (c) Which assumptions of local realism must be given up?
== ask
Now do the same game with a real entangled pair. Compute the four averages and add them up. You get $2\sqrt2\approx2.83$, which is more than 2.
== use
Only four basic averages are needed, for $Z\otimes Z$, $X\otimes X$, $Z\otimes X$ and $X\otimes Z$. Everything else follows by linearity.
== idea
$Z\otimes Z$ means "both measure with $Z$, and multiply the two results". The average is computed as row × matrix × column, $\bra\psi(Z\otimes Z)\ket\psi$.

**Four small calculations are enough.** The state is $\frac{\ket{01}-\ket{10}}{\sqrt2}$, so the two bits are always different.

- Both use $Z$. The results are always opposite, so the product is always $-1$.
- Both use $X$. Again they are always opposite, so $-1$.
- One uses $Z$ and the other $X$. There is no relation, so the average is 0. This holds for both mixed cases.

**Put them together.** $S$ and $T$ are made of $Z$ and $X$ with the factor $\frac1{\sqrt2}$. So each of the four averages is $+\frac1{\sqrt2}$ or $-\frac1{\sqrt2}$. The signs are chosen so that all four terms help. The sum is $4\times\frac1{\sqrt2}=2\sqrt2$.

**(c)** [[PS4.23]] proved "at most 2" under two assumptions, realism and locality. Nature gives 2.83. So at least one of the assumptions is wrong.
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
- In the usual reading of quantum mechanics realism is given up, since results do not exist until the measurement. In other readings, such as Bohm's, realism is kept and locality is given up.
- In no case can Alice send a message this way. Bob's own results look like fair coin flips, whatever she does.
== note
$S$ and $T$ are valid $\pm1$ observables. For example $S^2=\frac{(Z+X)^2}2=\frac{Z^2+X^2+ZX+XZ}2=\frac{2I}2=I$, because $ZX=-XZ$.
:::

## 5.6 Shor's algorithm {#shor 75}

### In simple words

RSA is safe because nobody can split a 600-digit number into its two primes. A large quantum computer could do it, with **Shor's algorithm**. So far, such large machines do not exist.

The surprising part is that Shor does not look for factors. He looks for a **repeating pattern**. Take the powers of some number modulo $N$. For 2 modulo 15 they are $2,4,8,1,2,4,8,1,\dots$. The pattern repeats after 4 steps. This length is called the **order**, and the letter for it is $r$.

**How does the order give the factors?** $2^4\equiv1$ means that 15 divides $2^4-1$. And $2^4-1=(2^2-1)(2^2+1)=3\times5$. These are the factors of 15.

Finding the length of the pattern is hopeless for an ordinary computer if $N$ is large. The pattern can be enormously long. A quantum computer finds it quickly. Everything else is done by an ordinary computer.

$\gcd(a,b)$ is the greatest common divisor, which you know from school as HCF.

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

::: q PS4.25 | The order of 5 modulo 21 | compute | easy
Show that the order of $x=5$ modulo $N=21$ is 6. Verify that $5^6\equiv1\pmod{21}$ and that no smaller positive exponent works.
== ask
Compute the powers of 5 modulo 21 until you get 1. Show that this happens for the first time at the sixth power.
== use
Multiply the last result by 5 and reduce mod 21 each time.
== idea
You do not need large numbers. After each step keep only the remainder, and multiply that by 5.

- $5$
- $5\times5=25$, and $25-21=4$
- $4\times5=20$
- $20\times5=100$, and $100-84=16$
- $16\times5=80$, and $80-63=17$
- $17\times5=85$, and $85-84=1$

The 1 comes at the sixth step and not earlier. So the order is 6. Write down all six, because the question also asks you to show that no smaller number works.
== write
- $\gcd(5,21)=1$, so the order exists.

| $r$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $5^r\bmod21$ | 5 | 4 | 20 | 16 | 17 | **1** |

- For example $5^2=25\equiv4$, $5\cdot20=100=4\cdot21+16$, and $5\cdot17=85=4\cdot21+1$.
- $5^6\equiv1$, and none of $5^1,\dots,5^5$ is 1. So the order is $r=6$.
== note
Here $5^{3}\equiv20\equiv-1\pmod{21}$. So $x=5$ is one of the choices for which step 5 of Shor's algorithm fails. Another $x$ would have to be picked.
:::

::: q PS4.26 | Why 15 is the first interesting number | compute | easy
Show that $N=15$ is the smallest composite number that is neither even nor a perfect power $a^b$ with $a\ge1$, $b\ge2$, so it is the smallest for which order finding is needed.
== ask
Shor's algorithm first deals with easy numbers, the even ones and the perfect powers such as $9=3^2$. Show that 15 is the smallest composite number (not a prime) that is not easy.
== use
List the composite numbers below 15.
== idea
Make a list of all the composite numbers below 15, which are 4, 6, 8, 9, 10, 12 and 14.

- 4, 6, 8, 10, 12 and 14 are even, so they are easy.
- 9 is $3^2$, so it is easy.

Nothing else is left below 15. Now look at 15 itself. It is odd. It is not a square, because it lies between 9 and 16. It is not a cube, because it lies between 8 and 27. Higher powers start at $2^4=16$, which is already too large. So 15 is not easy.

That is why the first experiments with Shor's algorithm factored 15.
== write
- The composite numbers below 15 are 4, 6, 8, 9, 10, 12 and 14.
- 4, 6, 8, 10, 12 and 14 are even, so step 1 finds the factor 2.
- $9=3^2$ is a perfect power, so step 2 finds the factor 3.
- $15=3\cdot5$ is composite and odd.
- It is not a perfect power. $3^2=9<15<16=4^2$, and $2^3=8<15<27=3^3$. For $b\ge4$ the smallest power with $a\ge2$ is $2^4=16>15$.
- So 15 is the smallest composite number that reaches the order-finding step.
:::

::: q PS4.27 | The multiplication operator is unitary | count | medium
$U\ket y=\ket{xy\bmod N}$ for $0\le y\le2^L-1$, where $\gcd(x,N)=1$. For $N\le y\le2^L-1$, $U$ leaves $\ket y$ unchanged. Show that $U$ is unitary.
== ask
$U$ takes a number $y$ and turns it into $xy\bmod N$. Show that this is a permitted quantum operation, which means that it is **unitary**.
== use
$x$ has an inverse modulo $N$. So multiplication by $x$ can be undone.
== idea
**The idea.** If an operation only rearranges the basic states, like shuffling a pack of cards, it is always unitary. Shuffling can be undone, and nothing gets lost or doubled. So we have to show only that $y\mapsto xy$ is a shuffle, so that no two different $y$ land on the same place.

Take $N=5$ and $x=2$. Then $0,1,2,3,4$ go to $0,2,4,1,3$. Every number appears once, so it is a shuffle.

Compare this with $N=6$ and $x=2$. Then $0,1,2,3,4,5$ go to $0,2,4,0,2,4$. Here 0 and 3 land on the same place. It fails because 2 and 6 have a common factor. That is why the question says $\gcd(x,N)=1$.

**The proof.** If $xy$ and $xy'$ have the same remainder, multiply by the inverse of $x$, and you get $y=y'$. The inverse exists because there is no common factor.

Why the numbers from $N$ onwards? With $L$ qubits you have $2^L$ states, usually more than $N$. The remaining ones are simply left where they are.
== write
- Define $\pi(y)=xy\bmod N$ for $0\le y<N$ and $\pi(y)=y$ for $N\le y<2^L$. Then $U\ket y=\ket{\pi(y)}$.
- **$\pi$ is one-to-one on $\{0,\dots,N-1\}$.** If $xy\equiv xy'\pmod N$, multiply by $x^{-1}$, which exists because $\gcd(x,N)=1$. Then $y\equiv y'$, and both are between 0 and $N-1$, so $y=y'$.
- $\pi$ maps $\{0,\dots,N-1\}$ to itself and is one-to-one, so it is a bijection of this finite set. On the numbers from $N$ up it is the identity.
- So $\pi$ is a bijection of the whole set $\{0,\dots,2^L-1\}$.
- **Unitary.** For basis states, $\bra{y'}U^\dagger U\ket y=\bk{\pi(y')}{\pi(y)}$. This is 1 if $\pi(y)=\pi(y')$, which means $y=y'$, and 0 otherwise.
- So $U^\dagger U=I$. $U$ is a square matrix, so $UU^\dagger=I$ as well, and $U$ is unitary.
- Its inverse is $U^\dagger\ket y=\ket{x^{-1}y\bmod N}$ for $y<N$.
:::

::: q PS4.28 | Factoring 91 with Shor | compute | medium bank:hard
Factor $N=91$ with quantum order finding. (1) Confirm that 91 is not even and not a perfect power. (2) Take $x=4$ and compute its order $r$ modulo 91. (3) Show that $x^{r/2}\bmod91=64\equiv-27$, so $x^{r/2}\not\equiv-1$ and the algorithm succeeds. (4) Compute $\gcd(x^{r/2}-1,N)$ and $\gcd(x^{r/2}+1,N)$. (5) Explain why the reduction is efficient only with a quantum computer.
== ask
Factor 91 with Shor's method, by hand. The order, which a quantum computer would find, you find by trying.
== use
Powers of 4 modulo 91, then two greatest common divisors.
== idea
**(1)** Check that 91 is not easy. It is odd, and it lies between $9^2$ and $10^2$, between $4^3$ and $5^3$, and so on.

**(2)** Compute the powers of 4 modulo 91, always with the last remainder. $4,16,64$, then $256-182=74$, then $296-273=23$, then $92-91=1$. So the order is $r=6$.

**(3)** Take half of it, $4^3=64$. Is it $-1$, which is 90? No. So we may go on.

**(4)** We know that $4^6-1=(64-1)(64+1)=63\times65$ is divisible by 91. But neither 63 nor 65 alone is divisible by 91. So 91 must be split between them. Find the common parts.

- HCF of 63 and 91 is 7.
- HCF of 65 and 91 is 13.

And $7\times13=91$.

**(5)** For 91 we needed six steps. For a 600-digit number the pattern would be unimaginably long, and no ordinary computer can go through it. Only the quantum step can find its length quickly. All the other steps are fast on an ordinary computer.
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
