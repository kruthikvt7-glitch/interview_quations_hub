/* =========================================
   Interview Questions Hub - JavaScript
   Features:
   1. Student Login / Register (Supabase Auth)
   2. Student Dashboard & Synced Progress
   3. Global Search + Technical & Company Search
   4. Engineering Students Quiz (30 MCQs, 8 categories)
   5. Shared PDF Notes Upload (Supabase Storage)
   6. Community Question Sharing with Helpful Votes
   ========================================= */

// ---------- Supabase Configuration ----------
const SUPABASE_URL = "https://zbfirhyoqlhjyydezhlt.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Ar0qPFUIj-kH_kYQ3_HASg_MI0nxKDo";
const PDF_BUCKET_NAME = "pdf-notes";

const sb =
    typeof window !== "undefined" &&
    window.supabase &&
    typeof window.supabase.createClient === "function"
        ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
        : null;

// ---------- Local Fallback Storage Keys ----------
const USERS_KEY = "iqh_users";
const SESSION_KEY = "iqh_current_user";
const UPLOAD_STORAGE_KEY = "iqh_student_uploads";
const REVISED_STORAGE_KEY = "iqh_revised_ids";
const QUIZ_STATS_KEY = "iqh_quiz_stats";

const PDF_DB_NAME = "iqh_pdf_db";
const PDF_STORE_NAME = "pdfs";
const MAX_PDF_BYTES = 10 * 1024 * 1024; // 10 MB

// ---------- 1. Technical Questions Data ----------
const TECH_QUESTIONS = [
    // C Programming
    {
        id: "c1",
        topic: "C Programming",
        question: "What is a variable in C?",
        answer: "A variable is a named memory location used to store data whose value can change while the program runs.",
        code: "int age = 18;\nfloat marks = 89.5;"
    },
    {
        id: "c2",
        topic: "C Programming",
        question: "What is a pointer in C?",
        answer: "A pointer is a variable that stores the memory address of another variable.",
        code: "int x = 10;\nint *p = &x; // address of x"
    },
    {
        id: "c3",
        topic: "C Programming",
        question: "What is the difference between = and == in C?",
        answer: "= is the assignment operator used to assign a value, while == is the equality operator used to compare two values."
    },
    {
        id: "c4",
        topic: "C Programming",
        question: "What is a loop? Name the loops in C.",
        answer: "A loop repeats a block of code while a condition is true. C has three loops: for, while, and do-while."
    },
    {
        id: "c5",
        topic: "C Programming",
        question: "What is a data type in C? Give examples.",
        answer: "A data type tells the compiler what kind of value a variable can store. Common types are int (whole numbers), float (decimals), char (single character), and double.",
        code: "int n = 5;\nchar grade = 'A';"
    },
    {
        id: "c6",
        topic: "C Programming",
        question: "What is the purpose of #include <stdio.h>?",
        answer: "It includes the Standard Input Output header file so your program can use functions like printf() and scanf()."
    },
    {
        id: "c7",
        topic: "C Programming",
        question: "What is an array in C?",
        answer: "An array stores multiple values of the same data type in continuous memory locations under one name.",
        code: "int marks[3] = {80, 85, 90};"
    },
    {
        id: "c8",
        topic: "C Programming",
        question: "What is the difference between break and continue?",
        answer: "break stops the loop completely and exits it. continue skips the rest of the current step and jumps to the next loop iteration."
    },
    {
        id: "c9",
        topic: "C Programming",
        question: "What is a function in C?",
        answer: "A function is a named block of code that performs a specific task. Functions make programs easier to read, test, and reuse."
    },
    {
        id: "c10",
        topic: "C Programming",
        question: "What is the difference between printf() and scanf()?",
        answer: "printf() displays output on the screen, while scanf() reads input typed by the user from the keyboard.",
        code: "printf(\"Enter age: \");\nscanf(\"%d\", &age);"
    },

    // Python
    {
        id: "py1",
        topic: "Python",
        question: "What is Python?",
        answer: "Python is a high-level, interpreted programming language known for its simple, English-like syntax and readability.",
        code: "print(\"Hello, Placements!\")"
    },
    {
        id: "py2",
        topic: "Python",
        question: "What is the difference between a list and a tuple?",
        answer: "A list is mutable (you can change, add, or remove items) using []. A tuple is immutable (cannot be changed) using ()."
    },
    {
        id: "py3",
        topic: "Python",
        question: "What is indentation in Python?",
        answer: "Python uses whitespace (usually 4 spaces) at the start of a line to define code blocks instead of curly braces {}."
    },
    {
        id: "py4",
        topic: "Python",
        question: "What is a dictionary in Python?",
        answer: "A dictionary stores data in key-value pairs inside curly braces {}.",
        code: "student = {\"name\": \"Riya\", \"sem\": 1}"
    },
    {
        id: "py5",
        topic: "Python",
        question: "What is a variable in Python? Do we declare its type?",
        answer: "A variable stores a value in memory. Python is dynamically typed, so you do not need to write int or str before creating a variable.",
        code: "name = \"Aarav\"\nage = 18"
    },
    {
        id: "py6",
        topic: "Python",
        question: "How do you write comments in Python?",
        answer: "Use the # symbol for a single-line comment. Comments explain your code and are ignored when Python runs the program.",
        code: "# This prints a greeting\nprint(\"Hi!\")"
    },
    {
        id: "py7",
        topic: "Python",
        question: "What is the difference between == and is in Python?",
        answer: "== checks whether two values are equal. is checks whether two variables point to the exact same object in memory."
    },
    {
        id: "py8",
        topic: "Python",
        question: "What does the len() function do?",
        answer: "len() returns the total number of items in a list, tuple, dictionary, or characters in a string.",
        code: "len(\"Python\")  # Output: 6"
    },
    {
        id: "py9",
        topic: "Python",
        question: "What is a function in Python and how is it defined?",
        answer: "A function is a reusable block of code created using the def keyword.",
        code: "def add(a, b):\n    return a + b"
    },
    {
        id: "py10",
        topic: "Python",
        question: "What is a set in Python?",
        answer: "A set is an unordered collection of unique items inside curly braces {}. Duplicate values are removed automatically.",
        code: "nums = {1, 2, 2, 3}  # {1, 2, 3}"
    },

    // Java
    {
        id: "j1",
        topic: "Java",
        question: "What is a class and an object in Java?",
        answer: "A class is a blueprint that defines properties and methods. An object is a real instance created from that class.",
        code: "Student s1 = new Student();"
    },
    {
        id: "j2",
        topic: "Java",
        question: "What are the 4 pillars of OOP?",
        answer: "Encapsulation, Inheritance, Polymorphism, and Abstraction are the four core principles of Object-Oriented Programming."
    },
    {
        id: "j3",
        topic: "Java",
        question: "Why is Java called platform independent?",
        answer: "Java code compiles into bytecode (.class), which can run on any operating system that has the Java Virtual Machine (JVM)."
    },
    {
        id: "j4",
        topic: "Java",
        question: "What is the difference between JDK, JRE, and JVM?",
        answer: "JVM runs bytecode, JRE provides libraries + JVM to run programs, and JDK includes JRE plus tools like the compiler to develop programs."
    },
    {
        id: "j5",
        topic: "Java",
        question: "What is a constructor in Java?",
        answer: "A constructor is a special method with the same name as the class. It runs automatically when you create an object and sets initial values.",
        code: "class Student {\n    Student() { /* runs on new */ }\n}"
    },
    {
        id: "j6",
        topic: "Java",
        question: "What is inheritance in Java?",
        answer: "Inheritance lets one class reuse the variables and methods of another class using the extends keyword."
    },
    {
        id: "j7",
        topic: "Java",
        question: "What is encapsulation in Java?",
        answer: "Encapsulation wraps data (variables) and methods inside a class and protects data by making variables private with public getter/setter methods."
    },
    {
        id: "j8",
        topic: "Java",
        question: "Why is main() declared static in Java?",
        answer: "Making main() static allows the JVM to start running the program without creating an object of the class first.",
        code: "public static void main(String[] args)"
    },
    {
        id: "j9",
        topic: "Java",
        question: "What is the difference between == and .equals() for Strings?",
        answer: "== checks whether two references point to the same object in memory. .equals() checks whether the text inside both Strings is the same."
    },
    {
        id: "j10",
        topic: "Java",
        question: "What is the difference between String and StringBuilder?",
        answer: "String is immutable (cannot be changed after creation). StringBuilder is mutable, so it is faster when you modify text many times."
    },

    // DBMS
    {
        id: "d1",
        topic: "DBMS",
        question: "What is DBMS?",
        answer: "DBMS (Database Management System) is software that manages, stores, organizes, and retrieves data securely and efficiently."
    },
    {
        id: "d2",
        topic: "DBMS",
        question: "What is a Primary Key?",
        answer: "A Primary Key uniquely identifies each row in a table. It cannot contain duplicate or NULL values."
    },
    {
        id: "d3",
        topic: "DBMS",
        question: "What is the difference between SQL and DBMS?",
        answer: "DBMS is the software system that stores databases (e.g., MySQL), while SQL is the language used to query and manage that data."
    },
    {
        id: "d4",
        topic: "DBMS",
        question: "What is Normalization in DBMS?",
        answer: "Normalization is the process of organizing tables to reduce duplicate data (redundancy) and avoid update anomalies."
    },
    {
        id: "d5",
        topic: "DBMS",
        question: "What is a Foreign Key?",
        answer: "A Foreign Key is a column in one table that refers to the Primary Key of another table. It connects related tables safely."
    },
    {
        id: "d6",
        topic: "DBMS",
        question: "What is a table, row, and column in a database?",
        answer: "A table stores data like a spreadsheet. Each row (tuple) is one record (like one student), and each column (attribute) is a field (like Name or Marks)."
    },
    {
        id: "d7",
        topic: "DBMS",
        question: "What is the difference between WHERE and HAVING?",
        answer: "WHERE filters individual rows before grouping. HAVING filters grouped results after using GROUP BY."
    },
    {
        id: "d8",
        topic: "DBMS",
        question: "What is a NULL value in SQL?",
        answer: "NULL means a missing or unknown value. It is different from zero (0) or an empty string (\"\")."
    },
    {
        id: "d9",
        topic: "DBMS",
        question: "What is a JOIN in SQL?",
        answer: "A JOIN combines rows from two or more tables based on a related column, such as a student ID."
    },
    {
        id: "d10",
        topic: "DBMS",
        question: "What does ACID stand for in DBMS?",
        answer: "ACID stands for Atomicity, Consistency, Isolation, and Durability. These four rules keep database transactions safe and reliable."
    }
];

