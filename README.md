# Software Engineering (Design) – Exam Solutions with Mark Distribution

**Student ID:** IT24061  
**Assigned Work Of:** IT24046  

**Course Title:** Software Engineering and Project Management  
**Course Code:** ICT3106  
**Topic:** Software Design, Architecture, Design Patterns, UI Design  
**Full Marks:** 40 | **Time:** 1 hour  
**Source of questions:** https://github.com/Bappi360/SoftwareEngg-Design-OBE-Exam  
**Source of answers:** lecture slides `4-SoftEng-Design` (slide numbers are given beside each answer)

Points marked with † are standard explanations that are not stated word for word on the slides.

## Mark Distribution

| Part | Questions | Marks each | Total |
|------|-----------|:----------:|:-----:|
| A – Short questions | 1–10 | 1 | 10 |
| B – Brief answers | 11–15 | 2 | 10 |
| C – Descriptive | 16–19 | 5 | 20 |
| **Total** | | | **40** |

The mapping of every question to a Course Outcome (CO) and a Bloom level is given in the last section.

---

## Part A: Short questions (1 × 10 = 10)

| No | Question | Answer | Slide |
|----|----------|--------|:-----:|
| 1 | Define software design. | Software design is a problem-solving process; in software, the input of the design process is the requirements. | 4 |
| 2 | Which phase describes how software is organized into components? | **Architectural design** (also called high-level or top-level design). Detailed design describes the desired behavior of the components. | 6 |
| 3 | Coupling is a measure of the \_\_\_\_\_\_ among components. | **Interdependence** | 12 |
| 4 | Which metric counts the number of classes used by a class? | **CBO** (Coupling Between Object classes) | 17 |
| 5 | Name two architectural styles. | Any two of: layered, event-based, Model–View–Controller (MVC), blackboard/repository, pipes and filters. | 35–39 |
| 6 | In MVC, which component shows the model in the UI? | The **View** | 37 |
| 7 | Which GoF pattern makes sure a class has only one instance? | **Singleton** | 131 |
| 8 | Which pattern defines a family of algorithms and makes them interchangeable? | **Strategy** | 48 |
| 9 | Data Mapper is also known as which other pattern(s)? | **Repository** and **Data Access Object (DAO)** | 90 |
| 10 | Name one basic UI design principle. | Any one of: learnability, user familiarity, consistency, minimal surprise, recoverability, user guidance, user diversity. | 149–150 |

**Marking:** 1 mark for each correct answer, 0 for a wrong or blank answer.

---

## Part B: Brief answers (2 × 5 = 10)

### Q11. What is cohesion? Why do we want high cohesion? `[2]`

- **Cohesion (1 mark):** Cohesion is a measure of the strength of association of the elements within a component. *(slide 13)*
- **Why high cohesion (1 mark):** The goal of a good split is to place different functionalities and responsibilities in different components *(slide 10)*. A highly cohesive component keeps related elements together and has one focused responsibility, so it is easier to understand, change and reuse.†

### Q12. Why should we record the reason behind design decisions? `[2]`

- **(1 mark)** The output of the design process is a set of models and artifacts that record the major decisions taken, along with an explanation of the rationale for each nontrivial decision. *(slide 8)*
- **(1 mark)** Recording the rationale enhances the long-term maintainability of the software product. *(slide 8)* Later developers can then understand why a decision was made before they change it.†

### Q13. What is the difference between Page Controller and Front Controller? `[2]`

| | Page Controller | Front Controller |
|---|---|---|
| Handles | A request for a specific page or action on a web site; one controller module for each page or action | All requests for a web site through one controller |
| Structure | Controllers tie in to each action, such as clicking a link or a button | Two parts: a Web handler and a command hierarchy; the handler decides the action and delegates it to a command |
| Best when | Navigation logic is simple | Navigation logic is more complex |

**Marking:** 1 mark for describing Page Controller, 1 mark for describing Front Controller. *(slides 105–106)*

### Q14. State the intent of the Façade pattern. `[2]`

- **Intent (1 mark):** Provide a unified interface to a set of interfaces in a subsystem. *(slide 71)*
- **Meaning (1 mark):** Façade defines a higher-level interface that makes the subsystem easier to use; it shields clients from the subsystem components, reducing the number of objects clients deal with. *(slides 71, 75)*

### Q15. Name two UI interaction styles and describe each in one line. `[2]`

