desc: The Quiz 2 problem set of POIS 2026, taught and solved. Chinese remainder theorem, RSA, Miller-Rabin, El Gamal, DDH, signatures, Shamir secret sharing and two-party computation.
lead: How can two people who have never met send each other secrets? This page starts from there and solves all 22 questions of the Quiz 2 set.

Until now both people had to share a secret key beforehand. That does not work on the internet. You have never met your shopping website, and still you can send it your password safely.

The solution is like an open padlock. The website gives a copy of its padlock to everybody. Anyone can lock a box with it, but only the website has the key that opens the box. The first half of this page is about making such padlocks out of numbers.

The second half starts from a different problem. One secret has to be split among several people, so that a few of them together can recover it but one alone cannot.

The main tool in both halves is arithmetic with remainders, so revise [[B.4]] first. Some questions also use the security games from [[1.8]] and [[2.6]].

{{times}}

## 3.1 Number theory for RSA {#number-theory 80}

### In simple words

Until now Alice and Bob needed a shared secret key. But how do you share a secret with a website that you have never visited? **Public-key cryptography** answers this. Bob makes two keys. The **public key** is like an open padlock that he hands out to everyone. The **private key** opens it, and he keeps that to himself. Anyone can lock a message with the padlock, and only Bob can open it.

RSA is the most famous way of making such a padlock. It rests on one fact. Multiplying two large primes is easy, and splitting the product back into the two primes is hard. Try it in your head. $47\times53$ is quick, but finding the factors of 2491 takes a while. Now think of 600 digits.

You need two tools from [[B.4]], remainders and Euler's theorem. A third tool comes here.

**The Chinese remainder theorem in one example.** I am thinking of a number below 15. Divided by 3 it leaves 2, and divided by 5 it leaves 3. Which number is it? The numbers that leave 3 on division by 5 are 3, 8 and 13. Of these only 8 leaves 2 on division by 3. So it must be 8. Two remainders are enough to fix the number.

RSA works modulo $N=pq$, a product of two large primes. Anyone can know $N$. Finding $p$ and $q$ from it is believed to be hard. The **Chinese remainder theorem** says that working mod $N$ is the same as working mod $p$ and mod $q$ side by side.

For example, 8 mod 15 corresponds to the pair (8 mod 3, 8 mod 5) = (2, 3). No other number from 0 to 14 gives (2, 3).

::: q Q2.4 | The Chinese remainder theorem | count | medium
State and prove the Chinese Remainder Theorem.
== ask
Show two things about a number below $p\times q$, where $p$ and $q$ share no factor. If you know its remainder on division by $p$ and by $q$, you know the number. And every pair of remainders belongs to some number.
== use
Existence comes from an explicit formula. Uniqueness comes from the fact that if $p$ and $q$ both divide a number and share no factor, then $pq$ divides it.
== idea
**A number with the right remainders exists.** Say we want remainder 2 on division by 3, and remainder 3 on division by 5. Find two helper numbers.

- One helper leaves 1 mod 3 and 0 mod 5. That is 10.
- The other leaves 0 mod 3 and 1 mod 5. That is 6.

Mix them in the right amounts. $2\times10+3\times6=38$. The first part looks after the remainder mod 3 and disturbs nothing mod 5. The second part does the opposite. Finally $38\bmod15=8$.

In the proof, the helpers are $vq$ and $up$. They come from the equation $up+vq=1$, which the Euclidean algorithm gives.

**There is only one.** Suppose two numbers below 15 had the same remainders. Their difference would be divisible by 3 and by 5, hence by 15. But two different numbers below 15 cannot differ by 15 or more. So they are the same number.

The symbol $\cong$ means "has the same structure as". Adding or multiplying the numbers is the same as adding or multiplying the remainders separately.
== write
- **Theorem.** Let $N=pq$ with $\gcd(p,q)=1$. For every $a,b$ there is exactly one $x\in\{0,\dots,N-1\}$ with $x\equiv a\pmod p$ and $x\equiv b\pmod q$.
- Moreover $f(x)=(x\bmod p,\ x\bmod q)$ is a bijection from $\Z_N$ to $\Z_p\times\Z_q$ that respects addition and multiplication. So $\Z_N\cong\Z_p\times\Z_q$, and $\Z_N^*\cong\Z_p^*\times\Z_q^*$.
- **Existence.** Since $\gcd(p,q)=1$, the extended Euclidean algorithm gives integers $u,v$ with $up+vq=1$.
- Set $x=b\cdot up+a\cdot vq\bmod N$.
- Mod $p$, the first term vanishes and $vq=1-up\equiv 1$. So $x\equiv a$.
- Mod $q$, the second term vanishes and $up=1-vq\equiv 1$. So $x\equiv b$.
- **Uniqueness.** Let $x,x'$ both work. Then $p$ divides $x-x'$ and $q$ divides $x-x'$.
- Since $\gcd(p,q)=1$, $pq=N$ divides $x-x'$. Both numbers are in $\{0,\dots,N-1\}$, so $x=x'$.
? Why $pq$ divides it. Write $x-x'=pk$. Then $q$ divides $pk$ and shares no factor with $p$, so $q$ divides $k$.
- **Structure.** Remainders respect $+$ and $\times$, so $f(x+y)=f(x)+f(y)$ and $f(xy)=f(x)f(y)$. Existence and uniqueness say that $f$ is a bijection.
- **Units.** $\gcd(x,N)=1$ exactly when $\gcd(x,p)=1$ and $\gcd(x,q)=1$. So $f$ maps $\Z_N^*$ onto $\Z_p^*\times\Z_q^*$. In particular $\varphi(N)=\varphi(p)\varphi(q)$.
- **More than two moduli.** For pairwise coprime $n_1,\dots,n_k$, apply the theorem to $n_1$ and $n_2\cdots n_k$ and repeat.
== note
Example. Find $x$ with $x\equiv 2\pmod 3$ and $x\equiv 3\pmod 5$. Here $2\cdot 3-1\cdot 5=1$, so $up=6$ and $vq=-5$. Then $x=3\cdot 6+2\cdot(-5)=8$.
:::

**RSA.** Pick primes $p,q$ and let $N=pq$. Pick $e$ with no common factor with $\varphi(N)=(p-1)(q-1)$, and let $d=e^{-1}\bmod\varphi(N)$. The public key is $\langle N,e\rangle$ and the private key is $d$.

- Public operation: $x\mapsto x^e\bmod N$.
- Private operation: $y\mapsto y^d\bmod N$, which undoes it.

The **RSA assumption** says that given $N,e$ and a uniform $y\in\Z_N^*$, no PPT adversary can find $x$ with $x^e\equiv y$, except with negligible probability.

::: q Q2.5 | RSA works for every x | count | medium
Euler's theorem shows that if $N=pq$ for distinct primes and $ed\equiv 1\pmod{\varphi(N)}$, then $(x^e)^d\equiv x\pmod N$ for all $x\in\Z_N^*$. Show that this holds for all $x\in\{0,\dots,N-1\}$.
== ask
RSA encrypts with $x\mapsto x^e$ and decrypts by raising to the power $d$. The usual proof that decryption gives back $x$ works only if $x$ shares no factor with $N$. Show that it is true for **every** $x$ below $N$.
== use
Work mod $p$ and mod $q$ separately and join the results with the Chinese remainder theorem.
== idea
$x^{ed}$ should equal $x$ modulo $N=pq$. By the Chinese remainder theorem, it is enough to check this modulo $p$ and modulo $q$ separately. So take only $p$. There are two cases.

- **$p$ divides $x$.** Then $x$ is 0 modulo $p$, and 0 to any power is 0. So both sides are 0, and they agree.
- **$p$ does not divide $x$.** Then Fermat's little theorem says $x^{p-1}\equiv1$. The exponent $ed$ is 1 plus a multiple of $p-1$, and that was arranged when $d$ was chosen. So $x^{ed}=x\cdot1\cdot1\cdots=x$.

The same holds for $q$. So $x^{ed}$ and $x$ have the same two remainders. Two remainders fix the number, so they are equal modulo $N$.

The old proof failed for multiples of $p$ because such an $x$ has no inverse. Going through the two primes separately avoids the trouble.
== write
- $ed\equiv 1\pmod{\varphi(N)}$, so $ed=1+k(p-1)(q-1)$ for some integer $k\ge 0$.
- **Mod $p$, if $p$ does not divide $x$.** Fermat gives $x^{p-1}\equiv 1$. So $x^{ed}=x\cdot(x^{p-1})^{k(q-1)}\equiv x\cdot 1=x\pmod p$.
- **Mod $p$, if $p$ divides $x$.** Then $x\equiv 0$ and $x^{ed}\equiv 0$, so $x^{ed}\equiv x\pmod p$ as well.
- So $x^{ed}\equiv x\pmod p$ for **every** $x$. By the same argument $x^{ed}\equiv x\pmod q$ for every $x$.
- So $x^{ed}$ and $x$ have the same remainders mod $p$ and mod $q$. By the uniqueness part of the Chinese remainder theorem, $x^{ed}\equiv x\pmod N$.
:::

**Testing primes.** To make RSA keys you need large primes. The **Miller–Rabin test** checks a number $N$ using properties that every prime has. A value $a$ that shows that $N$ is composite is a **witness**.

1. Write $N-1=2^s\cdot d$ with $d$ odd.
2. Pick $a\in\{2,\dots,N-2\}$ and compute $a^d\bmod N$. If it is $1$ or $-1$, $a$ is not a witness.
3. Otherwise square it up to $s-1$ times. If $-1$ appears, $a$ is not a witness.
4. If $-1$ never appears, $a$ is a witness and $N$ is composite.

::: reading
If $N$ is prime, $a^{N-1}\equiv 1$. Going backwards from 1 by square roots, you can only meet 1 or $-1$. The reason is that modulo a prime $x^2\equiv 1$ has only the solutions $\pm1$. If the chain does anything else, $N$ cannot be prime. For a composite odd $N$, at least $\frac34$ of all $a$ are witnesses.
:::