// ---------- 2. Company-Wise Questions Data ----------
const COMPANY_QUESTIONS = [
    {
        id: "co1",
        company: "TCS",
        type: "Technical",
        question: "Explain the difference between C and C++.",
        answer: "C is a procedural programming language focused on functions. C++ supports both procedural and object-oriented programming (classes, objects, inheritance)."
    },
    {
        id: "co2",
        company: "TCS",
        type: "HR",
        question: "Why do you want to join TCS?",
        answer: "Highlight TCS's global projects, strong learning culture, training programs for freshers, and how your engineering skills fit their team."
    },
    {
        id: "co3",
        company: "Infosys",
        type: "Technical",
        question: "What is the difference between array and linked list?",
        answer: "Arrays store elements in contiguous memory with fixed size and fast index access. Linked lists use nodes with pointers, allowing dynamic size."
    },
    {
        id: "co4",
        company: "Infosys",
        type: "Technical",
        question: "What is a Foreign Key in SQL?",
        answer: "A Foreign Key is a column in one table that links to the Primary Key of another table to maintain relational integrity."
    },
    {
        id: "co5",
        company: "Wipro",
        type: "Technical",
        question: "What is the difference between compiler and interpreter?",
        answer: "A compiler translates the entire program before running it (e.g., C). An interpreter translates and runs code line by line (e.g., Python)."
    },
    {
        id: "co6",
        company: "Wipro",
        type: "HR",
        question: "Are you comfortable relocating or working in shifts?",
        answer: "Give an honest, flexible answer showing willingness to learn and adapt early in your career."
    },
    {
        id: "co7",
        company: "Accenture",
        type: "Technical",
        question: "What is SDLC (Software Development Life Cycle)?",
        answer: "SDLC is the step-by-step process of building software: Planning, Requirements, Design, Coding, Testing, Deployment, and Maintenance."
    },
    {
        id: "co8",
        company: "Accenture",
        type: "HR",
        question: "Tell me about a challenge you faced in a team project.",
        answer: "Use the STAR method: briefly explain the Situation, your Task, the Action you took to collaborate, and the positive Result."
    },
    {
        id: "co9",
        company: "Cognizant",
        type: "Technical",
        question: "What is method overloading in Java?",
        answer: "Method overloading means defining multiple methods with the same name in the same class, using different parameter lists."
    },
    {
        id: "co10",
        company: "Cognizant",
        type: "Technical",
        question: "What is the difference between DELETE and TRUNCATE in SQL?",
        answer: "DELETE removes selected rows using a WHERE clause and can be rolled back. TRUNCATE removes all rows quickly and resets the table."
    }
];

// ---------- 3. Engineering Students Quiz Data (30 MCQs across 8 Categories) ----------
const OPTION_KEYS = ["A", "B", "C", "D"];

const QUIZ_QUESTIONS = [
    // 1. C Programming (4)
    {
        category: "C Programming",
        question: "Which of the following is a valid variable name in C?",
        options: ["1student", "student_1", "int", "my-var"],
        answer: 1,
        explanation: "A C variable name cannot start with a digit, cannot be a keyword like 'int', and cannot contain hyphens (-)."
    },
    {
        category: "C Programming",
        question: "What is the standard size of the 'char' data type in C?",
        options: ["1 byte", "2 bytes", "4 bytes", "8 bytes"],
        answer: 0,
        explanation: "In C, a char always takes exactly 1 byte (8 bits) to store a single character."
    },
    {
        category: "C Programming",
        question: "Which loop in C always executes its body at least once?",
        options: ["for loop", "while loop", "do-while loop", "None of these"],
        answer: 2,
        explanation: "The do-while loop checks its condition after running the loop body, so it executes at least once."
    },
    {
        category: "C Programming",
        question: "For an array declared as int arr[5], what is the index of the first element?",
        options: ["1", "0", "4", "-1"],
        answer: 1,
        explanation: "C arrays are zero-indexed, so valid indices for arr[5] run from 0 to 4."
    },

    // 2. Python Programming (4)
    {
        category: "Python Programming",
        question: "Which statement correctly creates a variable holding the number 10 in Python?",
        options: ["int x = 10;", "var x := 10", "x = 10", "declare x = 10"],
        answer: 2,
        explanation: "Python is dynamically typed, so you simply assign a value with x = 10 without declaring a type."
    },
    {
        category: "Python Programming",
        question: "Which Python data type is an ordered, mutable collection written with square brackets []?",
        options: ["Tuple", "Set", "List", "Dictionary"],
        answer: 2,
        explanation: "A list uses [] and lets you add, remove, or change elements after creation."
    },
    {
        category: "Python Programming",
        question: "Which keyword is used to define a function in Python?",
        options: ["function", "func", "def", "define"],
        answer: 2,
        explanation: "In Python, functions are created using the def keyword, for example: def add(a, b):"
    },
    {
        category: "Python Programming",
        question: "What numbers are printed by: for i in range(3): print(i)?",
        options: ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "1, 2"],
        answer: 1,
        explanation: "range(3) starts at 0 by default and stops before 3, producing 0, 1, and 2."
    },

    // 3. Java Programming (4)
    {
        category: "Java Programming",
        question: "In Java, what is a blueprint used to create objects?",
        options: ["Package", "Class", "Variable", "Loop"],
        answer: 1,
        explanation: "A class defines the fields and methods, and objects are real instances created from that class."
    },
    {
        category: "Java Programming",
        question: "Which keyword is used by a class to inherit from another class in Java?",
        options: ["implements", "inherits", "extends", "super"],
        answer: 2,
        explanation: "Java uses the extends keyword for class inheritance, e.g., class Car extends Vehicle."
    },
    {
        category: "Java Programming",
        question: "Which of the following is a primitive data type for whole numbers in Java?",
        options: ["String", "int", "Array", "Object"],
        answer: 1,
        explanation: "int is a 32-bit primitive type for storing whole numbers. String, Array, and Object are reference types."
    },
    {
        category: "Java Programming",
        question: "Which OOP concept wraps data and methods together and protects fields using private access?",
        options: ["Inheritance", "Polymorphism", "Encapsulation", "Abstraction"],
        answer: 2,
        explanation: "Encapsulation bundles data and methods inside a class and restricts direct access with private fields and getters/setters."
    },

    // 4. DBMS (4)
    {
        category: "DBMS",
        question: "Which SQL command is used to retrieve data from a database table?",
        options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
        answer: 2,
        explanation: "SELECT queries and fetches rows from one or more tables in SQL."
    },
    {
        category: "DBMS",
        question: "Which key uniquely identifies every row in a table and cannot contain NULL values?",
        options: ["Foreign Key", "Primary Key", "Composite Value", "Index Key"],
        answer: 1,
        explanation: "A Primary Key enforces uniqueness and must always have a non-NULL value for each record."
    },
    {
        category: "DBMS",
        question: "What is the purpose of a Foreign Key in DBMS?",
        options: ["Delete duplicate tables", "Link one table to another table's Primary Key", "Encrypt passwords", "Sort text alphabetically"],
        answer: 1,
        explanation: "A Foreign Key creates a relationship between two tables by referencing the Primary Key of another table."
    },
    {
        category: "DBMS",
        question: "What is the main goal of Normalization in a relational database?",
        options: ["Add more duplicate rows", "Reduce data redundancy and anomalies", "Slow down queries", "Remove Primary Keys"],
        answer: 1,
        explanation: "Normalization organizes tables cleanly to minimize repeated data and keep updates consistent."
    },

    // 5. Computer Networks (4)
    {
        category: "Computer Networks",
        question: "Which type of network connects computers within a small area like a college lab or office?",
        options: ["WAN", "LAN", "MAN", "VPN"],
        answer: 1,
        explanation: "LAN stands for Local Area Network and covers a limited area such as a single room, building, or campus lab."
    },
    {
        category: "Computer Networks",
        question: "What does WAN stand for?",
        options: ["Wireless Area Node", "Wide Area Network", "Web Access Network", "Wired Address Name"],
        answer: 1,
        explanation: "WAN (Wide Area Network) spans large geographic regions such as cities, countries, or the entire Internet."
    },
    {
        category: "Computer Networks",
        question: "What is the main function of an IP address?",
        options: ["Increase screen brightness", "Uniquely identify a device on a network", "Compile C programs", "Store database tables"],
        answer: 1,
        explanation: "An IP (Internet Protocol) address gives each device a unique logical address so data packets reach the right destination."
    },
    {
        category: "Computer Networks",
        question: "Which protocol is used by browsers to request and transfer web pages?",
        options: ["FTP", "SMTP", "HTTP", "SSH"],
        answer: 2,
        explanation: "HTTP (HyperText Transfer Protocol) and its secure version HTTPS transfer web pages between servers and browsers."
    },

    // 6. Digital Electronics (4)
    {
        category: "Digital Electronics",
        question: "Which logic gate outputs 1 ONLY when all of its inputs are 1?",
        options: ["OR gate", "AND gate", "XOR gate", "NOT gate"],
        answer: 1,
        explanation: "An AND gate gives output 1 only if every input is 1; otherwise the output is 0."
    },
    {
        category: "Digital Electronics",
        question: "What is the decimal value of the binary number 1010?",
        options: ["8", "10", "12", "14"],
        answer: 1,
        explanation: "1010₂ = (1×8) + (0×4) + (1×2) + (0×1) = 8 + 2 = 10."
    },
    {
        category: "Digital Electronics",
        question: "According to Boolean algebra, what is A + 0 equal to?",
        options: ["0", "1", "A", "A'"],
        answer: 2,
        explanation: "By the Identity Law of Boolean algebra, OR-ing any variable A with 0 always gives A."
    },
    {
        category: "Digital Electronics",
        question: "What is the output of a NOT gate when the input is 1?",
        options: ["1", "0", "2", "Undefined"],
        answer: 1,
        explanation: "A NOT gate (inverter) flips the input bit: 1 becomes 0, and 0 becomes 1."
    },

    // 7. Engineering Mathematics (3)
    {
        category: "Engineering Mathematics",
        question: "What is the derivative of x³ with respect to x?",
        options: ["x²", "3x", "3x²", "x⁴ / 4"],
        answer: 2,
        explanation: "Using the power rule d/dx (xⁿ) = n·xⁿ⁻¹, d/dx (x³) = 3x²."
    },
    {
        category: "Engineering Mathematics",
        question: "What is the indefinite integral ∫ 2x dx?",
        options: ["2 + C", "x² + C", "2x² + C", "x³ + C"],
        answer: 1,
        explanation: "Since the derivative of x² is 2x, ∫ 2x dx = x² + C (where C is the constant of integration)."
    },
    {
        category: "Engineering Mathematics",
        question: "What is the determinant of the 2×2 matrix [[2, 3], [1, 4]]?",
        options: ["5", "8", "11", "3"],
        answer: 0,
        explanation: "For [[a, b], [c, d]], det = ad − bc = (2 × 4) − (3 × 1) = 8 − 3 = 5."
    },

    // 8. Logical Reasoning (3)
    {
        category: "Logical Reasoning",
        question: "What comes next in the number series: 2, 6, 12, 20, ?",
        options: ["26", "28", "30", "32"],
        answer: 2,
        explanation: "The differences increase by 2 each time: +4, +6, +8, so next is +10 → 20 + 10 = 30."
    },
    {
        category: "Logical Reasoning",
        question: "If ENG is coded as FOH, how is LAB coded using the same pattern?",
        options: ["MBC", "KZA", "MCB", "NAC"],
        answer: 0,
        explanation: "Each letter moves +1 forward in the alphabet: L→M, A→B, B→C, giving MBC."
    },
    {
        category: "Logical Reasoning",
        question: "A clock shows exactly 3:00. What is the smaller angle between the hour and minute hands?",
        options: ["60°", "90°", "120°", "180°"],
        answer: 1,
        explanation: "At 3:00, the hands are 3 hour marks apart. Each hour mark is 30° (360° ÷ 12), so 3 × 30° = 90°."
    }
];

