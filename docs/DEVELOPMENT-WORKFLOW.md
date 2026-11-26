name: Foundation Check

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read

# New commits supersede old validation only within the same PR/ref.
# Different PRs and unrelated branches never cancel each other.
concurrency:
  group: foundation-${{ github.event.pull_request.number || github.ref }}
  cancel-in-progress: true

jobs:
  static:
    name: Static and catalog validation
    runs-on: ubuntu-24.04
    timeout-minutes: 10
    steps:
      - name: Check out exact commit
        uses: actions/checkout@v4
      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
      - name: Run every static validator and retain each result
        run: >-
          node scripts/run-test-batch.mjs --timeout-ms=120000
          scripts/validate-foundation.mjs
          scripts/validate-platform-contract.mjs
          scripts/validate-site-name.mjs
        env:
          ZEMTOOLS_TEST_REPORT_PATH: ${{ runner.temp }}/zemtools-test-report.json
      - name: Save static failure report
        if: failure()
        uses: actions/upload-artifact@v4
        with:
          name: foundation-static-failure-${{ github.run_id }}
          path: ${{ runner.temp }}/zemtools-test-report.json
          if-no-files-found: warn
          retention-days: 5

  unit:
    name: Engine unit regression tests
    runs-on: ubuntu-24.04
    timeout-minutes: 20
    steps:
      - name: Check out exact commit
        uses: actions/checkout@v4
      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
      - name: Run every engine suite, even after an individual failure
        run: >-
          node scripts/run-test-batch.mjs --timeout-ms=120000
          tests/aspect-ratio-engine.test.mjs
          tests/time-calculator-engine.test.mjs
          tests/spreader-calibration-engine.test.mjs
          tests/significant-figures-engine.test.mjs
          tests/mulch-calculator-engine.test.mjs
          tests/raised-bed-soil-engine.test.mjs
          tests/tea-outturn-engine.test.mjs
          tests/sourdough-calculator-engine.test.mjs
          tests/run-test-batch.test.mjs
        env:
          ZEMTOOLS_TEST_REPORT_PATH: ${{ runner.temp }}/zemtools-test-report.json
      - name: Save unit failure report
        if: failure()
        uses: actions/upload-artifact@v4
        with:
          name: foundation-unit-failure-${{ github.run_id }}
          path: ${{ runner.temp }}/zemtools-test-report.json
          if-no-files-found: warn
          retention-days: 5

  browser-setup:
    name: Prepare local Playwright browser environment
    runs-on: ubuntu-24.04
    timeout-minutes: 10
    steps:
      - name: Check out exact commit
        uses: actions/checkout@v4
      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
      - name: Install pinned Playwright dependency
        run: npm install --no-save --no-package-lock playwright@1.56.1
      - name: Install Chromium
        run: npx playwright install chromium

 
 
b
r
o
w
s
e
r
-
s
i
t
e
:


 
 
 
 
n
a
m
e
:
 
S
i
t
e
w
i
d
e
,
 
n
a
v
i
g
a
t
i
o
n
 
a
n
d
 
a
c
c
e
s
s
i
b
i
l
i
t
y
 
b
r
o
w
s
e
r
 
t
e
s
t
s


 
 
 
 
n
e
e
d
s
:
 
b
r
o
w
s
e
r
-
s
e
t
u
p


 
 
 
 
r
u
n
s
-
o
n
:
 
u
b
u
n
t
u
-
2
4
.
0
4


 
 
 
 
t
i
m
e
o
u
t
-
m
i
n
u
t
e
s
:
 
4
5


 
 
 
 
s
t
e
p
s
:


 
 
 
 
 
 
-
 
n
a
m
e
:
 
C
h
e
c
k
 
o
u
t
 
e
x
a
c
t
 
c
o
m
m
i
t


 
 
 
 
 
 
 
 
u
s
e
s
:
 
a
c
t
i
o
n
s
/
c
h
e
c
k
o
u
t
@
v
4


 
 
 
 
 
 
-
 
n
a
m
e
:
 
S
e
t
 
u
p
 
N
o
d
e
.
j
s


 
 
 
 
 
 
 
 
u
s
e
s
:
 
a
c
t
i
o
n
s
/
s
e
t
u
p
-
n
o
d
e
@
v
4


 
 
 
 
 
 
 
 
w
i
t
h
:


 
 
 
 
 
 
 
 
 
 
n
o
d
e
-
v
e
r
s
i
o
n
:
 
2
0


 
 
 
 
 
 
-
 
n
a
m
e
:
 
I
n
s
t
a
l
l
 
p
i
n
n
e
d
 
P
l
a
y
w
r
i
g
h
t
 
d
e
p
e
n
d
e
n
c
y


 
 
 
 
 
 
 
 
