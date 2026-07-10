---
description: Test-Driven Development workflow with TPP transformations
---

# SKILL: Test-Driven Development (TDD)

## Overview

This skill implements the complete TDD cycle with Transformation Priority Premise (TPP) for the GREEN step. It ensures disciplined development through testing, simplicity, and continuous refactoring.

## Inputs

- **Feature description**: What needs to be built
- **Acceptance criteria**: How to know it's done
- **Examples/test cases**: Concrete scenarios to implement

## Preconditions

- [ ] Feature requirements are clear and unambiguous
- [ ] Acceptance criteria are defined
- [ ] At least 3 test cases are identified (simple → complex)
- [ ] Test cases are ordered from simplest to most complex
- [ ] Technical Lead has validated the approach
- [ ] Development environment is ready (tests can run)

## Steps

### 0. 🤔 REASON Phase

**Input**: Feature description + acceptance criteria

**Actions**:
1. Ask clarifying questions to Technical Lead if requirements are ambiguous
2. Reason about the problem and identify all cases
3. Create a list of test cases ordered from simple to complex:
   - First: Happy path (simplest, most common)
   - Then: Alternative cases
   - Finally: Edge cases and exceptions
4. Write test cases as TODO comments in test file
5. Validate list with Technical Lead

**Output**: 
- Ordered list of test cases in test file (as TODO comments)
- Confirmation from Technical Lead

**Success Condition**: 
- Test list is clear and ordered correctly
- Technical Lead has approved the approach

**Failure Condition**: 
- Requirements are still ambiguous
- Test cases are not properly ordered
- Technical Lead requests changes

---

### 1. 🔴 RED Phase

**Input**: Next test case from the list (simplest first)

**Actions**:
1. Take the first incomplete test case from the list
2. Ask: "What test do I write for this case?"
3. Write the test → **Doesn't compile** (function/class doesn't exist)
4. Write **minimum code** to make it compile (empty function, return null, etc.)
5. Run the test → **Fails** (incorrect behavior)
6. Verify the test fails for the right reason

**Output**: 
- Failing test that compiles
- Minimum stub code

**Success Condition**: 
- Test doesn't compile initially
- After stub code, test compiles but fails
- Test fails for the expected reason (not a different reason)

**Failure Condition**: 
- Test passes immediately (implementation already exists)
- Test fails for wrong reason (indicates test is incorrect)
- Code is not minimal (added unnecessary implementation)

---

### 2. 🟢 GREEN Phase

**Input**: Failing test + minimum stub code

**Actions**:
1. Analyze the failing test
2. Follow **TPP (Transformation Priority Premise)** to choose simplest transformation:
   1. {} → nil: Return null
   2. nil → constant: Return literal value
   3. constant → constant+: More complex literal
   4. constant → scalar: Use variable
   5. statement → statements: Add lines without conditionals
   6. unconditional → if: Introduce conditional
   7. scalar → array: Collection
   8. array → container: Container
   9. statement → recursion: Recursion
   10. if → while: Loop
   11. expression → function: Function call
   12. variable → assignment: Mutation
3. Implement the simplest transformation that makes test pass
4. Run the test → **Passes**
5. Verify no other tests broke

**Output**: 
- Passing test
- Minimum implementation code

**Success Condition**: 
- Test passes
- All other tests still pass
- Implementation is as simple as possible

**Failure Condition**: 
- Test still fails
- Other tests broke
- Implementation is more complex than necessary

---

### 3. 🔵 REFACTOR Phase

**Input**: Passing test + implementation

**Actions**:
1. Ask: "Can I simplify this?"
2. Check for duplication (Rule of Three: wait until 3 times before abstracting)
3. Check variable names are clear and expressive
4. Check function does one thing (SRP)
5. Apply design rules:
   - design-naming.mdc
   - design-functions.mdc
   - design-classes-modules.mdc
6. Refactor while keeping tests green
7. Run tests after each refactoring step

**Output**: 
- Refactored code
- All tests still passing

**Success Condition**: 
- Code is cleaner and more expressive
- All tests still pass
- No duplication introduced

**Failure Condition**: 
- Tests fail after refactoring
- Code is less clear than before
- Introduced unnecessary complexity

---

### 4. 🔄 RE-EVALUATE Phase

**Input**: Completed test case + refactored code

**Actions**:
1. Mark completed test case in TODO list
2. Review remaining test cases
3. Ask: "Is the next case still the simplest step?"
4. Reorder if necessary
5. Return to step 1 with next simplest case

**Output**: 
- Updated TODO list
- Next test case identified

**Success Condition**: 
- Test list is updated
- Next case is identified and is the simplest remaining

**Failure Condition**: 
- Test list is not updated
- Next case is not the simplest

---

## Procedural Verification

After completing all test cases:

1. **Compile**: `npm run compile` → No errors
2. **Lint**: `npm run lint` → No errors
3. **Test**: `npm run test` → All pass
4. **Integration**: `npm run test:integration` → All pass (if applicable)
5. **Full Validation**: `npm run validate` → All checks pass

**Blocking Conditions**:
- Compilation errors → Fix before continuing
- Lint errors → Fix or consult Tech Lead
- Test failures → Fix implementation
- Integration test failures → Fix or consult Tech Lead

---

## Failure Conditions

Stop and consult Technical Lead if:
- Requirements become ambiguous during implementation
- Test cases need to be reordered significantly
- Architectural decision needed
- Design pattern question arises
- Lint rule conflicts with design
- Multiple tests fail unexpectedly

---

## Human Intervention Points

1. **Before starting**: Validate requirements and test cases
2. **During REASON**: Clarify ambiguous requirements
3. **During RED**: Confirm test is correct if it fails for unexpected reason
4. **During GREEN**: Consult if implementation needs architectural decision
5. **During REFACTOR**: Ask before major refactoring
6. **During RE-EVALUATE**: Validate if test order changes significantly
7. **After completion**: Validate feature meets acceptance criteria

---

## Evidence Required

Before declaring completion:
- [ ] All test cases from TODO list are implemented
- [ ] All tests pass (unit, integration, e2e)
- [ ] Compilation succeeds
- [ ] Linting passes
- [ ] No console errors or warnings
- [ ] Feature works as specified
- [ ] Code follows all design standards
- [ ] No commented-out code
- [ ] No TODO comments (except in next feature's test list)