// ---------- Helpers ----------
function escapeHTML(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function readJSON(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch {
        return fallback;
    }
}

function writeJSON(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Ignore storage errors in restricted browser modes
    }
}

function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDate(timestamp) {
    try {
        return new Date(timestamp).toLocaleDateString(undefined, {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    } catch {
        return "";
    }
}

function setFeedback(el, message, isError = false) {
    el.textContent = message;
    el.classList.toggle("error", isError);
}

// ---------- App State ----------
let users = readJSON(USERS_KEY, []);
let currentUser = sb ? null : readJSON(SESSION_KEY, null);
let uploadedQuestions = sb
    ? []
    : readJSON(UPLOAD_STORAGE_KEY, []).map((item) => ({
          ...item,
          votes: typeof item.votes === "number" ? item.votes : 0,
          voted: Boolean(item.voted),
          createdAt: item.createdAt || Date.now()
      }));
let revisedIds = new Set(readJSON(REVISED_STORAGE_KEY, []));
let quizStats = readJSON(QUIZ_STATS_KEY, { bestScore: null, total: QUIZ_QUESTIONS.length, attempts: 0 });
let pdfNotes = [];
let activeObjectUrls = [];

let selectedTopic = "All";
let techSearchQuery = "";
let allTechAnswersOpen = false;

let selectedCompany = "All";
let companySearchQuery = "";
let companyTypeFilter = "All";

let uploadSearchQuery = "";
let uploadSortMode = "newest";

let selectedQuizTopic = "All";
let activeQuizQuestions = [...QUIZ_QUESTIONS];
let quizIndex = 0;
let quizResponses = new Array(QUIZ_QUESTIONS.length).fill(null);

// ---------- Student Login / Register ----------
function openLoginModal(tab = "login") {
    const modal = document.getElementById("login-modal");
    modal.hidden = false;
    switchAuthTab(tab);
    document.getElementById("login-feedback").textContent = "";
    document.getElementById("register-feedback").textContent = "";
}

function closeLoginModal() {
    document.getElementById("login-modal").hidden = true;
}

function switchAuthTab(tab) {
    document.querySelectorAll(".auth-tab").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.authTab === tab);
    });
    document.getElementById("login-form").hidden = tab !== "login";
    document.getElementById("register-form").hidden = tab !== "register";
}

function updateAuthUI() {
    const openBtn = document.getElementById("open-login-btn");
    const heroBtn = document.getElementById("hero-login-btn");
    const dashCta = document.getElementById("dash-login-cta");
    const chip = document.getElementById("user-chip");
    const avatar = document.getElementById("user-avatar");
    const chipName = document.getElementById("user-chip-name");
    const greeting = document.getElementById("dashboard-greeting");
    const subtitle = document.getElementById("dashboard-subtitle");
    const qaLoginTitle = document.getElementById("qa-login-title");
    const qaLoginDesc = document.getElementById("qa-login-desc");
    const studentNameInput = document.getElementById("student-name");
    const pdfUploaderInput = document.getElementById("pdf-uploader");

    if (currentUser) {
        const firstName = currentUser.name.split(" ")[0];
        openBtn.hidden = true;
        heroBtn.textContent = "Dashboard";
        dashCta.hidden = true;
        chip.hidden = false;
        avatar.textContent = firstName.charAt(0).toUpperCase();
        chipName.textContent = firstName;
        greeting.textContent = `Welcome back, ${firstName}!`;
        subtitle.textContent = `${currentUser.branch} · ${currentUser.semester} · ${currentUser.email}`;
        qaLoginTitle.textContent = currentUser.name;
        qaLoginDesc.textContent = `${currentUser.branch} · ${currentUser.semester}`;

        if (!studentNameInput.value) studentNameInput.value = currentUser.name;
        if (!pdfUploaderInput.value) pdfUploaderInput.value = currentUser.name;
    } else {
        openBtn.hidden = false;
        heroBtn.textContent = "Login";
        dashCta.hidden = false;
        chip.hidden = true;
        greeting.textContent = "Dashboard";
        subtitle.textContent = "Sign in to sync your progress across devices.";
        qaLoginTitle.textContent = "Profile";
        qaLoginDesc.textContent = "Sign in to sync";
    }
}

// ---------- Dashboard & Progress ----------
function setProgressBar(textId, barId, done, total) {
    const percent = total > 0 ? Math.round((done / total) * 100) : 0;
    document.getElementById(textId).textContent = `${done} / ${total}`;
    document.getElementById(barId).style.width = `${percent}%`;
}

function updateDashboard() {
    const totalTrackable = TECH_QUESTIONS.length + COMPANY_QUESTIONS.length;
    const allIds = [...TECH_QUESTIONS, ...COMPANY_QUESTIONS].map((q) => q.id);
    const totalRevised = allIds.filter((id) => revisedIds.has(id)).length;
    const revisedPct = totalTrackable > 0 ? Math.round((totalRevised / totalTrackable) * 100) : 0;

    document.getElementById("stat-tech").textContent = TECH_QUESTIONS.length;
    document.getElementById("stat-company").textContent = COMPANY_QUESTIONS.length;
    document.getElementById("stat-revised").textContent = `${totalRevised} / ${totalTrackable}`;
    document.getElementById("stat-revised-pct").textContent = `${revisedPct}% complete`;
    document.getElementById("stat-pdfs").textContent = pdfNotes.length;
    document.getElementById("stat-uploaded").textContent = uploadedQuestions.length;

    if (quizStats.bestScore !== null) {
        document.getElementById("stat-best-quiz").textContent = `${quizStats.bestScore} / ${quizStats.total}`;
    } else {
        document.getElementById("stat-best-quiz").textContent = "-";
    }
    const attemptWord = quizStats.attempts === 1 ? "attempt" : "attempts";
    document.getElementById("stat-quiz-attempts").textContent = `${quizStats.attempts} ${attemptWord}`;

    const topicCounts = [
        { topic: "C Programming", textId: "prog-text-c", barId: "prog-bar-c" },
        { topic: "Python", textId: "prog-text-py", barId: "prog-bar-py" },
        { topic: "Java", textId: "prog-text-java", barId: "prog-bar-java" },
        { topic: "DBMS", textId: "prog-text-dbms", barId: "prog-bar-dbms" }
    ];

    topicCounts.forEach(({ topic, textId, barId }) => {
        const items = TECH_QUESTIONS.filter((q) => q.topic === topic);
        const done = items.filter((q) => revisedIds.has(q.id)).length;
        setProgressBar(textId, barId, done, items.length);
    });

    const companyDone = COMPANY_QUESTIONS.filter((q) => revisedIds.has(q.id)).length;
    setProgressBar("prog-text-company", "prog-bar-company", companyDone, COMPANY_QUESTIONS.length);
}

// ---------- Section Navigation (Separate Pages / No Long Scrolling) ----------
const SECTION_IDS = ["home", "dashboard", "questions", "companies", "quiz", "pdfs", "upload", "about"];
let activeSection = "home";