r
u
n
:
 
n
p
m
 
i
n
s
t
a
l
l
 
-
-
n
o
-
s
a
v
e
 
-
-
n
o
-
p
a
c
k
a
g
e
-
l
o
c
k
 
p
l
a
y
w
r
i
g
h
t
@
1
.
5
6
.
1


 
 
 
 
 
 
-
 
n
a
m
e
:
 
I
n
s
t
a
l
l
 
C
h
r
o
m
i
u
m


 
 
 
 
 
 
 
 
r
u
n
:
 
n
p
x
 
p
l
a
y
w
r
i
g
h
t
 
i
n
s
t
a
l
l
 
c
h
r
o
m
i
u
m


 
 
 
 
 
 
-
 
n
a
m
e
:
 
S
t
a
r
t
 
l
o
c
a
l
 
s
t
a
t
i
c
 
s
i
t
e


 
 
 
 
 
 
 
 
s
h
e
l
l
:
 
b
a
s
h


 
 
 
 
 
 
 
 
r
u
n
:
 
|


 
 
 
 
 
 
 
 
 
 
s
e
t
 
-
e
u
o
 
p
i
p
e
f
a
i
l


 
 
 
 
 
 
 
 
 
 
p
y
t
h
o
n
3
 
-
m
 
h
t
t
p
.
s
e
r
v
e
r
 
4
1
7
3
 
-
-
d
i
r
e
c
t
o
r
y
 
.
 
>
 
"
$
R
U
N
N
E
R
_
T
E
M
P
/
z
e
m
t
o
o
l
s
-
h
t
t
p
.
l
o
g
"
 
2
>
&
1
 
&


 
 
 
 
 
 
 
 
 
 
e
c
h
o
 
$
!
 
>
 
"
$
R
U
N
N
E
R
_
T
E
M
P
/
z
e
m
t
o
o
l
s
-
h
t
t
p
.
p
i
d
"


 
 
 
 
 
 
 
 
 
 
f
o
r
 
i
 
i
n
 
{
1
.
.
3
0
}
;
 
d
o


 
 
 
 
 
 
 
 
 
 
 
 
i
f
 
c
u
r
l
 
-
-
s
i
l
e
n
t
 
-
-
f
a
i
l
 
h
t
t
p
:
/
/
1
2
7
.
0
.
0
.
1
:
4
1
7
3
/
f
e
n
c
e
-
c
a
l
c
u
l
a
t
o
r
/
 
>
 
/
d
e
v
/
n
u
l
l
;
 
t
h
e
n


 
 
 
 
 
 
 
 
 
 
 
 
 
 
e
c
h
o
 
"
L
o
c
a
l
 
s
i
t
e
 
i
s
 
r
e
a
d
y
 
a
t
 
h
t
t
p
:
/
/
1
2
7
.
0
.
0
.
1
:
4
1
7
3
"


 
 
 
 
 
 
 
 
 
 
 
 
 
 
e
x
i
t
 
0


 
 
 
 
 
 
 
 
 
 
 
 
f
i


 
 
 
 
 
 
 
 
 
 
 
 
s
l
e
e
p
 
1


 
 
 
 
 
 
 
 
 
 
d
o
n
e


 
 
 
 
 
 
 
 
 
 
c
a
t
 
"
$
R
U
N
N
E
R
_
T
E
M
P
/
z
e
m
t
o
o
l
s
-
h
t
t
p
.
l
o
g
"


 
 
 
 
 
 
 
 
 
 
e
x
i
t
 
1


 
 
 
 
 
 
-
 
n
a
m
e
:
 
R
u
n
 
s
i
t
e
 
b
r
o
w
s
e
r
 
b
a
t
c
h
 
a
n
d
 
c
o
n
t
i
n
u
e
 
a
f
t
e
r
 
f
a
i
l
u
r
e
s
/
t
i
m
e
o
u
t
s


 
 
 
 
 
 
 
 
r
u
n
:
 
>
-


 
 
 
 
 
 
 
 
 
 
n
o
d
e
 
s
c
r
i
p
t
s
/
r
u
n
-
t
e
s
t
-
b
a
t
c
h
.
m
j
s
 