Any two of the following, 1 mark each for the name with its one-line description *(slides 152–153)*:

- **Question-answer:** The interaction is restricted to a single question-answer exchange between the user and the software.
- **Direct manipulation:** Users interact with objects on the screen, often with a pointing device, which manipulates an object and invokes actions on it.
- **Menu selection:** The user selects a command from a menu list of commands.
- **Form fill-in:** The user fills in the fields of a form and uses action buttons to initiate an action.
- **Command language:** The user issues a command and provides related parameters to direct the software what to do.
- **Natural language:** The user issues a command in natural language, which is parsed and translated into software commands.

---

## Part C: Descriptive (5 × 4 = 20)

### Q16. Explain low coupling and high cohesion with an example. Name one metric for each. `[5]`

**Low coupling (1 mark).** Coupling is a measure of the interdependence among components. *(slide 12)* In a good design, components depend on each other as little as possible, so a change in one component spreads less to the others.†

**High cohesion (1 mark).** Cohesion is a measure of the strength of association of the elements within a component. *(slide 13)* In a good design, the elements of a component belong together and serve one purpose.†

**Metrics (1 mark).**

- Coupling: **CBO**, the number of classes used by a class (inheritance is typically not counted). *(slide 17)*
- Cohesion: **LCOM2** = 1 − Σ(mai)/(m·a), where m is the number of methods, a the number of attributes and mai the number of methods that use attribute ai. The smaller the value, the better. *(slide 23)* The original **LCOM** is also accepted: LCOM = |P| − |Q| if |P| > |Q|, otherwise 0, where P is the set of method pairs that share no attributes and Q the set of method pairs that share at least one. *(slide 20)*

**Example (2 marks).**

- *Low coupling:* a `Controller` class that uses only a `Bell` and a `Light` object. It depends on just two other classes, so CBO(Controller) = 2. *(slides 18–19)*
- *High cohesion:* a `Rectangle` class with attributes x, y, width and height and three methods: the constructor, `draw()` and `calculateArea()`. So m = 3 and a = 4. The attributes x and y are used by 2 methods each, and width and height by 3 methods each, so Σmai = 2 + 2 + 3 + 3 = 10 and LCOM2 = 1 − 10/12 = 1/6 ≈ 0.17. The value is close to 0, which means high cohesion. *(slides 24–26)*

### Q17. Explain the MVC style. What does each part do, and what are the benefits? `[5]`

**Idea.** MVC splits user interface interaction into three distinct roles. *(slide 104)*

**Roles (3 marks).**

| Part | Role |
|------|------|
| **Model** | Represents some information about the domain. |
| **View** | Represents the display of the model in the UI. |
| **Controller** | Takes user input, manipulates the model, and causes the view to update appropriately. |

In this way the UI is a combination of the view and the controller. *(slides 37, 104)*

**Benefits (2 marks).**

- The separation of presentation and model is described in the lecture as one of the most important design principles in software; it should be skipped only in very simple systems where the model has no real behavior. *(slide 104)*
- The presentation can be changed without touching the model, and several views can show the same model.†

### Q18. Explain the Strategy pattern: its intent, structure and benefits. `[5]`

**Intent (1 mark).** Define a family of algorithms, encapsulate each one, and make them interchangeable. Strategy lets the algorithm vary independently from the clients that use it. *(slide 48)*

**Structure (2 marks).** *(slide 50)*

- **Strategy** (e.g. `RouteStrategy`) declares an interface common to all supported algorithms.
- **ConcreteStrategy** (e.g. `WalkingStrategy`, `CarStrategy`) implements the algorithm using the Strategy interface.
- **Context** (e.g. `Navigator`) is configured with a ConcreteStrategy object, keeps a reference to a Strategy object and uses the Strategy interface to call the algorithm.

**Benefits (2 marks, 1 mark for each benefit, maximum two).** *(slide 51)*

- Isolates the Context from the implementation details of an algorithm.
- New strategies can be added without changing the Context.
- Avoids complex conditionals that realize the alternative algorithms inside the Context.
- Algorithms used inside a Context object can be swapped at runtime.

*(Liabilities, not required: a common interface for different algorithms may not be easy to specify, and strategies increase the number of objects.)*

### Q19. Two-part question `[5]`

**(a) Explain the Data Mapper pattern. Why does it keep objects and the database independent? `[3]`**

