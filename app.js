// ===== Navigation & Section Management =====
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.remove('hidden');
    
    // Update nav active state
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
        }
    });
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Nav link click handlers
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionId = link.getAttribute('href').substring(1);
        showSection(sectionId);
    });
});

// ===== Query Builder =====
let currentQueryType = 'select';

function setQueryType(type) {
    currentQueryType = type;
    
    // Update button states
    document.querySelectorAll('.query-type-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.type === type) {
            btn.classList.add('active');
        }
    });
    
    // Show/hide relevant builder panels
    const builderIds = ['select-builder', 'insert-builder', 'update-builder', 'delete-builder', 'procedure-builder', 'function-builder'];
    builderIds.forEach(id => {
        document.getElementById(id).classList.add('hidden');
    });
    document.getElementById(type + '-builder').classList.remove('hidden');
    
    generateQuery();
}

function generateQuery() {
    let query = '';
    
    switch (currentQueryType) {
        case 'select':
            query = generateSelectQuery();
            break;
        case 'insert':
            query = generateInsertQuery();
            break;
        case 'update':
            query = generateUpdateQuery();
            break;
        case 'delete':
            query = generateDeleteQuery();
            break;
        case 'procedure':
            query = generateProcedureQuery();
            break;
        case 'function':
            query = generateFunctionQuery();
            break;
    }
    
    document.getElementById('generated-query').innerHTML = '<code>' + escapeHtml(query) + '</code>';
}

function generateSelectQuery() {
    const table = document.getElementById('table-name').value || 'table_name';
    const columns = document.getElementById('columns').value || '*';
    const whereCol = document.getElementById('where-column').value;
    const whereOp = document.getElementById('where-operator').value;
    const whereVal = document.getElementById('where-value').value;
    const orderBy = document.getElementById('order-by').value;
    const limit = document.getElementById('row-limit').value;
    
    let query = `SELECT ${columns}\nFROM ${table}`;
    
    if (whereCol && whereVal) {
        if (whereOp === 'IS NULL' || whereOp === 'IS NOT NULL') {
            query += `\nWHERE ${whereCol} ${whereOp}`;
        } else if (whereOp === 'IN') {
            query += `\nWHERE ${whereCol} IN (${whereVal})`;
        } else if (whereOp === 'BETWEEN') {
            query += `\nWHERE ${whereCol} BETWEEN ${whereVal}`;
        } else if (whereOp === 'LIKE') {
            query += `\nWHERE ${whereCol} LIKE '${whereVal}'`;
        } else {
            const val = isNaN(whereVal) ? `'${whereVal}'` : whereVal;
            query += `\nWHERE ${whereCol} ${whereOp} ${val}`;
        }
    }
    
    if (orderBy) {
        query += `\nORDER BY ${orderBy}`;
    }
    
    if (limit) {
        query = `SELECT * FROM (\n  ${query.replace(/\n/g, '\n  ')}\n)\nWHERE ROWNUM <= ${limit}`;
    }
    
    query += ';';
    return query;
}

function generateInsertQuery() {
    const table = document.getElementById('insert-table').value || 'table_name';
    const columns = document.getElementById('insert-columns').value;
    const values = document.getElementById('insert-values').value;
    
    let query = `INSERT INTO ${table}`;
    
    if (columns) {
        query += ` (${columns})`;
    }
    
    if (values) {
        query += `\nVALUES (${values})`;
    } else {
        query += `\nVALUES (value1, value2, ...)`;
    }
    
    query += ';';
    return query;
}

function generateUpdateQuery() {
    const table = document.getElementById('update-table').value || 'table_name';
    const setClause = document.getElementById('update-set').value || 'column = value';
    const whereClause = document.getElementById('update-where').value;
    
    let query = `UPDATE ${table}\nSET ${setClause}`;
    
    if (whereClause) {
        query += `\nWHERE ${whereClause}`;
    }
    
    query += ';';
    return query;
}

function generateDeleteQuery() {
    const table = document.getElementById('delete-table').value || 'table_name';
    const whereClause = document.getElementById('delete-where').value;
    
    let query = `DELETE FROM ${table}`;
    
    if (whereClause) {
        query += `\nWHERE ${whereClause}`;
    }
    
    query += ';';
    return query;
}

