const TIMELINE_ITEMS = [
  {
    date: "Oct 2026 - Dec 2026",
    title: "Dataflow Pipeline in Vortex GPU",
    location: "UCLA | Los Angeles, CA",
    description:
      "Evaluated when overlapping data loads, matrix multiplication, and ReLU on a dual-core Vortex GPU outperforms kernel fusion.",
    logo: "https://p.ipic.vip/q1ysgx.png",
    details:
      "Extended the Vortex kernel management unit in SimX and RTL to place thread blocks on specific cores. Compared separate kernels, fusion, intra-core warp specialization, and a cross-core pipeline against a CPU reference. In 16-tile SimX tests, warp specialization used 19.37% fewer cycles than fusion at K = 256 and 27.72% more at K = 64. RTL simulation exposed the cost of L2 cache flushes in the cross-core pipeline.",
  },
  {
    date: "Oct 2026 - Dec 2026",
    title: "HAPEX: Hardware-Aware QoR Prediction for High-Level Synthesis",
    location: "UCLA | Los Angeles, CA",
    description:
      "Built zero-shot and five-shot models to rank FPGA design variants by predicted performance and resource use before synthesis.",
    logo: "https://p.ipic.vip/q1ysgx.png",
    details:
      "HAPEX-Z predicts quality of results (QoR) from source code, HLS directives, device features, and optional program graphs. HAPEX-F also uses five measured variants of the same design. On matched public validation queries with program graphs, Kendall's tau-b rose from 0.187 (HARP) to 0.292 (HAPEX-Z) and from 0.263 (Iceberg) to 0.344 (HAPEX-F). Private repository.",
  },
  {
    date: "Jan 2026 - Dec 2026",
    title: "MNIST CNN NPU Design and Verification (Tape Out)",
    location: "UCLA | Los Angeles, CA",
    description:
      "Building a compact MNIST CNN inference chip and progressing through RTL, verification, backend implementation, and tape-out signoff in a course chip-design flow.",
    logo: "https://p.ipic.vip/q1ysgx.png",
    details:
      "This ongoing UCLA tape-out project implements a resource-conscious CNN NPU for MNIST digit recognition in a TSMC 180 nm flow, covering algorithm mapping, SystemVerilog RTL, verification, Cadence Genus synthesis, Innovus place-and-route, and Calibre DRC/LVS. The design uses a command-streaming interface and is being developed toward full course tape-out completion while balancing physical constraints, timing, and verification coverage.",
  },
  {
    date: "Sep 2025 - Oct 2026",
    title: "Design of a Complex Out-of-Order RISC-V processor implemented in SystemVerilog",
    location: "UCLA | Los Angeles, CA",
    description:
      "Designed and implemented an out-of-order RISC-V processor in SystemVerilog with register renaming, instruction dispatch, and reservation stations.",
    logo: "https://p.ipic.vip/q1ysgx.png",
    details:
      "Implemented register renaming to remove false dependencies between instructions. The dispatch logic sends instructions to reservation stations, where they wait for operands so that independent instructions can execute out of program order.",
  },
  {
    date: "May 2026 - Sep 2026",
    title: "Pipeline-Level Control and Evaluation of a SpinalHDL-Based RISC-V Core",
    location: "UCLA | Los Angeles, CA",
    description:
      "Validated a SpinalHDL-generated RV32IM core and built pipeline-freeze control to study instruction timing and side-channel waveforms.",
    logo: "https://p.ipic.vip/q1ysgx.png",
    details:
      "Validated the core in RTL simulation and on a Xilinx Arty Z7-20 FPGA. Debugged dependency and integration issues and developed a mechanism to freeze individual pipeline stages. Used it to examine side-channel waveforms for arithmetic, memory-access, and branch instructions, both individually and in combination.",
  },
  {
    date: "Jan 2026 - Mar 2026",
    title: "Decoding QWERTY Keystrokes from sEMG",
    location: "UCLA | Los Angeles, CA",
    description:
      "Compared sequence models and ablations for decoding typed text from forearm sEMG signals using the emg2qwerty framework.",
    logo: "https://p.ipic.vip/q1ysgx.png",
    details:
      "Built on Meta's emg2qwerty codebase and dataset setup to study character-level text prediction from surface EMG signals. Evaluated multiple model families and course-required ablations with Character Error Rate as the main metric using a PyTorch, PyTorch Lightning, and Hydra workflow.",
  },
  {
    date: "Jan 2026 - Mar 2026",
    title: "Accelerating Sparse Kernels via Near-Data Processing in gem5",
    location: "UCLA | Los Angeles, CA",
    description:
      "Implemented a minimal near-data processing path in gem5 and measured when sparse accumulation updates benefit from being offloaded closer to memory.",
    logo: "https://p.ipic.vip/q1ysgx.png",
    details:
      "Developed a lightweight processing-in-memory prototype in gem5 with a magic-instruction interface and a memory-side execution path for sparse accumulation updates. Evaluated microbenchmarks and an SpMV-style kernel across cache and memory-timing settings to study performance, locality, coherence effects, and data-movement tradeoffs versus a CPU baseline.",
  },
  {
    date: "Sep 2025 - Expected 2027",
    title: "M.S. in Electrical and Computer Engineering",
    location: "UCLA | Los Angeles, CA",
    description:
      "Focused on VLSI design, computer architecture, deep learning, and parallel computing.",
    logo: "https://p.ipic.vip/q1ysgx.png",
    details:
      "Key coursework includes VLSI circuit design and automation, advanced computer architecture, neural networks and deep learning, and parallel and distributed computing.",
  },
  {
    date: "Jan 2025 - Jul 2025",
    title: "Research on Accelerating Diffusion Channel Decoder",
    location: "SYSU | Shenzhen, Guangdong, China",
    description: "I applied the diffusion model and Transformer to channel decoding, and achieved superior performance while reducing complexity through model distillation and dynamic compression technology. This research result was eventually rated as an outstanding undergraduate thesis at the school level.",
    logo: "/images/sysu.jpg",
    details:
      "Explored the use of diffusion models and Transformers for channel decoding, enhancing a current framework with progressive distillation and dynamic Transformer compression to reduce model complexity. Validated the approach on multiple linear codes and channel conditions, achieving competitive or superior FER/BER compared to existing baselines. The results were formed into an undergraduate thesis and won the school-level Outstanding Thesis Award.",
  },
  {
    date: "Jan 2025 - May 2025",
    title: "Research on Building a Comprehensive Benchmark for AMS Circuits",
    location: "UCLA | BTD | Research Assistant",
    description:
      "By systematically combing through textbook knowledge on analog chip design, we built an evaluation system to assess the professional capabilities of large language models (LLMs), and co-authored the relevant research results into a paper and submitted it to ICLR.",
    logo: "https://p.ipic.vip/q1ysgx.png",
    details:
      "Collect and organize all the analog IC related textbooks currently on the market, such as the Razavi version, and grade the knowledge according to the difficulty level for undergraduates and postgraduates. Based on the relevant knowledge in textbooks, design test plans, test question types, etc. to fully test the current LLM's ability in Analog IC. Collaborated with team members to write a paper, which has been submitted to ICLR. ",
  },
  {
    date: "Jul 2024 - Dec 2024",
    title: "Research on AI Generating Analog and Mixed Signal Circuits",
    location: "UCLA | Research Assistant",
    description:
      "The design and performance optimization of analog circuits (op amps/ADCs) are carried out using AI methods such as large language models (LLMs) and Bayesian optimization. The relevant results have been co-authored into a paper and accepted by the ACM TODAES journal.",
    logo: "https://p.ipic.vip/q1ysgx.png",
    details: "Leveraged large language models (e.g., GPT-4o) and graph-based retrieval-augmented generation (RAG) to design transistor-level OPAMP circuits by exploring the AMSnet dataset with a Python triplet program. Applied Bayesian Optimization and the gm/ID method in Cadence Virtuoso to size analog blocks, building testbenches and evaluating performance across different circuit configurations. Analyzed various ADC architectures, particularly Sigma-Delta ADCs, and investigated the relationship between system-level specs and submodule design. Co-authored a paper accepted by ACM TODAES. Paper: Yichen Shi, Zhuofu Tao, Bingyu Chen et al. AMSnet-KG: A Netlist Dataset for LLM-Based AMS Circuit Auto Design Using Knowledge Graph RAG. ACM Transactions on Design Automation of Electronic Systems. (2025) https://doi.org/10.1145/3736166",
  },
  {
    date: "Jan 2024 - Jul 2024",
    title: "Intelligent Control Chip Based on Robei EDA | Team Leader",
    location: "SYSU | Shenzhen, Guangdong, China",
    description:
      "According to Robei's requirements, we used the company's EDA software and FPGA hardware to design and assemble a robot ourselves, enabling it to perform functions such as gripping and transferring goods with a robotic arm, moving, avoiding obstacles, traversing complex terrain, and remote control.",
    logo: "/images/sysu.jpg",
    details:
      "Implemented a Bluetooth-controlled robotic car and arm system through hardware-software co-design. Wrote Verilog for FPGA using Robei EDA and developed a C# host program, achieving smooth and precise control with PID algorithms.",
  },
  {
    date: "Jan 2024 - Feb 2024",
    title: "Computer Hardware Engineer Intern",
    location: "Guangdong Greater Bay Area Institute of Integrated Circuit and System | Guangzhou, Guangdong, China",
    description:
      "Altium Designer was used to complete the schematic drawing and PCB layout design of the evaluation board for ADI's AD9213 that meets the requirements.",
    logo: "/images/giics.jpg",
    details:
      "Used Altium Designer to draw the schematic diagram for the AD9213 evaluation board of ADI Company. Drew the PCB layout for the core board of the AD9213 evaluation board of ADI Company.",
  },
  {
    date: "Jul 2023 - Jan 2024",
    title: "Research on Two-dimensional Materials and Luminescence | Team Leader",
    location: "SYSU | Shenzhen, Guangdong, China",
    description:
      "As the team leader, I collaborated with my team members to complete a paper on the luminescence research of two-dimensional materials",
    logo: "/images/sysu.jpg",
    details:
      "Read extensive literature about the two-dimensional materials and luminescence, and gave presentations in the group about influential works. Related content is an important part and is being prepared for experimental articles related to stress excitons.",
  },
  {
    date: "Oct 2022 - Jan 2023",
    title: "Research on Optimization of 4-bit Absolute Value Detector | Team Leader",
    location: "UCLA Online | Shenzhen, Guangdong, China",
    description:
      "By reconstructing the adder's carry block and optimizing transistor size and supply voltage, I reduced the circuit's power consumption by 68.16% while still meeting speed requirements. ",
    logo: "https://p.ipic.vip/q1ysgx.png",
    details:
      "Redesigned the adder by extracting and restructuring the carry-out module from a mirror adder, significantly reducing power and improving efficiency. Performed path-effort delay analysis and used Excel Solver for sizing and VDD optimization, achieving a 68.16% power reduction while keeping delay within 1.5x of the minimum. The work was published in AIP Conference Proceedings (2023): https://doi.org/10.1063/5.0171160",
  },
  {
    date: "Sept 2021 - June 2025",
    title: "Bachelor of Microelectronic Science and Engineering",
    location: "SYSU | Guangzhou, Guangdong, China",
    description:
      "GPA: 3.7/4.0 | Outstanding Undergraduate Thesis of SYSU | Second-class Scholarship for Academic Excellence.",
    logo: "/images/sysu.jpg",
    details:
      "Focusing on microelectronics science and engineering, his major courses include Analog Integrated Circuit Design, Digital Integrated Circuit Design (A), Semiconductor Physics (A+), and Artificial Intelligence and Hardware Acceleration (A+). He conducted research in the laboratories of Professors Meiqi Wang and Shasha Li in various fields, including hardware acceleration, FPGAs, intelligent robotics, and two-dimensional materials.",
  },
];

export default TIMELINE_ITEMS;
