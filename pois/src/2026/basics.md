desc: The background for Principles of Information Security, from zero. Bit strings and XOR, probability, negligible functions, modular arithmetic, security games, reductions, hybrid arguments and counterexamples.
lead: Everything the problem sets assume you already know. If the questions look unreadable, this page is the reason they will stop looking that way.

The banks use about thirty symbols and six kinds of argument again and again. Learn them here once and most questions turn into a pattern you recognise.

{{times}}

## B.1 Reading the symbols {#symbols 20}

Every message, key and ciphertext in this course is a string of bits. A **bit** is a 0 or a 1.

| You see | Read it as | Example |
|---|---|---|
| $\bits^n$ | all strings of exactly $n$ bits | $\bits^2$ is 00, 01, 10, 11. In general there are $2^n$ of them. |
| $\bits^*$ | all strings of any length | |
| $\bits^{\le\ell}$ | all strings of at most $\ell$ bits | |
| $\vert x\vert$ | the length of $x$ in bits | $\vert 0110\vert=4$ |
| $x\cat y$ | $x$ followed by $y$ | $01\cat 10=0110$ |
| $0^n$ | $n$ zeros in a row | $0^3=000$ |
| $1^n$ | $n$ ones in a row, used to tell an algorithm how large to make its keys | $\Gen(1^n)$ |
| $f:X\to Y$ | $f$ takes an input from $X$ and gives an output in $Y$ | $G:\bits^n\to\bits^{n+1}$ stretches $n$ bits to $n+1$ |
| $k\leftarrow\mathcal K$ | pick $k$ at random from $\mathcal K$, with every element equally likely | |
| $F_k(x)$ | the function $F$ with key $k$, applied to $x$. Also written $F(k,x)$. | |
| $\forall$, $\exists$ | "for every" and "there is" | |
| $\langle a,b\rangle$ | the pair $a$ and $b$ sent together | |

The number $n$ is the **security parameter**. It is roughly the key length. "Efficient" means the running time is at most some polynomial in $n$, such as $n^3$.

**XOR**, written $\oplus$, compares two bits. The result is 1 when they differ and 0 when they are equal. On strings it works position by position.

$$0110\oplus 1100=1010$$

Four facts about XOR do most of the work in this course.

- $x\oplus x=0^n$. Anything XORed with itself cancels.
- $x\oplus 0^n=x$.
- The order does not matter.
- If $a\oplus b=c$, then $a=b\oplus c$. This follows by XORing $b$ onto both sides.

::: try
Simplify $(m\oplus k)\oplus k$. Then simplify $(m_0\oplus k)\oplus(m_1\oplus k)$.
==
$(m\oplus k)\oplus k=m\oplus(k\oplus k)=m\oplus 0^n=m$. This is how decryption of the one-time pad works.

$(m_0\oplus k)\oplus(m_1\oplus k)=m_0\oplus m_1$. The key vanishes. This is why a pad must never be used twice.
:::

## B.2 Chance {#chance 30}

**Uniform** means every outcome is equally likely. A uniform string in $\bits^n$ takes each particular value with probability $1/2^n=2^{-n}$.

**Independent** means that knowing one value tells you nothing about the other. For independent events, multiply the probabilities.

**Conditional probability** is the chance of $A$ once you know $B$ happened.

$$\Pr[A\mid B]=\frac{\Pr[A\text{ and }B]}{\Pr[B]}$$

::: reading
The bottom, $\Pr[B]$, restricts attention to the cases where $B$ happened. The top counts the part of those cases where $A$ happened too. With a fair die, let $A$ be "the roll is 2" and $B$ be "the roll is even". Then $\Pr[A\mid B]=\frac{1/6}{1/2}=\frac13$.
:::

**Union bound.** The chance that at least one of several bad events happens is at most the sum of their chances. If each of $q$ queries causes trouble with probability $2^{-n}$, the chance of any trouble is at most $q/2^n$.

**The masking fact.** This is the most used fact in the course.

::: remember The masking fact
If $k$ is uniform in $\bits^n$ and independent of $m$, then $c=m\oplus k$ is uniform and independent of $m$.
:::

