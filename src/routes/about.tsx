import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SITE_TITLE } from "../constants";

export const Route = createFileRoute("/about")({
  component: About,
});

function About() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const experiences = [
    {
      company: "Oliver Wyman",
      position: "Lead Software Engineer - Quotient AI Team",
      period: "August 2021 - Present",
      location: "New York, NY",
      description:
        "Led front-end design and development of an internal generative AI platform used by thousands of consultants firm-wide. Architected the UI for a tool that orchestrates multiple LLMs, integrates with SharePoint, and includes a visual DAG editor for prompt chaining. Managed a team of front-end engineers.",
    },
    {
      company: "Hauck Interactive",
      position: "Owner/Designer/Developer",
      period: "January 2006 - Present",
      location: "Harrisburg, PA",
      description:
        "Interactive design, development, and branding for small businesses and agencies. Worked with clients including Fitbit, Showtime Networks, Verizon, and NYU.",
    },
    {
      company: "HACC (Harrisburg Area Community College)",
      position: "Adjunct Instructor",
      period: "January 2004 - Present",
      location: "Harrisburg, PA",
      description:
        "Teach interactive media and design. Serving on the graphic and interactive design program's advisory board.",
    },
    {
      company: "Deloitte",
      position: "Senior Solutions Specialist",
      period: "June 2019 - August 2021",
      location: "Mechanicsburg, PA",
      description:
        "Built D3 and ArcGIS visualizations on a React-based CMS backed by PostgreSQL for a federal government client.",
    },
    {
      company: "New York Stock Exchange",
      position: "Engineer",
      period: "July 2018 - April 2019",
      location: "New York, NY",
      description:
        "Assisted in the acquisition of the startup Radiate, helped architect ICE/NYSE's Insights portal and developed a custom video player. Supplied design/development to other Intercontinental Exchange sites including Bakkt.",
    },
  ];

  return (
    <section id="about">
      <title>{`About - ${SITE_TITLE}`}</title>
      <grid-container size="lg" style={{ margin: "0 auto", padding: "0" }}>
        <grid-row style={{ alignItems: "stretch" }}>
          <grid-col span="8" style={{ display: "flex" }}>
            <div
              className="box element-fade"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(1rem)",
                transitionDelay: "0.3s",
              }}
            >
              <h1>About</h1>
              <h2>Overview</h2>
              <p style={{ paddingLeft: "1rem" }}>
                I started my career as a web designer completing interface
                designs, illustration work, and simple web-based games and
                screensavers. I was attracted to programming in the early 2000s
                through Flash/ActionScript and programmatic art in{" "}
                <a href="https://processing.org/" target="_blank">
                  Processing
                </a>
                . I've transitioned that interest to standards-based languages,
                and am always focusing on technology through the lens of the
                user.
              </p>
              <p style={{ paddingLeft: "1rem" }}>
                Check out my <a href="/now">Now</a> page to read up on what I'm
                currently doing or my blog at{" "}
                <a href="https://mandalatv.net/" target="_blank">
                  mandalatv.net
                </a>
                .
              </p>
              <hr />
              {/* Career Journey */}
              <h2>Career Journey</h2>
              {experiences.map((exp) => (
                <>
                  <div
                    style={{
                      margin: "0 1rem",
                    }}
                    key={exp.company}
                  >
                    <h4 style={{ marginBottom: "0" }}>{exp.position}</h4>
                    <p style={{ marginTop: "0" }}>
                      {exp.company}
                      <br />
                      {exp.period} | {exp.location}
                    </p>
                    <p>{exp.description}</p>
                  </div>
                  <hr />
                </>
              ))}

              <h2>Education</h2>
              <ul>
                <li>
                  <strong>New York University</strong> - Master of Professional
                  Studies, Interactive Telecommunications
                </li>
                <li>
                  <strong>Pennsylvania State University</strong> - Bachelor of
                  Humanities, Communications
                </li>
                <li>
                  <strong>Harrisburg Area Community College</strong> - Associate
                  of Art, Graphic Design
                </li>
              </ul>

              <hr />
              <grid-container style={{ margin: "0 auto", padding: "0" }}>
                <grid-row style={{ alignItems: "stretch" }}>
                  <grid-col span="6" style={{ display: "flex" }}>
                    <div>
                      <h2>Honors &amp; Awards</h2>
                      <ul>
                        <li>14 Keystone Media Awards for illustration</li>
                        <li>
                          Prix Ars Electronica, Honorary Mention: "Digital
                          Communities", 2006
                        </li>
                      </ul>
                    </div>
                  </grid-col>
                  <grid-col span="6" style={{ display: "flex" }}>
                    <div>
                      <h2>Quick Facts</h2>
                      <ul>
                        <li>Ultimate Frisbee player</li>
                        <li>Based in Harrisburg, Pennsylvania</li>
                        <li>20+ years teaching web design</li>
                        <li>Practice Judo and Jujitsu</li>
                      </ul>
                    </div>
                  </grid-col>
                </grid-row>
              </grid-container>
            </div>
          </grid-col>
          <grid-col span="4" style={{ display: "flex" }}>
            <div style={{ width: "100%" }}>
              <img
                src="images/rich-hauck.webp"
                alt="Rich Hauck"
                className="element-fade border"
                style={{
                  width: "100%",
                  objectFit: "cover",
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(1rem)",
                  transitionDelay: "0.7s",
                }}
              />
              {/* Technical Skills */}
              <div
                id="technical-skills"
                className="element-fade box"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(1rem)",
                  transitionDelay: "1.1s",
                }}
              >
                <h2>Technical Skills</h2>
                <ul>
                  <li>HTML</li>
                  <li>CSS</li>
                  <li>JavaScript</li>
                  <li>Vue.js</li>
                  <li>TypeScript</li>
                  <li>React</li>
                  <li>Next.js</li>
                  <li>Solid.js</li>
                  <li>Node.js</li>
                  <li>Python</li>
                  <li>MariaDB</li>
                  <li>PHP</li>
                  <li>UI/UX Design</li>
                  <li>Prototyping</li>
                  <li>Brand Identity</li>
                  <li>Illustration</li>
                  <li>Figma</li>
                  <li>Photoshop</li>
                  <li>Illustrator</li>
                  <li>AI</li>
                  <li>D3.js</li>
                </ul>
              </div>
            </div>
          </grid-col>
        </grid-row>
      </grid-container>
    </section>
  );
}