::: q Q2.10 | Miller–Rabin on 2491 | compute | medium
Use the Miller–Rabin test to check whether 2491 is composite. Give a witness, or conclude that it is probably prime by giving several numbers that are not witnesses. Show your work.
== ask
Is 2491 a prime? Do not search for factors. Use the Miller–Rabin test with $a=2$, and show the calculation.
== use
$2490=2\cdot 1245$, so $s=1$. There is only one value to look at, which is $2^{1245}\bmod 2491$.
== idea
The test uses a property that every prime has. Take a prime $N$ and any $a$. Raise $a$ to the power $\frac{N-1}2$. The result must be 1 or $-1$. (Squaring it gives $a^{N-1}\equiv1$, and modulo a prime only 1 and $-1$ have square 1.)

So compute $2^{1245}$ modulo 2491. If the result is neither 1 nor 2490 (which is $-1$), then 2491 is **not** a prime. We will know this without knowing any factor.

**How to compute such a big power.** Do not multiply 1245 times. Use doubling. If you know $2^{19}$, squaring gives $2^{38}$, and one more doubling after the next squaring gives $2^{77}$. To find the path, halve 1245 again and again and drop the fractions.

1245 → 622 → 311 → 155 → 77 → 38 → 19 → 9 → 4 → 2 → 1

Now read it from right to left. Each step squares, and if the new number is odd, multiply by 2 as well. After each step keep only the remainder mod 2491. That is the table in the answer.

The result is 2405, which is neither 1 nor 2490. So 2491 is composite, and 2 is called a **witness** of this. As a check, $2491=47\times53$.
== write
- $N-1=2490=2^1\cdot 1245$. So $s=1$ and $d=1245$, which is odd. Use $a=2$.
- In binary $1245=10011011101_2$. Read the bits from left to right. Square at each step, and also multiply by 2 when the bit is 1.

| Exponent so far | Calculation | Result mod 2491 |
|---|---|---|
| 1 | start | 2 |
| 2 | $2^2$ | 4 |
| 4 | $4^2$ | 16 |
| 9 | $16^2\cdot 2$ | 512 |
| 19 | $512^2\cdot 2$ | 1178 |
| 38 | $1178^2$ | 197 |
| 77 | $197^2\cdot 2$ | 397 |
| 155 | $397^2\cdot 2$ | 1352 |
| 311 | $1352^2\cdot 2$ | 1511 |
| 622 | $1511^2$ | 1365 |
| 1245 | $1365^2\cdot 2$ | **2405** |

- For example $512^2=262144=105\cdot 2491+589$, and $2\cdot 589=1178$.
- $2405$ is neither $1$ nor $2490\equiv-1$. Since $s=1$, there is nothing further to square.
- So $a=2$ is a **Miller–Rabin witness, and 2491 is composite**.
- **Check.** $2491=2500-9=50^2-3^2=47\cdot 53$.
:::

## 3.2 RSA encryption and signatures {#rsa 105}

### In simple words

**Encrypting with RSA.** Bob publishes $N$ and $e$. To send him a number $m$, compute $m^e\bmod N$. Only Bob knows $d$, and raising to the power $d$ brings $m$ back.

**Signing with RSA** runs the other way. Bob raises the message to his *private* power $d$, and that is his signature. Anyone can raise the signature to the *public* power $e$ and check that the message comes out. Nobody else could have produced it, because nobody else knows $d$. A signature is like a MAC that the whole world can check.

Used in this bare form, RSA is unsafe in both roles. Three facts cause nearly all the trouble.

1. **It has no randomness.** The same message always gives the same ciphertext. If Eve suspects that the message is "yes", she encrypts "yes" herself and compares.
2. **It multiplies.** The product of two ciphertexts is the ciphertext of the product.
3. **Signatures can be made backwards.** Choose any number as the signature and raise it to the public power $e$. Whatever comes out is a "message" with a valid signature.

A **random oracle** is the huge random book from [[1.7]], except that here everyone may look things up. $H(r)$ is a complete surprise unless you look up exactly $r$. It is how we model an ideal hash function.

$\Vert N\Vert$ means the number of bits in $N$. $\langle N,e\rangle$ is only the pair $N$ and $e$.

**Public-key encryption.** Everyone knows the public key $pk$, so the adversary can encrypt anything by itself. The CPA game is the same as before, without the need for an encryption oracle. Deterministic public-key encryption can never be CPA-secure.

**Signatures** are the public-key version of MACs. $\mathsf{Sign}_{sk}(m)$ makes a signature $\sigma$ and $\Vrfy_{pk}(m,\sigma)$ checks it. The forgery game is the one for MACs in [[2.4]], except that the adversary also knows $pk$.

**Plain RSA**, also called textbook RSA, uses the bare function.

- Encryption is $c=m^e\bmod N$, and decryption is $c^d$.
- A signature is $\sigma=m^d\bmod N$. Verification checks $\sigma^e\equiv m$.

Both are insecure. Encryption is deterministic. Signatures can be forged backwards. Pick any $\sigma$ and compute $m=\sigma^e$. Then $\sigma$ is a valid signature on $m$, although the adversary does not control what $m$ is.

A **random oracle** is an idealised hash function. It is a truly random function that everyone, including the adversary, can only evaluate by asking for one input at a time. A value $H(r)$ is completely unknown to someone who has not asked for $r$.

::: q Q2.7 | RSA with a hash of the message | attack | easy
To encrypt $m\in\bits^\ell$ under $\langle N,e\rangle$, compute $\hat m=H(m)\cat m$ and output $[\hat m^e\bmod N]$. Here $H:\bits^\ell\to\bits^n$ and $\ell+n<\Vert N\Vert$. Is this scheme CPA-secure if $H$ is modelled as a random oracle?
== ask
Before applying RSA, the message gets its own hash attached in front. The result looks complicated. Is it CPA-secure?
== use
What happens if you encrypt the same message twice?
== idea
Whenever you are asked about CPA security, go through the scheme and look for a coin toss. There is none here. The hash depends only on $m$ and RSA depends only on what you feed into it. So the same message always gives the same ciphertext, and that already decides the question.

Eve knows the public key and the hash function. So she can encrypt whatever she likes without anybody's help. She chooses $m_0$ and $m_1$, receives the challenge, and then encrypts $m_0$ on her own. If her result is equal to the challenge, the message was $m_0$, and if not, it was $m_1$. She is right every time.

The hash does make the input look messy, and this is what misleads people. But Eve can follow a public recipe as well as Alice can, however messy its result may be.
== write
- **No.** The ciphertext is a fixed function of $m$. Encryption uses no random bits.
- **Attack.** The adversary picks $m_0\ne m_1$ and receives $c^*$.
- It asks the random oracle for $H(m_0)$ and computes $c_0=[(H(m_0)\cat m_0)^e\bmod N]$. It can do this because $N$, $e$ and $H$ are public.
- If $c^*=c_0$ it outputs 0, otherwise 1.
- If $b=0$, then $c^*=c_0$ always. If $b=1$, then $c^*\ne c_0$.
? $H(m)\cat m$ is different for different $m$ and smaller than $N$, and $x\mapsto x^e\bmod N$ is one-to-one by [[Q2.5]].
- So the adversary wins with probability 1.
- The random oracle does not help. It makes $H(m)$ unpredictable only to someone who cannot guess $m$. In the CPA game the adversary chose both messages.
:::

::: q Q2.11 | The same message to three people | attack | medium
Three users have RSA keys $\langle N_i,3\rangle$ for $i=1,2,3$, with $N_1<N_2<N_3$. To send $m\in\bits^\ell$ to all of them, pick a uniform $r\leftarrow\Z_{N_1}^*$ and send the four values $r^3\bmod N_1$, $r^3\bmod N_2$, $r^3\bmod N_3$ and $H(r)\oplus m$. Here $\Vert N_i\Vert=n\gg\ell$. (a) Show this is not CPA-secure, and that an adversary can recover $m$ even if $H$ is a random oracle. (b) Show a simple way to fix it with a ciphertext of length $3\ell+O(n)$. (c) Show a better approach with length $\ell+O(n)$.
== ask
Alice sends the same random number $r$ to three people. She encrypts it with each one's RSA key, and all the keys have exponent 3. She hides the real message with a pad made from $r$. (a) Show that Eve can find $r$. (b) Repair it simply. (c) Repair it without sending the long message three times.
== use
By the Chinese remainder theorem, three remainders of $r^3$ give $r^3$ modulo $N_1N_2N_3$. Compare the size of $r^3$ with that product.
== idea
For (a), let us first ask why a cube is hidden at all. If I tell you that $r^3=343$, you can find $r=7$ on a calculator. RSA is safe only because you are shown the *remainder* of $r^3$ on division by $N$. The remainder looks like any other number.

Here, however, Eve has the remainders of the **same** $r^3$ for three different $N$. The Chinese remainder theorem joins them into the remainder on division by $N_1N_2N_3$. Since $r$ is smaller than each of the three $N$, its cube is smaller than their product. A number that is smaller than the divisor is its own remainder. So Eve is now looking at the true $r^3$. An ordinary cube root gives her $r$, and from $r$ she can compute the pad and remove it.

For (b), give every person a different random $r_i$. The three remainders then belong to three different cubes and cannot be joined. The price is that you have to send the message three times, once under each pad.

For (c), send the long message only once, encrypted with a fast cipher under a random short key $K$. Send just this $K$ to each person in the manner of (b). Since $K$ is short, sending it three times costs very little. This is called **hybrid encryption**, and your browser does the same thing when it opens a secure website.

$O(n)$ means "at most some fixed number times $n$".
== write
**(a)**

- The adversary sees $c_i=r^3\bmod N_i$ for $i=1,2,3$.
- If two of the $N_i$ share a factor, $\gcd(N_i,N_j)$ gives a prime factor. Then it can compute a private key and decrypt. So assume that they are pairwise coprime.
- Use the Chinese remainder theorem to compute the unique $C\in\{0,\dots,N_1N_2N_3-1\}$ with $C\equiv c_i\pmod{N_i}$ for all $i$.
- $r^3$ satisfies the same three equations. And $r<N_1$, so $r^3<N_1^3<N_1N_2N_3$. So $C=r^3$ **as an ordinary integer**.
- Take the ordinary cube root of $C$ to get $r$. This is easy, for example by binary search.
? Cube roots are hard only modulo $N$. Over the integers there is no wrap-around.
- Compute $H(r)$ and then $m=H(r)\oplus(\text{last part})$. The whole message is recovered, so the scheme is not CPA-secure.

