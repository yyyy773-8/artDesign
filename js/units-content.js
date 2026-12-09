// js/units-content.js — контент 15 юнитов на основе оглавления учебника

const UNIT_CONTENT = {
  1: {
    id: 1,
    title: 'Describing Shapes',
    subtitle: 'Reading context: Memo',
    task1: {
      title: 'Reading',
      reading: `This is a memo about describing shapes. A <strong>circle</strong> is round. A <strong>square</strong> has four equal sides. A <strong>triangle</strong> has three sides.`,
      question: 'What shape has three sides?',
      options: [
        { value: 'A', text: 'Circle' },
        { value: 'B', text: 'Square' },
        { value: 'C', text: 'Triangle' },
        { value: 'D', text: 'Rectangle' }
      ],
      answer: 'C'
    },
    task2: {
      gaps: [
        { label: 'a round shape — a ___', answer: 'circle' },
        { label: 'a shape with four equal sides — a ___', answer: 'square' },
        { label: 'a shape with three sides — a ___', answer: 'triangle' }
      ]
    },
    task3: {
      words: ['angle', 'circular', 'curved', 'diagonal', 'line', 'rectangular', 'shape', 'square', 'straight', 'triangular'],
      definitions: [
        { value: 'A', text: 'a long thin mark' },
        { value: 'B', text: 'a space between two lines' },
        { value: 'C', text: 'having four straight sides and four right angles' },
        { value: 'D', text: 'round, like a circle' },
        { value: 'E', text: 'the outline of an object' },
        { value: 'F', text: 'not straight' },
        { value: 'G', text: 'a shape with four equal straight sides' },
        { value: 'H', text: 'a straight line from one corner to another' },
        { value: 'I', text: 'not curved' },
        { value: 'J', text: 'having three sides' }
      ],
      answer: ['B', 'D', 'F', 'H', 'A', 'C', 'E', 'G', 'I', 'J']
    }
  },
  2: {
    id: 2,
    title: 'Describing Light',
    subtitle: 'Reading context: Article',
    task1: {
      title: 'Reading',
      reading: `<strong>Light</strong> can be bright or dark. An object can be opaque (not transparent) or translucent (letting some light through).`,
      question: 'What does opaque mean?',
      options: [
        { value: 'A', text: 'Letting light through' },
        { value: 'B', text: 'Not transparent' },
        { value: 'C', text: 'Very bright' },
        { value: 'D', text: 'Dark' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'very bright — ___', answer: 'bright' },
        { label: 'not transparent — ___', answer: 'opaque' },
        { label: 'letting some light through — ___', answer: 'translucent' }
      ]
    },
    task3: {
      words: ['black', 'bright', 'contrast', 'dark', 'light', 'opaque', 'shade', 'sharp', 'translucent', 'value'],
      definitions: [
        { value: 'A', text: 'the brightness that makes things visible' },
        { value: 'B', text: 'the darkest colour' },
        { value: 'C', text: 'letting some light through' },
        { value: 'D', text: 'full of light' },
        { value: 'E', text: 'not letting light through' },
        { value: 'F', text: 'a strong difference between light and dark' },
        { value: 'G', text: 'how light or dark a colour is' },
        { value: 'H', text: 'with little or no light' },
        { value: 'I', text: 'an area where light is blocked' },
        { value: 'J', text: 'clear and well-defined' }
      ],
      answer: ['B', 'D', 'F', 'H', 'A', 'E', 'I', 'J', 'C', 'G']
    }
  },
  3: {
    id: 3,
    title: 'Describing Color',
    subtitle: 'Reading context: Textbook chapter',
    task1: {
      title: 'Reading',
      reading: `The <strong>colour wheel</strong> shows <strong>primary colours</strong> (red, blue, yellow) and <strong>secondary colours</strong> (green, orange, purple).`,
      question: 'Which of these is a primary colour?',
      options: [
        { value: 'A', text: 'Green' },
        { value: 'B', text: 'Orange' },
        { value: 'C', text: 'Red' },
        { value: 'D', text: 'Purple' }
      ],
      answer: 'C'
    },
    task2: {
      gaps: [
        { label: 'red, blue, yellow are ___ colours', answer: 'primary' },
        { label: 'green, orange, purple are ___ colours', answer: 'secondary' },
        { label: 'the pureness of a colour — ___', answer: 'intensity' }
      ]
    },
    task3: {
      words: ['colour wheel', 'complementary color', 'dull', 'hue', 'intensity', 'pigment', 'primary color', 'secondary color', 'shade', 'spectrum'],
      definitions: [
        { value: 'A', text: 'a band of colours' },
        { value: 'B', text: 'a tool for mixing colours' },
        { value: 'C', text: 'a colour that cannot be mixed from others' },
        { value: 'D', text: 'not bright' },
        { value: 'E', text: 'a substance used to colour materials' },
        { value: 'F', text: 'the pureness or brightness of a colour' },
        { value: 'G', text: 'a darker version of a colour' },
        { value: 'H', text: 'opposite colours on the wheel' },
        { value: 'I', text: 'the name of a colour' },
        { value: 'J', text: 'a colour made by mixing two primary colours' }
      ],
      answer: ['B', 'H', 'D', 'I', 'F', 'E', 'C', 'J', 'G', 'A']
    }
  },
  4: {
    id: 4,
    title: 'Describing Placement',
    subtitle: 'Reading context: Email',
    task1: {
      title: 'Reading',
      reading: `We use prepositions to describe placement. The lamp is <strong>on</strong> the table. The box is <strong>under</strong> the chair.`,
      question: 'Where is the box?',
      options: [
        { value: 'A', text: 'On the table' },
        { value: 'B', text: 'Under the chair' },
        { value: 'C', text: 'Above the door' },
        { value: 'D', text: 'Next to the window' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'higher than — ___', answer: 'above' },
        { label: 'lower than — ___', answer: 'below' },
        { label: 'in the space between — ___', answer: 'between' }
      ]
    },
    task3: {
      words: ['above', 'across from', 'below', 'between', 'close', 'far', 'higher', 'lower', 'near', 'next to'],
      definitions: [
        { value: 'A', text: 'in the space separating two things' },
        { value: 'B', text: 'at a higher level than something' },
        { value: 'C', text: 'beside something' },
        { value: 'D', text: 'at a lower level than something' },
        { value: 'E', text: 'at a long distance' },
        { value: 'F', text: 'on the opposite side of something' },
        { value: 'G', text: 'not far away' },
        { value: 'H', text: 'at a short distance' },
        { value: 'I', text: 'further down' },
        { value: 'J', text: 'further up' }
      ],
      answer: ['B', 'F', 'D', 'A', 'H', 'E', 'J', 'I', 'G', 'C']
    }
  },
  5: {
    id: 5,
    title: 'Describing Style',
    subtitle: 'Reading context: Review',
    task1: {
      title: 'Reading',
      reading: `A <strong>style</strong> can be modern or traditional. A <strong>pattern</strong> is a repeated design.`,
      question: 'What is a pattern?',
      options: [
        { value: 'A', text: 'A single colour' },
        { value: 'B', text: 'A repeated design' },
        { value: 'C', text: 'A type of line' },
        { value: 'D', text: 'A shape' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'having a lot of things — ___', answer: 'cluttered' },
        { label: 'having no things — ___', answer: 'empty' },
        { label: 'not smooth — ___', answer: 'jagged' }
      ]
    },
    task3: {
      words: ['balance', 'cluttered', 'empty', 'flow', 'jagged', 'pattern', 'smooth', 'style', 'texture', 'uneven'],
      definitions: [
        { value: 'A', text: 'a continuous movement' },
        { value: 'B', text: 'having an even surface' },
        { value: 'C', text: 'full of things' },
        { value: 'D', text: 'a state of equilibrium' },
        { value: 'E', text: 'the feel of a surface' },
        { value: 'F', text: 'having nothing inside' },
        { value: 'G', text: 'a particular way of doing something' },
        { value: 'H', text: 'not level or flat' },
        { value: 'I', text: 'having rough, sharp points' },
        { value: 'J', text: 'a repeated design' }
      ],
      answer: ['D', 'C', 'F', 'A', 'I', 'J', 'B', 'G', 'E', 'H']
    }
  },
  6: {
    id: 6,
    title: 'Physical Materials 1',
    subtitle: 'Reading context: Webpage',
    task1: {
      title: 'Reading',
      reading: `Artists use different tools: <strong>pencils</strong>, <strong>erasers</strong>, <strong>markers</strong>, <strong>paper cutters</strong>, and <strong>scissors</strong>.`,
      question: 'Which tool is used to remove pencil marks?',
      options: [
        { value: 'A', text: 'Marker' },
        { value: 'B', text: 'Eraser' },
        { value: 'C', text: 'Ruler' },
        { value: 'D', text: 'Tape' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'a tool for drawing — a ___', answer: 'pencil' },
        { label: 'a tool for measuring — a ___', answer: 'ruler' },
        { label: 'a tool for sticking things — ___', answer: 'tape' }
      ]
    },
    task3: {
      words: ['colored pencil', 'eraser', 'ink', 'marker', 'paper cutter', 'pen', 'pencil', 'ruler', 'scissors', 'tape'],
      definitions: [
        { value: 'A', text: 'a sticky strip for sticking things' },
        { value: 'B', text: 'a tool for drawing with colour' },
        { value: 'C', text: 'a tool for writing with ink' },
        { value: 'D', text: 'a tool for cutting paper' },
        { value: 'E', text: 'a tool for drawing with graphite' },
        { value: 'F', text: 'a tool to remove mistakes' },
        { value: 'G', text: 'a thick pen' },
        { value: 'H', text: 'a tool for cutting' },
        { value: 'I', text: 'a liquid for writing' },
        { value: 'J', text: 'a tool for measuring length' }
      ],
      answer: ['B', 'F', 'I', 'G', 'D', 'C', 'E', 'J', 'H', 'A']
    }
  },
  7: {
    id: 7,
    title: 'Physical Materials 2',
    subtitle: 'Reading context: Poster',
    task1: {
      title: 'Reading',
      reading: `Paints can be <strong>acrylic</strong>, <strong>oil-based</strong>, or <strong>watercolor</strong>. You use a <strong>brush</strong> and a <strong>palette</strong>.`,
      question: 'What do you use to mix paints?',
      options: [
        { value: 'A', text: 'Brush' },
        { value: 'B', text: 'Easel' },
        { value: 'C', text: 'Palette' },
        { value: 'D', text: 'Canvas' }
      ],
      answer: 'C'
    },
    task2: {
      gaps: [
        { label: 'a tool to apply paint — a ___', answer: 'brush' },
        { label: 'a stand for a painting — an ___', answer: 'easel' },
        { label: 'to make paint thinner — ___', answer: 'thinner' }
      ]
    },
    task3: {
      words: ['acrylic', 'brush', 'clay', 'easel', 'glaze', 'kiln', 'oil based', 'smock', 'thinner', 'watercolor'],
      definitions: [
        { value: 'A', text: 'a soft material for making pots' },
        { value: 'B', text: 'an oven for baking clay' },
        { value: 'C', text: 'a type of fast-drying paint' },
        { value: 'D', text: 'a stand for a canvas' },
        { value: 'E', text: 'paint thinned with water' },
        { value: 'F', text: 'a shirt worn to protect clothes' },
        { value: 'G', text: 'a liquid painted over pottery' },
        { value: 'H', text: 'a liquid to make paint thinner' },
        { value: 'I', text: 'a tool for painting' },
        { value: 'J', text: 'paint that uses oil as a base' }
      ],
      answer: ['C', 'I', 'A', 'D', 'G', 'B', 'J', 'F', 'H', 'E']
    }
  },
  8: {
    id: 8,
    title: 'Electronic Equipment 1',
    subtitle: 'Reading context: Advice column',
    task1: {
      title: 'Reading',
      reading: `A computer has a <strong>desktop</strong>, <strong>display</strong>, <strong>keyboard</strong>, and <strong>mouse</strong>.`,
      question: 'Which part is used for typing?',
      options: [
        { value: 'A', text: 'Monitor' },
        { value: 'B', text: 'Keyboard' },
        { value: 'C', text: 'Mouse' },
        { value: 'D', text: 'Laptop' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'the screen — ___', answer: 'display' },
        { label: 'a small device to click — a ___', answer: 'mouse' },
        { label: 'the size of a screen — ___ ___', answer: 'screen size' }
      ]
    },
    task3: {
      words: ['aspect ratio', 'computer', 'desktop', 'display', 'keyboard', 'laptop', 'monitor', 'mouse', 'resolution', 'screen size'],
      definitions: [
        { value: 'A', text: 'a portable computer' },
        { value: 'B', text: 'a screen for a desktop computer' },
        { value: 'C', text: 'the sharpness of an image' },
        { value: 'D', text: 'a device for pointing and clicking' },
        { value: 'E', text: 'a device for typing' },
        { value: 'F', text: 'width compared to height' },
        { value: 'G', text: 'an electronic machine' },
        { value: 'H', text: 'a computer on a desk' },
        { value: 'I', text: 'the dimensions of a display' },
        { value: 'J', text: 'a screen' }
      ],
      answer: ['F', 'G', 'H', 'J', 'E', 'A', 'B', 'D', 'C', 'I']
    }
  },
  9: {
    id: 9,
    title: 'Electronic Equipment 2',
    subtitle: 'Reading context: Webpage',
    task1: {
      title: 'Reading',
      reading: `A <strong>digital camera</strong> takes photos. A <strong>printer</strong> prints them. A <strong>scanner</strong> copies them.`,
      question: 'Which device copies a photo?',
      options: [
        { value: 'A', text: 'Camera' },
        { value: 'B', text: 'Printer' },
        { value: 'C', text: 'Scanner' },
        { value: 'D', text: 'Mouse' }
      ],
      answer: 'C'
    },
    task2: {
      gaps: [
        { label: 'a device to take photos — a ___ ___', answer: 'digital camera' },
        { label: 'a device to print — a ___', answer: 'printer' },
        { label: 'a device to scan — a ___', answer: 'scanner' }
      ]
    },
    task3: {
      words: ['digital camera', 'DPI', 'glossy', 'inkjet printer', 'laser printer', 'matte', 'printer', 'scanner', 'scanning area', 'USB'],
      definitions: [
        { value: 'A', text: 'a device that scans' },
        { value: 'B', text: 'a camera that records digitally' },
        { value: 'C', text: 'a type of cable connection' },
        { value: 'D', text: 'shiny paper' },
        { value: 'E', text: 'a device that prints' },
        { value: 'F', text: 'dots per inch' },
        { value: 'G', text: 'a printer that uses toner' },
        { value: 'H', text: 'the flat part of a scanner' },
        { value: 'I', text: 'not shiny' },
        { value: 'J', text: 'a printer that uses ink' }
      ],
      answer: ['B', 'F', 'D', 'J', 'G', 'I', 'E', 'A', 'H', 'C']
    }
  },
  10: {
    id: 10,
    title: 'Basic Actions 1',
    subtitle: 'Reading context: Email',
    task1: {
      title: 'Reading',
      reading: `You can <strong>draw</strong>, <strong>drop</strong>, <strong>edit</strong>, <strong>erase</strong>, <strong>raise</strong>, and <strong>reduce</strong> objects in a design program.`,
      question: 'What action means to make smaller?',
      options: [
        { value: 'A', text: 'Raise' },
        { value: 'B', text: 'Reduce' },
        { value: 'C', text: 'Draw' },
        { value: 'D', text: 'Edit' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'to make bigger — to ___', answer: 'enlarge' },
        { label: 'to make smaller — to ___', answer: 'reduce' },
        { label: 'to remove — to ___', answer: 'erase' }
      ]
    },
    task3: {
      words: ['design', 'draw', 'drop', 'edit', 'enlarge', 'erase', 'raise', 'reduce', 'sketch', 'stretch'],
      definitions: [
        { value: 'A', text: 'to make smaller' },
        { value: 'B', text: 'to make a quick drawing' },
        { value: 'C', text: 'to change something' },
        { value: 'D', text: 'to make a plan' },
        { value: 'E', text: 'to move higher' },
        { value: 'F', text: 'to make bigger' },
        { value: 'G', text: 'to let something fall' },
        { value: 'H', text: 'to pull out to make longer' },
        { value: 'I', text: 'to remove' },
        { value: 'J', text: 'to make a picture' }
      ],
      answer: ['D', 'J', 'G', 'C', 'F', 'I', 'E', 'A', 'B', 'H']
    }
  },
  11: {
    id: 11,
    title: 'Basic Actions 2',
    subtitle: 'Reading context: Memo',
    task1: {
      title: 'Reading',
      reading: `To <strong>copy</strong> is to make a duplicate. To <strong>darken</strong> is to make darker. To <strong>highlight</strong> is to make it stand out.`,
      question: 'What does copy mean?',
      options: [
        { value: 'A', text: 'To make darker' },
        { value: 'B', text: 'To make a duplicate' },
        { value: 'C', text: 'To make smaller' },
        { value: 'D', text: 'To make bigger' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'to make darker — to ___', answer: 'darken' },
        { label: 'to make lighter — to ___', answer: 'highlight' },
        { label: 'to fill in colour — to ___', answer: 'fill in' }
      ]
    },
    task3: {
      words: ['copy', 'create', 'darken', 'fill in', 'highlight', 'illustrate', 'print', 'reproduce', 'shade in', 'tint'],
      definitions: [
        { value: 'A', text: 'to add a small amount of colour' },
        { value: 'B', text: 'to make a copy' },
        { value: 'C', text: 'to put ink on paper' },
        { value: 'D', text: 'to make something new' },
        { value: 'E', text: 'to colour inside lines' },
        { value: 'F', text: 'to make darker' },
        { value: 'G', text: 'to add pictures to a text' },
        { value: 'H', text: 'to colour an area with pencil' },
        { value: 'I', text: 'to make something stand out' },
        { value: 'J', text: 'to make a copy of a work' }
      ],
      answer: ['B', 'D', 'F', 'E', 'I', 'G', 'C', 'J', 'H', 'A']
    }
  },
  12: {
    id: 12,
    title: 'Sketches and Drawings',
    subtitle: 'Reading context: Email',
    task1: {
      title: 'Reading',
      reading: `A <strong>sketch</strong> is a quick drawing. A <strong>draft</strong> is an early version. <strong>Graphite</strong> is used in pencils.`,
      question: 'What is a sketch?',
      options: [
        { value: 'A', text: 'A final artwork' },
        { value: 'B', text: 'A quick drawing' },
        { value: 'C', text: 'A type of paint' },
        { value: 'D', text: 'A digital file' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'a quick drawing — a ___', answer: 'sketch' },
        { label: 'an early version — a ___', answer: 'draft' },
        { label: 'the material in a pencil — ___', answer: 'graphite' }
      ]
    },
    task3: {
      words: ['basic', 'charcoal', 'concept', 'detail', 'drawing', 'drawing board', 'graphite', 'outline', 'sketch', 'sketchpad'],
      definitions: [
        { value: 'A', text: 'an idea' },
        { value: 'B', text: 'a book of blank pages for drawing' },
        { value: 'C', text: 'the outer edge of a shape' },
        { value: 'D', text: 'the material in a pencil' },
        { value: 'E', text: 'a flat surface for drawing' },
        { value: 'F', text: 'simple' },
        { value: 'G', text: 'a small part' },
        { value: 'H', text: 'burnt wood for drawing' },
        { value: 'I', text: 'a quick drawing' },
        { value: 'J', text: 'a picture made with a pencil' }
      ],
      answer: ['F', 'H', 'A', 'G', 'J', 'E', 'D', 'C', 'I', 'B']
    }
  },
  13: {
    id: 13,
    title: 'Applied Arts',
    subtitle: 'Reading context: Program description',
    task1: {
      title: 'Reading',
      reading: `<strong>Applied arts</strong> include ceramics, commercial art, craft, decorative arts, fashion, industrial design, jewelry, textiles, and utility design.`,
      question: 'Which of these is an applied art?',
      options: [
        { value: 'A', text: 'Astronomy' },
        { value: 'B', text: 'Ceramics' },
        { value: 'C', text: 'Biology' },
        { value: 'D', text: 'Math' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'pots and ceramics — ___', answer: 'ceramics' },
        { label: 'art for business — ___ art', answer: 'commercial' },
        { label: 'things you use every day — ___ design', answer: 'utility' }
      ]
    },
    task3: {
      words: ['applied arts', 'ceramics', 'commercial', 'craft', 'decorative arts', 'function', 'industrial design', 'jewelry', 'textiles', 'utility'],
      definitions: [
        { value: 'A', text: 'designing products for factories' },
        { value: 'B', text: 'decorative items worn on the body' },
        { value: 'C', text: 'making pots' },
        { value: 'D', text: 'art with a practical use' },
        { value: 'E', text: 'making things by hand' },
        { value: 'F', text: 'useful, practical' },
        { value: 'G', text: 'related to business' },
        { value: 'H', text: 'cloth and fabrics' },
        { value: 'I', text: 'the purpose of an object' },
        { value: 'J', text: 'art that is beautiful' }
      ],
      answer: ['D', 'C', 'G', 'E', 'J', 'I', 'A', 'B', 'H', 'F']
    }
  },
  14: {
    id: 14,
    title: 'Graphic Arts',
    subtitle: 'Reading context: Email',
    task1: {
      title: 'Reading',
      reading: `Graphic arts include <strong>calligraphy</strong>, <strong>etching</strong>, <strong>lithography</strong>, <strong>offset printing</strong>, and <strong>screenprinting</strong>.`,
      question: 'Which is a graphic art?',
      options: [
        { value: 'A', text: 'Sculpture' },
        { value: 'B', text: 'Calligraphy' },
        { value: 'C', text: 'Painting' },
        { value: 'D', text: 'Dance' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'beautiful writing — ___', answer: 'calligraphy' },
        { label: 'printing from a stone — ___', answer: 'lithography' },
        { label: 'printing through a screen — ___', answer: 'screenprinting' }
      ]
    },
    task3: {
      words: ['calligraphy', 'graphic arts', 'lithography', 'offset printing', 'printing ink', 'printmaking', 'relief printing', 'screenprinting', 'two-dimensional', 'woodcut'],
      definitions: [
        { value: 'A', text: 'the process of making prints' },
        { value: 'B', text: 'ink used for printing' },
        { value: 'C', text: 'a print made from a wood block' },
        { value: 'D', text: 'beautiful handwriting' },
        { value: 'E', text: 'having width and height only' },
        { value: 'F', text: 'a printing method using plates' },
        { value: 'G', text: 'printing from a raised surface' },
        { value: 'H', text: 'visual arts' },
        { value: 'I', text: 'printing from stone' },
        { value: 'J', text: 'printing through a mesh' }
      ],
      answer: ['D', 'H', 'I', 'F', 'B', 'A', 'G', 'J', 'E', 'C']
    }
  },
  15: {
    id: 15,
    title: 'Fine Arts',
    subtitle: 'Reading context: Poster',
    task1: {
      title: 'Reading',
      reading: `<strong>Fine arts</strong> are created for beauty, not utility. They include <strong>aesthetics</strong>, <strong>carving</strong>, <strong>medium</strong>, <strong>painting</strong>, <strong>sculpture</strong>, and <strong>statue</strong>.`,
      question: 'What is the main goal of fine arts?',
      options: [
        { value: 'A', text: 'To build houses' },
        { value: 'B', text: 'To be beautiful' },
        { value: 'C', text: 'To sell products' },
        { value: 'D', text: 'To write code' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'the study of beauty — ___', answer: 'aesthetics' },
        { label: 'the material used — the ___', answer: 'medium' },
        { label: 'a 3D artwork of a person — a ___', answer: 'statue' }
      ]
    },
    task3: {
      words: ['aesthetics', 'carve', 'fine arts', 'fresco', 'medium', 'painting', 'piece', 'sculpture', 'statue', 'three-dimensional'],
      definitions: [
        { value: 'A', text: 'a 3D artwork' },
        { value: 'B', text: 'painting on wet plaster' },
        { value: 'C', text: 'a single work of art' },
        { value: 'D', text: 'the study of beauty' },
        { value: 'E', text: 'to cut a shape' },
        { value: 'F', text: 'a type of art material' },
        { value: 'G', text: 'having depth, width and height' },
        { value: 'H', text: 'a 3D figure of a person' },
        { value: 'I', text: 'art for beauty' },
        { value: 'J', text: 'art made with paint' }
      ],
      answer: ['D', 'E', 'I', 'B', 'F', 'J', 'C', 'A', 'H', 'G']
    }
  }
};

if (typeof window !== 'undefined') window.UNIT_CONTENT = UNIT_CONTENT;