# Python Intermediate Lesson: Object-Oriented Programming & Custom Exceptions

Welcome to the **Intermediate** lesson on **Object-Oriented Programming & Custom Exceptions** in Python. This structured documentation is designed to take you from foundational understanding to production-quality implementation.

---

## Introduction
This lesson introduces the key concepts and architecture of **Object-Oriented Programming & Custom Exceptions** within the Python ecosystem. Understanding this is essential for building scalable applications, managing resources efficiently, and solving complex architectural problems.

---

## Theory
### Core Concepts
1. **Definition & Context**: What is Object-Oriented Programming & Custom Exceptions? How does it fit in the general runtime environment of Python?
2. **Problem Statement**: What challenges does this concept solve (e.g., resource exhaustion, scoping, maintainability, type checking)?
3. **Execution Model**: How does Python process this logic behind the scenes?

---

## Syntax
Below is the standard syntax representation for Object-Oriented Programming & Custom Exceptions in Python:

```python
class ResourceNotFoundError(Exception):
    """Raised when a requested resource is missing."""
    pass

class DataStore:
    def __init__(self):
        self._store = {}
        
    def fetch(self, key: str) -> str:
        if key not in self._store:
            raise ResourceNotFoundError(f"{key} not found")
        return self._store[key]
```

### Syntax Breakdown
- **Declaration / Directives**: Setting up the environment, scopes, or variables.
- **Context / Parameter Mapping**: Identifying inputs, structural interfaces, or keywords.
- **Return / Execution Flow**: Handling the resolution state or side-effects.

---

## Explanation
Let us analyze how this works:
1. **Compilation/Interpretation Step**: The compiler or interpreter identifies the target instructions.
2. **Memory Allocation**: Registers, stacks, or heap elements are assigned as required.
3. **Control Resolution**: Code flow moves dynamically according to parameters or execution logic.

---

## Examples
### Practical Implementation
Here is a complete, executable sample implementing Object-Oriented Programming & Custom Exceptions:

```python
class ResourceNotFoundError(Exception):
    """Raised when a requested resource is missing."""
    pass

class DataStore:
    def __init__(self):
        self._store = {}
        
    def fetch(self, key: str) -> str:
        if key not in self._store:
            raise ResourceNotFoundError(f"{key} not found")
        return self._store[key]
```

*Note: You can run this code locally by saving it to a file with a `.py` extension.*

---

## Exercises
### Practice Assignment
Implement a solution that solves the following specifications:
1. Create a function or block that processes inputs dynamically.
2. Implement proper error bounds, validations, and logs.
3. Ensure no resource leaks occur during execution.

---

## Practice Questions
1. How does the execution flow of **Object-Oriented Programming & Custom Exceptions** differ between synchronous and asynchronous contexts?
2. What are the key performance considerations (spatial/temporal complexity) when running this code?
3. How do we ensure proper error handling and prevent common memory leaks or security exceptions?

---

## Mini Project
### Scenario
Build a command-line or micro-service application utilizing **Object-Oriented Programming & Custom Exceptions** that fetches data, validates inputs, processes structures, and outputs standard logs.

#### Steps:
1. Initialize project variables or configurations.
2. Implement core helper modules utilizing the syntax detailed in this lesson.
3. Verify operations using sample testing datasets.

---

## Summary
In this lesson, we covered:
- The fundamental definitions and architectural design of **Object-Oriented Programming & Custom Exceptions**.
- Basic and advanced syntax, logic, and memory details.
- Practical exercises, mini-projects, and standard practices.

---

## References
- Official Python Documentation: Python Documentation: https://docs.python.org/3/
- CodeLab Community Wiki & Reference Guides.
