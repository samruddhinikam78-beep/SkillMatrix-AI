
import { useState } from "react";
import {
  UploadCloud, FileText, CheckCircle2, AlertCircle, Sparkles,
  LoaderCircle, X, Award, Target, BriefcaseBusiness,
  GraduationCap, Lightbulb, ShieldCheck, FileCheck2,
  TrendingUp, BrainCircuit, RefreshCw
} from "lucide-react";

import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import mammoth from "mammoth/mammoth.browser";
import "./ResumeAnalyzer.css";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

/* Career profiles used for automatic role detection */
const roleSkills = {
  "Frontend Developer": ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Bootstrap", "Tailwind", "Responsive Design", "Git", "API"],
  "Backend Developer": ["Java", "Python", "Node.js", "SQL", "MongoDB", "Express", "REST API", "Authentication", "Git", "Database"],
  "Full Stack Developer": ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "MongoDB", "SQL", "API", "Git"],
  "Web Developer": ["HTML", "CSS", "JavaScript", "React", "Node.js", "Responsive Design", "Git", "API", "Bootstrap", "SQL"],
  "Software Engineer": ["Java", "Python", "C++", "Data Structures", "Algorithms", "OOP", "SQL", "Git", "Problem Solving", "API"],
  "Java Developer": ["Java", "OOP", "Spring Boot", "SQL", "JDBC", "Hibernate", "REST API", "Maven", "Git", "Data Structures"],
  "Python Developer": ["Python", "Django", "Flask", "SQL", "REST API", "Pandas", "NumPy", "Git", "OOP", "Automation"],
  "C / C++ Developer": ["C", "C++", "OOP", "Data Structures", "Algorithms", "Pointers", "Memory Management", "Problem Solving", "Git"],
  "Data Analyst": ["Python", "SQL", "Excel", "Power BI", "Tableau", "Statistics", "Data Analysis", "Pandas", "Data Visualization", "NumPy"],
  "Data Scientist": ["Python", "Machine Learning", "Statistics", "SQL", "Pandas", "NumPy", "Scikit-learn", "Data Visualization", "Deep Learning", "Data Science"],
  "AI / ML Engineer": ["Python", "Machine Learning", "Deep Learning", "Artificial Intelligence", "TensorFlow", "PyTorch", "NLP", "Scikit-learn", "Statistics", "Data Science"],
  "UI/UX Designer": ["Figma", "UI Design", "UX Design", "Wireframing", "Prototyping", "User Research", "Adobe XD", "Design Systems", "Typography", "Responsive Design"],
  "Graphic Designer": ["Photoshop", "Illustrator", "Canva", "Typography", "Branding", "Graphic Design", "Visual Design", "Color Theory", "InDesign"],
  "Cybersecurity Analyst": ["Cybersecurity", "Networking", "Linux", "Python", "Network Security", "Security Analysis", "Risk Assessment", "Ethical Hacking", "Firewalls", "SIEM"],
  "Cloud Engineer": ["AWS", "Azure", "Google Cloud", "Linux", "Networking", "Docker", "Kubernetes", "Cloud Computing", "Python", "DevOps"],
  "DevOps Engineer": ["Linux", "Docker", "Kubernetes", "Jenkins", "Git", "CI/CD", "AWS", "Python", "Terraform", "Automation"],
  "Software Tester / QA": ["Manual Testing", "Automation Testing", "Selenium", "Java", "Python", "Test Cases", "Bug Tracking", "JIRA", "API Testing", "SQL"],
  "Database Administrator": ["SQL", "MySQL", "Oracle", "PostgreSQL", "Database Management", "Backup", "Database Security", "MongoDB", "Performance Tuning"],
  "Digital Marketing Specialist": ["SEO", "SEM", "Social Media Marketing", "Google Analytics", "Content Marketing", "Email Marketing", "Digital Marketing", "Keyword Research", "Google Ads"],
  "Business Analyst": ["Business Analysis", "Excel", "SQL", "Power BI", "Data Analysis", "Documentation", "Communication", "Requirement Analysis", "Problem Solving", "JIRA"],
  "Project Manager": ["Project Management", "Agile", "Scrum", "JIRA", "Leadership", "Communication", "Planning", "Risk Management", "Team Management", "Documentation"],
  "Content Writer": ["Content Writing", "Copywriting", "Editing", "Research", "SEO", "Communication", "Blog Writing", "Proofreading", "Content Strategy"]
};