::: exam Proof of the masking fact
- Fix any message $m$ and any value $c$.
- $m\oplus k=c$ happens exactly when $k=m\oplus c$.
? XOR $m$ onto both sides. The two $m$ terms on the left cancel and leave $k$ alone.
- That is one particular key, so $\Pr[m\oplus k=c]=2^{-n}$.
- This number is the same for every $m$, so $c$ carries no information about $m$.
? If the chance of seeing $c$ changed with $m$, then seeing $c$ would favour some messages. It does not change, so no message is favoured.
:::

The same fact holds for addition modulo $p$ with a uniform $k$, and for multiplication in a group with a uniform group element.

**The birthday fact.** Draw $q$ values at random from a set of size $N$. There are $q(q-1)/2$ pairs, and each pair matches with probability $1/N$. By the union bound,

$$\Pr[\text{some two are equal}]\le\frac{q(q-1)}{2N}\le\frac{q^2}{2N}.$$

So repeats become likely once $q$ is around $\sqrt N$. With $n$-bit values, that is around $2^{n/2}$ draws.

::: try
A scheme picks a fresh uniform $r\in\bits^{128}$ for each message and breaks if any $r$ repeats. Bound the chance of a break after $2^{40}$ messages.
==
$q=2^{40}$ and $N=2^{128}$, so the chance is at most $\frac{2^{80}}{2\cdot 2^{128}}=2^{-49}$.
:::

## B.3 Negligible and polynomial {#negligible 25}

A key of $n$ bits can always be guessed with probability $2^{-n}$. So no definition can ask for zero risk. It asks for a risk that is too small to matter, and this is what "negligible" makes exact.

::: def Negligible function
$f$ is **negligible** if for every constant $c>0$ there is an $N$ such that $f(n)<n^{-c}$ for all $n>N$.
:::

::: reading
$n^{-c}$ is one over a polynomial, such as $1/n^{10}$. A negligible function eventually falls below *every* one of these, however large $c$ is. $2^{-n}$ is negligible. $1/n^{100}$ is not, because it fails for $c=101$.
:::

There is a quick test. Write the function as $f(n)=n^{-e(n)}$, or as $2^{-g(n)}$ with $g(n)=e(n)\log n$.

- If $e(n)$ grows without limit, $f$ is negligible.
- If $e(n)$ stays below some constant, $f$ is not negligible.

All logs are base 2, so $2^{\log n}=n$. Then for example $2^{-5\log n}=(2^{\log n})^{-5}=n^{-5}$.

Two facts follow straight from the definition, and they are proved in [[PS1.6]].

- Negligible plus negligible is negligible.
- A polynomial times a negligible function is negligible. So repeating an attack polynomially many times does not help an attacker whose chance is negligible.

::: remember
**Advantage** is how far an attacker gets beyond blind guessing. In a game where a coin flip already wins half the time, the advantage is $\vert\Pr[\text{win}]-\tfrac12\vert$. "Secure" means every efficient attacker has negligible advantage.
:::

## B.4 Arithmetic with remainders {#mod 35}

$a \bmod N$ is the remainder when $a$ is divided by $N$. We write $a\equiv b\pmod N$ when $a$ and $b$ leave the same remainder, which is the same as saying that $N$ divides $a-b$.

You can reduce at any point of a calculation that uses $+$, $-$ and $\times$. So $17\cdot 22 \bmod 5$ is $2\cdot 2=4$.

**Division is the part that needs care.** To divide by $a$, multiply by its inverse $a^{-1}$, the number with $a\cdot a^{-1}\equiv 1$. It exists exactly when $\gcd(a,N)=1$, meaning $a$ and $N$ share no factor above 1.

| Symbol | Meaning |
|---|---|
| $\Z_N$ | the numbers $0,1,\dots,N-1$ with arithmetic mod $N$ |
| $\Z_N^*$ | the numbers in $\Z_N$ that have an inverse, so those with no common factor with $N$ |
| $\varphi(N)$ | how many numbers are in $\Z_N^*$ |
| $\F_p$ | $\Z_p$ for a prime $p$. Every number except 0 has an inverse, so this is a **field**. |