-
-
t
i
m
e
o
u
t
-
m
s
=
1
2
0
0
0
0


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
r
e
p
o
r
t
-
p
r
o
b
l
e
m
-
l
a
y
o
u
t
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
a
s
p
e
c
t
-
r
a
t
i
o
-
c
a
l
c
u
l
a
t
o
r
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
t
i
m
e
-
c
a
l
c
u
l
a
t
o
r
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
m
a
t
h
-
s
c
i
e
n
c
e
-
c
a
t
e
g
o
r
y
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
h
o
m
e
-
c
o
n
s
t
r
u
c
t
i
o
n
-
s
e
a
r
c
h
-
i
n
t
e
n
t
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
s
i
t
e
w
i
d
e
-
r
e
s
p
o
n
s
i
v
e
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
h
o
m
e
-
s
e
a
r
c
h
-
s
u
g
g
e
s
t
i
o
n
s
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
t
a
p
-
h
i
g
h
l
i
g
h
t
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
w
i
r
e
-
s
i
z
e
-
c
a
l
c
u
l
a
t
o
r
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
g
a
4
-
t
o
o
l
-
t
r
a
c
k
i
n
g
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
s
e
o
-
m
e
t
a
d
a
t
a
-
a
n
d
-
l
i
n
k
s
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
e
n
v
:


 
 
 
 
 
 
 
 
 
 
B
A
S
E
_
U
R
L
:
 
h
t
t
p
:
/
/
1
2
7
.
0
.
0
.
1
:
4
1
7
3


 
 
 
 
 
 
 
 
 
 
Z
E
M
T
O
O
L
S
_
T
E
S
T
_
R
E
P
O
R
T
_
P
A
T
H
:
 
$
{
{
 
r
u
n
n
e
r
.
t
e
m
p
 
}
}
/
z
e
m
t
o
o
l
s
-
t
e
s
t
-
r
e
p
o
r
t
.
j
s
o
n


 
 
 
 
 
 
-
 
n
a
m
e
:
 
S
a
v
e
 
b
r
o
w
s
e
r
 
f
a
i
l
u
r
e
 
r
e
p
o
r
t
 
a
n
d
 
s
e
r
v
e
r
 
l
o
g


 
 
 
 
 
 
 
 
i
f
:
 
f
a
i
l
u
r
e
(
)


 
 
 
 
 
 
 
 
u
s
e
s
:
 
a
c
t
i
o
n
s
/
u
p
l
o
a
d
-
a
r
t
i
f
a
c
t
@
v
4


 
 
 
 
 
 
 
 
w
i
t
h
:


 
 
 
 
 
 
 
 
 
 
n
a
m
e
:
 
f
o
u
n
d
a
t
i
o
n
-
b
r
o
w
s
e
r
-
s
i
t
e
-
f
a
i
l
u
r
e
-
$
{
{
 
g
i
t
h
u
b
.
r
u
n
_
i
d
 
}
}


 
 
 
 
 
 
 
 
 
 
p
a
t
h
:
 
|


 
 
 
 
 
 
 
 
 
 
 
 
$
{
{
 
r
u
n
n
e
r
.
t
e
m
p
 
}
}
/
z
e
m
t
o
o
l
s
-
t
e
s
t
-
r
e
p
o
r
t
.
j
s
o
n


 
 
 
 
 
 
 
 
 
 
 
 
$
{
{
 
r
u
n
n
e
r
.
t
e
m
p
 
}
}
/
z
e
m
t
o
o
l
s
-
h
t
t
p
.
l
o
g


 
 
 
 
 
 
 
 
 
 
i
f
-
n
o
-
f
i
l
e
s
-
f
o
u
n
d
:
 
w
a
r
n


 
 
 
 
 
 
 
 
 
 
r
e
t
e
n
t
i
o
n
-
d
a
y
s
:
 
5




 
 
b
r
o
w
s
e
r
-
c
a
l
c
u
l
a
t
o
r
s
:


 
 
 
 
n
a
m
e
:
 
C
a
l
c
u
l
a
t
o
r
 
b
r
o
w
s
e
r
 
r
e
g
r
e
s
s
i
o
n
 
t
e
s
t
s


 
 
 
 
n
e
e
d
s
:
 
b
r
o
w
s
e
r
-
s
e
t
u
p


 
 
 
 
r
u
n
s
-
o
n
:
 
u
b
u
n
t
u
-
2
4
.
0
4


 
 
 
 
t
i
m
e
o
u
t
-
m
i
n
u
t
e
s
:
 
4
5


 
 
 
 
s
t
e
p
s
:


 
 
 
 
 
 
-
 
n
a
m
e
:
 
C
h
e
c
k
 
o
u
t
 
e
x
a
c
t
 
c
o
m
m
i
t


 
 
 
 
 
 
 
 
u
s
e
s
:
 
a
c
t
i
o
n
s
/
c
h
e
c
k
o
u
t
@
v
4


 
 
 
 
 
 
-
 
n
a
m
e
:
 
S
e
t
 
u
p
 
N
o
d
e
.
j
s


 
 
 
 
 
 
 
 
u
s
e
s
:
 
a
c
t
i
o
n
s
/
s
e
t
u
p
-
n
o
d
e
@
v
4


 
 
 
 
 
 
 
 