function generateProcedureQuery() {
    const name = document.getElementById('proc-name').value || 'procedure_name';
    const params = document.getElementById('proc-params').value;
    const body = document.getElementById('proc-body').value || '-- Your code here\n    NULL;';
    
    let query = `CREATE OR REPLACE PROCEDURE ${name}`;
    
    if (params) {
        query += ` (\n    ${params}\n)`;
    }
    
    query += ` AS\nBEGIN\n    ${body.replace(/\n/g, '\n    ')}\nEND ${name};\n/`;
    
    return query;
}

function generateFunctionQuery() {
    const name = document.getElementById('func-name').value || 'function_name';
    const params = document.getElementById('func-params').value;
    const returnType = document.getElementById('func-return').value || 'VARCHAR2';
    const body = document.getElementById('func-body').value || 'RETURN NULL;';
    
    let query = `CREATE OR REPLACE FUNCTION ${name}`;
    
    if (params) {
        query += ` (\n    ${params}\n)`;
    }
    
    query += ` RETURN ${returnType} AS\n    v_result ${returnType};\nBEGIN\n    ${body.replace(/\n/g, '\n    ')}\nEND ${name};\n/`;
    
    return query;
}

function copyQuery() {
    const code = document.querySelector('#generated-query code').textContent;
    navigator.clipboard.writeText(code).then(() => {
        showToast('Query copied to clipboard!');
    });
}

function sendToPlayground() {
    const code = document.querySelector('#generated-query code').textContent;
    document.getElementById('code-editor').value = code;
    showSection('playground');
}

