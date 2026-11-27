export type ProjectCategory =
  | 'AI & Vision'
  | 'Software & Web'
  | 'IoT & Hardware'
  | 'Robotics'
  | 'Demo & Web'
  | 'Experimental'

export type ProjectStatus =
  | 'Launched'
  | 'Completed'
  | 'Active Dev'
  | 'Academic'
  | 'Experimental'

export interface ProjectItem {
  id: string
  number: string
  title: string
  category: ProjectCategory
  status: ProjectStatus
  featured?: boolean
  summary: string
  details: string
  techStack: string[]
  highlight?: string
}

export const PROJECT_CATEGORIES: Array<'All' | 'Featured' | ProjectCategory> = [
  'All',
  'Featured',
  'AI & Vision',
  'Software & Web',
  'IoT & Hardware',
  'Robotics',
  'Demo & Web',
  'Experimental',
]

export const PROJECTS: ProjectItem[] = [
  // ==========================================================================
  // 1. AI, MACHINE LEARNING & COMPUTER VISION (8)
  // ==========================================================================
  {
    id: 'lung-abnormality-detection',
    number: '01',
    title: 'Lung Abnormality Detection',
    category: 'AI & Vision',
    status: 'Academic',
    featured: true,
    highlight: '90.4% Final Accuracy · MCA Main Project',
    summary:
      'Deep learning medical imaging classifier built with DenseNet121 to detect Normal, Pneumonia, and Tuberculosis cases from chest X-rays.',
    details:
      'MCA main capstone project utilizing transfer learning and adaptive image preprocessing on chest radiography datasets. Achieves 90.4% classification accuracy across Normal, Pneumonia, and Tuberculosis classes with clinical-grade evaluation metrics.',
    techStack: ['Python', 'DenseNet121', 'TensorFlow / Keras', 'OpenCV', 'Medical Imaging'],
  },
  {
    id: 'ai-snake-detection',
    number: '02',
    title: 'AI Snake Detection System',
    category: 'AI & Vision',
    status: 'Active Dev',
    featured: true,
    highlight: 'YOLO11n · Jetson Orin Nano 8GB',
    summary:
      'Real-time 24/7 CCTV edge-AI surveillance system using YOLO11n on NVIDIA Jetson Orin Nano 8GB for automated snake detection and alerts.',
    details:
      'Edge computer vision pipeline optimized for low-latency inference on NVIDIA Jetson Orin Nano 8GB. Designed for continuous 24/7 perimeter CCTV monitoring in rural, agricultural, and residential zones with instant alert triggers.',
    techStack: ['YOLO11n', 'NVIDIA Jetson Orin Nano', 'PyTorch', 'OpenCV', 'RTSP / CCTV'],
  },
  {
    id: 'ai-brain-tumor-detection',
    number: '03',
    title: 'AI Brain Tumor Detection',
    category: 'AI & Vision',
    status: 'Completed',
    highlight: 'MRI Classification · Deep Learning',
    summary:
      'Deep learning-based MRI image classification system for automated brain tumor screening and region analysis.',
    details:
      'Convolutional neural network pipeline trained on brain MRI scans to assist in early tumor identification, featuring automated image normalization and multi-class classification.',
    techStack: ['Python', 'Deep Learning', 'CNN', 'MRI Imaging', 'NumPy'],
  },
  {
    id: 'ai-surveillance-system',
    number: '04',
    title: 'AI Surveillance System',
    category: 'AI & Vision',
    status: 'Completed',
    highlight: 'Intelligent CCTV Monitoring',
    summary:
      'Computer vision platform for intelligent CCTV monitoring, automated object detection, and real-time activity tracking.',
    details:
      'Multi-stream video analytics system capable of detecting people, vehicles, and anomalous events across live camera feeds with automated logging.',
    techStack: ['Computer Vision', 'Python', 'OpenCV', 'YOLO', 'Video Analytics'],
  },
  {
    id: 'fake-news-detection',
    number: '05',
    title: 'Fake News Detection',
    category: 'AI & Vision',
    status: 'Completed',
    highlight: 'NLP Classification Engine',
    summary:
      'Natural Language Processing and machine learning classifier that distinguishes fake news articles from genuine reporting.',
    details:
      'Text preprocessing, TF-IDF / embedding vectorization, and supervised ML classification pipeline trained on labeled news corpora to flag misinformation with confidence scoring.',
    techStack: ['Python', 'NLP', 'Scikit-learn', 'TF-IDF', 'Machine Learning'],
  },
  {
    id: 'rag-ai-assistant',
    number: '06',
    title: 'RAG-Based AI Assistant',
    category: 'AI & Vision',
    status: 'Completed',
    highlight: 'Document QA · LLM + Vector Search',
    summary:
      'Retrieval-Augmented Generation assistant enabling grounded question answering over custom documents using LLMs.',
    details:
      'Ingests PDFs and text documents into chunked vector embeddings for semantic retrieval, feeding relevant context to an LLM for accurate, citation-backed responses.',
    techStack: ['RAG', 'LLM', 'Vector Embeddings', 'Python', 'Document QA'],
  },
  {
    id: 'image-fragmentation-system',
    number: '07',
    title: 'Image Fragmentation System',
    category: 'AI & Vision',
    status: 'Completed',
    highlight: 'Segmentation & Fragmentation',
    summary:
      'Digital image processing tool for fine-grained image segmentation, region splitting, and structural fragmentation.',
    details:
      'Implements algorithmic pixel clustering, edge-guided partitioning, and matrix-level fragmentation for downstream computer vision and security workflows.',
    techStack: ['Python', 'Image Processing', 'OpenCV', 'Segmentation'],
  },
  {
    id: 'image-crack-detection',
    number: '08',
    title: 'Image Crack Detection System',
    category: 'AI & Vision',
    status: 'Completed',
    highlight: 'OpenCV & NumPy Structural Analysis',
    summary:
      'Automated surface crack identification in structural and infrastructure images using Python, OpenCV, and NumPy.',
    details:
      'Applies morphological filtering, Canny edge detection, and contour analysis to isolate and measure micro-cracks on concrete, roads, and industrial surfaces.',
    techStack: ['Python', 'OpenCV', 'NumPy', 'Edge Detection'],
  },

  // ==========================================================================
  // 2. SOFTWARE APPLICATIONS & WEB DEVELOPMENT (8)
  // ==========================================================================
  {
    id: 'blinkwage',
    number: '09',
    title: 'BlinkWage (Workify / DailyWork)',
    category: 'Software & Web',
    status: 'Launched',
    featured: true,
    highlight: 'Launched Startup · Hyperlocal Marketplace',
    summary:
      'Hyperlocal employment marketplace connecting employers and daily-wage workers with job search, applications, and a community feed.',
    details:
      'Full-stack production platform supporting dual employer and worker accounts, real-time job discovery, application workflows, and community engagement backed by React, Spring Boot, Supabase, and Firebase.',
    techStack: ['React', 'Spring Boot', 'Supabase', 'Firebase', 'TypeScript'],
  },
  {
    id: 'shadowcast',
    number: '10',
    title: 'ShadowCast',
    category: 'Software & Web',
    status: 'Active Dev',
    featured: true,
    highlight: 'Gaming Platform · Creator Pro + Razorpay',
    summary:
      'Gaming-focused software platform featuring Creator Pro subscriptions, Razorpay billing integration, and scalable backend architecture.',
    details:
      'Designed for gaming creators and streamers with tiered Creator Pro memberships, Razorpay payment workflows, and a React + Supabase + Java backend roadmap.',
    techStack: ['React', 'Supabase', 'Java', 'Razorpay', 'SaaS'],
  },
  {
    id: 'degitex-platform',
    number: '11',
    title: 'Degitex Platform',
    category: 'Software & Web',
    status: 'Launched',
    highlight: '3D WebGL · Cloudflare + Supabase',
    summary:
      'Futuristic digital engineering studio & software platform built with React, Three.js, Node.js, Cloudflare, and Supabase.',
    details:
      'Combines real-time 3D WebGL liquid-glass graphics with dark-mode editorial UI, edge deployment on Cloudflare, and modern full-stack engineering.',
    techStack: ['React', 'Three.js', 'Node.js', 'Cloudflare', 'Supabase'],
  },
  {
    id: 'mirrormaster',
    number: '12',
    title: 'MirrorMaster',
    category: 'Software & Web',
    status: 'Active Dev',
    featured: true,
    highlight: 'Cross-Device Desktop Mirroring',
    summary:
      'Windows screen-mirroring desktop application supporting iPhone, iPad, and Android over USB, Wi-Fi, and AirPlay with recording.',
    details:
      'Desktop engineering project focused on low-latency screen casting, multi-device session management, USB/Wi-Fi transport, AirPlay receiver concepts, and local video recording.',
    techStack: ['Windows', 'USB / Wi-Fi', 'AirPlay', 'Screen Recording', 'Desktop'],
  },
  {
    id: 'taskpilot-ai',
    number: '13',
    title: 'TaskPilot AI',
    category: 'Software & Web',
    status: 'Completed',
    highlight: 'Natural-Language Workflow Automation',
    summary:
      'Natural-language productivity assistant for intelligent task scheduling, reminders, and multi-step workflow automation.',
    details:
      'Translates conversational user prompts into structured tasks, calendar actions, and automated multi-step execution pipelines.',
    techStack: ['AI Assistant', 'NLP', 'Workflow Automation', 'TypeScript'],
  },
  {
    id: 'secureimagecloud',
    number: '14',
    title: 'SecureImageCloud',
    category: 'Software & Web',
    status: 'Completed',
    featured: true,
    highlight: 'AES Encryption · Google Drive OAuth',
    summary:
      'Encrypted cloud image storage platform using AES encryption, Java REST APIs, and Google Drive OAuth2 integration.',
    details:
      'Protects user media with client/server AES encryption before persisting to Google Drive via OAuth2, exposed through a clean Java REST API.',
    techStack: ['Java', 'REST API', 'AES Encryption', 'Google Drive OAuth'],
  },
  {
    id: 'scalable-url-shortener',
    number: '15',
    title: 'Scalable URL Shortener',
    category: 'Software & Web',
    status: 'Completed',
    highlight: 'Spring Boot · Redis + MySQL',
    summary:
      'High-throughput URL shortening and redirection service powered by Spring Boot, Redis caching, and MySQL persistence.',
    details:
      'Engineered for fast link resolution using Redis cache-aside lookups, collision-free short code generation, and relational analytics storage in MySQL.',
    techStack: ['Spring Boot', 'Java', 'Redis', 'MySQL', 'REST API'],
  },
  {
    id: 'interview-question-generator',
    number: '16',
    title: 'Interview Question Generator',
    category: 'Software & Web',
    status: 'Completed',
    highlight: 'AI Interview Prep',
    summary:
      'AI-assisted interview preparation platform that generates role-specific technical and behavioral questions automatically.',
    details:
      'Produces tailored interview sets by domain, difficulty level, and tech stack to help candidates practice structured technical responses.',
    techStack: ['AI / LLM', 'React', 'Prompt Engineering', 'Web App'],
  },

  // ==========================================================================
  // 3. IOT, EMBEDDED SYSTEMS & HARDWARE (6)
  // ==========================================================================
  {
    id: 'sheep-activity-monitoring',
    number: '17',
    title: 'Sheep Activity Monitoring System',
    category: 'IoT & Hardware',
    status: 'Active Dev',
    featured: true,
    highlight: 'ESP32-S3 PCB · IMU + TMP117 · RPi 5',
    summary:
      'Custom ESP32-S3 wearable PCB with BMI270/ICM-20948 IMU and TMP117 temperature sensor streaming livestock telemetry to a Raspberry Pi 5 server.',
    details:
      'End-to-end hardware + edge IoT system featuring custom wearable PCB design, 6/9-axis motion sensing, precision body temperature tracking, and a Raspberry Pi 5 base-station analytics server.',
    techStack: ['ESP32-S3', 'Custom PCB', 'BMI270 / ICM-20948', 'TMP117', 'Raspberry Pi 5'],
  },
  {
    id: 'child-health-wearable',
    number: '18',
    title: 'Child Health Monitoring Wearable',
    category: 'IoT & Hardware',
    status: 'Completed',
    highlight: 'MAX30101 · ECG · GSR · GPS + 4G',
    summary:
      'ESP32-S3 safety & vitals wearable integrating MAX30101, ECG, and GSR biometric sensors with GPS location and 4G alerts.',
    details:
      'Multi-sensor pediatric wearable tracking heart rate, SpO2, ECG, and galvanic skin response alongside live GPS coordinates and 4G emergency notifications.',
    techStack: ['ESP32-S3', 'MAX30101', 'ECG / GSR', 'GPS', '4G LTE'],
  },
  {
    id: 'smart-hydration-watch',
    number: '19',
    title: 'Smart Hydration Watch',
    category: 'IoT & Hardware',
    status: 'Experimental',
    highlight: 'Wearable Biometric Tracking',
    summary:
      'Wearable health-tech concept using skin-level biometric sensors to estimate hydration levels and send intake reminders.',
    details:
      'Explores non-invasive sensor modalities and compact wearable form factors for continuous hydration monitoring and daily wellness insights.',
    techStack: ['Wearables', 'Biosensors', 'Embedded Systems', 'Health Tech'],
  },
  {
    id: 'lora-sensor-monitoring',
    number: '20',
    title: 'LoRa Sensor Monitoring System',
    category: 'IoT & Hardware',
    status: 'Completed',
    highlight: 'Long-Range Low-Power Telemetry',
    summary:
      'Long-range wireless sensor network built on ESP32 and LoRa transceivers for remote environmental and field monitoring.',
    details:
      'Provides multi-kilometer sub-GHz wireless telemetry without cellular coverage, ideal for agricultural and remote industrial deployments.',
    techStack: ['LoRa', 'ESP32', 'Sensors', 'Wireless Telemetry'],
  },
  {
    id: 'esp32-cam-system',
    number: '21',
    title: 'ESP32-CAM Communication System',
    category: 'IoT & Hardware',
    status: 'Completed',
    highlight: 'Wireless Camera Streaming',
    summary:
      'Compact wireless camera communication node using ESP32-CAM for real-time image capture and Wi-Fi video transmission.',
    details:
      'Streams MJPEG/image frames over local Wi-Fi from low-cost ESP32-CAM hardware for remote inspection and security prototypes.',
    techStack: ['ESP32-CAM', 'C++ / Arduino', 'Wi-Fi Streaming', 'Embedded'],
  },
  {
    id: 'student-evm',
    number: '22',
    title: 'Student EVM',
    category: 'IoT & Hardware',
    status: 'Completed',
    highlight: 'Embedded Voting & Tallying',
    summary:
      'Embedded electronic voting machine hardware prototype with secure ballot capture, tamper checks, and automated result management.',
    details:
      'Microcontroller-based campus voting unit with tactile candidate inputs, LCD status feedback, and verifiable vote tallying.',
    techStack: ['Embedded Systems', 'Microcontroller', 'C / C++', 'Hardware'],
  },

  // ==========================================================================
  // 4. ROBOTICS & MECHANICAL PROJECTS (3)
  // ==========================================================================
  {
    id: 'cnc-pen-plotter',
    number: '23',
    title: 'CNC Pen Plotter',
    category: 'Robotics',
    status: 'Completed',
    highlight: 'Arduino · G-Code Motion Control',
    summary:
      '2-axis + servo Z-lift CNC pen plotter driven by Arduino and Embedded C for precision G-code-based vector drawing.',
    details:
      'Stepper-motor XY gantry controlled via GRBL/G-code firmware to reproduce intricate vector artwork and technical schematics on paper.',
    techStack: ['Arduino', 'Embedded C', 'G-Code', 'Stepper Motors', 'CNC'],
  },
  {
    id: 'surveillance-robot',
    number: '24',
    title: 'Surveillance Robot',
    category: 'Robotics',
    status: 'Completed',
    highlight: 'Mobile Camera Platform',
    summary:
      'Remote-controlled mobile robotic platform equipped with live camera streaming for indoor/outdoor reconnaissance.',
    details:
      'Combines a motorized rover chassis with wireless camera feed and remote steering for inspecting hard-to-reach areas.',
    techStack: ['Robotics', 'Wireless Camera', 'Motor Drivers', 'Remote Control'],
  },
  {
    id: 'nodemcu-robo-car',
    number: '25',
    title: 'NodeMCU Robo Car',
    category: 'Robotics',
    status: 'Completed',
    highlight: 'Wi-Fi Controlled Rover',
    summary:
      'Wi-Fi controlled robotic vehicle built with NodeMCU (ESP8266) and L298N motor driver for real-time wireless navigation.',
    details:
      'Web-socket / HTTP-controlled 4WD robotic car powered by NodeMCU, enabling smartphone or browser-based directional driving.',
    techStack: ['NodeMCU', 'ESP8266', 'L298N', 'Wi-Fi Control', 'Robotics'],
  },

  // ==========================================================================
  // 5. ADDITIONAL SOFTWARE & EXPERIMENTAL PROJECTS (5)
  // ==========================================================================
  {
    id: 'secure-image-processing',
    number: '26',
    title: 'Secure Image Processing System',
    category: 'Experimental',
    status: 'Experimental',
    highlight: 'Cryptography + Image Pipelines',
    summary:
      'Experimental image security framework combining pixel-level obfuscation, encryption, and safe visual processing.',
    details:
      'Researches secure transformation techniques so sensitive visual assets can be stored or processed without exposing raw image content.',
    techStack: ['Image Security', 'Encryption', 'Python', 'OpenCV'],
  },
  {
    id: 'web-based-ai-assistant',
    number: '27',
    title: 'Web-Based AI Assistant',
    category: 'Experimental',
    status: 'Experimental',
    highlight: 'Conversational Web UI',
    summary:
      'Interactive browser-based AI assistant prototype exploring streaming responses, context memory, and modern chat UX.',
    details:
      'Frontend and API experimentation for low-latency conversational interfaces and assistant tool orchestration.',
    techStack: ['React', 'LLM API', 'Streaming UI', 'TypeScript'],
  },
  {
    id: 'ai-document-qa',
    number: '28',
    title: 'AI-Based Document QA',
    category: 'Experimental',
    status: 'Experimental',
    highlight: 'Semantic Retrieval Experiments',
    summary:
      'Experimental document retrieval and intelligent Q&A pipeline testing chunking strategies and embedding accuracy.',
    details:
      'Explores hybrid keyword + vector search and prompt grounding techniques for complex multi-page PDFs.',
    techStack: ['NLP', 'Embeddings', 'Document Parsing', 'Python'],
  },
  {
    id: 'hydration-wearable-research',
    number: '29',
    title: 'Smart Hydration / Wearable Research',
    category: 'Experimental',
    status: 'Experimental',
    highlight: 'Biometric Sensor R&D',
    summary:
      'Hardware and signal-processing research into non-invasive hydration sensing and wearable power optimization.',
    details:
      'Benchmarks impedance and optical sensor readings alongside ultra-low-power sleep cycles for multi-day wearable battery life.',
    techStack: ['Sensor R&D', 'Signal Processing', 'Low-Power IoT'],
  },
  {
    id: 'belur-temple-3d-print',
    number: '30',
    title: 'Belur Chennakeshava Temple 3D Print',
    category: 'Experimental',
    status: 'Completed',
    highlight: '40 × 40 cm Resin Architectural Model',
    summary:
      'Large-scale 40 × 40 cm resin-printed architectural replica of the Belur Chennakeshava Temple with hollow structural engineering.',
    details:
      'High-detail heritage 3D printing project engineered with hollow wall thickness optimization, drainage ports, and multi-part resin assembly.',
    techStack: ['SLA Resin 3D Printing', 'CAD / Mesh Prep', 'Architectural Scale'],
  },

  // ==========================================================================
  // 6. DEMO WEB & CLIENT / STUDIO BUILDS (7 — from DEMO WEB workspace)
  // ==========================================================================
  {
    id: 'live-streaming-saas',
    number: '31',
    title: 'Live Streaming SaaS Platform',
    category: 'Demo & Web',
    status: 'Completed',
    highlight: '02-Live-Streaming-SaaS',
    summary:
      'Multi-tenant live streaming SaaS web application with creator dashboards, stream management, and audience engagement.',
    details:
      'Full-featured web platform built for creators and organizations to host, manage, and monetize live video broadcasts.',
    techStack: ['React', 'SaaS', 'Streaming UI', 'TypeScript'],
  },
  {
    id: 'business-web-platform',
    number: '32',
    title: 'Corporate Business Web Platform',
    category: 'Demo & Web',
    status: 'Completed',
    highlight: 'Modern Agency & Enterprise UI',
    summary:
      'Responsive corporate business website designed for high conversion, clear service positioning, and fast edge delivery.',
    details:
      'Tailored enterprise web presence featuring modular service sections, interactive lead capture, and clean dark/light visual hierarchy.',
    techStack: ['React', 'Tailwind CSS', 'Responsive UI', 'Vite'],
  },
  {
    id: 'kitty-party-app',
    number: '33',
    title: 'Kitty Party Social & Event Web App',
    category: 'Demo & Web',
    status: 'Completed',
    highlight: 'Community & Event Management',
    summary:
      'Interactive social group & event management web application for organizing kitty parties, schedules, and member contributions.',
    details:
      'Provides event invitations, group tracking, rotation management, and festive UI tailored for social clubs and communities.',
    techStack: ['React', 'Web App', 'Event Management', 'UI/UX'],
  },
  {
    id: 'obss-broadcast-system',
    number: '34',
    title: 'OBSS (Online Broadcast & Studio System)',
    category: 'Demo & Web',
    status: 'Completed',
    highlight: 'Broadcast Control Interface',
    summary:
      'Web-based broadcast studio and stream orchestration interface inspired by modern OBS cloud control workflows.',
    details:
      'Enables scene switching, overlay management, and stream health monitoring directly from a responsive web control panel.',
    techStack: ['Web App', 'Broadcast UI', 'Real-Time Controls', 'TypeScript'],
  },
  {
    id: 'restaurant-web-platform',
    number: '35',
    title: 'Restaurant Web & Ordering Experience',
    category: 'Demo & Web',
    status: 'Completed',
    highlight: 'Interactive Menu & Table Booking',
    summary:
      'Modern restaurant website featuring interactive digital menus, chef highlights, gallery, and online table reservation.',
    details:
      'Crafted with appetizing visual hierarchy, mobile-first menu filtering, and seamless reservation flows for hospitality brands.',
    techStack: ['HTML / CSS / JS', 'React', 'Hospitality UI', 'Responsive'],
  },
  {
    id: 'windroid-remote',
    number: '36',
    title: 'WinDroid Remote',
    category: 'Demo & Web',
    status: 'Active Dev',
    highlight: 'Windows ↔ Android Remote Bridge',
    summary:
      'Cross-device remote control utility bridging Windows PCs and Android devices for wireless input, media, and system control.',
    details:
      'Low-latency local network bridge allowing Android phones to act as a wireless trackpad, keyboard, and remote command deck for Windows.',
    techStack: ['Windows', 'Android', 'WebSockets / TCP', 'Remote Control'],
  },
  {
    id: 'yt-ai-studio',
    number: '37',
    title: 'YT AI (YouTube Content Intelligence)',
    category: 'Demo & Web',
    status: 'Completed',
    highlight: 'AI Video & Channel Workflow',
    summary:
      'AI-powered YouTube creator toolkit for automated script ideation, title/tag optimization, and video summarization.',
    details:
      'Streamlines creator workflows using LLMs to analyze video topics, generate SEO-friendly metadata, and structure engaging scripts.',
    techStack: ['AI / LLM', 'React', 'YouTube Workflow', 'Automation'],
  },
]