w
i
t
h
:


 
 
 
 
 
 
 
 
 
 
n
o
d
e
-
v
e
r
s
i
o
n
:
 
2
0


 
 
 
 
 
 
-
 
n
a
m
e
:
 
I
n
s
t
a
l
l
 
p
i
n
n
e
d
 
P
l
a
y
w
r
i
g
h
t
 
d
e
p
e
n
d
e
n
c
y


 
 
 
 
 
 
 
 
r
u
n
:
 
n
p
m
 
i
n
s
t
a
l
l
 
-
-
n
o
-
s
a
v
e
 
-
-
n
o
-
p
a
c
k
a
g
e
-
l
o
c
k
 
p
l
a
y
w
r
i
g
h
t
@
1
.
5
6
.
1


 
 
 
 
 
 
-
 
n
a
m
e
:
 
I
n
s
t
a
l
l
 
C
h
r
o
m
i
u
m


 
 
 
 
 
 
 
 
r
u
n
:
 
n
p
x
 
p
l
a
y
w
r
i
g
h
t
 
i
n
s
t
a
l
l
 
c
h
r
o
m
i
u
m


 
 
 
 
 
 
-
 
n
a
m
e
:
 
S
t
a
r
t
 
l
o
c
a
l
 
s
t
a
t
i
c
 
s
i
t
e


 
 
 
 
 
 
 
 
s
h
e
l
l
:
 
b
a
s
h


 
 
 
 
 
 
 
 
r
u
n
:
 
|


 
 
 
 
 
 
 
 
 
 
s
e
t
 
-
e
u
o
 
p
i
p
e
f
a
i
l


 
 
 
 
 
 
 
 
 
 
p
y
t
h
o
n
3
 
-
m
 
h
t
t
p
.
s
e
r
v
e
r
 
4
1
7
3
 
-
-
d
i
r
e
c
t
o
r
y
 
.
 
>
 
"
$
R
U
N
N
E
R
_
T
E
M
P
/
z
e
m
t
o
o
l
s
-
h
t
t
p
.
l
o
g
"
 
2
>
&
1
 
&


 
 
 
 
 
 
 
 
 
 
e
c
h
o
 
$
!
 
>
 
"
$
R
U
N
N
E
R
_
T
E
M
P
/
z
e
m
t
o
o
l
s
-
h
t
t
p
.
p
i
d
"


 
 
 
 
 
 
 
 
 
 
f
o
r
 
i
 
i
n
 
{
1
.
.
3
0
}
;
 
d
o


 
 
 
 
 
 
 
 
 
 
 
 
i
f
 
c
u
r
l
 
-
-
s
i
l
e
n
t
 
-
-
f
a
i
l
 
h
t
t
p
:
/
/
1
2
7
.
0
.
0
.
1
:
4
1
7
3
/
f
e
n
c
e
-
c
a
l
c
u
l
a
t
o
r
/
 
>
 
/
d
e
v
/
n
u
l
l
;
 
t
h
e
n


 
 
 
 
 
 
 
 
 
 
 
 
 
 
e
c
h
o
 
"
L
o
c
a
l
 
s
i
t
e
 
i
s
 
r
e
a
d
y
 
a
t
 
h
t
t
p
:
/
/
1
2
7
.
0
.
0
.
1
:
4
1
7
3
"


 
 
 
 
 
 
 
 
 
 
 
 
 
 
e
x
i
t
 
0


 
 
 
 
 
 
 
 
 
 
 
 
f
i


 
 
 
 
 
 
 
 
 
 
 
 
s
l
e
e
p
 
1


 
 
 
 
 
 
 
 
 
 
d
o
n
e


 
 
 
 
 
 
 
 
 
 
c
a
t
 
"
$
R
U
N
N
E
R
_
T
E
M
P
/
z
e
m
t
o
o
l
s
-
h
t
t
p
.
l
o
g
"


 
 
 
 
 
 
 
 
 
 
e
x
i
t
 
1


 
 
 
 
 
 
-
 
n
a
m
e
:
 
R
u
n
 
c
a
l
c
u
l
a
t
o
r
s
 
b
r
o
w
s
e
r
 
b
a
t
c
h
 
a
n
d
 
c
o
n
t
i
n
u
e
 
a
f
t
e
r
 
f
a
i
l
u
r
e
s
/
t
i
m
e
o
u
t
s


 
 
 
 
 
 
 
 
r
u
n
:
 
>
-


 
 
 
 
 
 
 
 
 
 
n
o
d
e
 
s
c
r
i
p
t
s
/
r
u
n
-
t
e
s
t
-
b
a
t
c
h
.
m
j
s
 
-
-
t
i
m
e
o
u
t
-
m
s
=
1
2
0
0
0
0


 
 
 
 
 
 
 
 
 
 
