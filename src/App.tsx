import { useState, useEffect } from 'react';
import { ChevronDown, Target, TrendingUp, Mail, Phone, Menu, Linkedin, Github, Lightbulb, Rocket, ExternalLink, X } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const sections = ['hero', 'summary', 'experience', 'projects', 'skills', 'education', ...(papers.length > 0 ? ['papers'] : []), 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const summary = "Software Engineer pursuing M.S. Computer Engineering at USC (4.0 GPA), specializing in Applied AI and Systems Engineering. Building at the intersection of high-performance GPU computing, distributed systems, and agentic AI — from CUDA-optimized inference engines and UNIX kernels to multimodal AI research and LLM pipelines. LeetCode Guardian (Top 1%), 5× Hackathon Winner, and Co-Founder of an AI tutoring startup that secured 15 enterprise LOIs.";

  const experience = [
    {
      company: "Hewlett Packard Enterprise",
      role: "Software Engineer Intern",
      location: "Remote",
      dates: "May 2026 – Present",
      highlights: [
        "Implemented cloud infrastructure and platform integrations for HPE's enterprise HPC AI platform, supporting scalable AI workflow execution across distributed compute environments.",
        "Developed backend services, API integrations, and deployment workflows for AI platform components, improving infrastructure reliability by 30% and reducing manual deployment effort by 25%."
      ]
    },
    {
      company: "Extrordinas",
      role: "Software Engineer Intern",
      location: "Remote",
      dates: "Jan 2026 – May 2026",
      highlights: [
        "Designed an agentic AI cybersecurity pipeline for PII detection, phishing analysis, and threat classification, improving detection accuracy by 50% across security workflows.",
        "Fine-tuned and integrated AI-driven IOC enrichment and threat intelligence modules, reducing manual investigation time for SOC analysts by 35%.",
        "Deployed OpenCTI infrastructure on AWS using Terraform, automating threat intelligence ingestion and improving AI pipeline scalability and report generation speed by 30%."
      ]
    },
    {
      company: "IRIS Research Lab, USC",
      role: "AI/ML Engineer, Research Assistant",
      location: "Los Angeles, CA",
      dates: "Aug 2025 – May 2026",
      highlights: [
        "Created multimodal AI pipelines for in-context learning and image-grounded reasoning, improving visual reasoning accuracy by 46% across benchmark evaluation tasks.",
        "Optimized attention mechanisms and prompting frameworks for multimodal models, reducing text-only bias and improving vision-language alignment in model responses.",
        "Built automated benchmarking and model evaluation workflows for multimodal AI systems, accelerating experiment iteration, performance tracking, and research validation by 35%."
      ]
    },
    {
      company: "Aptitude AI",
      role: "Co-Founder & CEO",
      location: "Remote",
      dates: "Mar 2024 – Sep 2024",
      highlights: [
        "Spearheaded an agentic AI tutoring platform using multi-agent workflows, adaptive learning logic, and LLM-powered personalization, securing 15 enterprise LOIs from schools.",
        "Engineered Llama 2 fine-tuning and data ingestion pipelines for personalized learning content, reducing personalized content generation time by 80% across tutoring workflows.",
        "Architected a multi-agent RAG system with parallel retrieval agents, vector search, and context ranking, reducing retrieval latency by 70% while maintaining 95% relevance."
      ]
    },
    {
      company: "SpadeTech",
      role: "Software Engineer",
      location: "India",
      dates: "Feb 2023 – Aug 2023",
      highlights: [
        "Developed a full-stack financial analytics dashboard using REST APIs, backend services, and third-party data integrations, enabling real-time portfolio metrics and improving reporting efficiency by 35%.",
        "Led a data ingestion pipeline with batched API requests, caching, and optimized query handling, reducing median query latency by 70% across financial analytics workflows."
      ]
    },
    {
      company: "Density Exchange",
      role: "Software Engineer",
      location: "India",
      dates: "Nov 2022 – Feb 2023",
      highlights: [
        "Architected a high-concurrency backend transaction engine for a fantasy gaming exchange, enabling adaptive liquidity pools, concurrent swaps, and real-time trade execution while maintaining under 0.3% slippage at $500K+ simulated volume."
      ]
    }
  ];

  const projects = [
    {
      title: "Adaptive Multi-Layer Memory Orchestrator",
      subtitle: "Research Paper · LLMs, FAISS, Graph Algorithms, Temporal Indexing",
      category: "AI Research",
      introduction: "Spearheaded a multi-layer agentic memory framework using FAISS retrieval, graph reasoning, temporal indexing, and GPT-driven insight aggregation, achieving a long-context QA F1 score of 89.2%.",
      problem: "Large language models struggle with long-context reasoning due to memory bottlenecks, poor retrieval accuracy, and the inability to maintain coherent reasoning across extended interactions or multi-document tasks.",
      objective: "Design and implement an adaptive multi-layer memory orchestration system that combines vector search, graph-based reasoning, and temporal indexing to dramatically improve long-context QA performance for agentic AI systems.",
      methodology: [
        "Implemented FAISS-based vector retrieval for fast semantic search across distributed memory layers.",
        "Designed a graph reasoning module to capture relationships and dependencies between memory entries.",
        "Built a temporal indexing system to weight recency and contextual relevance during retrieval.",
        "Integrated GPT-driven insight aggregation to synthesize retrieved memories into coherent responses.",
        "Evaluated against standard long-context QA benchmarks using F1 score as the primary metric."
      ],
      results: [
        "Achieved long-context QA F1 score of 89.2%, surpassing baseline retrieval-only approaches.",
        "Demonstrated significant improvement in multi-hop reasoning tasks requiring cross-document evidence synthesis.",
        "Reduced hallucination rates in extended agentic conversations through structured memory grounding."
      ],
      conclusion: "The multi-layer memory orchestrator establishes a new approach to long-context reasoning for agentic AI, combining FAISS retrieval, graph reasoning, and temporal awareness to achieve state-of-the-art QA performance."
    },
    {
      title: "Distributed Real-Time Log Analytics Pipeline",
      subtitle: "Kafka, Spark Streaming, ClickHouse, Redis, Kubernetes",
      category: "Distributed Systems",
      introduction: "Implemented a fault-tolerant log analytics pipeline capable of ingesting 10K+ events/sec with end-to-end anomaly detection latency under 2 seconds, orchestrated on Kubernetes.",
      problem: "At-scale distributed systems generate massive log volumes requiring real-time processing for anomaly detection. Traditional batch systems introduce unacceptable latency and lack the fault tolerance required for production environments.",
      objective: "Build a fault-tolerant, horizontally scalable log analytics pipeline that supports 10K+ events/sec ingestion and sub-2-second anomaly detection latency.",
      methodology: [
        "Used Kafka with topic partitioning for high-throughput, fault-tolerant event ingestion at 10K+ events/sec.",
        "Implemented Spark Streaming for real-time stream processing and statistical anomaly detection.",
        "Stored processed analytics in ClickHouse for fast OLAP-style time-series queries.",
        "Added a Redis caching layer to accelerate hot query paths and reduce ClickHouse load.",
        "Orchestrated all components using Kubernetes for horizontal scalability and automatic failover."
      ],
      results: [
        "Achieved 10K+ events/sec ingestion throughput with Kafka partitioned topics.",
        "Reduced end-to-end anomaly detection latency to under 2 seconds.",
        "Demonstrated fault tolerance through Kubernetes-based automatic pod recovery and rescheduling."
      ],
      conclusion: "The pipeline demonstrates production-grade distributed systems design, combining industry-standard tools for ingestion, processing, storage, and orchestration to deliver real-time log analytics at scale."
    },
    {
      title: "UNIX-like Kernel — Weenix",
      subtitle: "C, Operating Systems, Virtual Memory, IPC",
      category: "Systems Engineering",
      introduction: "Built complete UNIX-like kernel subsystems in C, including process management, priority scheduling, virtual memory with copy-on-write, VFS, system calls, and IPC — from scratch.",
      problem: "Deep understanding of modern operating systems requires hands-on implementation of every core kernel subsystem, from process lifecycle management and scheduling to virtual memory and file systems.",
      objective: "Implement a fully functional UNIX-like kernel covering all major subsystems: process management, priority scheduling, synchronization primitives, VFS, demand-paged virtual memory, syscalls, and IPC.",
      methodology: [
        "Implemented process management with fork, exec, and wait syscalls supporting the full process lifecycle.",
        "Built priority scheduling with preemption and synchronization primitives (mutexes, condition variables, semaphores).",
        "Implemented Virtual File System (VFS) abstraction layer supporting multiple pluggable file system backends.",
        "Built demand-paged virtual memory with copy-on-write optimization for efficient fork semantics.",
        "Implemented a complete POSIX-style syscall interface and inter-process communication (IPC) mechanisms."
      ],
      results: [
        "Fully functional UNIX-like kernel passing all subsystem integration and stress tests.",
        "Copy-on-write virtual memory reducing fork overhead significantly for large address spaces.",
        "VFS layer enabling pluggable file system backends with a consistent, uniform interface."
      ],
      conclusion: "Weenix demonstrates deep systems programming expertise — building every layer of an operating system from scratch in C and validating correctness through comprehensive integration testing."
    },
    {
      title: "CUDA-Accelerated LLM Inference Engine",
      subtitle: "CUDA C++, FlashAttention-2, vLLM PagedAttention, INT8 GEMM",
      category: "GPU Computing",
      introduction: "Engineered a CUDA-accelerated GPT-2 inference engine with 14 hand-tuned kernels, FlashAttention-2, vLLM PagedAttention, and INT8 GEMM, achieving 6.1× faster generation and 2.3× GEMM speedup over cuBLAS.",
      problem: "LLM inference is severely bottlenecked by memory bandwidth and compute efficiency on GPUs. Naive implementations leave significant performance on the table through unoptimized attention, poor memory management, and lack of quantization.",
      objective: "Maximize GPT-2 inference throughput using custom CUDA kernels, fused attention, paged KV-cache management, and INT8 quantization to approach theoretical peak GPU utilization.",
      methodology: [
        "Wrote 14 hand-tuned CUDA kernels for attention, layer normalization, and feed-forward operations.",
        "Implemented FlashAttention-2 for IO-aware, memory-efficient attention computation.",
        "Integrated vLLM's PagedAttention for efficient KV-cache management enabling higher batch throughput.",
        "Applied INT8 GEMM quantization to reduce memory bandwidth pressure and accelerate linear layers.",
        "Profiled and optimized memory access patterns, warp utilization, and SM occupancy using CUDA profiling tools."
      ],
      results: [
        "Achieved 6.1× faster token generation compared to a naive PyTorch baseline.",
        "Attained 2.3× GEMM speedup over cuBLAS through custom INT8 kernels and optimized memory layout.",
        "Reduced peak GPU memory usage significantly with PagedAttention-based KV-cache management."
      ],
      conclusion: "The inference engine demonstrates deep GPU programming expertise, combining algorithmic improvements (FlashAttention, PagedAttention) with low-level CUDA optimization to achieve near-theoretical-peak GPU utilization for LLM inference."
    }
  ];

  const skillCategories = [
    {
      icon: Target,
      title: 'Languages',
      skills: ['C++', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'Java', 'Go', 'Rust', 'Bash']
    },
    {
      icon: Lightbulb,
      title: 'AI/ML & LLMs',
      skills: ['PyTorch', 'scikit-learn', 'NumPy', 'Transformers', 'Fine-Tuning', 'CUDA', 'LangChain', 'vLLM', 'RAG', 'Vector Databases', 'Agentic AI']
    },
    {
      icon: TrendingUp,
      title: 'Frameworks & Databases',
      skills: ['React', 'Node.js', 'FastAPI', 'Django', 'Express.js', 'Spring Boot', 'Next.js', 'gRPC', 'PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch', 'Cassandra']
    },
    {
      icon: Rocket,
      title: 'Cloud & DevOps',
      skills: ['AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'Jenkins', 'ArgoCD', 'Helm', 'Prometheus', 'Kafka', 'RabbitMQ']
    }
  ];

  const education = [
    {
      school: "University of Southern California",
      degree: "M.S., Computer Engineering",
      location: "Los Angeles, CA",
      dates: "Expected Dec. 2026",
      details: "GPA: 4.0/4.0"
    },
    {
      school: "IIT Kharagpur",
      degree: "Bachelor of Technology",
      location: "India",
      dates: "Jul. 2024",
      details: ""
    }
  ];

  const papers = [
    {
      title: "LeetCode Guardian (Top 1%) — C++",
      publication: "Ranked in the top 1% globally for solving advanced data structures and algorithms problems.",
      year: "Ongoing",
      link: ""
    },
    {
      title: "Best Research Paper — National IEEE Conference, Bangalore",
      publication: "Won among 400+ participants for technical research paper presentation.",
      year: "2023",
      link: ""
    },
    {
      title: "5× Hackathon Winner",
      publication: "EthIndia (2,000+ builders) · InterIIT Tech Meet (1,300+ engineers) · Solana Hackathon Vietnam · and more.",
      year: "2022–2024",
      link: ""
    }
  ];

  const certifications = [
    {
      title: "AWS Certified Cloud Practitioner",
      platform: "Amazon Web Services · CLF-C02",
      description: "Demonstrated foundational knowledge of AWS cloud services, core infrastructure concepts, security best practices, and cloud economics.",
      link: "https://www.linkedin.com/in/mohith-suresh"
    }
  ];

  return (
    <div className="min-h-screen bg-cream overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-md border-b border-brown/20">
        <div className="max-w-6xl mx-auto px-6 py-4">

          <div className="relative flex items-center justify-center">

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center justify-center gap-5 lg:gap-8 flex-shrink-0">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'projects', label: 'Projects' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                ...(papers.length > 0 ? [{ id: 'papers', label: 'Achievements' }] : []),
                { id: 'certifications', label: 'Certifications' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-light tracking-wide transition-colors duration-300 ${activeSection === item.id
                    ? "text-black font-medium"
                    : "text-brown hover:text-black"
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Hamburger */}
            <button
              className="absolute right-0 md:hidden text-black"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>

          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 flex flex-col space-y-4 border-t border-brown/20 pt-4">

              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'projects', label: 'Projects' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                ...(papers.length > 0 ? [{ id: 'papers', label: 'Achievements' }] : []),
                { id: 'certifications', label: 'Certifications' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id)
                    setMobileMenuOpen(false)
                  }}
                  className="text-left text-brown hover:text-black transition"
                >
                  {item.label}
                </button>
              ))}

            </div>
          )}

        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>

            <div className="mb-12">
              <img
                src="images/image.png"
                alt="Mohith Suresh"
                className="w-36 h-36 rounded-full mx-auto mb-6 object-cover border-4 border-brown/30 shadow-lg"
              />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display text-black mb-6 tracking-wide leading-tight break-words">
              MOHITH SURESH
            </h1>
            <div className="text-lg text-brown mb-2 font-light tracking-widest">
              Software Engineer · Applied AI & Systems Engineering
            </div>
            <div className="text-sm uppercase tracking-[0.18em] sm:tracking-[0.3em] text-brown/80 mb-1">
              LOS ANGELES, CA · USC M.S. COMPUTER ENGINEERING
            </div>
            <div className="w-24 h-0.5 bg-brown mx-auto mb-10"></div>
            <p className="text-lg text-brown mb-10 max-w-4xl mx-auto leading-relaxed font-light">
              {summary}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={() => scrollToSection('experience')}
                className="bg-black text-white px-10 py-4 font-light tracking-wide hover:bg-brown transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                🚀 VIEW EXPERIENCE
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border border-black text-black px-10 py-4 font-light tracking-wide hover:bg-black hover:text-white transition-all duration-300"
              >
                📬 CONTACT
              </button>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16 text-center">
            {[
              { label: 'LEETCODE RANKING', value: 'Top 1%', detail: 'Guardian — C++ Global Rank' },
              { label: 'HACKATHON WINS', value: '5×', detail: 'EthIndia · InterIIT · Solana' },
              { label: 'GPA', value: '4.0 / 4.0', detail: 'USC M.S. Computer Engineering' }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-sm shadow-sm border border-brown/10">
                <div className="text-xs tracking-widest text-brown/70 mb-2">{stat.label}</div>
                <div className="text-3xl font-display text-black mb-1">{stat.value}</div>
                <div className="text-sm text-brown font-light">{stat.detail}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <ChevronDown
              className="w-6 h-6 text-brown/60 mx-auto animate-bounce cursor-pointer hover:text-black transition-colors"
              onClick={() => scrollToSection('summary')}
            />
          </div>
        </div>
      </section>

      {/* Summary Section */}
      <section id="summary" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">SUMMARY</h2>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Software Engineer specializing in Applied AI and Systems Engineering. Building at the intersection of high-performance computing, distributed systems, and intelligent AI systems — from GPU-level optimizations to agentic LLM pipelines.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Target,
                title: 'Systems Engineering',
                detail: 'Built a UNIX-like kernel from scratch in C — process management, virtual memory, VFS, and IPC. Engineered a CUDA-accelerated GPT-2 inference engine achieving 6.1× faster generation through 14 hand-tuned kernels and FlashAttention-2.'
              },
              {
                icon: Lightbulb,
                title: 'Applied AI Research',
                detail: 'Research assistant at USC\'s IRIS Lab — created multimodal AI pipelines improving visual reasoning accuracy by 46%. Built agentic memory frameworks achieving 89.2% F1 on long-context QA and multi-agent RAG systems with 70% latency reduction.'
              },
              {
                icon: Rocket,
                title: 'Building at Scale',
                detail: 'Co-founded Aptitude AI, securing 15 enterprise LOIs from schools. 5× Hackathon Winner including EthIndia (2,000+ builders) and InterIIT Tech Meet (1,300+ engineers). Currently building enterprise AI infrastructure at Hewlett Packard Enterprise.'
              }
            ].map((card, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10 text-center">
                <div className="w-14 h-14 bg-black mx-auto mb-6 flex items-center justify-center">
                  <card.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-display text-black mb-4 tracking-wide">{card.title.toUpperCase()}</h3>
                <p className="text-brown leading-relaxed font-light">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">WORK EXPERIENCE</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Software engineering and AI/ML research experience spanning HPE enterprise infrastructure, USC's IRIS Research Lab, cybersecurity AI, and co-founding an AI tutoring startup.
            </p>
          </div>
          <div className="space-y-10">
            {experience.map((role, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{role.role}</h3>
                    <p className="text-brown font-medium">{role.company}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {role.location} · {role.dates}
                  </div>
                </div>
                <ul className="space-y-3">
                  {role.highlights.map((highlight, i) => (
                    <li key={i} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">PROJECTS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              AI research, GPU computing, distributed systems, and low-level systems engineering projects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-cream p-6 rounded-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                onClick={() => setSelectedProject(index)}
              >
                <div className="mb-3">
                  <span className="text-xs font-medium text-brown bg-white px-3 py-1 tracking-wide">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-display text-black mb-3 tracking-wide leading-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-brown mb-4 font-light">
                  {project.subtitle}
                </p>
                <p className="text-brown leading-relaxed font-light text-sm line-clamp-3">
                  {project.introduction}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-brown font-light">
              Interested in technical deep-dives or collaboration?
              <button
                onClick={() => scrollToSection('contact')}
                className="text-black ml-1 font-regular italic"
              >
                Reach out for project details and code walkthroughs.
              </button>
            </p>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm">
            <div className="sticky top-0 bg-white border-b border-brown/20 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-display text-black tracking-wide">
                {projects[selectedProject].title}
              </h2>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-brown hover:text-black transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div>
                <span className="text-sm font-medium text-brown bg-cream px-3 py-1 tracking-wide">
                  {projects[selectedProject].category}
                </span>
                <p className="text-brown font-light mt-2">
                  {projects[selectedProject].subtitle}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">INTRODUCTION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].introduction}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">PROBLEM STATEMENT</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].problem}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">OBJECTIVE</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].objective}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">METHODOLOGY</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].methodology.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">RESULTS</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].results.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">CONCLUSION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].conclusion}
                </p>
              </div>

              {projects[selectedProject].link && (
                <div>
                  <h3 className="text-lg font-display text-black mb-3 tracking-wide">LINK</h3>
                  <a
                    href={projects[selectedProject].link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brown leading-relaxed font-light hover:text-black transition-colors hover:underline inline-flex items-center"
                  >
                    View Project
                    <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">SKILLS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Full-stack engineering expertise spanning systems programming, AI/ML, frameworks, and cloud infrastructure
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillCategories.map((category, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-black mx-auto mb-8 flex items-center justify-center">
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-display text-black mb-6 tracking-wide">{category.title.toUpperCase()}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-sm text-brown font-light">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-6 tracking-wide leading-tight break-words">EDUCATION</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{edu.school}</h3>
                    <p className="text-brown font-medium">{edu.degree}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {edu.location} · {edu.dates}
                  </div>
                </div>
                {edu.details && (
                  <p className="text-brown leading-relaxed font-light">
                    {edu.details}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      {papers.length > 0 && (
        <section id="papers" className="py-24 bg-cream">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-6 tracking-wide leading-tight break-words">ACHIEVEMENTS</h2>
              <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
              <p className="text-lg text-brown max-w-2xl mx-auto font-light">
                Recognition in competitive programming, research, and engineering competitions.
              </p>
            </div>
            <div className="space-y-8">
              {papers.map((paper, index) => (
                <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                  <h3 className="text-xl font-display text-black tracking-wide mb-2">{paper.title}</h3>
                  <p className="text-brown font-light mb-1">{paper.publication}</p>
                  <p className="text-sm text-brown/70 font-light">{paper.year}</p>
                  {paper.link && (
                    <a
                      href={paper.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block text-brown font-light hover:text-black transition-colors hover:underline"
                    >
                      View <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Certifications Section */}
      <section id="certifications" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-6 tracking-wide leading-tight break-words">CERTIFICATIONS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <h3 className="text-2xl font-display text-black tracking-wide">{cert.title}</h3>
                <p className="text-brown font-medium">{cert.platform}</p>
                <p className="text-brown leading-relaxed font-light">{cert.description}</p>
                <a href={cert.link} target="_blank" rel="noopener noreferrer" className="text-brown leading-relaxed font-light hover:text-black transition-colors hover:underline inline-flex items-center">
                  View on LinkedIn <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display mb-8 tracking-wide leading-tight break-words">CONTACT</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-xl text-white/80 max-w-3xl mx-auto font-light">
              Open to software engineering, applied AI research, and systems engineering opportunities and collaborations.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-8 max-w-md mx-auto">
            <div className="flex items-center">
              <Phone className="w-6 h-6 text-brown mr-6" />
              <a
                href="tel:+12132101333"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                +1 (213) 210 1333
              </a>
            </div>
            <div className="flex items-center">
              <Mail className="w-6 h-6 text-brown mr-6" />
              <a
                href="mailto:mohith.tech01@gmail.com"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                mohith.tech01@gmail.com
              </a>
            </div>
            <div className="flex items-center">
              <Linkedin className="w-6 h-6 text-brown mr-6" />
              <a
                href="https://www.linkedin.com/in/mohith-suresh"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                linkedin.com/in/mohith-suresh
              </a>
            </div>
            <div className="flex items-center">
              <Github className="w-6 h-6 text-brown mr-6" />
              <a
                href="https://github.com/mohith-suresh"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                github.com/mohith-suresh
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brown text-white/80 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-light tracking-wide">
            © 2025 Mohith Suresh · Software Engineer · Applied AI & Systems Engineering
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