const allSkillKeywords = [
  "HTML", "CSS", "JavaScript", "React", "Node.js", "Python",
  "Java", "C", "C++", "SQL", "MySQL", "MongoDB", "Express",
  "Git", "GitHub", "REST API", "API", "Bootstrap", "Tailwind",
  "TypeScript", "PHP", "Excel", "Power BI", "Tableau", "Figma",
  "UI Design", "UX Design", "Machine Learning", "Deep Learning",
  "Artificial Intelligence", "Data Analysis", "Data Science",
  "TensorFlow", "PyTorch", "Communication", "Problem Solving",
  "Leadership", "Teamwork", "Project Management", "Django",
  "Flask", "Pandas", "NumPy", "Scikit-learn", "Statistics",
  "NLP", "Kotlin", "Android Studio", "Firebase", "Swift", "Xcode",
  "Cybersecurity", "Networking", "Linux", "AWS", "Azure",
  "Google Cloud", "Docker", "Kubernetes", "Jenkins", "Terraform",
  "Wireframing", "Prototyping", "User Research", "Adobe XD",
  "Photoshop", "Illustrator", "Canva", "Typography", "Branding",
  "Selenium", "Manual Testing", "Automation Testing", "JIRA",
  "Oracle", "PostgreSQL", "SEO", "SEM", "Google Analytics",
  "Content Marketing", "Email Marketing", "Google Ads",
  "Recruitment", "Talent Acquisition", "Agile", "Scrum",
  "Market Research", "TCP/IP", "Troubleshooting", "Copywriting",
  "Editing", "Research", "Documentation", "Data Structures",
  "Algorithms", "OOP", "Spring Boot", "JDBC", "Hibernate",
  "Maven", "Responsive Design", "Database", "Authentication",
  "CI/CD", "Risk Management", "Team Management",
  "Cloud Computing", "Network Security", "Ethical Hacking",
  "Firewalls", "SIEM", "Scalable Systems", "Django", "Flask",
  "Graphic Design", "Visual Design", "Color Theory", "InDesign",
  "Test Cases", "Bug Tracking", "API Testing", "Social Media Marketing",
  "Keyword Research", "Business Analysis", "Requirement Analysis",
  "Content Writing", "Blog Writing", "Proofreading",
  "Automation", "Pointers", "Memory Management", "JIRA"
];