For a prime $p$, $\varphi(p)=p-1$. For two different primes, $\varphi(pq)=(p-1)(q-1)$.

**Finding an inverse.** Run the Euclidean algorithm and work backwards. To invert 3 mod 19:

1. $19=6\cdot 3+1$, so $1=19-6\cdot 3$.
2. Reduce mod 19. This gives $1\equiv -6\cdot 3$.
3. So $3^{-1}\equiv -6\equiv 13$. Check that $3\cdot 13=39=2\cdot 19+1$.

**Euler's theorem.** If $a\in\Z_N^*$, then $a^{\varphi(N)}\equiv 1\pmod N$. For a prime $p$ this is **Fermat's little theorem**, $a^{p-1}\equiv 1\pmod p$.

It lets you shrink huge exponents. Exponents can be reduced mod $\varphi(N)$, because each full $\varphi(N)$ contributes a factor of 1.

**Groups.** A group is a set with one operation that is closed, associative, has an identity, and gives every element an inverse. $\Z_N$ with addition is one, and $\Z_N^*$ with multiplication is another. The **order** of a group is its size.

A group is **cyclic** if one element $g$, called a **generator**, produces everything as $g^0,g^1,g^2,\dots$. For a prime $p$, $\Z_p^*$ is cyclic with order $p-1$.

**Discrete logarithm.** Given $y=g^x$, find $x$. Computing $g^x$ is fast even for a 1000-bit $x$, using repeated squaring. Going backwards is believed to be hard in well-chosen groups. Public-key cryptography rests on gaps like this one.

::: try
Compute $7^{-1}\bmod 26$ and $3^{100}\bmod 7$.
==
$26=3\cdot 7+5$, $7=5+2$ and $5=2\cdot 2+1$. Going back, $1=5-2\cdot 2=5-2(7-5)=3\cdot 5-2\cdot 7=3(26-3\cdot 7)-2\cdot 7=3\cdot 26-11\cdot 7$. So $7^{-1}\equiv -11\equiv 15$. Check that $7\cdot 15=105=4\cdot 26+1$.

$3^6\equiv 1\pmod 7$ and $100=16\cdot 6+4$, so $3^{100}\equiv 3^4=81\equiv 4$.
:::

## B.5 Security as a game {#games 30}

You cannot list every possible attack. Instead, security is defined by a game between two sides. The **challenger** runs the scheme honestly. The **adversary** $\adv$ is any efficient program that tries to win.

Every game has the same three questions to answer.

1. What is the adversary given?
2. What may it ask for?
3. What counts as winning?

Here is the weakest useful game for encryption, with one ciphertext and no extra help. It is called **EAV**, for eavesdropper.

::: game The EAV game for encryption
C: Picks a key $k\leftarrow\Gen(1^n)$.
A: Picks two messages of equal length.
A> $m_0,\ m_1$
C: Flips a coin $b\in\bits$ in secret.
C> $c^*=\Enc_k(m_b)$
A: Guesses which message it was.
A> $b'$
W: The adversary wins if $b'=b$.
:::

Guessing wins half the time. The scheme is secure if no efficient adversary does noticeably better.

Throughout this guide, the adversary and everything it does is in red.

**PPT** stands for "probabilistic polynomial time". It means an efficient program that may flip coins. **Oracle access** to $F_k$ means the adversary can submit inputs and see outputs, but cannot look inside to see $k$.

::: remember
When a question gives a new definition, first write it as a game. Answer the three questions above and you have the opening lines of your answer.
:::

## B.6 The proof patterns {#patterns 50}

Almost every question in the banks is one of six kinds. The label under each question's title tells you which one.

| Label | What the question sounds like | What you must produce |
|---|---|---|
| Break it | "Show that this is insecure" | An explicit adversary and its winning probability |
| Prove by reduction | "Prove this is secure assuming..." | A program that turns any attacker into a solver for the assumed-hard problem |
| Prove or disprove | "Is it necessarily a PRG?" | Either a reduction, or one specially built counterexample |
| Count or use algebra | "Prove perfect secrecy", "Show this is a group" | An exact argument with no assumptions |
| Compute | "Compute $2^{2403}\bmod 21$" | Arithmetic with the steps shown |
| Explain or design | "State a guideline", "Design a protocol" | The construction, why it works, and why it is safe |

