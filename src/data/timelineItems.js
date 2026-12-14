const huafu = "The Affiliated High School of South China Normal University";
const uclaLogo = "/images/UCLA_Samueli_ECE_block_cmyk.svg";

const TIMELINE_ITEMS = [
  {
    date: "May 2026 - Sep 2026",
    title: "Pipeline-Level Control and Evaluation of a SpinalHDL-Based RISC-V Core",
    location: "UCLA | Los Angeles, CA",
    description:
      "Validated a SpinalHDL-generated RV32IM core and built pipeline-freeze control to study instruction timing and side-channel waveforms.",
    logo: uclaLogo,
    details:
      "Validated the core in RTL simulation and on a Xilinx Arty Z7-20 FPGA. Debugged dependency and integration issues and developed a mechanism to freeze individual pipeline stages. Used it to examine side-channel waveforms for arithmetic, memory-access, and branch instructions, both individually and in combination.",
  },
  {
    date: "Sep 2025 - Expected 2027",
    title: "M.S. in Electrical and Computer Engineering",
    location: "UCLA | Los Angeles, CA",
    description:
      "Focused on VLSI design, computer architecture, deep learning, and parallel computing.",
    logo: uclaLogo,
    details:
      "Key coursework includes VLSI circuit design and automation, advanced computer architecture, neural networks and deep learning, and parallel and distributed computing.",
  },
  {
    date: "Jan 2025 - May 2025",
    title: "Research on Building a Comprehensive Benchmark for AMS Circuits",
    location: "UCLA | BTD | Research Assistant",
    description:
      "Built a textbook-based benchmark to evaluate how well large language models reason about analog and mixed-signal circuits. Co-authored a paper submitted to ICLR.",
    logo: uclaLogo,
    details:
      "Organized analog IC design material from textbooks, including Razavi's work, by undergraduate and graduate difficulty. Designed evaluation tasks and question formats to test circuit knowledge and reasoning, then worked with the team on the ICLR submission.",
  },
  {
    date: "Jul 2024 - Dec 2024",
    title: "Research on AI-Generated Analog and Mixed-Signal Circuits",
    location: "UCLA | BTD | Research Assistant",
    description:
      "Used large language models and Bayesian optimization to design and optimize op-amps and ADCs. Co-authored a paper accepted by ACM TODAES.",
    logo: uclaLogo,
    details:
      "Used GPT-4o and graph-based retrieval to design transistor-level op-amps with the AMSnet dataset. Built a Python tool for extracting graph triples and used Bayesian optimization and the gm/ID method in Cadence Virtuoso to size analog blocks. Built testbenches and studied how system specifications affect individual blocks in sigma-delta ADCs.\n\nYichen Shi, Zhuofu Tao, Bingyu Chen et al. AMSnet-KG: A Netlist Dataset for LLM-Based AMS Circuit Auto Design Using Knowledge Graph RAG. ACM Transactions on Design Automation of Electronic Systems (2025). https://doi.org/10.1145/3736166",
  },
  {
    date: "Jan 2024 - Feb 2024",
    title: "Computer Hardware Engineer Intern",
    location: "Guangdong Greater Bay Area Institute of Integrated Circuit and System | Guangzhou, Guangdong, China",
    description:
      "Designed schematics and PCB layouts in Altium Designer for an Analog Devices AD9213 evaluation board.",
    logo: "/images/giics.jpg",
    details:
      "Drew the schematics for the AD9213 evaluation board and laid out its core board in Altium Designer.",
  },
  {
    date: "Sep 2021 - Jun 2025",
    title: "B.E. in Microelectronics Science and Engineering",
    location: "Sun Yat-sen University | Shenzhen, Guangdong, China",
    description:
      "GPA: 3.7/4.0. Received the Outstanding Undergraduate Thesis award and the Second-class Scholarship for Academic Excellence.",
    logo: "/images/sysu.jpg",
    details:
      "Studied analog integrated circuit design, digital integrated circuit design (A), semiconductor physics (A+), and artificial intelligence and hardware acceleration (A+). Conducted research with Professors Meiqi Wang and Shasha Li on hardware acceleration, FPGAs, intelligent robotics, and two-dimensional materials.",
  },
  {
    date: "2018 - 2021",
    title: "Senior High School",
    location: huafu,
    description: "Guangzhou, Guangdong, China",
    logo: "/images/hsfz-logo.png",
  },
  {
    date: "2015 - 2018",
    title: "Junior High School",
    location: `${huafu} / Guangdong Olympiad School`,
    description: "Guangzhou, Guangdong, China",
    logo: "/images/hsfz-logo.png",
  },
];

export default TIMELINE_ITEMS;