-
-
t
i
m
e
o
u
t
-
o
v
e
r
r
i
d
e
=
t
e
s
t
s
/
w
i
r
e
-
s
i
z
e
-
c
a
l
c
u
l
a
t
o
r
.
b
r
o
w
s
e
r
.
m
j
s
=
9
0
0
0
0
0


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
f
e
n
c
e
-
c
a
l
c
u
l
a
t
o
r
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
c
o
n
d
u
i
t
-
f
i
l
l
-
c
a
l
c
u
l
a
t
o
r
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
g
r
a
v
e
l
-
c
a
l
c
u
l
a
t
o
r
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
s
i
g
n
i
f
i
c
a
n
t
-
f
i
g
u
r
e
s
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
p
a
v
e
r
-
e
d
g
e
-
r
e
s
t
r
a
i
n
t
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
d
e
c
k
-
j
o
i
s
t
-
b
l
o
c
k
i
n
g
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
s
o
d
-
s
t
a
p
l
e
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
s
p
r
e
a
d
e
r
-
c
a
l
i
b
r
a
t
i
o
n
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
m
u
l
c
h
-
c
a
l
c
u
l
a
t
o
r
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
r
a
i
s
e
d
-
b
e
d
-
s
o
i
l
-
c
a
l
c
u
l
a
t
o
r
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
t
e
a
-
o
u
t
t
u
r
n
-
c
a
l
c
u
l
a
t
o
r
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
s
o
u
r
d
o
u
g
h
-
c
a
l
c
u
l
a
t
o
r
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
p
a
i
n
t
-
c
a
l
c
u
l
a
t
o
r
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
b
u
s
i
n
e
s
s
-
h
o
u
r
s
-
c
a
l
c
u
l
a
t
o
r
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
e
n
v
:


 
 
 
 
 
 
 
 
 
 
B
A
S
E
_
U
R
L
:
 
h
t
t
p
:
/
/
1
2
7
.
0
.
0
.
1
:
4
1
7
3


 
 
 
 
 
 
 
 
 
 
Z
E
M
T
O
O
L
S
_
T
E
S
T
_
R
E
P
O
R
T
_
P
A
T
H
:
 
$
{
{
 
r
u
n
n
e
r
.
t
e
m
p
 
}
}
/
z
e
m
t
o
o
l
s
-
t
e
s
t
-
r
e
p
o
r
t
.
j
s
o
n


 
 
 
 
 
 
-
 
n
a
m
e
:
 
S
a
v
e
 
b
r
o
w
s
e
r
 
f
a
i
l
u
r
e
 
r
e
p
o
r
t
 
a
n
d
 
s
e
r
v
e
r
 
l
o
g


 
 
 
 
 
 
 
 
i
f
:
 
f
a
i
l
u
r
e
(
)


 
 
 
 
 
 
 
 
u
s
e
s
:
 
a
c
t
i
o
n
s
/
u
p
l
o
a
d
-
a
r
t
i
f
a
c
t
@
v
4


 
 
 
 
 
 
 
 
w
i
t
h
:


 
 
 
 
 
 
 
 
 
 
n
a
m
e
:
 
f
o
u
n
d
a
t
i
o
n
-
b
r
o
w
s
e
r
-
c
a
l
c
u
l
a
t
o
r
s
-
f
a
i
l
u
r
e
-
$
{
{
 
g
i
t
h
u
b
.
r
u
n
_
i
d
 
}
}


 
 
 
 
 
 
 
 
 
 
p
a
t
h
:
 
|


 
 
 
 
 
 
 
 
 
 
 
 
$
{
{
 
r
u
n
n
e
r
.
t
e
m
p
 
}
}
/
z
e
m
t
o
o
l
s
-
t
e
s
t
-
r
e
p
o
r
t
.
j
s
o
n


 
 
 
 
 
 
 
 
 
 
 
 
$
{
{
 
r
u
n
n
e
r
.
t
e
m
p
 
}
}
/
z
e
m
t
o
o
l
s
-
h
t
t
p
.
l
o
g


 
 
 
 
 
 
 
 
 
 
i
f
-
n
o
-
f
i
l
e
s
-
f
o
u
n
d
:
 
w
a
r
n


 
 
 
 
 
 
 
 
 
 
r
e
t
e
n
t
i
o
n
-
d
a
y
s
:
 
5




 
 
b
r
o
w
s
e
r
-
t
o
o
l
s
:


 
 
 
 
n
a
m
e
:
 
T
e
x
t
 
a
n
d
 
d
e
v
e
l
o
p
e
r
 
t
o
o
l
 
b
r
o
w
s
e
r
 
r
e
g
r
e
s
s
i
o
n
 