**(b)**

- Use an independent random value for each user. Pick uniform $r_i\leftarrow\Z_{N_i}^*$ and send $[r_i^3\bmod N_i,\ H(r_i)\oplus m]$ for $i=1,2,3$.
- The length is $3n+3\ell=3\ell+O(n)$.
- It is CPA-secure. Learning anything about $H(r_i)$ requires asking the random oracle for $r_i$, which means inverting RSA on a uniform value. If no $r_i$ is asked, all three masks are independent one-time pads.

**(c)**

- Send the long message only once. Pick a uniform key $K\in\bits^n$ and uniform $r_i\leftarrow\Z_{N_i}^*$. Let $H$ have $n$-bit outputs.
- Send $[r_i^3\bmod N_i,\ H(r_i)\oplus K]$ for $i=1,2,3$, and once $\langle IV,\ m\oplus\text{stream}\rangle$, which is $m$ encrypted with $K$ in counter mode.
- The length is $3(n+n)+n+\ell=\ell+O(n)$.
- It is CPA-secure. By (b) the first part hides $K$, so it can be replaced by an encryption of an unrelated key. Then $m$ is encrypted under a key that appears nowhere else, so the security of counter mode hides $m$. This is called **hybrid encryption**.
:::

::: q Q2.2 | Padded RSA signatures | attack | medium
The public key is $\langle N,e\rangle$. A signature on $m\in\bits^\ell$ is made by choosing a uniform $r\in\bits^{2n-\ell-1}$ and outputting $[(r\cat m)^d\bmod N]$. (a) How can verification be done? (b) Show that the scheme is insecure.
== ask
To sign a message $m$, the signer puts a random string in front of it and then applies the private RSA power. The verifier does not know the random string. (a) How can he check a signature? (b) Forge one.
== use
The verifier can only check the part that it knows, which is $m$. So go backwards from a random signature, as for plain RSA.
== idea
**(a)** Raise the signature to the public power $e$. You get "random string, then message". The verifier cannot say whether the random part is right, so he checks only that the end matches $m$.

**(b)** This gives the attacker freedom. Work backwards, as with bare RSA.

1. Pick any number as the signature.
2. Raise it to the power $e$. Some string comes out.
3. Read its last $\ell$ bits, and call them the message.

The verifier does the same calculation and finds that the end matches. So it is a valid signature on a message that nobody has signed.

There is one small detail. The string must have the right length, so if the number that comes out is too big, try another one. At least about half of the tries work.

The attacker cannot freely choose which message he gets. But if the message has only 10 bits, about a thousand tries will hit any message he wants.
== write
**(a)**

- Compute $x=[\sigma^e\bmod N]$. Accept if $x<2^{2n-1}$ and the last $\ell$ bits of $x$ equal $m$.
- This is correct because $\sigma^e=(r\cat m)^{de}=r\cat m$. The value $r$ is not checked, since the verifier does not know it and any $r$ is allowed.

**(b)**

- The adversary makes **no** signing queries. It picks a uniform $\sigma\in\Z_N^*$ and computes $x=[\sigma^e\bmod N]$.
- If $x\ge 2^{2n-1}$, it tries another $\sigma$. Since $N<2^{2n}$, this happens at most about half the time.
? $x$ is uniform in $\Z_N^*$ because $\sigma\mapsto\sigma^e$ is a bijection. So $\Pr[x<2^{2n-1}]\approx 2^{2n-1}/N>\frac12$.
- Let $m$ be the last $\ell$ bits of $x$. Output $(m,\sigma)$.
- Verification computes $\sigma^e=x$, which ends in $m$, so it accepts. No message was ever signed, so $m$ is new. This is a forgery.
- The adversary does not choose $m$ freely here. But for a short $m$, such as $\ell=O(\log n)$ bits, trying about $2^\ell$ values of $\sigma$ hits any chosen $m$.
:::

::: q Q2.6 | A weak security notion that plain RSA meets | reduce | medium
Assume the RSA problem is hard. Show that the plain RSA signature scheme satisfies this weak definition. The attacker is given $\langle N,e\rangle$ and a uniform message $m\in\Z_N^*$. It succeeds if it outputs a valid signature on $m$ without making any signing queries.
== ask
Bare RSA signatures are unsafe in general. Show that they are still safe in one weak sense. The attacker is given **one random message** and has to sign exactly that one. He may not ask for any other signatures.
== use
Write down what a valid signature on $m$ is. It is exactly a solution of the RSA problem.
== idea
What does the attacker have to find? A number $\sigma$ with $\sigma^e\equiv m$. In other words, he must undo the public power for a random $m$. That is, word for word, the RSA problem, which we assume is too hard.

So the proof is mostly a translation. Someone gives me a random RSA challenge $y$. I tell the attacker, "please sign the message $y$". If he manages, his signature is the solution of my challenge.

Why does this not contradict the earlier attacks? They used freedom that he does not have here.

- Going backwards from a signature gives a message, but not the one he was told to sign.
- Multiplying two known signatures needs signatures, and he may not ask for any.
== write
- Suppose $\adv$ succeeds in this game with probability $\varepsilon$. Build $\red$ for the RSA problem. $\red$ receives $(N,e,y)$ with $y$ uniform in $\Z_N^*$ and must find $x$ with $x^e\equiv y$.
- $\red$ gives $\adv$ the public key $\langle N,e\rangle$ and the message $m=y$.
- This is exactly the weak game, since $m$ is uniform in $\Z_N^*$. There are no signing queries to answer, so $\red$ does not need $d$.
- $\adv$ outputs $\sigma$. It is valid exactly when $\sigma^e\equiv m=y\pmod N$. So $\red$ outputs $x=\sigma$.
- $\red$ solves RSA with probability $\varepsilon$. The RSA problem is hard, so $\varepsilon$ is negligible.
== note
Both restrictions are needed. If the attacker may choose $m$, it picks $\sigma$ first and sets $m=\sigma^e$. If it may ask for signatures, it asks for signatures on $m_1$ and $m_2=m/m_1$ and multiplies them, because $(m_1m_2)^d=m_1^dm_2^d$.
:::

::: q Q2.12 | Two key pairs | counter | medium
$(G,S,V)$ is a secure signature scheme for messages in $\bits^n$. Generate two key pairs $(pk_0,sk_0)$ and $(pk_1,sk_1)$. Which are secure? (a) **Accept one valid.** Sign with $(S(sk_0,m),S(sk_1,m))$ and accept if **at least one** of the two is valid. (b) **Sign halves.** Sign $(m_L,m_R)$ with $(S(sk_0,m_L),S(sk_1,m_R))$ and accept if both are valid.
== ask
Alice has two signature keys. (a) She signs every message with both, and Bob accepts if **at least one** signature is right. (b) She signs the first half of the message with one key and the second half with the other. Bob wants both to be right. Which one is secure?
== use
(a) To forge, the adversary must still forge one of two secure schemes. Guess which one. (b) Compare with [[PS2.22]].
== idea
**(a) is secure**, even though it looks risky. To cheat, the attacker must still forge a signature under key 0 or under key 1. Both are good keys.

For the proof, I receive a public key whose secret I do not know. I want to use the attacker to forge for it. I place it at position 0 or 1 by a coin toss, and make the other key myself. The attacker forges at one of the positions. He does not know where I put mine, so with chance $\frac12$ he hits it. So if he succeeds with chance $\varepsilon$, I succeed with chance at least $\frac\varepsilon2$. Half of a useful chance is still useful, so this would break a good scheme, which is impossible.

**(b) is broken.** It is the two signed sheets from [[PS2.22]]. Take the first half of one signed message and the second half of another. Both signatures are genuine, and the combination was never signed.

So do not go by how strict a scheme sounds. Check whether the parts are tied together.
== write
**(a) Secure**

- Suppose $\adv$ forges with probability $\varepsilon$. Build $\red$ that forges for $(G,S,V)$, given $pk$ and a signing oracle.
- $\red$ picks $j\in\bits$ uniformly and sets $pk_j=pk$. It generates the other key pair $(pk_{1-j},sk_{1-j})$ itself and gives $\adv$ both public keys.
- For a query $m$, it gets position $j$ from its signing oracle and computes position $1-j$ itself. This is a perfect simulation, and $\adv$ cannot tell which $j$ was chosen.
- $\adv$ outputs a new $m^*$ with $(\sigma_0,\sigma_1)$. If it is accepted, at least one $\sigma_i$ is valid for $pk_i$.
- With probability at least $\frac12$, this happens for $i=j$, because $\adv$ knows nothing about $j$. Then $(m^*,\sigma_j)$ is a forgery, and $m^*$ was never sent to the oracle.
- So $\red$ succeeds with probability at least $\varepsilon/2$. This is negligible, so $\varepsilon$ is too.

**(b) Not secure**