// ===== Playground =====
const examples = {
    hello: `-- Hello World in PL/SQL
DECLARE
    v_message VARCHAR2(100) := 'Hello, PL/SQL World!';
BEGIN
    DBMS_OUTPUT.PUT_LINE(v_message);
END;
/`,
    
    variables: `-- Variables and Data Types
DECLARE
    v_name      VARCHAR2(50) := 'John Smith';
    v_age       NUMBER(3) := 30;
    v_salary    NUMBER(10,2) := 75000.50;
    v_hire_date DATE := SYSDATE;
    v_active    BOOLEAN := TRUE;
BEGIN
    DBMS_OUTPUT.PUT_LINE('Name: ' || v_name);
    DBMS_OUTPUT.PUT_LINE('Age: ' || v_age);
    DBMS_OUTPUT.PUT_LINE('Salary: $' || v_salary);
    DBMS_OUTPUT.PUT_LINE('Hire Date: ' || TO_CHAR(v_hire_date, 'DD-MON-YYYY'));
    
    IF v_active THEN
        DBMS_OUTPUT.PUT_LINE('Status: Active Employee');
    END IF;
END;
/`,
    
    ifelse: `-- IF-THEN-ELSE Example
DECLARE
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
    
    DBMS_OUTPUT.PUT_LINE('Score: ' || v_score || ' => Grade: ' || v_grade);
END;
/`,
    
    loop: `-- Basic LOOP Example
DECLARE
    v_counter NUMBER := 1;
BEGIN
    DBMS_OUTPUT.PUT_LINE('Counting from 1 to 5:');
    
    LOOP
        DBMS_OUTPUT.PUT_LINE('Counter: ' || v_counter);
        v_counter := v_counter + 1;
        
        EXIT WHEN v_counter > 5;
    END LOOP;
    
    DBMS_OUTPUT.PUT_LINE('Loop completed!');
END;
/`,
    
    forloop: `-- FOR LOOP Examples
BEGIN
    -- Forward loop
    DBMS_OUTPUT.PUT_LINE('Forward loop (1 to 5):');
    FOR i IN 1..5 LOOP
        DBMS_OUTPUT.PUT_LINE('  i = ' || i);
    END LOOP;
    
    -- Reverse loop
    DBMS_OUTPUT.PUT_LINE('Reverse loop (5 to 1):');
    FOR i IN REVERSE 1..5 LOOP
        DBMS_OUTPUT.PUT_LINE('  i = ' || i);
    END LOOP;
    
    -- Nested loops
    DBMS_OUTPUT.PUT_LINE('Multiplication table (3x3):');
    FOR i IN 1..3 LOOP
        FOR j IN 1..3 LOOP
            DBMS_OUTPUT.PUT_LINE(i || ' x ' || j || ' = ' || (i * j));
        END LOOP;
    END LOOP;
END;
/`,
    
    cursor: `-- Cursor Example
DECLARE
    -- Define the cursor
    CURSOR emp_cursor IS
        SELECT employee_id, first_name, salary
        FROM employees
        WHERE department_id = 10;
    
    -- Variables to hold cursor data
    v_emp_id    employees.employee_id%TYPE;
    v_name      employees.first_name%TYPE;
    v_salary    employees.salary%TYPE;
BEGIN
    DBMS_OUTPUT.PUT_LINE('Employees in Department 10:');
    DBMS_OUTPUT.PUT_LINE('---------------------------');
    
    -- Open, fetch, and close cursor
    OPEN emp_cursor;
    
    LOOP
        FETCH emp_cursor INTO v_emp_id, v_name, v_salary;
        EXIT WHEN emp_cursor%NOTFOUND;
        
        DBMS_OUTPUT.PUT_LINE(
            'ID: ' || v_emp_id || 
            ' | Name: ' || v_name || 
            ' | Salary: $' || v_salary
        );
    END LOOP;
    
    CLOSE emp_cursor;
    
    -- Alternative: Cursor FOR loop (simpler!)
    DBMS_OUTPUT.PUT_LINE('');
    DBMS_OUTPUT.PUT_LINE('Using Cursor FOR loop:');
    FOR emp_rec IN emp_cursor LOOP
        DBMS_OUTPUT.PUT_LINE('Employee: ' || emp_rec.first_name);
    END LOOP;
END;
/`,
    
    procedure: `-- Simple Procedure Example
CREATE OR REPLACE PROCEDURE give_raise (
    p_employee_id IN  NUMBER,
    p_raise_pct   IN  NUMBER,
    p_new_salary  OUT NUMBER
) AS
    v_current_salary NUMBER;
BEGIN
    -- Get current salary
    SELECT salary INTO v_current_salary
    FROM employees
    WHERE employee_id = p_employee_id;
    
    -- Calculate new salary
    p_new_salary := v_current_salary * (1 + p_raise_pct / 100);
    
    -- Update the salary
    UPDATE employees
    SET salary = p_new_salary
    WHERE employee_id = p_employee_id;
    
    DBMS_OUTPUT.PUT_LINE('Salary updated from $' || 
                          v_current_salary || ' to $' || 
                          p_new_salary);
    
    COMMIT;
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        DBMS_OUTPUT.PUT_LINE('Employee not found!');
    WHEN OTHERS THEN
        DBMS_OUTPUT.PUT_LINE('Error: ' || SQLERRM);
        ROLLBACK;
END give_raise;
/

-- Call the procedure
DECLARE
    v_new_salary NUMBER;
BEGIN
    give_raise(100, 10, v_new_salary);
    DBMS_OUTPUT.PUT_LINE('New salary: $' || v_new_salary);
END;
/`,
    
    function: `-- Simple Function Example
CREATE OR REPLACE FUNCTION calculate_bonus (
    p_salary      IN NUMBER,
    p_performance IN VARCHAR2
) RETURN NUMBER AS
    v_bonus_pct NUMBER;
    v_bonus     NUMBER;
BEGIN
    -- Determine bonus percentage based on performance
    CASE p_performance
        WHEN 'Excellent' THEN v_bonus_pct := 0.20;
        WHEN 'Good'      THEN v_bonus_pct := 0.15;
        WHEN 'Average'   THEN v_bonus_pct := 0.10;
        WHEN 'Poor'      THEN v_bonus_pct := 0.05;
        ELSE v_bonus_pct := 0;
    END CASE;
    
    -- Calculate bonus
    v_bonus := p_salary * v_bonus_pct;
    
    RETURN v_bonus;
END calculate_bonus;
/

-- Using the function
DECLARE
    v_salary NUMBER := 50000;
    v_bonus  NUMBER;
BEGIN
    v_bonus := calculate_bonus(v_salary, 'Excellent');
    DBMS_OUTPUT.PUT_LINE('Salary: $' || v_salary);
    DBMS_OUTPUT.PUT_LINE('Bonus: $' || v_bonus);
    DBMS_OUTPUT.PUT_LINE('Total: $' || (v_salary + v_bonus));
END;
/`,
    
    exception: `-- Exception Handling Example
DECLARE
    v_employee_name VARCHAR2(100);
    v_salary        NUMBER;
    v_result        NUMBER;
BEGIN
    -- Example 1: NO_DATA_FOUND
    BEGIN
        SELECT first_name, salary 
        INTO v_employee_name, v_salary
        FROM employees
        WHERE employee_id = 99999; -- Non-existent ID
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            DBMS_OUTPUT.PUT_LINE('Error: Employee not found');
            v_employee_name := 'Unknown';
            v_salary := 0;
    END;
    
    -- Example 2: ZERO_DIVIDE
    BEGIN
        v_result := 100 / 0;
    EXCEPTION
        WHEN ZERO_DIVIDE THEN
            DBMS_OUTPUT.PUT_LINE('Error: Cannot divide by zero');
            v_result := 0;
    END;
    
    -- Example 3: Custom exception
    DECLARE
        e_invalid_salary EXCEPTION;
    BEGIN
        v_salary := -1000;
        IF v_salary < 0 THEN
            RAISE e_invalid_salary;
        END IF;
    EXCEPTION
        WHEN e_invalid_salary THEN
            DBMS_OUTPUT.PUT_LINE('Error: Salary cannot be negative');
    END;
    
    -- Example 4: WHEN OTHERS (catch all)
    BEGIN
        -- Some operation that might fail
        NULL;
    EXCEPTION
        WHEN OTHERS THEN
            DBMS_OUTPUT.PUT_LINE('Unexpected error: ' || SQLERRM);
            DBMS_OUTPUT.PUT_LINE('Error code: ' || SQLCODE);
    END;
    
    DBMS_OUTPUT.PUT_LINE('Program completed with error handling!');
END;
/`,
    
    trigger: `-- Trigger Example
CREATE OR REPLACE TRIGGER trg_employee_audit
BEFORE INSERT OR UPDATE OR DELETE ON employees
FOR EACH ROW
DECLARE
    v_action VARCHAR2(10);
BEGIN
    -- Determine the action type
    IF INSERTING THEN
        v_action := 'INSERT';
    ELSIF UPDATING THEN
        v_action := 'UPDATE';
    ELSIF DELETING THEN
        v_action := 'DELETE';
    END IF;
    
    -- Log to audit table
    INSERT INTO employee_audit (
        audit_id,
        action_type,
        employee_id,
        old_salary,
        new_salary,
        changed_by,
        changed_date
    ) VALUES (
        audit_seq.NEXTVAL,
        v_action,
        NVL(:NEW.employee_id, :OLD.employee_id),
        :OLD.salary,
        :NEW.salary,
        USER,
        SYSDATE
    );
    
    -- Prevent salary reduction of more than 20%
    IF UPDATING('SALARY') THEN
        IF :NEW.salary < :OLD.salary * 0.8 THEN
            RAISE_APPLICATION_ERROR(
                -20001, 
                'Salary reduction cannot exceed 20%'
            );
        END IF;
    END IF;
END trg_employee_audit;
/`
};