t
e
s
t
s


 
 
 
 
n
e
e
d
s
:
 
b
r
o
w
s
e
r
-
s
e
t
u
p


 
 
 
 
r
u
n
s
-
o
n
:
 
u
b
u
n
t
u
-
2
4
.
0
4


 
 
 
 
t
i
m
e
o
u
t
-
m
i
n
u
t
e
s
:
 
4
5


 
 
 
 
s
t
e
p
s
:


 
 
 
 
 
 
-
 
n
a
m
e
:
 
C
h
e
c
k
 
o
u
t
 
e
x
a
c
t
 
c
o
m
m
i
t


 
 
 
 
 
 
 
 
u
s
e
s
:
 
a
c
t
i
o
n
s
/
c
h
e
c
k
o
u
t
@
v
4


 
 
 
 
 
 
-
 
n
a
m
e
:
 
S
e
t
 
u
p
 
N
o
d
e
.
j
s


 
 
 
 
 
 
 
 
u
s
e
s
:
 
a
c
t
i
o
n
s
/
s
e
t
u
p
-
n
o
d
e
@
v
4


 
 
 
 
 
 
 
 
w
i
t
h
:


 
 
 
 
 
 
 
 
 
 
n
o
d
e
-
v
e
r
s
i
o
n
:
 
2
0


 
 
 
 
 
 
-
 
n
a
m
e
:
 
I
n
s
t
a
l
l
 
p
i
n
n
e
d
 
P
l
a
y
w
r
i
g
h
t
 
d
e
p
e
n
d
e
n
c
y


 
 
 
 
 
 
 
 
r
u
n
:
 
n
p
m
 
i
n
s
t
a
l
l
 
-
-
n
o
-
s
a
v
e
 
-
-
n
o
-
p
a
c
k
a
g
e
-
l
o
c
k
 
p
l
a
y
w
r
i
g
h
t
@
1
.
5
6
.
1


 
 
 
 
 
 
-
 
n
a
m
e
:
 
I
n
s
t
a
l
l
 
C
h
r
o
m
i
u
m


 
 
 
 
 
 
 
 
r
u
n
:
 
n
p
x
 
p
l
a
y
w
r
i
g
h
t
 
i
n
s
t
a
l
l
 
c
h
r
o
m
i
u
m


 
 
 
 
 
 
-
 
n
a
m
e
:
 
S
t
a
r
t
 
l
o
c
a
l
 
s
t
a
t
i
c
 
s
i
t
e


 
 
 
 
 
 
 
 
s
h
e
l
l
:
 
b
a
s
h


 
 
 
 
 
 
 
 
r
u
n
:
 
|


 
 
 
 
 
 
 
 
 
 
s
e
t
 
-
e
u
o
 
p
i
p
e
f
a
i
l


 
 
 
 
 
 
 
 
 
 
p
y
t
h
o
n
3
 
-
m
 
h
t
t
p
.
s
e
r
v
e
r
 
4
1
7
3
 
-
-
d
i
r
e
c
t
o
r
y
 
.
 
>
 
"
$
R
U
N
N
E
R
_
T
E
M
P
/
z
e
m
t
o
o
l
s
-
h
t
t
p
.
l
o
g
"
 
2
>
&
1
 
&


 
 
 
 
 
 
 
 
 
 
e
c
h
o
 
$
!
 
>
 
"
$
R
U
N
N
E
R
_
T
E
M
P
/
z
e
m
t
o
o
l
s
-
h
t
t
p
.
p
i
d
"


 
 
 
 
 
 
 
 
 
 
f
o
r
 
i
 
i
n
 
{
1
.
.
3
0
}
;
 
d
o


 
 
 
 
 
 
 
 
 
 
 
 
i
f
 
c
u
r
l
 
-
-
s
i
l
e
n
t
 
-
-
f
a
i
l
 
h
t
t
p
:
/
/
1
2
7
.
0
.
0
.
1
:
4
1
7
3
/
f
e
n
c
e
-
c
a
l
c
u
l
a
t
o
r
/
 
>
 
/
d
e
v
/
n
u
l
l
;
 
t
h
e
n


 
 
 
 
 
 
 
 
 
 
 
 
 
 
e
c
h
o
 
"
L
o
c
a
l
 
s
i
t
e
 
i
s
 
r
e
a
d
y
 
a
t
 
h
t
t
p
:
/
/
1
2
7
.
0
.
0
.
1
:
4
1
7
3
"


 
 
 
 
 
 
 
 
 
 
 
 
 
 
e
x
i
t
 
0


 
 
 
 
 
 
 
 
 
 
 
 
f
i


 
 
 
 
 
 
 
 
 
 
 
 
s
l
e
e
p
 