- Pick $a\ne a'$ and $b\ne b'$. Ask for signatures on $(a,b)$ and $(a',b')$, getting $(\sigma_0,\sigma_1)$ and $(\sigma_0',\sigma_1')$.
- Output the message $(a,b')$ with the signature $(\sigma_0,\sigma_1')$.
- $\sigma_0$ is valid for $a$ under $pk_0$, and $\sigma_1'$ is valid for $b'$ under $pk_1$. So it is accepted. The message $(a,b')$ was not queried. The attack always works.
:::

## 3.3 Diffie–Hellman and El Gamal {#elgamal 85}

### In simple words

**Diffie–Hellman** lets two strangers agree on a secret while everybody is listening.

Here is a small example with $g=3$ and arithmetic mod 17.

1. Alice picks a secret $a=4$ and sends $3^4=81\equiv13$.
2. Bob picks a secret $b=5$ and sends $3^5=243\equiv5$.
3. Alice takes Bob's 5 and raises it to her secret. $5^4=625\equiv13$.
4. Bob takes Alice's 13 and raises it to his secret. $13^5\equiv13$.

Both have 13. (It is an accident of these small numbers that it equals the first message.) They agree because $(g^b)^a$ and $(g^a)^b$ are both $g^{ab}$. Eve saw 13 and 5. To find the secret she would need $a$ or $b$. That is a discrete logarithm, which is hard for large numbers.

**The DDH assumption** says a bit more. Even if somebody shows Eve the correct secret $g^{ab}$ along with a random group element, she cannot say which one is the secret.

**El Gamal** turns this into encryption. Bob's public key $h=g^x$ is his Diffie–Hellman message, published once for all. To send $m$, Alice makes a fresh Diffie–Hellman message $g^r$. Both now know the shared secret $h^r$. She multiplies the message by it and sends the product. Bob works out the same secret and divides it off.

It is a one-time pad, with multiplication in place of XOR.

Let $G$ be a cyclic group of prime order $q$ with generator $g$.

**Diffie–Hellman key exchange.** Alice sends $g^a$ and Bob sends $g^b$. Both can compute $g^{ab}$, as $(g^b)^a$ and $(g^a)^b$. An eavesdropper sees only $g^a$ and $g^b$.

::: def The DDH assumption
**Decisional Diffie–Hellman** says that no PPT adversary can tell $(g^a,g^b,g^{ab})$ from $(g^a,g^b,g^c)$, where $a,b,c$ are uniform in $\Z_q$.
:::

It says that the shared key $g^{ab}$ looks like a random group element, even to someone who has seen $g^a$ and $g^b$.

**El Gamal encryption.** The private key is a uniform $x\in\Z_q$ and the public key is $h=g^x$. To encrypt $m\in G$, pick a uniform $r\in\Z_q$ and send

$$\langle c_1,c_2\rangle=\langle g^r,\ h^r\cdot m\rangle.$$

To decrypt, compute $c_1^x=g^{rx}=h^r$ and divide, so $m=c_2/c_1^x$. Under DDH, $h^r=g^{xr}$ looks like a uniform group element, so it masks $m$ like a one-time pad. So El Gamal is CPA-secure.

::: q Q2.3 | DDH gives a PRG | reduce | easy
$G$ is a cyclic group of prime order $q$ generated by $g$. Show that $G(\alpha,\beta)=(g^\alpha,g^\beta,g^{\alpha\beta})$, from $\Z_q^2$ to $G^3$, is a secure PRG assuming DDH holds in $G$.
== ask
Take two random numbers $\alpha$ and $\beta$, and output three group elements, $g^\alpha$, $g^\beta$ and $g^{\alpha\beta}$. Show that this is a pseudorandom generator if DDH is true.
== use
Write the PRG game for this function and compare it with DDH. They are the same game.
== idea
A generator must do two things.

**It must stretch.** Two random numbers go in, and three elements come out. Each is one of $q$ possibilities. So $q^2$ seeds give a string from $q^3$ possible ones.

**It must look random.** The first two elements really are random. The third, $g^{\alpha\beta}$, is fixed by the first two, so it is not random at all. But by the DDH assumption nobody can tell it from a random element.

So the two statements "this is a good generator" and "DDH holds" are the same statement in different words. In the answer you write down both games and show that they match line by line. The only step that needs a reason is that a random group element can be written as $g^\gamma$ with a random $\gamma$. This is true because the powers of $g$ go through the whole group, each element exactly once.
== write
- **It stretches.** The seed $(\alpha,\beta)$ has $q^2$ possible values. The output lies in $G^3$, which has $q^3$ elements. It is efficiently computable.
- **What must be shown.** For uniform $\alpha,\beta\in\Z_q$ and uniform $(u,v,w)\in G^3$, no PPT $D$ can tell $(g^\alpha,g^\beta,g^{\alpha\beta})$ from $(u,v,w)$.
- A uniform element of $G$ can be written as $g^c$ with $c$ uniform in $\Z_q$, because $g$ generates $G$. So $(u,v,w)$ has the same distribution as $(g^\alpha,g^\beta,g^\gamma)$ with $\alpha,\beta,\gamma$ uniform and independent.
- So $D$ has to tell $(g^\alpha,g^\beta,g^{\alpha\beta})$ from $(g^\alpha,g^\beta,g^\gamma)$. This is exactly the DDH problem.
- **Reduction.** $\red$ receives a DDH triple, runs $D$ on it and outputs what $D$ outputs. Its advantage equals the advantage of $D$. DDH holds, so this is negligible, and the function is a secure PRG.
:::

::: q Q2.1 | An additive version of El Gamal | attack | medium
Let $p=2q+1$ and let $G$ be the group of squares modulo $p$, of prime order $q$ with generator $g$. The private key is $x$, and $h=g^x$. To encrypt $m\in\Z_p$, choose a uniform $r\in\Z_q$ and send $c_1=g^r\bmod p$ and $c_2=h^r+m\bmod p$. Is this CPA-secure? Prove your answer.
== ask
In El Gamal the message is *multiplied* by the mask. Here somebody *adds* it instead. Show that Eve can now tell two messages apart.
== use
Euler's criterion ([[1.5]]) tells whether a number is a square. Subtract a guess for $m$ from $c_2$ and test the result.
== idea
The mask $h^r$ is not just any number. It lies in a special group, the **squares** modulo $p$. Take $p=23$. The nonzero squares are $1,2,3,4,6,8,9,12,13,16,18$, which is 11 numbers out of 22. So half of the numbers are squares and the other half are not. And it is quick to test which kind a number is, by raising it to the power $\frac{p-1}2$.

Eve uses this test. She chooses $m_0=0$ and $m_1=1$.

- If the message is 0, the second part of the ciphertext is the mask itself. It is **always** a square.
- If the message is 1, it is "a square plus 1". That is a square only about half of the time.

So Eve tests the second part. If it is a square, she says 0, and otherwise she says 1. In the first case she is always right. In the second she is right at least half of the time. The average is above $\frac34$, much better than a coin toss.

Why is real El Gamal safe? There the message is also a square. A square times a square is again a square. So the result of the test is "square" for both messages and she learns nothing.

The counting with $u^2$ and $v^2$ in the Why steps only confirms the phrase "at least half of the time".
== write
- **Not CPA-secure.** The mask $h^r$ is always a nonzero square mod $p$. Only half of the nonzero numbers mod $p$ are squares.
- **Test.** $y\ne 0$ is a square mod $p$ exactly when $y^{(p-1)/2}=y^q\equiv 1\pmod p$. This is fast to compute.
- **Adversary.** Send $m_0=0$ and $m_1=1$, and receive $\langle c_1,c_2\rangle$. If $c_2$ is a nonzero square mod $p$, output 0. Otherwise output 1.
- **If $b=0$**, $c_2=h^r$ is a square, so the adversary is right with probability 1.
- **If $b=1$**, $c_2=h^r+1$, where $h^r$ is a uniform square. The adversary is wrong only if $h^r+1$ is also a square.
? $h$ generates $G$ unless $x=0$, which has probability $1/q$. So $h^r$ is uniform in $G$.
- There are $\frac{p-3}4$ nonzero squares $a$ for which $a+1$ is a nonzero square too, out of $\frac{p-1}2$ squares. So it is wrong with probability $\frac{(p-3)/4}{(p-1)/2}<\frac12$.
? This count holds when $p\equiv 3\pmod 4$, which is the case here because $p=2q+1$ with $q$ odd.
? To count, write $a=u^2$ and $a+1=v^2$. Then $(v-u)(v+u)=1$, which has $p-1$ solutions $(u,v)$, one for each nonzero value of $v-u$.
? Solutions with $u=0$ are $(0,\pm1)$, which is 2 of them. Solutions with $v=0$ need $u^2=-1$, which is impossible for $p\equiv 3\pmod 4$. The other $p-3$ solutions come in groups of 4, $(\pm u,\pm v)$.
- So the adversary wins with probability more than $\frac12\cdot 1+\frac12\cdot\frac12=\frac34$. The scheme is not CPA-secure.
== note
Ordinary El Gamal is safe here because it encrypts only $m\in G$ and multiplies. The product of a uniform square and a square is again a uniform square.
:::

::: q Q2.8 | El Gamal is not CCA-secure | attack | easy
Prove formally that the El Gamal encryption scheme is not CCA-secure.
== ask
Show that El Gamal loses the CCA game from [[2.6]]. There Eve may ask for the decryption of any ciphertext other than the challenge.
== use
Multiplying $c_2$ by a known element multiplies the plaintext by the same element.
== idea
The second part of the ciphertext is "mask × message". If you multiply it by 2, it becomes "mask × (2 × message)". So you have changed the ciphertext into one that contains twice the message, without knowing the message.

1. Eve gets the challenge $\langle c_1,c_2\rangle$.
2. She multiplies $c_2$ by some known element. The answer uses $g$.
3. This is a different ciphertext, so she may ask for its decryption.
4. She gets the message times $g$. She divides by $g$ and has the message.

This works every time. It is the same trick as flipping a bit in [[PS2.21]], with multiplying in place of flipping.

"Prove formally" means that you have to write each step of the game. Show that the request is allowed ($c'\ne c^*$) and state the winning probability, which is 1.
== write
- **Setup.** The challenger picks $x$ and gives $\adv$ the key $h=g^x$. $\adv$ may ask for decryptions of anything except the challenge.
- $\adv$ picks two different messages $m_0,m_1\in G$ and receives $c^*=\langle c_1,c_2\rangle=\langle g^r,\ h^rm_b\rangle$.
- $\adv$ computes $c'=\langle c_1,\ c_2\cdot g\rangle$ and asks for its decryption.
- **Allowed.** $g\ne 1$, so $c_2g\ne c_2$ and $c'\ne c^*$.
- **The answer.** $\Dec_x(c')=\dfrac{c_2\,g}{c_1^x}=\dfrac{h^rm_b\,g}{g^{rx}}=m_b\,g$, because $g^{rx}=h^r$.
- $\adv$ multiplies by $g^{-1}$ to get $m_b$. It outputs 0 if this is $m_0$, and 1 otherwise.
- **Probability.** The calculation is exact, so $\Pr[b'=b]=1$. The advantage is $\frac12$, which is not negligible. So El Gamal is not CCA-secure.
== note
A second attack changes both parts. Pick $s\in\Z_q$ with $s\ne 0$ and ask for $\langle c_1g^s,\ c_2h^s\rangle$. This is another encryption of the same $m_b$, so the answer is $m_b$ itself.
:::

::: q Q2.9 | A key exchange made of XORs | attack | easy
Alice picks uniform $k,r\in\bits^n$ and sends $s=k\oplus r$. Bob picks uniform $t\in\bits^n$ and sends $u=s\oplus t$. Alice sends $w=u\oplus r$. Alice outputs $k$ and Bob outputs $w\oplus t$. Show that they output the same key. Analyse the security against a passive eavesdropper.
== ask
Alice and Bob try to agree on a key using only XOR. They send three messages. First check that both end up with the same key. Then see what a listener can find out.
== use
Each message looks random alone. XOR all three.
== idea
The story behind this protocol is a box with two padlocks.

1. Alice puts the key in a box, locks it with her padlock $r$ and sends it.
2. Bob adds his own padlock $t$ and sends it back.
3. Alice removes her padlock and sends it again.
4. Bob removes his padlock and opens the box.

With real padlocks this is safe. With XOR it is not, because XOR lets you **compare** two messages.

The three messages are $s=k\oplus r$, then $u=k\oplus r\oplus t$, and then $w=k\oplus t$. The first two differ only by Bob's padlock, so $s\oplus u=t$. Now Eve has Bob's padlock. She removes it from the third message, $w\oplus t=k$.

In short, XOR all three messages and the key comes out. Each message alone looks completely random, and that is what misleads people. You have to look at all the messages together.
== write
- **Correctness.** Substitute step by step. $u=s\oplus t=k\oplus r\oplus t$.
- $w=u\oplus r=k\oplus r\oplus t\oplus r=k\oplus t$.
- Bob outputs $w\oplus t=k\oplus t\oplus t=k$, which is Alice's output.
- **Security.** The eavesdropper sees $s,u,w$. It computes $s\oplus u=s\oplus s\oplus t=t$.
- Then $w\oplus t=k$. So $k=s\oplus u\oplus w$.
- The eavesdropper finds the whole key with probability 1 using two XORs. The protocol is **completely insecure**, even against a passive adversary.
- For a secure protocol, $k$ would have to look uniform given the messages. Diffie–Hellman achieves this under DDH.
== note
Each single message is uniformly random and reveals nothing. The three together reveal everything. Always test the whole transcript.
:::

## 3.4 Shamir's secret sharing {#shamir 155}

### In simple words

In a bank, no single manager should be able to open the vault. Say any 3 of the 5 managers should be able to open it together. Any 2 of them should get nowhere. How can you split a secret number among them in this way?

**The idea with two people.** Through two points you can draw exactly one straight line. Through a single point you can draw as many as you like. So hide the secret as the height at which a line cuts the vertical axis. Give each person one point on this line. Two people together can draw the line and read off the secret. Somebody who is alone has only one point, and the lines through it cut the axis at every possible height.

**With three people needed**, use a parabola (degree 2) in place of the line. It takes three points to fix a parabola. In general, if $t$ people are needed, you take a curve of degree $t-1$.

**A small example.** Let the secret be 7 and the line be $f(x)=7+2x$, so that the shares are $f(1)=9$, $f(2)=11$ and $f(3)=13$. Suppose that persons 1 and 3 meet. Between them the line rises by 4 over 2 steps, which is 2 per step. So one step back from $f(1)=9$ brings them to $f(0)=7$.

**Why arithmetic mod $p$?** If we used ordinary numbers, a small share could hint that the secret is small too. When you take remainders mod a prime $p$, all values are equally likely and such hints disappear. $\F_p$ is the name for the numbers $0$ to $p-1$ with this arithmetic. Here dividing by a number means multiplying by its inverse.

**Lagrange's formula** is a ready-made recipe for drawing the curve through the given points and reading it at 0. According to it, $f(0)$ is a mixture $\lambda_1s_1+\lambda_2s_2+\dots$ of the shares. The numbers $\lambda$ (lambda) depend only on who is present.

A dealer wants to split a secret $s$ among $n$ people so that any $t$ of them can recover it, while any $t-1$ learn nothing. This is a **$(t,n)$ threshold scheme**.

Two points fix a line and three points fix a parabola. In general, $t$ points fix a polynomial of degree at most $t-1$.

::: def Shamir's scheme
Let $p$ be a prime with $p>n$ and $s\in\F_p$.

**Share.** Pick uniform $a_1,\dots,a_{t-1}\in\F_p$ and let $f(x)=s+a_1x+\dots+a_{t-1}x^{t-1}$. The secret is $f(0)$. Person $i$ gets the share $s_i=f(i)$, for $i=1,\dots,n$.

**Reconstruct.** Any $t$ people with index set $T$ compute

$$s=f(0)=\sum_{i\in T}\lambda_is_i,\qquad\lambda_i=\prod_{j\in T,\,j\ne i}\frac{j}{j-i}.$$
:::

::: reading
The formula is **Lagrange interpolation** evaluated at $x=0$. The polynomial $L_i(x)=\prod_{j\ne i}\frac{x-j}{i-j}$ is 1 at $x=i$ and 0 at the other points of $T$. So $\sum_is_iL_i(x)$ passes through all the given points. At $x=0$ each factor is $\frac{0-j}{i-j}=\frac j{j-i}$, which gives $\lambda_i$.

The $\lambda_i$ depend only on who takes part. All division is in $\F_p$, so multiply by inverses.
:::

::: q Q2.14 | One polynomial through t points | count | medium
Let $p$ be a prime with $n<p$. Show that there is exactly one polynomial of degree $<t$ that interpolates a given set of $t$ shares. Then argue why uniqueness fails if the degree bound is relaxed to $\le t$.
== ask
Show that exactly one curve of degree less than $t$ goes through $t$ given points. Then show that if you allow degree $t$ as well, there are many such curves.
== use
A nonzero polynomial of degree $d$ over a field has at most $d$ roots.
== idea
**At least one exists.** Build it from helper curves. Helper 1 has height 1 at the first point and height 0 at all the others. Helper 2 has height 1 at the second point and 0 at the others, and so on. Multiply each helper by the height that you want at its point, and add them all. The sum has the right height everywhere. A helper that is zero at given points is easy to write. It is a product of brackets like $(x-x_2)(x-x_3)$, divided by a number that makes it 1 at its own point.

**There is only one.** Suppose two curves go through all $t$ points. Subtract them. The difference is zero at all $t$ points, so it has $t$ roots. But a polynomial of degree less than $t$ has fewer than $t$ roots, unless it is zero everywhere. So the two curves are the same.

**If degree $t$ is allowed.** The product $P(x)=(x-x_1)\cdots(x-x_t)$ is zero at all the given points. Add any multiple of it to your curve. It still goes through all the points. So there are $p$ different curves, and they hit the axis at $p$ different heights. Now the secret could be anything.
== write
- The shares are $(x_1,y_1),\dots,(x_t,y_t)$ with different $x_i\in\F_p$. They can be different because $n<p$.
- **Existence.** Let $L_i(x)=\prod_{j\ne i}\frac{x-x_j}{x_i-x_j}$. The denominators are nonzero, so they have inverses in $\F_p$.
- Each $L_i$ has degree $t-1$, with $L_i(x_i)=1$ and $L_i(x_j)=0$ for $j\ne i$. So $f(x)=\sum_iy_iL_i(x)$ has degree $<t$ and $f(x_i)=y_i$ for every $i$.
- **Uniqueness.** Let $f$ and $f'$ both have degree $<t$ and pass through all $t$ points. Then $d=f-f'$ has degree $<t$ and $t$ different roots $x_1,\dots,x_t$.
- A nonzero polynomial of degree $<t$ over a field has at most $t-1$ roots. So $d=0$ and $f=f'$.
- **Degree $\le t$.** Let $f$ be the solution above and let $P(x)=\prod_{i=1}^t(x-x_i)$, which has degree exactly $t$ and is 0 at every $x_i$.
- For every $c\in\F_p$, $f+cP$ has degree $\le t$ and passes through all $t$ points. So there are $p$ different solutions.
- Their values at 0 are $f(0)+cP(0)$, with $P(0)=\pm x_1\cdots x_t\ne 0$. So every element of $\F_p$ is a possible secret, and $t$ shares give no information about it.
:::

::: q Q2.15 | A (3, 5) scheme over F19 | compute | medium
Over the field $\F_{19}$, generate a $(3,5)$ secret sharing scheme for the secret $s=7$. Publish all five shares. Then show step by step how any three specific shares reconstruct $s$ with Lagrange interpolation.
== ask
Do a full example with numbers. Share the secret 7 among five people so that any three can recover it, with arithmetic mod 19. Then recover it from three shares.
== use
Threshold 3 means degree 2. Reduce mod 19 at every step, and turn fractions into inverses.
== idea
Three people are needed to open the secret, so the curve has to be a parabola. Its constant term is the secret 7 and the other two coefficients are chosen at random, for example 2 and 3. This gives $f(x)=7+2x+3x^2$. To get the shares, put in $x=1,2,3,4,5$ and keep the remainders mod 19. For $x=2$ you get $7+4+12=23$, so the share is $23-19=4$.

Now let persons 1, 2 and 3 meet with their shares 12, 4 and 2. Each of them gets a multiplier. To find it for person $i$, multiply the fractions $\frac{j}{j-i}$ over the other two people $j$. For person 1 this is $\frac21\times\frac32=3$. The other two multipliers come out as $-3$ and $1$. So the secret is $3\times12-3\times4+1\times2=26$, which is 7 after taking away 19.

Sometimes a fraction such as $\frac{10}3$ does not cancel, and then you must not write 3.33. With remainders mod 19, $\frac13$ means the number that gives 1 when you multiply it by 3. That number is 13, because $39=2\times19+1$, and so $\frac{10}3=10\times13=130\equiv16$.

You can catch most slips by checking that the multipliers add up to 1, as they do here with $3-3+1$.
== write
- Pick $a_1=2$ and $a_2=3$, which should be random. Then $f(x)=7+2x+3x^2\bmod 19$.

| $i$ | $7+2i+3i^2$ | share $s_i$ |
|---|---|---|
| 1 | 12 | 12 |
| 2 | 23 | 4 |
| 3 | 40 | 2 |
| 4 | 63 | 6 |
| 5 | 92 | 16 |

- **Reconstruct from people 1, 2 and 3.**
- $\lambda_1=\frac{2}{2-1}\cdot\frac{3}{3-1}=2\cdot\frac32=3$.
- $\lambda_2=\frac{1}{1-2}\cdot\frac{3}{3-2}=(-1)\cdot 3=-3$.
- $\lambda_3=\frac{1}{1-3}\cdot\frac{2}{2-3}=\frac{1}{-2}\cdot\frac{2}{-1}=1$.
- $s=3\cdot 12-3\cdot 4+1\cdot 2=36-12+2=26\equiv\mathbf 7\pmod{19}$.
- **Second check, with people 2, 4 and 5.** Here inverses are needed. $3^{-1}=13$, since $3\cdot 13=39\equiv 1$.
- $\lambda_2=\frac42\cdot\frac53=\frac{10}3=10\cdot 13=130\equiv 16$.
- $\lambda_4=\frac{2}{-2}\cdot\frac51=-5\equiv 14$.
- $\lambda_5=\frac{2}{-3}\cdot\frac{4}{-1}=\frac83=8\cdot 13=104\equiv 9$.
- $s=16\cdot 4+14\cdot 6+9\cdot 16=64+84+144=292=15\cdot 19+7\equiv\mathbf 7$.
== note
In the exam choose small coefficients, and check $\lambda_1+\lambda_2+\lambda_3\equiv 1$. Here $3-3+1=1$ and $16+14+9=39\equiv 1$. This must hold, because the constant polynomial 1 is reconstructed correctly too.
:::

::: q Q2.13 | Fewer than t shares reveal nothing | count | hard
Prove formally that any coalition of fewer than $t$ participants learns no information about the secret in Shamir's scheme. State precisely the probability space and identify the independence that you must show.
== ask
Prove that $t-1$ people who put their shares together learn **nothing at all** about the secret. State clearly what is random and what has to be independent of what.
== use
Count polynomials. For each possible secret, how many polynomials fit the shares that the coalition sees?
== idea
Go back to the straight line, where two people are needed and one person holds a single point. Suppose she wonders whether the secret could be 0. It could, because there is a line from her point to the height 0 on the axis. Could it be 5? There is a line for that as well. In fact for every possible secret there is **exactly one** line that passes through her point.

The dealer had chosen his line at random, with all lines equally likely. So after looking at her share, every secret is exactly as likely for her as it was before. This is what we mean by learning nothing.

For a general $t$, the group holds $t-1$ points. If you add a guess for the secret as one more point at $x=0$, you have $t$ points in all. By [[Q2.14]] exactly one curve goes through them. Every guess therefore fits in exactly one way.

The formal words in the question are there for bookkeeping. "State the probability space" asks you to list everything that is random. Here that means the secret and the coefficients $A_1,\dots,A_{t-1}$. "Independent" means that the chance of seeing these particular shares is the same number whatever the secret is. We have just found that number. It is always one curve out of $p^{t-1}$.
== write
- **Probability space.** The secret $S$ is a random variable on $\F_p$ with any distribution. The coefficients $(A_1,\dots,A_{t-1})$ are uniform on $\F_p^{t-1}$ and independent of $S$. Let $F(x)=S+A_1x+\dots+A_{t-1}x^{t-1}$ and $S_i=F(i)$.
- **To show.** For every set $C\subseteq\{1,\dots,n\}$ with $|C|\le t-1$, the vector $S_C=(S_i)_{i\in C}$ is **independent of $S$**. It is enough to show this for $|C|=t-1$, since a smaller coalition sees only part of that.
- Fix any secret $s$ and any values $(y_i)_{i\in C}$. Count the coefficient vectors that give these shares.
- They correspond to polynomials $f$ of degree $<t$ with $f(0)=s$ and $f(i)=y_i$ for $i\in C$. That is $1+(t-1)=t$ conditions at $t$ different points, since $0\notin C$ and $n<p$.
- By [[Q2.14]] there is **exactly one** such polynomial. So exactly one of the $p^{t-1}$ coefficient vectors works.
- So $\Pr[S_C=(y_i)\mid S=s]=p^{-(t-1)}$. This is the same for every $s$, which is the required independence.
- By Bayes' rule, $\Pr[S=s\mid S_C=(y_i)]=\dfrac{p^{-(t-1)}\Pr[S=s]}{p^{-(t-1)}}=\Pr[S=s]$.
? The denominator is $\Pr[S_C=(y_i)]=\sum_{s'}p^{-(t-1)}\Pr[S=s']=p^{-(t-1)}$.
- So the coalition's belief about the secret does not change. This holds even with unlimited computing power.
:::

::: q Q2.22 | Shares cannot be shorter | count | hard
Demonstrate that Shamir's scheme attains the minimal share length ($\log p$ bits) for information-theoretic threshold schemes. Outline why any lossless scheme with perfect privacy must have shares at least as long as the secret.
== ask
In Shamir's scheme each share is as long as the secret itself. Show that no perfect scheme can have shorter shares.
== use
Fix $t-1$ shares. Every secret is still possible, and the last share alone must decide between them.
== idea
Suppose any 3 people can open the vault and 2 people learn nothing. Let two of them sit at a table with their shares. By the rule, they know nothing, so for them every secret is still possible.

Now the third person walks in with her share, and suddenly the secret is known exactly. So from her share alone it must have become clear which of the possible secrets is the right one. If there are 1000 possible secrets, her share must be able to take at least 1000 different values. If it had fewer, two different secrets would need the same share. Then the three could not tell which one is right.

Therefore a share has at least as many possible values as the secret, which means at least as many bits.

In Shamir's scheme the secret and the shares are both numbers from 0 to $p-1$. So they have the same length, and the scheme is as good as possible. $\log p$ is the number of bits needed to write such a number.
== write
- **Shamir's share length.** The secret is in $\F_p$, so it has $\log p$ bits. Each share $f(i)$ is one element of $\F_p$, also $\log p$ bits.
- **Lower bound.** Take any $(t,n)$ scheme with perfect privacy and no reconstruction errors, for secrets from a set $\mathcal S$. Take any person $i$ and any $t-1$ others.
- Fix values $v$ for those $t-1$ shares that occur with positive probability.
- **Privacy.** The $t-1$ shares are independent of the secret. So every $s\in\mathcal S$ is still possible together with $v$.
- **Reconstruction.** For each $s$ choose a share $w_s$ of person $i$ that can occur together with $v$ and $s$. Then reconstruction gives $\mathrm{Rec}(v,w_s)=s$ with certainty.
- If $w_s=w_{s'}$, then $s=\mathrm{Rec}(v,w_s)=\mathrm{Rec}(v,w_{s'})=s'$. So different secrets need different shares.
- So person $i$ has at least $|\mathcal S|$ possible shares, and a share needs at least $\log|\mathcal S|$ bits. With $\mathcal S=\F_p$ this is $\log p$.
- Shamir's scheme meets this bound exactly, so it is optimal. Such schemes are called **ideal**.
== note
This is the same argument as Shannon's theorem that a perfectly secret key is at least as long as the message. The last share acts as the key.
:::

::: q Q2.18 | Trading errors for shorter shares | explain | hard
Explain why Shamir's scheme has zero reconstruction error. Then design a modification that allows $\epsilon>0$ reconstruction error but reduces the expected share size. Analyse the trade-off.
== ask
Why does Shamir's scheme never make a mistake while recovering? Then change it so that it is allowed to fail with a small chance $\epsilon$. The shares then become shorter on average. Say how much you gain.
== use
The simplest idea works. With probability $\epsilon$, do not share the secret at all. The bound in [[Q2.22]] shows how much could be gained at best.
== idea
Shamir's scheme never makes a mistake. Exactly one curve goes through $t$ points and the calculation with remainders is exact. So the right curve comes out every time.

[[Q2.22]] tells us that nothing can be saved as long as recovery must always work. The only way to save is to use the permission to fail. Let the dealer toss a biased coin. With chance $1-\epsilon$ he shares the secret as usual. With chance $\epsilon$ he gives everybody an empty share, and the people can only guess. From one extra bit at the front of every share they can see which case they are in.

Let us see what this gains for a 256-bit secret with $\epsilon=\frac1{16}$. The average share has $1+\frac{15}{16}\times256=241$ bits. We have saved 15 bits. In return the recovery fails about once in 16 times. That is a poor bargain, and it is the trade-off that the question wants you to describe.

You may wonder whether a cleverer scheme could do much better. It cannot, because of Fano's inequality. If you can guess a secret correctly most of the time, then you must have been given almost all of its bits.

Privacy is as good as before, since the coin has nothing to do with the secret.
== write
- **Zero error.** Any $t$ correct shares lie on exactly one polynomial of degree $<t$ ([[Q2.14]]). Interpolation is exact arithmetic in $\F_p$, so it always finds $f$ and $f(0)=s$.
- **Modified scheme.** The dealer flips one coin, independent of $s$.
- With probability $1-\epsilon$ it gives person $i$ the share $1\cat f(i)$, a flag bit and a normal Shamir share. With probability $\epsilon$ it gives everybody only the flag bit $0$.
- **Reconstruction.** If the flag is 1, interpolate. If it is 0, output a random element of $\F_p$.
- **Error.** It is wrong only if the flag is 0 and the guess is wrong. So the error is $\epsilon(1-\frac1p)\le\epsilon$.
- **Privacy is still perfect.** The flag is independent of $s$. Given flag 1 we have Shamir's scheme. Given flag 0 the shares contain nothing about $s$.
- **Expected share size.** It is $1+(1-\epsilon)\log p$ bits instead of $\log p$. This is smaller when $\epsilon\log p>1$, and the saving is $\epsilon\log p-1$ bits.
- **Trade-off.** The saving grows linearly with $\epsilon$. For $\log p=256$ and $\epsilon=\frac1{16}$, the shares have on average $1+240=241$ bits, which saves 15 bits. A small $\epsilon$ saves almost nothing.
- **This is close to the best possible.** With error $\epsilon$, Fano's inequality says that the $t$ shares leave at most $1+\epsilon\log p$ bits of uncertainty about $s$.
- Privacy says that $t-1$ shares leave all $\log p$ bits. So the last share must carry at least $\log p-(1+\epsilon\log p)=(1-\epsilon)\log p-1$ bits. Our scheme is within 2 bits of this.
== note
The question is open-ended, so other designs are fine. Say what the error is, show that privacy still holds, and compare the sizes.
:::

::: q Q2.19 | Catching a forged share | explain | hard
Suppose one participant forges their share during reconstruction in a $(t,n)$ scheme. Give an algorithm that detects cheating when an authenticated channel is available only between the dealer and each participant, not between participants. Prove correctness.
== ask
While recovering the secret, one person announces a false share, and everyone gets a wrong result. The dealer has already gone home. What should he have handed out in the beginning, so that the others can catch the liar?
== use
The dealer gives a one-time MAC. Person $i$ gets a tag on their own share, and every other person $j$ gets the key to check it. A random line $y=ax+b$ over $\F_p$ is such a MAC.
== idea
The dealer can give every share a tag, like the MACs in [[2.4]]. He hands out what is needed for checking these tags before he goes home.

Say he wants Bharat to be able to check Asha's share $s$. He picks a secret random line $y=ax+b$ and gives the line to Bharat. To Asha he gives the height of this line at her own share, which is $\tau=as+b$. ($\tau$ is the Greek letter tau.) When Asha announces her share later, she also has to announce the height. Bharat checks whether that point lies on his line.

Suppose that Asha wants to lie and announce a different share $s'$. She would then need the height of the line at $s'$, but she knows only one point on the line. There are $p$ possible lines through one point, one for each slope. All of them have different heights at $s'$. She is reduced to guessing. A guess is right with chance $\frac1p$, which for a large prime is practically zero.

The dealer does this for every pair of people so that everybody can check everybody else. The secret stays as safe as it was. The lines are random numbers that were chosen without looking at it.
== write
- **Sharing phase, over the authenticated (and private) dealer channels.** The dealer makes Shamir shares $s_1,\dots,s_n$. For each ordered pair $i\ne j$ it picks uniform $a_{ij},b_{ij}\in\F_p$.
- Person $j$ gets the checking key $(a_{ij},b_{ij})$. Person $i$ gets the tag $\tau_{ij}=a_{ij}s_i+b_{ij}$.
- **Reconstruction.** Person $i$ sends $(s_i,\tau_{ij})$ to person $j$. Person $j$ accepts if $\tau_{ij}=a_{ij}s_i+b_{ij}$, and otherwise announces that $i$ cheated. Person $j$ interpolates from $t$ accepted shares, counting their own.
- **Honest shares are always accepted**, directly from the definition of $\tau_{ij}$.
- **A forged share is caught.** Say $i$ sends $(s',\tau')$ with $s'\ne s_i$. It is accepted only if $\tau'=a_{ij}s'+b_{ij}$.
- Subtract $\tau_{ij}=a_{ij}s_i+b_{ij}$. This gives $a_{ij}=(\tau'-\tau_{ij})(s'-s_i)^{-1}$, one particular value.
- Person $i$ knows only $s_i$ and $\tau_{ij}$. For each possible $a_{ij}$ there is exactly one $b_{ij}$ that fits, so $a_{ij}$ is still uniform for person $i$.
- So the forgery passes with probability $\frac1p$ for each $j$, and with probability at most $\frac{n-1}p$ for any $j$ at all.
- **Privacy is not weakened.** The keys $(a_{ij},b_{ij})$ are random numbers that do not depend on the shares, and each person's tags are computed from their own share. So $t-1$ people still learn nothing about $s$.
== note
A simpler check works if at least $t+1$ people take part. Interpolate through $t$ of the shares and see whether the others fit. With exactly one wrong share, the $t$ correct points fix the true $f$. The wrong point is not on it. So the $t+1$ points do not lie on any polynomial of degree $<t$. This detects cheating, but with only $t+1$ shares it does not show *who* cheated.
:::

::: q Q2.20 | Choosing whom to corrupt, before or during | explain | hard
Compare the security of Shamir's scheme when the adversary chooses which shares to corrupt before versus during the protocol execution. Does the scheme remain perfectly private in both cases? Justify.
== ask
An attacker can buy the shares of up to $t-1$ people. Does it help him if he can first look at one share and then decide whose share to buy next, in comparison with fixing all the names at the beginning?
== use
Whatever it has seen so far, the next share looks uniform, for every secret.
== idea
To make a clever second choice, he would have to learn something from the first share. But what does he see? A random number between 0 and $p-1$, every value equally likely, whatever the secret is. It gives no hint about anything, and so no hint about whom to ask next.

It is like choosing the next lottery ticket after seeing that your first ticket has the number 4711. You may use this to decide, but it does not help.

The same is true after the second share and after each further one, until he has $t-1$ of them. So the scheme is perfectly private in both cases.

- **Static** means that he fixes the names before he starts.
- **Adaptive** means that he decides as he goes along.

Be careful about the limits. If he ever gets $t$ shares, all is lost. This could happen slowly, one person per month. So in practice the shares are renewed regularly.
== write
- **Yes, in both cases**, as long as at most $t-1$ shares are corrupted in total.
- **Static.** The set $C$ is fixed in advance with $|C|\le t-1$. [[Q2.13]] says that the shares $S_C$ are independent of $S$.
- **Adaptive.** The adversary corrupts $i_1$, sees $s_{i_1}$, then picks $i_2$ as a function of what it has seen, and so on for $k\le t-1$ steps.
- Fix a secret $s$. By [[Q2.13]], any $k\le t-1$ shares are uniform on $\F_p^k$. So given the first $j<t-1$ shares, the share of **any** other person is uniform on $\F_p$.
- So at every step the adversary receives a fresh uniform value, whichever person it picks, and whatever $s$ is.
- Therefore the probability of any complete view $(i_1,y_1,\dots,i_k,y_k)$ is $p^{-k}$ times the probability of the adversary's own coin flips. This does not depend on $s$, so privacy is perfect.
? Another way to see it. A simulator that does not know $s$ can answer each corruption with a fresh uniform element. The view it produces is exactly right.
- **Why there is no difference here.** The shares contain no information, so there is nothing to base a clever choice on. In schemes with only computational security, adaptive corruption can be much harder to handle.
- **Limits.** If the dealer is corrupted before it erases $f$, the secret is lost. If the adversary can move from person to person over time and collect $t$ shares in total, it recovers $s$. The remedy is to refresh the shares regularly by adding a random sharing of 0.
:::

::: q Q2.21 | When a director counts twice | explain | easy
In some organisations a director counts as two votes. Design and analyse a weighted-threshold version of Shamir's scheme, in which player $i$ has weight $w_i$ and the secret is recoverable if and only if the total weight of the cooperating players is $\ge T$. Show how to assign each player an appropriate number of shares without increasing the total share size asymptotically.
== ask
Suppose a company's director gets two votes where everybody else gets one. They want you to change Shamir's scheme so that people can have different weights like this, with the secret coming out only when the people present have a total weight of $T$ or more. You also have to show that the shares, taken all together, do not become much bigger because of it.
== use
A person of weight $w$ acts like $w$ ordinary people.
== idea
Since a share is nothing but a point on a curve, the simplest way to give the director two votes is to hand over two points. An ordinary employee still gets one, and somebody with weight 3 would get three.

Let us check it for $T=3$, where the curve is a parabola because a parabola needs three points. If the director comes with one employee, they have $2+1=3$ points between them and can open the secret. Two employees who come without the director have only 2 points and are stuck. This is safe for the same reason as before. In the proof of [[Q2.13]] only the number of points counts. It makes no difference that two of them were in the same pocket.

For the size, count the points that the dealer gives out, which is the same as adding up everybody's weight. When nobody's weight is above 2, that comes to at most $2n$ points for $n$ people. So at the very worst the total doubles. The word "asymptotically" in the question allows this, because it ignores constant factors like 2.

You may be asked what happens when the weights are big, like 10, 20 and 30 with $T=40$. Here everything is divisible by 10, so use 1, 2 and 3 with $T=4$ instead. Exactly the same groups will be able to open it.
== write
- Let the weights be positive integers and $W=\sum_iw_i$. Pick a prime $p>W$.
- **Share.** Pick a uniform polynomial $f$ of degree $\le T-1$ over $\F_p$ with $f(0)=s$. Give player $i$ the values of $f$ at $w_i$ points, with all points $1,\dots,W$ used exactly once.
- For example, with weights $2,1,1$ the director gets $f(1),f(2)$ and the others get $f(3)$ and $f(4)$.
- **Correct.** A group $A$ holds $\sum_{i\in A}w_i$ different points. If this is at least $T$, they interpolate $f$ and get $s$.
- **Private.** If the weight is at most $T-1$, the group holds at most $T-1$ points. By [[Q2.13]] with $t=T$, these are independent of $s$. So the group learns nothing.
- **Size.** The total is $W\log p$ bits, against $n\log p$ for the unweighted scheme.
- If every weight is at most a constant $c$, then $W\le cn$. The total is $O(n\log p)$, the same order as before. With directors counting twice, $W\le 2n$.
- **Reduce large weights first.** Let $g$ be the greatest common divisor of all the weights. Replace $w_i$ by $w_i/g$ and $T$ by $\lceil T/g\rceil$. The same groups qualify, and $W$ shrinks by a factor of $g$.
? A group's weight is a multiple of $g$, say $gu$. Then $gu\ge T$ holds exactly when $u\ge T/g$, which is the same as $u\ge\lceil T/g\rceil$ because $u$ is an integer.
- **Limit.** If the weights are very unequal and cannot be reduced, $W$ may be much larger than $n$. Then this method is no longer within a constant factor.
== note
A player of weight $w_i\ge T$ can recover the secret alone, as the rule requires.
:::

## 3.5 Computing on shared secrets {#2pc 55}

### In simple words

Two friends want to know which of them earns more, but neither is willing to tell the salary. If there is somebody whom both trust, it is easy. Both whisper the number to this person, who then announces only the result. **Secure two-party computation** gives them the same thing without needing such a person.

The basic trick is to cut every number into two pieces that look random. To share the number 20 with arithmetic mod 100, pick any random piece, say 73. Then the other piece has to be $20-73=-53\equiv47$. You can check that $73+47=120\equiv20$. If Alice keeps 73 and Bob gets 47, neither of them can say anything about the 20.

They then do all the calculations on the pieces. They put the pieces of the result together only at the very end.

**How do you prove that somebody learnt nothing?** You show that he could have made up everything he saw on his own, knowing only his input and the final result. If he could have invented it all at home, then it cannot have told him anything new. The program that does the inventing is called a **simulator**.

In **secure two-party computation** (2PC), Alice has $x$ and Bob has $y$. They want to learn $f(x,y)$ and nothing more. A **passive** (or semi-honest) adversary follows the protocol but studies everything it receives. A **malicious** one may deviate in any way.

**Additive sharing** is the simplest secret sharing for two people. To share $x\in\Z_q$, pick a uniform $x_1$ and set $x_2=x-x_1$. Each half alone is uniform.

"Learns nothing more" is proved with a **simulator**. This is a program that gets only a party's own input and output and produces a transcript that looks like the real one. If it exists, the real transcript cannot have contained anything extra, since the party could have generated it alone.

::: q Q2.16 | Adding and multiplying on shares | explain | medium
Explain a protocol for securely computing addition and multiplication between two parties using secret sharing. Analyse correctness and privacy against a passive adversary.
== ask
Alice and Bob hold pieces of two secret numbers $x$ and $y$. Show how they get pieces of $x+y$ and of $xy$ without revealing the numbers. A "passive" attacker follows the rules, but tries to learn from everything he sees.
== use
Addition is done by each person alone. For multiplication, use a **Beaver triple**, which is a precomputed sharing of random $a,b$ and $c=ab$. It turns a multiplication into two openings and some local work.
== idea
**Adding is free.** Let $x=x_1+x_2$ and $y=y_1+y_2$. Alice adds her two pieces and Bob adds his two. Together these make $x+y$. They did not have to talk at all.

**Multiplying is harder**, since $(x_1+x_2)(y_1+y_2)$ has mixed terms such as $x_1y_2$. In these, one factor is with Alice and the other is with Bob.

**Beaver's trick.** Suppose that somebody gave them, in advance, pieces of three random numbers $a$, $b$ and $c$ with $c=ab$. Nobody knows $a$ or $b$.

1. They open $d=x-a$. This is safe, because $a$ is random and hides $x$ like a one-time pad.
2. They open $e=y-b$ in the same way.
3. Now $x=a+d$ and $y=b+e$. So $xy=(a+d)(b+e)=ab+db+ea+de$.

Look at the last line. They have pieces of $ab=c$, pieces of $b$ and pieces of $a$. $d$ and $e$ are public numbers, and multiplying a piece by a public number is easy. So both can compute their piece of $xy$ alone.

**Privacy.** Alice sees only $d$ and $e$, which are random numbers for her. She could have rolled a die at home to get the same. This is what the simulator in the answer does.
== write
All arithmetic is in $\Z_q$ with $q$ prime.

- **Sharing the inputs.** Alice shares $x$. She picks a uniform $x_1$, keeps it, and sends $x_2=x-x_1$ to Bob. Bob shares $y$ in the same way, keeps $y_2$ and sends $y_1=y-y_2$ to Alice. Alice holds $(x_1,y_1)$ and Bob holds $(x_2,y_2)$.

**Addition**

- Alice computes $z_1=x_1+y_1$ and Bob computes $z_2=x_2+y_2$. Nothing is sent.
- **Correct.** $z_1+z_2=(x_1+x_2)+(y_1+y_2)=x+y$.

**Multiplication**

- **Preparation.** They hold shares of a random triple with $a=a_1+a_2$, $b=b_1+b_2$, $c=c_1+c_2$, and $c=ab$. A trusted dealer can provide it, or they can produce it with oblivious transfer as in [[PS4.7]].
- Each computes and sends their share of $d=x-a$ and $e=y-b$. Both then know $d$ and $e$.
- Alice sets $z_1=c_1+d\,b_1+e\,a_1+de$. Bob sets $z_2=c_2+d\,b_2+e\,a_2$.
- **Correct.** $z_1+z_2=c+db+ea+de=ab+(x-a)b+(y-b)a+(x-a)(y-b)$.
- Expanding, this is $(a+(x-a))(b+(y-b))=xy$.

**Output**

- They send each other their shares of the result and add them up.

**Privacy against a passive adversary**

- Say Alice is the corrupted one. She receives $y_1$ and her shares of the triple. Then she gets Bob's shares of $d$ and $e$, and at the end his share of the output.
- $y_1=y-y_2$ is uniform, because $y_2$ is uniform.
- $d=x-a$ and $e=y-b$ are uniform and independent of $x$ and $y$, because $a$ and $b$ are uniform and unknown to her. They are one-time pads.
? Alice knows $a_1$, but $a=a_1+a_2$ with $a_2$ uniform. So $a$ is uniform for her.
- **Simulator.** Given $x$ and the output $z$, pick $y_1$, the triple shares, $d$ and $e$ uniformly. Set Bob's shares of $d$ and $e$ to match, and set Bob's output share to $z-z_1$. This has exactly the real distribution.
- The case of Bob is the same. So each party learns only the output.
== note
Every function can be written with additions and multiplications, so this computes anything. A fresh triple is needed for each multiplication. Reusing $a$ for $x$ and $x'$ would reveal $x-x'$.
:::

::: q Q2.17 | No two-message protocol for AND | explain | hard
Prove that no two-message protocol can securely compute the AND functionality with malicious security in the plain model, assuming only one-way functions.
== ask
Alice has a secret bit $x$ and Bob has a secret bit $y$. They want to learn $x\wedge y$ (1 only if both are 1) and nothing else. Show that this is impossible if Alice sends only one message and Bob sends only one message. One of them may cheat.
== use
After the first message Alice is committed but Bob is not. If Bob also gets an output, he can compute it for *both* of his possible inputs. If only Alice gets an output, show that the protocol would give a public-key primitive. One-way functions are not known to give.
== idea
Why would one want an AND? Think of two people who want to know if they *both* like each other. If one says no, he or she should not find out what the other said.

**Case 1, both get the result.** Alice speaks first. After her message, Bob already has everything he needs to work out the result for *his* bit. But nobody stops him from working it out twice in his head, once with $y=1$ and once with $y=0$. With $y=1$ the result is $x\wedge1=x$. So he knows Alice's secret. Then he answers officially with $y=0$, and Alice sees only a 0. He has learnt her secret while pretending that he was not interested. In a fair world this is impossible, because there he has to choose one input and stick to it.

**Case 2, only Alice gets the result.** Here that trick does not work, so we use another argument. If such a protocol existed, we could build **oblivious transfer** from it ([[4.1]] explains this), and from that a way for two strangers to agree on a secret key. A famous theorem by Impagliazzo and Rudich says that a key agreement cannot be built in the usual ("black-box") way from one-way functions alone. So neither can the protocol.

For the exam, learn Case 1 properly, since it is a complete proof. For Case 2 it is enough to write the chain, protocol → oblivious transfer → key agreement → not possible from one-way functions.
== write
- **Setting.** Alice sends $\mu_1$, then Bob sends $\mu_2$. Alice's output depends on $\mu_2$. Bob's output depends only on $\mu_1$, his input and his coins, since he receives nothing else.

**Case 1. Both parties get the output**

- By correctness, an honest Bob with input $y$ computes $x\wedge y$ from $\mu_1$.
- **Attack.** A malicious Bob receives $\mu_1$ and runs the honest program for input $1$ in his head. The result is $x\wedge 1=x$. So he knows $x$.
- He then answers with an honest $\mu_2$ for input $0$. Alice outputs $x\wedge 0=0$.
- So in the real world, always, Alice outputs 0 **and** Bob knows $x$. Let $x$ be uniform.
- **In the ideal world this is impossible.** A simulator must send one input $y'$ to the trusted party and then produce Bob's output.
- If $y'=0$, it receives 0 and knows nothing about $x$. So it outputs the right $x$ with probability $\frac12$.
- If $y'=1$, it learns $x$. But Alice then outputs $x$ (or aborts), which is not 0 when $x=1$. So "Alice outputs 0 and Bob knows $x$" again happens with probability at most $\frac12$.
- The event has probability 1 in the real world and at most $\frac12$ in the ideal world. So no simulator exists, and the protocol is not secure. This part needs no assumption at all.

**Case 2. Only Alice gets the output**

- Suppose such a protocol $\Pi$ exists. We build oblivious transfer ([[4.1]]) from it. Bob holds bits $s_0,s_1$, and Alice wants $s_\sigma$.
- Run $\Pi$ twice in parallel. In run 0 Alice inputs $1-\sigma$ and Bob inputs $s_0$. In run 1 Alice inputs $\sigma$ and Bob inputs $s_1$.
- Alice gets $(1-\sigma)\wedge s_0$ and $\sigma\wedge s_1$. One of them is $s_\sigma$ and the other is 0.
- Bob learns nothing about $\sigma$, and Alice learns nothing about $s_{1-\sigma}$. So this is an oblivious transfer against passive adversaries, with two messages.
- Oblivious transfer gives key agreement. Impagliazzo and Rudich proved that key agreement cannot be built from one-way functions in a black-box way.
- So one-way functions alone, used as a black box, cannot give $\Pi$. The two cases cover all possibilities.
== note
Be precise about what is proved. Case 1 is unconditional. Case 2 rules out black-box constructions, which is what "assuming only one-way functions" means in practice. With stronger assumptions and a trusted setup, two-message protocols for Case 2 do exist.
:::

::: remember For this page
- RSA without padding is deterministic and multiplicative, and both are fatal.
- A small exponent plus the same value sent to several people can be undone with the Chinese remainder theorem.
- El Gamal is CPA-secure under DDH and never CCA-secure.
- For Shamir, exactly one polynomial fits $t-1$ shares and any secret you like. That sentence proves privacy.
:::
