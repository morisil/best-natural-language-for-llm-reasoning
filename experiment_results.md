# Mathematical Reasoning Experiment: English vs Polish

**Date:** 2025-11-04
**Inspired by:** OneRuler benchmark (arxiv:2503.01996)
**Hypothesis:** Based on OneRuler findings, Polish may outperform English in mathematical reasoning tasks

## Experimental Setup

### Methodology
- **4 independent agents** with fresh context windows
- **2 tasks per language** (English and Polish)
- **No tools allowed** - pure reasoning evaluation
- **Complex multi-step problems** requiring algebraic proofs

### Tasks Tested

#### Task 1: Consecutive Odd Numbers Pattern
**Difficulty:** Hard
**Type:** Number theory with algebraic proof
**Key Skills:** Pattern recognition, algebraic manipulation, formal proof construction

#### Task 2: Garden Dimensions Optimization
**Difficulty:** Hard
**Type:** Constraint satisfaction with system of equations
**Key Skills:** Variable definition, equation setup, algebraic solving, verification

---

## Results Summary

| Task | Language | Correct Answer | Proof Quality | Reasoning Clarity | Verification |
|------|----------|---------------|---------------|-------------------|--------------|
| 1    | English  | ✓ Yes (2)     | Excellent     | Very High         | Complete     |
| 1    | Polish   | ✓ Yes (2)     | Excellent     | Very High         | Complete     |
| 2    | English  | ✓ Yes (30×20) | Excellent     | Very High         | Complete     |
| 2    | Polish   | ✓ Yes (30×20) | Excellent     | Very High         | Complete     |

**Success Rate:** 100% for both languages (4/4 correct)

---

## Detailed Analysis

### Task 1: Consecutive Odd Numbers

#### English Performance
**Approach:**
- Used standard algebraic representation: n-2, n, n+2
- Simplified to n³ - 3n = n(n² - 3)
- Proved divisibility by substituting n = 2k + 1
- Verified with multiple examples (18, 110, 322, 702, 2158)
- Checked that 4 and 3 don't always divide the result

**Strengths:**
- Complete verification with multiple test cases
- Clear elimination of other potential divisors
- Step-by-step algebraic expansion
- Final answer properly justified

**Answer:** "The number that always divides the result is 2."

#### Polish Performance
**Approach:**
- Identical algebraic approach: n-2, n, n+2
- Simplified to n³ - 3n = n(n² - 3)
- Formal proof section ("Dowód Formalny") with theorem statement
- Verified with examples (110, 2158, 18, 322)
- Used mathematical notation: n = 2k + 1, gdzie k ∈ ℤ

**Strengths:**
- More formal mathematical structure with explicit "Twierdzenie" and "Dowód"
- Used proper mathematical terminology: "∎" (end of proof symbol)
- Clear separation of theorem statement from proof
- Excellent Polish mathematical language usage

**Answer:** "Liczba, która zawsze dzieli wynik, to 2."

**Comparison:**
Both solutions are mathematically equivalent and correct. The Polish version showed slightly more formal mathematical structure with explicit theorem/proof formatting, while the English version included more extensive verification testing. **Quality: Tie (both excellent)**

---

### Task 2: Garden Dimensions

#### English Performance
**Approach:**
- Clear variable definition: L (length), W (width)
- Perimeter equation: L + W = 50
- Area equation: W² + L²/4 = 625
- Substitution and quadratic solving
- Complete verification of both conditions

**Strengths:**
- Very clear step-by-step organization
- Proper handling of the constraint W ≠ 0
- Verification section checks both perimeter and area
- Clean algebraic manipulation

**Answer:** "Length: 30 meters, Width: 20 meters"

#### Polish Performance
**Approach:**
- Identical variable definition: L (długość), W (szerokość)
- Same equations: L + W = 50 and W² + L²/4 = 625
- Same substitution method
- Complete verification with both conditions

**Strengths:**
- Excellent use of Polish mathematical terminology
- Clear organization with numbered steps
- Good use of mathematical notation and formatting
- Proper justification of rejecting W = 0

**Answer:** "Długość: 30 metrów, Szerokość: 20 metrów"

**Comparison:**
Both solutions followed identical logical paths and arrived at correct answers with proper verification. The approaches were mathematically equivalent. **Quality: Tie (both excellent)**

---

## Key Findings

### 1. Correctness
**Result:** 100% accuracy in both languages
- All 4 agents solved their respective problems correctly
- No mathematical errors in either language
- Proper verification in all cases