1


 
 
 
 
 
 
 
 
 
 
d
o
n
e


 
 
 
 
 
 
 
 
 
 
c
a
t
 
"
$
R
U
N
N
E
R
_
T
E
M
P
/
z
e
m
t
o
o
l
s
-
h
t
t
p
.
l
o
g
"


 
 
 
 
 
 
 
 
 
 
e
x
i
t
 
1


 
 
 
 
 
 
-
 
n
a
m
e
:
 
R
u
n
 
t
o
o
l
s
 
b
r
o
w
s
e
r
 
b
a
t
c
h
 
a
n
d
 
c
o
n
t
i
n
u
e
 
a
f
t
e
r
 
f
a
i
l
u
r
e
s
/
t
i
m
e
o
u
t
s


 
 
 
 
 
 
 
 
r
u
n
:
 
>
-


 
 
 
 
 
 
 
 
 
 
n
o
d
e
 
s
c
r
i
p
t
s
/
r
u
n
-
t
e
s
t
-
b
a
t
c
h
.
m
j
s
 
-
-
t
i
m
e
o
u
t
-
m
s
=
1
2
0
0
0
0


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
c
a
s
e
-
c
o
n
v
e
r
t
e
r
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
d
u
p
l
i
c
a
t
e
-
l
i
n
e
-
r
e
m
o
v
e
r
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
f
i
n
d
-
r
e
p
l
a
c
e
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
p
i
l
o
t
-
h
o
l
e
-
c
a
l
c
u
l
a
t
o
r
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
r
e
m
o
v
e
-
l
i
n
e
-
b
r
e
a
k
s
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
t
e
x
t
-
c
l
e
a
n
e
r
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
u
u
i
d
-
g
e
n
e
r
a
t
o
r
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
 
 
t
e
s
t
s
/
w
o
r
d
-
c
o
u
n
t
e
r
.
b
r
o
w
s
e
r
.
m
j
s


 
 
 
 
 
 
 
 
e
n
v
:


 
 
 
 
 
 
 
 
 
 
B
A
S
E
_
U
R
L
:
 
h
t
t
p
:
/
/
1
2
7
.
0
.
0
.
1
:
4
1
7
3


 
 
 
 
 
 
 
 
 
 
Z
E
M
T
O
O
L
S
_
T
E
S
T
_
R
E
P
O
R
T
_
P
A
T
H
:
 
$
{
{
 
r
u
n
n
e
r
.
t
e
m
p
 
}
}
/
z
e
m
t
o
o
l
s
-
t
e
s
t
-
r
e
p
o
r
t
.
j
s
o
n


 
 
 
 
 
 
-
 
n
a
m
e
:
 
S
a
v
e
 
b
r
o
w
s
e
r
 
f
a
i
l
u
r
e
 
r
e
p
o
r
t
 
a
n
d
 
s
e
r
v
e
r
 
l
o
g


 
 
 
 
 
 
 
 
i
f
:
 
f
a
i
l
u
r
e
(
)


 
 
 
 
 
 
 
 
u
s
e
s
:
 
a
c
t
i
o
n
s
/
u
p
l
o
a
d
-
a
r
t
i
f
a
c
t
@
v
4


 
 
 
 
 
 
 
 
w
i
t
h
:


 
 
 
 
 
 
 
 
 
 
n
a
m
e
:
 
f
o
u
n
d
a
t
i
o
n
-
b
r
o
w
s
e
r
-
t
o
o
l
s
-
f
a
i
l
u
r
e
-
$
{
{
 
g
i
t
h
u
b
.
r
u
n
_
i
d
 
}
}


 
 
 
 
 
 
 
 
 
 
p
a
t
h
:
 
|


 
 
 
 
 
 
 
 
 
 
 
 
$
{
{
 
r
u
n
n
e
r
.
t
e
m
p
 
}
}
/
z
e
m
t
o
o
l
s
-
t
e
s
t
-
r
e
p
o
r
t
.
j
s
o
n


 
 
 
 
 
 
 
 
 
 
 
 
$
{
{
 
r
u
n
n
e
r
.
t
e
m
p
 
}
}
/
z
e
m
t
o
o
l
s
-
h
t
t
p
.
l
o
g


 
 
 
 
 
 
 
 
 
 
i
f
-
n
o
-
f
i
l
e
s
-
f
o
u
n
d
:
 
w
a
r
n


 
 
 
 
 
 
 
 
 
 
r
e
t
e
n
t
i
o
n
-
d
a
y
s
:
 