- **What it is (1 mark):** A set of mappers moves data between objects and a database while keeping them independent of each other and of the mapper itself. It is also known as Repository or Data Access Object (DAO). *(slides 89–90)*
- **Responsibility (1 mark):** The Data Mapper is a layer of software that separates the in-memory objects from the database. Its responsibility is to transfer data between the two and to isolate them from each other. *(slide 90)*
- **Why independent (1 mark):** With Data Mapper, the in-memory objects do not even need to know that a database is present. *(slide 90)* So the domain model can change without depending on database details, and the database can change without rewriting the domain objects.† Data Mapper fits well with the Domain Model pattern. *(slide 90)*

**(b) Explain any two UI design principles. `[2]`**

Any two of the following, 1 mark each *(slides 149–150)*:

- **Learnability:** The software should be easy to learn so that the user can start working rapidly.
- **User familiarity:** The interface should use terms and concepts drawn from the experience of the people who will use the software.
- **Consistency:** Comparable operations should be activated in the same way.
- **Minimal surprise:** The behavior of the software should not surprise users.
- **Recoverability:** The interface should provide mechanisms allowing users to recover from errors.
- **User guidance:** The interface should give meaningful feedback when errors occur and provide context-related help.
- **User diversity:** The interface should provide appropriate interaction mechanisms for diverse users and for users with different capabilities (blind, poor eyesight, deaf, colorblind, etc.).

---

## Mapping of Questions to Course Outcomes (CO) and Bloom Level

The source question paper lists five Course Outcomes but does not map each question to one. The mapping below is proposed, based on the CO text in the source paper.

### Course Outcomes (from the source question paper)

| CO | Course Outcome |
|----|----------------|
| CO1 | Explain basic software design concepts (modularity, coupling, cohesion) and design metrics. |
| CO2 | Describe software architecture and architectural styles such as MVC. |
| CO3 | Explain the intent, structure and benefits of GoF design patterns. |
| CO4 | Describe enterprise application patterns (Domain Model, Data Mapper, ORM, Page/Front Controller). |
| CO5 | Explain UI design principles and interaction styles. |

### Question mapping

| Question | Topic | Marks | Bloom | CO |
|----------|-------|:-----:|:-----:|:--:|
| Q1 | Definition of software design | 1 | C1 | CO1 |
| Q2 | Architectural vs detailed design | 1 | C1 | CO1 |
| Q3 | Coupling | 1 | C1 | CO1 |
| Q4 | CBO metric | 1 | C1 | CO1 |
| Q5 | Architectural styles | 1 | C1 | CO2 |
| Q6 | MVC view | 1 | C1 | CO2 |
| Q7 | Singleton | 1 | C1 | CO3 |
| Q8 | Strategy | 1 | C1 | CO3 |
| Q9 | Data Mapper (other names) | 1 | C1 | CO4 |
| Q10 | UI design principle | 1 | C1 | CO5 |
| Q11 | Cohesion | 2 | C2 | CO1 |
| Q12 | Recording design rationale | 2 | C2 | CO1 |
| Q13 | Page Controller vs Front Controller | 2 | C2 | CO4 |
| Q14 | Façade intent | 2 | C1 | CO3 |
| Q15 | UI interaction styles | 2 | C2 | CO5 |
| Q16 | Coupling, cohesion and metrics | 5 | C2 | CO1 |
| Q17 | MVC | 5 | C2 | CO2 |
| Q18 | Strategy | 5 | C2 | CO3 |
| Q19(a) | Data Mapper | 3 | C2 | CO4 |
| Q19(b) | UI design principles | 2 | C2 | CO5 |
| **Total** | | **40** | | |

### Marks per CO

| CO | Questions | Marks |
|----|-----------|:-----:|
| CO1 | Q1–Q4, Q11, Q12, Q16 | 13 |
| CO2 | Q5, Q6, Q17 | 7 |
| CO3 | Q7, Q8, Q14, Q18 | 9 |
| CO4 | Q9, Q13, Q19(a) | 6 |
| CO5 | Q10, Q15, Q19(b) | 5 |
| **Total** | | **40** |

### Marks per Bloom level

| Level | Marks | Percentage |
|-------|:-----:|:----------:|
| C1 – Knowledge | 12 | 30% |
| C2 – Understanding | 28 | 70% |
| **Total** | **40** | **100%** |
