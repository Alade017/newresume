import profileImg from './assets/img/alade.png'


function myResume() {

    return (
        <div>
            <div className="main-page">
                <header className='header'>
                    <h1>Ibrahim Abdulmalik
                        Adeyemi Resume
                    </h1>
                    <nav className="navbar">
                        <ul>
                            <li><a href="#Experience">Experience</a></li>
                            <li><a href="#Education">Education</a></li>
                            <li><a href="#Skills">Skills</a></li>
                            <li><a href="#Contact">Contact</a></li>
                        </ul>
                    </nav>
                </header>
                <section className="article">
                    <p>Welcome to my webpage, I hope you will enjoy it.</p>
                    <hr />
                    <figure className="image-card">
                        <img src={profileImg} alt="Ibrahim Abdulmalik picture" className='author-img' />
                        <figcaption className="author-desc"
                        >My name is Ibrahim Abdulmalik Adeyemi</figcaption
                        >
                    </figure>
                </section>
                <section id="Experience">
                    <h2>Experience</h2>
                    <table>
                        <thead>
                            <tr>
                                <th>Company</th>
                                <th>Details</th>
                                <th>Years</th>
                            </tr>
                        </thead>
                    </table>
                    <p>No work experience yet!</p>
                    <div>
                        <h2>Interests</h2>
                        <ol>
                            <li>Coding</li>
                            <li>Python</li>
                            <li>Computers</li>
                            <li>Javascript</li>
                            <li>Programming</li>
                        </ol>
                    </div>
                </section>
                <section id="Skills">
                    <h2>Skills</h2>
                    <ul>
                        <li>SEO</li>
                        <li>HTML</li>
                        <li>CSS</li>
                        <li>React</li>
                        <li>Bash Script</li>
                        <li>
                            Javascript
                            <ul>
                                <li>DOM</li>
                                <li>Node</li>
                            </ul>
                        </li>
                    </ul>
                </section>
                <section id="Contact">
                    <h2>Contact Me</h2>
                    <p>
                        Contact me at:
                        <a href="mailto:adeyemimalik207@gmail.com" target="_blank"
                        > Email address</a
                        >
                    </p>
                </section>
                <footer className="footer">
                    AladTech Copyright&copy; 2024 --- Please contact
                    me to find out more
                </footer>
            </div>
        </div>
    )
}
export default myResume