const challenges = {
    calc: {
        title: 'Calculator Challenge',
        description: 'Create a function called add_numbers that takes two numbers as parameters and returns their sum.',
        template: `-- Challenge: Create an add_numbers function
CREATE OR REPLACE FUNCTION add_numbers (
    -- Add your parameters here
) RETURN NUMBER AS
BEGIN
    -- Your code here
    NULL;
END add_numbers;
/

-- Test your function:
BEGIN
    DBMS_OUTPUT.PUT_LINE('5 + 3 = ' || add_numbers(5, 3));
    DBMS_OUTPUT.PUT_LINE('10 + 20 = ' || add_numbers(10, 20));
END;
/`
    },
    grade: {
        title: 'Grade Calculator Challenge',
        description: 'Write an IF-ELSE block that assigns letter grades: A (90+), B (80-89), C (70-79), D (60-69), F (below 60)',
        template: `-- Challenge: Grade Calculator
DECLARE
    v_score NUMBER := 85;  -- Try different scores!
    v_grade VARCHAR2(1);
BEGIN
    -- Your IF-ELSE code here
    
    
    DBMS_OUTPUT.PUT_LINE('Score: ' || v_score);
    DBMS_OUTPUT.PUT_LINE('Grade: ' || v_grade);
END;
/`
    },
    factorial: {
        title: 'Factorial Challenge',
        description: 'Calculate the factorial of a number using a loop. For example, 5! = 5 × 4 × 3 × 2 × 1 = 120',
        template: `-- Challenge: Calculate Factorial
DECLARE
    v_number    NUMBER := 5;  -- Calculate factorial of this number
    v_factorial NUMBER := 1;
    v_counter   NUMBER;
BEGIN
    -- Your loop code here
    
    
    DBMS_OUTPUT.PUT_LINE(v_number || '! = ' || v_factorial);
END;
/`
    },
    salary: {
        title: 'Salary Update Challenge',
        description: 'Create a procedure that gives a percentage raise to all employees in a specific department.',
        template: `-- Challenge: Create update_department_salary procedure
CREATE OR REPLACE PROCEDURE update_department_salary (
    p_dept_id   IN NUMBER,
    p_raise_pct IN NUMBER
) AS
BEGIN
    -- Your code here:
    -- 1. Update salaries for all employees in the department
    -- 2. Print how many employees were updated
    -- 3. Handle any exceptions
    
    NULL;
END update_department_salary;
/

-- Test your procedure:
BEGIN
    update_department_salary(10, 5); -- Give 5% raise to dept 10
END;
/`
    }
};