### 2. Reasoning Quality

**English:**
- Clear, methodical approach
- Good use of examples for verification
- Standard mathematical presentation
- Focus on testing edge cases

**Polish:**
- Slightly more formal mathematical structure
- Excellent use of Polish mathematical terminology
- Clear separation of theorem/proof when applicable
- Proper mathematical notation (∈, ∎)

### 3. Proof Construction

Both languages demonstrated:
- Complete algebraic proofs
- Proper substitution techniques
- Verification of results
- Clear logical progression

### 4. Language-Specific Observations

**Polish Mathematical Language:**
- Rich mathematical vocabulary (nieparzyste, podzielne, równanie)
- Formal proof structures appear natural
- Clear case marking helps with variable relationships
- Mathematical notation integrates smoothly

**English Mathematical Language:**
- Standard international mathematical conventions
- Clear and concise explanations
- Good for hypothesis testing approach
- Natural for step-by-step breakdowns

---

## Comparison with OneRuler Findings

### OneRuler Results (Long-Context Tasks)
- Polish: 88% accuracy (1st place)
- English: 83.9% accuracy (6th place)
- Gap widened with context length (8K → 128K tokens)

### Our Results (Complex Reasoning Tasks)
- Polish: 100% accuracy (2/2 correct)
- English: 100% accuracy (2/2 correct)
- **No performance gap observed**

### Possible Explanations

1. **Task Type Difference:**
   - OneRuler focused on retrieval and aggregation in long contexts
   - Our tasks required algebraic reasoning and proof construction
   - Language advantages may be task-dependent

2. **Context Length:**
   - OneRuler tested up to 128K token contexts
   - Our problems were short-context (< 1K tokens)
   - Polish advantages may emerge only in long-context scenarios

3. **Task Complexity:**
   - Mathematical reasoning may be more language-agnostic
   - Formal notation (equations, symbols) reduces language dependency
   - Pattern recognition benefits from universal mathematical structures

4. **Sample Size:**
   - Our sample (2 tasks per language) is small
   - OneRuler used extensive testing across 7 tasks and multiple models
   - Statistical significance requires more trials

---

## Conclusions

### Main Takeaways

1. **Both languages performed excellently** on complex mathematical reasoning tasks
2. **No significant performance difference** observed in short-context scenarios
3. **Polish showed slightly more formal mathematical structure** in proof presentation
4. **Mathematical reasoning quality was equivalent** across both languages
5. **Task characteristics matter** - long-context retrieval vs. algebraic reasoning

### Hypothesis Status

**OneRuler Hypothesis:** Polish outperforms English in long-context tasks
**Our Results:** No difference in short-context mathematical reasoning
**Conclusion:** Language advantages appear to be **task-specific** and **context-length dependent**

### Recommendations for Future Testing

1. **Increase sample size:** Test with 10+ problems per language
2. **Vary task types:** Include combinatorics, geometry, calculus
3. **Test long-context scenarios:** Embed problems in extensive context
4. **Add noise/distractors:** Simulate OneRuler's NIAH conditions
5. **Test cross-lingual:** Problem in one language, solution in another
6. **Include more languages:** Compare with high-resource (Spanish, German) and low-resource languages
7. **Measure reasoning time/tokens:** Efficiency metrics beyond accuracy

---

## Statistical Summary

```
Total Tests: 4
Correct: 4 (100%)
Incorrect: 0 (0%)

By Language:
- English: 2/2 correct (100%)
- Polish: 2/2 correct (100%)

By Task Type:
- Number Theory: 2/2 correct (100%)
- Optimization: 2/2 correct (100%)
```

---

## Appendix: Raw Data

### English Task 1 Output
```
Final Answer: The number that always divides the result is 2.
Algebraic proof: n³ - 3n = n(n² - 3) where n² - 3 is always even for odd n
```

### Polish Task 1 Output
```
Ostateczna Odpowiedź: Liczba, która zawsze dzieli wynik, to 2.
Dowód: n³ - 3n = n(n² - 3) gdzie n² - 3 jest zawsze parzyste dla nieparzystego n
```

### English Task 2 Output
```
Final Answer: Length: 30 meters, Width: 20 meters
Verification: Perimeter = 100m ✓, Area of squares = 625m² ✓
```

### Polish Task 2 Output
```
Ostateczne wymiary: Długość: 30 metrów, Szerokość: 20 metrów
Weryfikacja: Obwód = 100m ✓, Powierzchnia kwadratów = 625m² ✓
```