5


  # Keep the historical job ID `validate` stable for branch protection.
  # It runs even if a lane fails, is skipped, or is cancelled.
  validate:
    name: validate
    if: ${{ always() }}
    needs: [static, unit, browser-setup, browser-site, browser-calculators, browser-tools]
    runs-on: ubuntu-24.04
    timeout-minutes: 3
    steps:
      - name: Require every validation lane to succeed
        env:
          STATIC_RESULT: ${{ needs.static.result }}
          UNIT_RESULT: ${{ needs.unit.result }}
          BROWSER_RESULT: ${{ needs.browser.result }}
        shell: bash
        run: |
          set -euo pipefail
          printf 'Static: %s\nUnit: %s\nBrowser: %s\n' "$STATIC_RESULT" "$UNIT_RESULT" "$BROWSER_RESULT"
          if [[ "$STATIC_RESULT" != "success" || "$UNIT_RESULT" != "success" || "$BROWSER_RESULT" != "success" ]]; then
            echo "Foundation validation blocked: one or more mandatory lanes did not succeed."
            exit 1
          fi
          echo "All mandatory Foundation validation lanes passed."

## Browser regression execution update

- CI design updated after the first full-site browser lane showed that one sequential job containing all browser suites delays feedback. The 33 existing browser tests are now grouped into three parallel lanes: 11 sitewide/navigation/accessibility checks, 14 calculator regressions, and 8 text/developer-tool checks.
- A lightweight `browser-setup` job installs the pinned Playwright/Chromium prerequisites; each independent browser lane checks out the same exact commit, starts its own isolated local server and runs the common batch runner. The final `validate` gate now requires all 3 browser lanes as well as static, unit, and browser setup.
- This gives faster fault isolation and feedback; it does not promise that GitHub runner queues are instantaneous or that external infrastructure never fails.
- The first full-browser run on the prior revision is still reported in progress by GitHub. The new split design is a later commit and has not yet been validated by Actions at this checkpoint. Do not claim browser CI green until a new exact-head run completes.

## Final gate correction — 27 Nov 2026

- A source inspection found that after splitting browser tests into three lanes, the final gate dependency list had been updated but its environment/result checks still referenced the removed single `browser` job. This is a real workflow logic defect and is being corrected so the gate reads and checks all six dependency results: static, unit, browser setup, sitewide browser, calculator browser and tools browser.
- The previous recent push-trigger runs did not create jobs (GitHub reported zero jobs). Those runs do not validate or refute this final gate logic because no workflow job executed.
- Do not activate this PR until the corrected exact head has successfully run all browser lanes and final gate.
## CI pre-job / zero-job failure diagnosis — 27 Nov 2026

- Latest branch head at this inspection: `25dd5be5866d4d70d3ba62af638c020d70446caf`; PR #137 remains draft/open.
- Current workflow-push run `45908889679` on that exact head completed with conclusion `failure`; GitHub Jobs endpoint returned `total_count: 0` and an empty `jobs` array. Earlier push runs `45908878444`, `45908882230`, `45908507097`, `45908524648`, and `45908530353` show the same zero-job pattern.
- This is a **pre-job / workflow-startup failure classification** only. The available REST run metadata and Jobs endpoint do not expose the reason or a step log. The precise cause remains UNKNOWN. Candidate classes to investigate in GitHub UI/admin diagnostics include invalid workflow file or YAML/schema validation, workflow/check-suite initialization, runner pre-job provisioning/hooks, and repository Actions policy/permissions. Do not label it as a source-test failure, hosted-runner outage, or a syntax defect without the check-suite/setup diagnostics.
- The prior older revision `da789af` did start real jobs: static validation and unit lanes succeeded; Cloudflare config + isolated preview succeeded; route checks and the Cloudflare preview's 8 browser checks succeeded; the long local Foundation browser lane remained active and was later cancelled after newer commits. These results do not validate the new split-browser revision.
- Static review corrected the parallel-lane final gate: it now checks each of `needs.static.result`, `needs.unit.result`, `needs.browser-setup.result`, `needs.browser-site.result`, `needs.browser-calculators.result`, and `needs.browser-tools.result`; no reference to the removed `needs.browser.result` remains.
- Workflow push runs still fail before job creation, so the corrected gate and parallel browser lanes have **not** executed on latest head. New code must not be described as CI-tested.
- Context7 GitHub Actions docs state invalid workflow files can generate a failed run for each new commit; docs also explain job/setup logs and runner pre-job scripts. This broadens diagnosis candidates but does not identify this repository's exact cause.
- Administration permissions remain unavailable to the connected GitHub integration: branch-protection endpoint returned 403, and repository rulesets list returned `[]`. Required `main` branch PR-review / `validate` check and `production` environment reviewers are still unverified. User must verify these in GitHub repository Settings.
- No further push/retry was issued after this check, to avoid generating additional noise without new diagnostic evidence. No source calculator/page files, main, DNS, production or Cloudflare live resources were changed.