function loadExample() {
    const select = document.getElementById('example-select');
    const exampleKey = select.value;
    if (exampleKey && examples[exampleKey]) {
        document.getElementById('code-editor').value = examples[exampleKey];
    }
    select.value = '';
}

function loadChallenge(challengeKey) {
    if (challenges[challengeKey]) {
        document.getElementById('code-editor').value = challenges[challengeKey].template;
        analyzeCode();
        
        // Update output to show challenge info
        const output = document.getElementById('playground-output');
        output.innerHTML = `
            <div class="output-section">
                <h4><i class="fas fa-trophy"></i> ${challenges[challengeKey].title}</h4>
                <p>${challenges[challengeKey].description}</p>
            </div>
            <div class="output-section">
                <h4><i class="fas fa-lightbulb"></i> Hints</h4>
                <ul>
                    <li>Look at the example code in the editor</li>
                    <li>Replace the NULL or placeholder comments with your code</li>
                    <li>Click "Analyze Code" to check your solution</li>
                </ul>
            </div>
        `;
    }
}

function formatCode() {
    let code = document.getElementById('code-editor').value;
    
    // Basic formatting
    const keywords = ['DECLARE', 'BEGIN', 'END', 'IF', 'THEN', 'ELSE', 'ELSIF', 'END IF', 
                      'LOOP', 'END LOOP', 'FOR', 'WHILE', 'CASE', 'END CASE', 'WHEN',
                      'EXCEPTION', 'CREATE', 'PROCEDURE', 'FUNCTION', 'RETURN', 'AS', 'IS',
                      'SELECT', 'FROM', 'WHERE', 'INSERT', 'UPDATE', 'DELETE', 'INTO',
                      'SET', 'VALUES', 'AND', 'OR', 'NOT', 'NULL', 'IN', 'OUT', 'CURSOR',
                      'OPEN', 'FETCH', 'CLOSE', 'EXIT', 'COMMIT', 'ROLLBACK'];
    
    keywords.forEach(kw => {
        const regex = new RegExp('\\b' + kw + '\\b', 'gi');
        code = code.replace(regex, kw);
    });
    
    document.getElementById('code-editor').value = code;
    showToast('Code formatted!');
}

function clearEditor() {
    document.getElementById('code-editor').value = '';
    document.getElementById('playground-output').innerHTML = `
        <div class="output-section">
            <h4><i class="fas fa-info-circle"></i> Code Analysis</h4>
            <p class="placeholder-text">Click "Analyze Code" to see the analysis of your PL/SQL code.</p>
        </div>
    `;
}

