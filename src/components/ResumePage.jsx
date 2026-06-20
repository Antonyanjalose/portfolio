import styles from './Experience/Experience.module.css'

function ResumePage() {
  return (
    <section className= {styles.container} id='resume'>

      <h2 className={styles.title}>Resume</h2>

      <br /><br />

      <iframe
        src="/assets/Antony_resume.pdf"
        width="100%"
        height="900px"
        title="Resume"
      />

    </section>
  );
}

export default ResumePage;