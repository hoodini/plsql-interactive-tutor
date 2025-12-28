# PL/SQL Interactive Tutor 📚

An interactive web application to learn Oracle PL/SQL the efficient way! This tool provides lessons, a visual query builder, and a code playground to help you master PL/SQL programming.

![PL/SQL Interactive Tutor](https://img.shields.io/badge/PL%2FSQL-Interactive%20Tutor-red?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## 🌟 Features

### 1. Interactive Lessons
Learn PL/SQL from beginner to advanced with structured lessons:
- **Basics** - Variables, data types, and block structure
- **Control Structures** - IF-THEN-ELSE, CASE, and loops
- **Cursors** - Process query results row by row
- **Procedures & Functions** - Create reusable code
- **Triggers** - Automate database actions
- **Exception Handling** - Handle errors gracefully
- **Packages** - Organize code professionally
- **Collections** - Work with arrays and bulk operations

### 2. Visual Query Builder
Build SQL and PL/SQL queries without memorizing syntax:
- SELECT queries with WHERE, ORDER BY, and ROWNUM
- INSERT, UPDATE, and DELETE statements
- Stored procedures and functions
- Copy generated code or test it immediately

### 3. Code Playground
Practice writing PL/SQL with:
- Syntax highlighting
- Code analysis and validation
- Line-by-line explanations
- Pre-built examples
- Practice challenges

### 4. Quick Reference
Instant access to:
- Data types
- Operators
- Control flow syntax
- Built-in functions
- Exception types
- Ready-to-use code snippets

## 🚀 Getting Started

### Option 1: Open Directly
Just open `index.html` in your web browser!

### Option 2: Use a Local Server
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

## 📖 Real-World Examples

### Example 1: Hello World
The simplest PL/SQL program:

```sql
DECLARE
    v_message VARCHAR2(100) := 'Hello, World!';
BEGIN
    DBMS_OUTPUT.PUT_LINE(v_message);
END;
/
```

**What's happening:**
1. `DECLARE` - Start the declaration section
2. `v_message` - A variable that holds text (up to 100 characters)
3. `:=` - Assignment operator (like `=` in other languages)
4. `BEGIN` - Start the executable section
5. `DBMS_OUTPUT.PUT_LINE` - Print to the console
6. `END;` - End the block
7. `/` - Execute the block

### Example 2: Calculate Employee Bonus
A practical function for business logic:

```sql
CREATE OR REPLACE FUNCTION calculate_bonus (
    p_salary      IN NUMBER,
    p_years       IN NUMBER
) RETURN NUMBER AS
    v_bonus NUMBER;
BEGIN
    -- Bonus increases with years of service
    IF p_years >= 10 THEN
        v_bonus := p_salary * 0.20;  -- 20% bonus
    ELSIF p_years >= 5 THEN
        v_bonus := p_salary * 0.15;  -- 15% bonus
    ELSIF p_years >= 2 THEN
        v_bonus := p_salary * 0.10;  -- 10% bonus
    ELSE
        v_bonus := p_salary * 0.05;  -- 5% bonus
    END IF;
    
    RETURN v_bonus;
END calculate_bonus;
/

-- Use it like this:
SELECT 
    first_name,
    salary,
    calculate_bonus(salary, 
        TRUNC(MONTHS_BETWEEN(SYSDATE, hire_date)/12)
    ) as bonus
FROM employees;
```

### Example 3: Process Orders in Bulk
High-performance data processing:

```sql
DECLARE
    TYPE t_order_ids IS TABLE OF orders.order_id%TYPE;
    TYPE t_amounts IS TABLE OF orders.amount%TYPE;
    
    l_order_ids t_order_ids;
    l_amounts   t_amounts;
BEGIN
    -- Fetch all pending orders at once (FAST!)
    SELECT order_id, amount
    BULK COLLECT INTO l_order_ids, l_amounts
    FROM orders
    WHERE status = 'PENDING';
    
    -- Process them
    FOR i IN 1..l_order_ids.COUNT LOOP
        -- Apply 10% discount for orders over $100
        IF l_amounts(i) > 100 THEN
            l_amounts(i) := l_amounts(i) * 0.90;
        END IF;
    END LOOP;
    
    -- Update all at once (FAST!)
    FORALL i IN 1..l_order_ids.COUNT
        UPDATE orders
        SET amount = l_amounts(i),
            status = 'PROCESSED'
        WHERE order_id = l_order_ids(i);
    
    COMMIT;
    DBMS_OUTPUT.PUT_LINE('Processed ' || l_order_ids.COUNT || ' orders');
END;
/
```

### Example 4: Audit Trail Trigger
Automatically track all changes:

```sql
-- Create audit table
CREATE TABLE employee_audit (
    audit_id      NUMBER GENERATED ALWAYS AS IDENTITY,
    action        VARCHAR2(10),
    employee_id   NUMBER,
    old_salary    NUMBER,
    new_salary    NUMBER,
    changed_by    VARCHAR2(100),
    changed_date  TIMESTAMP DEFAULT SYSTIMESTAMP
);

-- Create trigger
CREATE OR REPLACE TRIGGER trg_employee_audit
AFTER INSERT OR UPDATE OR DELETE ON employees
FOR EACH ROW
BEGIN
    INSERT INTO employee_audit (
        action,
        employee_id,
        old_salary,
        new_salary,
        changed_by
    ) VALUES (
        CASE 
            WHEN INSERTING THEN 'INSERT'
            WHEN UPDATING THEN 'UPDATE'
            WHEN DELETING THEN 'DELETE'
        END,
        NVL(:NEW.employee_id, :OLD.employee_id),
        :OLD.salary,
        :NEW.salary,
        USER
    );
END;
/
```

### Example 5: Employee Management Package
Professional code organization:

```sql
-- Package Specification (public interface)
CREATE OR REPLACE PACKAGE emp_mgmt AS
    -- Constants
    c_max_salary CONSTANT NUMBER := 500000;
    
    -- Procedures and functions
    PROCEDURE hire_employee(
        p_name      IN VARCHAR2,
        p_email     IN VARCHAR2,
        p_salary    IN NUMBER,
        p_dept_id   IN NUMBER,
        p_emp_id    OUT NUMBER
    );
    
    PROCEDURE terminate_employee(p_emp_id IN NUMBER);
    
    FUNCTION get_department_budget(p_dept_id IN NUMBER) RETURN NUMBER;
    
    PROCEDURE give_department_raise(
        p_dept_id   IN NUMBER,
        p_percent   IN NUMBER
    );
END emp_mgmt;
/

-- Package Body (implementation)
CREATE OR REPLACE PACKAGE BODY emp_mgmt AS
    
    -- Private helper procedure
    PROCEDURE log_action(p_action VARCHAR2, p_details VARCHAR2) AS
    BEGIN
        INSERT INTO audit_log (action, details, action_date, action_by)
        VALUES (p_action, p_details, SYSDATE, USER);
    END log_action;
    
    PROCEDURE hire_employee(
        p_name      IN VARCHAR2,
        p_email     IN VARCHAR2,
        p_salary    IN NUMBER,
        p_dept_id   IN NUMBER,
        p_emp_id    OUT NUMBER
    ) AS
    BEGIN
        IF p_salary > c_max_salary THEN
            RAISE_APPLICATION_ERROR(-20001, 'Salary exceeds maximum');
        END IF;
        
        INSERT INTO employees (first_name, email, salary, department_id, hire_date)
        VALUES (p_name, LOWER(p_email), p_salary, p_dept_id, SYSDATE)
        RETURNING employee_id INTO p_emp_id;
        
        log_action('HIRE', 'Hired ' || p_name || ' (ID: ' || p_emp_id || ')');
        COMMIT;
    END hire_employee;
    
    PROCEDURE terminate_employee(p_emp_id IN NUMBER) AS
        v_name VARCHAR2(100);
    BEGIN
        SELECT first_name INTO v_name
        FROM employees WHERE employee_id = p_emp_id;
        
        UPDATE employees
        SET termination_date = SYSDATE,
            status = 'TERMINATED'
        WHERE employee_id = p_emp_id;
        
        log_action('TERMINATE', 'Terminated ' || v_name);
        COMMIT;
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            RAISE_APPLICATION_ERROR(-20002, 'Employee not found');
    END terminate_employee;
    
    FUNCTION get_department_budget(p_dept_id IN NUMBER) RETURN NUMBER AS
        v_budget NUMBER;
    BEGIN
        SELECT SUM(salary) INTO v_budget
        FROM employees
        WHERE department_id = p_dept_id
        AND status = 'ACTIVE';
        
        RETURN NVL(v_budget, 0);
    END get_department_budget;
    
    PROCEDURE give_department_raise(
        p_dept_id IN NUMBER,
        p_percent IN NUMBER
    ) AS
        v_count NUMBER;
    BEGIN
        UPDATE employees
        SET salary = LEAST(salary * (1 + p_percent/100), c_max_salary)
        WHERE department_id = p_dept_id
        AND status = 'ACTIVE';
        
        v_count := SQL%ROWCOUNT;
        log_action('RAISE', 'Gave ' || p_percent || '% raise to ' || v_count || ' employees');
        COMMIT;
    END give_department_raise;
    
END emp_mgmt;
/

-- Usage:
DECLARE
    v_new_emp_id NUMBER;
BEGIN
    emp_mgmt.hire_employee('John Smith', 'john@company.com', 50000, 10, v_new_emp_id);
    DBMS_OUTPUT.PUT_LINE('New employee ID: ' || v_new_emp_id);
    
    DBMS_OUTPUT.PUT_LINE('Dept 10 budget: $' || emp_mgmt.get_department_budget(10));
    
    emp_mgmt.give_department_raise(10, 5);
END;
/
```

## 🎯 Learning Path

### Week 1: Foundations
1. PL/SQL block structure (DECLARE, BEGIN, END)
2. Variables and data types
3. Basic SELECT INTO
4. IF-THEN-ELSE statements

### Week 2: Loops and Cursors
1. FOR loops and WHILE loops
2. Implicit cursors
3. Explicit cursors
4. Cursor FOR loops

### Week 3: Procedures and Functions
1. Creating procedures
2. Parameters (IN, OUT, IN OUT)
3. Creating functions
4. Using functions in SQL

### Week 4: Error Handling
1. Predefined exceptions
2. User-defined exceptions
3. RAISE_APPLICATION_ERROR
4. SQLCODE and SQLERRM

### Week 5: Advanced Topics
1. Triggers
2. Packages
3. Collections (associative arrays, nested tables)
4. BULK COLLECT and FORALL

## 💡 Tips for Efficient PL/SQL

1. **Use %TYPE and %ROWTYPE** - Your code adapts when columns change
2. **Use cursor FOR loops** - Cleaner than OPEN/FETCH/CLOSE
3. **Use BULK COLLECT** - 10-100x faster than row-by-row
4. **Always handle exceptions** - Silent failures are dangerous
5. **Put code in packages** - Better organization and performance
6. **Use meaningful names** - `v_` for variables, `p_` for parameters, `c_` for constants

## 📁 Project Structure

```
plsql-interactive-tutor/
├── index.html      # Main HTML file
├── styles.css      # All styling
├── app.js          # Main application logic
├── lessons.js      # Lesson content
└── README.md       # This file
```

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Add new lessons
- Improve the query builder
- Add more examples
- Fix bugs
- Improve the UI

## 📜 License

MIT License - feel free to use this for learning and teaching!

## 🙏 Acknowledgments

- Oracle documentation
- The PL/SQL community
- All learners who want to master database programming

---

**Happy Learning!** 🎓

Start with the basics, practice in the playground, and soon you'll be writing efficient PL/SQL code like a pro!