function analyzeCode() {
    const code = document.getElementById('code-editor').value;
    const output = document.getElementById('playground-output');
    
    let analysis = [];
    let structure = [];
    let suggestions = [];
    let simulatedOutput = [];
    
    // Detect code structure
    if (code.match(/\bDECLARE\b/i)) {
        structure.push('Anonymous PL/SQL Block');
    }
    if (code.match(/\bCREATE\s+(OR\s+REPLACE\s+)?PROCEDURE\b/i)) {
        structure.push('Stored Procedure');
        const procMatch = code.match(/PROCEDURE\s+(\w+)/i);
        if (procMatch) {
            analysis.push(`Procedure name: <code>${procMatch[1]}</code>`);
        }
    }
    if (code.match(/\bCREATE\s+(OR\s+REPLACE\s+)?FUNCTION\b/i)) {
        structure.push('Stored Function');
        const funcMatch = code.match(/FUNCTION\s+(\w+)/i);
        if (funcMatch) {
            analysis.push(`Function name: <code>${funcMatch[1]}</code>`);
        }
    }
    if (code.match(/\bCREATE\s+(OR\s+REPLACE\s+)?TRIGGER\b/i)) {
        structure.push('Database Trigger');
    }
    if (code.match(/\bCURSOR\b/i)) {
        structure.push('Uses Cursors');
    }
    
    // Detect variables
    const varMatches = code.matchAll(/(\w+)\s+(VARCHAR2|NUMBER|DATE|BOOLEAN|INTEGER|CLOB|%TYPE|%ROWTYPE)[\s(]/gi);
    const variables = [...varMatches].map(m => m[1]);
    if (variables.length > 0) {
        analysis.push(`Variables declared: <code>${variables.slice(0, 5).join('</code>, <code>')}</code>${variables.length > 5 ? '...' : ''}`);
    }
    
    // Detect control structures
    if (code.match(/\bIF\b.*\bTHEN\b/i)) {
        analysis.push('Uses IF-THEN-ELSE control flow');
    }
    if (code.match(/\bCASE\b/i)) {
        analysis.push('Uses CASE statement');
    }
    if (code.match(/\bLOOP\b/i)) {
        if (code.match(/\bFOR\s+\w+\s+IN\b/i)) {
            analysis.push('Uses FOR loop');
        }
        if (code.match(/\bWHILE\b/i)) {
            analysis.push('Uses WHILE loop');
        }
        if (code.match(/\bEXIT\s+WHEN\b/i)) {
            analysis.push('Uses basic LOOP with EXIT WHEN');
        }
    }
    
    // Detect DML operations
    if (code.match(/\bSELECT\b/i)) {
        analysis.push('Contains SELECT statement');
    }
    if (code.match(/\bINSERT\b/i)) {
        analysis.push('Contains INSERT statement');
    }
    if (code.match(/\bUPDATE\b/i)) {
        analysis.push('Contains UPDATE statement');
    }
    if (code.match(/\bDELETE\b/i)) {
        analysis.push('Contains DELETE statement');
    }
    
    // Detect exception handling
    if (code.match(/\bEXCEPTION\b/i)) {
        analysis.push('Includes exception handling ✓');
        if (code.match(/\bWHEN\s+OTHERS\b/i)) {
            analysis.push('Has catch-all WHEN OTHERS handler');
        }
    } else if (code.match(/\b(SELECT|INSERT|UPDATE|DELETE)\b/i)) {
        suggestions.push('Consider adding exception handling for database operations');
    }
    
    // Detect output statements
    const outputMatches = code.matchAll(/DBMS_OUTPUT\.PUT_LINE\s*\(\s*['"]?([^)]+)['"]?\s*\)/gi);
    [...outputMatches].forEach(match => {
        let outputText = match[1];
        // Simulate simple string outputs
        if (outputText.startsWith("'") || outputText.startsWith('"')) {
            outputText = outputText.replace(/^['"]|['"]$/g, '');
            simulatedOutput.push(outputText);
        } else {
            simulatedOutput.push(`[${outputText}]`);
        }
    });
    
    // Code quality suggestions
    if (!code.match(/\bCOMMIT\b|\bROLLBACK\b/i) && code.match(/\b(INSERT|UPDATE|DELETE)\b/i)) {
        suggestions.push('Consider adding COMMIT or ROLLBACK for transaction control');
    }
    if (code.match(/SELECT\s+\*\s+FROM/i)) {
        suggestions.push('Consider specifying column names instead of SELECT *');
    }
    if (code.length > 50 && !code.match(/--/)) {
        suggestions.push('Consider adding comments to explain your code');
    }
    
    // Build output HTML
    let html = '';
    
    if (structure.length > 0) {
        html += `
            <div class="output-section">
                <h4><i class="fas fa-cubes"></i> Code Structure</h4>
                <p>${structure.join(' • ')}</p>
            </div>
        `;
    }
    
    if (analysis.length > 0) {
        html += `
            <div class="output-section">
                <h4><i class="fas fa-search"></i> Analysis</h4>
                <ul>
                    ${analysis.map(a => `<li>${a}</li>`).join('')}
                </ul>
            </div>
        `;
    }
    
    if (simulatedOutput.length > 0) {
        html += `
            <div class="output-section">
                <h4><i class="fas fa-terminal"></i> Expected Output (DBMS_OUTPUT)</h4>
                <pre><code>${simulatedOutput.join('\n')}</code></pre>
            </div>
        `;
    }
    
    if (suggestions.length > 0) {
        html += `
            <div class="output-section">
                <h4><i class="fas fa-lightbulb"></i> Suggestions</h4>
                <ul>
                    ${suggestions.map(s => `<li class="warning-text">${s}</li>`).join('')}
                </ul>
            </div>
        `;
    }
    
    // Syntax check
    const errors = checkSyntax(code);
    if (errors.length > 0) {
        html += `
            <div class="output-section">
                <h4><i class="fas fa-exclamation-circle"></i> Potential Issues</h4>
                <ul>
                    ${errors.map(e => `<li class="error-text">${e}</li>`).join('')}
                </ul>
            </div>
        `;
    } else {
        html += `
            <div class="output-section">
                <h4><i class="fas fa-check-circle"></i> Syntax Check</h4>
                <p class="success-text">No obvious syntax issues detected!</p>
            </div>
        `;
    }
    
    output.innerHTML = html;
}

function checkSyntax(code) {
    const errors = [];
    
    // Check for matching BEGIN/END
    const beginCount = (code.match(/\bBEGIN\b/gi) || []).length;
    const endCount = (code.match(/\bEND\s*[;\w]/gi) || []).length;
    if (beginCount > endCount) {
        errors.push('Missing END statement(s) - each BEGIN needs a matching END');
    }
    
    // Check IF/END IF matching
    const ifCount = (code.match(/\bIF\b/gi) || []).length;
    const endIfCount = (code.match(/\bEND\s+IF\b/gi) || []).length;
    if (ifCount > endIfCount) {
        errors.push('Missing END IF - each IF needs END IF');
    }
    
    // Check LOOP/END LOOP matching
    const loopCount = (code.match(/\bLOOP\b/gi) || []).length;
    const endLoopCount = (code.match(/\bEND\s+LOOP\b/gi) || []).length;
    if (loopCount > endLoopCount) {
        errors.push('Missing END LOOP - each LOOP needs END LOOP');
    }
    
    // Check for missing semicolons after common statements
    if (code.match(/\bEND\b\s*\n\s*\//)) {
        errors.push('Missing semicolon before / - END should have a semicolon');
    }
    
    // Check DECLARE block
    if (code.match(/\bDECLARE\b/i) && !code.match(/\bBEGIN\b/i)) {
        errors.push('DECLARE block requires a BEGIN...END block');
    }
    
    // Check function RETURN
    if (code.match(/\bFUNCTION\b/i) && !code.match(/\bRETURN\b/i)) {
        errors.push('Function must have a RETURN statement');
    }
    
    return errors;
}

function explainCode() {
    const code = document.getElementById('code-editor').value;
    const output = document.getElementById('playground-output');
    
    let explanation = [];
    
    // Line by line explanation for learning
    const lines = code.split('\n');
    
    explanation.push('<h4><i class="fas fa-book-reader"></i> Code Explanation</h4>');
    explanation.push('<div class="explanation-content">');
    
    lines.forEach((line, index) => {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('--')) return;
        
        let desc = '';
        
        if (trimmed.match(/^DECLARE\b/i)) {
            desc = '<strong>DECLARE</strong> - Start of variable declaration section';
        } else if (trimmed.match(/^BEGIN\b/i)) {
            desc = '<strong>BEGIN</strong> - Start of executable code section';
        } else if (trimmed.match(/^END[\s;]/i)) {
            desc = '<strong>END</strong> - End of the code block';
        } else if (trimmed.match(/^\w+\s+(VARCHAR2|NUMBER|DATE|BOOLEAN)/i)) {
            desc = `<strong>Variable Declaration</strong> - Declaring a variable with its data type`;
        } else if (trimmed.match(/^IF\b/i)) {
            desc = '<strong>IF</strong> - Start of conditional statement';
        } else if (trimmed.match(/^ELSIF\b/i)) {
            desc = '<strong>ELSIF</strong> - Alternative condition (else if)';
        } else if (trimmed.match(/^ELSE\b/i)) {
            desc = '<strong>ELSE</strong> - Default case when no conditions match';
        } else if (trimmed.match(/^END\s+IF/i)) {
            desc = '<strong>END IF</strong> - End of IF statement';
        } else if (trimmed.match(/^FOR\b.*\bLOOP\b/i)) {
            desc = '<strong>FOR LOOP</strong> - Iterate a specific number of times';
        } else if (trimmed.match(/^WHILE\b.*\bLOOP\b/i)) {
            desc = '<strong>WHILE LOOP</strong> - Loop while condition is true';
        } else if (trimmed.match(/^LOOP\b/i)) {
            desc = '<strong>LOOP</strong> - Start of basic loop';
        } else if (trimmed.match(/^END\s+LOOP/i)) {
            desc = '<strong>END LOOP</strong> - End of loop';
        } else if (trimmed.match(/^EXIT\s+WHEN\b/i)) {
            desc = '<strong>EXIT WHEN</strong> - Exit loop when condition is true';
        } else if (trimmed.match(/DBMS_OUTPUT\.PUT_LINE/i)) {
            desc = '<strong>DBMS_OUTPUT.PUT_LINE</strong> - Print output to console';
        } else if (trimmed.match(/^EXCEPTION\b/i)) {
            desc = '<strong>EXCEPTION</strong> - Start of error handling section';
        } else if (trimmed.match(/^WHEN\s+\w+\s+THEN/i)) {
            desc = '<strong>WHEN...THEN</strong> - Handle specific exception';
        } else if (trimmed.match(/^CREATE.*PROCEDURE\b/i)) {
            desc = '<strong>CREATE PROCEDURE</strong> - Define a stored procedure';
        } else if (trimmed.match(/^CREATE.*FUNCTION\b/i)) {
            desc = '<strong>CREATE FUNCTION</strong> - Define a stored function';
        } else if (trimmed.match(/^CREATE.*TRIGGER\b/i)) {
            desc = '<strong>CREATE TRIGGER</strong> - Define a database trigger';
        } else if (trimmed.match(/^SELECT\b/i)) {
            desc = '<strong>SELECT</strong> - Query data from table(s)';
        } else if (trimmed.match(/^INSERT\b/i)) {
            desc = '<strong>INSERT</strong> - Add new row(s) to a table';
        } else if (trimmed.match(/^UPDATE\b/i)) {
            desc = '<strong>UPDATE</strong> - Modify existing row(s)';
        } else if (trimmed.match(/^DELETE\b/i)) {
            desc = '<strong>DELETE</strong> - Remove row(s) from a table';
        } else if (trimmed.match(/^COMMIT\b/i)) {
            desc = '<strong>COMMIT</strong> - Save all changes permanently';
        } else if (trimmed.match(/^ROLLBACK\b/i)) {
            desc = '<strong>ROLLBACK</strong> - Undo all uncommitted changes';
        } else if (trimmed.match(/^CURSOR\b/i)) {
            desc = '<strong>CURSOR</strong> - Define a cursor for row-by-row processing';
        } else if (trimmed.match(/^OPEN\b/i)) {
            desc = '<strong>OPEN</strong> - Open cursor to start fetching';
        } else if (trimmed.match(/^FETCH\b/i)) {
            desc = '<strong>FETCH</strong> - Retrieve next row from cursor';
        } else if (trimmed.match(/^CLOSE\b/i)) {
            desc = '<strong>CLOSE</strong> - Close cursor and release resources';
        } else if (trimmed === '/') {
            desc = '<strong>/</strong> - Execute the PL/SQL block';
        }
        
        if (desc) {
            explanation.push(`<p><code>Line ${index + 1}:</code> ${desc}</p>`);
        }
    });
    
    explanation.push('</div>');
    
    // Add learning tips
    explanation.push(`
        <div class="output-section" style="margin-top: 1rem;">
            <h4><i class="fas fa-graduation-cap"></i> Learning Tips</h4>
            <ul>
                <li>PL/SQL blocks always have <code>BEGIN</code> and <code>END</code></li>
                <li>Use <code>DECLARE</code> before <code>BEGIN</code> to define variables</li>
                <li>End each statement with a semicolon <code>;</code></li>
                <li>Use <code>/</code> on a new line to execute anonymous blocks</li>
                <li>Always handle exceptions in production code</li>
            </ul>
        </div>
    `);
    
    output.innerHTML = explanation.join('');
}

// ===== Reference Section =====
function showReference(refId) {
    // Hide all reference content
    document.querySelectorAll('.reference-content').forEach(content => {
        content.classList.add('hidden');
    });
    
    // Show selected reference
    document.getElementById('ref-' + refId).classList.remove('hidden');
    
    // Update nav buttons
    document.querySelectorAll('.ref-nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

function copySnippet(button) {
    const pre = button.previousElementSibling;
    const code = pre.querySelector('code').textContent;
    navigator.clipboard.writeText(code).then(() => {
        showToast('Snippet copied!');
    });
}

// ===== Modal Functions =====
function loadLesson(lessonKey) {
    const content = lessons[lessonKey];
    if (content) {
        document.getElementById('lesson-content').innerHTML = content;
        document.getElementById('lesson-modal').classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    document.getElementById('lesson-modal').classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Close modal when clicking outside
document.getElementById('lesson-modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('lesson-modal')) {
        closeModal();
    }
});

// ===== Utility Functions =====
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 2000);
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    generateQuery();
});