function getInitialSection() {
    const hash = window.location.hash.replace(/^#/, "").toLowerCase();
    if (SECTION_IDS.includes(hash)) return hash;

    const pathSegment = window.location.pathname.replace(/^\/+|\/+$/g, "").toLowerCase();
    if (SECTION_IDS.includes(pathSegment)) return pathSegment;

    return "home";
}

function showSection(sectionId, updateUrl = true) {
    const targetId = SECTION_IDS.includes(sectionId) ? sectionId : "home";
    activeSection = targetId;
    document.body.classList.add("section-mode");

    SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle("active-section", id === targetId);
    });

    document.querySelectorAll("#main-nav a[href^='#']").forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${targetId}`;
        link.classList.toggle("active", isCurrent);
        if (isCurrent) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    const mainNav = document.getElementById("main-nav");
    const menuToggle = document.getElementById("menu-toggle");
    if (mainNav && mainNav.classList.contains("open")) {
        mainNav.classList.remove("open");
        if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    }

    if (updateUrl) {
        const nextHash = `#${targetId}`;
        if (window.location.hash !== nextHash) {
            try {
                window.history.pushState({ section: targetId }, "", nextHash);
            } catch {
                window.location.hash = nextHash;
            }
        }
    }

    window.scrollTo({ top: 0, behavior: "auto" });
}

// ---------- Hero Welcome ----------
function showWelcome() {
    const bannerWrap = document.getElementById("welcome-banner-wrap");
    if (bannerWrap) bannerWrap.hidden = false;
    showSection("dashboard");
}

// ---------- Question Card Helpers ----------
function toggleCardAnswer(button) {
    const answerBox = button.closest(".card").querySelector(".answer-box");
    const isHidden = answerBox.hidden;
    answerBox.hidden = !isHidden;
    button.textContent = isHidden ? "Hide Answer" : "Show Answer";
}

function sanitizeFileName(name) {
    return String(name || "document.pdf")
        .replace(/[^a-zA-Z0-9._-]/g, "_")
        .replace(/_+/g, "_")
        .slice(0, 80);
}

async function syncProgressToCloud() {
    if (!sb || !currentUser || !currentUser.id) return;
    try {
        await sb.from("student_progress").upsert({
            user_id: currentUser.id,
            revised_ids: [...revisedIds],
            best_quiz_score: quizStats.bestScore,
            best_quiz_total: quizStats.total,
            quiz_attempts: quizStats.attempts,
            updated_at: new Date().toISOString()
        });
    } catch {
        // Ignore transient sync error; local copy stays updated
    }
}

async function loadCloudProfileAndProgress(authUser) {
    if (!sb || !authUser) return;
    const meta = authUser.user_metadata || {};
    let profile = {
        id: authUser.id,
        email: authUser.email || "",
        name: meta.full_name || (authUser.email ? authUser.email.split("@")[0] : "Student"),
        branch: meta.branch || "CSE",
        semester: meta.semester || "1st Sem"
    };

    try {
        const { data: existingProfile } = await sb
            .from("profiles")
            .select("full_name, branch, semester")
            .eq("id", authUser.id)
            .maybeSingle();

        if (existingProfile) {
            profile.name = existingProfile.full_name || profile.name;
            profile.branch = existingProfile.branch || profile.branch;
            profile.semester = existingProfile.semester || profile.semester;
        } else {
            await sb.from("profiles").upsert({
                id: authUser.id,
                full_name: profile.name,
                branch: profile.branch,
                semester: profile.semester
            });
        }
    } catch {
        // Fallback to metadata values
    }

    currentUser = profile;
    updateAuthUI();

    try {
        const { data: prog } = await sb
            .from("student_progress")
            .select("revised_ids, best_quiz_score, best_quiz_total, quiz_attempts")
            .eq("user_id", authUser.id)
            .maybeSingle();

        if (prog) {
            revisedIds = new Set(Array.isArray(prog.revised_ids) ? prog.revised_ids : []);
            quizStats = {
                bestScore: prog.best_quiz_score,
                total: prog.best_quiz_total || QUIZ_QUESTIONS.length,
                attempts: prog.quiz_attempts || 0
            };
            writeJSON(REVISED_STORAGE_KEY, [...revisedIds]);
            writeJSON(QUIZ_STATS_KEY, quizStats);
        } else if (revisedIds.size > 0 || quizStats.attempts > 0) {
            await syncProgressToCloud();
        }
    } catch {
        // Keep local progress if cloud fetch fails
    }

    renderTechQuestions();
    renderCompanyQuestions();
    updateDashboard();
}

async function loadCloudSharedQuestions() {
    if (!sb) {
        renderUploads();
        return;
    }

    try {
        const [qRes, vRes] = await Promise.all([
            sb
                .from("shared_questions")
                .select("id, user_id, student_name, category, question, answer, created_at")
                .order("created_at", { ascending: false }),
            sb.from("shared_question_votes").select("question_id, user_id")
        ]);

        if (qRes.error) throw qRes.error;

        const voteCounts = new Map();
        const myVotes = new Set();
        const myId = currentUser ? currentUser.id : null;

        if (vRes && Array.isArray(vRes.data)) {
            vRes.data.forEach((v) => {
                voteCounts.set(v.question_id, (voteCounts.get(v.question_id) || 0) + 1);
                if (myId && v.user_id === myId) {
                    myVotes.add(v.question_id);
                }
            });
        }

        uploadedQuestions = (qRes.data || []).map((row) => ({
            id: row.id,
            userId: row.user_id,
            studentName: row.student_name,
            category: row.category,
            question: row.question,
            answer: row.answer,
            votes: voteCounts.get(row.id) || 0,
            voted: myVotes.has(row.id),
            createdAt: new Date(row.created_at).getTime()
        }));
    } catch {
        // Keep existing list on temporary error
    }

    renderUploads();
}

async function loadCloudPdfs() {
    if (!sb) {
        await loadPdfsFromDB();
        return;
    }

    try {
        const { data, error } = await sb
            .from("pdf_notes")
            .select("id, user_id, title, subject, uploader_name, file_name, storage_path, file_size, created_at")
            .order("created_at", { ascending: false });

        if (error) throw error;

        pdfNotes = (data || []).map((row) => {
            const { data: urlData } = sb.storage.from(PDF_BUCKET_NAME).getPublicUrl(row.storage_path);
            return {
                id: row.id,
                userId: row.user_id,
                title: row.title,
                subject: row.subject,
                uploader: row.uploader_name,
                fileName: row.file_name,
                storagePath: row.storage_path,
                size: row.file_size,
                publicUrl: urlData ? urlData.publicUrl : "",
                createdAt: new Date(row.created_at).getTime()
            };
        });
    } catch {
        pdfNotes = [];
    }

    renderPdfs();
}

function toggleRevised(questionId) {
    if (revisedIds.has(questionId)) {
        revisedIds.delete(questionId);
    } else {
        revisedIds.add(questionId);
    }
    writeJSON(REVISED_STORAGE_KEY, [...revisedIds]);
    renderTechQuestions();
    renderCompanyQuestions();
    updateDashboard();
    syncProgressToCloud();
}

// ---------- Global Search ----------
function runGlobalSearch(rawQuery) {
    const query = rawQuery.trim().toLowerCase();
    const resultsBox = document.getElementById("global-search-results");
    const title = document.getElementById("global-search-title");
    const list = document.getElementById("global-search-list");

    if (!query) {
        resultsBox.hidden = true;
        list.innerHTML = "";
        return;
    }

    const matches = [];

    TECH_QUESTIONS.forEach((item) => {
        const hay = `${item.topic} ${item.question} ${item.answer}`.toLowerCase();
        if (hay.includes(query)) {
            matches.push({ badge: item.topic, badgeClass: "badge-indigo", question: item.question, answer: item.answer, section: "Technical" });
        }
    });

    COMPANY_QUESTIONS.forEach((item) => {
        const hay = `${item.company} ${item.type} ${item.question} ${item.answer}`.toLowerCase();
        if (hay.includes(query)) {
            matches.push({ badge: item.company, badgeClass: "badge-company", question: item.question, answer: item.answer, section: item.type });
        }
    });

    uploadedQuestions.forEach((item) => {
        const hay = `${item.category} ${item.studentName} ${item.question} ${item.answer}`.toLowerCase();
        if (hay.includes(query)) {
            matches.push({ badge: item.category, badgeClass: "badge-indigo", question: item.question, answer: item.answer, section: `Shared by ${item.studentName}` });
        }
    });

    resultsBox.hidden = false;
    title.textContent = `Found ${matches.length} result${matches.length === 1 ? "" : "s"} for "${rawQuery.trim()}"`;

    if (matches.length === 0) {
        list.innerHTML = `<p class="empty-msg">No matching questions found. Try another keyword like "SQL", "Python", "TCS", or "HR".</p>`;
        return;
    }

    list.innerHTML = matches
        .slice(0, 9)
        .map((m) => `
            <article class="card">
                <div class="card-meta">
                    <span class="badge ${m.badgeClass}">${escapeHTML(m.badge)}</span>
                    <span class="badge badge-tag">${escapeHTML(m.section)}</span>
                </div>
                <h3>${escapeHTML(m.question)}</h3>
                <div class="answer-box">
                    <p>${escapeHTML(m.answer)}</p>
                </div>
            </article>
        `)
        .join("");
}

