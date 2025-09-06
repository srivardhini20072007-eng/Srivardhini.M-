<!DOCTYPE html>

<html lang="en">

<head>

    <title>Portfolio via JavaScript</title>

</head>

<body>

<script>

    // Create CSS dynamically

    const style = document.createElement('style');

    style.textContent = `

        body {

            font-family: Arial, sans-serif;

            margin: 0;

            padding: 0;

            background-color: #f4f4f4;

            color: #333;

        }

        header {

            background: #4CAF50;

            color: white;

            text-align: center;

            padding: 20px 0;

        }

        header img {

            width: 120px;

            height: 120px;

            border-radius: 50%;

            margin-top: 10px;

        }

        nav {

            background: #333;

            padding: 10px;

            text-align: center;

        }

        nav a {

            color: white;

            text-decoration: none;

            margin: 15px;

            font-size: 18px;

        }

        nav a:hover {

            color: #4CAF50;

        }

        section {

            max-width: 900px;

            margin: 20px auto;

            padding: 20px;

            background: white;

            border-radius: 8px;

            box-shadow: 0 2px 8px rgba(0,0,0,0.1);

        }

        h2 {

            color: #4CAF50;

            border-bottom: 2px solid #4CAF50;

            padding-bottom: 5px;

        }

        .skills span {

            display: inline-block;

            background: #4CAF50;

            color: white;

            padding: 5px 10px;

            margin: 5px;

            border-radius: 5px;

        }

        footer {

            text-align: center;

            background: #333;

            color: white;

            padding: 10px 0;

            margin-top: 20px;

        }

    `;

    document.head.appendChild(style);

    // Create the entire HTML using JS

    document.body.innerHTML = `

        <header>

            <h1>My Portfolio</h1>

            <h2>Srivardhini.M</h2>

            <p>Computer Science Student</p>

        </header>

        <nav>

            <a href="#about">About</a>

            <a href="#education">Education</a>

            <a href="#skills">Skills</a>

            <a href="#projects">Projects</a>

            <a href="#contact">Contact</a>

        </nav>

        <section id="about">

            <h2>About Me</h2>

            <p>Hello! I am Srivardhini.M, a passionate Computer Science student with a strong interest in programming languages like Python and C++. I enjoy building creative and functional web applications.</p>

        </section>

        <section id="education">

            <h2>Education</h2>

            <ul>

                <li><b>Bachelor of Computer Science</b> - Vidhya Sagar Women's College (2024 - 2027)</li>

                <li><b>High School</b> - Government Higher Secondary School Sembakkam (2022 - 2024)</li>

            </ul>

        </section>

        <section id="skills" class="skills">

            <h2>Skills</h2>

            <span>HTML</span>

            <span>CSS</span>

            <span>JavaScript</span>

            <span>Python</span>

            <span>C++</span>

        </section>

        <section id="projects">

            <h2>Projects</h2>

            <ul>

                <li><b>Portfolio Website</b> - A responsive personal portfolio using HTML, CSS, and JS.</li>

                <li><b>Student Management System</b> - A Python-based desktop application.</li>

            </ul>

        </section>

        <section id="contact">

            <h2>Contact</h2>

            <p>Email: srivardhini20072007@gmail.com</p>

            <p>Phone: 7358873192</p>

            <p>LinkedIn: <a href="#" target="_blank">linkedin.com/in/Srivardhini</a></p>

        </section>

        <footer>

            <p>&copy; 2025 Srivardhini.M | All Rights Reserved</p>

        </footer>

    `;

</script>

</body>

</html>