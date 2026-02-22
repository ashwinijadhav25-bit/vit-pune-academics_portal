const academicData = {
    subjects: [
        {
            id: "ic2222",
            code: "IC2222",
            name: "Advanced Data Structures",
            faculty: "Dr. Kapil Mundada (Theory) / Dr. Sanika Patankar & Mrs. Kalpana Pardeshi (Lab)",
            relevance: "In the current scenario there is huge demand in the software industry for a skilled personnel. Data Structures is a basic fundamental course for any student who wishes to make a career in the field of Software industry. Almost every industry working in the software sector be it in the development, service, banking and finance, Data analysis and allied looks for an engineer who has basic programming and analysis skills. Data structures give the students the insights of the working of program and file handling.",
            credits: "4 (Theory: 2 Hrs/Week, Tut: 1 Hr/Week, Lab: 2 Hrs/Week)",
            prerequisites: "Basic understanding of C/C++ programming",
            objectives: [
                "To impart the basic concepts of data structures and algorithms.",
                "To understand concepts about searching and sorting techniques.",
                "To construct and implement various data structures and abstract data types including lists, stacks, queues, trees, and graphs.",
                "To make understand about writing algorithms and step by step approach in solving problems with the help of fundamental data structures.",
                "To emphasize the importance of data structures in developing and implementing efficient algorithms."
            ],
            sections: [
                {
                    title: "SECTION-1",
                    units: [
                        {
                            name: "Unit-1 : Introduction to DS Sorting and Searching Techniques [6 Hrs]",
                            topics: ["Types: Primitive, Non primitive, Linear, Nonlinear, Static, Dynamic Single and Multidimensional arrays", "Memory representation and indexing, operations on multidimensional arrays", "Time & Space Complexity Analysis", "Sorting: Selection, Bubble, Insertion, Merge, Quick, Heap sort techniques", "Searching: Linear and Binary Search algorithm"]
                        },
                        {
                            name: "Unit-2: Stack and Queue DS [4 Hrs]",
                            topics: ["Stack: representation using array", "Applications: Recursion, Validity of parentheses, Expression conversions and evaluations", "Queue: representation using array", "Types of queue", "Applications: Job Scheduling, Josephus problem"]
                        },
                        {
                            name: "Unit-3: Linked Lists and Its Applications [5 Hrs]",
                            topics: ["Singly Linked Lists, Doubly linked Lists, Circular linked lists", "Applications of Linked lists", "Stack & Queue using linked list", "Polynomial Manipulation using linked list"]
                        }
                    ]
                },
                {
                    title: "SECTION-2",
                    units: [
                        {
                            name: "Unit-4: Trees and Its Applications [6 Hrs]",
                            topics: ["Basic terminology, representation using array and linked list", "Tree Traversals: Recursive and Non recursive", "Construction of binary tree from traversals", "Binary Search trees (BST): Insertion, deletion", "Threaded Binary tree (TBT): Creation and traversals", "Expression Trees, Gaming Trees", "Advanced Trees: AVL tree, R-B tree, B tree and B+ tree"]
                        },
                        {
                            name: "Unit-5: Graphs [6 Hrs]",
                            topics: ["Terminology and representation using Adjacency Matrix and Adjacency Lists", "Traversals: BFS and DFS", "Connected graph, Detecting Cycle in graph", "Minimum Spanning tree: Prims and Kruskal’s Algorithm", "Shortest Path Algorithms, Union Find"]
                        },
                        {
                            name: "Unit-6: Hashing [3 Hrs]",
                            topics: ["Hashing techniques, Hash table, Hash functions", "Collision handling and resolution techniques", "Warshall’s Algorithm for Finding Transitive Closure"]
                        }
                    ]
                }
            ],
            tutorials: [
                "Sorting Techniques: Bucket, Heap, Merge sort, Shell Sort, Radix Sort.",
                "Searching Techniques: Ternary Search, Fibonacci Search.",
                "Problem solving using stack (Maze problem, Tower of Hanoi).",
                "Expression conversion like infix to prefix and postfix and vice versa.",
                "Priority Queues and Job Scheduling Algorithm.",
                "Generalized Linked Lists.",
                "Threaded Binary tree and Stack less Traversals using TBT.",
                "B and B+ Tree.",
                "Applications of Graph in Network problems.",
                "Design of Hashing Functions and Collision Resolution techniques.",
                "Cuckoo Hashing."
            ],
            practicals: [
                "Assignment based on Sorting and Searching.",
                "Assignment based on Stack Application (Expression conversion etc.)",
                "Assignment based on Queue Application (Job scheduling, resources allocation etc.)",
                "Assignment based on linked list.",
                "Assignment based on BST operations (Create, Insert, Delete and Traversals)",
                "Assignment based on various operations on Binary Tree",
                "Assignment based on AVL and R-B tree.",
                "Assignment based on DFS and BFS",
                "Assignment based on MST using Prim’s and Kruskals Algorithm.",
                "Assignment based on Finding shortest path in given Graph.",
                "Assignment based on Hashing."
            ],
            projects: [
                "Implementation of DFS Search algorithms for given application/s",
                "Implementation of BFS Search algorithms for given application/s",
                "Implementation of Dijkshetra’s shortest path finding algorithm for given application",
                "Implementation of A* shortest path algorithm for given application",
                "Development of a data base for the students of a class using concepts of Structures",
                "Development of Ticket booking system using concepts of Queue and Stack",
                "Implementation of Topological sort for given application",
                "Billing management system",
                "Student database creation using Linked list",
                "Expression tree",
                "Sudoku solver",
                "Dictionary using Tree",
                "Maze runner problem solver",
                "Calendar application using structures",
                "Solving Tower of Hanoi puzzle",
                "Calendar Application using File handling.",
                "Word Completion Using Tire.",
                "Bloom Filters.",
                "Scheduling Applications and Simulation.",
                "Different Gaming Application"
            ],
            assessment: [
                "Course Assessment: Total : 100 mks",
                "Lab Assignments : 10 marks (ISA, 100 marks converted to 10)",
                "Course Project : 20 marks (ESA, 100 marks converted to 20)",
                "Programming practical exam : 50 mks (ESA, 100 marks converted to 50)",
                "Viva : 20 mks (ESA, 100 marks converted to 20)"
            ]
        },
        {
            id: "ic2226",
            code: "IC2226",
            name: "Signal and Image Processing",
            faculty: "Dr. Jayant Kulkarni",
            relevance: "Signal and Image processing course is the basis of machine learning, deep learning, artificial intelligence, robotics, automation, IOT, Industry 4.0",
            credits: "4 (Theory: 2 Hrs/Week, Tut: 1 Hr/Week, Lab: 2 Hrs/Week)",
            prerequisites: "Mathematics, Mathematical Transforms, Linear Algebra",
            objectives: [
                "Upon completion of this course, students will be familiar with basic signal and image processing techniques for solving real problems.",
                "This course will provide understanding to design, implement, and analysis digital system utilizing the signal and image processing techniques"
            ],
            sections: [
                {
                    title: "SECTION-1: Signal Processing",
                    units: [
                        {
                            name: "Unit 1: Signals and Systems (5 Hrs)",
                            topics: [
                                "Signals – Continuous time and discrete time, time shift and time scale operations on signals, sampling, discrete time systems - memory-less systems, linear time invariant systems, causality, stability properties of linear time- invariant systems.",
                                "Convolution of discrete time sequences, properties of convolution."
                            ]
                        },
                        {
                            name: "Unit 2: Discrete Fourier Transform and Fast Fourier Transform (5 Hrs)",
                            topics: [
                                "DFT and IDFT: Fourier transform, Discrete Fourier Transform (DFT): DFT and IDFT, Properties of DFT, Circular convolution, linear convolution using DFT and IDFT",
                                "FFT and IFFT: Fast Fourier Transform (FFT and IFFT) – Radix 2 - DIT algorithm"
                            ]
                        },
                        {
                            name: "Unit 3: Filter Design (5 Hrs)",
                            topics: [
                                "FIR Filter Design: FIR filter design using windowing techniques. Low pass, High pass, Band Pass, Band stop filter design by windowing method",
                                "Analog Filter design and IIR Filter design: Analog filter design: Butterworth filters, Low pass Butterworth filter design. Digital IIR filter design: Bilinear transformation."
                            ]
                        }
                    ]
                },
                {
                    title: "SECTION-2: Image Processing",
                    units: [
                        {
                            name: "Unit 4: Digital Image Fundamentals (5 Hrs)",
                            topics: [
                                "Introduction to Digital Image, Digital Image Processing System, Sampling and Quantization, Pixel Operations, Distance measurement. Geometric Transformation on image",
                                "Image Transformation – 2 -D DFT, 2-D IFFT"
                            ]
                        },
                        {
                            name: "Unit 5: Image Enhancement and Restoration (4 Hrs)",
                            topics: [
                                "Histogram Processing, Histogram equalization.",
                                "Spatial Filtering, Smoothing and Sharpening Filters, Median Filter"
                            ]
                        },
                        {
                            name: "Unit 6: Image Segmentation (4 Hrs)",
                            topics: [
                                "Segmentation based on Discontinuities (point, Line, Edge)",
                                "Image Edge detection using Robert, Sobel, Previtt masks, Canny’s Edge Detector."
                            ]
                        }
                    ]
                }
            ],
            tutorials: [
                "Sampling theorem – compute and plot the continuous and discrete theorem. Change the sampling frequency and plot the signal on paper.",
                "Computation of time shift and time scale operations on discrete signals. Computation of convolution",
                "Computation of 1 -D DFT and IDFT - by formula and Computation of 1-D DFT and IDFT – by linear Transformations.",
                "Computation of FFT radix 2 – DIT and DIF algorithm. Compare the computational complexity in computing DFT and FFT",
                "Designing FIR Filter using windowing technique. Designing low pass IIR Filter using BZT method",
                "Computation of Geometric transforms on image – scale, rotate, reflect translate (considering 3*3 matrix)",
                "Computation of 2D convolution. Computation of 2 D – DFT and 2D IFFT"
            ],
            practicals: [
                "Plot of continuous time and discrete time sinusoidal signal – understanding the concept of Sampling Theorem. (ii) Time Shift and Time scale operations on Discrete signal. (iii) Linear Convolution",
                "To perform Fast Fourier transforms using radix 2 DIT, algorithms. Also IFFT",
                "FIR filter design by using windowing technique. (ii) IIR Filter Design by using Bilinear Transformations method.",
                "Formation of image from a 8*8 matrix, plotting negative image 8*8 matrix. (ii) Geometric operations on a image scale, rotate, reflect translate",
                "2D FFT of an image",
                "Convolution of kernel and images – Smoothening filter and sharpening filter"
            ],
            projects: [
                "Audio signal filtering",
                "Biomedical Signal analysis",
                "Frequency spectrum analysis",
                "Vibration Signal analysis",
                "Speech recognition",
                "Image filtering",
                "Image recognition",
                "Image Classification",
                "Object detection using image processing",
                "Image compression"
            ],
            seminars: [
                "Signal Processing Applications in sensing and measurement",
                "Signal Processing application in Robotics",
                "Signal Processing applications in Automation",
                "Signal Processing application in Industry",
                "Signal Processing application in Space technology",
                "Image Processing application in automation",
                "Image processing application in robotics",
                "Image processing application in Industry 4.0",
                "Image processing application in Consumer Electronics",
                "Signal processing application in consumer electronics"
            ],
            moocs: [
                "Signal Processing - https://nptel.ac.in/courses/117/102/117102060/",
                "Image Processing - https://nptel.ac.in/courses/117/105/117105135/"
            ],
            assessment: [
                "Course Assessment: Total : 100 mks",
                "End Semester Examination: 30 marks (ESA, 100 marks converted to 20)",
                "Course Project : 20 marks (ISA, 100 marks converted to 20)",
                "Lab Assignment : 10 mks (ISA, 100 marks converted to 10)",
                "Viva : 20 mks (ESA, 100 marks converted to 20)",
                "Course Seminar: 20 mks (ISA, 100 marks converted to 20)"
            ]
        },
        {
            id: "ic2228",
            code: "IC2228",
            name: "Industrial Automation",
            faculty: "Mr. Rajesh Pashikanti",
            relevance: "Industrial Automation is essential for modern manufacturing. It involves PLC, SCADA, HMI, and industrial protocols used in Industry 4.0 and smart factories.",
            credits: "4 (Theory: 2 Hrs/Week, Tut: 1 Hr/Week, Lab: 2 Hrs/Week)",
            prerequisites: "Fundamentals of Sensors and Transducers, digital electronics",
            objectives: [
                "To understand the working of electrical, hydraulic, pneumatic, mechanical, PLC, drives, HMI and control panel components.",
                "Develop electrical wiring diagrams, hydraulic, pneumatic circuits, PLC, SCADA, HMI programs for given application."
            ],
            sections: [
                {
                    title: "SECTION-1: Industrial Control and Fluid Power",
                    units: [
                        {
                            name: "Unit 1: Industrial Control Devices (5 Hrs)",
                            topics: [
                                "Switches: construction, working, application of toggle, slide, DIP, rotary, thumbwheel, selector, push button, micro, limit, emergency, process switches, symbols, specifications.",
                                "Relays: construction, working, terminologies and applications of Electro-mechanical relay, hermetically sealed relay, reed relay, solid-state relays and timing relay, specifications.",
                                "Contactors: construction, working, specifications and applications of contactors.",
                                "Motor control circuits: Development of electrical wiring diagram for starting, stopping, reversing, sequencing and interlocking for motors. Protection of motors: short circuit, over load protection, low / under voltage, phase reversal, over temperature protection."
                            ]
                        },
                        {
                            name: "Unit 2: Hydraulic Components (5 Hrs)",
                            topics: [
                                "Hydraulics: principle, block diagram, advantages, disadvantages, applications, hydraulic fluid desirable properties, Types of hydraulic oil and its selection.",
                                "Hydraulic components: hydraulic power pack, hydraulic pumps, actuators, filters, piping, heat exchangers valves and motors.",
                                "Hydraulic circuits: development of hydraulic circuits using standard symbols, hydraulic circuits like meter in, meter out, reciprocating, speed control, sequencing of cylinders, direction control, deceleration, regenerative circuit, etc. troubleshooting in hydraulic circuits. Introduction to circuit design."
                            ]
                        },
                        {
                            name: "Unit 3: Pneumatic Components (5 Hrs)",
                            topics: [
                                "Pneumatics: principle, block diagram, advantages, disadvantages, applications. Fluidic elements and its applications.",
                                "Pneumatic components: pneumatic power Supply, types of pneumatic relay, FRL unit, pneumatic actuator (cylinders and air motors), pneumatic valves.",
                                "Pneumatic circuits: development of pneumatic circuits using standard symbols, sequence diagram (step-displacement) for implementing pneumatic circuits, different pneumatic circuits like reciprocating, sequencing, block transfer, speed regulation, job sorting, electro-pneumatic circuits, etc.",
                                "Mechanical components: Springs and Gears"
                            ]
                        }
                    ]
                },
                {
                    title: "SECTION-2: Automation Controllers and HMI",
                    units: [
                        {
                            name: "Unit 4: Programmable Logic Controllers (5 Hrs)",
                            topics: [
                                "PLC Hardware: Types of Processes, Advantages, Architecture of PLC, Construction and signal processing of DI-DO-AI-AO Modules, working of PLC, Scan time, Source and sink Concepts, Wiring different field Devices to the PLC.",
                                "PLC Programming: Development of PLC Programming languages as per IEC 61131-3 like LD, IL, ST, FBD, SFC, addressing, Instructions such as Set-Reset, Latching, Timers and Counters, Advanced PLC Instructions such as Comparison, Data movement, Logical, Mathematical, Program flow control, BIN-BCD, PID, etc and their applications."
                            ]
                        },
                        {
                            name: "Unit 5: Motor, Drives and HMI (5 Hrs)",
                            topics: [
                                "Stepper motor: principle, types, terminologies, half-stepping and micro-stepping techniques, characteristics, specifications, applications.",
                                "Servomotors: construction, working, features, advantages, disadvantages, characteristics of AC and DC servomotor, comparison with stepper motor. AC and DC position and speed control. Synchros for position measurement, position control and error detector.",
                                "DC Micro motors: types, construction, working, characteristics and applications.",
                                "Drives: Need, Types, Selection criteria, Advantages and disadvantages of drives. Working and construction of VFD, Interfacing of VFD, servo drives to PLC.",
                                "HMI: Need, Advantages of using HMI, PLC-HMI interface, PLC Interface to Hydraulic/Pneumatic circuits."
                            ]
                        },
                        {
                            name: "Unit 6: SCADA and Control panels (5 Hrs)",
                            topics: [
                                "General definition and SCADA components. Need of SCADA system, application & benefits, PLCs Vs RTUs, RTU Block diagram, MTU communication interface, Types of SCADA System, Future trends, Internet based SCADA display system, Comparison of different SCADA packages. Trending, Historical data storage and Reporting, Alarm management. Programming techniques For: Creation of pages, Sequencing of pages, Creating graphics and Animation and development of application using SCADA System.",
                                "Control panels: Control Panel: Control panel basics, control room layout, Electric Power Systems, Instrument Power Requirements, Power Distribution, Control Room Lighting, Communication Systems, Control Panel Types, Flat face Panels, Breakfront Panels, Consoles, Comparison of Panel Types, Panel Layout, Control Panel Bid Specifications, Panel Inspections."
                            ]
                        }
                    ]
                }
            ],
            practicals: [
                "Implementation of logic circuits using switches.",
                "Implementation of relay logic electrical wiring for given application.",
                "Implementation of latching, sequencing and interlocking electrical wiring for given application using contactor.",
                "Implementation and testing of hydraulic circuit.",
                "Implementation and testing of pneumatic circuit.",
                "Testing of hydraulic logic circuit using H-simulator.",
                "Testing of pneumatic logic circuit using P-simulator.",
                "Develop and Simulate Ladder program for simple on-off, timer and counter applications.",
                "Develop and Simulate Instruction list, Structure Text programming for given process.",
                "Develop and Simulate SFC and FBD for given process.",
                "Develop and Simulate applications in PLC using advanced instructions.",
                "Interfacing PLC to hydraulic/Pneumatic circuits.",
                "Interfacing PLC to HMI, VFD/Inverter, Motion Control/Servo systems to PLC.",
                "Creating and Configuring a Project and tags in SCADA.",
                "Develop and simulate the level control loop using SCADA.",
                "Study of Synchro Transmitter Receiver.",
                "Implementation of various operational modes of stepper motor.",
                "Study the characteristics of Servo motor.",
                "Implementation of motor protection circuits.",
                "Demonstration of MCC / control panel components."
            ],
            tutorials: [
                "Develop logic circuits using switches / relays.",
                "Develop logic circuits using contactor.",
                "Design a Hydraulic circuit for given application.",
                "Design a Pneumatic circuit for given application.",
                "Develop a Ladder program for simple on-off, IL and ST applications.",
                "Develop a Ladder program using timers and counters.",
                "Develop PLC program using FBD and SFC for given applications.",
                "Develop PLC program using advanced instructions of LD for given applications."
            ],
            projects: [
                "Industrial Control Devices",
                "Hydraulics and Pneumatics",
                "Programmable Logic Controllers",
                "HMI and Drives",
                "SCADA and control panels"
            ],
            groups: [
                "Recent trends in PLC technology",
                "Communication protocols used in PLC",
                "Comparison of PLC Programming languages",
                "VFD verses Servo drives",
                "Special purpose motors",
                "Comparison of Control Panels",
                "HMI verses SCADA",
                "Control panel components",
                "Control panel layout",
                "PLC Hardware",
                "AC-DC Drives"
            ],
            assessment: [
                "End Semester Examination: 30 marks",
                "Course Project: 20 marks",
                "Lab Assignment: 10 marks",
                "Viva: 20 marks",
                "Group Discussion: 20 marks"
            ]
        },
        {
            id: "ic2236",
            code: "IC2236",
            name: "Design Thinking - 3",
            faculty: "Dr. Sanika Patankar",
            relevance: "To provide ecosystem for students and faculty for paper publication and patent filing.",
            credits: "1 (Tut: 1 Hr/Week)",
            prerequisites: "Design Thinking - 1 & 2",
            objectives: [
                "To provide ecosystem for students and faculty for paper publication and patent filing."
            ],
            sections: [
                {
                    title: "Topics and Contents",
                    units: [
                        {
                            name: "Syllabus Contents",
                            topics: [
                                "Structure of The paper",
                                "Journal List (Top 50 Journals)",
                                "Selection of the journal",
                                "Use of various online journal selection tools",
                                "Plagiarism checking",
                                "Improving contents of the paper",
                                "Patent drafting",
                                "Patent search",
                                "Filing of patent",
                                "Writing answers to reviewer questions",
                                "Modification in manuscript",
                                "Checking of publication draft"
                            ]
                        }
                    ]
                }
            ],
            outcomes: [
                "Understand the importance of doing Research",
                "Interpret and distinguish different fundamental terms related to Research",
                "Apply the methodology of doing research and mode of its publication",
                "Write a Research Paper based on project work",
                "Understand Intellectual property rights",
                "Use the concepts of Ethics in Research",
                "Understand the Entrepreneurship and Business Planning"
            ]
        },
        {
            id: "cs2221",
            code: "CS2221",
            name: "Internet of Things",
            faculty: "Mr. Pramod Kanjalkar",
            relevance: "The Internet of Things is transforming our physical world into a complex and dynamic system of connected devices on an unprecedented scale. Interne of Things is a system of interrelated computing and sensing devices and has the ability to transfer data over a network without requiring human-to-human or human-to-computer interaction. Advances in technology are making possible a more widespread adoption of IoT, from pill-shaped micro-cameras that can pinpoint thousands of images within the body, to smart sensors that can assess crop conditions on a farm, to the smart home devices that are becoming increasingly popular. IoT is highly relevant in this growing ecosystem of internet-enabled devices. IoT offers increasing opportunities to collect, exchange, analyse and interpret data in real-time. This robust access to data will result in opportunities to further enhance and improve operations. In a world which is moving towards an increasingly connected future, Internet of Things (IoT) is the next big thing. Right from our homes to our cars to our cities, everything is being connected and the technology of IoT is right in the middle of it.",
            credits: "4 (Theory: 2 Hrs/Week, Tut: 1 Hr/Week, Lab: 2 Hrs/Week)",
            prerequisites: "Students should have a basic Understanding of the Internet, Cloud, Networking Concepts and Sensors",
            objectives: [
                "Understand IoT Architecture and framework.",
                "Recognize and differentiate between the various use cases of different sensors, actuators, solenoid valve etc",
                "Learn about fundamental concepts of networking and protocols.",
                "Understand IoT Physical, Datalink and Higher layer Protocols.",
                "Apply theoretical knowledge for Cloud computing.",
                "Implement an IoT solution practically"
            ],
            sections: [
                {
                    title: "Syllabus Topics",
                    units: [
                        {
                            name: "Introduction to IoT (4 Hours)",
                            topics: [
                                "Physical Design of IOT, Logical Design of IOT, IOT Enabling Technologies, IOT Levels & Deployment Templates"
                            ]
                        },
                        {
                            name: "IOT Platform Design Methodology (4 Hours)",
                            topics: [
                                "IoT Design Methodology Steps, Home Automation Case Study, Smart Cities, Health Care, Agriculture"
                            ]
                        },
                        {
                            name: "IoT Devices (6 Hours)",
                            topics: [
                                "IoT System Design Cycle, Sensors - Terminologies, Calibration, Types, Specification, Use",
                                "Actuators - Types and Use, Prototype Development Platform - Arduino / Raspberry pi / Node MCU, Interface with Embedded System."
                            ]
                        },
                        {
                            name: "Introduction to Wireless Sensor Network (4 Hours)",
                            topics: [
                                "Sensor Node, Smart Sensor Network, Wireless Sensor Network, RFID - Principles and Components, Node MCU"
                            ]
                        },
                        {
                            name: "Connectivity Technologies (8 Hours)",
                            topics: [
                                "Network Configuration in IoT, IoT Stack and Web Stack, IEEE 802.15.4 Standard, Zigbee, Bluetooth, MQTT",
                                "Cloud Architecture and Types, Cloud Service Providers"
                            ]
                        },
                        {
                            name: "Case Studies (Any Two from following List to be covered) (4 Hours)",
                            topics: [
                                "Smart lighting, Home Intrusion Detection, Smart Parking, Weather Monitoring System, Weather Report Bot, Air Pollution Monitoring, Forest fire Detection, Smart Irrigation, IoT Printer",
                                "IoT in Manufacturing Industry, IoT in Process Industry, IoT in Quality, Control Applications in Industry, IoT in Material Handling System in Industry, IoT in Automobile Industry, Navigation System, Connected Vehicles, Industry 4.0"
                            ]
                        }
                    ]
                }
            ],
            practicals: [
                "Setting up Arduino / Raspberry Pi / Node MCU ESP8266 : Basic handling, programming",
                "LED Interfacing",
                "Sensor interface to Node MCU/Arduino / Raspberry Pi Temperature measurement using LM35",
                "Actuator interface to Node MCU /Arduino / Raspberry Pi Traffic Signal Control",
                "Node MCU /Arduino / Raspberry Pi wireless communication Raspberry Pi as a web server",
                "Node MCU/Arduino / Raspberry Pi Cloud interfacing and programming like Thingspeak Email alert using SMTP protocol",
                "Sensor data acquisition on Mobile (Mobile APP) / Developing Application (WEB APP) with Django Text transfer using MQTT protocol",
                "Home Automation using Cisco Packet Tracer"
            ],
            projects: [
                "Smart Agriculture System",
                "Weather Reporting System",
                "Home Automation System",
                "Face Recognition Bot",
                "Smart Garage Door",
                "Smart Alarm Clock",
                "Air Pollution Monitoring System",
                "Smart Parking System",
                "Smart Traffic Management System",
                "Smart Cradle System",
                "Smart Gas Leakage Detector Bot",
                "Streetlight Monitoring System",
                "Smart Anti-Theft System",
                "Liquid Level Monitoring System",
                "Night Patrol Robot",
                "Health Monitoring System",
                "Smart Irrigation System",
                "Flood Detection System",
                "Mining Worker Safety Helmet",
                "Smart Energy Grid"
            ],
            assessment: [
                "Written ESE: 30",
                "Course Project: 20",
                "Laboratory Work: 10",
                "Group Discussion: 20",
                "CVV: 20"
            ]
        },
        {
            id: "mm1405",
            code: "MM1405",
            name: "Healthcare Analytics",
            faculty: "Dr. Manisha Mhetre",
            relevance: "Healthcare analytics uses data to improve patient outcomes and operational efficiency in the medical field.",
            credits: "3 (Theory: 2 Hrs/Week, Tut: 1 Hr/Week)",
            prerequisites: "Basic Data Analytics",
            objectives: [
                "Understand the role of data in healthcare",
                "Learn clinical decision support systems",
                "Explore healthcare informatics and EHR"
            ],
            sections: [
                {
                    title: "Curriculum Data",
                    units: [
                        {
                            name: "Syllabus Topics",
                            topics: [
                                "Introduction to Health Informatics",
                                "Electronic Health Records (EHR)",
                                "Clinical Decision Support Systems",
                                "Predictive Modeling in Healthcare",
                                "Data Visualization for Medical Data",
                                "Ethical and Legal Issues in Healthcare Data"
                            ]
                        }
                    ]
                }
            ]
        },
        {
            id: "hs2004",
            code: "HS2004",
            name: "Reasoning and Aptitude Development - 4",
            faculty: "Mrs. Kalpana Pardeshi",
            relevance: "Enhance cognitive abilities and problem-solving skills for competitive exams and professional roles.",
            credits: "1 (Theory: 1 Hr/Week)",
            objectives: [
                "Develop mathematical and logical reasoning",
                "Improve analytical and critical thinking skills"
            ],
            sections: [
                {
                    title: "Curriculum Data",
                    units: [
                        {
                            name: "Syllabus Topics",
                            topics: [
                                "Number Series and Patterns",
                                "Alphanumeric Series",
                                "Coding and Decoding Techniques",
                                "Syllogism and Categorical Propositions"
                            ]
                        }
                    ]
                }
            ]
        },
        {
            id: "hs2003",
            code: "HS2003",
            name: "From Campus to Corporate - 2",
            faculty: "Mr. Rajesh Pashikanti",
            relevance: "Preparing students for the transition from academic life to a professional corporate environment.",
            credits: "2 (Theory: 2 Hrs/Week)",
            objectives: [
                "Understand corporate culture and etiquette",
                "Develop professional communication and presentation skills"
            ],
            sections: [
                {
                    title: "Curriculum Data",
                    units: [
                        {
                            name: "Syllabus Topics",
                            topics: [
                                "Organizational Structure and Culture",
                                "Professional Communication and Email Etiquette",
                                "Business Writing and Documentation",
                                "Advanced Presentation and Visual Aid Skills"
                            ]
                        }
                    ]
                }
            ]
        }
    ],
    timetable: [
        /* Monday */
        { day: "Monday", start: "09:00", end: "10:00", subject: "ADS (Theory) - KGM", faculty: "Dr. Kapil Mundada", room: "C304", type: "Lecture" },
        { day: "Monday", start: "10:00", end: "12:00", subject: "ADS Lab B1 - SSP", faculty: "Dr. Sanika Patankar", room: "C314", type: "Practical" },
        { day: "Monday", start: "10:00", end: "12:00", subject: "SIP Lab B2 - JVK", faculty: "Dr. Jayant Kulkarni", room: "C305", type: "Practical" },
        { day: "Monday", start: "12:00", end: "13:00", subject: "DT-2 Tutorial B2 - SSP", faculty: "Dr. Sanika Patankar", room: "--", type: "Tutorial" },

        /* Tuesday */
        { day: "Tuesday", start: "09:00", end: "10:00", subject: "ADS (Theory) - KGM", faculty: "Dr. Kapil Mundada", room: "C304", type: "Lecture" },
        { day: "Tuesday", start: "10:00", end: "12:00", subject: "SIP Lab B1 - JVK", faculty: "Dr. Jayant Kulkarni", room: "C305", type: "Practical" },
        { day: "Tuesday", start: "10:00", end: "12:00", subject: "IA Lab B2 - RP", faculty: "Mr. Rajesh Pashikanti", room: "C306", type: "Practical" },
        { day: "Tuesday", start: "13:00", end: "14:00", subject: "RAD-4 (Theory) - KLP", faculty: "Mrs. Kalpana Pardeshi", room: "--", type: "Lecture" },
        { day: "Tuesday", start: "15:00", end: "17:00", subject: "HA (Theory) - MRM", faculty: "Dr. Manisha Mhetre", room: "C301", type: "Lecture" },

        /* Wednesday */
        { day: "Wednesday", start: "08:00", end: "09:00", subject: "IA (Theory) - RP", faculty: "Mr. Rajesh Pashikanti", room: "C304", type: "Lecture" },
        { day: "Wednesday", start: "09:00", end: "10:00", subject: "SIP (Theory) - JVK", faculty: "Dr. Jayant Kulkarni", room: "C304", type: "Lecture" },
        { day: "Wednesday", start: "11:00", end: "12:00", subject: "IOT (Theory) - PMK", faculty: "Mr. Pramod Kanjalkar", room: "C304", type: "Lecture" },
        { day: "Wednesday", start: "12:00", end: "14:00", subject: "IOT Lab B2 - PMK", faculty: "Mr. Pramod Kanjalkar", room: "C305", type: "Practical" },

        /* Thursday */
        { day: "Thursday", start: "08:00", end: "09:00", subject: "IA (Theory) - RP", faculty: "Mr. Rajesh Pashikanti", room: "C304", type: "Lecture" },
        { day: "Thursday", start: "09:00", end: "10:00", subject: "SIP (Theory) - JVK", faculty: "Dr. Jayant Kulkarni", room: "C304", type: "Lecture" },
        { day: "Thursday", start: "11:00", end: "12:00", subject: "IOT (Theory) - PMK", faculty: "Mr. Pramod Kanjalkar", room: "C304", type: "Lecture" },
        { day: "Thursday", start: "14:00", end: "15:00", subject: "HA Tutorial B1 - MRM", faculty: "Dr. Manisha Mhetre", room: "C314", type: "Tutorial" },
        { day: "Thursday", start: "15:00", end: "16:00", subject: "HA Tutorial B2 - MRM", faculty: "Dr. Manisha Mhetre", room: "C314", type: "Tutorial" },
        { day: "Thursday", start: "16:00", end: "17:00", subject: "HA Tutorial B3 - MRM", faculty: "Dr. Manisha Mhetre", room: "C314", type: "Tutorial" },

        /* Friday */
        { day: "Friday", start: "08:00", end: "10:00", subject: "ADS Lab B2 - KLP", faculty: "Mrs. Kalpana Pardeshi", room: "C305", type: "Practical" },
        { day: "Friday", start: "08:00", end: "10:00", subject: "IA Lab B1 - RP", faculty: "Mr. Rajesh Pashikanti", room: "C306", type: "Practical" },
        { day: "Friday", start: "10:00", end: "12:00", subject: "IOT Lab B1 - PMK", faculty: "Mr. Pramod Kanjalkar", room: "C306", type: "Practical" },
        { day: "Friday", start: "12:00", end: "13:00", subject: "RAD (Theory) - KLP", faculty: "Mrs. Kalpana Pardeshi", room: "--", type: "Lecture" },

        /* Saturday */
        { day: "Saturday", start: "14:00", end: "16:00", subject: "FCTC-2 (Theory) - RP", faculty: "Mr. Rajesh Pashikanti", room: "--", type: "Lecture" }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const navItems = document.querySelectorAll('.nav-item');
    const tabs = document.querySelectorAll('.tab-content');
    const pageTitle = document.getElementById('page-title');
    const timeDisplay = document.getElementById('current-datetime');

    const timetableDaySelector = document.getElementById('timetable-day-selector');
    const timetableTypeSelector = document.getElementById('timetable-type-selector');
    const timetableList = document.getElementById('timetable-list');

    const subjectGridView = document.getElementById('subject-grid-view');
    const subjectDetailView = document.getElementById('subject-detail-view');
    const backToSubjectsBtn = document.getElementById('back-to-subjects-btn');
    const subjectInfoPanel = document.getElementById('subject-info-panel');

    const widgetSubject = document.getElementById('widget-subject');
    const widgetTime = document.getElementById('widget-time');
    const currentSubjectDisplay = document.getElementById('current-subject-display');
    const currentTimeSlot = document.getElementById('current-time-slot');
    const currentLocationDisplay = document.getElementById('current-location-display');

    // --- State Management ---
    let activeDay = "Monday";
    let activeType = "all";

    // --- Navigation Logic ---
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetTab = item.dataset.tab;

            navItems.forEach(btn => btn.classList.remove('active'));
            item.classList.add('active');

            tabs.forEach(tab => {
                tab.classList.remove('active');
                if (tab.id === `tab-${targetTab}`) tab.classList.add('active');
            });

            pageTitle.textContent = targetTab.charAt(0).toUpperCase() + targetTab.slice(1);

            // If navigating back to subjects tab, show the grid view by default
            if (targetTab === 'subjects') {
                subjectDetailView.style.display = 'none';
                subjectGridView.style.display = 'grid';
            }
        });
    });

    // --- Timetable Logic ---
    function renderTimetable() {
        let filtered = academicData.timetable.filter(item => item.day === activeDay);
        if (activeType !== "all") {
            filtered = filtered.filter(item => item.type === activeType);
        }

        if (filtered.length === 0) {
            timetableList.innerHTML = '<div class="card"><p>No classes scheduled.</p></div>';
            return;
        }

        // Sort by time
        filtered.sort((a, b) => a.start.localeCompare(b.start));

        timetableList.innerHTML = filtered.map(item => `
            <div class="card tt-item">
                <div class="tt-time">${item.start} - ${item.end}</div>
                <div class="tt-subject">
                    <h4>${item.subject}</h4>
                    <div class="tt-meta">
                        <span>${item.faculty}</span>
                        ${item.room ? `<span>•</span> <span>${item.room}</span>` : ''}
                    </div>
                </div>
                <div class="tt-type type-${item.type.toLowerCase()}">${item.type}</div>
            </div>
        `).join('');
    }

    timetableDaySelector.addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-btn')) {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            activeDay = e.target.dataset.day;
            renderTimetable();
        }
    });

    timetableTypeSelector.addEventListener('click', (e) => {
        if (e.target.classList.contains('type-btn')) {
            document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            activeType = e.target.dataset.type;
            renderTimetable();
        }
    });

    // --- Subject System ---
    function renderSubjects() {
        subjectGridView.innerHTML = academicData.subjects.map(sub => `
            <div class="subject-card-item" data-id="${sub.id}">
                <h4>${sub.name}</h4>
                <span class="code">${sub.code}</span>
                <div class="card-footer">
                    <span style="color: var(--text-muted); font-size: 0.9rem;" title="${sub.faculty}">${sub.faculty.split(' ')[0]} ${sub.faculty.split(' ')[1]}...</span>
                    <span class="credits" title="${sub.credits}">${sub.credits.split(' ')[0]} Credits</span>
                </div>
            </div>
        `).join('');
    }

    function showSubjectDetails(id) {
        const sub = academicData.subjects.find(s => s.id === id);
        if (!sub) return;

        let sectionsHTML = '';
        if (sub.sections) {
            sectionsHTML = sub.sections.map(sec => `
                <div class="info-section">
                    <h4 class="section-badge">${sec.title}</h4>
                    <div class="unit-grid">
                        ${sec.units.map(unit => `
                            <div class="unit-card">
                                <h5>${unit.name}</h5>
                                <ul>
                                    ${unit.topics.map(t => `<li>${t}</li>`).join('')}
                                </ul>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `).join('');
        }

        subjectInfoPanel.innerHTML = `
            <div class="subject-info-content">
                <div class="subject-header">
                    <h2>${sub.name} <small>(${sub.code})</small></h2>
                    <p class="relevance-text">${sub.relevance}</p>
                    <div class="meta-pills">
                        <span class="pill">Credits: ${sub.credits}</span>
                        <span class="pill">Faculty: ${sub.faculty}</span>
                    </div>
                </div>

                <div class="info-section">
                    <h4 class="section-badge" style="margin-bottom: 1rem;">Course Objectives</h4>
                    <div class="objectives-grid">
                        ${sub.objectives.map((o, index) => `
                            <div class="objective-card">
                                <div class="objective-icon">${String(index + 1).padStart(2, '0')}</div>
                                <div class="objective-text">${o}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                ${sectionsHTML}

                ${(sub.tutorials || sub.practicals || sub.projects || sub.seminars || sub.groups || sub.assessment || sub.outcomes || sub.moocs) ? `
                <div class="masonry-grid">
                    ${sub.tutorials ? `
                    <div class="content-card">
                        <h4>Tutorials</h4>
                        <ul>
                            ${sub.tutorials.map(t => `<li>${t}</li>`).join('')}
                        </ul>
                    </div>
                    ` : ''}

                    ${sub.practicals ? `
                    <div class="content-card">
                        <h4>Practicals</h4>
                        <ul>
                            ${sub.practicals.map(p => `<li>${p}</li>`).join('')}
                        </ul>
                    </div>
                    ` : ''}

                    ${sub.projects ? `
                    <div class="content-card">
                        <h4>Projects</h4>
                        <ul>
                            ${sub.projects.map(pj => `<li>${pj}</li>`).join('')}
                        </ul>
                    </div>
                    ` : ''}

                    ${sub.seminars ? `
                    <div class="content-card">
                        <h4>Course Seminar Topics</h4>
                        <ul>
                            ${sub.seminars.map(s => `<li>${s}</li>`).join('')}
                        </ul>
                    </div>
                    ` : ''}

                    ${sub.groups ? `
                    <div class="content-card">
                        <h4>Group Discussion Topics</h4>
                        <ul>
                            ${sub.groups.map(g => `<li>${g}</li>`).join('')}
                        </ul>
                    </div>
                    ` : ''}

                    ${sub.assessment ? `
                    <div class="content-card">
                        <h4>Assessment Scheme</h4>
                        <ul>
                            ${sub.assessment.map(a => `<li>${a}</li>`).join('')}
                        </ul>
                    </div>
                    ` : ''}

                    ${sub.outcomes ? `
                    <div class="content-card">
                        <h4>Course Outcomes</h4>
                        <ul>
                            ${sub.outcomes.map(o => `<li>${o}</li>`).join('')}
                        </ul>
                    </div>
                    ` : ''}

                    ${sub.moocs ? `
                    <div class="content-card">
                        <h4>MOOCs Resources</h4>
                        <ul>
                            ${sub.moocs.map(m => {
            const parts = m.split(' - ');
            const label = parts[0];
            const link = parts[1];
            return `<li><a href="${link}" target="_blank" style="color: var(--accent-blue); text-decoration: none;">${label}</a></li>`;
        }).join('')}
                        </ul>
                    </div>
                    ` : ''}
                </div>
                ` : ''}
            </div>
        `;

        subjectGridView.style.display = 'none';
        subjectDetailView.style.display = 'block';
    }

    subjectGridView.addEventListener('click', (e) => {
        const card = e.target.closest('.subject-card-item');
        if (card) {
            showSubjectDetails(card.dataset.id);
        }
    });

    if (backToSubjectsBtn) {
        backToSubjectsBtn.addEventListener('click', () => {
            subjectDetailView.style.display = 'none';
            subjectGridView.style.display = 'grid';
        });
    }

    // --- Real-time Logic ---
    function updateClock() {
        const now = new Date();
        timeDisplay.textContent = now.toLocaleDateString(undefined, {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        const currentDay = now.toLocaleDateString('en-US', { weekday: 'long' });
        const currentTime = now.getHours().toString().padStart(2, '0') + ":" + now.getMinutes().toString().padStart(2, '0');

        const daySchedule = academicData.timetable.filter(i => i.day === currentDay);

        let currentClass = null;
        let nextClass = null;

        daySchedule.forEach(item => {
            if (currentTime >= item.start && currentTime < item.end) {
                currentClass = item;
            } else if (item.start > currentTime && (!nextClass || item.start < nextClass.start)) {
                nextClass = item;
            }
        });

        if (currentClass) {
            currentSubjectDisplay.textContent = currentClass.subject;
            currentTimeSlot.textContent = `${currentClass.start} - ${currentClass.end}`;
            currentLocationDisplay.textContent = `${currentClass.room || 'TBD'} • ${currentClass.faculty}`;
        } else {
            currentSubjectDisplay.textContent = "No Ongoing Class";
            currentTimeSlot.textContent = "Free Time";
            currentLocationDisplay.textContent = "--";
        }

        if (nextClass) {
            widgetSubject.textContent = nextClass.subject;
            widgetTime.textContent = nextClass.start;
        } else {
            widgetSubject.textContent = "No more classes today";
            widgetTime.textContent = "--:--";
        }
    }

    renderTimetable();
    renderSubjects();
    updateClock();
    setInterval(updateClock, 60000);
});