// ---------- Render Technical Questions ----------
function renderTechQuestions() {
    const grid = document.getElementById("tech-grid");
    const countText = document.getElementById("tech-count");
    const emptyMsg = document.getElementById("tech-empty");
    const query = techSearchQuery.trim().toLowerCase();

    const filtered = TECH_QUESTIONS.filter((item) => {
        const matchesTopic = selectedTopic === "All" || item.topic === selectedTopic;
        const matchesSearch =
            !query ||
            item.question.toLowerCase().includes(query) ||
            item.answer.toLowerCase().includes(query) ||
            item.topic.toLowerCase().includes(query);
        return matchesTopic && matchesSearch;
    });

    countText.textContent = `Showing ${filtered.length} of ${TECH_QUESTIONS.length} technical questions`;

    if (filtered.length === 0) {
        grid.innerHTML = "";
        emptyMsg.hidden = false;
        return;
    }

    emptyMsg.hidden = true;
    grid.innerHTML = filtered
        .map((item) => {
            const isRevised = revisedIds.has(item.id);
            const codeHTML = item.code ? `<pre><code>${escapeHTML(item.code)}</code></pre>` : "";
            const hiddenAttr = allTechAnswersOpen ? "" : " hidden";
            const btnLabel = allTechAnswersOpen ? "Hide Answer" : "Show Answer";

            return `
                <article class="card${isRevised ? " is-revised" : ""}">
                    <div class="card-meta">
                        <span class="badge badge-indigo">${escapeHTML(item.topic)}</span>
                        ${isRevised ? `<span class="badge badge-revised">Revised</span>` : ""}
                    </div>
                    <h3>${escapeHTML(item.question)}</h3>
                    <div class="answer-box"${hiddenAttr}>
                        <p>${escapeHTML(item.answer)}</p>
                        ${codeHTML}
                    </div>
                    <div class="card-footer">
                        <button type="button" class="toggle-answer-btn" data-toggle="answer">${btnLabel}</button>
                        <button type="button" class="revise-btn${isRevised ? " done" : ""}" data-revise-id="${escapeHTML(item.id)}">
                            ${isRevised ? "Revised" : "Mark Revised"}
                        </button>
                    </div>
                </article>
            `;
        })
        .join("");
}

// ---------- Render Company-Wise Questions ----------
function renderCompanyQuestions() {
    const grid = document.getElementById("company-grid");
    const countText = document.getElementById("company-count");
    const emptyMsg = document.getElementById("company-empty");
    const query = companySearchQuery.trim().toLowerCase();

    const filtered = COMPANY_QUESTIONS.filter((item) => {
        const matchesCompany = selectedCompany === "All" || item.company === selectedCompany;
        const matchesType = companyTypeFilter === "All" || item.type === companyTypeFilter;
        const matchesSearch =
            !query ||
            item.question.toLowerCase().includes(query) ||
            item.answer.toLowerCase().includes(query) ||
            item.company.toLowerCase().includes(query) ||
            item.type.toLowerCase().includes(query);
        return matchesCompany && matchesType && matchesSearch;
    });

    countText.textContent = `Showing ${filtered.length} of ${COMPANY_QUESTIONS.length} company questions`;

    if (filtered.length === 0) {
        grid.innerHTML = "";
        emptyMsg.hidden = false;
        return;
    }

    emptyMsg.hidden = true;
    grid.innerHTML = filtered
        .map((item) => {
            const isRevised = revisedIds.has(item.id);
            return `
                <article class="card${isRevised ? " is-revised" : ""}">
                    <div class="card-meta">
                        <div class="badge-group">
                            <span class="badge badge-company">${escapeHTML(item.company)}</span>
                            <span class="badge badge-tag">${escapeHTML(item.type)}</span>
                        </div>
                        ${isRevised ? `<span class="badge badge-revised">Revised</span>` : ""}
                    </div>
                    <h3>${escapeHTML(item.question)}</h3>
                    <div class="answer-box" hidden>
                        <p>${escapeHTML(item.answer)}</p>
                    </div>
                    <div class="card-footer">
                        <button type="button" class="toggle-answer-btn" data-toggle="answer">Show Answer</button>
                        <button type="button" class="revise-btn${isRevised ? " done" : ""}" data-revise-id="${escapeHTML(item.id)}">
                            ${isRevised ? "Revised" : "Mark Revised"}
                        </button>
                    </div>
                </article>
            `;
        })
        .join("");
}

// ---------- Engineering Students Quiz ----------
function getActiveQuizQuestions() {
    if (selectedQuizTopic === "All") return [...QUIZ_QUESTIONS];
    return QUIZ_QUESTIONS.filter((q) => q.category === selectedQuizTopic);
}

function getQuizCounts() {
    let correct = 0;
    let answered = 0;
    activeQuizQuestions.forEach((q, idx) => {
        const selected = quizResponses[idx];
        if (selected !== null && selected !== undefined) {
            answered += 1;
            if (selected === q.answer) correct += 1;
        }
    });
    return { correct, answered, wrong: answered - correct, total: activeQuizQuestions.length };
}

function updateQuizHeaderAndBar() {
    const { correct, answered, total } = getQuizCounts();
    const pct = total > 0 ? Math.round(((quizIndex + 1) / total) * 100) : 0;

    document.getElementById("quiz-progress").textContent = `Question ${quizIndex + 1} of ${total}`;
    document.getElementById("quiz-answered-pill").textContent = `Answered: ${answered} / ${total}`;
    document.getElementById("quiz-score").textContent = `Score: ${correct} / ${total}`;
    document.getElementById("quiz-progress-bar").style.width = `${pct}%`;
    document.getElementById("quiz-progressbar").setAttribute("aria-valuenow", String(pct));
}

function renderQuizQuestion() {
    const q = activeQuizQuestions[quizIndex];
    const total = activeQuizQuestions.length;
    const savedIndex = quizResponses[quizIndex];
    const hasAnswered = savedIndex !== null && savedIndex !== undefined;

    document.getElementById("quiz-active").hidden = false;
    document.getElementById("quiz-summary").hidden = true;
    document.getElementById("quiz-category").textContent = q.category;
    document.getElementById("quiz-question").textContent = `${quizIndex + 1}. ${q.question}`;

    updateQuizHeaderAndBar();

    const prevBtn = document.getElementById("prev-quiz-btn");
    const nextBtn = document.getElementById("next-quiz-btn");
    prevBtn.disabled = quizIndex === 0;
    nextBtn.textContent = quizIndex === total - 1 ? "See Final Score" : "Next Question →";

    const result = document.getElementById("result");
    const explanationBox = document.getElementById("quiz-explanation");
    const explanationText = document.getElementById("quiz-explanation-text");

    if (hasAnswered) {
        const isCorrect = savedIndex === q.answer;
        const correctKey = OPTION_KEYS[q.answer];
        const correctVal = q.options[q.answer];
        if (isCorrect) {
            result.textContent = `Correct! Option ${correctKey} is right.`;
            result.className = "quiz-result correct";
        } else {
            result.textContent = `Incorrect. The correct answer is ${correctKey}) ${correctVal}.`;
            result.className = "quiz-result wrong";
        }
        explanationText.textContent = q.explanation;
        explanationBox.hidden = false;
    } else {
        result.textContent = "";
        result.className = "quiz-result";
        explanationText.textContent = "";
        explanationBox.hidden = true;
    }

    const optionsWrap = document.getElementById("quiz-options");
    optionsWrap.innerHTML = "";

    q.options.forEach((opt, optIdx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option-btn";

        const keySpan = document.createElement("span");
        keySpan.className = "option-key";
        keySpan.textContent = OPTION_KEYS[optIdx];

        const textSpan = document.createElement("span");
        textSpan.className = "option-text";
        textSpan.textContent = String(opt);

        btn.appendChild(keySpan);
        btn.appendChild(textSpan);

        if (hasAnswered) {
            btn.disabled = true;
            if (optIdx === q.answer) {
                btn.classList.add("correct");
            } else if (optIdx === savedIndex) {
                btn.classList.add("wrong");
            }
        } else {
            btn.addEventListener("click", () => checkAnswer(optIdx));
        }

        optionsWrap.appendChild(btn);
    });
}

function checkAnswer(selectedIndex) {
    if (quizResponses[quizIndex] !== null && quizResponses[quizIndex] !== undefined) return;
    quizResponses[quizIndex] = selectedIndex;
    renderQuizQuestion();
}

function showQuizSummary() {
    document.getElementById("quiz-active").hidden = true;
    document.getElementById("quiz-summary").hidden = false;
    document.getElementById("quiz-progress").textContent = "Completed";
    document.getElementById("quiz-progress-bar").style.width = "100%";
    document.getElementById("quiz-progressbar").setAttribute("aria-valuenow", "100");

    const { correct, wrong, answered, total } = getQuizCounts();
    const skipped = total - answered;
    const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

    quizStats.attempts += 1;
    const prevPct =
        quizStats.bestScore !== null && quizStats.total > 0
            ? (quizStats.bestScore / quizStats.total) * 100
            : -1;
    const newPct = total > 0 ? (correct / total) * 100 : 0;
    if (quizStats.bestScore === null || newPct > prevPct || (newPct === prevPct && total > quizStats.total)) {
        quizStats.bestScore = correct;
        quizStats.total = total;
    }
    writeJSON(QUIZ_STATS_KEY, quizStats);
    updateDashboard();
    syncProgressToCloud();

    document.getElementById("summary-score").textContent = `${correct} / ${total} (${percent}%)`;
    document.getElementById("summary-correct").textContent = String(correct);
    document.getElementById("summary-wrong").textContent = String(wrong);
    document.getElementById("summary-skipped").textContent = String(skipped);

    let message = "Keep practicing! Review the explanations below and retake the quiz.";
    if (percent === 100) {
        message = "Outstanding! Perfect score across all engineering questions.";
    } else if (percent >= 75) {
        message = "Great work! You have a strong grasp of engineering fundamentals.";
    } else if (percent >= 50) {
        message = "Good effort! Check the explanations below to strengthen weak topics.";
    }
    document.getElementById("summary-message").textContent = message;

    const reviewList = document.getElementById("quiz-review-list");
    reviewList.innerHTML = activeQuizQuestions
        .map((q, idx) => {
            const selectedIdx = quizResponses[idx];
            const isAnswered = selectedIdx !== null && selectedIdx !== undefined;
            const isCorrect = isAnswered && selectedIdx === q.answer;
            const statusClass = !isAnswered ? " review-skipped" : isCorrect ? "" : " review-wrong";
            const badgeClass = !isAnswered ? "badge-company" : isCorrect ? "badge-revised" : "badge-pdf";
            const badgeText = !isAnswered ? "Unanswered" : isCorrect ? "Correct" : "Incorrect";
            const yourAnsText = isAnswered ? `${OPTION_KEYS[selectedIdx]}) ${q.options[selectedIdx]}` : "Not answered";
            const correctAnsText = `${OPTION_KEYS[q.answer]}) ${q.options[q.answer]}`;

            return `
                <div class="quiz-review-item${statusClass}">
                    <div class="quiz-review-meta">
                        <span class="badge badge-indigo">Q${idx + 1} &middot; ${escapeHTML(q.category)}</span>
                        <span class="badge ${badgeClass}">${badgeText}</span>
                    </div>
                    <div class="quiz-review-q">${escapeHTML(q.question)}</div>
                    <p><strong>Your Answer:</strong> ${escapeHTML(yourAnsText)} &middot; <strong>Correct Answer:</strong> ${escapeHTML(correctAnsText)}</p>
                    <p><strong>Explanation:</strong> ${escapeHTML(q.explanation)}</p>
                </div>
            `;
        })
        .join("");
}

