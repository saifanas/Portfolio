import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Cloud, Container, Cpu, Server, Award, Briefcase, GraduationCap, Terminal, Send, CheckCircle, Code2, Rocket, Zap } from 'lucide-react';

export default function SaifAnasPortfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [terminalText, setTerminalText] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('idle'); // idle, sending, success, error
  const terminalRef = useRef(null);

  const fullTerminalText = `$ kubectl get pods -n production
NAME                          READY   STATUS    RESTARTS   AGE
nginx-deployment-66b6c48dd5   1/1     Running   0          2d
mysql-statefulset-0           1/1     Running   0          5d

$ docker ps
CONTAINER ID   IMAGE           STATUS         PORTS
a1b2c3d4e5f6   app:latest      Up 2 hours     0.0.0.0:8080->8080

$ terraform apply
Apply complete! Resources: 15 added, 0 changed, 0 destroyed.`;

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    // Terminal typing effect
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index < fullTerminalText.length) {
        setTerminalText(fullTerminalText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(typingInterval);
      }
    }, 30);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(typingInterval);
    };
  }, []);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');

    try {
      // Using Web3Forms API - free form backend
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: 'YOUR_WEB3FORMS_ACCESS_KEY', // User needs to replace this with their own key from web3forms.com
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Contact from ${formData.name}`,
        }),
      });

      if (response.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
        setTimeout(() => setFormStatus('idle'), 5000);
      }
    } catch (error) {
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  };

  const projects = [
    {
      title: "AWS EKS - 2048 Game Deployment",
      subtitle: "Production-Grade Kubernetes on AWS",
      category: "Cloud Infrastructure",
      description: "Production-grade Kubernetes application on AWS EKS using Fargate, eliminating worker node management. Implemented AWS Load Balancer Controller with Ingress and IAM Roles for Service Accounts for secure, credential-free access.",
      tech: ["AWS EKS", "Kubernetes", "Fargate", "Helm", "IAM", "ALB", "eksctl"],
      color: "from-orange-500 to-red-600",
      date: "Jan 2025",
      github: "https://github.com/saifanas/2048-game-EKS.git",
      highlights: [
        "Zero worker node management with Fargate",
        "Automated deployment with Helm charts",
        "Secure IRSA implementation"
      ]
    },
    {
      title: "Automated Java Deployment",
      subtitle: "GitHub Actions CI/CD Pipeline",
      category: "DevOps Automation",
      description: "End-to-end CI/CD pipeline for Spring Boot using GitHub Actions. Automated Maven build, Docker image creation, and secure deployment to AWS EC2 via SSH with zero manual intervention on every code push.",
      tech: ["GitHub Actions", "Docker", "Spring Boot", "AWS EC2", "Maven", "SSH"],
      color: "from-blue-500 to-cyan-600",
      date: "Jan 2025",
      github: "https://github.com/saifanas",
      highlights: [
        "100% automated deployment workflow",
        "Docker Hub integration",
        "Zero-downtime container replacement"
      ]
    },
    {
      title: "DevOps Exam Platform",
      subtitle: "Three-Tier DevSecOps Pipeline",
      category: "DevSecOps",
      description: "Containerized two-tier exam application with complete CI/CD automation. Integrated SonarQube, Trivy, and Docker Scout for security scanning. Reduced deployment time from 2+ hours to just 8 minutes with 100% code quality compliance.",
      tech: ["Jenkins", "Docker", "SonarQube", "Trivy", "Docker Scout", "Python Flask", "MySQL"],
      color: "from-purple-500 to-pink-600",
      date: "Jan 2025",
      github: "https://github.com/saifanas/DevOps-Exam-App-Python.git",
      highlights: [
        "93% reduction in deployment time",
        "Automated security scanning",
        "Zero-defect deployments"
      ]
    }
  ];

  const skills = [
    { 
      category: "Cloud & Infrastructure",
      items: ["AWS (EC2, S3, IAM, VPC, CloudFormation, Lambda)", "Terraform", "Kubernetes", "Docker"],
      icon: Cloud,
      level: 92
    },
    { 
      category: "CI/CD & Automation",
      items: ["Jenkins", "GitHub Actions", "Ansible", "Argo CD", "Helm"],
      icon: Container,
      level: 90
    },
    { 
      category: "DevSecOps & Monitoring",
      items: ["SonarQube", "Trivy", "Docker Scout", "Nagios"],
      icon: Server,
      level: 85
    },
    { 
      category: "Languages & Scripting",
      items: ["Bash", "Python", "Linux (Debian, RHEL, Alpine)", "Git"],
      icon: Terminal,
      level: 88
    }
  ];

  const experience = [
    {
      company: "Internship Studio",
      role: "DevOps Engineer Intern",
      location: "Pune",
      period: "Oct 2024 - Nov 2024",
      highlights: [
        "Implemented Jenkins pipeline for automated CI/CD, reducing manual labor by 80%",
        "Built and packaged Maven-based web application with automated deployment",
        "Deployed applications on Apache Tomcat server with full automation"
      ]
    },
    {
      company: "Forage (AWS APAC)",
      role: "Solutions Architecture Virtual Experience",
      location: "Remote",
      period: "Dec 2024",
      highlights: [
        "Designed scalable Elastic Beanstalk hosting architecture",
        "Addressed rapid growth and performance optimization challenges",
        "Presented technical solutions with cost analysis to stakeholders"
      ]
    }
  ];

  const certifications = [
    { name: "Oracle Certified DevOps Professional", issuer: "Oracle University" },
    { name: "Introduction to Monitoring Kubernetes", issuer: "DataDog" },
    { name: "AWS Solutions Architecture Job Simulation", issuer: "Forage" },
    { name: "AWS Cloud Practitioner Essentials", issuer: "AWS" }
  ];

  const techStack = [
    { name: "AWS", icon: "☁️" },
    { name: "Docker", icon: "🐳" },
    { name: "Kubernetes", icon: "☸️" },
    { name: "Jenkins", icon: "🔧" },
    { name: "Terraform", icon: "🏗️" },
    { name: "Python", icon: "🐍" },
    { name: "Linux", icon: "🐧" },
    { name: "Git", icon: "📦" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-x-hidden">
      {/* Enhanced cursor with trail effect */}
      <div 
        className="fixed w-8 h-8 pointer-events-none z-50 mix-blend-difference"
        style={{
          left: cursorPos.x - 16,
          top: cursorPos.y - 16,
          transition: 'left 0.05s, top 0.05s'
        }}
      >
        <div className="w-full h-full rounded-full border-2 border-orange-400 animate-pulse"></div>
        <div className="absolute inset-0 rounded-full border border-orange-400/50 scale-150 animate-ping"></div>
      </div>

      {/* Animated grid background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute inset-0" 
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(251, 146, 60, 0.1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(251, 146, 60, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            transform: `translateY(${scrollY * 0.3}px)`
          }}
        ></div>
      </div>

      {/* Gradient orbs with enhanced animation */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute w-96 h-96 bg-orange-600 rounded-full blur-3xl opacity-20 animate-pulse"
          style={{
            top: '10%',
            left: '10%',
            transform: `translate(${scrollY * 0.1}px, ${scrollY * 0.05}px)`,
            animation: 'float 20s ease-in-out infinite'
          }}
        ></div>
        <div 
          className="absolute w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-20 animate-pulse"
          style={{
            bottom: '20%',
            right: '10%',
            transform: `translate(${-scrollY * 0.08}px, ${scrollY * 0.06}px)`,
            animation: 'float 25s ease-in-out infinite reverse'
          }}
        ></div>
        <div 
          className="absolute w-96 h-96 bg-red-600 rounded-full blur-3xl opacity-15 animate-pulse"
          style={{
            top: '50%',
            left: '50%',
            transform: `translate(${scrollY * 0.05}px, ${-scrollY * 0.04}px)`,
            animation: 'float 30s ease-in-out infinite'
          }}
        ></div>
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-40 backdrop-blur-md bg-slate-950/70 border-b border-orange-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">
            <span className="text-orange-400">SAIF</span>
            <span className="text-white">ANAS</span>
          </h1>
          
          <div className="hidden md:flex space-x-8">
            {['Home', 'Projects', 'Experience', 'Skills', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setActiveSection(item.toLowerCase())}
                className="relative group text-sm tracking-wider uppercase font-semibold"
              >
                <span className="relative z-10 transition-colors group-hover:text-orange-400">{item}</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          <button 
            className="md:hidden text-orange-400"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-30 md:hidden bg-slate-950/95 backdrop-blur-xl">
          <div className="flex flex-col items-center justify-center h-full space-y-8">
            {['Home', 'Projects', 'Experience', 'Skills', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => {
                  setActiveSection(item.toLowerCase());
                  setIsMenuOpen(false);
                }}
                className="text-3xl font-bold hover:text-orange-400 transition-colors uppercase tracking-wide"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-6xl mx-auto z-10">
          <div className="overflow-hidden mb-6">
            <div className="text-orange-400 text-sm tracking-widest mb-4 uppercase font-bold flex items-center gap-2"
              style={{ animation: 'fadeIn 0.8s ease-out' }}>
              <Terminal className="w-4 h-4 animate-pulse" />
              DevOps Engineer
            </div>
            <h1 
              className="text-6xl md:text-8xl font-black mb-6 leading-tight"
              style={{
                animation: 'slideUp 1s ease-out',
                fontFamily: "'Space Grotesk', sans-serif"
              }}
            >
              <span className="text-white">SHAIKH</span>
              <br />
              <span className="bg-gradient-to-r from-orange-400 via-red-400 to-orange-500 bg-clip-text text-transparent">
                SAIF ANAS
              </span>
            </h1>
          </div>
          
          <p 
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl font-light"
            style={{ animation: 'fadeIn 1s ease-out 0.3s both' }}
          >
            Building end-to-end CI/CD pipelines, containerized applications, and cloud-native solutions on AWS.
            <br />
            <span className="text-orange-400">Kubernetes • Docker • Terraform • Jenkins</span>
          </p>

          <div 
            className="flex flex-wrap gap-4 mb-12"
            style={{ animation: 'fadeIn 1s ease-out 0.6s both' }}
          >
            <a 
              href="#projects"
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg font-semibold hover:scale-105 hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300 flex items-center gap-2"
            >
              <Rocket className="w-5 h-5" />
              View Projects
            </a>
            <a 
              href="https://github.com/saifanas"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-orange-500/50 rounded-lg font-semibold hover:bg-orange-500/10 hover:border-orange-500 transition-all duration-300 flex items-center gap-2"
            >
              <Github className="w-5 h-5" />
              GitHub
            </a>
          </div>

          {/* Key stats with animation */}
          <div 
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
            style={{ animation: 'fadeIn 1s ease-out 0.9s both' }}
          >
            <div className="bg-gradient-to-br from-orange-500/10 to-transparent border border-orange-500/20 rounded-lg p-4 hover:scale-105 transition-transform">
              <div className="text-3xl font-bold text-orange-400 flex items-center gap-2">
                <Code2 className="w-6 h-6" />3+
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Projects</div>
            </div>
            <div className="bg-gradient-to-br from-orange-500/10 to-transparent border border-orange-500/20 rounded-lg p-4 hover:scale-105 transition-transform">
              <div className="text-3xl font-bold text-orange-400 flex items-center gap-2">
                <Zap className="w-6 h-6" />80%
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Automation</div>
            </div>
            <div className="bg-gradient-to-br from-orange-500/10 to-transparent border border-orange-500/20 rounded-lg p-4 hover:scale-105 transition-transform">
              <div className="text-3xl font-bold text-orange-400 flex items-center gap-2">
                <Award className="w-6 h-6" />4
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Certifications</div>
            </div>
            <div className="bg-gradient-to-br from-orange-500/10 to-transparent border border-orange-500/20 rounded-lg p-4 hover:scale-105 transition-transform">
              <div className="text-3xl font-bold text-orange-400 flex items-center gap-2">
                <Cloud className="w-6 h-6" />AWS
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Specialized</div>
            </div>
          </div>

          {/* Terminal preview */}
          <div 
            className="bg-slate-900/80 border border-orange-500/20 rounded-lg p-6 backdrop-blur-sm"
            style={{ animation: 'fadeIn 1s ease-out 1.2s both' }}
            ref={terminalRef}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="text-sm text-gray-500 ml-2">terminal</span>
            </div>
            <pre className="text-sm text-green-400 font-mono overflow-x-auto">
              <code>{terminalText}<span className="animate-pulse">_</span></code>
            </pre>
          </div>

          {/* Tech stack floating icons */}
          <div className="mt-12 flex flex-wrap gap-4 justify-center">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="px-4 py-2 bg-slate-900/50 border border-orange-500/20 rounded-full hover:border-orange-500/50 hover:scale-110 transition-all cursor-default"
                style={{ animation: `fadeIn 0.5s ease-out ${1.5 + index * 0.1}s both` }}
              >
                <span className="text-2xl mr-2">{tech.icon}</span>
                <span className="text-sm text-gray-300">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-4">
              <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                FEATURED PROJECTS
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-red-500"></div>
          </div>

          <div className="space-y-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl border border-orange-500/20 hover:border-orange-500/50 transition-all duration-500 bg-gradient-to-br from-slate-900/50 to-slate-950/50 backdrop-blur-sm"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.15}s both`
                }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                
                <div className="relative p-8 md:p-10">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-xs text-orange-400 uppercase tracking-widest font-bold">
                          {project.category}
                        </span>
                        <span className="text-xs text-gray-500">{project.date}</span>
                      </div>
                      <h3 className="text-3xl font-bold mb-2 text-white group-hover:text-orange-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-lg text-orange-400/80 font-semibold mb-4">{project.subtitle}</p>
                    </div>
                    <a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-lg hover:bg-orange-500/20 hover:scale-105 transition-all"
                    >
                      <Github className="w-5 h-5" />
                      <span className="text-sm font-semibold">View Code</span>
                    </a>
                  </div>
                  
                  <p className="text-gray-300 mb-6 leading-relaxed text-lg">{project.description}</p>
                  
                  {/* Key highlights */}
                  <div className="mb-6 space-y-2">
                    {project.highlights.map((highlight, i) => (
                      <div key={i} className="flex items-start gap-2 text-gray-400">
                        <span className="text-orange-400 mt-1">✓</span>
                        <span className="text-sm">{highlight}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 text-sm bg-orange-500/10 border border-orange-500/30 rounded-lg text-orange-300 font-medium hover:bg-orange-500/20 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Animated accent */}
                <div className="absolute -bottom-2 -right-2 w-32 h-32 bg-gradient-to-br from-orange-400/20 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="relative py-24 px-6 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-4">
              <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                EXPERIENCE
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-red-500"></div>
          </div>

          <div className="space-y-12">
            {experience.map((exp, index) => (
              <div
                key={index}
                className="relative pl-8 border-l-2 border-orange-500/30 hover:border-orange-500/60 transition-colors"
                style={{ animation: `fadeInLeft 0.6s ease-out ${index * 0.2}s both` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-0 w-4 h-4 bg-orange-500 rounded-full -translate-x-[9px]">
                  <div className="absolute inset-0 bg-orange-500 rounded-full animate-ping opacity-75"></div>
                </div>

                <div className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 border border-orange-500/20 rounded-xl p-8 hover:border-orange-500/40 transition-all">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                      <div className="flex items-center gap-2 text-orange-400 mb-2">
                        <Briefcase className="w-4 h-4" />
                        <span className="font-semibold">{exp.company}</span>
                        <span className="text-gray-500">•</span>
                        <span className="text-gray-400">{exp.location}</span>
                      </div>
                    </div>
                    <span className="text-sm text-gray-400 bg-orange-500/10 px-4 py-1 rounded-full border border-orange-500/30">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-3">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-300">
                        <span className="text-orange-400 mt-1">▸</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-4">
              <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                SKILLS & EXPERTISE
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-red-500"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skillGroup, index) => {
              const Icon = skillGroup.icon;
              return (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-orange-500/20 hover:border-orange-500/50 rounded-xl p-8 transition-all duration-500 hover:scale-105"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                  }}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-orange-500/10 rounded-lg border border-orange-500/30 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-orange-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-1">{skillGroup.category}</h3>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-orange-500 to-red-600 rounded-full"
                            style={{
                              width: `${skillGroup.level}%`,
                              animation: `fillBar 1.5s ease-out ${index * 0.1}s both`
                            }}
                          ></div>
                        </div>
                        <span className="text-sm text-orange-400 font-semibold">{skillGroup.level}%</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((item, i) => (
                      <span
                        key={i}
                        className="text-sm text-gray-300 bg-orange-500/5 px-3 py-1 rounded-lg border border-orange-500/20 hover:border-orange-500/40 transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Certifications */}
          <div className="mt-16">
            <h3 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <Award className="w-8 h-8 text-orange-400" />
              <span>Certifications</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 bg-gradient-to-r from-orange-500/10 to-transparent border border-orange-500/20 rounded-lg p-4 hover:border-orange-500/40 hover:scale-105 transition-all"
                  style={{ animation: `fadeIn 0.6s ease-out ${index * 0.1}s both` }}
                >
                  <Award className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-gray-200 font-semibold">{cert.name}</div>
                    <div className="text-sm text-gray-500">{cert.issuer}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="mt-16 bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-orange-500/20 rounded-xl p-8 hover:border-orange-500/40 transition-all">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-orange-500/10 rounded-lg border border-orange-500/30">
                <GraduationCap className="w-6 h-6 text-orange-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Bachelor of Computer Applications</h3>
                <p className="text-gray-400 mb-1">Sant Gadge Baba Amravati University</p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-orange-400">2020 - 2023</span>
                  <span className="text-gray-500">•</span>
                  <span className="text-gray-300">CGPA: <span className="text-orange-400 font-semibold">7.97</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section with Working Form */}
      <section id="contact" className="relative py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-5xl md:text-6xl font-black mb-4">
              <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                LET'S BUILD TOGETHER
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-red-500 mx-auto mb-8"></div>
            
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Interested in collaborating on DevOps projects or discussing cloud architecture? 
              I'm always open to new opportunities and challenges.
            </p>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-orange-500/20 rounded-xl p-8 mb-12">
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-900/50 border border-orange-500/30 rounded-lg focus:outline-none focus:border-orange-500 transition-colors text-white"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Your Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-900/50 border border-orange-500/30 rounded-lg focus:outline-none focus:border-orange-500 transition-colors text-white"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">Message</label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  rows={6}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-orange-500/30 rounded-lg focus:outline-none focus:border-orange-500 transition-colors text-white resize-none"
                  placeholder="Tell me about your project or idea..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={formStatus === 'sending'}
                className="w-full px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg font-semibold hover:scale-105 hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {formStatus === 'sending' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : formStatus === 'success' ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </button>

              {formStatus === 'error' && (
                <p className="text-red-400 text-center text-sm">
                  Failed to send message. Please try again or email me directly.
                </p>
              )}
              
              <p className="text-xs text-gray-500 text-center">
                Note: To enable form submissions, replace 'YOUR_WEB3FORMS_ACCESS_KEY' in the code with your free API key from <a href="https://web3forms.com" target="_blank" rel="noopener noreferrer" className="text-orange-400 hover:underline">web3forms.com</a>
              </p>
            </form>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap gap-6 justify-center mb-12">
            <a 
              href="https://github.com/saifanas"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-slate-900/50 border-2 border-orange-500/30 rounded-lg hover:bg-orange-500/10 hover:border-orange-500 hover:scale-105 transition-all duration-300"
            >
              <Github className="w-5 h-5" />
              <span className="font-semibold">GitHub</span>
            </a>
            <a 
              href="https://linkedin.com/in/saifanask"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-slate-900/50 border-2 border-orange-500/30 rounded-lg hover:bg-orange-500/10 hover:border-orange-500 hover:scale-105 transition-all duration-300"
            >
              <Linkedin className="w-5 h-5" />
              <span className="font-semibold">LinkedIn</span>
            </a>
            <a 
              href="mailto:saifanask@gmail.com"
              className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg hover:scale-105 hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300"
            >
              <Mail className="w-5 h-5" />
              <span className="font-semibold">saifanask@gmail.com</span>
            </a>
          </div>

          <div className="text-center text-gray-500 text-sm space-y-1">
            <p>📍 Pune, Maharashtra, India</p>
            <p>📱 +91-9373197697</p>
            <p className="mt-6">© 2024 Shaikh Saif Anas. Crafted with passion for DevOps excellence.</p>
          </div>
        </div>
      </section>

      {/* Inline styles for animations */}
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap');
        
        * {
          font-family: 'Space Grotesk', system-ui, -apple-system, sans-serif;
        }
        
        @keyframes slideUp {
          from {
            transform: translateY(100px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fadeInUp {
          from {
            transform: translateY(30px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes fadeInLeft {
          from {
            transform: translateX(-30px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes fillBar {
          from {
            width: 0;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(30px, -30px);
          }
        }
      `}</style>
    </div>
  );
}
