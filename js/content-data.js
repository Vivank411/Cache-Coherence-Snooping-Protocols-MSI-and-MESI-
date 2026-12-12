/**
 * Academic content data for all Virtual Labs sections.
 * Source: Cache_Coherence_Virtual_Lab_Content.md
 */
(function (global) {
  const VLab = (global.VLab = global.VLab || {});

  VLab.CONTENT = {
    meta: {
      discipline: 'Computer Science and Engineering',
      lab: 'Computer Organization and Architecture Virtual Laboratory',
      experimentTitle: 'Cache Coherence: Snooping Protocols (MSI and MESI)',
      repositoryUrl: 'https://github.com/Vivank411/Cache-Coherence-Snooping-Protocols-MSI-and-MESI-',
    },

    aim: {
      title: 'Cache Coherence: Snooping Protocols (MSI and MESI)',
      paragraphs: [
        'To study and understand cache coherence in shared-memory multiprocessor systems using snooping-based write-invalidate protocols, particularly MSI (Modified, Shared, Invalid) and MESI (Modified, Exclusive, Shared, Invalid).',
        'The experiment aims to simulate cache read and write operations performed by multiple processors, observe cache-state transitions, understand bus transactions and invalidation mechanisms, and compare the performance characteristics of MSI and MESI protocols.',
      ],
      objectives: [
        'Understand the need for cache coherence in shared-memory multiprocessor systems.',
        'Explain the working principles of snooping-based cache-coherence protocols.',
        'Identify and explain the MSI and MESI cache states.',
        'Observe state transitions during processor read and write operations.',
        'Understand BusRd, BusRdX and BusUpgr transactions.',
        'Study cache invalidation and dirty-data write-back.',
        'Explain the role of the Exclusive state in MESI.',
        'Compare MSI and MESI in terms of bus transactions and coherence overhead.',
      ],
      expectedOutcome:
        'Students will be able to explain and simulate cache-coherence operations in a multiprocessor environment and identify the differences between MSI and MESI protocols.',
    },

    procedure: [
      {
        step: 1,
        title: 'Initialize the virtual laboratory',
        detail:
          'Open the Cache Coherence Virtual Lab and navigate to the Simulation section. Familiarize yourself with the processor units, private caches, shared bus and main memory.',
      },
      {
        step: 2,
        title: 'Select the coherence protocol',
        detail:
          'Select MSI or MESI from the protocol selection control. Observe the available cache states and understand their meanings.',
      },
      {
        step: 3,
        title: 'Configure the processor environment',
        detail:
          'Configure the number of processors, initially using two processors, P0 and P1. Select a memory address, such as X, and initialize its value in main memory.',
      },
      {
        step: 4,
        title: 'Perform a read operation',
        detail:
          'Select P0 and perform a Read operation on address X. Observe the generated BusRd transaction and resulting cache state. Repeat the read operation using P1 and observe how the cache states change.',
      },
      {
        step: 5,
        title: 'Perform a write operation',
        detail:
          'Select one processor and perform a Write operation on X. Observe whether BusRdX or BusUpgr is generated. Check whether other processors\' cached copies are invalidated.',
      },
      {
        step: 6,
        title: 'Observe snooping behaviour',
        detail:
          'Monitor how other cache controllers respond to bus transactions. Observe changes in cache states and any dirty-data transfers.',
      },
      {
        step: 7,
        title: 'Perform the MESI experiment',
        detail:
          'Repeat the same read and write operations using MESI. Pay particular attention to the Exclusive state and the silent E-to-M transition.',
      },
      {
        step: 8,
        title: 'Compare both protocols',
        detail:
          'Run identical processor-operation sequences under MSI and MESI. Compare bus transactions, cache-state transitions, cache hits and misses, and write-back activity.',
      },
      {
        step: 9,
        title: 'Record observations',
        detail:
          'Record the cache states and bus activities after each operation. Use the generated simulation log to prepare the observation table.',
      },
      {
        step: 10,
        title: 'Analyze and conclude',
        detail:
          'Analyze the differences between MSI and MESI and explain how the Exclusive state can reduce unnecessary bus traffic.',
      },
    ],

    pretest: {
      title: 'Pretest',
      purpose:
        'Evaluate students\' understanding of cache memory, multiprocessor systems and cache-coherence fundamentals before performing the experiment.',
      questions: [
        {
          id: 'pre-q1',
          question: 'What is the primary purpose of cache memory?',
          options: {
            A: 'Increase processor clock speed',
            B: 'Reduce average memory access time',
            C: 'Replace main memory',
            D: 'Increase storage capacity',
          },
          correct: 'B',
          explanation: 'Cache stores frequently accessed information to reduce memory access latency.',
        },
        {
          id: 'pre-q2',
          question: 'What problem does cache coherence address?',
          options: {
            A: 'CPU overheating',
            B: 'Inconsistent copies of shared data',
            C: 'Disk fragmentation',
            D: 'Instruction decoding',
          },
          correct: 'B',
          explanation: 'Cache coherence ensures consistent values across multiple processor caches.',
        },
        {
          id: 'pre-q3',
          question: 'What does snooping mean in cache-coherence protocols?',
          options: {
            A: 'Monitoring shared bus transactions',
            B: 'Deleting cache entries randomly',
            C: 'Increasing memory capacity',
            D: 'Scheduling CPU instructions',
          },
          correct: 'A',
          explanation: 'Cache controllers monitor bus transactions and react to relevant requests.',
        },
        {
          id: 'pre-q4',
          question: 'How many states are present in MSI?',
          options: {
            A: 'Two',
            B: 'Three',
            C: 'Four',
            D: 'Five',
          },
          correct: 'B',
          explanation: 'MSI has Modified, Shared and Invalid states.',
        },
        {
          id: 'pre-q5',
          question: 'What is the additional state introduced in MESI?',
          options: {
            A: 'Dirty',
            B: 'Pending',
            C: 'Exclusive',
            D: 'Reserved',
          },
          correct: 'C',
          explanation: 'MESI adds Exclusive to the three MSI states.',
        },
        {
          id: 'pre-q6',
          question: 'Which MSI state represents a dirty cache line?',
          options: {
            A: 'Invalid',
            B: 'Shared',
            C: 'Modified',
            D: 'Exclusive',
          },
          correct: 'C',
          explanation: 'Modified represents a valid dirty copy.',
        },
        {
          id: 'pre-q7',
          question: 'What does BusRd represent?',
          options: {
            A: 'Write request',
            B: 'Read request',
            C: 'Cache reset',
            D: 'Memory deletion',
          },
          correct: 'B',
          explanation: 'BusRd requests a cache block for reading.',
        },
        {
          id: 'pre-q8',
          question: 'What is the purpose of BusRdX?',
          options: {
            A: 'Request exclusive ownership for writing',
            B: 'Read-only access',
            C: 'Reset all caches',
            D: 'Refresh the processor',
          },
          correct: 'A',
          explanation: 'BusRdX obtains a block with exclusive write permission.',
        },
        {
          id: 'pre-q9',
          question: 'What happens when a processor writes to a Shared MSI block?',
          options: {
            A: 'It remains Shared',
            B: 'It becomes Invalid',
            C: 'It issues BusUpgr and becomes Modified',
            D: 'It becomes Exclusive',
          },
          correct: 'C',
          explanation: 'A Shared cache must invalidate other copies before modifying the block.',
        },
        {
          id: 'pre-q10',
          question: 'What is the main advantage of MESI over MSI?',
          options: {
            A: 'It removes main memory',
            B: 'It eliminates all bus transactions',
            C: 'It can avoid an upgrade transaction through E-to-M',
            D: 'It requires no cache memory',
          },
          correct: 'C',
          explanation: 'An Exclusive clean line can transition to Modified silently.',
        },
      ],
    },

    posttest: {
      title: 'Posttest',
      purpose: 'Assess students\' understanding after completing the simulation.',
      questions: [
        {
          id: 'post-q1',
          question: 'In MESI, P0 reads X when no other cache contains it. What state does P0 enter?',
          options: {
            A: 'Modified',
            B: 'Shared',
            C: 'Exclusive',
            D: 'Invalid',
          },
          correct: 'C',
          explanation: 'The block is clean and exclusively cached, so P0 enters E.',
        },
        {
          id: 'post-q2',
          question: 'P0 holds a cache line in Exclusive state and writes to it. What happens?',
          options: {
            A: 'BusRd is issued',
            B: 'BusUpgr is issued',
            C: 'It changes silently to Modified',
            D: 'It becomes Shared',
          },
          correct: 'C',
          explanation: 'E-to-M is a local transition and needs no bus transaction.',
        },
        {
          id: 'post-q3',
          question: 'What happens when P1 reads a block held in Modified state by P0?',
          options: {
            A: 'P0 remains M',
            B: 'P0 downgrades to S and supplies dirty data',
            C: 'P0 becomes E',
            D: 'P1 remains I',
          },
          correct: 'B',
          explanation: 'The dirty owner intervenes and both caches hold clean shared copies after the modeled transfer.',
        },
        {
          id: 'post-q4',
          question: 'Why is BusUpgr needed in MSI?',
          options: {
            A: 'To obtain read permission',
            B: 'To invalidate other shared copies before writing',
            C: 'To reset main memory',
            D: 'To convert I to S',
          },
          correct: 'B',
          explanation: 'The requester already holds the block but needs exclusive write ownership.',
        },
        {
          id: 'post-q5',
          question: 'When can a MESI cache enter Exclusive state after a read?',
          options: {
            A: 'When another cache has M',
            B: 'When no other cache holds a valid copy',
            C: 'When all caches are Shared',
            D: 'Whenever a write occurs',
          },
          correct: 'B',
          explanation: 'The requester must establish that no other cache has a valid copy.',
        },
        {
          id: 'post-q6',
          question: 'Which state indicates a clean copy that may be shared?',
          options: {
            A: 'Modified',
            B: 'Exclusive',
            C: 'Shared',
            D: 'Invalid',
          },
          correct: 'C',
          explanation: 'Shared is a clean potentially replicated state.',
        },
        {
          id: 'post-q7',
          question: 'What is the result of a BusRdX snooped by another cache holding S?',
          options: {
            A: 'It remains S',
            B: 'It becomes M',
            C: 'It becomes I',
            D: 'It becomes E',
          },
          correct: 'C',
          explanation: 'BusRdX invalidates other cached copies.',
        },
        {
          id: 'post-q8',
          question: 'Which protocol introduces the Exclusive state?',
          options: {
            A: 'MSI',
            B: 'MESI',
            C: 'Neither',
            D: 'Both',
          },
          correct: 'B',
          explanation: 'MESI extends MSI with Exclusive.',
        },
        {
          id: 'post-q9',
          question: 'What is the primary purpose of cache invalidation?',
          options: {
            A: 'Increase cache capacity',
            B: 'Prevent stale cached copies from being used',
            C: 'Increase memory size',
            D: 'Reduce processor count',
          },
          correct: 'B',
          explanation: 'Invalidation removes permission to use outdated copies.',
        },
        {
          id: 'post-q10',
          question: 'Why should MSI and MESI comparisons use identical instruction sequences?',
          options: {
            A: 'To improve graphics',
            B: 'To ensure a fair comparison of protocol behaviour',
            C: 'To increase memory capacity',
            D: 'To remove cache misses',
          },
          correct: 'B',
          explanation: 'Identical workloads allow differences to be attributed to protocol behaviour.',
        },
      ],
    },

    references: {
      items: [
        {
          citation: 'NPTEL, Introduction to Cache Coherence Protocols, Lecture 17.',
          url: 'https://archive.nptel.ac.in/content/storage2/courses/106104024/lecture17/17_4.htm',
        },
        {
          citation: 'NPTEL, Cache Coherence Protocols, Lecture 12.',
          url: 'https://archive.nptel.ac.in/content/storage2/courses/106104025/lecture12/12_7.htm',
        },
        {
          citation: 'Australian National University, Cache Coherence, COMP4300 lecture material.',
          url: 'https://comp.anu.edu.au/courses/comp4300/assets/lectures/Lecture_cache_coherence_I_4up.pdf',
        },
        {
          citation: 'IEEE Standards Association, IEEE 1596-1992: Standard for Scalable Coherent Interface (SCI).',
          url: 'https://standards.ieee.org/ieee/1596/2313/',
        },
        {
          citation: 'Hennessy, J. L., and Patterson, D. A., Computer Architecture: A Quantitative Approach. Morgan Kaufmann.',
          url: null,
        },
        {
          citation: 'Stallings, W., Computer Organization and Architecture: Designing for Performance. Pearson.',
          url: null,
        },
        {
          citation: 'Project repository: Cache Coherence: Snooping Protocols (MSI and MESI).',
          url: 'https://github.com/Vivank411/Cache-Coherence-Snooping-Protocols-MSI-and-MESI-',
        },
      ],
      standardsNote:
        'IEEE 1596 is a related historical multiprocessor coherence standard, not a specification of the MSI/MESI state machines. Do not attribute the MSI/MESI state tables to IEEE 1596, and do not claim that a BIS standard specifies these state machines unless an applicable BIS document is independently verified. Academic computer-architecture references above support the protocol descriptions.',
    },

    contributors: {
      developer: {
        name: 'Vivank Tyagi and Sant Saran Vuppuluri',
        department: 'Electrical Engineering',
        institute: 'Dayalbagh Educational Institute, Agra',
      },
      development: {
        experiment: 'Cache Coherence: Snooping Protocols (MSI and MESI)',
        repository: 'https://github.com/Vivank411/Cache-Coherence-Snooping-Protocols-MSI-and-MESI-',
        stack: 'HTML5, CSS3, Vanilla JavaScript, SVG Technical Diagrams',
      },
      sme: {
        name: 'Dr. V Prem Prakash',
        department: '',
        designation: 'Subject Matter Expert',
      },
    },
  };
})(window);