function restartQuiz() {
    activeQuizQuestions = getActiveQuizQuestions();
    quizIndex = 0;
    quizResponses = new Array(activeQuizQuestions.length).fill(null);
    renderQuizQuestion();
}

// ---------- PDF Upload (IndexedDB) ----------
function openPdfDB() {
    return new Promise((resolve, reject) => {
        if (!window.indexedDB) {
            reject(new Error("IndexedDB is not supported in this browser."));
            return;
        }
        const request = indexedDB.open(PDF_DB_NAME, 1);
        request.onupgradeneeded = () => {
            const db = request.result;
            if (!db.objectStoreNames.contains(PDF_STORE_NAME)) {
                db.createObjectStore(PDF_STORE_NAME, { keyPath: "id" });
            }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || new Error("Could not open PDF storage."));
    });
}

async function savePdfToDB(record) {
    const db = await openPdfDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(PDF_STORE_NAME, "readwrite");
        tx.objectStore(PDF_STORE_NAME).put(record);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error || new Error("Failed to save PDF."));
    });
}

async function loadPdfsFromDB() {
    try {
        const db = await openPdfDB();
        const records = await new Promise((resolve, reject) => {
            const tx = db.transaction(PDF_STORE_NAME, "readonly");
            const req = tx.objectStore(PDF_STORE_NAME).getAll();
            req.onsuccess = () => resolve(req.result || []);
            req.onerror = () => reject(req.error);
        });
        pdfNotes = records.sort((a, b) => b.createdAt - a.createdAt);
    } catch {
        pdfNotes = [];
    }
    renderPdfs();
}

async function deletePdfFromDB(id) {
    const db = await openPdfDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(PDF_STORE_NAME, "readwrite");
        tx.objectStore(PDF_STORE_NAME).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
    });
}

async function clearPdfsFromDB() {
    const db = await openPdfDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(PDF_STORE_NAME, "readwrite");
        tx.objectStore(PDF_STORE_NAME).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
    });
}

function revokeOldPdfUrls() {
    activeObjectUrls.forEach((url) => URL.revokeObjectURL(url));
    activeObjectUrls = [];
}

function renderPdfs() {
    revokeOldPdfUrls();
    const list = document.getElementById("pdf-list");
    const emptyBox = document.getElementById("pdf-empty");
    const clearBtn = document.getElementById("clear-pdfs-btn");
    const myId = currentUser ? currentUser.id : null;

    if (pdfNotes.length === 0) {
        list.innerHTML = "";
        emptyBox.hidden = false;
        clearBtn.hidden = true;
        updateDashboard();
        return;
    }

    emptyBox.hidden = true;
    clearBtn.hidden = Boolean(sb);

    list.innerHTML = pdfNotes
        .map((item) => {
            let fileUrl = item.publicUrl || "";
            if (!fileUrl && item.fileBlob) {
                fileUrl = URL.createObjectURL(item.fileBlob);
                activeObjectUrls.push(fileUrl);
            }
            const canDelete = !sb || (myId && item.userId === myId);
            const deleteBtnHTML = canDelete
                ? `<button type="button" class="delete-btn" data-delete-pdf="${escapeHTML(item.id)}">Delete</button>`
                : "";

            return `
                <article class="card">
                    <div class="card-meta">
                        <div class="badge-group">
                            <span class="badge badge-pdf">PDF</span>
                            <span class="badge badge-indigo">${escapeHTML(item.subject)}</span>
                        </div>
                        <span class="uploaded-by">${escapeHTML(formatBytes(item.size))}</span>
                    </div>
                    <h3>${escapeHTML(item.title)}</h3>
                    <p class="pdf-card-meta-line">
                        File: ${escapeHTML(item.fileName)} &middot; By ${escapeHTML(item.uploader)} &middot; ${escapeHTML(formatDate(item.createdAt))}
                    </p>
                    <div class="card-footer">
                        <div class="pdf-actions">
                            <a href="${escapeHTML(fileUrl)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Preview</a>
                            <a href="${escapeHTML(fileUrl)}" download="${escapeHTML(item.fileName)}" class="btn btn-primary btn-sm">Download</a>
                        </div>
                        ${deleteBtnHTML}
                    </div>
                </article>
            `;
        })
        .join("");

    updateDashboard();
}

function updateSelectedPdfUI(file) {
    const label = document.getElementById("pdf-file-name");
    const dropText = document.getElementById("pdf-drop-text");
    if (file) {
        label.textContent = `${file.name} (${formatBytes(file.size)})`;
        label.hidden = false;
        dropText.textContent = "Selected PDF (click to change):";
    } else {
        label.textContent = "";
        label.hidden = true;
        dropText.innerHTML = "Click to browse or drag &amp; drop a <strong>.pdf</strong> file here";
    }
}

// ---------- Student Question Sharing ----------
function renderUploads() {
    const list = document.getElementById("uploaded-list");
    const emptyBox = document.getElementById("upload-empty");
    const clearBtn = document.getElementById("clear-uploads-btn");
    const query = uploadSearchQuery.trim().toLowerCase();

    if (uploadedQuestions.length === 0) {
        list.innerHTML = "";
        emptyBox.hidden = false;
        emptyBox.textContent = "No questions shared yet.";
        clearBtn.hidden = true;
        updateDashboard();
        return;
    }

    clearBtn.hidden = Boolean(sb);

    const filtered = uploadedQuestions
        .filter((item) => {
            if (!query) return true;
            return (
                item.question.toLowerCase().includes(query) ||
                item.answer.toLowerCase().includes(query) ||
                item.category.toLowerCase().includes(query) ||
                item.studentName.toLowerCase().includes(query)
            );
        })
        .sort((a, b) => {
            if (uploadSortMode === "helpful") {
                return b.votes - a.votes || b.createdAt - a.createdAt;
            }
            return b.createdAt - a.createdAt;
        });

    if (filtered.length === 0) {
        list.innerHTML = "";
        emptyBox.hidden = false;
        emptyBox.textContent = "No shared questions match your search.";
        updateDashboard();
        return;
    }

    emptyBox.hidden = true;
    const myId = currentUser ? currentUser.id : null;

    list.innerHTML = filtered
        .map((item) => {
            const canDelete = !sb || (myId && item.userId === myId);
            const deleteBtnHTML = canDelete
                ? `<button type="button" class="delete-btn" data-delete-id="${escapeHTML(item.id)}">Delete</button>`
                : "";

            return `
                <article class="card">
                    <div class="card-meta">
                        <span class="badge badge-indigo">${escapeHTML(item.category)}</span>
                        <span class="uploaded-by">By ${escapeHTML(item.studentName)}</span>
                    </div>
                    <h3>${escapeHTML(item.question)}</h3>
                    <div class="answer-box">
                        <p>${escapeHTML(item.answer)}</p>
                    </div>
                    <div class="card-footer">
                        <button type="button" class="helpful-btn${item.voted ? " voted" : ""}" data-vote-id="${escapeHTML(item.id)}">
                            ${item.voted ? "Helpful" : "Mark Helpful"} (${item.votes})
                        </button>
                        ${deleteBtnHTML}
                    </div>
                </article>
            `;
        })
        .join("");

    updateDashboard();
}

