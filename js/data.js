/*
  Portfolio content backend
  --------------------------------------------------
  Edit this file to update the website without touching HTML/CSS.
  After editing, commit changes to GitHub and GitHub Pages will update the site.
*/

window.PORTFOLIO_DATA = {
profile: {
    name: "Jean Aime Iraguha",
    title: "Mathematical Modeller | Generative Models · Stochastic Modelling · Statistical Learning",
    headline: "Generative models, stochastic modelling & statistical learning",
    tagline: "I build generative and stochastic models, and then check what they actually get right.",
    location: "Nice, France",
    email: "jeanaime.iraguha@aims.ac.rw",
    photo: "assets/images/profile.jpg",
    availability: "Open to PhD positions (2027) & research collaborations",
    links: {
      linkedin: "https://www.linkedin.com/in/jean-aime-iraguha-08584a33a",
      github: "https://github.com/Aime2k2",
      kaggle: "https://www.kaggle.com/jeanaimeiraguha",
      huggingFace: "https://huggingface.co/Aime2k2",
      resume: "#"
    }
  },

values: [
    { icon: "🧬", title: "Generative Models", text: "I trained a GRU-GAN and an LSTM-VAE for my AIMS thesis and implemented a modern GPT from scratch (RoPE, SwiGLU, byte-level BPE). This year's Generative AI course adds normalizing flows and diffusion models." },
    { icon: "🎲", title: "Stochastic Simulation", text: "I wrote a Metropolis Monte Carlo study of the 2D Ising model and validated it against exact enumeration, then measured finite-size scaling and critical slowing down." },
    { icon: "📐", title: "Statistical Learning", text: "Forecasting and classification work in Python and R, from ARIMA–LSTM–GAN comparisons to classification trees, LDA/QDA and cross-validated model selection." },
    { icon: "🧮", title: "Mathematical Modelling", text: "Erasmus Mundus training in kinetic theory, CFD, control theory and parallel computing (L'Aquila), now stochastic calculus and probabilistic computational methods (Nice)." },
    { icon: "👁️", title: "Computer Vision", text: "I fine-tuned YOLOv8 on Istanbul traffic video and completed WorldQuant University's Computer Vision Lab: transfer learning, face recognition, GAN image generation and Stable Diffusion." },
    { icon: "🔬", title: "Honest Evaluation", text: "My Bitcoin thesis taught me two things: a more complex model is not automatically the better forecaster, and point errors alone cannot tell you whether a generative model has learned the system." }
  ],

stats: [
    { icon: "🎓", value: 3, suffix: "", label: "Degree programmes across Rwanda, Italy and France" },
    { icon: "🏅", value: 3, suffix: "", label: "Distinctions at AIMS Rwanda, incl. Numerical Analysis and Data-Driven Optimisation" },
    { icon: "🚀", value: 8, suffix: "", label: "Research, coursework and applied projects" },
    { icon: "💼", value: 4, suffix: "", label: "Professional roles in data, monitoring and finance" }
  ],

skills: [
    { name: "Python · NumPy · SciPy · pandas" },
    { name: "PyTorch · Transformers" },
    { name: "GANs · VAEs · Normalizing Flows · Diffusion" },
    { name: "Monte Carlo · Stochastic Simulation" },
    { name: "Probability · Stochastic Calculus" },
    { name: "Statistics · Time Series · R" },
    { name: "Numerical Analysis · Optimisation" },
    { name: "Computer Vision · YOLOv8" },
    { name: "SQL · Data Quality · Airflow · Docker" },
    { name: "Git · Testing · Reproducible Research" }
  ],

status: [
    {
      title: "Erasmus Mundus MSc · 2026–27",
      text: "Second year in Nice, specialising in Statistical Learning and Stochastic Modelling: Introduction to Generative AI, Stochastic Calculus, Probabilistic Computational Methods, Geometric Statistics, Fundamentals of ML, and Statistical Learning on Graphs."
    },
    {
      title: "Research interests",
      text: "Generative models for scientific systems whose outputs can be trusted: calibrated uncertainty, faithful distributions and dynamics, and physical structure. Monte Carlo methods as both a source of training data and a benchmark."
    },
    {
      title: "Looking ahead",
      text: "I am preparing for doctoral research at the intersection of mathematical modelling, statistical learning and scientific computing, starting in 2027."
    }
  ],

projectFilters: ["All", "Generative AI", "Research", "Computer Vision", "Data Engineering", "Analytics"],

projects: [
    {
      title: "2D Ising Model: Validated Monte Carlo Study",
      category: "Research",
      kind: "Stochastic simulation",
      image: "assets/images/project-ising.png",
      summary: "Metropolis Monte Carlo study of the 2D Ising phase transition, checked against exact results before any physics is claimed.",
      problem: "Monte Carlo results are only meaningful if the sampler is correct and the error bars account for correlated samples, especially near the critical point.",
      solution: "Implemented single-spin and vectorised checkerboard Metropolis samplers; validated both against exact enumeration of all 2^16 states of a 4×4 lattice; ran temperature scans for L = 8–64 with blocked-jackknife errors and integrated autocorrelation times.",
      impact: "Magnetisation and energy converge to Onsager's exact solution as L grows; finite-size scaling gives γ/ν = 1.78 (exact 1.75); autocorrelation times grow roughly as L², the critical slowing down of local updates.",
      tech: ["Python", "NumPy", "Monte Carlo", "Statistical Physics", "Finite-size scaling"],
      links: { github: "https://github.com/Aime2k2/Montecarlo_simulation", demo: "#", report: "#" }
    },
    {
      title: "A Modern GPT, Built from Scratch",
      category: "Generative AI",
      kind: "Course implementation",
      image: "assets/images/project-gpt.svg",
      summary: "Implemented every component of a small modern language model in PyTorch, following Samuel Vaiter's test-driven easygpt course.",
      problem: "Using a language model is easy; understanding one means building the tokenizer, attention, positional encoding, optimiser and sampler yourself, and passing tests at each step.",
      solution: "Wrote a character tokenizer and bigram baseline, causal multi-head attention, rotary embeddings, pre-norm blocks with RMSNorm and SwiGLU, AdamW with a learning-rate schedule, the training loop, top-p sampling, and a byte-level BPE tokenizer.",
      impact: "Incremental pair counting made BPE training about 14× faster than naive recounting (1.97 s vs 27.18 s on 1M characters); parameter counts derived analytically and checked against the model.",
      tech: ["Python", "PyTorch", "Transformers", "RoPE", "BPE", "pytest"],
      links: { github: "https://github.com/Aime2k2/easygpt", demo: "#", report: "#" }
    },
    {
      title: "Generative Models for Nonlinear Time Series",
      category: "Generative AI",
      kind: "AIMS Master's thesis",
      image: "assets/images/project-ai.svg",
      summary: "For my AIMS thesis, I compared GAN and VAE generative models with ARIMA and LSTM on daily Bitcoin prices from 2012 to 2025.",
      problem: "Can models that generate plausible sequences of a nonlinear, non-stationary system also forecast it well?",
      solution: "Trained a GRU-generator / 1D-CNN-discriminator GAN (tuned by Bayesian optimisation) and an LSTM-based VAE, and benchmarked them against ARIMA(5,1,0) and LSTM on 30-day normalised windows.",
      impact: "ARIMA forecast best (MAPE 2.59%, vs 4.31% LSTM, 9.79% GAN, 15.71% VAE). The lesson I took forward: point-error metrics cannot show whether a generator has learned a system's distribution and dynamics, and that needs its own evaluation.",
      tech: ["Python", "ARIMA", "LSTM", "GAN", "VAE", "Time Series"],
      links: { github: "#", demo: "#", report: "#" }
    },
    {
      title: "Simplicial Complexes & Topological Invariants",
      category: "Research",
      kind: "AIMS coursework",
      image: "assets/images/project-topology.svg",
      summary: "Built triangulations of shapes with GUDHI and tested which topological invariants distinguish them.",
      problem: "Shape can carry information that coordinates hide: when do two objects share the same topology?",
      solution: "Constructed simplicial complexes with GUDHI simplex trees, computed connected components and Euler characteristics, compared homotopy-equivalent shapes, and introduced persistent homology.",
      impact: "A working foundation in topological data analysis, the study of the structure of data itself.",
      tech: ["Python", "GUDHI", "Topology", "Persistent Homology"],
      links: { github: "https://github.com/Aime2k2/Projects", demo: "#", report: "#" }
    },
    {
      title: "Traffic-Video Object Detection",
      category: "Computer Vision",
      kind: "Applied computer vision",
      image: "assets/images/project-traffic.svg",
      summary: "Turned Istanbul traffic footage into labelled training data and fine-tuned YOLOv8 for road-user detection.",
      problem: "Video data is not ready-made training data: frames and bounding-box labels must be consistently extracted and prepared.",
      solution: "Extracted frames, converted annotations into YOLO format, normalized bounding boxes, split training and validation data, and fine-tuned the model.",
      impact: "Built a pipeline to detect cars, buses, motorcycles, bicycles and pedestrians; no unsupported accuracy claim is made.",
      tech: ["Python", "YOLOv8", "Computer Vision", "Object Detection"],
      links: { github: "#", demo: "#", report: "#" }
    },
    {
      title: "YouTube Data Engineering & Quality Pipeline",
      category: "Data Engineering",
      kind: "Public code repository",
      image: "assets/images/project-engineering.svg",
      summary: "Airflow DAGs for extracting video metadata, loading staging and core tables, and running data-quality checks.",
      problem: "Multi-stage data collection needs reproducible orchestration and checks before analysis.",
      solution: "Organised extraction, warehouse loading and Soda data-quality validation into connected Airflow workflows.",
      impact: "The repository provides inspectable Python, Airflow, Docker and testing code.",
      tech: ["Python", "Airflow", "SQL", "Docker", "Soda"],
      links: { github: "https://github.com/Aime2k2/My_Data_engneering_repo", demo: "#", report: "#" }
    },
    {
      title: "Data Quality Monitoring at Cenfri",
      category: "Analytics",
      kind: "Professional experience",
      image: "assets/images/project-quality.svg",
      summary: "At Cenfri Rwanda, I combined SQL analysis with dashboards to make data-quality issues easier to track.",
      problem: "Reporting teams need to identify missing, inconsistent and invalid records before making decisions.",
      solution: "Wrote SQL queries and Python-based checks for accuracy, completeness, consistency, timeliness, uniqueness and validity, then displayed results in monitoring dashboards.",
      impact: "Contributed to the reporting and evidence teams use to investigate unreliable records before analysis.",
      tech: ["SQL", "Data Quality", "Dashboards", "Reporting"],
      links: { github: "#", demo: "#", report: "#" }
    },
    {
      title: "Agricultural Monitoring Dashboards",
      category: "Analytics",
      kind: "Professional experience",
      image: "assets/images/project-dashboard.svg",
      summary: "Prepared agricultural survey data and dashboard views for seasonal monitoring at One Acre Fund.",
      problem: "Agricultural survey datasets need consistent preparation and accessible views for programme teams.",
      solution: "Cleaned, processed and structured survey records; developed automated cleaning steps and dashboard components for indicators and trends.",
      impact: "Helped teams work from more consistent survey datasets and inspect seasonal patterns without repeating manual preparation.",
      tech: ["Power BI", "Python", "Data Cleaning", "M&E"],
      links: { github: "#", demo: "#", report: "#" }
    }
  ],

  experience: [
    {
      role: "Data Science Fellow",
      organization: "Cenfri Rwanda",
      period: "Feb 2025 — Oct 2025",
      points: [
        "Developed analytical frameworks and SQL queries for project analysis, data exploration and reporting.",
        "Built data-quality monitoring dashboards tracking accuracy, completeness, consistency, timeliness, uniqueness, and validity.",
        "Contributed to data visualization, modeling, and technical reporting."
      ]
    },
    {
      role: "Monitoring & Evaluation",
      organization: "One Acre Fund",
      period: "Jan 2025 — Jun 2025",
      points: [
        "Cleaned and structured agricultural survey datasets and automated parts of recurring data-preparation work.",
        "Built dashboard components for seasonal indicator tracking, trend monitoring and survey reporting.",
        "Supported monitoring and evaluation reporting by preparing survey data for more consistent analysis."
      ]
    },
    {
      role: "Customer Accounts Officer — Finance Department",
      organization: "Sanlam Vie Plc",
      period: "Jun 2024 — Sep 2024",
      points: [
        "Reconciled customer accounts and managed financial disbursements with high accuracy.",
        "Applied analytical methods to support decision-making and improve account processing workflows."
      ]
    },
    {
      role: "Academic Intern",
      organization: "Rwanda ICT Chamber",
      period: "Apr 2023 — Jul 2023",
      points: [
        "Analysed and visualised data for technology-sector reporting at Rwanda ICT Chamber."
      ]
    }
  ],

education: [
    {
      degree: "Erasmus Mundus Joint MSc in Mathematical Modelling (InterMaths / MathMods)",
      school: "University of L'Aquila, Italy · Université Côte d'Azur, France",
      period: "2025 — 2027 · In progress",
      detail: "Year 1 in L'Aquila: control theory (29/30), numerical linear algebra (29/30), parallel computing lab, computational fluid dynamics, kinetic theory and stochastic simulation. Year 2 in Nice: Statistical Learning and Stochastic Modelling, including generative AI, stochastic calculus and probabilistic computational methods."
    },
    {
      degree: "MSc in Mathematical Sciences — Data Science",
      school: "African Institute for Mathematical Sciences (AIMS), Rwanda",
      period: "Sep 2024 — Jun 2025",
      detail: "Overall Very Good Pass, with Distinctions in Numerical Analysis, Data-Driven Optimisation and Actuarial Mathematics. Also statistical ML, neural networks, stochastic processes and topological data analysis. Thesis: Generative AI for Modeling and Analysis of Nonlinear Dynamical Systems."
    },
    {
      degree: "BSc in Mathematics and Statistics",
      school: "University of Rwanda — College of Science and Technology",
      period: "Jan 2021 — Jun 2024",
      detail: "Second Class Honours, Upper Division (81.97%). Strongest results in ordinary differential equations (95), measure theory (94), inferential statistics (93) and probability (89.8)."
    }
  ],

certifications: [
    { name: "Computer Vision Lab: six PyTorch projects incl. GANs and Stable Diffusion", organization: "WorldQuant University", date: "Oct 2026" },
    { name: "Data Engineering Project: SQL, Python, Airflow, Docker, CI/CD", organization: "Udemy", date: "Feb 2026" },
    { name: "Machine Learning, Data Science & AI Engineering with Python", organization: "Udemy", date: "Jan 2026" },
    { name: "Data Science and Machine Learning Fundamentals", organization: "Corporate Finance Institute", date: "Aug 2024" }
  ],

  achievements: [
    "Admitted to the Erasmus Mundus Joint Master's in Mathematical Modelling (InterMaths / MathMods)",
    "AIMS Rwanda: Award of Integrity (student vote)",
    "University of Rwanda: Principal Roll of Honour"
  ]
};
