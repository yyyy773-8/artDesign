// js/units-content.js — учебный контент 15 юнитов Career Paths: Art & Design
// Структура каждого юнита:
//   task1 — { title, reading, question, options[], answer }
//   task2 — { gaps: [{ label, answer }] }
//   task3 — { words[], definitions[{value, text}], answer[] }
// task3.answer[i] — value определения, соответствующего words[i] по порядку.

const UNIT_CONTENT = {
  /* ============================================================ 1 */
  1: {
    id: 1,
    title: 'Art',
    subtitle: 'Виды искусства, материалы, техники',
    task1: {
      title: 'Reading',
      reading: `<strong>Art</strong> is the expression of human creative skill and imagination. It is usually produced in a visual form, such as painting or sculpture, producing works to be appreciated primarily for their beauty or emotional power. There are many types of art: <strong>fine art</strong> (drawing, painting, sculpture), <strong>decorative art</strong> (ceramics, furniture), and <strong>performing art</strong> (music, dance).`,
      question: 'What is art usually produced in?',
      options: [
        { value: 'A', text: 'A written form' },
        { value: 'B', text: 'A visual form' },
        { value: 'C', text: 'A musical form' },
        { value: 'D', text: 'A digital form' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'a person who paints — a ___', answer: 'painter' },
        { label: 'to make a picture with a pencil — to ___', answer: 'draw' },
        { label: 'a work of art — an ___', answer: 'artwork' }
      ]
    },
    task3: {
      words: ['canvas', 'palette', 'brush', 'easel'],
      definitions: [
        { value: 'A', text: 'a board where a painter mixes colours' },
        { value: 'B', text: 'a stand that holds a painting while it is being made' },
        { value: 'C', text: 'a strong cloth used for painting on' },
        { value: 'D', text: 'a tool with hair on a handle used to apply paint' }
      ],
      answer: ['C', 'A', 'D', 'B']
    }
  },

  /* ============================================================ 2 */
  2: {
    id: 2,
    title: 'Design',
    subtitle: 'Виды дизайна, процесс, инструменты',
    task1: {
      title: 'Reading',
      reading: `<strong>Design</strong> is the process of creating a plan or convention for the construction of an object, system or measurable human interaction. Design has different meanings in different fields: <strong>graphic design</strong>, <strong>industrial design</strong>, <strong>interior design</strong> and <strong>fashion design</strong>. A designer usually starts with a <strong>brief</strong> from a client and then makes <strong>sketches</strong>.`,
      question: 'What does a designer usually start with?',
      options: [
        { value: 'A', text: 'A finished product' },
        { value: 'B', text: 'A brief from a client' },
        { value: 'C', text: 'A portfolio' },
        { value: 'D', text: 'A contract' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'a first rough drawing — a ___', answer: 'sketch' },
        { label: 'a plan of a room — a ___', answer: 'layout' },
        { label: 'the person who designs — a ___', answer: 'designer' }
      ]
    },
    task3: {
      words: ['brief', 'client', 'prototype', 'mock-up'],
      definitions: [
        { value: 'A', text: 'a person who pays for a design' },
        { value: 'B', text: 'a first working model of a design' },
        { value: 'C', text: 'a document describing what must be designed' },
        { value: 'D', text: 'a full-size model used for testing' }
      ],
      answer: ['C', 'A', 'B', 'D']
    }
  },

  /* ============================================================ 3 */
  3: {
    id: 3,
    title: 'Careers',
    subtitle: 'Профессии в искусстве и дизайне',
    task1: {
      title: 'Reading',
      reading: `There are many <strong>careers</strong> in art and design. An <strong>illustrator</strong> draws pictures for books and magazines. A <strong>graphic designer</strong> creates logos and posters. An <strong>animator</strong> makes moving images. A <strong>curator</strong> looks after museum collections. All these jobs need creativity and training.`,
      question: 'Who looks after museum collections?',
      options: [
        { value: 'A', text: 'An illustrator' },
        { value: 'B', text: 'A graphic designer' },
        { value: 'C', text: 'A curator' },
        { value: 'D', text: 'An animator' }
      ],
      answer: 'C'
    },
    task2: {
      gaps: [
        { label: 'a person who draws pictures for books — an ___', answer: 'illustrator' },
        { label: 'a person who makes animated films — an ___', answer: 'animator' },
        { label: 'a person who creates logos — a ___ designer', answer: 'graphic' }
      ]
    },
    task3: {
      words: ['illustrator', 'animator', 'curator', 'sculptor'],
      definitions: [
        { value: 'A', text: 'makes moving images' },
        { value: 'B', text: 'makes 3D figures from stone or wood' },
        { value: 'C', text: 'draws pictures for books' },
        { value: 'D', text: 'looks after museum collections' }
      ],
      answer: ['C', 'A', 'D', 'B']
    }
  },

  /* ============================================================ 4 */
  4: {
    id: 4,
    title: 'Elements of Art',
    subtitle: 'Линия, форма, цвет, текстура',
    task1: {
      title: 'Reading',
      reading: `The <strong>elements of art</strong> are the basic building blocks of art. They include <strong>line</strong>, <strong>shape</strong>, <strong>form</strong>, <strong>colour</strong>, <strong>value</strong>, <strong>texture</strong> and <strong>space</strong>. A <strong>line</strong> is a continuous mark on a surface. A <strong>shape</strong> is flat and two-dimensional, while a <strong>form</strong> is three-dimensional.`,
      question: 'Which element is three-dimensional?',
      options: [
        { value: 'A', text: 'Line' },
        { value: 'B', text: 'Shape' },
        { value: 'C', text: 'Form' },
        { value: 'D', text: 'Space' }
      ],
      answer: 'C'
    },
    task2: {
      gaps: [
        { label: 'a continuous mark — a ___', answer: 'line' },
        { label: 'a flat two-dimensional figure — a ___', answer: 'shape' },
        { label: 'the surface quality — ___', answer: 'texture' }
      ]
    },
    task3: {
      words: ['line', 'shape', 'texture', 'value'],
      definitions: [
        { value: 'A', text: 'how light or dark a colour is' },
        { value: 'B', text: 'a continuous mark' },
        { value: 'C', text: 'the surface quality of an object' },
        { value: 'D', text: 'a flat two-dimensional figure' }
      ],
      answer: ['B', 'D', 'C', 'A']
    }
  },

  /* ============================================================ 5 */
  5: {
    id: 5,
    title: 'Color',
    subtitle: 'Цветовой круг, основные и составные',
    task1: {
      title: 'Reading',
      reading: `Colour theory is based on the <strong>colour wheel</strong>. The <strong>primary colours</strong> are red, blue and yellow. They cannot be mixed from other colours. The <strong>secondary colours</strong> are green, orange and purple. They are made by mixing two primary colours. <strong>Complementary colours</strong> are opposite each other on the colour wheel.`,
      question: 'What are the primary colours?',
      options: [
        { value: 'A', text: 'Green, orange, purple' },
        { value: 'B', text: 'Red, blue, yellow' },
        { value: 'C', text: 'Red, green, blue' },
        { value: 'D', text: 'Black, white, grey' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'red, blue and yellow are ___ colours', answer: 'primary' },
        { label: 'green, orange and purple are ___ colours', answer: 'secondary' },
        { label: 'colours opposite each other are ___', answer: 'complementary' }
      ]
    },
    task3: {
      words: ['primary', 'secondary', 'complementary', 'tertiary'],
      definitions: [
        { value: 'A', text: 'made by mixing a primary and a secondary colour' },
        { value: 'B', text: 'opposite each other on the colour wheel' },
        { value: 'C', text: 'cannot be mixed from other colours' },
        { value: 'D', text: 'made by mixing two primary colours' }
      ],
      answer: ['C', 'D', 'B', 'A']
    }
  },

  /* ============================================================ 6 */
  6: {
    id: 6,
    title: 'Drawing',
    subtitle: 'Инструменты для рисования',
    task1: {
      title: 'Reading',
      reading: `Drawing is one of the oldest forms of art. Artists use <strong>pencils</strong>, <strong>charcoal</strong>, <strong>pastels</strong> and <strong>ink</strong>. A <strong>sketchbook</strong> is used to make quick drawings. <strong>Cross-hatching</strong> is a technique of drawing parallel lines to create shading.`,
      question: 'Which tool is used for quick drawings?',
      options: [
        { value: 'A', text: 'Easel' },
        { value: 'B', text: 'Sketchbook' },
        { value: 'C', text: 'Palette' },
        { value: 'D', text: 'Canvas' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'a book for quick drawings — a ___', answer: 'sketchbook' },
        { label: 'a black stick used for drawing — ___', answer: 'charcoal' },
        { label: 'parallel lines for shading — ___', answer: 'hatching' }
      ]
    },
    task3: {
      words: ['charcoal', 'pastel', 'ink', 'sketchbook'],
      definitions: [
        { value: 'A', text: 'a book of blank pages for drawing' },
        { value: 'B', text: 'a black stick made from burnt wood' },
        { value: 'C', text: 'a coloured crayon used in art' },
        { value: 'D', text: 'a coloured liquid used for drawing or writing' }
      ],
      answer: ['B', 'C', 'D', 'A']
    }
  },

  /* ============================================================ 7 */
  7: {
    id: 7,
    title: 'Painting',
    subtitle: 'Техники живописи',
    task1: {
      title: 'Reading',
      reading: `Painting is the practice of applying paint to a surface. Common <strong>painting styles</strong> include <strong>oil painting</strong>, <strong>watercolour</strong> and <strong>acrylic</strong>. <strong>Oil paints</strong> dry slowly and allow blending. <strong>Watercolour</strong> is thinned with water and gives a transparent effect. <strong>Acrylic</strong> paints dry quickly and can look like oil or watercolour.`,
      question: 'Which paint dries slowly and allows blending?',
      options: [
        { value: 'A', text: 'Acrylic' },
        { value: 'B', text: 'Watercolour' },
        { value: 'C', text: 'Oil paint' },
        { value: 'D', text: 'Gouache' }
      ],
      answer: 'C'
    },
    task2: {
      gaps: [
        { label: 'paint thinned with water — ___', answer: 'watercolour' },
        { label: 'paint that dries very fast — ___', answer: 'acrylic' },
        { label: 'a painting of a person — a ___', answer: 'portrait' }
      ]
    },
    task3: {
      words: ['oil', 'watercolour', 'acrylic', 'gouache'],
      definitions: [
        { value: 'A', text: 'opaque water-based paint' },
        { value: 'B', text: 'paint that dries slowly and can be blended' },
        { value: 'C', text: 'paint that dries very fast' },
        { value: 'D', text: 'paint thinned with water, transparent effect' }
      ],
      answer: ['B', 'D', 'C', 'A']
    }
  },

  /* ============================================================ 8 */
  8: {
    id: 8,
    title: 'Printmaking',
    subtitle: 'Методы печати',
    task1: {
      title: 'Reading',
      reading: `<strong>Printmaking</strong> is the process of creating artworks by printing, usually on paper. There are several methods: <strong>relief printing</strong> (woodcut, linocut), <strong>intaglio</strong> (etching, engraving), <strong>planographic</strong> (lithography) and <strong>screen printing</strong>. Each method gives a different texture to the final image.`,
      question: 'Which is an intaglio printing method?',
      options: [
        { value: 'A', text: 'Woodcut' },
        { value: 'B', text: 'Etching' },
        { value: 'C', text: 'Lithography' },
        { value: 'D', text: 'Screen printing' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'printing from a raised surface — ___ printing', answer: 'relief' },
        { label: 'printing from a carved plate — ___', answer: 'etching' },
        { label: 'a print made from a wood block — a ___', answer: 'woodcut' }
      ]
    },
    task3: {
      words: ['woodcut', 'etching', 'lithography', 'screen'],
      definitions: [
        { value: 'A', text: 'printing through a mesh' },
        { value: 'B', text: 'printing from a carved wood block' },
        { value: 'C', text: 'printing from a stone surface' },
        { value: 'D', text: 'printing from a plate with cut grooves' }
      ],
      answer: ['B', 'D', 'C', 'A']
    }
  },

  /* ============================================================ 9 */
  9: {
    id: 9,
    title: 'Sculpture',
    subtitle: 'Материалы и техники скульптуры',
    task1: {
      title: 'Reading',
      reading: `<strong>Sculpture</strong> is a three-dimensional artwork. Sculptors use <strong>carving</strong> (cutting away material), <strong>modelling</strong> (adding material) and <strong>casting</strong> (pouring liquid into a mould). Common materials are <strong>stone</strong>, <strong>wood</strong>, <strong>bronze</strong> and <strong>clay</strong>.`,
      question: 'Which technique is used for cutting away material?',
      options: [
        { value: 'A', text: 'Modelling' },
        { value: 'B', text: 'Casting' },
        { value: 'C', text: 'Carving' },
        { value: 'D', text: 'Welding' }
      ],
      answer: 'C'
    },
    task2: {
      gaps: [
        { label: 'cutting away material — ___', answer: 'carving' },
        { label: 'pouring metal into a mould — ___', answer: 'casting' },
        { label: 'a person who makes sculptures — a ___', answer: 'sculptor' }
      ]
    },
    task3: {
      words: ['carving', 'modelling', 'casting', 'welding'],
      definitions: [
        { value: 'A', text: 'joining metal parts with heat' },
        { value: 'B', text: 'pouring liquid into a mould' },
        { value: 'C', text: 'cutting away material' },
        { value: 'D', text: 'adding material to build a shape' }
      ],
      answer: ['C', 'D', 'B', 'A']
    }
  },

  /* ============================================================ 10 */
  10: {
    id: 10,
    title: 'Photography',
    subtitle: 'Камера и её настройки',
    task1: {
      title: 'Reading',
      reading: `A <strong>camera</strong> is a device that records images. Key settings are <strong>aperture</strong>, <strong>shutter speed</strong> and <strong>ISO</strong>. <strong>Aperture</strong> controls how much light enters the lens. <strong>Shutter speed</strong> controls how long the sensor is exposed. <strong>ISO</strong> controls the sensitivity to light.`,
      question: 'What does aperture control?',
      options: [
        { value: 'A', text: 'How long the sensor is exposed' },
        { value: 'B', text: 'How much light enters the lens' },
        { value: 'C', text: 'The sensitivity to light' },
        { value: 'D', text: 'The colour balance' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'the opening that lets light in — ___', answer: 'aperture' },
        { label: 'how long the sensor is exposed — shutter ___', answer: 'speed' },
        { label: 'sensitivity to light — ___', answer: 'iso' }
      ]
    },
    task3: {
      words: ['aperture', 'shutter', 'ISO', 'lens'],
      definitions: [
        { value: 'A', text: 'the glass part of a camera' },
        { value: 'B', text: 'the sensitivity of the sensor to light' },
        { value: 'C', text: 'the opening that lets light in' },
        { value: 'D', text: 'the part that opens to let light hit the sensor' }
      ],
      answer: ['C', 'D', 'B', 'A']
    }
  },

  /* ============================================================ 11 */
  11: {
    id: 11,
    title: 'Graphic Design',
    subtitle: 'Типографика и макет',
    task1: {
      title: 'Reading',
      reading: `<strong>Graphic design</strong> is the art of visual communication. It uses <strong>typography</strong>, <strong>images</strong> and <strong>layout</strong>. <strong>Typography</strong> is the arrangement of type to make written language readable. A <strong>logo</strong> is a symbol that represents a company. <strong>Kerning</strong> is the space between individual letters.`,
      question: 'What is kerning?',
      options: [
        { value: 'A', text: 'The space between lines of text' },
        { value: 'B', text: 'The space between individual letters' },
        { value: 'C', text: 'The size of a font' },
        { value: 'D', text: 'The colour of a logo' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'the arrangement of type — ___', answer: 'typography' },
        { label: 'a symbol of a company — a ___', answer: 'logo' },
        { label: 'the space between letters — ___', answer: 'kerning' }
      ]
    },
    task3: {
      words: ['typography', 'logo', 'kerning', 'layout'],
      definitions: [
        { value: 'A', text: 'the space between individual letters' },
        { value: 'B', text: 'a symbol that represents a company' },
        { value: 'C', text: 'the arrangement of elements on a page' },
        { value: 'D', text: 'the arrangement of type to make text readable' }
      ],
      answer: ['D', 'B', 'A', 'C']
    }
  },

  /* ============================================================ 12 */
  12: {
    id: 12,
    title: 'Interior Design',
    subtitle: 'Дизайн интерьера',
    task1: {
      title: 'Reading',
      reading: `<strong>Interior design</strong> is the art and science of improving the inside of a building to make it more comfortable and attractive. Designers work with <strong>space planning</strong>, <strong>furniture</strong>, <strong>lighting</strong> and <strong>colour schemes</strong>. A <strong>floor plan</strong> shows the layout of a room from above.`,
      question: 'What does a floor plan show?',
      options: [
        { value: 'A', text: 'The height of the ceiling' },
        { value: 'B', text: 'The layout of a room from above' },
        { value: 'C', text: 'The colour of the walls' },
        { value: 'D', text: 'The style of furniture' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'a plan of a room from above — a ___ plan', answer: 'floor' },
        { label: 'chairs, tables and beds are ___', answer: 'furniture' },
        { label: 'the combined colours in a room — colour ___', answer: 'scheme' }
      ]
    },
    task3: {
      words: ['floor plan', 'furniture', 'lighting', 'colour scheme'],
      definitions: [
        { value: 'A', text: 'a plan showing a room from above' },
        { value: 'B', text: 'the way light is arranged in a space' },
        { value: 'C', text: 'a set of colours used together' },
        { value: 'D', text: 'movable objects like chairs and tables' }
      ],
      answer: ['A', 'D', 'B', 'C']
    }
  },

  /* ============================================================ 13 */
  13: {
    id: 13,
    title: 'Fashion Design',
    subtitle: 'Дизайн одежды',
    task1: {
      title: 'Reading',
      reading: `<strong>Fashion design</strong> is the art of applying design and natural beauty to clothing and accessories. Designers create <strong>sketches</strong>, choose <strong>fabrics</strong> and make <strong>patterns</strong>. A <strong>model</strong> wears the finished clothes on a <strong>catwalk</strong>. <strong>Couture</strong> is high fashion made to order.`,
      question: 'Where do models wear finished clothes?',
      options: [
        { value: 'A', text: 'On a catwalk' },
        { value: 'B', text: 'In a studio' },
        { value: 'C', text: 'In a factory' },
        { value: 'D', text: 'In a gallery' }
      ],
      answer: 'A'
    },
    task2: {
      gaps: [
        { label: 'the material used for clothes — ___', answer: 'fabric' },
        { label: 'a shape used for cutting cloth — a ___', answer: 'pattern' },
        { label: 'high fashion made to order — ___', answer: 'couture' }
      ]
    },
    task3: {
      words: ['fabric', 'pattern', 'catwalk', 'couture'],
      definitions: [
        { value: 'A', text: 'high fashion made to order' },
        { value: 'B', text: 'the material used for clothes' },
        { value: 'C', text: 'the long stage where models walk' },
        { value: 'D', text: 'a shape used for cutting cloth' }
      ],
      answer: ['B', 'D', 'C', 'A']
    }
  },

  /* ============================================================ 14 */
  14: {
    id: 14,
    title: 'Industrial Design',
    subtitle: 'Промышленный дизайн',
    task1: {
      title: 'Reading',
      reading: `<strong>Industrial design</strong> is the process of designing products for mass production. It combines <strong>art</strong>, <strong>engineering</strong> and <strong>business</strong>. Designers make <strong>prototypes</strong> to test their ideas. Common products are <strong>furniture</strong>, <strong>cars</strong> and <strong>appliances</strong>. <strong>Ergonomics</strong> studies how people interact with products.`,
      question: 'What does ergonomics study?',
      options: [
        { value: 'A', text: 'How products are sold' },
        { value: 'B', text: 'How people interact with products' },
        { value: 'C', text: 'How products are built' },
        { value: 'D', text: 'How products are packed' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'a first working model — a ___', answer: 'prototype' },
        { label: 'the study of people and products — ___', answer: 'ergonomics' },
        { label: 'designing products for mass production — ___ design', answer: 'industrial' }
      ]
    },
    task3: {
      words: ['prototype', 'ergonomics', 'mass production', 'appliance'],
      definitions: [
        { value: 'A', text: 'the study of how people use products' },
        { value: 'B', text: 'a first working model' },
        { value: 'C', text: 'a machine used in the home' },
        { value: 'D', text: 'making many identical products' }
      ],
      answer: ['B', 'A', 'D', 'C']
    }
  },

  /* ============================================================ 15 */
  15: {
    id: 15,
    title: 'Portfolio',
    subtitle: 'Портфолио и презентация',
    task1: {
      title: 'Reading',
      reading: `A <strong>portfolio</strong> is a collection of an artist's best work. It is used to show skills to <strong>clients</strong> or <strong>employers</strong>. A good portfolio should be <strong>organised</strong>, <strong>clean</strong> and include a range of <strong>projects</strong>. Designers often make both a <strong>printed</strong> and an <strong>online</strong> portfolio.`,
      question: 'What should a good portfolio be?',
      options: [
        { value: 'A', text: 'Large and expensive' },
        { value: 'B', text: 'Organised and clean' },
        { value: 'C', text: 'Secret and private' },
        { value: 'D', text: 'Short and simple' }
      ],
      answer: 'B'
    },
    task2: {
      gaps: [
        { label: 'a collection of best works — a ___', answer: 'portfolio' },
        { label: 'a person who employs — an ___', answer: 'employer' },
        { label: 'a person who buys art — a ___', answer: 'client' }
      ]
    },
    task3: {
      words: ['portfolio', 'client', 'employer', 'project'],
      definitions: [
        { value: 'A', text: 'a person who pays an artist for work' },
        { value: 'B', text: 'a piece of work with a clear goal' },
        { value: 'C', text: 'a collection of an artist\'s best work' },
        { value: 'D', text: 'a person or company that gives work to others' }
      ],
      answer: ['C', 'A', 'D', 'B']
    }
  }
};

// Экспорт в глобал (для удобства)
if (typeof window !== 'undefined') window.UNIT_CONTENT = UNIT_CONTENT;