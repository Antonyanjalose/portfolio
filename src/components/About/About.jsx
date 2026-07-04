import React from "react";
import styles from "./About.module.css";

export const About = () => {
  return (
    <section className={styles.container} id="about">
      <h2 className={styles.title}>About Me</h2>

      <div className={styles.content}>
        <img
          src={"/assets/about/aboutImage.png"}
          alt="Developer working on laptop"
          className={styles.aboutImage}
        />

        <ul className={styles.aboutItems}>

           <li className={styles.aboutItem}>
            <img src={"/assets/about/serverIcon.png"} alt="Backend icon" />
            <div className={styles.aboutItemText}>
              <h3>Backend Development</h3>
              <p>
                I develop scalable backend systems and RESTful APIs using
                Node.js and Express. I work with databases like MongoDB and SQL
                to build secure, efficient, and maintainable applications.
              </p>
            </div>
          </li>
          
          <li className={styles.aboutItem}>
            <img src={"/assets/about/cursorIcon.png"} alt="Frontend icon" />
            <div className={styles.aboutItemText}>
              <h3>Frontend Development</h3>
              <p>
                I build responsive and modern user interfaces using React,
                JavaScript, HTML, and CSS. I focus on performance, clean
                component architecture, and creating smooth user experiences.
              </p>
            </div>
          </li>

         

          <li className={styles.aboutItem}>
            <img src={"/assets/about/serverIcon.png"} alt="DevOps icon" />
            <div className={styles.aboutItemText}>
              <h3>DevOps & Cloud Basics</h3>
              <p>
                I have hands-on experience with DevOps fundamentals including
                containerization with Docker, cloud services on AWS, and
                monitoring tools. I focus on improving deployment workflows and
                building reliable development environments.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};