// ---------- Wire Up All Events ----------
function setupEvents() {
    // Mobile nav toggle
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");
    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.addEventListener("click", (e) => {
        if (e.target.tagName === "A") {
            mainNav.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });

    // Delegated section link clicks (switch views cleanly instead of long scrolling)
    document.addEventListener("click", (e) => {
        const link = e.target.closest("a[href^='#']");
        if (!link) return;
        const targetId = link.getAttribute("href").slice(1).toLowerCase();
        if (!SECTION_IDS.includes(targetId)) return;
        e.preventDefault();
        showSection(targetId);
    });

    // Browser Back / Forward support for section switching
    window.addEventListener("popstate", () => {
        showSection(getInitialSection(), false);
    });
    window.addEventListener("hashchange", () => {
        const hash = window.location.hash.replace(/^#/, "").toLowerCase();
        if (SECTION_IDS.includes(hash) && hash !== activeSection) {
            showSection(hash, false);
        }
    });

    // Welcome banner close
    document.getElementById("close-welcome").addEventListener("click", () => {
        const bannerWrap = document.getElementById("welcome-banner-wrap");
        if (bannerWrap) bannerWrap.hidden = true;
    });

    // Login / Register Modal Controls
    document.getElementById("open-login-btn").addEventListener("click", () => openLoginModal("login"));
    document.getElementById("dash-login-cta").addEventListener("click", () => openLoginModal("login"));
    document.getElementById("qa-login-btn").addEventListener("click", () => {
        if (currentUser) {
            showSection("dashboard");
        } else {
            openLoginModal("login");
        }
    });
    document.getElementById("hero-login-btn").addEventListener("click", () => {
        if (currentUser) {
            showSection("dashboard");
        } else {
            openLoginModal("login");
        }
    });
    document.getElementById("close-login-modal").addEventListener("click", closeLoginModal);
    document.getElementById("login-modal").addEventListener("click", (e) => {
        if (e.target.id === "login-modal") closeLoginModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !document.getElementById("login-modal").hidden) {
            closeLoginModal();
        }
    });

    document.querySelectorAll(".auth-tab").forEach((btn) => {
        btn.addEventListener("click", () => switchAuthTab(btn.dataset.authTab));
    });

    // Register Account
    document.getElementById("register-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = document.getElementById("reg-name").value.trim();
        const email = document.getElementById("reg-email").value.trim().toLowerCase();
        const branch = document.getElementById("reg-branch").value;
        const semester = document.getElementById("reg-sem").value;
        const password = document.getElementById("reg-password").value;
        const feedback = document.getElementById("register-feedback");

        if (!name || !email || password.length < 6) {
            setFeedback(feedback, "Please fill all fields (password min 6 characters).", true);
            return;
        }

        if (sb) {
            const submitBtn = e.target.querySelector("button[type='submit']");
            submitBtn.disabled = true;
            setFeedback(feedback, "Creating account...");

            try {
                const { data, error } = await sb.auth.signUp({
                    email,
                    password,
                    options: {
                        data: { full_name: name, branch, semester }
                    }
                });

                if (error) {
                    setFeedback(feedback, error.message || "Registration failed.", true);
                    submitBtn.disabled = false;
                    return;
                }

                e.target.reset();
                if (data.session && data.user) {
                    await loadCloudProfileAndProgress(data.user);
                    await loadCloudSharedQuestions();
                    await loadCloudPdfs();
                    setFeedback(feedback, "Account created! Redirecting to dashboard...");
                    setTimeout(() => {
                        closeLoginModal();
                        showSection("dashboard");
                    }, 450);
                } else {
                    setFeedback(
                        feedback,
                        "Account created! Check your email inbox to confirm your email, then log in."
                    );
                }
            } catch {
                setFeedback(feedback, "Network error. Please try again.", true);
            } finally {
                submitBtn.disabled = false;
            }
            return;
        }

        if (users.some((u) => u.email === email)) {
            setFeedback(feedback, "An account with this email already exists.", true);
            return;
        }

        const newUser = { name, email, branch, semester, password };
        users.push(newUser);
        writeJSON(USERS_KEY, users);

        currentUser = { name, email, branch, semester };
        writeJSON(SESSION_KEY, currentUser);
        updateAuthUI();
        e.target.reset();
        setFeedback(feedback, "Account created! Redirecting to dashboard...");
        setTimeout(() => {
            closeLoginModal();
            showSection("dashboard");
        }, 500);
    });

    // Login Account
    document.getElementById("login-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("login-email").value.trim().toLowerCase();
        const password = document.getElementById("login-password").value;
        const feedback = document.getElementById("login-feedback");

        if (sb) {
            const submitBtn = e.target.querySelector("button[type='submit']");
            submitBtn.disabled = true;
            setFeedback(feedback, "Signing in...");

            try {
                const { data, error } = await sb.auth.signInWithPassword({ email, password });
                if (error) {
                    setFeedback(feedback, error.message || "Invalid email or password.", true);
                    submitBtn.disabled = false;
                    return;
                }

                await loadCloudProfileAndProgress(data.user);
                await loadCloudSharedQuestions();
                await loadCloudPdfs();
                e.target.reset();
                setFeedback(feedback, `Welcome back, ${currentUser.name}!`);
                setTimeout(() => {
                    closeLoginModal();
                    showSection("dashboard");
                }, 400);
            } catch {
                setFeedback(feedback, "Network error. Please try again.", true);
            } finally {
                submitBtn.disabled = false;
            }
            return;
        }

        const found = users.find((u) => u.email === email && u.password === password);
        if (!found) {
            setFeedback(feedback, "Invalid credentials. New student? Switch to the Register tab.", true);
            return;
        }

        currentUser = {
            name: found.name,
            email: found.email,
            branch: found.branch,
            semester: found.semester
        };
        writeJSON(SESSION_KEY, currentUser);
        updateAuthUI();
        e.target.reset();
        setFeedback(feedback, `Welcome back, ${found.name}!`);
        setTimeout(() => {
            closeLoginModal();
            showSection("dashboard");
        }, 400);
    });

    // Logout
    document.getElementById("logout-btn").addEventListener("click", async () => {
        if (sb) {
            try {
                await sb.auth.signOut();
            } catch {
                // Ignore
            }
        }
        currentUser = null;
        try {
            localStorage.removeItem(SESSION_KEY);
        } catch {
            // Ignore
        }
        updateAuthUI();
        renderUploads();
        renderPdfs();
    });

    // Reset Dashboard Progress
    document.getElementById("reset-progress-btn").addEventListener("click", async () => {
        revisedIds = new Set();
        quizStats = { bestScore: null, total: QUIZ_QUESTIONS.length, attempts: 0 };
        writeJSON(REVISED_STORAGE_KEY, []);
        writeJSON(QUIZ_STATS_KEY, quizStats);
        renderTechQuestions();
        renderCompanyQuestions();
        updateDashboard();
        await syncProgressToCloud();
    });

    // Global Search
    document.getElementById("global-search-form").addEventListener("submit", (e) => {
        e.preventDefault();
        runGlobalSearch(document.getElementById("global-search-input").value);
    });
    document.getElementById("global-search-input").addEventListener("input", (e) => {
        runGlobalSearch(e.target.value);
    });
    document.getElementById("clear-global-search").addEventListener("click", () => {
        document.getElementById("global-search-input").value = "";
        runGlobalSearch("");
    });

    // Technical Search & Filters
    document.getElementById("tech-search").addEventListener("input", (e) => {
        techSearchQuery = e.target.value;
        renderTechQuestions();
    });

    document.getElementById("topic-tabs").addEventListener("click", (e) => {
        const btn = e.target.closest(".tab-btn");
        if (!btn) return;
        selectedTopic = btn.dataset.topic;
        document.querySelectorAll("#topic-tabs .tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderTechQuestions();
    });

    document.getElementById("toggle-all-btn").addEventListener("click", (e) => {
        allTechAnswersOpen = !allTechAnswersOpen;
        e.target.textContent = allTechAnswersOpen ? "Hide All Answers" : "Show All Answers";
        renderTechQuestions();
    });

    // Company Search & Filters
    document.getElementById("company-search").addEventListener("input", (e) => {
        companySearchQuery = e.target.value;
        renderCompanyQuestions();
    });

    document.getElementById("company-type-filter").addEventListener("change", (e) => {
        companyTypeFilter = e.target.value;
        renderCompanyQuestions();
    });

    document.getElementById("company-tabs").addEventListener("click", (e) => {
        const btn = e.target.closest(".tab-btn");
        if (!btn) return;
        selectedCompany = btn.dataset.company;
        document.querySelectorAll("#company-tabs .tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderCompanyQuestions();
    });

    // Delegated card actions (Show/Hide Answer + Mark Revised)
    document.addEventListener("click", (e) => {
        const toggleBtn = e.target.closest("[data-toggle='answer']");
        if (toggleBtn) {
            toggleCardAnswer(toggleBtn);
            return;
        }
        const reviseBtn = e.target.closest("[data-revise-id]");
        if (reviseBtn) {
            toggleRevised(reviseBtn.dataset.reviseId);
        }
    });

    // Quiz Topic Filter Tabs
    document.getElementById("quiz-topic-tabs").addEventListener("click", (e) => {
        const btn = e.target.closest(".tab-btn");
        if (!btn) return;
        selectedQuizTopic = btn.dataset.quizTopic;
        document.querySelectorAll("#quiz-topic-tabs .tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        restartQuiz();
    });

    // Quiz Previous, Next & Restart
    document.getElementById("prev-quiz-btn").addEventListener("click", () => {
        if (quizIndex > 0) {
            quizIndex -= 1;
            renderQuizQuestion();
        }
    });
    document.getElementById("next-quiz-btn").addEventListener("click", () => {
        if (quizIndex < activeQuizQuestions.length - 1) {
            quizIndex += 1;
            renderQuizQuestion();
        } else {
            showQuizSummary();
        }
    });
    document.getElementById("restart-quiz-btn").addEventListener("click", restartQuiz);
    document.getElementById("restart-quiz-inline-btn").addEventListener("click", restartQuiz);

    // PDF File Input & Drag-and-Drop
    const pdfInput = document.getElementById("pdf-file");
    const dropzone = document.getElementById("pdf-dropzone");

    pdfInput.addEventListener("change", () => {
        const file = pdfInput.files[0];
        if (!file) {
            updateSelectedPdfUI(null);
            return;
        }
        const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
        if (!isPdf) {
            pdfInput.value = "";
            updateSelectedPdfUI(null);
            setFeedback(document.getElementById("pdf-feedback"), "Please select a valid .pdf file.", true);
            return;
        }
        if (file.size > MAX_PDF_BYTES) {
            pdfInput.value = "";
            updateSelectedPdfUI(null);
            setFeedback(document.getElementById("pdf-feedback"), "File is larger than 10 MB limit.", true);
            return;
        }
        setFeedback(document.getElementById("pdf-feedback"), "");
        updateSelectedPdfUI(file);
    });

    ["dragenter", "dragover"].forEach((evt) => {
        dropzone.addEventListener(evt, (e) => {
            e.preventDefault();
            dropzone.classList.add("dragover");
        });
    });

    ["dragleave", "drop"].forEach((evt) => {
        dropzone.addEventListener(evt, (e) => {
            e.preventDefault();
            dropzone.classList.remove("dragover");
        });
    });

    dropzone.addEventListener("drop", (e) => {
        const file = e.dataTransfer && e.dataTransfer.files[0];
        if (!file) return;
        const dt = new DataTransfer();
        dt.items.add(file);
        pdfInput.files = dt.files;
        pdfInput.dispatchEvent(new Event("change"));
    });

    // Save PDF Form Submit
    document.getElementById("pdf-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const title = document.getElementById("pdf-title").value.trim();
        const subject = document.getElementById("pdf-subject").value;
        const uploader = document.getElementById("pdf-uploader").value.trim();
        const file = pdfInput.files[0];
        const feedback = document.getElementById("pdf-feedback");

        if (!title || !uploader || !file) {
            setFeedback(feedback, "Please fill all fields and choose a PDF file.", true);
            return;
        }

        if (sb) {
            if (!currentUser || !currentUser.id) {
                setFeedback(feedback, "Please log in first to upload PDF notes for classmates.", true);
                openLoginModal("login");
                return;
            }

            const submitBtn = e.target.querySelector("button[type='submit']");
            submitBtn.disabled = true;
            setFeedback(feedback, "Uploading PDF to cloud...");

            const safeName = sanitizeFileName(file.name);
            const storagePath = `${currentUser.id}/${Date.now()}-${safeName}`;

            try {
                const { error: uploadErr } = await sb.storage
                    .from(PDF_BUCKET_NAME)
                    .upload(storagePath, file, { contentType: "application/pdf", upsert: false });

                if (uploadErr) {
                    setFeedback(feedback, uploadErr.message || "PDF upload failed.", true);
                    submitBtn.disabled = false;
                    return;
                }

                const { error: metaErr } = await sb.from("pdf_notes").insert({
                    user_id: currentUser.id,
                    title,
                    subject,
                    uploader_name: uploader,
                    file_name: file.name,
                    storage_path: storagePath,
                    file_size: file.size
                });

                if (metaErr) {
                    await sb.storage.from(PDF_BUCKET_NAME).remove([storagePath]);
                    setFeedback(feedback, metaErr.message || "Could not save PDF details.", true);
                    submitBtn.disabled = false;
                    return;
                }

                await loadCloudPdfs();
                e.target.reset();
                document.getElementById("pdf-uploader").value = currentUser.name;
                updateSelectedPdfUI(null);
                setFeedback(feedback, "PDF uploaded! Available on all phones & laptops.");
                setTimeout(() => setFeedback(feedback, ""), 3500);
            } catch {
                setFeedback(feedback, "Upload error. Check your internet connection.", true);
            } finally {
                submitBtn.disabled = false;
            }
            return;
        }

        const record = {
            id: `pdf-${Date.now()}`,
            title,
            subject,
            uploader,
            fileName: file.name,
            size: file.size,
            fileBlob: file,
            createdAt: Date.now()
        };

        try {
            await savePdfToDB(record);
            pdfNotes.unshift(record);
            renderPdfs();
            e.target.reset();
            if (currentUser) {
                document.getElementById("pdf-uploader").value = currentUser.name;
            }
            updateSelectedPdfUI(null);
            setFeedback(feedback, "PDF note saved successfully!");
            setTimeout(() => setFeedback(feedback, ""), 3000);
        } catch {
            setFeedback(feedback, "Could not save PDF in this browser mode.", true);
        }
    });

    // Delete single PDF
    document.getElementById("pdf-list").addEventListener("click", async (e) => {
        const delBtn = e.target.closest("[data-delete-pdf]");
        if (!delBtn) return;
        const id = delBtn.dataset.deletePdf;

        if (sb) {
            const target = pdfNotes.find((p) => p.id === id);
            if (!target) return;
            try {
                const { error } = await sb.from("pdf_notes").delete().eq("id", id);
                if (error) {
                    setFeedback(document.getElementById("pdf-feedback"), error.message || "Could not delete PDF.", true);
                    return;
                }
                if (target.storagePath) {
                    await sb.storage.from(PDF_BUCKET_NAME).remove([target.storagePath]);
                }
                await loadCloudPdfs();
            } catch {
                setFeedback(document.getElementById("pdf-feedback"), "Could not delete PDF.", true);
            }
            return;
        }

        try {
            await deletePdfFromDB(id);
            pdfNotes = pdfNotes.filter((p) => p.id !== id);
            renderPdfs();
        } catch {
            setFeedback(document.getElementById("pdf-feedback"), "Could not delete PDF.", true);
        }
    });

    // Clear all PDFs (local fallback only)
    document.getElementById("clear-pdfs-btn").addEventListener("click", async () => {
        if (sb) return;
        try {
            await clearPdfsFromDB();
            pdfNotes = [];
            renderPdfs();
        } catch {
            setFeedback(document.getElementById("pdf-feedback"), "Could not clear PDFs.", true);
        }
    });

    // Student Question Sharing Form
    document.getElementById("upload-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const studentName = document.getElementById("student-name").value.trim();
        const category = document.getElementById("upload-category").value;
        const question = document.getElementById("upload-question").value.trim();
        const answer = document.getElementById("upload-answer").value.trim();
        const feedback = document.getElementById("upload-feedback");

        if (!studentName || !question || !answer) return;

        if (sb) {
            if (!currentUser || !currentUser.id) {
                setFeedback(feedback, "Please log in first to share a question with classmates.", true);
                openLoginModal("login");
                return;
            }

            const submitBtn = e.target.querySelector("button[type='submit']");
            submitBtn.disabled = true;
            setFeedback(feedback, "Sharing question...");

            try {
                const { error } = await sb.from("shared_questions").insert({
                    user_id: currentUser.id,
                    student_name: studentName,
                    category,
                    question,
                    answer
                });

                if (error) {
                    setFeedback(feedback, error.message || "Could not share question.", true);
                    submitBtn.disabled = false;
                    return;
                }

                await loadCloudSharedQuestions();
                e.target.reset();
                document.getElementById("student-name").value = currentUser.name;
                setFeedback(feedback, "Question shared! Visible on all phones & laptops.");
                setTimeout(() => setFeedback(feedback, ""), 3500);
            } catch {
                setFeedback(feedback, "Network error. Please try again.", true);
            } finally {
                submitBtn.disabled = false;
            }
            return;
        }

        uploadedQuestions.unshift({
            id: `u-${Date.now()}`,
            studentName,
            category,
            question,
            answer,
            votes: 0,
            voted: false,
            createdAt: Date.now()
        });

        writeJSON(UPLOAD_STORAGE_KEY, uploadedQuestions);
        renderUploads();
        e.target.reset();
        if (currentUser) {
            document.getElementById("student-name").value = currentUser.name;
        }
        setFeedback(feedback, "Question shared successfully!");
        setTimeout(() => setFeedback(feedback, ""), 3000);
    });

    // Search & Sort Shared Questions
    document.getElementById("upload-search").addEventListener("input", (e) => {
        uploadSearchQuery = e.target.value;
        renderUploads();
    });
    document.getElementById("upload-sort").addEventListener("change", (e) => {
        uploadSortMode = e.target.value;
        renderUploads();
    });

    // Shared Question Vote / Delete
    document.getElementById("uploaded-list").addEventListener("click", async (e) => {
        const voteBtn = e.target.closest("[data-vote-id]");
        if (voteBtn) {
            const id = voteBtn.dataset.voteId;
            const target = uploadedQuestions.find((item) => item.id === id);
            if (!target) return;

            if (sb) {
                if (!currentUser || !currentUser.id) {
                    setFeedback(document.getElementById("upload-feedback"), "Log in to mark questions helpful.", true);
                    openLoginModal("login");
                    return;
                }
                try {
                    if (target.voted) {
                        await sb
                            .from("shared_question_votes")
                            .delete()
                            .eq("question_id", id)
                            .eq("user_id", currentUser.id);
                    } else {
                        await sb
                            .from("shared_question_votes")
                            .insert({ question_id: id, user_id: currentUser.id });
                    }
                    await loadCloudSharedQuestions();
                } catch {
                    setFeedback(document.getElementById("upload-feedback"), "Could not update vote.", true);
                }
                return;
            }

            target.voted = !target.voted;
            target.votes += target.voted ? 1 : -1;
            writeJSON(UPLOAD_STORAGE_KEY, uploadedQuestions);
            renderUploads();
            return;
        }

        const delBtn = e.target.closest("[data-delete-id]");
        if (delBtn) {
            const id = delBtn.dataset.deleteId;
            if (sb) {
                try {
                    const { error } = await sb.from("shared_questions").delete().eq("id", id);
                    if (error) {
                        setFeedback(document.getElementById("upload-feedback"), error.message || "Could not delete question.", true);
                        return;
                    }
                    await loadCloudSharedQuestions();
                } catch {
                    setFeedback(document.getElementById("upload-feedback"), "Could not delete question.", true);
                }
                return;
            }

            uploadedQuestions = uploadedQuestions.filter((item) => item.id !== id);
            writeJSON(UPLOAD_STORAGE_KEY, uploadedQuestions);
            renderUploads();
        }
    });

    // Clear all shared questions (local fallback only)
    document.getElementById("clear-uploads-btn").addEventListener("click", () => {
        if (sb) return;
        uploadedQuestions = [];
        writeJSON(UPLOAD_STORAGE_KEY, uploadedQuestions);
        renderUploads();
    });

    // Footer Back to Top
    document.getElementById("back-to-top").addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// ---------- Initialize App ----------
async function initApp() {
    showSection(getInitialSection(), false);
    updateAuthUI();
    renderTechQuestions();
    renderCompanyQuestions();
    renderQuizQuestion();
    renderUploads();
    updateDashboard();
    setupEvents();

    if (sb) {
        const pdfSub = document.getElementById("stat-pdfs-sub");
        if (pdfSub) pdfSub.textContent = "Synced via Supabase";

        try {
            const { data } = await sb.auth.getSession();
            if (data && data.session && data.session.user) {
                await loadCloudProfileAndProgress(data.session.user);
            }
        } catch {
            // Stay logged out cleanly if offline
        }

        await Promise.all([loadCloudSharedQuestions(), loadCloudPdfs()]);

        sb.auth.onAuthStateChange((event, session) => {
            if (event === "SIGNED_OUT") {
                currentUser = null;
                updateAuthUI();
                renderUploads();
                renderPdfs();
            } else if (event === "TOKEN_REFRESHED" && session && session.user && !currentUser) {
                loadCloudProfileAndProgress(session.user);
            }
        });
    } else {
        const pdfSub = document.getElementById("stat-pdfs-sub");
        if (pdfSub) pdfSub.textContent = "Saved in browser";
        const authNote = document.getElementById("auth-note");
        if (authNote) {
            authNote.textContent =
                "Offline mode — Supabase CDN could not load, so data is temporarily saved in this browser.";
        }
        loadPdfsFromDB();
    }
}

initApp();
