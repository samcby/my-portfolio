export const educationData = [
  {
    institution: "University of California, Los Angeles",
    logo: "/images/UCLA_Samueli_ECE_block_cmyk.svg",
    darkLogo: "/images/UCLA_Samueli_ECE_block_cmyk_rev.svg",
    degree: "M.S. in Electrical and Computer Engineering",
    period: "09/2025 - Expected 2027",
    gpa: "4.0/4.0",
    courses: [
      {
        name: "ECE M216A - Design of VLSI Circuits and Systems",
        achievement:
          "Achieved A+",
      },
      {
        name: "ECE M116C - Computer Systems Architecture",
        achievement:
          "Achieved A+",
      },
      {
        name: "ECE 189 - Advanced Honors Seminars (Related to ECE M116C)",
        achievement:
          "Achieved A",
      },
      {
        name: "CS 251A - Advanced Computer Architecture",
        achievement:
          "Achieved A",
      },
      {
        name: "ECE 201A - VLSI Design Automation",
        achievement:
          "Achieved A",
      },
      {
        name: "ECE 247A - Neural Networks and Deep Learning",
        achievement:
          "Achieved A",
      },
      {
        name: "ECE 247B - Neural Networks and Deep Learning II",
        achievement:
          "Achieved A",
      },
      {
        name: "CS 133 - Parallel and Distributed Computing",
        achievement:
          "Achieved A+",
      },
      {
        name: "ECE 209AS - Special Topics in Circuits and Embedded Systems",
        achievement: "Achieved A+",
      },
      {
        name: "CS 259 - Current Topics in Computer Science: System Design/Architecture",
        achievement: "Achieved A",
      },
      {
        name: "ECE 297 - Seminar Series: Electrical Engineering",
        achievement: "Achieved S",
      },
      {
        name: "CS 254 - Advanced Graphics Processing Unit Microarchitecture for Artificial Intelligence and Graphics Rendering",
        achievement: "Achieved A+",
      },
    ],
    researchExperience: [
      {
        title: "Pipeline-Level Control and Evaluation of a SpinalHDL-Based RISC-V Core",
        supervisor: "Prof. Nader Sehatbakhsh",
        period: "05/2026 - 09/2026",
        description: [
          "Validated a SpinalHDL-generated RV32IM core through RTL simulation and FPGA bring-up on a Xilinx Arty Z7-20.",
          "Debugged dependency and integration issues and developed pipeline-freeze control for stage-level and instruction-level performance evaluation.",
          "Characterized side-channel waveform detection across arithmetic, memory-access, and branch instructions and their combinations.",
        ],
        technologies: {
          "Design Tools": ["SpinalHDL", "RISC-V RV32IM", "RTL Simulation", "Xilinx Arty Z7-20"],
        },
      },
    ],
  },
  {
    institution: "Sun Yat-sen University",
    logo: "/images/sysu.jpg",
    degree: "B.E. in Microelectronics Science and Engineering",
    period: "09/2021 - 06/2025",
    gpa: "3.7/4.0",
    courses: [
      "MR - Analogue Circuit",
      "MR - Experiment of Analog Circuit",
      "MR - Digital Circuit",
      {
        name: "MR - Digital Circuit Experiment",
        achievement:
          "Achieved 98/100 overall",
      },
      "MR - Analog Integrated Circuits Design",
      {
        name: "MR -  Experiment of Analog Integrated Circuit Design",
        achievement:
          "Achieved 97/100 overall",
      },      
      "MR - Hardware Description Language and FPGA Design",
      "MR - Signals and Systems",
      "ME -  Data Structures and Algorithm Design",
      {
        name: "MR - Semiconductor Physics",
        achievement:
          "Ranked No.1 among 87 students",
      },        
      "MR -  Design of Digital Integrated Circuits",
      "MR - Experiment of Digital Integrated Circuits Design",
      "MR -  Microcomputer Principle and Embedded System",
      "ME -  Electronic design automation",
      "ME -  Open Experiment of Artificial Intelligence System Design",
      "ME -   Hardware Accelerator for Artificial Intelligence",
      "MR - Advanced Packaging Technology",
      "MR - Advanced Micro/Nano-electronic Devices",
      {
        name: "MR -  Methodology of Integrated Circuit",
        achievement:
          "This is a graduate/doctoral level course and there are only 11 undergraduate students in the class taking this course",
      },
    ],
    researchExperience: [
      {
        title: "Research Assistant - Research on Two-dimensional Materials and Luminescence",
        supervisor: "Prof. Shasha Li",
        period: "07/2023 - 01/2024",
        description: [
          "Read extensive literature about the two-dimensional materials and luminescence",
          "Gave presentations in the group about influential works",
          "Independently finished a paper writing based on our findings and has been submitted to Nanomaterials",
        ],
        technologies: {
         "Design Tools": ["Adobe Illustrator"], 
        },
      },
      {
        title: "Research Assistant - CNN Hardware Accelerating",
        supervisor: "Prof. Meiqi Wang",
        period: "04/2024 - 06/2024",
        description: [
          "Used Python and Verilog to implement CNN hardware acceleration on the EGO1 FPGA",
          "Incorporating hierarchical parallelization of input/output channels and feature maps, along with custom I/O buffer design for efficient deployment",
        ],
        technologies: {
         "Design Tools": ["Pytorch", "Verilog", "Python", "Matlab", "Xilinx Vivado"], 
        },
      },
      {
        title: "Research Assistant -  Intelligent Control Chip Based on Robei EDA ",
        supervisor: "Prof. Meiqi Wang",
        period: "01/2024 - 07/2024",
        description: [
          "Implemented a Bluetooth-controlled robotic car and arm system through hardware-software co-design",
          "Wrote Verilog for FPGA through Robei's EDA and developed a C# host program",
          "Achieved smooth, precise control using PID algorithms",
        ],
        technologies: {
         "Design Tools": ["Verilog", "Python", "MATLAB", "Xilinx Vivado", "Robei EDA"],
        },
      },      
      {
        title: "Research Assistant - Research on Accelerating Diffusion Channel Decoder ",
        supervisor: "Prof. Siyu Liao",
        period: "01/2025 - 07/2025",
        description: [
          "Explored the use of diffusion models and Transformers for channel decoding, enhancing a current framework with progressive distillation and dynamic Transformer compression to reduce model complexity",
          "Validated the approach on multiple linear codes and channel conditions, achieving competitive or superior FER/BER compared to existing baselines",        
          "The results were formed into an undergraduate thesis and won the school-level Outstanding Thesis Award",        
        ],
        technologies: {
         "Design Tools": ["PyTorch", "Python", "Overleaf"],
        },
      },
    ],
    teachingExperience: [],
  },
];
