import './App.css';

function App() {
  const projects = [
    {
      title: 'FoodCourt',
      description:
        'A campus cafeteria online ordering system with menu management, ordering, order tracking and an admin dashboard.',
      tech: 'React, Node.js, Express, MongoDB',
    },
    {
      title: 'Parachinar',
      description:
        'A ride-booking web application designed for users to find and book rides easily.',
      tech: 'React, Node.js, Express, MongoDB',
    },
    {
      title: 'Analytics Dashboard',
      description:
        'A responsive dashboard for displaying users, sales, orders and analytics using charts.',
      tech: 'React, MUI, Nivo',
    },
  ];

  const skills = [
    'HTML',
    'CSS',
    'JavaScript',
    'React.js',
    'Node.js',
    'Express.js',
    'MongoDB',
    'Git & GitHub',
    'MUI',
    'Nivo',
  ];

  return (
    <div className="portfolio">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Hassanain</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="hero">
        <div>
          <p className="small-title">Hello, I'm</p>

          <h1>Hassanain Haider</h1>

          <h2>Full Stack Developer</h2>

          <p className="hero-text">
            I build modern, responsive and user-friendly web applications
            using React, Node.js, Express and MongoDB.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View Projects
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <h2>About Me</h2>

        <p>
          I am a Software Engineering student and aspiring Full Stack
          Developer. I enjoy building web applications and learning modern
          technologies. My main focus is creating clean, responsive and
          practical applications.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h2>My Skills</h2>

        <div className="skills-container">
          {skills.map((skill, index) => (
            <div className="skill" key={index}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <h2>My Projects</h2>

        <div className="projects-container">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>

              <div className="project-number">
                0{index + 1}
              </div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <span>{project.tech}</span>

              <button className="project-btn">
                View Project
              </button>

            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="section">
        <h2>Experience</h2>

        <div className="experience-card">

          <h3>Full Stack Development</h3>

          <p className="experience-date">
            2025 - Present
          </p>

          <p>
            Working on full-stack web development projects using React,
            Node.js, Express.js and MongoDB. Developing responsive interfaces,
            REST APIs and database-driven applications.
          </p>

        </div>

        <div className="experience-card">

          <h3>Software Engineering Student</h3>

          <p className="experience-date">
            Air University
          </p>

          <p>
            Studying Software Engineering with a focus on web development,
            software engineering principles, databases and application
            development.
          </p>

        </div>
      </section>

      {/* Education */}
      <section className="section">
        <h2>Education</h2>

        <div className="education-card">
          <h3>Bachelor of Software Engineering</h3>

          <p>Air University</p>

          <p>
            Currently pursuing my degree in Software Engineering.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section contact">
        <h2>Let's Work Together</h2>

        <p>
          Have a project idea or want to connect? Feel free to contact me.
        </p>

        <a
          href="mailto:your-email@example.com"
          className="primary-btn"
        >
          Email Me
        </a>
      </section>

      {/* Footer */}
      <footer>
        <p>
          © 2026 Hassanain Haider. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;