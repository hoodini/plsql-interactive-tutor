// ===== Lesson Content =====
const lessons = {
    basics: `
        <h2>PL/SQL Basics</h2>
        <p>PL/SQL (Procedural Language/SQL) is Oracle's procedural extension to SQL. It combines the power of SQL with procedural programming constructs.</p>
        
        <h3>The Basic Structure</h3>
        <p>Every PL/SQL block has three sections:</p>
        <ul>
            <li><strong>DECLARE</strong> (optional) - Define variables and constants</li>
            <li><strong>BEGIN</strong> (required) - Your executable code goes here</li>
            <li><strong>EXCEPTION</strong> (optional) - Handle errors</li>
            <li><strong>END;</strong> (required) - Marks the end of the block</li>
        </ul>
        
        <div class="example-box">
            <h4>📝 Example: Hello World</h4>
            <pre><code>DECLARE
    v_message VARCHAR2(50) := 'Hello, World!';
BEGIN
    DBMS_OUTPUT.PUT_LINE(v_message);
END;
/</code></pre>
            <p><strong>What it does:</strong></p>
            <ul>
                <li>Declares a variable <code>v_message</code> that can hold up to 50 characters</li>
                <li>Assigns the text 'Hello, World!' to it using <code>:=</code></li>
                <li>Prints the message using <code>DBMS_OUTPUT.PUT_LINE</code></li>
            </ul>
        </div>
        
        <h3>Variables and Data Types</h3>
        <p>Variables store data that your program uses. Always declare them in the DECLARE section.</p>
        
        <div class="example-box">
            <h4>📝 Common Data Types</h4>
            <pre><code>DECLARE
    -- Text/String types
    v_name       VARCHAR2(100) := 'John Smith';
    v_char       CHAR(10) := 'Fixed     ';  -- Fixed length
    
    -- Numeric types
    v_age        NUMBER := 30;
    v_salary     NUMBER(10,2) := 50000.00;  -- 10 digits, 2 decimal
    v_count      INTEGER := 0;
    
    -- Date and Boolean
    v_hire_date  DATE := SYSDATE;
    v_is_active  BOOLEAN := TRUE;
    
    -- Anchored types (recommended!)
    v_emp_name   employees.first_name%TYPE;  -- Same type as column
    v_emp_row    employees%ROWTYPE;          -- Same as entire row
BEGIN
    NULL;  -- Placeholder for code
END;
/</code></pre>
        </div>
        
        <div class="tip-box">
            Use <code>%TYPE</code> and <code>%ROWTYPE</code> when working with database columns. If the column type changes, your code automatically adapts!
        </div>
        
        <h3>Constants</h3>
        <p>Use <code>CONSTANT</code> keyword for values that should never change:</p>
        
        <div class="example-box">
            <h4>📝 Declaring Constants</h4>
            <pre><code>DECLARE
    c_tax_rate    CONSTANT NUMBER := 0.08;
    c_company     CONSTANT VARCHAR2(50) := 'Acme Corp';
    c_max_salary  CONSTANT NUMBER := 999999;
BEGIN
    -- c_tax_rate := 0.10;  -- This would cause an error!
    DBMS_OUTPUT.PUT_LINE('Tax Rate: ' || (c_tax_rate * 100) || '%');
END;
/</code></pre>
        </div>
        
        <h3>NULL Values</h3>
        <p>NULL means "no value" or "unknown". It's different from zero or empty string!</p>
        
        <div class="example-box">
            <h4>📝 Working with NULL</h4>
            <pre><code>DECLARE
    v_value NUMBER;  -- Defaults to NULL
BEGIN
    IF v_value IS NULL THEN
        DBMS_OUTPUT.PUT_LINE('Value is NULL');
    END IF;
    
    -- Use NVL to provide a default
    DBMS_OUTPUT.PUT_LINE('Value: ' || NVL(v_value, 0));
END;
/</code></pre>
        </div>
        
        <button class="btn btn-primary try-it-btn" onclick="closeModal(); document.getElementById('code-editor').value = examples.variables; showSection('playground');">
            Try it in Playground →
        </button>
    `,
    
    control: `
        <h2>Control Structures</h2>
        <p>Control structures let you make decisions and repeat actions in your code.</p>
        
        <h3>IF-THEN-ELSE</h3>
        <p>Use IF statements to execute code based on conditions:</p>
        
        <div class="example-box">
            <h4>📝 Simple IF Statement</h4>
            <pre><code>DECLARE
    v_age NUMBER := 25;
BEGIN
    IF v_age >= 18 THEN
        DBMS_OUTPUT.PUT_LINE('You are an adult');
    END IF;
END;
/</code></pre>
        </div>
        
        <div class="example-box">
            <h4>📝 IF-ELSE Statement</h4>
            <pre><code>DECLARE
    v_temperature NUMBER := 75;
BEGIN
    IF v_temperature > 80 THEN
        DBMS_OUTPUT.PUT_LINE('It is hot!');
    ELSE
        DBMS_OUTPUT.PUT_LINE('It is comfortable');
    END IF;
END;
/</code></pre>
        </div>
        
        <div class="example-box">
            <h4>📝 IF-ELSIF-ELSE (Multiple Conditions)</h4>
            <pre><code>DECLARE
    v_score NUMBER := 85;
    v_grade VARCHAR2(1);
BEGIN
    IF v_score >= 90 THEN
        v_grade := 'A';
    ELSIF v_score >= 80 THEN
        v_grade := 'B';
    ELSIF v_score >= 70 THEN
        v_grade := 'C';
    ELSIF v_score >= 60 THEN
        v_grade := 'D';
    ELSE
        v_grade := 'F';
    END IF;
    
    DBMS_OUTPUT.PUT_LINE('Grade: ' || v_grade);
END;
/</code></pre>
        </div>
        
        <h3>CASE Statement</h3>
        <p>CASE is cleaner when comparing one value against many options:</p>
        
        <div class="example-box">
            <h4>📝 Simple CASE</h4>
            <pre><code>DECLARE
    v_day_num NUMBER := TO_CHAR(SYSDATE, 'D');
    v_day_name VARCHAR2(20);
BEGIN
    v_day_name := CASE v_day_num
        WHEN 1 THEN 'Sunday'
        WHEN 2 THEN 'Monday'
        WHEN 3 THEN 'Tuesday'
        WHEN 4 THEN 'Wednesday'
        WHEN 5 THEN 'Thursday'
        WHEN 6 THEN 'Friday'
        WHEN 7 THEN 'Saturday'
        ELSE 'Unknown'
    END;
    
    DBMS_OUTPUT.PUT_LINE('Today is: ' || v_day_name);
END;
/</code></pre>
        </div>
        
        <div class="example-box">
            <h4>📝 Searched CASE (with conditions)</h4>
            <pre><code>DECLARE
    v_salary NUMBER := 75000;
    v_bonus NUMBER;
BEGIN
    v_bonus := CASE
        WHEN v_salary > 100000 THEN v_salary * 0.10
        WHEN v_salary > 50000 THEN v_salary * 0.07
        WHEN v_salary > 30000 THEN v_salary * 0.05
        ELSE v_salary * 0.03
    END;
    
    DBMS_OUTPUT.PUT_LINE('Bonus: $' || v_bonus);
END;
/</code></pre>
        </div>
        
        <h3>Loops</h3>
        <p>Loops let you repeat code multiple times.</p>
        
        <div class="example-box">
            <h4>📝 Basic LOOP (with EXIT WHEN)</h4>
            <pre><code>DECLARE
    v_counter NUMBER := 1;
BEGIN
    LOOP
        DBMS_OUTPUT.PUT_LINE('Counter: ' || v_counter);
        v_counter := v_counter + 1;
        EXIT WHEN v_counter > 5;
    END LOOP;
END;
/</code></pre>
        </div>
        
        <div class="example-box">
            <h4>📝 FOR LOOP (most common)</h4>
            <pre><code>BEGIN
    -- Count from 1 to 5
    FOR i IN 1..5 LOOP
        DBMS_OUTPUT.PUT_LINE('Number: ' || i);
    END LOOP;
    
    -- Count backwards
    FOR i IN REVERSE 5..1 LOOP
        DBMS_OUTPUT.PUT_LINE('Countdown: ' || i);
    END LOOP;
END;
/</code></pre>
        </div>
        
        <div class="example-box">
            <h4>📝 WHILE LOOP</h4>
            <pre><code>DECLARE
    v_total NUMBER := 0;
    v_counter NUMBER := 1;
BEGIN
    WHILE v_total < 100 LOOP
        v_total := v_total + v_counter;
        v_counter := v_counter + 1;
    END LOOP;
    
    DBMS_OUTPUT.PUT_LINE('Sum: ' || v_total);
    DBMS_OUTPUT.PUT_LINE('Iterations: ' || (v_counter - 1));
END;
/</code></pre>
        </div>
        
        <div class="tip-box">
            Use FOR loops when you know how many times to iterate. Use WHILE or basic LOOP when the number depends on a condition.
        </div>
        
        <button class="btn btn-primary try-it-btn" onclick="closeModal(); document.getElementById('code-editor').value = examples.ifelse; showSection('playground');">
            Try it in Playground →
        </button>
    `,
    
    cursors: `
        <h2>Cursors</h2>
        <p>Cursors let you process query results one row at a time. Think of a cursor as a pointer to a row in the result set.</p>
        
        <h3>Types of Cursors</h3>
        <ul>
            <li><strong>Implicit Cursors</strong> - Automatically created by Oracle for single-row queries</li>
            <li><strong>Explicit Cursors</strong> - You define and control them for multi-row queries</li>
        </ul>
        
        <h3>Implicit Cursors</h3>
        <p>Oracle creates implicit cursors for SELECT INTO, INSERT, UPDATE, DELETE:</p>
        
        <div class="example-box">
            <h4>📝 Implicit Cursor Example</h4>
            <pre><code>DECLARE
    v_name VARCHAR2(100);
    v_rows_updated NUMBER;
BEGIN
    -- SELECT INTO (single row)
    SELECT first_name INTO v_name
    FROM employees
    WHERE employee_id = 100;
    
    DBMS_OUTPUT.PUT_LINE('Name: ' || v_name);
    
    -- After DML, check SQL%ROWCOUNT
    UPDATE employees SET salary = salary * 1.1
    WHERE department_id = 10;
    
    v_rows_updated := SQL%ROWCOUNT;
    DBMS_OUTPUT.PUT_LINE('Rows updated: ' || v_rows_updated);
END;
/</code></pre>
            <p><strong>Implicit Cursor Attributes:</strong></p>
            <ul>
                <li><code>SQL%FOUND</code> - TRUE if statement affected any rows</li>
                <li><code>SQL%NOTFOUND</code> - TRUE if no rows affected</li>
                <li><code>SQL%ROWCOUNT</code> - Number of rows affected</li>
            </ul>
        </div>
        
        <h3>Explicit Cursors</h3>
        <p>For queries that return multiple rows, use explicit cursors:</p>
        
        <div class="example-box">
            <h4>📝 Explicit Cursor (Traditional Way)</h4>
            <pre><code>DECLARE
    -- Step 1: DECLARE the cursor
    CURSOR emp_cursor IS
        SELECT employee_id, first_name, salary
        FROM employees
        WHERE department_id = 10;
    
    v_emp_id   employees.employee_id%TYPE;
    v_name     employees.first_name%TYPE;
    v_salary   employees.salary%TYPE;
BEGIN
    -- Step 2: OPEN the cursor
    OPEN emp_cursor;
    
    -- Step 3: FETCH rows one by one
    LOOP
        FETCH emp_cursor INTO v_emp_id, v_name, v_salary;
        EXIT WHEN emp_cursor%NOTFOUND;
        
        DBMS_OUTPUT.PUT_LINE(v_name || ': $' || v_salary);
    END LOOP;
    
    -- Step 4: CLOSE the cursor
    CLOSE emp_cursor;
END;
/</code></pre>
        </div>
        
        <h3>Cursor FOR Loop (Recommended!)</h3>
        <p>The cursor FOR loop is simpler and handles OPEN, FETCH, and CLOSE automatically:</p>
        
        <div class="example-box">
            <h4>📝 Cursor FOR Loop</h4>
            <pre><code>DECLARE
    CURSOR emp_cursor IS
        SELECT employee_id, first_name, salary
        FROM employees
        WHERE department_id = 10;
BEGIN
    -- Much simpler! No OPEN/FETCH/CLOSE needed
    FOR emp_rec IN emp_cursor LOOP
        DBMS_OUTPUT.PUT_LINE(emp_rec.first_name || ': $' || emp_rec.salary);
    END LOOP;
END;
/</code></pre>
        </div>
        
        <div class="example-box">
            <h4>📝 Inline Cursor (Even Simpler!)</h4>
            <pre><code>BEGIN
    -- No explicit cursor declaration needed
    FOR emp IN (
        SELECT first_name, salary
        FROM employees
        WHERE department_id = 10
    ) LOOP
        DBMS_OUTPUT.PUT_LINE(emp.first_name || ': $' || emp.salary);
    END LOOP;
END;
/</code></pre>
        </div>
        
        <h3>Parameterized Cursors</h3>
        <p>Pass parameters to make cursors flexible:</p>
        
        <div class="example-box">
            <h4>📝 Cursor with Parameters</h4>
            <pre><code>DECLARE
    CURSOR emp_by_dept(p_dept_id NUMBER) IS
        SELECT first_name, salary
        FROM employees
        WHERE department_id = p_dept_id;
BEGIN
    DBMS_OUTPUT.PUT_LINE('Department 10:');
    FOR emp IN emp_by_dept(10) LOOP
        DBMS_OUTPUT.PUT_LINE('  ' || emp.first_name);
    END LOOP;
    
    DBMS_OUTPUT.PUT_LINE('Department 20:');
    FOR emp IN emp_by_dept(20) LOOP
        DBMS_OUTPUT.PUT_LINE('  ' || emp.first_name);
    END LOOP;
END;
/</code></pre>
        </div>
        
        <div class="tip-box">
            Always use cursor FOR loops unless you need specific control. They're cleaner, safer, and Oracle optimizes them automatically!
        </div>
        
        <button class="btn btn-primary try-it-btn" onclick="closeModal(); document.getElementById('code-editor').value = examples.cursor; showSection('playground');">
            Try it in Playground →
        </button>
    `,
    
    procedures: `
        <h2>Procedures & Functions</h2>
        <p>Procedures and functions are named PL/SQL blocks that you can save and reuse. They're stored in the database.</p>
        
        <h3>Procedures vs Functions</h3>
        <table style="width:100%; margin: 1rem 0; border-collapse: collapse;">
            <tr style="background: var(--darker-bg);">
                <th style="padding: 0.75rem; text-align: left;">Procedure</th>
                <th style="padding: 0.75rem; text-align: left;">Function</th>
            </tr>
            <tr>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">Performs an action</td>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">Calculates and returns a value</td>
            </tr>
            <tr>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">May or may not return values</td>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">Must return exactly one value</td>
            </tr>
            <tr>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">Called as a statement</td>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">Can be used in SQL queries</td>
            </tr>
            <tr>
                <td style="padding: 0.75rem;">Can have OUT parameters</td>
                <td style="padding: 0.75rem;">Returns via RETURN statement</td>
            </tr>
        </table>
        
        <h3>Creating a Procedure</h3>
        
        <div class="example-box">
            <h4>📝 Simple Procedure</h4>
            <pre><code>CREATE OR REPLACE PROCEDURE greet_employee (
    p_name IN VARCHAR2
) AS
BEGIN
    DBMS_OUTPUT.PUT_LINE('Hello, ' || p_name || '!');
    DBMS_OUTPUT.PUT_LINE('Welcome to the company.');
END greet_employee;
/

-- Call the procedure
BEGIN
    greet_employee('John');
END;
/</code></pre>
        </div>
        
        <div class="example-box">
            <h4>📝 Procedure with Multiple Parameters</h4>
            <pre><code>CREATE OR REPLACE PROCEDURE update_salary (
    p_emp_id    IN  NUMBER,       -- Input parameter
    p_raise_pct IN  NUMBER,       -- Input parameter
    p_new_sal   OUT NUMBER        -- Output parameter
) AS
BEGIN
    UPDATE employees
    SET salary = salary * (1 + p_raise_pct/100)
    WHERE employee_id = p_emp_id
    RETURNING salary INTO p_new_sal;
    
    COMMIT;
END update_salary;
/

-- Call with OUT parameter
DECLARE
    v_new_salary NUMBER;
BEGIN
    update_salary(100, 10, v_new_salary);
    DBMS_OUTPUT.PUT_LINE('New salary: $' || v_new_salary);
END;
/</code></pre>
        </div>
        
        <h3>Parameter Modes</h3>
        <ul>
            <li><strong>IN</strong> (default) - Pass value into procedure (read-only)</li>
            <li><strong>OUT</strong> - Return value from procedure</li>
            <li><strong>IN OUT</strong> - Pass in and get modified value back</li>
        </ul>
        
        <h3>Creating a Function</h3>
        
        <div class="example-box">
            <h4>📝 Simple Function</h4>
            <pre><code>CREATE OR REPLACE FUNCTION calculate_tax (
    p_salary IN NUMBER
) RETURN NUMBER AS
    v_tax NUMBER;
BEGIN
    v_tax := p_salary * 0.25;  -- 25% tax rate
    RETURN v_tax;
END calculate_tax;
/

-- Use in PL/SQL
DECLARE
    v_salary NUMBER := 50000;
    v_tax NUMBER;
BEGIN
    v_tax := calculate_tax(v_salary);
    DBMS_OUTPUT.PUT_LINE('Tax: $' || v_tax);
END;
/

-- Use in SQL query!
SELECT first_name, salary, calculate_tax(salary) as tax
FROM employees;
</code></pre>
        </div>
        
        <div class="example-box">
            <h4>📝 Function with Business Logic</h4>
            <pre><code>CREATE OR REPLACE FUNCTION get_employee_bonus (
    p_emp_id IN NUMBER
) RETURN NUMBER AS
    v_salary     NUMBER;
    v_hire_date  DATE;
    v_years      NUMBER;
    v_bonus      NUMBER;
BEGIN
    -- Get employee data
    SELECT salary, hire_date
    INTO v_salary, v_hire_date
    FROM employees
    WHERE employee_id = p_emp_id;
    
    -- Calculate years of service
    v_years := TRUNC(MONTHS_BETWEEN(SYSDATE, v_hire_date) / 12);
    
    -- Calculate bonus based on tenure
    v_bonus := CASE
        WHEN v_years >= 10 THEN v_salary * 0.15
        WHEN v_years >= 5  THEN v_salary * 0.10
        WHEN v_years >= 2  THEN v_salary * 0.05
        ELSE v_salary * 0.02
    END;
    
    RETURN v_bonus;
    
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        RETURN 0;
END get_employee_bonus;
/</code></pre>
        </div>
        
        <h3>Default Parameter Values</h3>
        
        <div class="example-box">
            <h4>📝 Parameters with Defaults</h4>
            <pre><code>CREATE OR REPLACE PROCEDURE log_message (
    p_message IN VARCHAR2,
    p_level   IN VARCHAR2 DEFAULT 'INFO',
    p_module  IN VARCHAR2 DEFAULT 'MAIN'
) AS
BEGIN
    DBMS_OUTPUT.PUT_LINE(
        '[' || p_level || '] ' || 
        p_module || ': ' || 
        p_message
    );
END log_message;
/

-- Various ways to call
BEGIN
    log_message('Starting process');  -- Uses defaults
    log_message('Error occurred', 'ERROR');  -- Override level
    log_message('Debug info', p_level => 'DEBUG');  -- Named
END;
/</code></pre>
        </div>
        
        <div class="tip-box">
            Use <code>CREATE OR REPLACE</code> so you can easily modify your code without dropping and recreating.
        </div>
        
        <button class="btn btn-primary try-it-btn" onclick="closeModal(); document.getElementById('code-editor').value = examples.procedure; showSection('playground');">
            Try it in Playground →
        </button>
    `,
    
    triggers: `
        <h2>Triggers</h2>
        <p>Triggers are PL/SQL blocks that automatically execute when specific database events occur (INSERT, UPDATE, DELETE).</p>
        
        <h3>Types of Triggers</h3>
        <ul>
            <li><strong>BEFORE trigger</strong> - Fires before the DML operation</li>
            <li><strong>AFTER trigger</strong> - Fires after the DML operation</li>
            <li><strong>INSTEAD OF trigger</strong> - Fires instead of the operation (for views)</li>
            <li><strong>Row-level trigger</strong> - Fires once per row affected</li>
            <li><strong>Statement-level trigger</strong> - Fires once per statement</li>
        </ul>
        
        <h3>Trigger Syntax</h3>
        
        <div class="example-box">
            <h4>📝 Basic Trigger Structure</h4>
            <pre><code>CREATE OR REPLACE TRIGGER trigger_name
{BEFORE | AFTER | INSTEAD OF}
{INSERT | UPDATE | DELETE} [OR INSERT | UPDATE | DELETE]
ON table_name
[FOR EACH ROW]
[WHEN (condition)]
DECLARE
    -- variable declarations
BEGIN
    -- trigger body
END;
/</code></pre>
        </div>
        
        <h3>:OLD and :NEW Values</h3>
        <p>In row-level triggers, use :OLD and :NEW to access column values:</p>
        <ul>
            <li><strong>:OLD.column</strong> - Value before the change</li>
            <li><strong>:NEW.column</strong> - Value after the change</li>
        </ul>
        
        <table style="width:100%; margin: 1rem 0; border-collapse: collapse;">
            <tr style="background: var(--darker-bg);">
                <th style="padding: 0.75rem; text-align: left;">Operation</th>
                <th style="padding: 0.75rem; text-align: left;">:OLD</th>
                <th style="padding: 0.75rem; text-align: left;">:NEW</th>
            </tr>
            <tr>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">INSERT</td>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">NULL</td>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">New values</td>
            </tr>
            <tr>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">UPDATE</td>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">Old values</td>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">New values</td>
            </tr>
            <tr>
                <td style="padding: 0.75rem;">DELETE</td>
                <td style="padding: 0.75rem;">Old values</td>
                <td style="padding: 0.75rem;">NULL</td>
            </tr>
        </table>
        
        <div class="example-box">
            <h4>📝 Audit Trail Trigger</h4>
            <pre><code>-- First, create audit table
CREATE TABLE salary_audit (
    audit_id      NUMBER GENERATED ALWAYS AS IDENTITY,
    employee_id   NUMBER,
    old_salary    NUMBER,
    new_salary    NUMBER,
    changed_by    VARCHAR2(100),
    changed_date  DATE
);

-- Create the trigger
CREATE OR REPLACE TRIGGER trg_salary_audit
AFTER UPDATE OF salary ON employees
FOR EACH ROW
BEGIN
    INSERT INTO salary_audit (
        employee_id,
        old_salary,
        new_salary,
        changed_by,
        changed_date
    ) VALUES (
        :OLD.employee_id,
        :OLD.salary,
        :NEW.salary,
        USER,
        SYSDATE
    );
END;
/

-- Test it
UPDATE employees SET salary = 60000 WHERE employee_id = 100;

-- Check the audit
SELECT * FROM salary_audit;</code></pre>
        </div>
        
        <div class="example-box">
            <h4>📝 Data Validation Trigger</h4>
            <pre><code>CREATE OR REPLACE TRIGGER trg_validate_salary
BEFORE INSERT OR UPDATE OF salary ON employees
FOR EACH ROW
BEGIN
    -- Ensure salary is positive
    IF :NEW.salary < 0 THEN
        RAISE_APPLICATION_ERROR(-20001, 'Salary cannot be negative');
    END IF;
    
    -- Prevent more than 50% raise
    IF UPDATING AND :NEW.salary > :OLD.salary * 1.5 THEN
        RAISE_APPLICATION_ERROR(
            -20002, 
            'Raise cannot exceed 50% of current salary'
        );
    END IF;
    
    -- Auto-set modified date
    :NEW.last_modified := SYSDATE;
END;
/</code></pre>
        </div>
        
        <div class="example-box">
            <h4>📝 Auto-populate Fields Trigger</h4>
            <pre><code>CREATE OR REPLACE TRIGGER trg_employee_defaults
BEFORE INSERT ON employees
FOR EACH ROW
BEGIN
    -- Generate ID if not provided
    IF :NEW.employee_id IS NULL THEN
        :NEW.employee_id := employee_seq.NEXTVAL;
    END IF;
    
    -- Set creation timestamp
    :NEW.created_date := SYSDATE;
    :NEW.created_by := USER;
    
    -- Default status
    IF :NEW.status IS NULL THEN
        :NEW.status := 'ACTIVE';
    END IF;
    
    -- Standardize email to lowercase
    :NEW.email := LOWER(:NEW.email);
END;
/</code></pre>
        </div>
        
        <h3>Conditional Trigger Logic</h3>
        
        <div class="example-box">
            <h4>📝 Using INSERTING, UPDATING, DELETING</h4>
            <pre><code>CREATE OR REPLACE TRIGGER trg_employee_changes
AFTER INSERT OR UPDATE OR DELETE ON employees
FOR EACH ROW
DECLARE
    v_action VARCHAR2(10);
BEGIN
    IF INSERTING THEN
        v_action := 'INSERT';
        INSERT INTO employee_log VALUES (
            v_action, :NEW.employee_id, USER, SYSDATE
        );
    ELSIF UPDATING THEN
        v_action := 'UPDATE';
        INSERT INTO employee_log VALUES (
            v_action, :NEW.employee_id, USER, SYSDATE
        );
    ELSIF DELETING THEN
        v_action := 'DELETE';
        INSERT INTO employee_log VALUES (
            v_action, :OLD.employee_id, USER, SYSDATE
        );
    END IF;
END;
/</code></pre>
        </div>
        
        <div class="tip-box">
            Keep triggers simple and fast! Complex logic should be in procedures. Too many triggers can slow down your database.
        </div>
        
        <button class="btn btn-primary try-it-btn" onclick="closeModal(); document.getElementById('code-editor').value = examples.trigger; showSection('playground');">
            Try it in Playground →
        </button>
    `,
    
    exceptions: `
        <h2>Exception Handling</h2>
        <p>Exceptions let you handle errors gracefully instead of crashing your program.</p>
        
        <h3>Exception Types</h3>
        <ul>
            <li><strong>Predefined exceptions</strong> - Built-in Oracle exceptions (NO_DATA_FOUND, etc.)</li>
            <li><strong>User-defined exceptions</strong> - You create and raise them</li>
            <li><strong>Unnamed exceptions</strong> - Handle by error code</li>
        </ul>
        
        <h3>Basic Exception Handling</h3>
        
        <div class="example-box">
            <h4>📝 Handling Predefined Exceptions</h4>
            <pre><code>DECLARE
    v_name VARCHAR2(100);
    v_salary NUMBER;
BEGIN
    SELECT first_name, salary
    INTO v_name, v_salary
    FROM employees
    WHERE employee_id = 99999;  -- Doesn't exist!
    
    DBMS_OUTPUT.PUT_LINE('Found: ' || v_name);
    
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        DBMS_OUTPUT.PUT_LINE('Employee not found!');
    WHEN TOO_MANY_ROWS THEN
        DBMS_OUTPUT.PUT_LINE('Query returned multiple rows!');
    WHEN OTHERS THEN
        DBMS_OUTPUT.PUT_LINE('Unexpected error: ' || SQLERRM);
END;
/</code></pre>
        </div>
        
        <h3>Common Predefined Exceptions</h3>
        <table style="width:100%; margin: 1rem 0; border-collapse: collapse;">
            <tr style="background: var(--darker-bg);">
                <th style="padding: 0.75rem; text-align: left;">Exception</th>
                <th style="padding: 0.75rem; text-align: left;">When It Occurs</th>
            </tr>
            <tr>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);"><code>NO_DATA_FOUND</code></td>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">SELECT INTO returns no rows</td>
            </tr>
            <tr>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);"><code>TOO_MANY_ROWS</code></td>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">SELECT INTO returns multiple rows</td>
            </tr>
            <tr>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);"><code>ZERO_DIVIDE</code></td>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">Dividing by zero</td>
            </tr>
            <tr>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);"><code>VALUE_ERROR</code></td>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">Arithmetic or conversion error</td>
            </tr>
            <tr>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);"><code>DUP_VAL_ON_INDEX</code></td>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">Duplicate value in unique column</td>
            </tr>
            <tr>
                <td style="padding: 0.75rem;"><code>INVALID_NUMBER</code></td>
                <td style="padding: 0.75rem;">Failed string-to-number conversion</td>
            </tr>
        </table>
        
        <h3>User-Defined Exceptions</h3>
        
        <div class="example-box">
            <h4>📝 Creating Custom Exceptions</h4>
            <pre><code>DECLARE
    -- Declare your exception
    e_salary_too_high EXCEPTION;
    e_invalid_dept    EXCEPTION;
    
    v_salary NUMBER := 500000;
    v_dept_id NUMBER := 999;
BEGIN
    -- Check salary
    IF v_salary > 200000 THEN
        RAISE e_salary_too_high;
    END IF;
    
    -- Check department
    IF v_dept_id NOT IN (10, 20, 30, 40) THEN
        RAISE e_invalid_dept;
    END IF;
    
    DBMS_OUTPUT.PUT_LINE('All validations passed!');
    
EXCEPTION
    WHEN e_salary_too_high THEN
        DBMS_OUTPUT.PUT_LINE('Error: Salary exceeds maximum allowed');
    WHEN e_invalid_dept THEN
        DBMS_OUTPUT.PUT_LINE('Error: Invalid department ID');
END;
/</code></pre>
        </div>
        
        <h3>RAISE_APPLICATION_ERROR</h3>
        <p>Use this to raise errors with custom error codes and messages:</p>
        
        <div class="example-box">
            <h4>📝 Application Errors</h4>
            <pre><code>CREATE OR REPLACE PROCEDURE withdraw_money (
    p_account_id IN NUMBER,
    p_amount     IN NUMBER
) AS
    v_balance NUMBER;
BEGIN
    -- Get current balance
    SELECT balance INTO v_balance
    FROM accounts
    WHERE account_id = p_account_id;
    
    -- Business rule: Can't withdraw more than balance
    IF p_amount > v_balance THEN
        RAISE_APPLICATION_ERROR(
            -20001,  -- Error code (-20000 to -20999)
            'Insufficient funds. Balance: $' || v_balance
        );
    END IF;
    
    -- Business rule: Can't withdraw negative amount
    IF p_amount <= 0 THEN
        RAISE_APPLICATION_ERROR(
            -20002,
            'Withdrawal amount must be positive'
        );
    END IF;
    
    -- Process withdrawal
    UPDATE accounts
    SET balance = balance - p_amount
    WHERE account_id = p_account_id;
    
    COMMIT;
END withdraw_money;
/</code></pre>
        </div>
        
        <h3>Nested Exception Handling</h3>
        
        <div class="example-box">
            <h4>📝 Handling Exceptions in Sub-blocks</h4>
            <pre><code>DECLARE
    v_total NUMBER := 0;
BEGIN
    -- First operation
    BEGIN
        v_total := 100 / 0;  -- Will fail
    EXCEPTION
        WHEN ZERO_DIVIDE THEN
            DBMS_OUTPUT.PUT_LINE('Division error - using default');
            v_total := 0;
    END;
    
    -- Second operation continues
    BEGIN
        SELECT salary INTO v_total
        FROM employees
        WHERE employee_id = 99999;  -- Will fail
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            DBMS_OUTPUT.PUT_LINE('Employee not found - using default');
            v_total := 50000;
    END;
    
    DBMS_OUTPUT.PUT_LINE('Final total: ' || v_total);
END;
/</code></pre>
        </div>
        
        <h3>Getting Error Information</h3>
        
        <div class="example-box">
            <h4>📝 SQLCODE and SQLERRM</h4>
            <pre><code>BEGIN
    -- Some operation that might fail
    INSERT INTO employees (employee_id, first_name)
    VALUES (100, 'John');  -- Duplicate ID!
    
EXCEPTION
    WHEN OTHERS THEN
        DBMS_OUTPUT.PUT_LINE('Error Code: ' || SQLCODE);
        DBMS_OUTPUT.PUT_LINE('Error Message: ' || SQLERRM);
        DBMS_OUTPUT.PUT_LINE('Stack: ' || DBMS_UTILITY.FORMAT_ERROR_STACK);
        DBMS_OUTPUT.PUT_LINE('Backtrace: ' || DBMS_UTILITY.FORMAT_ERROR_BACKTRACE);
        
        -- Log the error
        INSERT INTO error_log (error_code, error_msg, error_date)
        VALUES (SQLCODE, SQLERRM, SYSDATE);
        COMMIT;
        
        -- Re-raise the exception
        RAISE;
END;
/</code></pre>
        </div>
        
        <div class="tip-box">
            Don't use WHEN OTHERS without logging or re-raising! Silent failures are the worst kind of bugs.
        </div>
        
        <button class="btn btn-primary try-it-btn" onclick="closeModal(); document.getElementById('code-editor').value = examples.exception; showSection('playground');">
            Try it in Playground →
        </button>
    `,
    
    packages: `
        <h2>Packages</h2>
        <p>Packages group related procedures, functions, variables, and types into a single unit. They're the best way to organize your PL/SQL code.</p>
        
        <h3>Package Structure</h3>
        <p>A package has two parts:</p>
        <ul>
            <li><strong>Package Specification (Header)</strong> - Declares public items</li>
            <li><strong>Package Body</strong> - Contains the implementation</li>
        </ul>
        
        <div class="example-box">
            <h4>📝 Simple Package Example</h4>
            <pre><code>-- Package Specification (public interface)
CREATE OR REPLACE PACKAGE employee_pkg AS
    -- Public constant
    c_max_salary CONSTANT NUMBER := 500000;
    
    -- Public procedures/functions
    PROCEDURE hire_employee(
        p_name    IN VARCHAR2,
        p_salary  IN NUMBER,
        p_dept_id IN NUMBER
    );
    
    FUNCTION get_salary(p_emp_id IN NUMBER) RETURN NUMBER;
    
    PROCEDURE give_raise(
        p_emp_id   IN NUMBER,
        p_percent  IN NUMBER
    );
END employee_pkg;
/

-- Package Body (implementation)
CREATE OR REPLACE PACKAGE BODY employee_pkg AS
    
    -- Private variable (not in spec)
    g_hire_count NUMBER := 0;
    
    -- Private procedure (not in spec)
    PROCEDURE log_action(p_message VARCHAR2) AS
    BEGIN
        INSERT INTO action_log (message, log_date)
        VALUES (p_message, SYSDATE);
    END log_action;
    
    -- Public procedure implementation
    PROCEDURE hire_employee(
        p_name    IN VARCHAR2,
        p_salary  IN NUMBER,
        p_dept_id IN NUMBER
    ) AS
    BEGIN
        IF p_salary > c_max_salary THEN
            RAISE_APPLICATION_ERROR(-20001, 'Salary exceeds maximum');
        END IF;
        
        INSERT INTO employees (first_name, salary, department_id)
        VALUES (p_name, p_salary, p_dept_id);
        
        g_hire_count := g_hire_count + 1;
        log_action('Hired: ' || p_name);
        COMMIT;
    END hire_employee;
    
    -- Public function implementation
    FUNCTION get_salary(p_emp_id IN NUMBER) RETURN NUMBER AS
        v_salary NUMBER;
    BEGIN
        SELECT salary INTO v_salary
        FROM employees
        WHERE employee_id = p_emp_id;
        
        RETURN v_salary;
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            RETURN NULL;
    END get_salary;
    
    -- Public procedure implementation
    PROCEDURE give_raise(
        p_emp_id  IN NUMBER,
        p_percent IN NUMBER
    ) AS
        v_current_salary NUMBER;
        v_new_salary     NUMBER;
    BEGIN
        v_current_salary := get_salary(p_emp_id);  -- Call our function
        v_new_salary := v_current_salary * (1 + p_percent/100);
        
        IF v_new_salary > c_max_salary THEN
            v_new_salary := c_max_salary;
        END IF;
        
        UPDATE employees
        SET salary = v_new_salary
        WHERE employee_id = p_emp_id;
        
        log_action('Raise given to emp ' || p_emp_id);
        COMMIT;
    END give_raise;

END employee_pkg;
/</code></pre>
        </div>
        
        <h3>Using Packages</h3>
        
        <div class="example-box">
            <h4>📝 Calling Package Members</h4>
            <pre><code>-- Use package_name.member_name
BEGIN
    -- Call procedure
    employee_pkg.hire_employee('John Smith', 50000, 10);
    
    -- Call function
    DBMS_OUTPUT.PUT_LINE(
        'Salary: $' || employee_pkg.get_salary(100)
    );
    
    -- Use constant
    DBMS_OUTPUT.PUT_LINE(
        'Max salary: $' || employee_pkg.c_max_salary
    );
    
    -- Give a raise
    employee_pkg.give_raise(100, 10);
END;
/</code></pre>
        </div>
        
        <h3>Package Variables & State</h3>
        
        <div class="example-box">
            <h4>📝 Package State Example</h4>
            <pre><code>CREATE OR REPLACE PACKAGE counter_pkg AS
    PROCEDURE increment;
    PROCEDURE reset;
    FUNCTION get_count RETURN NUMBER;
END counter_pkg;
/

CREATE OR REPLACE PACKAGE BODY counter_pkg AS
    -- Package variable maintains state across calls
    g_count NUMBER := 0;
    
    PROCEDURE increment AS
    BEGIN
        g_count := g_count + 1;
    END increment;
    
    PROCEDURE reset AS
    BEGIN
        g_count := 0;
    END reset;
    
    FUNCTION get_count RETURN NUMBER AS
    BEGIN
        RETURN g_count;
    END get_count;
END counter_pkg;
/

-- Test it
BEGIN
    counter_pkg.increment;
    counter_pkg.increment;
    counter_pkg.increment;
    DBMS_OUTPUT.PUT_LINE('Count: ' || counter_pkg.get_count);  -- 3
    
    counter_pkg.reset;
    DBMS_OUTPUT.PUT_LINE('Count: ' || counter_pkg.get_count);  -- 0
END;
/</code></pre>
        </div>
        
        <h3>Package Initialization</h3>
        
        <div class="example-box">
            <h4>📝 Package with Initialization Block</h4>
            <pre><code>CREATE OR REPLACE PACKAGE BODY config_pkg AS
    g_config_loaded BOOLEAN := FALSE;
    g_tax_rate      NUMBER;
    g_company_name  VARCHAR2(100);
    
    -- Public function
    FUNCTION get_tax_rate RETURN NUMBER AS
    BEGIN
        RETURN g_tax_rate;
    END;
    
    FUNCTION get_company RETURN VARCHAR2 AS
    BEGIN
        RETURN g_company_name;
    END;
    
BEGIN
    -- This runs ONCE when package is first used
    SELECT tax_rate, company_name
    INTO g_tax_rate, g_company_name
    FROM system_config
    WHERE config_id = 1;
    
    g_config_loaded := TRUE;
    DBMS_OUTPUT.PUT_LINE('Config package initialized!');
    
EXCEPTION
    WHEN OTHERS THEN
        g_tax_rate := 0.08;  -- Default values
        g_company_name := 'Unknown';
END config_pkg;
/</code></pre>
        </div>
        
        <h3>Benefits of Packages</h3>
        <ul>
            <li><strong>Organization</strong> - Group related code together</li>
            <li><strong>Encapsulation</strong> - Hide implementation details</li>
            <li><strong>Performance</strong> - Loaded into memory once</li>
            <li><strong>Security</strong> - Grant access to package, not individual items</li>
            <li><strong>Overloading</strong> - Multiple procedures with same name, different parameters</li>
        </ul>
        
        <div class="tip-box">
            Always put reusable code in packages! Anonymous blocks are for testing, packages are for production.
        </div>
    `,
    
    collections: `
        <h2>Collections</h2>
        <p>Collections are like arrays - they store multiple values of the same type. PL/SQL has three collection types.</p>
        
        <h3>Collection Types</h3>
        <table style="width:100%; margin: 1rem 0; border-collapse: collapse;">
            <tr style="background: var(--darker-bg);">
                <th style="padding: 0.75rem; text-align: left;">Type</th>
                <th style="padding: 0.75rem; text-align: left;">Index</th>
                <th style="padding: 0.75rem; text-align: left;">Best For</th>
            </tr>
            <tr>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">Associative Array</td>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">String or number</td>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">Lookup tables, caching</td>
            </tr>
            <tr>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">Nested Table</td>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">Sequential numbers</td>
                <td style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">Database storage</td>
            </tr>
            <tr>
                <td style="padding: 0.75rem;">VARRAY</td>
                <td style="padding: 0.75rem;">Sequential numbers</td>
                <td style="padding: 0.75rem;">Fixed-size arrays</td>
            </tr>
        </table>
        
        <h3>Associative Arrays (Most Flexible)</h3>
        
        <div class="example-box">
            <h4>📝 Basic Associative Array</h4>
            <pre><code>DECLARE
    -- Declare the type
    TYPE t_salary_table IS TABLE OF NUMBER
        INDEX BY VARCHAR2(100);
    
    -- Declare the variable
    salaries t_salary_table;
BEGIN
    -- Add elements using string keys
    salaries('John') := 50000;
    salaries('Jane') := 60000;
    salaries('Bob') := 45000;
    
    -- Access elements
    DBMS_OUTPUT.PUT_LINE('John earns: $' || salaries('John'));
    
    -- Check if key exists
    IF salaries.EXISTS('Jane') THEN
        DBMS_OUTPUT.PUT_LINE('Jane found!');
    END IF;
    
    -- Loop through all elements
    DECLARE
        v_name VARCHAR2(100);
    BEGIN
        v_name := salaries.FIRST;
        WHILE v_name IS NOT NULL LOOP
            DBMS_OUTPUT.PUT_LINE(v_name || ': $' || salaries(v_name));
            v_name := salaries.NEXT(v_name);
        END LOOP;
    END;
END;
/</code></pre>
        </div>
        
        <div class="example-box">
            <h4>📝 Associative Array with Number Index</h4>
            <pre><code>DECLARE
    TYPE t_names IS TABLE OF VARCHAR2(100)
        INDEX BY PLS_INTEGER;
    
    names t_names;
BEGIN
    names(1) := 'First';
    names(2) := 'Second';
    names(100) := 'Hundredth';  -- Sparse is OK!
    
    FOR i IN 1..100 LOOP
        IF names.EXISTS(i) THEN
            DBMS_OUTPUT.PUT_LINE(i || ': ' || names(i));
        END IF;
    END LOOP;
END;
/</code></pre>
        </div>
        
        <h3>Nested Tables</h3>
        
        <div class="example-box">
            <h4>📝 Nested Table Example</h4>
            <pre><code>DECLARE
    -- Declare the type
    TYPE t_numbers IS TABLE OF NUMBER;
    
    -- Initialize with constructor
    numbers t_numbers := t_numbers(10, 20, 30, 40, 50);
BEGIN
    -- Access by index (starts at 1)
    DBMS_OUTPUT.PUT_LINE('First: ' || numbers(1));
    DBMS_OUTPUT.PUT_LINE('Count: ' || numbers.COUNT);
    
    -- Add more elements
    numbers.EXTEND;
    numbers(6) := 60;
    
    -- Add multiple elements
    numbers.EXTEND(3);
    numbers(7) := 70;
    numbers(8) := 80;
    numbers(9) := 90;
    
    -- Loop through
    FOR i IN 1..numbers.COUNT LOOP
        DBMS_OUTPUT.PUT_LINE('Element ' || i || ': ' || numbers(i));
    END LOOP;
END;
/</code></pre>
        </div>
        
        <h3>BULK COLLECT - Load Many Rows Fast!</h3>
        
        <div class="example-box">
            <h4>📝 BULK COLLECT Example</h4>
            <pre><code>DECLARE
    TYPE t_emp_table IS TABLE OF employees%ROWTYPE;
    l_employees t_emp_table;
BEGIN
    -- Fetch ALL rows at once (much faster than cursor!)
    SELECT *
    BULK COLLECT INTO l_employees
    FROM employees
    WHERE department_id = 10;
    
    DBMS_OUTPUT.PUT_LINE('Loaded ' || l_employees.COUNT || ' employees');
    
    -- Process the collection
    FOR i IN 1..l_employees.COUNT LOOP
        DBMS_OUTPUT.PUT_LINE(
            l_employees(i).employee_id || ': ' ||
            l_employees(i).first_name || ' - $' ||
            l_employees(i).salary
        );
    END LOOP;
END;
/</code></pre>
        </div>
        
        <div class="example-box">
            <h4>📝 BULK COLLECT with LIMIT</h4>
            <pre><code>DECLARE
    TYPE t_emp_ids IS TABLE OF employees.employee_id%TYPE;
    TYPE t_salaries IS TABLE OF employees.salary%TYPE;
    
    l_emp_ids  t_emp_ids;
    l_salaries t_salaries;
    
    CURSOR emp_cursor IS
        SELECT employee_id, salary FROM employees;
BEGIN
    OPEN emp_cursor;
    
    LOOP
        -- Fetch 100 rows at a time (memory efficient)
        FETCH emp_cursor
        BULK COLLECT INTO l_emp_ids, l_salaries
        LIMIT 100;
        
        EXIT WHEN l_emp_ids.COUNT = 0;
        
        DBMS_OUTPUT.PUT_LINE('Processing batch of ' || l_emp_ids.COUNT);
        
        FOR i IN 1..l_emp_ids.COUNT LOOP
            -- Process each row
            NULL;
        END LOOP;
    END LOOP;
    
    CLOSE emp_cursor;
END;
/</code></pre>
        </div>
        
        <h3>FORALL - Update Many Rows Fast!</h3>
        
        <div class="example-box">
            <h4>📝 FORALL Example</h4>
            <pre><code>DECLARE
    TYPE t_emp_ids IS TABLE OF NUMBER;
    TYPE t_salaries IS TABLE OF NUMBER;
    
    l_emp_ids  t_emp_ids := t_emp_ids(100, 101, 102, 103);
    l_salaries t_salaries := t_salaries(50000, 60000, 70000, 80000);
BEGIN
    -- Update ALL rows in one operation (much faster!)
    FORALL i IN 1..l_emp_ids.COUNT
        UPDATE employees
        SET salary = l_salaries(i)
        WHERE employee_id = l_emp_ids(i);
    
    DBMS_OUTPUT.PUT_LINE('Updated ' || SQL%ROWCOUNT || ' rows');
    COMMIT;
END;
/</code></pre>
        </div>
        
        <h3>Collection Methods</h3>
        <table style="width:100%; margin: 1rem 0; border-collapse: collapse;">
            <tr style="background: var(--darker-bg);">
                <th style="padding: 0.75rem; text-align: left;">Method</th>
                <th style="padding: 0.75rem; text-align: left;">Description</th>
            </tr>
            <tr><td style="padding: 0.5rem; border-bottom: 1px solid var(--border-color);"><code>COUNT</code></td><td style="padding: 0.5rem; border-bottom: 1px solid var(--border-color);">Number of elements</td></tr>
            <tr><td style="padding: 0.5rem; border-bottom: 1px solid var(--border-color);"><code>EXISTS(i)</code></td><td style="padding: 0.5rem; border-bottom: 1px solid var(--border-color);">TRUE if element i exists</td></tr>
            <tr><td style="padding: 0.5rem; border-bottom: 1px solid var(--border-color);"><code>FIRST</code></td><td style="padding: 0.5rem; border-bottom: 1px solid var(--border-color);">First index</td></tr>
            <tr><td style="padding: 0.5rem; border-bottom: 1px solid var(--border-color);"><code>LAST</code></td><td style="padding: 0.5rem; border-bottom: 1px solid var(--border-color);">Last index</td></tr>
            <tr><td style="padding: 0.5rem; border-bottom: 1px solid var(--border-color);"><code>NEXT(i)</code></td><td style="padding: 0.5rem; border-bottom: 1px solid var(--border-color);">Index after i</td></tr>
            <tr><td style="padding: 0.5rem; border-bottom: 1px solid var(--border-color);"><code>PRIOR(i)</code></td><td style="padding: 0.5rem; border-bottom: 1px solid var(--border-color);">Index before i</td></tr>
            <tr><td style="padding: 0.5rem; border-bottom: 1px solid var(--border-color);"><code>EXTEND</code></td><td style="padding: 0.5rem; border-bottom: 1px solid var(--border-color);">Add element(s)</td></tr>
            <tr><td style="padding: 0.5rem; border-bottom: 1px solid var(--border-color);"><code>TRIM</code></td><td style="padding: 0.5rem; border-bottom: 1px solid var(--border-color);">Remove from end</td></tr>
            <tr><td style="padding: 0.5rem;"><code>DELETE</code></td><td style="padding: 0.5rem;">Remove element(s)</td></tr>
        </table>
        
        <div class="tip-box">
            Use BULK COLLECT and FORALL for any loop that processes database rows. It can be 10-100x faster than row-by-row processing!
        </div>
    `
};