/* Match complete skill terms instead of accidental partial words */
function containsSkill(text, skill) {
  const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9])`, "i");
  return pattern.test(text);
}

async function extractResumeText(file) {
  const extension = file.name.split(".").pop().toLowerCase();
  const buffer = await file.arrayBuffer();

  if (extension === "pdf") {
    const pdf = await pdfjsLib.getDocument({
      data: new Uint8Array(buffer)
    }).promise;

    let fullText = "";

    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();

      fullText += content.items
        .map((item) => ("str" in item ? item.str : ""))
        .join(" ") + "\n";
    }

    return fullText;
  }

  if (extension === "docx") {
    const result = await mammoth.extractRawText({ arrayBuffer: buffer });
    return result.value;
  }

  if (extension === "txt") {
    return new TextDecoder("utf-8").decode(buffer);
  }

  if (extension === "doc") {
    throw new Error("Old .doc files are not supported. Please save your resume as PDF or DOCX.");
  }

  throw new Error("Please upload a PDF, DOCX or TXT resume.");
}

/* Automatically identify the closest matching career profile */
function detectCareerRole(text) {
  const scores = Object.entries(roleSkills).map(([role, skills]) => {
    const matched = skills.filter((skill) => containsSkill(text, skill));
    return {
      role,
      matched,
      score: matched.length,
      percentage: Math.round((matched.length / skills.length) * 100)
    };
  });

  scores.sort((a, b) => b.score - a.score);

  if (!scores.length || scores[0].score < 2) {
    return {
      role: "General Professional",
      matched: [],
      missing: [],
      percentage: 0
    };
  }

  const best = scores[0];

  return {
    role: best.role,
    matched: best.matched,
    missing: roleSkills[best.role].filter((skill) => !best.matched.includes(skill)),
    percentage: best.percentage
  };
}

function analyzeResume(text) {
  const career = detectCareerRole(text);

  const detectedSkills = allSkillKeywords.filter((skill) =>
    containsSkill(text, skill)
  );

  const sections = [
    { name: "Contact information", found: /@|phone|mobile|contact/i.test(text) },
    { name: "Education", found: /education|degree|bachelor|diploma|university|college|ssc|hsc/i.test(text) },
    { name: "Technical skills", found: /skills|technologies|programming|tools/i.test(text) },
    { name: "Projects", found: /projects|project experience|portfolio/i.test(text) },
    { name: "Experience", found: /experience|internship|worked|employment/i.test(text) },
    { name: "Certifications", found: /certification|certificates|course|credential/i.test(text) }
  ];

  const sectionScore = Math.round(
    (sections.filter((section) => section.found).length / sections.length) * 100
  );

  const skillScore = career.percentage;
  const score = Math.round(skillScore * 0.7 + sectionScore * 0.3);

  const suggestions = [];

  if (!sections[0].found) suggestions.push("Add your email address and contact information.");
  if (!sections[1].found) suggestions.push("Add a clear education section.");
  if (!sections[2].found) suggestions.push("Include a dedicated skills or technologies section.");
  if (!sections[3].found) suggestions.push("Add projects and explain your contribution and outcomes.");
  if (!sections[4].found) suggestions.push("Mention internships, practical training or relevant experience, if available.");
  if (!sections[5].found) suggestions.push("Add relevant certifications or completed courses, if available.");

  if (career.missing.length) {
    suggestions.push(
      `For a ${career.role} profile, consider learning or highlighting: ${career.missing.slice(0, 5).join(", ")}.`
    );
  }

  if (!suggestions.length) {
    suggestions.push("Your resume includes the main sections checked. Keep your project details and skills updated.");
  }

  return {
    role: career.role,
    score,
    matchedSkills: career.matched,
    missingSkills: career.missing,
    detectedSkills,
    sections,
    suggestions,
    wordCount: text.trim().split(/\s+/).filter(Boolean).length
  };
}

export default function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0];
    if (!selectedFile) return;

    setError("");
    setResult(null);

    if (selectedFile.size > 10 * 1024 * 1024) {
      setFile(null);
      setError("File size must be less than 10 MB.");
      event.target.value = "";
      return;
    }

    const extension = selectedFile.name.split(".").pop().toLowerCase();

    if (!["pdf", "docx", "doc", "txt"].includes(extension)) {
      setFile(null);
      setError("Please choose a PDF, DOCX or TXT resume.");
      event.target.value = "";
      return;
    }

    setFile(selectedFile);
  };

  const handleAnalyze = async () => {
    if (!file) {
      setError("Please upload your resume first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const text = await extractResumeText(file);

      if (!text || text.trim().length < 40) {
        throw new Error(
          "We could not read enough text. If this is a scanned PDF, please upload a text-based PDF or DOCX file."
        );
      }

      setResult(analyzeResume(text));
    } catch (err) {
      setError(err.message || "Unable to analyze this resume. Please try another file.");
    } finally {
      setLoading(false);
    }
  };

  const resetAnalyzer = () => {
    setFile(null);
    setResult(null);
    setError("");
  };

  return (
    <div className="ra-page">

      <div className="ra-heading">
        <div>
          <div className="ra-eyebrow">
            <span /> CAREER TOOLS / RESUME INTELLIGENCE
          </div>
          <h1>Resume <span>Analyzer</span></h1>
          <p>Understand your skills, discover your career profile and improve your resume.</p>
        </div>

        <div className="ra-heading-icon">
          <BrainCircuit size={27} />
        </div>
      </div>

      <div className="ra-layout">

        <section className="ra-card ra-upload-card">
          <div className="ra-card-title">
            <div>
              <h2>Upload your resume</h2>
              <p>Choose your resume and let the analyzer review it automatically.</p>
            </div>
            <div className="ra-small-icon"><UploadCloud size={20} /></div>
          </div>

          <label className="ra-dropzone">
            <input
              type="file"
              accept=".pdf,.docx,.doc,.txt"
              onChange={handleFileChange}
              hidden
            />
            <div className="ra-upload-icon">
              <UploadCloud size={29} />
            </div>
            <strong>Drop your resume here</strong>
            <span>or click to browse files from your device</span>
            <small>PDF, DOCX or TXT · Maximum 10 MB</small>
          </label>

          {file && (
            <div className="ra-file">
              <div className="ra-file-icon"><FileText size={21} /></div>
              <div className="ra-file-info">
                <strong>{file.name}</strong>
                <span>{(file.size / 1024 / 1024).toFixed(2)} MB · Ready to analyze</span>
              </div>
              <CheckCircle2 size={19} className="ra-success-icon" />
              <button
                className="ra-remove"
                onClick={resetAnalyzer}
                type="button"
                aria-label="Remove file"
              >
                <X size={17} />
              </button>
            </div>
          )}

          {error && (
            <div className="ra-error">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <button
            className="ra-button"
            onClick={handleAnalyze}
            disabled={!file || loading}
            type="button"
          >
            {loading ? (
              <>
                <LoaderCircle className="ra-spin" size={18} />
                Analyzing your resume...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Analyze Resume
              </>
            )}
          </button>

          <div className="ra-privacy">
            <ShieldCheck size={15} />
            <span>Your file is processed in your browser and is not uploaded to a server.</span>
          </div>
        </section>

        <section className="ra-card ra-checklist-card">
          <div className="ra-card-title">
            <div>
              <h2>Resume readiness</h2>
              <p>Important sections checked in your document.</p>
            </div>
            <div className="ra-small-icon"><FileCheck2 size={20} /></div>
          </div>

          <div className="ra-checklist">
            {(result ? result.sections : [
              { name: "Contact information", found: false },
              { name: "Education", found: false },
              { name: "Technical skills", found: false },
              { name: "Projects", found: false },
              { name: "Experience", found: false },
              { name: "Certifications", found: false }
            ]).map((item) => (
              <div className="ra-check-row" key={item.name}>
                <span className={item.found ? "ra-check-yes" : "ra-check-pending"}>
                  {item.found ? <CheckCircle2 size={17} /> : <span />}
                </span>
                <span>{item.name}</span>
                <small>{result ? (item.found ? "Found" : "Not detected") : "Pending"}</small>
              </div>
            ))}
          </div>

          <div className="ra-note">
            <Lightbulb size={16} />
            <span>Upload a resume to see which sections are detected.</span>
          </div>
        </section>
      </div>

      {result && (
        <section className="ra-results">

          <div className="ra-results-heading">
            <div>
              <div className="ra-eyebrow"><span /> YOUR RESUME REPORT</div>
              <h2>Analysis <span>Results</span></h2>
              <p>Your career profile was automatically identified from the resume content.</p>
            </div>
            <button className="ra-reset-button" onClick={resetAnalyzer} type="button">
              <RefreshCw size={15} /> Analyze another
            </button>
          </div>

          <div className="ra-highlight">
            <div className="ra-highlight-icon"><BriefcaseBusiness size={24} /></div>
            <div>
              <small>IDENTIFIED CAREER PROFILE</small>
              <h3>{result.role}</h3>
              <p>Based on the skills detected in your resume</p>
            </div>
            <div className="ra-highlight-score">
              <strong>{result.score}%</strong>
              <span>Resume score</span>
            </div>
          </div>

          <div className="ra-stats">
            <div className="ra-stat">
              <div className="ra-stat-icon purple"><Target size={19} /></div>
              <strong>{result.matchedSkills.length}</strong>
              <span>Matched role skills</span>
            </div>
            <div className="ra-stat">
              <div className="ra-stat-icon orange"><TrendingUp size={19} /></div>
              <strong>{result.missingSkills.length}</strong>
              <span>Skills to consider</span>
            </div>
            <div className="ra-stat">
              <div className="ra-stat-icon green"><GraduationCap size={19} /></div>
              <strong>{result.sections.filter((s) => s.found).length}/{result.sections.length}</strong>
              <span>Sections detected</span>
            </div>
            <div className="ra-stat">
              <div className="ra-stat-icon blue"><FileText size={19} /></div>
              <strong>{result.wordCount}</strong>
              <span>Words detected</span>
            </div>
          </div>

          <div className="ra-result-grid">

            <div className="ra-result-card">
              <h3><CheckCircle2 size={18} /> Matched skills</h3>
              <p className="ra-card-subtitle">Skills found for your identified career profile.</p>
              <div className="ra-tags">
                {result.matchedSkills.length ? result.matchedSkills.map((skill) => (
                  <span className="ra-tag ra-tag-good" key={skill}>{skill}</span>
                )) : <p>No role-specific skills were detected.</p>}
              </div>
            </div>

            <div className="ra-result-card">
              <h3><Target size={18} /> Skills to consider</h3>
              <p className="ra-card-subtitle">Skills from the detected profile that were not found.</p>
              <div className="ra-tags">
                {result.missingSkills.length ? result.missingSkills.map((skill) => (
                  <span className="ra-tag ra-tag-missing" key={skill}>{skill}</span>
                )) : <p>No additional profile skills to list.</p>}
              </div>
            </div>

            <div className="ra-result-card">
              <h3><Award size={18} /> All detected skills</h3>
              <p className="ra-card-subtitle">Recognized skills and keywords in your resume.</p>
              <div className="ra-tags">
                {result.detectedSkills.length ? result.detectedSkills.map((skill) => (
                  <span className="ra-tag" key={skill}>{skill}</span>
                )) : <p>No common skills were detected.</p>}
              </div>
            </div>

            <div className="ra-result-card">
              <h3><Lightbulb size={18} /> Improvement suggestions</h3>
              <p className="ra-card-subtitle">Practical areas you can review in your resume.</p>
              <ul className="ra-suggestions">
                {result.suggestions.map((suggestion, index) => (
                  <li key={index}>{suggestion}</li>
                ))}
              </ul>
            </div>

          </div>

          <div className="ra-disclaimer">
            <AlertCircle size={16} />
            <span>This is a preliminary keyword-based review, not a professional hiring decision. A missing skill does not necessarily mean you do not have that skill.</span>
          </div>
        </section>
      )}
    </div>
  );
}