### Pattern 1, an attack

Write three things. State what the adversary asks for, what it computes, and the probability that it wins. Compare that with the probability of winning by luck. No assumption is needed.

### Pattern 2, a reduction

You want to show "if $X$ is secure then $Y$ is secure". Show the reverse direction instead, that **an attacker on $Y$ gives an attacker on $X$**. Since $X$ has no successful attacker, neither does $Y$.

::: game The shape of every reduction | Challenger for $X$ | Your program $\red$, running $\adv$ inside
C> a challenge for the $X$ game
A: $\red$ turns it into something that looks like a $Y$ game.
A: $\red$ runs $\adv$ on it, and answers $\adv$'s queries using its own.
A: $\adv$ gives its answer.
A> an answer to the $X$ challenge
W: $\red$ wins roughly whenever $\adv$ wins.
:::

A full-mark reduction has four parts.

1. **Setup.** "Suppose $\adv$ breaks $Y$ with advantage $\varepsilon$. We build $\red$ that breaks $X$."
2. **Simulation.** How $\red$ answers each thing $\adv$ asks for.
3. **Correctness of the view.** Why $\adv$ sees exactly what it would see in the real game.
4. **Probability.** How $\red$'s advantage relates to $\varepsilon$, and the conclusion that $\varepsilon$ must be negligible.

### Pattern 3, replace and bound

This is the usual way to prove a scheme built from a pseudorandom function is secure.

1. Replace the pseudorandom function by a truly random one. No efficient adversary notices, or it would break the function.
2. Analyse the scheme with the truly random function using plain probability. Find the one bad event, usually a repeated input, and bound it.
3. Add the two losses.

### Pattern 4, the hybrid argument

Sometimes many things have to change from real to random. Change them one at a time.

Define $H_0$ as the real world, and $H_q$ as the ideal world, where each $H_i$ has changed one more item than $H_{i-1}$. If each neighbouring pair differs by at most $\varepsilon$, then the ends differ by at most $q\varepsilon$. This is the triangle inequality applied $q$ times. Since $q$ is polynomial and $\varepsilon$ is negligible, the total is negligible.

### Pattern 5, a counterexample

To show "$Y$ is not necessarily secure", you must give one secure $X$ for which $Y$ fails. The way to find it is always the same.

1. Start with any secure $X_0$.
2. Change it on a tiny set of inputs, or add a part that is harmless, so that it is **still secure**.
3. Choose the change so that the construction $Y$ runs into it every time.

You must prove both halves. The modified $X$ is still secure, and $Y$ built from it is broken. Students often forget the first half.

### Pattern 6, counting

For perfect secrecy, secret sharing and one-time tricks, count keys. If for every candidate secret the same number of keys explains what the attacker saw, then the attacker learned nothing.

::: warn Three habits that cost marks
"It looks random" is not a proof. Name the assumption and reduce to it.

A scheme is not broken because *your* favourite adversary fails to keep it safe. You need an adversary that wins.

A deterministic scheme can be secure against an eavesdropper and still fail under chosen messages. Always check which game is being asked about.
:::

## B.7 Which tool for which question {#tools 10}

| The question has | Reach for |
|---|---|
| encryption with no randomness in it | Encrypt the same message twice and compare. It fails CPA. |
| a tag made by XORing separate pieces | Mix pieces from different messages |
| $F_k(x)$ and $F_k(y)$ combined symmetrically | Query $(x,x)$, or swap $x$ and $y$ |
| a fresh random $r$ used as the input of $F_k$ | Pattern 3, with "some $r$ repeats" as the bad event |
| "is it necessarily..." about a wrapped function | Pattern 5. Try a function that ignores half its input, or leaks half of it. |
| lengths that vary | Two messages of different lengths |
| "perfectly secret" or "information-theoretic" | Pattern 6 |
| RSA with no padding | Multiply ciphertexts or signatures, $(ab)^e=a^eb^e$ |
