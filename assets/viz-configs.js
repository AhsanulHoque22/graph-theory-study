/* Step-by-step data for every interactive figure in the Section pages.
   Each entry is read by viz.js. Edit the data here, not the renderer. */
window.VIZ_CONFIGS = (function () {

  /* ---------- Section 1: state graph of PP 1 (wolf, goat, cabbage) ---------- */
  var pp1Nodes = [
    { id: 'S1',  x: 50,  y: 200, label: 'S1',  sub: 'FWGC | nothing', subDy: 40 },
    { id: 'S10', x: 130, y: 200, label: 'S10', sub: 'WC | FG' },
    { id: 'S3',  x: 210, y: 200, label: 'S3',  sub: 'FWC | G' },
    { id: 'S9',  x: 290, y: 110, label: 'S9',  sub: 'C | FWG' },
    { id: 'S7',  x: 290, y: 290, label: 'S7',  sub: 'W | FGC' },
    { id: 'S2',  x: 370, y: 110, label: 'S2',  sub: 'FGC | W' },
    { id: 'S4',  x: 370, y: 290, label: 'S4',  sub: 'FWG | C' },
    { id: 'S8',  x: 450, y: 200, label: 'S8',  sub: 'G | FWC' },
    { id: 'S5',  x: 530, y: 200, label: 'S5',  sub: 'FG | WC' },
    { id: 'S6',  x: 610, y: 200, label: 'S6',  sub: 'nothing | FWGC' }
  ];
  var pp1Edges = [
    { id: 'A', a: 'S1',  b: 'S10' }, { id: 'B', a: 'S10', b: 'S3' },
    { id: 'C', a: 'S3',  b: 'S9' },  { id: 'D', a: 'S3',  b: 'S7' },
    { id: 'E', a: 'S9',  b: 'S2' },  { id: 'F', a: 'S7',  b: 'S4' },
    { id: 'G', a: 'S2',  b: 'S8' },  { id: 'H', a: 'S4',  b: 'S8' },
    { id: 'I', a: 'S8',  b: 'S5' },  { id: 'J', a: 'S5',  b: 'S6' }
  ];
  var allPP1 = pp1Edges.map(function (e) { return e.id; });

  // Build a step list that walks one path (edge ids) through the state graph.
  function walk(name, path, nodeSeq, texts) {
    var steps = [{
      show: [], hl: [], hn: { S1: 'start', S6: 'goal', S10: '' },
      text: texts[0]
    }];
    path.forEach(function (eid, k) {
      var hn = { S1: 'start', S6: 'goal' };
      hn[nodeSeq[k + 1]] = 'cur';
      steps.push({
        show: path.slice(0, k + 1), hl: [eid], hn: hn, text: texts[k + 1]
      });
    });
    return { kind: 'graph', label: name, w: 680, h: 340, nodes: pp1Nodes, edges: pp1Edges, steps: steps };
  }

  var sol1Path = ['A', 'B', 'D', 'F', 'H', 'I', 'J'];
  var sol1Nodes = ['S1', 'S10', 'S3', 'S7', 'S4', 'S8', 'S5', 'S6'];
  var sol1Texts = [
    'Start. The farmer, wolf, goat and cabbage are all on the first shore.',
    'Crossing 1: the farmer takes the <b>goat</b> across. The wolf and cabbage stay together on the first shore, which is safe.',
    'Crossing 2: the farmer rows back <b>alone</b>.',
    'Crossing 3: the farmer takes the <b>cabbage</b> across. The wolf is alone on the first shore, which is safe.',
    'Crossing 4: the farmer brings the <b>goat</b> back. The cabbage is alone on the second shore, which is safe.',
    'Crossing 5: the farmer takes the <b>wolf</b> across. The goat is alone on the first shore, which is safe.',
    'Crossing 6: the farmer rows back <b>alone</b>, leaving the wolf and cabbage on the second shore.',
    'Crossing 7: the farmer takes the <b>goat</b> across. Everything is on the second shore. Solved in 7 crossings.'
  ];

  var sol2Path = ['A', 'B', 'C', 'E', 'G', 'I', 'J'];
  var sol2Nodes = ['S1', 'S10', 'S3', 'S9', 'S2', 'S8', 'S5', 'S6'];
  var sol2Texts = [
    'Start. The farmer, wolf, goat and cabbage are all on the first shore.',
    'Crossing 1: the farmer takes the <b>goat</b> across.',
    'Crossing 2: the farmer rows back <b>alone</b>.',
    'Crossing 3: the farmer takes the <b>wolf</b> across. The cabbage is alone on the first shore, which is safe.',
    'Crossing 4: the farmer brings the <b>goat</b> back. The wolf is alone on the second shore, which is safe.',
    'Crossing 5: the farmer takes the <b>cabbage</b> across. The goat is alone on the first shore, which is safe.',
    'Crossing 6: the farmer rows back <b>alone</b>.',
    'Crossing 7: the farmer takes the <b>goat</b> across. Solved in 7 crossings. Its toll is 5 dollars, the same as solution 1.'
  ];

  /* PP 1 (b): the whole state graph, all ten edges */
  var pp1Graph = {
    kind: 'graph', label: 'State graph of PP 1', w: 680, h: 340,
    nodes: pp1Nodes, edges: pp1Edges,
    steps: [{ show: allPP1, hl: [], hn: { S1: 'start', S6: 'goal' },
      text: 'The ten allowable states are the vertices. The ten edges are the single trips. Use the buttons in the next two figures to walk the two solutions.' }]
  };

  /* ---------- Concept 1.4: breadth-first search on the same graph ---------- */
  var bfsDist = { S1: 0, S10: 1, S3: 2, S9: 3, S7: 3, S2: 4, S4: 4, S8: 5, S5: 6, S6: 7 };
  var bfsNodes = pp1Nodes.map(function (n) { return { id: n.id, x: n.x, y: n.y, label: n.label, sub: '' }; });
  var bfsTexts = [
    'Start at S1 and give it label 0.',
    'The only neighbour of S1 is S10, so S10 gets label 1.',
    'The only new neighbour of S10 is S3, so S3 gets label 2.',
    'S3 has two new neighbours, S9 and S7. Both get label 3.',
    'S9 gives S2 the label 4, and S7 gives S4 the label 4.',
    'S2 and S4 both lead to S8, which gets label 5.',
    'S8 gives S5 the label 6.',
    'S5 gives the goal S6 the label 7. The shortest path has 7 edges, so 7 crossings is the least.'
  ];
  var bfsSteps = [];
  for (var d = 0; d <= 7; d++) {
    (function (dd) {
      var show = [], hl = [], tag = {}, hn = {};
      pp1Edges.forEach(function (e) {
        var m = Math.max(bfsDist[e.a], bfsDist[e.b]);
        if (m <= dd) show.push(e.id);
        if (m === dd) hl.push(e.id);
      });
      pp1Nodes.forEach(function (n) {
        if (bfsDist[n.id] <= dd) tag[n.id] = 'label ' + bfsDist[n.id];
        if (bfsDist[n.id] === dd) hn[n.id] = 'cur';
      });
      bfsSteps.push({ show: show, hl: hl, tag: tag, hn: hn, text: bfsTexts[dd] });
    })(d);
  }
  var bfs = { kind: 'graph', label: 'Breadth-first search from S1', w: 680, h: 340, nodes: bfsNodes, edges: pp1Edges, steps: bfsSteps };

  /* ---------- Concept 1.1: simple graph, loop, multiple edges ---------- */
  var c11 = {
    kind: 'graph', label: 'Simple graph, loop and multiple edges', w: 300, h: 250,
    nodes: [
      { id: 'u', x: 150, y: 60, label: 'u' },
      { id: 'v', x: 70, y: 190, label: 'v' },
      { id: 'w', x: 230, y: 190, label: 'w' }
    ],
    edges: [
      { id: 'uv', a: 'u', b: 'v' }, { id: 'vw', a: 'v', b: 'w' }, { id: 'uw', a: 'u', b: 'w' },
      { id: 'lp', a: 'v', b: 'v', loop: true },
      { id: 'vw2', a: 'v', b: 'w', off: 34 }
    ],
    steps: [
      { show: ['uv', 'vw', 'uw'], hl: [], hn: {}, text: 'A <b>simple graph</b>: three vertices, one edge between each pair, no loops and no repeated edges.' },
      { show: ['uv', 'vw', 'uw', 'lp'], hl: ['lp'], hn: {}, text: 'Add a <b>loop</b>: an edge from v back to v. A simple graph does not allow loops, so this graph is no longer simple.' },
      { show: ['uv', 'vw', 'uw', 'lp', 'vw2'], hl: ['vw2'], hn: {}, text: 'Add a second edge between v and w. Two or more edges between the same pair are <b>multiple edges</b>.' }
    ]
  };

  /* ---------- Concept 1.3: arcs of a digraph ---------- */
  var c13 = {
    kind: 'graph', label: 'Arcs of a digraph', w: 320, h: 220, r: 20,
    nodes: [
      { id: 'X', x: 70, y: 130, label: 'X' },
      { id: 'Y', x: 250, y: 130, label: 'Y' }
    ],
    edges: [
      { id: 'xy', a: 'X', b: 'Y', dir: true },
      { id: 'yx', a: 'Y', b: 'X', dir: true, off: 40 }
    ],
    steps: [
      { show: ['xy'], hl: ['xy'], hn: {}, text: 'An <b>arc</b> has a direction. This is the arc from X to Y.' },
      { show: ['xy', 'yx'], hl: ['yx'], hn: {}, text: 'The arc from Y to X is a <b>different</b> arc. Arcs are one-way: a move that cannot be undone is a single arc.' }
    ]
  };

  /* ---------- Exercise 1.47: eight circles ---------- */
  var eightNodes = [
    { id: 'L',  x: 70,  y: 170, label: '', sub: 'L' },
    { id: 'TL', x: 170, y: 90,  label: '', sub: 'TL' },
    { id: 'TR', x: 330, y: 90,  label: '', sub: 'TR' },
    { id: 'R',  x: 430, y: 170, label: '', sub: 'R' },
    { id: 'ML', x: 210, y: 170, label: '', sub: 'ML' },
    { id: 'MR', x: 290, y: 170, label: '', sub: 'MR' },
    { id: 'BL', x: 170, y: 250, label: '', sub: 'BL' },
    { id: 'BR', x: 330, y: 250, label: '', sub: 'BR' }
  ];
  var eightEdges = [
    { id: 'e1', a: 'L', b: 'TL' }, { id: 'e2', a: 'L', b: 'BL' }, { id: 'e3', a: 'L', b: 'ML' },
    { id: 'e4', a: 'R', b: 'TR' }, { id: 'e5', a: 'R', b: 'BR' }, { id: 'e6', a: 'R', b: 'MR' },
    { id: 'e7', a: 'TL', b: 'TR' }, { id: 'e8', a: 'BL', b: 'BR' },
    { id: 'e9', a: 'TL', b: 'ML' }, { id: 'e10', a: 'TL', b: 'MR' },
    { id: 'e11', a: 'TR', b: 'ML' }, { id: 'e12', a: 'TR', b: 'MR' },
    { id: 'e13', a: 'BL', b: 'ML' }, { id: 'e14', a: 'BL', b: 'MR' },
    { id: 'e15', a: 'BR', b: 'ML' }, { id: 'e16', a: 'BR', b: 'MR' },
    { id: 'e17', a: 'ML', b: 'MR' }
  ];
  var allEight = eightEdges.map(function (e) { return e.id; });
  var placed = [];
  var eightSteps = [{ show: allEight, hl: [], hn: {}, label: {},
    text: 'Eight circles, drawn as a graph: two circles are joined when they touch. No letter may touch its alphabet neighbour. A and H are the easiest to place: each one can touch only one forbidden letter.' }];
  var eightOrder = [
    ['ML', 'A', 'A sits in the middle at ML. It cannot touch B, so B must go to a circle that is not joined to ML: only the outer right circle R is left.'],
    ['MR', 'H', 'H sits at MR. It cannot touch G, so G must go to a circle not joined to MR: the outer left circle L.'],
    ['R', 'B', 'B goes to R. R is not joined to A (at ML), so the rule holds for A.'],
    ['L', 'G', 'G goes to L. L is not joined to H (at MR), so the rule holds for H.'],
    ['TL', 'C', 'C goes to TL. C cannot touch B or D. TL is joined to L (G), ML (A) and MR (H), so C is safe.'],
    ['BR', 'F', 'F goes to BR. F cannot touch E or G. BR is joined to R (B), ML (A) and MR (H), so F is safe.'],
    ['TR', 'E', 'E goes to TR. E cannot touch D or F. TR is joined to R (B), TL (C), ML (A) and MR (H), so E is safe.'],
    ['BL', 'D', 'D goes to BL, the last circle. D cannot touch C or E. BL is joined to L (G), BR (F), ML (A) and MR (H). Solved: no two alphabet neighbours touch.']
  ];
  eightOrder.forEach(function (step) {
    placed.push(step);
    var lab = {}, hn = {};
    placed.forEach(function (p) { lab[p[0]] = p[1]; });
    hn[step[0]] = 'cur';
    eightSteps.push({ show: allEight, hl: [], hn: hn, label: lab, text: step[2] });
  });
  var eight = { kind: 'graph', label: 'Eight circles', w: 520, h: 300, nodes: eightNodes, edges: eightEdges, steps: eightSteps };

  /* ---------- Exercise 1.48: five people ---------- */
  var pentNodes = [
    { id: 'A', x: 150, y: 40,  label: 'A' }, { id: 'B', x: 255, y: 116, label: 'B' },
    { id: 'C', x: 215, y: 240, label: 'C' }, { id: 'D', x: 85,  y: 240, label: 'D' },
    { id: 'E', x: 45,  y: 116, label: 'E' }
  ];
  var pentEdges = [
    { id: 'AB', a: 'A', b: 'B' }, { id: 'BC', a: 'B', b: 'C' }, { id: 'CD', a: 'C', b: 'D' },
    { id: 'DE', a: 'D', b: 'E' }, { id: 'EA', a: 'E', b: 'A' },
    { id: 'AC', a: 'A', b: 'C', dash: true }, { id: 'AD', a: 'A', b: 'D', dash: true },
    { id: 'BD', a: 'B', b: 'D', dash: true }, { id: 'BE', a: 'B', b: 'E', dash: true },
    { id: 'CE', a: 'C', b: 'E', dash: true }
  ];
  var solid = ['AB', 'BC', 'CD', 'DE', 'EA'];
  var dotted = ['AC', 'AD', 'BD', 'BE', 'CE'];
  var pent = {
    kind: 'graph', label: 'Five people in a circle', w: 300, h: 290,
    nodes: pentNodes, edges: pentEdges,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Five people as five points. Each pair gets a colour: <b>solid</b> if they know each other, <b>dotted</b> if they are strangers.' },
      { show: solid, hl: solid, hn: {}, text: 'Put the five in a circle. Each person knows the two neighbours beside them: the solid edges form a 5-cycle.' },
      { show: solid.concat(dotted), hl: dotted, hn: {}, text: 'Every other pair is a stranger: the dotted edges form the star. Each person has two solid and two dotted edges.' },
      { show: solid.concat(dotted), hl: ['AB', 'BC', 'AC'], hn: { A: 'cur', B: 'cur', C: 'cur' },
        text: 'Test the triple A, B, C. A knows B and B knows C, but A and C are strangers. So it is neither a solid triangle nor a dotted triangle. Every triple of the five has this mix, so the gathering works.' }
    ]
  };

  /* ---------- Exercise 1.49: four cubes, a stacking that works ---------- */
  var cubeNodes = [
    { id: 'R', x: 70,  y: 70,  label: 'R' }, { id: 'B', x: 230, y: 70,  label: 'B' },
    { id: 'G', x: 70,  y: 200, label: 'G' }, { id: 'Y', x: 230, y: 200, label: 'Y' }
  ];
  var cubeEdges = [
    { id: 'e1', a: 'R', b: 'B', off: -30, group: 'g1' }, { id: 'e2', a: 'R', b: 'B', off: 30, group: 'g1' },
    { id: 'e3', a: 'G', b: 'Y', off: 30, group: 'g1' },  { id: 'e4', a: 'G', b: 'Y', off: -30, group: 'g1' },
    { id: 'e5', a: 'G', b: 'R', off: -30, group: 'g2' }, { id: 'e6', a: 'G', b: 'R', off: 30, group: 'g2' },
    { id: 'e7', a: 'Y', b: 'B', off: 30, group: 'g2' },  { id: 'e8', a: 'Y', b: 'B', off: -30, group: 'g2' }
  ];
  var cubeTexts = [
    'Each cube has three pairs of opposite faces. H1 takes one pair per cube for front and back, H2 takes a different pair for left and right. Start with cube 1 front and back: R and B.',
    'Cube 1, front and back: R and B. Draw it as one edge of H1.',
    'Cube 2, front and back: B and R. Now R and B each have degree 2 in H1.',
    'Cube 3, front and back: G and Y.',
    'Cube 4, front and back: G and Y. H1 is two double edges. Every colour has degree 2, so H1 is 2-regular.',
    'Now H2 with cube 1, left and right: G and R. It is a different edge from H1, so the two graphs share no edge.',
    'Cube 2, left and right: R and G.',
    'Cube 3, left and right: Y and B.',
    'Cube 4, left and right: Y and B. H2 is also two double edges, also 2-regular. The stack works: H1 gives front and back, H2 gives left and right.'
  ];
  var cubeSteps = [];
  var cubeShown = [];
  var cubeIds = ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8'];
  cubeTexts.forEach(function (t, k) {
    var hl = k === 0 ? [] : [cubeIds[k - 1]];
    if (k > 0) cubeShown.push(cubeIds[k - 1]);
    var step = { show: cubeShown.slice(), hl: hl, hn: {}, text: t };
    if (k === 4) step.deg = ['e1', 'e2', 'e3', 'e4'];
    if (k === 8) step.deg = ['e5', 'e6', 'e7', 'e8'];
    cubeSteps.push(step);
  });
  var cubes = { kind: 'graph', label: 'Cube graph H1 and H2', w: 300, h: 260, nodes: cubeNodes, edges: cubeEdges, steps: cubeSteps };

  /* ---------- Exercise 1.50: why the cubes of Fig 1.62 fail ---------- */
  var caseNodes = [
    { id: 'R', x: 70,  y: 70,  label: 'R' }, { id: 'B', x: 250, y: 70,  label: 'B' },
    { id: 'G', x: 70,  y: 200, label: 'G' }, { id: 'Y', x: 250, y: 200, label: 'Y' }
  ];
  var caseEdges = [
    { id: 'c1YR', a: 'R', b: 'Y', off: -26 }, { id: 'c2RY', a: 'R', b: 'Y', off: 26 },
    { id: 'c1GB', a: 'G', b: 'B', off: -26 }, { id: 'c2BG', a: 'G', b: 'B', off: 26 },
    { id: 'c1GR', a: 'G', b: 'R', off: -34 }, { id: 'c2GR', a: 'G', b: 'R' }, { id: 'c3RG', a: 'G', b: 'R', off: 34 },
    { id: 'c3YB', a: 'Y', b: 'B' }, { id: 'c4YG', a: 'Y', b: 'G' }, { id: 'c4BR', a: 'B', b: 'R' }
  ];
  var caseSteps = [
    { show: [], hl: [], hn: {}, cand: [], text: 'Cubes 3 and 4 have the same colour top and bottom (Y and Y, B and B). So only their side pairs can be used, and each of these cubes gives one edge to H1 and one to H2. There are four ways to split them. Try each one.' },
    { show: ['c3RG', 'c4YG'], hl: ['c3RG', 'c4YG'], hn: {}, deg: ['c3RG', 'c4YG'], text: '<b>Case 1.</b> H1 takes R and G from cube 3, and Y and G from cube 4. G now has degree 2, which is full.' },
    { show: ['c3RG', 'c4YG'], hl: ['c3RG', 'c4YG'], cand: ['c1YR', 'c2RY'], hn: { Y: 'bad' }, deg: ['c3RG', 'c4YG', 'c1YR', 'c2RY'], text: 'Cubes 1 and 2 must avoid G. The only edges left are Y and R (cube 1) and R and Y (cube 2). Y would reach degree 3. <b>Case 1 fails.</b>' },
    { show: ['c3RG', 'c4BR'], hl: ['c3RG', 'c4BR'], hn: {}, deg: ['c3RG', 'c4BR'], text: '<b>Case 2.</b> H1 takes R and G from cube 3, and B and R from cube 4. R is now full.' },
    { show: ['c3RG', 'c4BR', 'c1GB', 'c2BG'], hl: ['c3RG', 'c4BR'], cand: ['c1GB', 'c2BG'], hn: { B: 'bad' }, deg: ['c3RG', 'c4BR', 'c1GB', 'c2BG'], text: 'Cubes 1 and 2 must avoid R. Only G and B (cube 1) and B and G (cube 2) are left. B would reach degree 3. <b>Case 2 fails.</b>' },
    { show: ['c3YB', 'c4YG'], hl: ['c3YB', 'c4YG'], hn: {}, deg: ['c3YB', 'c4YG'], text: '<b>Case 3.</b> H1 takes Y and B from cube 3, and Y and G from cube 4. Y is now full.' },
    { show: ['c3YB', 'c4YG', 'c1GR', 'c2GR'], hl: ['c3YB', 'c4YG'], cand: ['c1GR', 'c2GR'], hn: { G: 'bad' }, deg: ['c3YB', 'c4YG', 'c1GR', 'c2GR'], text: 'Cubes 1 and 2 must avoid Y. Every edge they can still give touches G. In this example G reaches degree 3. <b>Case 3 fails.</b>' },
    { show: ['c3YB', 'c4BR'], hl: ['c3YB', 'c4BR'], hn: {}, deg: ['c3YB', 'c4BR'], text: '<b>Case 4.</b> H1 takes Y and B from cube 3, and B and R from cube 4. B is now full.' },
    { show: ['c3YB', 'c4BR', 'c1YR', 'c2GR'], hl: ['c3YB', 'c4BR'], cand: ['c1YR', 'c2GR'], hn: { R: 'bad' }, deg: ['c3YB', 'c4BR', 'c1YR', 'c2GR'], text: 'Cubes 1 and 2 must avoid B. Every edge they can still give touches R. In this example R reaches degree 3. <b>Case 4 fails.</b>' },
    { show: [], hl: [], hn: {}, text: 'All four cases fail. H1 can never be 2-regular, so the cubes of Fig 1.62 have <b>no stacking</b>. H2 is whatever edges remain, so checking H1 is enough.' }
  ];
  var caseAnalysis = { kind: 'graph', label: 'Case analysis for Fig 1.62', w: 320, h: 260, nodes: caseNodes, edges: caseEdges, steps: caseSteps };

  /* ---------- PP 2: jealous husbands (boat with two seats) ---------- */
  var pp2 = {
    kind: 'boat', label: 'Jealous husbands, five crossings',
    states: [
      { L: ['H1', 'H2', 'W1', 'W2'], R: [], boat: 'L' },
      { L: ['H2', 'W2'], R: ['H1', 'W1'], boat: 'R' },
      { L: ['H1', 'H2', 'W2'], R: ['W1'], boat: 'L' },
      { L: ['W2'], R: ['H1', 'H2', 'W1'], boat: 'R' },
      { L: ['H2', 'W2'], R: ['H1', 'W1'], boat: 'L' },
      { L: [], R: ['H1', 'H2', 'W1', 'W2'], boat: 'R' }
    ],
    texts: [
      'Start. Everyone is on the first shore, and the boat is there too.',
      'Crossing 1: H1 and W1 go across together. H1 is with his own wife, so the rule holds.',
      'Crossing 2: H1 rows back alone.',
      'Crossing 3: H1 and H2 go across. W1 is on the second shore with H2, but H1 is there too, so the rule holds.',
      'Crossing 4: H2 rows back alone.',
      'Crossing 5: H2 and W2 go across together. Everyone is on the second shore. Solved in five crossings.'
    ]
  };

  /* ---------- PP 3: three jealous wives (boat with two seats), 11 crossings ---------- */
  var pp3 = {
    kind: 'boat', label: 'Three jealous wives, eleven crossings',
    states: [
      { L: ['H1', 'H2', 'H3', 'W1', 'W2', 'W3'], R: [], boat: 'L' },
      { L: ['H3', 'W1', 'W2', 'W3'], R: ['H1', 'H2'], boat: 'R' },
      { L: ['H1', 'H3', 'W1', 'W2', 'W3'], R: ['H2'], boat: 'L' },
      { L: ['W1', 'W2', 'W3'], R: ['H1', 'H2', 'H3'], boat: 'R' },
      { L: ['H1', 'W1', 'W2', 'W3'], R: ['H2', 'H3'], boat: 'L' },
      { L: ['H1', 'W1'], R: ['H2', 'H3', 'W2', 'W3'], boat: 'R' },
      { L: ['H1', 'H2', 'W1', 'W2'], R: ['H3', 'W3'], boat: 'L' },
      { L: ['H1', 'H2'], R: ['H3', 'W1', 'W2', 'W3'], boat: 'R' },
      { L: ['H1', 'H2', 'H3'], R: ['W1', 'W2', 'W3'], boat: 'L' },
      { L: ['H3'], R: ['H1', 'H2', 'W1', 'W2', 'W3'], boat: 'R' },
      { L: ['H1', 'H3'], R: ['H2', 'W1', 'W2', 'W3'], boat: 'L' },
      { L: [], R: ['H1', 'H2', 'H3', 'W1', 'W2', 'W3'], boat: 'R' }
    ],
    texts: [
      'Start. All six are on the first shore.',
      'Crossing 1: H1 and H2 go across.',
      'Crossing 2: H1 rows back.',
      'Crossing 3: H1 and H3 go across.',
      'Crossing 4: H1 rows back.',
      'Crossing 5: W2 and W3 go across. H2 and H3 wait on the second shore with their own wives, so the rule holds.',
      'Crossing 6: H2 and W2 come back.',
      'Crossing 7: W1 and W2 go across.',
      'Crossing 8: H3 rows back.',
      'Crossing 9: H1 and H2 go across.',
      'Crossing 10: H1 rows back.',
      'Crossing 11: H1 and H3 go across. Everyone is on the second shore. Solved in eleven crossings, the least possible.'
    ]
  };

  /* ---------- PP 4: water jugs ---------- */
  var pp4 = {
    kind: 'jugs', label: 'Water jugs', caps: [3, 5],
    states: [[0, 0], [3, 0], [0, 3], [3, 3], [1, 5]],
    texts: [
      'Start. Both jugs are empty: state (0, 0).',
      'Fill the 3-gallon jug to the top: state (3, 0).',
      'Pour the 3-gallon jug into the 5-gallon jug. The 5-gallon jug takes all 3 gallons: state (0, 3).',
      'Fill the 3-gallon jug again: state (3, 3).',
      'Pour from the 3-gallon jug into the 5-gallon jug. It has room for 2 more (3 + 2 = 5), so 1 gallon stays behind: state (1, 5). Done.'
    ]
  };

  /* ================= Section 2: degrees, paths and distance ================= */

  /* handshake: add the edges one by one, watch the degrees and the running sum */
  var hexNodes = [
    { id: '1', x: 200, y: 40, label: '1' }, { id: '2', x: 295, y: 95, label: '2' },
    { id: '3', x: 295, y: 205, label: '3' }, { id: '4', x: 200, y: 260, label: '4' },
    { id: '5', x: 105, y: 205, label: '5' }, { id: '6', x: 105, y: 95, label: '6' }
  ];
  var hexEdges = [
    { id: 'a', a: '1', b: '2' }, { id: 'b', a: '2', b: '3' }, { id: 'c', a: '3', b: '4' },
    { id: 'd', a: '4', b: '5' }, { id: 'e', a: '5', b: '6' }, { id: 'f', a: '6', b: '1' },
    { id: 'g', a: '1', b: '4' }, { id: 'h', a: '2', b: '5' }
  ];
  var hexIds = hexEdges.map(function (e) { return e.id; });
  var hsteps = [];
  for (var k = 0; k <= hexIds.length; k++) {
    (function (kk) {
      var shown = hexIds.slice(0, kk);
      hsteps.push({
        show: shown, hl: kk ? [hexIds[kk - 1]] : [], hn: {}, deg: shown,
        text: kk === 0
          ? 'No edges yet: every degree is 0, and the sum of degrees is 0.'
          : 'Edge ' + kk + ' joins two vertices, so it adds 1 to each of their degrees. Sum of degrees after ' + kk + ' edges: <b>' + (2 * kk) + '</b>. Each edge is counted twice, so the sum is always twice the number of edges.'
      });
    })(k);
  }
  var hand = { kind: 'graph', label: 'Handshake lemma, edge by edge', w: 400, h: 300, nodes: hexNodes, edges: hexEdges, steps: hsteps };

  /* distance from A by BFS, and the eccentricity of A */
  var dNodes = [
    { id: 'A', x: 50, y: 150, label: 'A' }, { id: 'B', x: 150, y: 150, label: 'B' },
    { id: 'C', x: 250, y: 150, label: 'C' }, { id: 'D', x: 350, y: 150, label: 'D' },
    { id: 'E', x: 150, y: 50, label: 'E' }, { id: 'F', x: 250, y: 250, label: 'F' }
  ];
  var dEdges = [
    { id: 'AB', a: 'A', b: 'B' }, { id: 'BC', a: 'B', b: 'C' }, { id: 'CD', a: 'C', b: 'D' },
    { id: 'BE', a: 'B', b: 'E' }, { id: 'CF', a: 'C', b: 'F' }, { id: 'DF', a: 'D', b: 'F' }
  ];
  var dDist = { A: 0, B: 1, E: 2, C: 2, D: 3, F: 3 };
  var dTexts = [
    'Start at A. Its distance from itself is 0.',
    'The neighbours of A are reached in 1 step: B is at distance 1.',
    'From B we reach C and E in 2 steps. Distance 2 for both.',
    'From C and F we reach D in 3 steps. Distance 3 for D and F.',
    'Nothing is left. The largest distance from A is 3, so the <b>eccentricity</b> of A is 3.'
  ];
  var dsteps = [];
  for (var d2 = 0; d2 <= 3; d2++) {
    (function (dd) {
      var show = [], hl = [], tag = {}, hn = {};
      dEdges.forEach(function (e) {
        var m = Math.max(dDist[e.a], dDist[e.b]);
        if (m <= dd) show.push(e.id);
        if (m === dd) hl.push(e.id);
      });
      dNodes.forEach(function (n) {
        if (dDist[n.id] <= dd) tag[n.id] = 'distance ' + dDist[n.id];
        if (dDist[n.id] === dd) hn[n.id] = 'cur';
      });
      dsteps.push({ show: show, hl: hl, tag: tag, hn: hn, text: dTexts[dd] });
    })(d2);
  }
  dsteps.push({ show: dEdges.map(function (e) { return e.id; }), hl: [], tag: { A: 'eccentricity 3' }, hn: { A: 'start' },
    text: dTexts[4] });
  var dist = { kind: 'graph', label: 'Distances from A', w: 400, h: 300, nodes: dNodes, edges: dEdges, steps: dsteps };

  /* PP 15: the circulant graph C7(1,2): every vertex has degree 4, and any two vertices are at distance at most 2 */
  var heptNodes = [];
  for (var i7 = 0; i7 < 7; i7++) {
    var ang = -Math.PI / 2 + 2 * Math.PI * i7 / 7;
    heptNodes.push({ id: String(i7), x: Math.round(200 + 120 * Math.cos(ang)), y: Math.round(160 + 120 * Math.sin(ang)), label: String(i7) });
  }
  var heptEdges = [], heptAll = [];
  for (var j7 = 0; j7 < 7; j7++) {
    heptEdges.push({ id: 'e' + j7, a: String(j7), b: String((j7 + 1) % 7) });
    heptEdges.push({ id: 'f' + j7, a: String(j7), b: String((j7 + 2) % 7) });
  }
  heptEdges.forEach(function (e) { heptAll.push(e.id); });
  var pp15 = {
    kind: 'graph', label: 'Circulant graph on seven vertices', w: 400, h: 330, nodes: heptNodes, edges: heptEdges,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Seven vertices. Each vertex is joined to the two vertices on either side of it on the circle, and to the two vertices after those. Every vertex has degree 4, which is at least (7 - 1) / 2 = 3.' },
      { show: heptAll, hl: ['e0', 'e6', 'f0', 'f5'], hn: { 0: 'cur' }, text: 'Vertex 0 has four neighbours: 1, 2, 5 and 6.' },
      { show: heptAll, hl: [], hn: { 0: 'start', 3: 'goal' }, text: 'Take 0 and 3. They are not adjacent, so their distance is at least 2. The claim is that it is exactly 2.' },
      { show: heptAll, hl: ['e0', 'f1'], hn: { 0: 'start', 3: 'goal', 1: 'cur' }, text: 'Vertex 1 is a neighbour of both 0 and 3, so the path 0 to 1 to 3 has length 2. The degree bound forces a common neighbour for every non-adjacent pair, so the diameter is at most 2.' }
    ]
  };

  /* Concept 2.4: a graph's maximum possible edges and the sum of degrees for a few families */
  /* ================= Chapter 0 exercises (Wilson) ================= */
  function stepsFrom(edges, texts, degFinal) {
    var ids = edges.map(function (e) { return e.id; });
    var out = [{ show: [], hl: [], hn: {}, deg: [], text: texts[0] }];
    ids.forEach(function (id, k) {
      out.push({ show: ids.slice(0, k + 1), hl: [id], hn: {}, deg: ids.slice(0, k + 1), text: texts[k + 1] });
    });
    return out;
  }

  /* 0.1 (i): Fig 0.3, degrees of P, Q, R, S, T */
  var f03Nodes = [
    { id: 'P', x: 60, y: 60, label: 'P' }, { id: 'Q', x: 240, y: 60, label: 'Q' },
    { id: 'R', x: 340, y: 150, label: 'R' }, { id: 'S', x: 240, y: 240, label: 'S' },
    { id: 'T', x: 60, y: 240, label: 'T' }
  ];
  var f03Edges = [
    { id: 'PQ', a: 'P', b: 'Q' }, { id: 'PT', a: 'P', b: 'T' }, { id: 'PS', a: 'P', b: 'S' },
    { id: 'QS', a: 'Q', b: 'S' }, { id: 'QT', a: 'Q', b: 'T' }, { id: 'QR', a: 'Q', b: 'R' },
    { id: 'ST', a: 'S', b: 'T' }, { id: 'SR', a: 'S', b: 'R' }
  ];
  var ex01i = { kind: 'graph', label: 'Fig 0.3', w: 400, h: 300, nodes: f03Nodes, edges: f03Edges,
    steps: stepsFrom(f03Edges, [
      'Fig 0.3: 5 vertices and 8 edges once all are drawn. Watch the degrees build up. Start with no edges.',
      'Edge PQ: P and Q each gain 1.',
      'Edge PT: P has degree 2 now.',
      'Edge PS: P has degree 3, as the book says. S gains 1.',
      'Edge QS: Q and S gain 1.',
      'Edge QT: Q has degree 3 so far.',
      'Edge QR: Q has degree 4, as the book says. R gains 1.',
      'Edge ST: S and T gain 1.',
      'Edge SR: S and R gain 1. Final degrees: P 3, Q 4, R 2, S 4, T 3. Sum 16 = 2 times 8 edges.'
    ]).map(function (s, k) { if (k === 8) s.deg = f03Edges.map(function (e) { return e.id; }); return s; }) };

  /* 0.1 (ii): Fig 0.14, a tree on six vertices with five edges */
  var f14Nodes = [
    { id: 'A', x: 60, y: 40, label: 'A' }, { id: 'B', x: 140, y: 40, label: 'B' }, { id: 'C', x: 220, y: 40, label: 'C' },
    { id: 'D', x: 100, y: 160, label: 'D' }, { id: 'E', x: 300, y: 160, label: 'E' }, { id: 'F', x: 160, y: 250, label: 'F' }
  ];
  var f14Edges = [
    { id: 'AD', a: 'A', b: 'D' }, { id: 'BD', a: 'B', b: 'D' }, { id: 'CD', a: 'C', b: 'D' },
    { id: 'CE', a: 'C', b: 'E' }, { id: 'CF', a: 'C', b: 'F' }
  ];
  var ex01ii = { kind: 'graph', label: 'Fig 0.14, a tree', w: 360, h: 290, nodes: f14Nodes, edges: f14Edges,
    steps: stepsFrom(f14Edges, [
      'Fig 0.14: six vertices, and the tree has five edges (one fewer than the vertices).',
      'Edge AD: A and D are both ends.',
      'Edge BD: D now has two edges.',
      'Edge CD: D has degree 3.',
      'Edge CE: C has degree 2 so far.',
      'Edge CF: C has degree 3. Final degrees: A 1, B 1, C 3, D 3, E 1, F 1. Sum 10 = 2 times 5 edges.'
    ]).map(function (s, k) { if (k === 5) s.deg = f14Edges.map(function (e) { return e.id; }); return s; }) };

  /* 0.2: road system, Fig 0.15 */
  var f15Nodes = [
    { id: 'P', x: 60, y: 60, label: 'P' }, { id: 'Q', x: 200, y: 40, label: 'Q' }, { id: 'R', x: 340, y: 60, label: 'R' },
    { id: 'S', x: 120, y: 220, label: 'S' }, { id: 'T', x: 280, y: 220, label: 'T' }
  ];
  var f15Edges = [
    { id: 'PQ', a: 'P', b: 'Q' }, { id: 'QR', a: 'Q', b: 'R' }, { id: 'RT', a: 'R', b: 'T' },
    { id: 'TS', a: 'T', b: 'S' }, { id: 'SP', a: 'S', b: 'P' }, { id: 'QS', a: 'Q', b: 'S' }, { id: 'QT', a: 'Q', b: 'T' }
  ];
  var ex02 = { kind: 'graph', label: 'Fig 0.15, road system', w: 400, h: 290, nodes: f15Nodes, edges: f15Edges,
    steps: stepsFrom(f15Edges, [
      'Fig 0.15: junctions are vertices, roads are edges. Start with no roads drawn.',
      'Outer road PQ.',
      'Outer road QR.',
      'Outer road RT.',
      'Outer road TS.',
      'Outer road SP. The outer loop is now complete.',
      'Inner road QS.',
      'Inner road QT. Final: 5 vertices, 7 edges. Degrees P 2, Q 4, R 2, S 3, T 3. Sum 14 = 2 times 7.'
    ]).map(function (s, k) { if (k === 7) s.deg = f15Edges.map(function (e) { return e.id; }); return s; }) };

  /* 0.3: carbon skeletons of C4H10 (butane and isobutane); H atoms are the sub labels */
  var butNodes = [
    { id: 'C1', x: 60, y: 130, label: 'C', sub: 'CH3' }, { id: 'C2', x: 160, y: 130, label: 'C', sub: 'CH2' },
    { id: 'C3', x: 260, y: 130, label: 'C', sub: 'CH2' }, { id: 'C4', x: 360, y: 130, label: 'C', sub: 'CH3' }
  ];
  var butEdges = [
    { id: 'a', a: 'C1', b: 'C2' }, { id: 'b', a: 'C2', b: 'C3' }, { id: 'c', a: 'C3', b: 'C4' }
  ];
  var ex03a = { kind: 'graph', label: 'Butane skeleton', w: 420, h: 220, nodes: butNodes, edges: butEdges,
    steps: [
      { show: [], hl: [], hn: {}, text: 'n-butane (C4H10): the four carbons form a path, and each carbon also carries hydrogens. The hydrogens are the leaves of the full tree.' },
      { show: ['a'], hl: ['a'], hn: {}, text: 'C1 to C2.' },
      { show: ['a', 'b'], hl: ['b'], hn: {}, text: 'C2 to C3.' },
      { show: ['a', 'b', 'c'], hl: ['c'], hn: {}, text: 'C3 to C4. The carbon skeleton is a tree with 4 vertices and 3 edges. C1 and C4 have 3 hydrogens each, C2 and C3 have 2.' }
    ] };

  var isoNodes = [
    { id: 'C0', x: 210, y: 120, label: 'C', sub: 'CH' }, { id: 'C1', x: 80, y: 60, label: 'C', sub: 'CH3' },
    { id: 'C2', x: 340, y: 60, label: 'C', sub: 'CH3' }, { id: 'C3', x: 210, y: 220, label: 'C', sub: 'CH3' }
  ];
  var isoEdges = [
    { id: 'x', a: 'C0', b: 'C1' }, { id: 'y', a: 'C0', b: 'C2' }, { id: 'z', a: 'C0', b: 'C3' }
  ];
  var ex03b = { kind: 'graph', label: 'Isobutane skeleton', w: 420, h: 280, nodes: isoNodes, edges: isoEdges,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Isobutane (the other C4H10): a central carbon joined to three carbons, which gives a tree with a degree 3 vertex.' },
      { show: ['x'], hl: ['x'], hn: {}, text: 'The central carbon to the first outer carbon.' },
      { show: ['x', 'y'], hl: ['y'], hn: {}, text: 'The central carbon to the second outer carbon.' },
      { show: ['x', 'y', 'z'], hl: ['z'], hn: {}, text: 'The central carbon to the third outer carbon. Four carbons, three edges, one vertex of degree 3. This is a different tree from butane.' }
    ] };

  /* 0.4: family tree, Fig 0.17 */
  var famNodes = [
    { id: 'John', x: 210, y: 30, label: 'John' }, { id: 'Joe', x: 60, y: 110, label: 'Joe' },
    { id: 'Jean', x: 150, y: 110, label: 'Jean' }, { id: 'Jane', x: 240, y: 110, label: 'Jane' },
    { id: 'Jill', x: 340, y: 110, label: 'Jill' }, { id: 'Jenny', x: 60, y: 200, label: 'Jenny' },
    { id: 'Kenny', x: 150, y: 200, label: 'Kenny' }, { id: 'Bill', x: 300, y: 200, label: 'Bill' },
    { id: 'Ben', x: 380, y: 200, label: 'Ben' }
  ];
  var famEdges = [
    { id: 'JJoe', a: 'John', b: 'Joe' }, { id: 'JJean', a: 'John', b: 'Jean' }, { id: 'JJane', a: 'John', b: 'Jane' },
    { id: 'JJill', a: 'John', b: 'Jill' }, { id: 'JoeJenny', a: 'Joe', b: 'Jenny' }, { id: 'JeanKenny', a: 'Jean', b: 'Kenny' },
    { id: 'JillBill', a: 'Jill', b: 'Bill' }, { id: 'JillBen', a: 'Jill', b: 'Ben' }
  ];
  var ex04 = { kind: 'graph', label: 'Family tree', w: 440, h: 250, nodes: famNodes, edges: famEdges,
    steps: stepsFrom(famEdges, [
      'Fig 0.17: each person is a vertex and each parent-child link is an edge. The result is a tree: connected, with no cycles.',
      'John to Joe.', 'John to Jean.', 'John to Jane.', 'John to Jill.',
      'Joe to Jenny.', 'Jean to Kenny.', 'Jill to Bill.', 'Jill to Ben. Nine vertices, eight edges. The family tree is a tree.'
    ]) };

  /* 0.5: digraph of who likes whom */
  var likeNodes = [
    { id: 'John', x: 60, y: 60, label: 'John' }, { id: 'Joe', x: 60, y: 240, label: 'Joe' },
    { id: 'Jean', x: 220, y: 60, label: 'Jean' }, { id: 'Joan', x: 220, y: 240, label: 'Joan' },
    { id: 'Jane', x: 380, y: 150, label: 'Jane' }
  ];
  var likeEdges = [
    { id: 'jJoan', a: 'John', b: 'Joan', dir: true }, { id: 'jJean', a: 'John', b: 'Jean', dir: true },
    { id: 'jJane', a: 'John', b: 'Jane', dir: true }, { id: 'eJane', a: 'Joe', b: 'Jane', dir: true },
    { id: 'eJoan', a: 'Joe', b: 'Joan', dir: true }, { id: 'ljJoan', a: 'Jean', b: 'Joan', dir: true, off: 26 },
    { id: 'ljJean', a: 'Joan', b: 'Jean', dir: true, off: 26 }
  ];
  var ex05 = { kind: 'graph', label: 'Who likes whom', w: 440, h: 290, nodes: likeNodes, edges: likeEdges,
    steps: stepsFrom(likeEdges, [
      'Each arrow is an arc: "likes" goes from the person who likes to the person liked. Start with no arcs.',
      'John likes Joan.', 'John likes Jean.', 'John likes Jane.', 'Joe likes Jane.', 'Joe likes Joan.',
      'Jean likes Joan.', 'Joan likes Jean. Both arcs are present, so Jean and Joan like each other. Seven arcs in all.'
    ]) };

  /* 0.6: digraph of predators and prey */
  var preyNodes = [
    { id: 'snakes', x: 60, y: 60, label: 'snakes', sub: '' }, { id: 'frogs', x: 200, y: 60, label: 'frogs', sub: '' },
    { id: 'birds', x: 60, y: 230, label: 'birds', sub: '' }, { id: 'spiders', x: 200, y: 230, label: 'spiders', sub: '' },
    { id: 'insects', x: 340, y: 150, label: 'insects', sub: '' }, { id: 'snails', x: 340, y: 40, label: 'snails', sub: '' }
  ];
  var preyEdges = [
    { id: 'sf', a: 'snakes', b: 'frogs', dir: true }, { id: 'bs', a: 'birds', b: 'spiders', dir: true },
    { id: 'bi', a: 'birds', b: 'insects', dir: true }, { id: 'si', a: 'spiders', b: 'insects', dir: true },
    { id: 'fn', a: 'frogs', b: 'snails', dir: true }, { id: 'fs', a: 'frogs', b: 'spiders', dir: true },
    { id: 'fi', a: 'frogs', b: 'insects', dir: true }
  ];
  var ex06 = { kind: 'graph', label: 'Predators and prey', w: 420, h: 290, nodes: preyNodes, edges: preyEdges,
    steps: stepsFrom(preyEdges, [
      'Each arc goes from the predator to its prey. Start with no arcs.',
      'Snakes eat frogs.', 'Birds eat spiders.', 'Birds eat insects.', 'Spiders eat insects.',
      'Frogs eat snails.', 'Frogs eat spiders.', 'Frogs eat insects. Seven arcs, six vertices.'
    ]) };

  return {
    'ex01i': ex01i, 'ex01ii': ex01ii, 'ex02': ex02, 'ex03a': ex03a, 'ex03b': ex03b,
    'ex04': ex04, 'ex05': ex05, 'ex06': ex06,
  
    'c11': c11, 'c13': c13, 'bfs': bfs,
    's2-hand': hand, 's2-dist': dist, 's2-pp15': pp15,
    'pp1-graph': pp1Graph, 'pp1-sol1': walk('Solution 1 of PP 1', sol1Path, sol1Nodes, sol1Texts),
    'pp1-sol2': walk('Solution 2 of PP 1', sol2Path, sol2Nodes, sol2Texts),
    'eight': eight, 'pent': pent, 'cubes': cubes, 'case150': caseAnalysis,
    'pp2': pp2, 'pp3': pp3, 'pp4': pp4
  };
})();

/* ================= New-term examples (added for sections 1 and 2) ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  function allIds(edges) { return edges.map(function (e) { return e.id; }); }

  /* walk, path, cycle */
  var wN = [
    { id: 'A', x: 60, y: 120, label: 'A' }, { id: 'B', x: 180, y: 40, label: 'B' },
    { id: 'C', x: 300, y: 120, label: 'C' }, { id: 'D', x: 180, y: 210, label: 'D' }
  ];
  var wE = [
    { id: 'AB', a: 'A', b: 'B' }, { id: 'BC', a: 'B', b: 'C' },
    { id: 'CD', a: 'C', b: 'D' }, { id: 'DA', a: 'D', b: 'A' }
  ];
  C.walkdemo = { kind: 'graph', label: 'Walk, path and cycle', w: 360, h: 260, nodes: wN, edges: wE, steps: [
    { show: [], hl: [], hn: {}, text: 'Example graph: four vertices A, B, C, D. A <b>walk</b> moves along edges one after another. Start with no edges highlighted.' },
    { show: ['AB'], hl: ['AB'], hn: { A: 'start' }, text: 'Walk step 1: go from A to B.' },
    { show: ['AB', 'BC'], hl: ['BC'], hn: { C: 'cur' }, text: 'Walk step 2: go from B to C.' },
    { show: ['AB', 'BC', 'CD', 'DA', 'AB'], hl: ['AB'], hn: {}, text: 'A walk may repeat. This walk goes A, B, C, D, A, B. The edge AB is used twice.' },
    { show: ['AB', 'BC', 'CD'], hl: ['CD'], hn: {}, text: 'A <b>path</b> never repeats a vertex. The path A, B, C, D visits each vertex once.' },
    { show: ['AB', 'BC', 'CD', 'DA'], hl: ['DA'], hn: {}, text: 'A <b>cycle</b> is a closed path. It is A, B, C, D, A. It starts and ends at A, and no other vertex repeats.' }
  ] };

  /* Eulerian walk on a bowtie (all degrees even) */
  var eN = [
    { id: 'Cn', x: 180, y: 130, label: 'C' }, { id: 'L1', x: 100, y: 60, label: 'L1' }, { id: 'L2', x: 100, y: 200, label: 'L2' },
    { id: 'R1', x: 260, y: 60, label: 'R1' }, { id: 'R2', x: 260, y: 200, label: 'R2' }
  ];
  var eE = [
    { id: 'e1', a: 'Cn', b: 'L1' }, { id: 'e2', a: 'L1', b: 'L2' }, { id: 'e3', a: 'L2', b: 'Cn' },
    { id: 'e4', a: 'Cn', b: 'R1' }, { id: 'e5', a: 'R1', b: 'R2' }, { id: 'e6', a: 'R2', b: 'Cn' }
  ];
  C.euler = { kind: 'graph', label: 'Eulerian walk', w: 360, h: 260, nodes: eN, edges: eE, steps: [
    { show: [], hl: [], hn: { Cn: 'start' }, text: 'Every vertex here has even degree. The walk must use each edge once and end where it started. The walk starts at C.' },
    { show: ['e1'], hl: ['e1'], hn: {}, text: 'Use edge C to L1.' },
    { show: ['e1', 'e2'], hl: ['e2'], hn: {}, text: 'Use edge L1 to L2.' },
    { show: ['e1', 'e2', 'e3'], hl: ['e3'], hn: {}, text: 'Use edge L2 to C. We are back at C.' },
    { show: ['e1', 'e2', 'e3', 'e4'], hl: ['e4'], hn: {}, text: 'Use edge C to R1.' },
    { show: ['e1', 'e2', 'e3', 'e4', 'e5'], hl: ['e5'], hn: {}, text: 'Use edge R1 to R2.' },
    { show: allIds(eE), hl: ['e6'], hn: { Cn: 'goal' }, text: 'Use edge R2 to C. Every edge was used once, and the walk ends at C. The walk is Eulerian.' }
  ] };

  /* Hamiltonian cycle on a five-vertex cycle */
  var hN = [];
  var hLabels = ['A', 'B', 'C', 'D', 'E'];
  var hPos = [[150, 40], [255, 116], [215, 240], [85, 240], [45, 116]];
  hLabels.forEach(function (l, i) { hN.push({ id: l, x: hPos[i][0], y: hPos[i][1], label: l }); });
  var hE = [
    { id: 'AB', a: 'A', b: 'B' }, { id: 'BC', a: 'B', b: 'C' }, { id: 'CD', a: 'C', b: 'D' },
    { id: 'DE', a: 'D', b: 'E' }, { id: 'EA', a: 'E', b: 'A' }
  ];
  C.hamil = { kind: 'graph', label: 'Hamiltonian cycle', w: 300, h: 290, nodes: hN, edges: hE, steps: [
    { show: [], hl: [], hn: {}, text: 'Five vertices. A <b>Hamiltonian cycle</b> visits every vertex once and returns to the start.' },
    { show: ['AB', 'BC', 'CD', 'DE'], hl: ['DE'], hn: { A: 'start', E: 'cur' }, text: 'A path A, B, C, D, E visits every vertex. But it does not return to A, so it is not a cycle.' },
    { show: allIds(hE), hl: ['EA'], hn: { A: 'start', E: 'goal' }, text: 'Add the edge E to A. Now the walk is a cycle. It visits every vertex once, so it is Hamiltonian.' }
  ] };

  /* connected and disconnected */
  var cN = [
    { id: 'a', x: 70, y: 70, label: 'a' }, { id: 'b', x: 170, y: 70, label: 'b' }, { id: 'c', x: 120, y: 160, label: 'c' },
    { id: 'd', x: 260, y: 210, label: 'd' }, { id: 'e', x: 340, y: 110, label: 'e' }
  ];
  var cE = [
    { id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }, { id: 'ca', a: 'c', b: 'a' }, { id: 'de', a: 'd', b: 'e' }
  ];
  C.connected = { kind: 'graph', label: 'Connected and disconnected', w: 380, h: 260, nodes: cN, edges: cE, steps: [
    { show: [], hl: [], hn: {}, text: 'Two pieces. The first piece is a, b and c. The second piece is d and e. Start with no edges.' },
    { show: ['ab', 'bc', 'ca'], hl: ['ca'], hn: {}, text: 'Inside the first piece, every pair is joined by a path. The first piece is connected.' },
    { show: ['ab', 'bc', 'ca', 'de'], hl: ['de'], hn: {}, text: 'The second piece is joined separately. No path joins a to d. So the whole graph is <b>disconnected</b>.' }
  ] };

  /* planar: K4 drawn with no crossings */
  var pN = [
    { id: 'A', x: 200, y: 40, label: 'A' }, { id: 'B', x: 80, y: 220, label: 'B' },
    { id: 'C', x: 320, y: 220, label: 'C' }, { id: 'D', x: 200, y: 150, label: 'D' }
  ];
  var pE = [
    { id: 'AB', a: 'A', b: 'B' }, { id: 'BC', a: 'B', b: 'C' }, { id: 'CA', a: 'C', b: 'A' },
    { id: 'DA', a: 'D', b: 'A' }, { id: 'DB', a: 'D', b: 'B' }, { id: 'DC', a: 'D', b: 'C' }
  ];
  C.planar = { kind: 'graph', label: 'K₄ drawn without crossings', w: 400, h: 270, nodes: pN, edges: pE, steps: [
    { show: ['AB', 'BC', 'CA'], hl: ['AB', 'BC', 'CA'], hn: {}, text: 'Draw the outer triangle first.' },
    { show: allIds(pE), hl: ['DA', 'DB', 'DC'], hn: { D: 'cur' }, text: 'Put D inside the triangle and join it to A, B and C. No two edges cross. So this graph is <b>planar</b>.' }
  ] };

  /* colouring: two colours on a path with four vertices */
  var kN = [
    { id: '1', x: 60, y: 130, label: '1' }, { id: '2', x: 160, y: 130, label: '2' },
    { id: '3', x: 260, y: 130, label: '3' }, { id: '4', x: 360, y: 130, label: '4' }
  ];
  var kE = [ { id: 'a', a: '1', b: '2' }, { id: 'b', a: '2', b: '3' }, { id: 'c', a: '3', b: '4' } ];
  C.colour = { kind: 'graph', label: 'Colouring a path', w: 420, h: 220, nodes: kN, edges: kE, steps: [
    { show: allIds(kE), hl: [], hn: {}, text: 'Colouring: give each vertex a colour. No edge may join two vertices of the same colour. Here are four vertices in a row.' },
    { show: allIds(kE), hl: [], hn: { '1': 'c1' }, text: 'Vertex 1 gets the first colour (green).' },
    { show: allIds(kE), hl: [], hn: { '1': 'c1', '2': 'c2' }, text: 'Vertex 2 is next to vertex 1, so it gets the second colour (blue).' },
    { show: allIds(kE), hl: [], hn: { '1': 'c1', '2': 'c2', '3': 'c1' }, text: 'Vertex 3 is next to vertex 2. It can go back to the first colour.' },
    { show: allIds(kE), hl: [], hn: { '1': 'c1', '2': 'c2', '3': 'c1', '4': 'c2' }, text: 'Vertex 4 gets the second colour. Every edge joins two colours that differ, so the colouring is correct.' }
  ] };

  /* neighbours, end vertex and isolated vertex */
  var nN = [
    { id: 'v', x: 200, y: 130, label: 'v' }, { id: 'a', x: 90, y: 60, label: 'a' },
    { id: 'b', x: 310, y: 60, label: 'b' }, { id: 'c', x: 200, y: 250, label: 'c' },
    { id: 'i', x: 360, y: 230, label: 'i' }
  ];
  var nE = [ { id: 'va', a: 'v', b: 'a' }, { id: 'vb', a: 'v', b: 'b' }, { id: 'vc', a: 'v', b: 'c' } ];
  C.nbrs = { kind: 'graph', label: 'Neighbours, end vertex and isolated vertex', w: 400, h: 290, nodes: nN, edges: nE, steps: [
    { show: allIds(nE), hl: [], hn: { v: 'cur' }, deg: allIds(nE), text: 'The vertex v is in the centre. Its <b>neighbours</b> are the vertices joined to it by an edge.' },
    { show: allIds(nE), hl: ['va', 'vb', 'vc'], hn: { v: 'cur', a: 'start', b: 'start', c: 'start' }, deg: allIds(nE), text: 'The neighbours of v are a, b and c. So deg(v) = 3.' },
    { show: allIds(nE), hl: ['vc'], hn: { c: 'goal' }, deg: allIds(nE), text: 'c has only one edge. It is an <b>end vertex</b>, with degree 1.' },
    { show: allIds(nE), hl: [], hn: { i: 'bad' }, deg: allIds(nE), text: 'i has no edges at all. It is an <b>isolated vertex</b>, with degree 0.' }
  ] };

  /* complement: G is a path on four vertices; its complement is drawn dashed */
  var mN = [
    { id: '1', x: 60, y: 60, label: '1' }, { id: '2', x: 240, y: 60, label: '2' },
    { id: '3', x: 240, y: 220, label: '3' }, { id: '4', x: 60, y: 220, label: '4' }
  ];
  var mE = [
    { id: '12', a: '1', b: '2' }, { id: '23', a: '2', b: '3' }, { id: '34', a: '3', b: '4' },
    { id: '13', a: '1', b: '3', dash: true }, { id: '24', a: '2', b: '4', dash: true }, { id: '14', a: '1', b: '4', dash: true }
  ];
  C.complement = { kind: 'graph', label: 'A graph and its complement', w: 300, h: 290, nodes: mN, edges: mE, steps: [
    { show: ['12', '23', '34'], hl: ['12', '23', '34'], hn: {}, text: 'Graph G: four vertices and three solid edges.' },
    { show: ['12', '23', '34', '13', '24', '14'], hl: ['13', '24', '14'], hn: {}, text: 'The <b>complement</b> of G is drawn with dashed edges. It has the same vertices, and an edge exactly where G has none. Together, G and its complement make all 6 pairs of K₄.' }
  ] };

  /* triangle inequality with a walk through v */
  var tN = [
    { id: 'u', x: 60, y: 200, label: 'u' }, { id: 'v', x: 200, y: 60, label: 'v' }, { id: 'w', x: 340, y: 200, label: 'w' }
  ];
  var tE = [ { id: 'uv', a: 'u', b: 'v' }, { id: 'vw', a: 'v', b: 'w' }, { id: 'uw', a: 'u', b: 'w' } ];
  C.tri = { kind: 'graph', label: 'Triangle inequality', w: 400, h: 260, nodes: tN, edges: tE, steps: [
    { show: ['uv', 'vw'], hl: ['uv', 'vw'], hn: {}, text: 'Walk from u to v to w. Its length is dist(u,v) + dist(v,w), which is 2 here.' },
    { show: allIds(tE), hl: ['uw'], hn: {}, text: 'The direct path from u to w has length 1. The shortest path is never longer than the walk. So dist(u,w) is at most 2.' }
  ] };

  /* pigeonhole: one person with five pairs, coloured solid or dotted */
  var gN = [{ id: 'v', x: 200, y: 150, label: 'v' }];
  var gE = [];
  var ang = [-90, -18, 54, 126, 198];
  ['p1', 'p2', 'p3', 'p4', 'p5'].forEach(function (p, i) {
    var r = ang[i] * Math.PI / 180;
    gN.push({ id: p, x: Math.round(200 + 120 * Math.cos(r)), y: Math.round(150 + 120 * Math.sin(r)), label: p });
    gE.push({ id: 'e' + i, a: 'v', b: p, dash: i >= 3 });
  });
  C.pigeon = { kind: 'graph', label: 'Pigeonhole in the party', w: 400, h: 300, nodes: gN, edges: gE, steps: [
    { show: ['e0', 'e1', 'e2', 'e3', 'e4'], hl: [], hn: { v: 'cur' }, deg: ['e0', 'e1', 'e2', 'e3', 'e4'], text: 'One person, v, has five pairs. Each pair is coloured solid (they know each other) or dotted (they do not). There are only two colours.' },
    { show: ['e0', 'e1', 'e2', 'e3', 'e4'], hl: ['e0', 'e1', 'e2'], hn: { v: 'cur' }, text: 'Pigeonhole: five pairs go into two colours. So at least three pairs share a colour. Here three solid edges share the solid colour.' }
  ] };

  /* opposite faces of one cube, drawn as pairs */
  var oN = [
    { id: 'R', x: 60, y: 90, label: 'R' }, { id: 'B', x: 220, y: 90, label: 'B' },
    { id: 'G', x: 60, y: 210, label: 'G' }, { id: 'Y', x: 220, y: 210, label: 'Y' }
  ];
  var oE = [ { id: 'rb', a: 'R', b: 'B' }, { id: 'gr', a: 'G', b: 'R' }, { id: 'yy', a: 'Y', b: 'Y', loop: true } ];
  C.oppairs = { kind: 'graph', label: 'Opposite faces of cube 1', w: 300, h: 270, nodes: oN, edges: oE, steps: [
    { show: ['rb'], hl: ['rb'], hn: {}, text: 'Cube 1 has three pairs of opposite faces. The first pair is R and B. Draw it as an edge.' },
    { show: ['rb', 'gr'], hl: ['gr'], hn: {}, text: 'The second pair is G and R.' },
    { show: ['rb', 'gr', 'yy'], hl: ['yy'], hn: {}, text: 'The third pair is Y and Y. Both top and bottom are Y. A loop shows a pair with the same colour.' }
  ] };
})();

/* ================= Eulerian examples: C3, C5 and K5 (doubt in Section 1) ================= */
(function () {
  var C = window.VIZ_CONFIGS;

  /* walk through a list of vertices, one edge at a time; edges given as [a, b, id] */
  function walkSteps(order, edges, texts, nodeIds) {
    var steps = [{ show: [], hl: [], hn: { start: 'start' }, text: texts[0] }];
    var shown = [];
    for (var k = 0; k < order.length - 1; k++) {
      var a = order[k], b = order[k + 1];
      var found = edges.filter(function (e) {
        return (e.a === a && e.b === b) || (e.a === b && e.b === a);
      })[0];
      shown = shown.concat([found.id]);
      var hn = {}; hn[order[0]] = 'start'; hn[b] = (k === order.length - 2) ? 'goal' : 'cur';
      steps.push({ show: shown.slice(), hl: [found.id], hn: hn, text: texts[k + 1] });
    }
    return steps;
  }

  /* C3: triangle */
  var c3N = [{ id: '1', x: 200, y: 50, label: '1' }, { id: '2', x: 80, y: 220, label: '2' }, { id: '3', x: 320, y: 220, label: '3' }];
  var c3E = [{ id: 'a', a: '1', b: '2' }, { id: 'b', a: '2', b: '3' }, { id: 'c', a: '3', b: '1' }];
  C['eul-c3'] = { kind: 'graph', label: 'Triangle C₃ is Eulerian', w: 400, h: 270, nodes: c3N, edges: c3E,
    steps: walkSteps(['1', '2', '3', '1'], c3E, [
      'Triangle C₃. Every vertex has degree 2, which is even. Start at vertex 1.',
      'Walk along edge 1 to 2.',
      'Walk along edge 2 to 3.',
      'Walk along edge 3 to 1. Every edge was used once, and the walk ends at 1. So C₃ is Eulerian.'
    ]) };

  /* C5: five-cycle */
  var pos5 = [[200, 40], [305, 116], [265, 240], [135, 240], [95, 116]];
  var c5N = pos5.map(function (p, i) { return { id: String(i + 1), x: p[0], y: p[1], label: String(i + 1) }; });
  var c5E = [{ id: 'a', a: '1', b: '2' }, { id: 'b', a: '2', b: '3' }, { id: 'c', a: '3', b: '4' }, { id: 'd', a: '4', b: '5' }, { id: 'e', a: '5', b: '1' }];
  C['eul-c5'] = { kind: 'graph', label: 'Five-cycle C₅ is Eulerian', w: 400, h: 290, nodes: c5N, edges: c5E,
    steps: walkSteps(['1', '2', '3', '4', '5', '1'], c5E, [
      'Five-cycle C₅. Every vertex has degree 2, which is even. Start at vertex 1.',
      'Walk along edge 1 to 2.',
      'Walk along edge 2 to 3.',
      'Walk along edge 3 to 4.',
      'Walk along edge 4 to 5.',
      'Walk along edge 5 back to 1. Every edge was used once, and the walk ends at 1. So C₅ is Eulerian.'
    ]) };

  /* K5: complete graph on five vertices, every vertex has degree 4 */
  var k5N = pos5.map(function (p, i) { return { id: String(i + 1), x: p[0], y: p[1], label: String(i + 1) }; });
  var pairs = [];
  for (var i = 1; i <= 5; i++) for (var j = i + 1; j <= 5; j++) pairs.push([String(i), String(j)]);
  var k5E = pairs.map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var order5 = ['1', '2', '3', '4', '5', '1', '3', '5', '2', '4', '1'];
  var texts5 = [
    'K₅: five vertices, and every pair of vertices is joined. Each vertex has degree 4, which is even. Start at vertex 1.',
    'Walk 1 to 2 along the outer cycle.',
    'Walk 2 to 3 along the outer cycle.',
    'Walk 3 to 4 along the outer cycle.',
    'Walk 4 to 5 along the outer cycle.',
    'Walk 5 to 1, which closes the outer cycle.',
    'Now use the diagonals. Walk 1 to 3.',
    'Walk 3 to 5.',
    'Walk 5 to 2.',
    'Walk 2 to 4.',
    'Walk 4 to 1. All 10 edges were used exactly once. The walk ends at 1, so K₅ is Eulerian.'
  ];
  var steps5 = walkSteps(order5, k5E, texts5);
  C['eul-k5'] = { kind: 'graph', label: 'Complete graph K₅ is Eulerian', w: 400, h: 290, nodes: k5N, edges: k5E, steps: steps5 };
})();

/* ================= Spanning tree example (doubt in Section 1) ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  var spN = [
    { id: 'A', x: 60, y: 60, label: 'A' }, { id: 'B', x: 220, y: 60, label: 'B' },
    { id: 'C', x: 220, y: 200, label: 'C' }, { id: 'D', x: 60, y: 200, label: 'D' },
    { id: 'E', x: 350, y: 130, label: 'E' }
  ];
  var spE = [
    { id: 'AB', a: 'A', b: 'B' }, { id: 'BC', a: 'B', b: 'C' }, { id: 'CD', a: 'C', b: 'D' },
    { id: 'DA', a: 'D', b: 'A' }, { id: 'AC', a: 'A', b: 'C' }, { id: 'CE', a: 'C', b: 'E' }
  ];
  C.spanning = { kind: 'graph', label: 'Spanning tree example', w: 420, h: 280, nodes: spN, edges: spE, steps: [
    { show: ['AB', 'BC', 'CD', 'DA', 'AC', 'CE'], hl: ['AB', 'BC', 'AC'], hn: {},
      text: 'A connected graph with 5 vertices and 6 edges. It has cycles, for example A, B, C, A. Highlighted: the triangle A, B, C.' },
    { show: ['AB', 'BC', 'CD', 'DA', 'CE'], hl: [], cand: ['AC'], hn: {},
      text: 'Remove the diagonal AC. The 4-cycle A, B, C, D, A is still there.' },
    { show: ['AB', 'BC', 'DA', 'CE'], hl: [], cand: ['AC', 'CD'], hn: {},
      text: 'Remove the edge CD. No cycle is left. The 4 edges AB, BC, DA and CE join all 5 vertices. This is a spanning tree with 5 - 1 = 4 edges.' }
  ] };
})();

/* ================= PP 1 notation: what F, W, G and C mean ================= */
(function () {
  window.VIZ_CONFIGS['pp1-notation'] = { kind: 'boat', label: 'PP 1 notation', states: [
    { L: ['F', 'W', 'G', 'C'], R: [], boat: 'L' },
    { L: ['W', 'C'], R: ['F', 'G'], boat: 'R' },
    { L: ['W', 'C'], R: ['F', 'G'], boat: 'L' }
  ], texts: [
    'Start. The state FWGC | nothing means: F, W, G and C are all on the first bank. The second bank is empty ("nothing").',
    'Farmer takes the goat across. The state is WC | FG: W and C stay on the first bank, and F and G are on the second bank.',
    'The farmer rows back alone. The state is WC | FG with the boat on the first bank. A state records who is on each bank, and where the boat is.'
  ] };
})();

/* ================= Party of six: the R(3,3) = 6 argument (concept 1.5) ================= */
(function () {
  var pN = [
    { id: 'v', x: 200, y: 50, label: 'v' }, { id: 'z', x: 30, y: 110, label: 'z' }, { id: 'u', x: 370, y: 110, label: 'u' },
    { id: 'w', x: 70, y: 220, label: 'w' }, { id: 'x', x: 200, y: 250, label: 'x' }, { id: 'y', x: 330, y: 220, label: 'y' }
  ];
  var pE = [
    { id: 'vw', a: 'v', b: 'w' }, { id: 'vx', a: 'v', b: 'x' }, { id: 'vy', a: 'v', b: 'y' },
    { id: 'vz', a: 'v', b: 'z', dash: true }, { id: 'vu', a: 'v', b: 'u', dash: true },
    { id: 'wx', a: 'w', b: 'x' }, { id: 'wy', a: 'w', b: 'y' }, { id: 'xy', a: 'x', b: 'y' }
  ];
  var base = ['vw', 'vx', 'vy', 'vz', 'vu'];
  window.VIZ_CONFIGS['party6'] = { kind: 'graph', label: 'Party of six: the triangle argument', w: 400, h: 300, nodes: pN, edges: pE, steps: [
    { show: base, hl: ['vw', 'vx', 'vy'], hn: { v: 'cur' }, deg: base,
      text: 'Person v has five pairs. Each pair is solid (know each other) or dotted (strangers). Pigeonhole: at least three pairs share a colour. <a class="doubt-cite" href="#doubt-pigeonhole-three" data-tip="Pigeonhole: why at least three pairs share a colour?" aria-label="Doubt 5: why at least three pairs share a colour">D5</a> Here w, x and y are joined to v by solid edges.' },
    { show: base.concat(['wx', 'wy', 'xy']), hl: [], cand: ['wx', 'wy', 'xy'], hn: { v: 'cur', w: 'start', x: 'start', y: 'start' },
      text: 'Now look at the three pairs among w, x and y. Each of these pairs is either solid or dotted.' },
    { show: base.concat(['wx']), hl: ['vw', 'vx', 'wx'], hn: { v: 'cur', w: 'start', x: 'start' },
      text: 'Case A: suppose w and x know each other (solid). Then v, w and x all know each other. That is a solid triangle.' },
    { show: base.concat(['wx', 'wy', 'xy']), hl: ['wx', 'wy', 'xy'], dotted: ['wx', 'wy', 'xy'], hn: { w: 'bad', x: 'bad', y: 'bad' },
      text: 'Case B: suppose none of the pairs among w, x and y are solid. Then w, x and y are all strangers to each other. That is a dotted triangle.' }
  ] };
})();

/* ================= Principles of concept 1.5: one picture each ================= */
(function () {
  var C = window.VIZ_CONFIGS;

  /* Pigeonhole: five pairs go into two colour boxes, so one box holds three */
  var bN = [
    { id: 'S', x: 110, y: 230, label: 'solid', sub: 'box 1' }, { id: 'D', x: 290, y: 230, label: 'dotted', sub: 'box 2' }
  ];
  var pairsP = ['p1', 'p2', 'p3', 'p4', 'p5'];
  pairsP.forEach(function (p, i) { bN.push({ id: p, x: 50 + i * 75, y: 60, label: p.toUpperCase() === p ? p : p.replace('p', 'pair '), sub: '' }); });
  var pE = [
    { id: 'a1', a: 'p1', b: 'S' }, { id: 'a2', a: 'p2', b: 'D' }, { id: 'a3', a: 'p3', b: 'S' },
    { id: 'a4', a: 'p4', b: 'D' }, { id: 'a5', a: 'p5', b: 'S' }
  ];
  var pid = pE.map(function (e) { return e.id; });
  C['pig-boxes'] = { kind: 'graph', label: 'Pigeonhole with five pairs and two colours', w: 420, h: 290, r: 22, nodes: bN, edges: pE, steps: [
    { show: [], hl: [], hn: {}, text: 'Five pairs, labelled pair 1 to pair 5. There are only two colours, so there are two boxes: solid and dotted.' },
    { show: ['a1', 'a2'], hl: ['a1', 'a2'], hn: {}, text: 'Put pair 1 into the solid box. Put pair 2 into the dotted box.' },
    { show: ['a1', 'a2', 'a3', 'a4'], hl: ['a3', 'a4'], hn: {}, text: 'Put pair 3 into the solid box, and pair 4 into the dotted box. Each box now has two pairs.' },
    { show: pid, hl: ['a5'], hn: { S: 'bad' }, text: 'Pair 5 must go into one of the two boxes. Now one box holds three pairs. Pigeonhole: more objects than boxes forces a box to hold two or more.' }
  ] };

  /* Colouring edges: two kinds of relation shown by solid and dotted edges */
  var mN = [
    { id: 'A', x: 80, y: 80, label: 'Ann' }, { id: 'B', x: 320, y: 80, label: 'Bob' },
    { id: 'C', x: 80, y: 220, label: 'Cat' }, { id: 'D', x: 320, y: 220, label: 'Dan' }
  ];
  var mE = [
    { id: 'AB', a: 'A', b: 'B' }, { id: 'BC', a: 'B', b: 'C', dash: true }, { id: 'CD', a: 'C', b: 'D' },
    { id: 'AD', a: 'A', b: 'D', dash: true }
  ];
  C['colour-edges'] = { kind: 'graph', label: 'Colouring edges for two kinds of relation', w: 400, h: 290, nodes: mN, edges: mE, steps: [
    { show: [], hl: [], hn: {}, text: 'Four people. Two kinds of relation: solid edges mean they know each other, and dotted edges mean they do not.' },
    { show: ['AB', 'CD'], hl: ['AB', 'CD'], hn: {}, text: 'Solid edges: Ann knows Bob, and Cat knows Dan.' },
    { show: ['AB', 'CD', 'BC', 'AD'], hl: ['BC', 'AD'], hn: {}, text: 'Dotted edges: Bob and Cat are strangers, and Ann and Dan are strangers.' },
    { show: ['AB', 'CD', 'BC', 'AD'], hl: [], hn: {}, text: 'Each pair now has one colour. Counting solid and dotted edges is then a count of one kind of relation.' }
  ] };

  /* Place the most constrained items first */
  var oN = [
    { id: 'X', x: 70, y: 150, label: 'X', sub: '1 choice' }, { id: 'Y', x: 170, y: 150, label: 'Y', sub: '2 choices' },
    { id: 'Z', x: 270, y: 150, label: 'Z', sub: '3 choices' }, { id: 'W', x: 360, y: 150, label: 'W', sub: '4 choices' }
  ];
  C['order-first'] = { kind: 'graph', label: 'Most constrained first', w: 420, h: 240, nodes: oN, edges: [], steps: [
    { show: [], hl: [], hn: {}, text: 'Four items. Each has a different number of allowed places: X has 1, Y has 2, Z has 3 and W has 4.' },
    { show: [], hl: [], hn: { X: 'start' }, text: 'Place the item with the fewest choices first: X. It has only one place, so nothing else is decided by a guess.' },
    { show: [], hl: [], hn: { X: 'start', Y: 'cur' }, text: 'Next, Y has two choices, and one is already used by X. So Y has only one real choice left.' },
    { show: [], hl: [], hn: { X: 'start', Y: 'start', Z: 'cur' }, text: 'Then Z, and last W. Each step has the fewest options left, so the search stays small.' }
  ] };
})();

/* ================= Doubt: what "two circles are joined when they touch" means ================= */
(function () {
  var tN = [
    { id: 'X', x: 80, y: 130, label: 'X' }, { id: 'Y', x: 200, y: 130, label: 'Y' }, { id: 'Z', x: 320, y: 130, label: 'Z' }
  ];
  var tE = [ { id: 'XY', a: 'X', b: 'Y' } ];
  window.VIZ_CONFIGS['touch'] = { kind: 'graph', label: 'Touching circles are joined', w: 400, h: 220, nodes: tN, edges: tE, steps: [
    { show: [], hl: [], hn: {}, text: 'Three circles, X, Y and Z. Two circles touch when a line joins them. Each touching pair becomes one edge.' },
    { show: ['XY'], hl: ['XY'], hn: {}, text: 'X and Y touch, so X and Y are joined by an edge. The edge is one line in the graph.' },
    { show: ['XY'], hl: [], hn: { Z: 'bad' }, text: 'Y and Z do not touch, so Y and Z are not joined. Z has no edge.' }
  ] };
})();

/* ================= Doubt D4: an example of breaking the eight-circles rule ================= */
(function () {
  var base = {
    nodes: [
      { id: 'L', x: 70, y: 170, label: '' }, { id: 'TL', x: 170, y: 90, label: '' }, { id: 'TR', x: 330, y: 90, label: '' },
      { id: 'R', x: 430, y: 170, label: '' }, { id: 'ML', x: 210, y: 170, label: '' }, { id: 'MR', x: 290, y: 170, label: '' },
      { id: 'BL', x: 170, y: 250, label: '' }, { id: 'BR', x: 330, y: 250, label: '' }
    ],
    edges: [
      { id: 'e1', a: 'L', b: 'TL' }, { id: 'e2', a: 'L', b: 'BL' }, { id: 'e3', a: 'L', b: 'ML' },
      { id: 'e4', a: 'R', b: 'TR' }, { id: 'e5', a: 'R', b: 'BR' }, { id: 'e6', a: 'R', b: 'MR' },
      { id: 'e7', a: 'TL', b: 'TR' }, { id: 'e8', a: 'BL', b: 'BR' }, { id: 'e9', a: 'TL', b: 'ML' },
      { id: 'e10', a: 'TL', b: 'MR' }, { id: 'e11', a: 'TR', b: 'ML' }, { id: 'e12', a: 'TR', b: 'MR' },
      { id: 'e13', a: 'BL', b: 'ML' }, { id: 'e14', a: 'BL', b: 'MR' }, { id: 'e15', a: 'BR', b: 'ML' },
      { id: 'e16', a: 'BR', b: 'MR' }, { id: 'e17', a: 'ML', b: 'MR' }
    ]
  };
  var all = base.edges.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['violate'] = { kind: 'graph', label: 'A breaking placement', w: 520, h: 300, nodes: base.nodes, edges: base.edges, steps: [
    { show: all, hl: [], hn: {}, label: {}, text: 'The rule: two touching circles must not hold letters that are neighbours in the alphabet. Here is a placement that breaks it.' },
    { show: all, hl: [], hn: { ML: 'cur' }, label: { ML: 'A' }, text: 'Put A in the middle circle ML.' },
    { show: all, hl: [], hn: { ML: 'start', MR: 'cur' }, label: { ML: 'A', MR: 'B' }, text: 'Put B in the circle MR. ML and MR touch, because the edge e17 joins them.' },
    { show: all, hl: ['e17'], hn: { ML: 'bad', MR: 'bad' }, label: { ML: 'A', MR: 'B' }, text: 'Violation: A and B touch, and B is the next letter after A in the alphabet. This breaks the rule.' },
    { show: all, hl: [], hn: { MR: 'goal' }, label: { ML: 'A', MR: 'H' }, text: 'A valid choice: put H in MR instead. H is not next to A in the alphabet, so the rule holds.' }
  ] };
})();

/* ================= Problem 3 (cubes): the stack as a picture ================= */
(function () {
  var cubes = [
    { front: 'R', back: 'B', left: 'G', right: 'R' },
    { front: 'B', back: 'R', left: 'R', right: 'G' },
    { front: 'Y', back: 'G', left: 'Y', right: 'B' },
    { front: 'G', back: 'Y', left: 'B', right: 'Y' }
  ];
  var texts = [
    'Four cubes, one on top of another, make a 4 by 1 stack. Each cube shows four sides: front, back, left and right. The aim: each side of the stack shows R, B, G and Y. Press Next step to add cube 1.',
    'Cube 1 shows R on the front, B on the back, G on the left, and R on the right.',
    'Cube 2 shows B on the front, R on the back, R on the left, and G on the right.',
    'Cube 3 shows Y on the front, G on the back, Y on the left, and B on the right.',
    'Cube 4 shows G on the front, Y on the back, B on the left, and Y on the right.',
    'Check each side of the stack. Front: R, B, Y, G. Back: B, R, G, Y. Left: G, R, Y, B. Right: R, G, B, Y. Every side shows all four colours, so the stack works.'
  ];
  window.VIZ_CONFIGS['cubes-stack'] = { kind: 'stack', label: 'Four cubes stacked', cubes: cubes, sideOk: true, texts: texts, steps: texts };
})();

/* ================= Four-cube method from the book (Fig 1.56 cubes): steps 2 to 5 ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  var colClass = { R: 'colR', B: 'colB', G: 'colG', Y: 'colY' };
  var BN = [
    { id: 'R', x: 60, y: 60, label: 'R' }, { id: 'B', x: 240, y: 60, label: 'B' },
    { id: 'G', x: 60, y: 220, label: 'G' }, { id: 'Y', x: 240, y: 220, label: 'Y' }
  ];
  var hn = { R: 'colR', B: 'colB', G: 'colG', Y: 'colY' };
  var BE = [
    { id: 'c1LR', a: 'R', b: 'G', label: '1 left-right', group: 'g2' },
    { id: 'c1FB', a: 'Y', b: 'B', label: '1 front-back', off: -30, group: 'g1' },
    { id: 'c1TB', a: 'R', b: 'R', loop: true, label: '1 top-bottom: unused', dash: true },
    { id: 'c2TB', a: 'R', b: 'Y', label: '2 top-bottom: unused', dash: true },
    { id: 'c2LR', a: 'R', b: 'B', label: '2 left-right', off: -30, group: 'g2' },
    { id: 'c2FB', a: 'Y', b: 'G', label: '2 front-back', off: -30, group: 'g1' },
    { id: 'c3LR', a: 'B', b: 'R', label: '3 left-right', off: 30, group: 'g1' },
    { id: 'c3FB', a: 'B', b: 'Y', label: '3 front-back', group: 'g2' },
    { id: 'c3TB', a: 'G', b: 'G', loop: true, label: '3 top-bottom: unused', dash: true },
    { id: 'c4TB', a: 'B', b: 'Y', label: '4 top-bottom: unused', off: 30, dash: true },
    { id: 'c4LR', a: 'G', b: 'R', label: '4 left-right', off: 30, group: 'g1' },
    { id: 'c4FB', a: 'Y', b: 'G', label: '4 front-back', off: 30, group: 'g2' }
  ];
  function cubeIds(k) { return BE.filter(function (e) { return e.id.indexOf('c' + k) === 0; }).map(function (e) { return e.id; }); }
  function nodeHn() { return hn; }

  /* step 2: one graph per cube */
  var s2 = [{ show: [], hl: [], hn: nodeHn(), text: 'Each cube gives its own graph on the four colours. A pair of opposite faces becomes an edge between their two colours. Two faces of the same colour become a loop.' }];
  s2.push({ show: cubeIds(1), hl: cubeIds(1), hn: nodeHn(), text: 'Cube 1: top R and bottom R, so the top-bottom pair is a loop at R (not used). Left R and right G give the edge RG. Front Y and back B give the edge YB.' });
  s2.push({ show: cubeIds(2), hl: cubeIds(2), hn: nodeHn(), text: 'Cube 2: top R and bottom Y give the edge RY (top-bottom, not used). Left R and right B give the edge RB. Front Y and back G give the edge YG.' });
  s2.push({ show: cubeIds(3), hl: cubeIds(3), hn: nodeHn(), text: 'Cube 3: top G and bottom G give a loop at G (not used). Left B and right R give the edge BR. Front B and back Y give the edge BY.' });
  s2.push({ show: cubeIds(4), hl: cubeIds(4), hn: nodeHn(), text: 'Cube 4: top B and bottom Y give the edge BY (top-bottom, not used). Left G and right R give the edge GR. Front Y and back G give the edge YG.' });
  C['book-cube-graphs'] = { kind: 'graph', label: 'One graph per cube (book method, step 2)', w: 300, h: 290, nodes: BN, edges: BE, steps: s2 };

  /* step 3: superimpose the four graphs; each edge keeps its cube number */
  var s3 = [{ show: [], hl: [], hn: nodeHn(), text: 'Put all four graphs on the same four colour points. Each edge keeps the number of its cube, so you can always tell which cube it came from.' }];
  var acc = [];
  [1, 2, 3, 4].forEach(function (k) {
    acc = acc.concat(cubeIds(k));
    s3.push({ show: acc.slice(), hl: cubeIds(k), hn: nodeHn(), text: 'Add cube ' + k + ' to the picture. Two edges can join the same two colours (for example the edges RB from cubes 2 and 3), and both are kept.' });
  });
  s3.push({ show: acc.slice(), hl: [], hn: nodeHn(), text: 'This is the superimposed graph. A stacking needs two subgraphs, H1 and H2, that use these edges (step 4).' });
  C['book-superimposed'] = { kind: 'graph', label: 'Superimposed graph (book method, step 3)', w: 300, h: 290, nodes: BN, edges: BE, steps: s3 };

  /* step 4: H1 (front and back) and H2 (left and right) */
  var all = BE.map(function (e) { return e.id; });
  var h1 = ['c1FB', 'c2FB', 'c3LR', 'c4LR'];
  var h2 = ['c1LR', 'c2LR', 'c3FB', 'c4FB'];
  var s4 = [{ show: [], hl: [], hn: nodeHn(), text: 'H1 holds the front and back pair of each cube. H2 holds the left and right pair. Each subgraph takes one edge from each cube, the two share no edge, and every colour has degree 2.' }];
  var shown = [];
  h1.forEach(function (id, k) {
    shown = shown.concat([id]);
    s4.push({ show: shown.slice(), hl: [id], hn: nodeHn(), text: 'H1, step ' + (k + 1) + ': take the front and back pair of cube ' + (k + 1) + ' (edge ' + BE.filter(function (e) { return e.id === id; })[0].label + ').' });
  });
  s4.push({ show: shown.slice(), hl: [], deg: shown.slice(), hn: nodeHn(), text: 'H1 is a closed loop R, B, Y, G, R. Each colour touches exactly two edges of H1, so H1 is regular of degree 2.' });
  h2.forEach(function (id, k) {
    shown = shown.concat([id]);
    s4.push({ show: shown.slice(), hl: [id], hn: nodeHn(), text: 'H2, step ' + (k + 1) + ': take the left and right pair of cube ' + (k + 1) + ' (edge ' + BE.filter(function (e) { return e.id === id; })[0].label + ').' });
  });
  s4.push({ show: shown.slice(), hl: [], deg: h2.concat([]), hn: nodeHn(), text: 'H2 is also a closed loop. It shares no edge with H1, so the stacking works. The grey dashed edges are the top-bottom pairs, which are hidden in the stack.' });
  C['book-h1-h2'] = { kind: 'graph', label: 'H1 and H2 (book method, step 4)', w: 300, h: 290, nodes: BN, edges: BE, steps: s4 };

  /* step 5: read the stacking */
  C['book-stack'] = { kind: 'stack', label: 'The stacking (book method, step 5)', sideOk: true,
    cubes: [
      { front: 'Y', back: 'B', left: 'R', right: 'G' },
      { front: 'G', back: 'Y', left: 'B', right: 'R' },
      { front: 'B', back: 'R', left: 'Y', right: 'B' },
      { front: 'R', back: 'G', left: 'G', right: 'Y' }
    ],
    texts: [
      'Each cube is put in place with its front-back pair from H1 and its left-right pair from H2. Press Next step to add cube 1.',
      'Cube 1: front Y, back B (H1 pair YB); left R, right G (H2 pair RG).',
      'Cube 2: front G, back Y (H1 pair GY); left B, right R (H2 pair BR).',
      'Cube 3: front B, back R (H1 pair BR); left Y, right B (H2 pair YB).',
      'Cube 4: front R, back G (H1 pair RG); left G, right Y (H2 pair GY).',
      'Check. Front: Y, G, B, R. Back: B, Y, R, G. Left: R, B, Y, G. Right: G, R, B, Y. Every side shows all four colours.'
    ],
    steps: [0, 1, 2, 3, 4, 5] };
})();

/* ================= Step 4 with the solution conditions shown one by one ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  var BN = [
    { id: 'R', x: 60, y: 60, label: 'R' }, { id: 'B', x: 240, y: 60, label: 'B' },
    { id: 'G', x: 60, y: 220, label: 'G' }, { id: 'Y', x: 240, y: 220, label: 'Y' }
  ];
  var hn = { R: 'colR', B: 'colB', G: 'colG', Y: 'colY' };
  var BE = C['book-superimposed'].edges;
  var all = BE.map(function (e) { return e.id; });
  var h1 = ['c1FB', 'c2FB', 'c3LR', 'c4LR'];
  var h2 = ['c1LR', 'c2LR', 'c3FB', 'c4FB'];
  function lab(id) { return BE.filter(function (e) { return e.id === id; })[0].label; }
  var steps = [{ show: [], hl: [], hn: hn, text: 'We need two subgraphs, H1 and H2. Check the four conditions as the figure builds them: (1) each subgraph contains all four vertices, (2) each subgraph has exactly one edge from each cube, (3) H1 and H2 share no edge, (4) every vertex has degree 2 in each subgraph.' }];
  var shown = [];
  h1.forEach(function (id, k) {
    shown = shown.concat([id]);
    steps.push({ show: shown.slice(), hl: [id], hn: hn, text: 'H1: take the front-back pair of cube ' + (k + 1) + ' (edge ' + lab(id) + '). This is the only edge from cube ' + (k + 1) + ' in H1 so far.' });
  });
  steps.push({ show: shown.slice(), hl: [], hn: hn, deg: shown.slice(), text: 'H1 check. (1) All four vertices R, B, Y, G are on the loop. (2) It has one edge from each cube: cubes 1, 2, 3 and 4. (4) Every vertex has degree 2. So H1 satisfies the conditions.' });
  h2.forEach(function (id, k) {
    shown = shown.concat([id]);
    steps.push({ show: shown.slice(), hl: [id], hn: hn, text: 'H2: take the left-right pair of cube ' + (k + 1) + ' (edge ' + lab(id) + '). This edge is not one of H1\'s edges, so condition (3) still holds.' });
  });
  steps.push({ show: shown.slice(), hl: [], hn: hn, deg: h2.slice(), text: 'H2 check. (1) All four vertices are on the loop. (2) One edge from each cube. (4) Every vertex has degree 2. So H2 satisfies the conditions.' });
  steps.push({ show: all.filter(function (id) { return h1.indexOf(id) >= 0 || h2.indexOf(id) >= 0; }), hl: [], hn: hn, text: 'Condition (3): H1 and H2 are edge-disjoint. The eight edges are all different, so no edge is in both. The solution exists.' });
  C['book-h1-h2'] = { kind: 'graph', label: 'H1 and H2 with the conditions checked', w: 300, h: 290, nodes: BN, edges: BE, steps: steps };
})();

/* ================= Step 4 as two separate figures: H1 alone, then H2 alone ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  var base = C['book-superimposed'];
  var BN = base.nodes, BE = base.edges;
  var hn = { R: 'colR', B: 'colB', G: 'colG', Y: 'colY' };
  function lab(id) { return BE.filter(function (e) { return e.id === id; })[0].label; }
  function build(ids, name, intro, tails) {
    var steps = [{ show: [], hl: [], hn: hn, text: intro }];
    var shown = [];
    ids.forEach(function (id, k) {
      shown = shown.concat([id]);
      steps.push({ show: shown.slice(), hl: [id], hn: hn, text: name + ', step ' + (k + 1) + ': take the edge ' + lab(id) + '. It is the only edge from cube ' + (k + 1) + ' in ' + name + '.' });
    });
    tails.forEach(function (t) {
      steps.push({ show: shown.slice(), hl: [], hn: hn, deg: t.deg ? shown.slice() : undefined, text: t.text });
    });
    return { kind: 'graph', label: name + ' alone', w: 300, h: 290, nodes: BN, edges: BE, steps: steps };
  }
  C['book-h1'] = build(['c1FB', 'c2FB', 'c3LR', 'c4LR'], 'H1',
    'H1 holds the front-back pair of each cube. Only H1\'s edges are drawn here. Build H1 one cube at a time.',
    [{ deg: true, text: 'H1 check. (1) All four vertices R, B, Y and G are on the loop. (2) It has one edge from each cube: cubes 1, 2, 3 and 4. (4) Every vertex has degree 2. So H1 is a valid subgraph.' }]);
  C['book-h2'] = build(['c1LR', 'c2LR', 'c3FB', 'c4FB'], 'H2',
    'H2 holds the left-right pair of each cube. Only H2\'s edges are drawn here. Build H2 one cube at a time.',
    [{ deg: true, text: 'H2 check. (1) All four vertices are on the loop. (2) One edge from each cube. (4) Every vertex has degree 2. So H2 is a valid subgraph.' },
     { deg: false, text: 'Condition (3): H1 and H2 share no edge. H1 uses the front-back edges YB, YG, RB and GR. H2 uses the left-right edges RG, RB, BY and YG as its own edges, so the two lists are different edges with the same colours. The solution exists.' }]);
})();

/* ================= Split H1 and H2 for exercises 1.49 and 1.50 ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  function onlyGroup(src, group, label) {
    var base = C[src];
    var edges = base.edges.filter(function (e) { return e.group === group; });
    var ids = edges.map(function (e) { return e.id; });
    var steps = base.steps.map(function (st) {
      return Object.assign({}, st, {
        show: st.show.filter(function (id) { return ids.indexOf(id) >= 0; }),
        hl: st.hl.filter(function (id) { return ids.indexOf(id) >= 0; }),
        deg: st.deg ? st.deg.filter(function (id) { return ids.indexOf(id) >= 0; }) : undefined
      });
    });
    return { kind: 'graph', label: label, w: base.w, h: base.h, nodes: base.nodes, edges: base.edges, steps: steps };
  }
  C['cubes-h1'] = onlyGroup('cubes', 'g1', 'Exercise 1.49: H1 alone');
  C['cubes-h2'] = onlyGroup('cubes', 'g2', 'Exercise 1.49: H2 alone');

  var P = C['case150'];
  var nodes = P.nodes;
  var h2steps = [
    { show: [], hl: [], hn: {}, text: 'H2 is the other side pair of each cube. In each case of exercise 1.50, cubes 3 and 4 give H2 the edges that H1 did not take.' },
    { show: ['c3YB', 'c4BR'], hl: ['c3YB', 'c4BR'], hn: {}, text: 'Case 1: H1 took R and G (cube 3) and Y and G (cube 4). So H2 takes Y and B (cube 3) and B and R (cube 4).' },
    { show: ['c3YB', 'c4YG'], hl: ['c3YB', 'c4YG'], hn: {}, text: 'Case 2: H1 took R and G (cube 3) and B and R (cube 4). So H2 takes Y and B (cube 3) and Y and G (cube 4).' },
    { show: ['c3RG', 'c4BR'], hl: ['c3RG', 'c4BR'], hn: {}, text: 'Case 3: H1 took Y and B (cube 3) and Y and G (cube 4). So H2 takes R and G (cube 3) and B and R (cube 4).' },
    { show: ['c3RG', 'c4YG'], hl: ['c3RG', 'c4YG'], hn: {}, text: 'Case 4: H1 took Y and B (cube 3) and B and R (cube 4). So H2 takes R and G (cube 3) and Y and G (cube 4).' },
    { show: [], hl: [], hn: {}, text: 'Each H2 also needs one edge from cubes 1 and 2, and every vertex of degree 2. Because H1 already fails in every case, no stacking exists. The H2 cases are shown for completeness.' }
  ];
  C['case150-h2'] = { kind: 'graph', label: 'Exercise 1.50: H2 for each case', w: P.w, h: P.h, nodes: nodes, edges: P.edges, steps: h2steps };
  C['case150'] = Object.assign({}, P, { label: 'Exercise 1.50: H1 cases' });
})();

/* ================= PP 1 full walk-through: allowable states and the whole solution ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  C['pp1-states'] = { kind: 'boat', label: 'PP 1: the allowable states', states: [
    { L: ['W', 'G'], R: ['F', 'C'], boat: 'R' },
    { L: ['F', 'W', 'G', 'C'], R: [], boat: 'L' },
    { L: ['W', 'C'], R: ['F', 'G'], boat: 'R' },
    { L: ['W', 'C'], R: ['F', 'G'], boat: 'L' },
    { L: ['G'], R: ['F', 'W', 'C'], boat: 'R' },
    { L: ['F', 'G', 'W'], R: ['C'], boat: 'L' },
    { L: ['G', 'C'], R: ['F', 'W'], boat: 'R' },
    { L: ['W'], R: ['F', 'G', 'C'], boat: 'R' },
    { L: ['C'], R: ['F', 'W', 'G'], boat: 'R' },
    { L: ['F', 'C'], R: ['W', 'G'], boat: 'L' },
    { L: ['F', 'W', 'C'], R: ['G'], boat: 'L' },
    { L: [], R: ['F', 'W', 'G', 'C'], boat: 'R' }
  ], texts: [
    'Not allowed: the wolf and goat are on the first bank with no farmer. The wolf would eat the goat, so this state is removed.',
    'Allowed: the start. Everything is on the first bank.',
    'Allowed: the goat is with the farmer on the second bank. The wolf and cabbage are alone on the first bank, which is safe.',
    'Allowed: the farmer is back on the first bank. The wolf and cabbage are there with him.',
    'Allowed: the goat is alone on the first bank. That is safe, because there is no wolf or cabbage with it.',
    'Allowed: the farmer is on the first bank with the wolf and the goat. Only the cabbage is on the second bank.',
    'Allowed: the goat and the cabbage are on the first bank with no farmer. That is not safe, so this state is removed.',
    'Allowed: only the wolf is on the first bank, with no farmer. Safe.',
    'Allowed: only the cabbage is on the first bank. Safe.',
    'Allowed: the farmer and the cabbage are on the first bank, with the wolf and goat on the second bank.',
    'Allowed: the farmer, the wolf and the cabbage are on the first bank. The goat is alone on the second bank. Safe.',
    'Allowed: the goal. Everything is on the second bank.'
  ] };

  var sol = [
    { L: ['F', 'W', 'G', 'C'], R: [], boat: 'L' },
    { L: ['W', 'C'], R: ['F', 'G'], boat: 'R' },
    { L: ['F', 'W', 'C'], R: ['G'], boat: 'L' },
    { L: ['W'], R: ['F', 'G', 'C'], boat: 'R' },
    { L: ['F', 'W', 'G'], R: ['C'], boat: 'L' },
    { L: ['G'], R: ['F', 'W', 'C'], boat: 'R' },
    { L: ['F', 'G'], R: ['W', 'C'], boat: 'L' },
    { L: [], R: ['F', 'W', 'G', 'C'], boat: 'R' }
  ];
  C['pp1-notation'] = { kind: 'boat', label: 'PP 1: solution 1, crossing by crossing', states: sol, texts: [
    'Start: F, W, G and C are on the first bank. The boat is on the first bank with the farmer.',
    'Crossing 1: the farmer takes the goat across. Left: W and C. Right: F and G. The wolf and cabbage are safe without the farmer.',
    'Crossing 2: the farmer rows back alone. Left: F, W and C. Right: G.',
    'Crossing 3: the farmer takes the cabbage across. Left: W. Right: F, G and C. The wolf is alone, which is safe.',
    'Crossing 4: the farmer brings the goat back. Left: F, W and G. Right: C.',
    'Crossing 5: the farmer takes the wolf across. Left: G. Right: F, W and C. The goat is alone, which is safe.',
    'Crossing 6: the farmer rows back alone. Left: F and G. Right: W and C.',
    'Crossing 7: the farmer takes the goat across. Everything is on the second bank. Solved in seven crossings.'
  ] };
})();

/* ================= PP 1: allowable states, corrected list ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  C['pp1-states'] = { kind: 'boat', label: 'PP 1: the allowable states', states: [
    { L: ['W', 'G'], R: ['F', 'C'], boat: 'R' },
    { L: ['F', 'W', 'G', 'C'], R: [], boat: 'L' },
    { L: ['F', 'G', 'C'], R: ['W'], boat: 'L' },
    { L: ['F', 'W', 'C'], R: ['G'], boat: 'L' },
    { L: ['F', 'W', 'G'], R: ['C'], boat: 'L' },
    { L: ['F', 'G'], R: ['W', 'C'], boat: 'L' },
    { L: [], R: ['F', 'W', 'G', 'C'], boat: 'R' },
    { L: ['W'], R: ['F', 'G', 'C'], boat: 'R' },
    { L: ['G'], R: ['F', 'W', 'C'], boat: 'R' },
    { L: ['C'], R: ['F', 'W', 'G'], boat: 'R' },
    { L: ['W', 'C'], R: ['F', 'G'], boat: 'R' }
  ], texts: [
    'Not allowed. The farmer is on the second bank. The wolf and goat are alone on the first bank, so the wolf would eat the goat.',
    'Allowed (1 of 10): the start. Everything is on the first bank with the farmer.',
    'Allowed (2 of 10): the farmer, goat and cabbage are together. The wolf is alone on the second bank, which is safe.',
    'Allowed (3 of 10): the farmer, wolf and cabbage are together. The goat is alone on the second bank, which is safe.',
    'Allowed (4 of 10): the farmer, wolf and goat are together. The cabbage is alone on the second bank, which is safe.',
    'Allowed (5 of 10): the farmer and goat are on the first bank. The wolf and cabbage are together on the second bank, which is safe.',
    'Allowed (6 of 10): the goal. Everything is on the second bank with the farmer.',
    'Allowed (7 of 10): the wolf is alone on the first bank, with the farmer on the second bank. Safe.',
    'Allowed (8 of 10): the goat is alone on the first bank. Safe.',
    'Allowed (9 of 10): the cabbage is alone on the first bank. Safe.',
    'Allowed (10 of 10): the wolf and cabbage are on the first bank with no farmer. Safe, because the wolf and cabbage are not a forbidden pair.',
    'Summary: of all the ways to split the four items, ten states are allowed. The others leave the wolf with the goat, or the goat with the cabbage, with no farmer.'
  ] };
})();


/* ================= PP 2 and PP 3 state graphs (generated) ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  C["pp2-graph"] = {"kind": "graph", "label": "PP 2: state graph (jealous husbands)", "w": 860, "h": 360, "r": 12, "nodes": [{"id": "S0", "x": 60, "y": 180, "label": "S0"}, {"id": "S1", "x": 183, "y": 63, "label": "S1"}, {"id": "S2", "x": 183, "y": 110, "label": "S2"}, {"id": "S3", "x": 183, "y": 157, "label": "S3"}, {"id": "S4", "x": 183, "y": 203, "label": "S4"}, {"id": "S5", "x": 183, "y": 250, "label": "S5"}, {"id": "S6", "x": 183, "y": 297, "label": "S6"}, {"id": "S7", "x": 307, "y": 110, "label": "S7"}, {"id": "S8", "x": 307, "y": 250, "label": "S8"}, {"id": "S9", "x": 430, "y": 110, "label": "S9"}, {"id": "S10", "x": 430, "y": 250, "label": "S10"}, {"id": "S11", "x": 553, "y": 87, "label": "S11"}, {"id": "S12", "x": 553, "y": 180, "label": "S12"}, {"id": "S13", "x": 553, "y": 273, "label": "S13"}, {"id": "S14", "x": 677, "y": 180, "label": "S14"}, {"id": "S15", "x": 800, "y": 87, "label": "S15"}, {"id": "S16", "x": 800, "y": 180, "label": "S16"}, {"id": "S17", "x": 800, "y": 273, "label": "S17"}], "edges": [{"id": "e0", "a": "S0", "b": "S1"}, {"id": "e1", "a": "S0", "b": "S2"}, {"id": "e2", "a": "S0", "b": "S3"}, {"id": "e3", "a": "S0", "b": "S4"}, {"id": "e4", "a": "S0", "b": "S5"}, {"id": "e5", "a": "S0", "b": "S6"}, {"id": "e6", "a": "S4", "b": "S7"}, {"id": "e7", "a": "S5", "b": "S8"}, {"id": "e8", "a": "S6", "b": "S8"}, {"id": "e9", "a": "S6", "b": "S7"}, {"id": "e10", "a": "S7", "b": "S9"}, {"id": "e11", "a": "S8", "b": "S10"}, {"id": "e12", "a": "S9", "b": "S11"}, {"id": "e13", "a": "S9", "b": "S12"}, {"id": "e14", "a": "S10", "b": "S13"}, {"id": "e15", "a": "S10", "b": "S12"}, {"id": "e16", "a": "S11", "b": "S14"}, {"id": "e17", "a": "S12", "b": "S14"}, {"id": "e18", "a": "S13", "b": "S14"}, {"id": "e19", "a": "S14", "b": "S15"}, {"id": "e20", "a": "S14", "b": "S16"}, {"id": "e21", "a": "S14", "b": "S17"}], "steps": [{"show": [], "hl": [], "hn": {"S0": "start", "S14": "goal"}, "text": "The state graph. Each vertex S0 to S17 is an allowed state. Each edge is one legal boat trip. Start at S0 and reach the goal S14. The path below is a shortest path."}, {"show": ["e3"], "hl": ["e3"], "hn": {"S0": "start", "S14": "goal", "S4": "cur"}, "text": "Crossing 1. first bank: H2 W2 | second bank: H1 W1 | boat on the second bank."}, {"show": ["e3", "e6"], "hl": ["e6"], "hn": {"S0": "start", "S14": "goal", "S7": "cur"}, "text": "Crossing 2. first bank: H1 H2 W2 | second bank: W1 | boat on the first bank."}, {"show": ["e3", "e6", "e10"], "hl": ["e10"], "hn": {"S0": "start", "S14": "goal", "S9": "cur"}, "text": "Crossing 3. first bank: W2 | second bank: H1 H2 W1 | boat on the second bank."}, {"show": ["e3", "e6", "e10", "e12"], "hl": ["e12"], "hn": {"S0": "start", "S14": "goal", "S11": "cur"}, "text": "Crossing 4. first bank: H2 W2 | second bank: H1 W1 | boat on the first bank."}, {"show": ["e3", "e6", "e10", "e12", "e16"], "hl": ["e16"], "hn": {"S0": "start", "S14": "cur"}, "text": "Crossing 5. first bank: (nothing) | second bank: H1 H2 W1 W2 | boat on the second bank."}, {"show": ["e3", "e6", "e10", "e12", "e16"], "hl": [], "hn": {"S14": "goal"}, "text": "Goal reached in 5 crossings. This is the shortest path, because breadth-first search finds the fewest moves."}]};
  C["pp3-graph"] = {"kind": "graph", "label": "PP 3: state graph (three jealous wives)", "w": 960, "h": 420, "r": 12, "nodes": [{"id": "S0", "x": 60, "y": 210, "label": "S0"}, {"id": "S1", "x": 130, "y": 59, "label": "S1"}, {"id": "S2", "x": 130, "y": 97, "label": "S2"}, {"id": "S3", "x": 130, "y": 134, "label": "S3"}, {"id": "S4", "x": 130, "y": 172, "label": "S4"}, {"id": "S5", "x": 130, "y": 210, "label": "S5"}, {"id": "S6", "x": 130, "y": 248, "label": "S6"}, {"id": "S7", "x": 130, "y": 286, "label": "S7"}, {"id": "S8", "x": 130, "y": 323, "label": "S8"}, {"id": "S9", "x": 130, "y": 361, "label": "S9"}, {"id": "S10", "x": 200, "y": 97, "label": "S10"}, {"id": "S11", "x": 200, "y": 210, "label": "S11"}, {"id": "S12", "x": 200, "y": 323, "label": "S12"}, {"id": "S13", "x": 270, "y": 210, "label": "S13"}, {"id": "S14", "x": 340, "y": 97, "label": "S14"}, {"id": "S15", "x": 340, "y": 210, "label": "S15"}, {"id": "S16", "x": 340, "y": 323, "label": "S16"}, {"id": "S17", "x": 410, "y": 97, "label": "S17"}, {"id": "S18", "x": 410, "y": 210, "label": "S18"}, {"id": "S19", "x": 410, "y": 323, "label": "S19"}, {"id": "S20", "x": 480, "y": 97, "label": "S20"}, {"id": "S21", "x": 480, "y": 210, "label": "S21"}, {"id": "S22", "x": 480, "y": 323, "label": "S22"}, {"id": "S23", "x": 550, "y": 97, "label": "S23"}, {"id": "S24", "x": 550, "y": 210, "label": "S24"}, {"id": "S25", "x": 550, "y": 323, "label": "S25"}, {"id": "S26", "x": 620, "y": 210, "label": "S26"}, {"id": "S27", "x": 690, "y": 97, "label": "S27"}, {"id": "S28", "x": 690, "y": 210, "label": "S28"}, {"id": "S29", "x": 690, "y": 323, "label": "S29"}, {"id": "S30", "x": 760, "y": 68, "label": "S30"}, {"id": "S31", "x": 760, "y": 125, "label": "S31"}, {"id": "S32", "x": 760, "y": 182, "label": "S32"}, {"id": "S33", "x": 760, "y": 238, "label": "S33"}, {"id": "S34", "x": 760, "y": 295, "label": "S34"}, {"id": "S35", "x": 760, "y": 352, "label": "S35"}, {"id": "S36", "x": 830, "y": 210, "label": "S36"}, {"id": "S37", "x": 900, "y": 97, "label": "S37"}, {"id": "S38", "x": 900, "y": 210, "label": "S38"}, {"id": "S39", "x": 900, "y": 323, "label": "S39"}], "edges": [{"id": "e0", "a": "S0", "b": "S1"}, {"id": "e1", "a": "S0", "b": "S2"}, {"id": "e2", "a": "S0", "b": "S3"}, {"id": "e3", "a": "S0", "b": "S4"}, {"id": "e4", "a": "S0", "b": "S5"}, {"id": "e5", "a": "S0", "b": "S6"}, {"id": "e6", "a": "S0", "b": "S7"}, {"id": "e7", "a": "S0", "b": "S8"}, {"id": "e8", "a": "S0", "b": "S9"}, {"id": "e9", "a": "S4", "b": "S10"}, {"id": "e10", "a": "S4", "b": "S11"}, {"id": "e11", "a": "S5", "b": "S12"}, {"id": "e12", "a": "S5", "b": "S11"}, {"id": "e13", "a": "S6", "b": "S11"}, {"id": "e14", "a": "S7", "b": "S12"}, {"id": "e15", "a": "S7", "b": "S10"}, {"id": "e16", "a": "S8", "b": "S10"}, {"id": "e17", "a": "S9", "b": "S12"}, {"id": "e18", "a": "S10", "b": "S13"}, {"id": "e19", "a": "S11", "b": "S13"}, {"id": "e20", "a": "S12", "b": "S13"}, {"id": "e21", "a": "S13", "b": "S14"}, {"id": "e22", "a": "S13", "b": "S15"}, {"id": "e23", "a": "S13", "b": "S16"}, {"id": "e24", "a": "S14", "b": "S17"}, {"id": "e25", "a": "S15", "b": "S18"}, {"id": "e26", "a": "S16", "b": "S19"}, {"id": "e27", "a": "S17", "b": "S20"}, {"id": "e28", "a": "S17", "b": "S21"}, {"id": "e29", "a": "S18", "b": "S20"}, {"id": "e30", "a": "S18", "b": "S22"}, {"id": "e31", "a": "S19", "b": "S21"}, {"id": "e32", "a": "S19", "b": "S22"}, {"id": "e33", "a": "S20", "b": "S23"}, {"id": "e34", "a": "S21", "b": "S24"}, {"id": "e35", "a": "S22", "b": "S25"}, {"id": "e36", "a": "S23", "b": "S26"}, {"id": "e37", "a": "S24", "b": "S26"}, {"id": "e38", "a": "S25", "b": "S26"}, {"id": "e39", "a": "S26", "b": "S27"}, {"id": "e40", "a": "S26", "b": "S28"}, {"id": "e41", "a": "S26", "b": "S29"}, {"id": "e42", "a": "S27", "b": "S30"}, {"id": "e43", "a": "S27", "b": "S31"}, {"id": "e44", "a": "S27", "b": "S32"}, {"id": "e45", "a": "S28", "b": "S33"}, {"id": "e46", "a": "S28", "b": "S31"}, {"id": "e47", "a": "S28", "b": "S34"}, {"id": "e48", "a": "S29", "b": "S33"}, {"id": "e49", "a": "S29", "b": "S30"}, {"id": "e50", "a": "S29", "b": "S35"}, {"id": "e51", "a": "S30", "b": "S36"}, {"id": "e52", "a": "S31", "b": "S36"}, {"id": "e53", "a": "S32", "b": "S36"}, {"id": "e54", "a": "S33", "b": "S36"}, {"id": "e55", "a": "S34", "b": "S36"}, {"id": "e56", "a": "S35", "b": "S36"}, {"id": "e57", "a": "S36", "b": "S37"}, {"id": "e58", "a": "S36", "b": "S38"}, {"id": "e59", "a": "S36", "b": "S39"}], "steps": [{"show": [], "hl": [], "hn": {"S0": "start", "S36": "goal"}, "text": "The state graph. Each vertex S0 to S39 is an allowed state. Each edge is one legal boat trip. Start at S0 and reach the goal S36. The path below is a shortest path."}, {"show": ["e3"], "hl": ["e3"], "hn": {"S0": "start", "S36": "goal", "S4": "cur"}, "text": "Crossing 1. first bank: H3 W1 W2 W3 | second bank: H1 H2 | boat on the second bank."}, {"show": ["e3", "e9"], "hl": ["e9"], "hn": {"S0": "start", "S36": "goal", "S10": "cur"}, "text": "Crossing 2. first bank: H1 H3 W1 W2 W3 | second bank: H2 | boat on the first bank."}, {"show": ["e3", "e9", "e18"], "hl": ["e18"], "hn": {"S0": "start", "S36": "goal", "S13": "cur"}, "text": "Crossing 3. first bank: W1 W2 W3 | second bank: H1 H2 H3 | boat on the second bank."}, {"show": ["e3", "e9", "e18", "e21"], "hl": ["e21"], "hn": {"S0": "start", "S36": "goal", "S14": "cur"}, "text": "Crossing 4. first bank: H1 W1 W2 W3 | second bank: H2 H3 | boat on the first bank."}, {"show": ["e3", "e9", "e18", "e21", "e24"], "hl": ["e24"], "hn": {"S0": "start", "S36": "goal", "S17": "cur"}, "text": "Crossing 5. first bank: H1 W1 | second bank: H2 H3 W2 W3 | boat on the second bank."}, {"show": ["e3", "e9", "e18", "e21", "e24", "e27"], "hl": ["e27"], "hn": {"S0": "start", "S36": "goal", "S20": "cur"}, "text": "Crossing 6. first bank: H1 H2 W1 W2 | second bank: H3 W3 | boat on the first bank."}, {"show": ["e3", "e9", "e18", "e21", "e24", "e27", "e33"], "hl": ["e33"], "hn": {"S0": "start", "S36": "goal", "S23": "cur"}, "text": "Crossing 7. first bank: H1 H2 | second bank: H3 W1 W2 W3 | boat on the second bank."}, {"show": ["e3", "e9", "e18", "e21", "e24", "e27", "e33", "e36"], "hl": ["e36"], "hn": {"S0": "start", "S36": "goal", "S26": "cur"}, "text": "Crossing 8. first bank: H1 H2 H3 | second bank: W1 W2 W3 | boat on the first bank."}, {"show": ["e3", "e9", "e18", "e21", "e24", "e27", "e33", "e36", "e39"], "hl": ["e39"], "hn": {"S0": "start", "S36": "goal", "S27": "cur"}, "text": "Crossing 9. first bank: H3 | second bank: H1 H2 W1 W2 W3 | boat on the second bank."}, {"show": ["e3", "e9", "e18", "e21", "e24", "e27", "e33", "e36", "e39", "e42"], "hl": ["e42"], "hn": {"S0": "start", "S36": "goal", "S30": "cur"}, "text": "Crossing 10. first bank: H1 H3 | second bank: H2 W1 W2 W3 | boat on the first bank."}, {"show": ["e3", "e9", "e18", "e21", "e24", "e27", "e33", "e36", "e39", "e42", "e51"], "hl": ["e51"], "hn": {"S0": "start", "S36": "cur"}, "text": "Crossing 11. first bank: (nothing) | second bank: H1 H2 H3 W1 W2 W3 | boat on the second bank."}, {"show": ["e3", "e9", "e18", "e21", "e24", "e27", "e33", "e36", "e39", "e42", "e51"], "hl": [], "hn": {"S36": "goal"}, "text": "Goal reached in 11 crossings. This is the shortest path, because breadth-first search finds the fewest moves."}]};
})();

/* PP 4 state graph (generated) */
(function () { window.VIZ_CONFIGS['pp4-graph'] = {"kind": "graph", "label": "PP 4: state graph (water jugs)", "w": 900, "h": 380, "r": 14, "nodes": [{"id": "S0", "x": 60, "y": 190, "label": "0,0", "sub": ""}, {"id": "S1", "x": 171, "y": 115, "label": "0,5", "sub": ""}, {"id": "S2", "x": 171, "y": 265, "label": "3,0", "sub": ""}, {"id": "S3", "x": 283, "y": 90, "label": "0,3", "sub": ""}, {"id": "S4", "x": 283, "y": 190, "label": "3,2", "sub": ""}, {"id": "S5", "x": 283, "y": 290, "label": "3,5", "sub": ""}, {"id": "S6", "x": 394, "y": 115, "label": "0,2", "sub": ""}, {"id": "S7", "x": 394, "y": 265, "label": "3,3", "sub": ""}, {"id": "S8", "x": 506, "y": 115, "label": "1,5", "sub": ""}, {"id": "S9", "x": 506, "y": 265, "label": "2,0", "sub": ""}, {"id": "S10", "x": 617, "y": 115, "label": "1,0", "sub": ""}, {"id": "S11", "x": 617, "y": 265, "label": "2,5", "sub": ""}, {"id": "S12", "x": 729, "y": 115, "label": "0,1", "sub": ""}, {"id": "S13", "x": 729, "y": 265, "label": "3,4", "sub": ""}, {"id": "S14", "x": 840, "y": 115, "label": "0,4", "sub": ""}, {"id": "S15", "x": 840, "y": 265, "label": "3,1", "sub": ""}], "edges": [{"id": "a0", "a": "S0", "b": "S2", "dir": true}, {"id": "a1", "a": "S0", "b": "S1", "dir": true}, {"id": "a2", "a": "S2", "b": "S5", "dir": true}, {"id": "a3", "a": "S2", "b": "S0", "dir": true}, {"id": "a4", "a": "S2", "b": "S3", "dir": true}, {"id": "a5", "a": "S1", "b": "S5", "dir": true}, {"id": "a6", "a": "S1", "b": "S0", "dir": true}, {"id": "a7", "a": "S1", "b": "S4", "dir": true}, {"id": "a8", "a": "S5", "b": "S1", "dir": true}, {"id": "a9", "a": "S5", "b": "S2", "dir": true}, {"id": "a10", "a": "S3", "b": "S7", "dir": true}, {"id": "a11", "a": "S3", "b": "S1", "dir": true}, {"id": "a12", "a": "S3", "b": "S0", "dir": true}, {"id": "a13", "a": "S3", "b": "S2", "dir": true}, {"id": "a14", "a": "S4", "b": "S5", "dir": true}, {"id": "a15", "a": "S4", "b": "S6", "dir": true}, {"id": "a16", "a": "S4", "b": "S2", "dir": true}, {"id": "a17", "a": "S4", "b": "S1", "dir": true}, {"id": "a18", "a": "S7", "b": "S5", "dir": true}, {"id": "a19", "a": "S7", "b": "S3", "dir": true}, {"id": "a20", "a": "S7", "b": "S2", "dir": true}, {"id": "a21", "a": "S7", "b": "S8", "dir": true}, {"id": "a22", "a": "S6", "b": "S4", "dir": true}, {"id": "a23", "a": "S6", "b": "S1", "dir": true}, {"id": "a24", "a": "S6", "b": "S0", "dir": true}, {"id": "a25", "a": "S6", "b": "S9", "dir": true}, {"id": "a26", "a": "S8", "b": "S5", "dir": true}, {"id": "a27", "a": "S8", "b": "S1", "dir": true}, {"id": "a28", "a": "S8", "b": "S10", "dir": true}, {"id": "a29", "a": "S8", "b": "S7", "dir": true}, {"id": "a30", "a": "S9", "b": "S2", "dir": true}, {"id": "a31", "a": "S9", "b": "S11", "dir": true}, {"id": "a32", "a": "S9", "b": "S0", "dir": true}, {"id": "a33", "a": "S9", "b": "S6", "dir": true}, {"id": "a34", "a": "S10", "b": "S2", "dir": true}, {"id": "a35", "a": "S10", "b": "S8", "dir": true}, {"id": "a36", "a": "S10", "b": "S0", "dir": true}, {"id": "a37", "a": "S10", "b": "S12", "dir": true}, {"id": "a38", "a": "S11", "b": "S5", "dir": true}, {"id": "a39", "a": "S11", "b": "S1", "dir": true}, {"id": "a40", "a": "S11", "b": "S9", "dir": true}, {"id": "a41", "a": "S11", "b": "S13", "dir": true}, {"id": "a42", "a": "S12", "b": "S15", "dir": true}, {"id": "a43", "a": "S12", "b": "S1", "dir": true}, {"id": "a44", "a": "S12", "b": "S0", "dir": true}, {"id": "a45", "a": "S12", "b": "S10", "dir": true}, {"id": "a46", "a": "S13", "b": "S5", "dir": true}, {"id": "a47", "a": "S13", "b": "S14", "dir": true}, {"id": "a48", "a": "S13", "b": "S2", "dir": true}, {"id": "a49", "a": "S13", "b": "S11", "dir": true}, {"id": "a50", "a": "S15", "b": "S5", "dir": true}, {"id": "a51", "a": "S15", "b": "S12", "dir": true}, {"id": "a52", "a": "S15", "b": "S2", "dir": true}, {"id": "a53", "a": "S15", "b": "S14", "dir": true}, {"id": "a54", "a": "S14", "b": "S13", "dir": true}, {"id": "a55", "a": "S14", "b": "S1", "dir": true}, {"id": "a56", "a": "S14", "b": "S0", "dir": true}, {"id": "a57", "a": "S14", "b": "S15", "dir": true}], "steps": [{"show": [], "hl": [], "hn": {"S0": "start", "S8": "goal"}, "text": "The state graph. A state is (a, b): a gallons in the 3-gallon jug and b gallons in the 5-gallon jug. Each arc is one allowed action. The start is (0, 0). The goal is any state with 1 gallon in the 3-gallon jug, such as (1, 5)."}, {"show": ["a0"], "hl": ["a0"], "hn": {"S0": "start", "S2": "cur"}, "text": "Step 1: fill 3. Now the 3-gallon jug has 3 and the 5-gallon jug has 0."}, {"show": ["a0", "a4"], "hl": ["a4"], "hn": {"S0": "start", "S3": "cur"}, "text": "Step 2: pour 3 into 5. Now the 3-gallon jug has 0 and the 5-gallon jug has 3."}, {"show": ["a0", "a4", "a10"], "hl": ["a10"], "hn": {"S0": "start", "S7": "cur"}, "text": "Step 3: fill 3. Now the 3-gallon jug has 3 and the 5-gallon jug has 3."}, {"show": ["a0", "a4", "a10", "a21"], "hl": ["a21"], "hn": {"S0": "start", "S8": "cur"}, "text": "Step 4: pour 3 into 5. Now the 3-gallon jug has 1 and the 5-gallon jug has 5."}, {"show": ["a0", "a4", "a10", "a21"], "hl": [], "hn": {"S8": "goal"}, "text": "Goal: (1, 5). The 3-gallon jug holds exactly 1 gallon. The path has 4 arcs, and breadth-first search gives the shortest path."}]}; })();

/* ================= Chapter 1 theory figures (not covered in Sections 1 and 2) ================= */
(function () {
  var C = window.VIZ_CONFIGS;

  /* Injective, surjective, bijective: a map phi from V(G) (left) to V(H) (right). An arrow x to y means phi(x) = y. */
  C['map-inj'] = { kind: 'graph', label: 'Injective: no two vertices share an image', w: 640, h: 320, r: 16,
    nodes: [
      { id: 'a', x: 110, y: 70, label: 'a' }, { id: 'b', x: 110, y: 130, label: 'b' },
      { id: 'c', x: 110, y: 190, label: 'c' }, { id: 'd', x: 110, y: 250, label: 'd' },
      { id: 'A', x: 530, y: 40, label: 'A' }, { id: 'B', x: 530, y: 100, label: 'B' },
      { id: 'C', x: 530, y: 160, label: 'C' }, { id: 'D', x: 530, y: 220, label: 'D' },
      { id: 'E', x: 530, y: 280, label: 'E' }
    ],
    edges: [
      { id: 'ma', a: 'a', b: 'A', dir: true }, { id: 'mb', a: 'b', b: 'B', dir: true },
      { id: 'mc', a: 'c', b: 'C', dir: true }, { id: 'md', a: 'd', b: 'D', dir: true }
    ],
    steps: [
      { show: [], hl: [], hn: {}, text: 'A function phi sends each vertex of G (left) to a vertex of H (right). An arrow from x to y means phi(x) = y. G has vertices a, b, c, d. H has vertices A, B, C, D, E.' },
      { show: ['ma'], hl: ['ma'], hn: { a: 'cur', A: 'cur' }, text: 'phi(a) = A.' },
      { show: ['ma', 'mb'], hl: ['mb'], hn: { b: 'cur', B: 'cur' }, text: 'phi(b) = B.' },
      { show: ['ma', 'mb', 'mc'], hl: ['mc'], hn: { c: 'cur', C: 'cur' }, text: 'phi(c) = C.' },
      { show: ['ma', 'mb', 'mc', 'md'], hl: ['md'], hn: { d: 'cur', D: 'cur' }, text: 'phi(d) = D. Each vertex of H receives at most one arrow, so phi is <b>injective</b>: no two vertices of G go to the same vertex of H.' },
      { show: ['ma', 'mb', 'mc', 'md'], hl: [], hn: { E: 'bad' }, text: 'E receives no arrow, so phi is <b>not surjective</b>. phi is injective but not surjective.' }
    ]
  };

  /* not injective, but surjective */
  C['map-surj'] = { kind: 'graph', label: 'Surjective: every vertex of H is hit', w: 640, h: 340, r: 16,
    nodes: [
      { id: 'a', x: 110, y: 40, label: 'a' }, { id: 'b', x: 110, y: 110, label: 'b' },
      { id: 'c', x: 110, y: 180, label: 'c' }, { id: 'd', x: 110, y: 250, label: 'd' },
      { id: 'e', x: 110, y: 320, label: 'e' },
      { id: 'A', x: 530, y: 80, label: 'A' }, { id: 'B', x: 530, y: 160, label: 'B' },
      { id: 'C', x: 530, y: 240, label: 'C' }, { id: 'D', x: 530, y: 320, label: 'D' }
    ],
    edges: [
      { id: 'ma', a: 'a', b: 'A', dir: true }, { id: 'mb', a: 'b', b: 'A', dir: true },
      { id: 'mc', a: 'c', b: 'B', dir: true }, { id: 'md', a: 'd', b: 'C', dir: true },
      { id: 'me', a: 'e', b: 'D', dir: true }
    ],
    steps: [
      { show: [], hl: [], hn: {}, text: 'G has five vertices a, b, c, d, e. H has four vertices A, B, C, D. Each arrow sends a vertex of G to a vertex of H.' },
      { show: ['ma'], hl: ['ma'], hn: { a: 'cur', A: 'cur' }, text: 'phi(a) = A.' },
      { show: ['ma', 'mb'], hl: ['mb'], hn: { b: 'cur', A: 'bad' }, text: 'phi(b) = A too. Two vertices of G go to the same vertex, so phi is <b>not injective</b>.' },
      { show: ['ma', 'mb', 'mc', 'md', 'me'], hl: [], hn: { A: 'c1', B: 'c1', C: 'c1', D: 'c1' }, text: 'phi(c) = B, phi(d) = C and phi(e) = D. Every vertex of H now has an arrow, so phi is <b>surjective</b>. It is not a bijection, because it is not injective.' }
    ]
  };

  /* injective and surjective: a bijection */
  C['map-bij'] = { kind: 'graph', label: 'Bijective: injective and surjective', w: 640, h: 360, r: 16,
    nodes: [
      { id: 'a', x: 110, y: 60, label: 'a' }, { id: 'b', x: 110, y: 140, label: 'b' },
      { id: 'c', x: 110, y: 220, label: 'c' }, { id: 'd', x: 110, y: 300, label: 'd' },
      { id: 'A', x: 530, y: 60, label: 'A' }, { id: 'B', x: 530, y: 140, label: 'B' },
      { id: 'C', x: 530, y: 220, label: 'C' }, { id: 'D', x: 530, y: 300, label: 'D' }
    ],
    edges: [
      { id: 'ma', a: 'a', b: 'A', dir: true }, { id: 'mb', a: 'b', b: 'C', dir: true },
      { id: 'mc', a: 'c', b: 'B', dir: true }, { id: 'md', a: 'd', b: 'D', dir: true }
    ],
    steps: [
      { show: [], hl: [], hn: {}, text: 'A bijection is a map that is both injective and surjective: it gives a one-to-one correspondence between the vertices.' },
      { show: ['ma'], hl: ['ma'], hn: { a: 'cur', A: 'cur' }, text: 'phi(a) = A.' },
      { show: ['ma', 'mb'], hl: ['mb'], hn: { b: 'cur', C: 'cur' }, text: 'phi(b) = C.' },
      { show: ['ma', 'mb', 'mc'], hl: ['mc'], hn: { c: 'cur', B: 'cur' }, text: 'phi(c) = B.' },
      { show: ['ma', 'mb', 'mc', 'md'], hl: ['md'], hn: { d: 'cur', D: 'cur' }, text: 'phi(d) = D. Every vertex of G goes to a different vertex of H (injective), and every vertex of H is hit (surjective). So phi is a <b>bijection</b>.' }
    ]
  };

  /* phi must keep adjacency: G is the path a, b, c, d; H is the path A, C, B, D */
  C['phi-check'] = { kind: 'graph', label: 'A bijection that keeps adjacency', w: 800, h: 220, r: 16,
    nodes: [
      { id: 'a', x: 60, y: 90, label: 'a', sub: 'to A' }, { id: 'b', x: 160, y: 90, label: 'b', sub: 'to C' },
      { id: 'c', x: 260, y: 90, label: 'c', sub: 'to B' }, { id: 'd', x: 360, y: 90, label: 'd', sub: 'to D' },
      { id: 'A', x: 470, y: 90, label: 'A' }, { id: 'B', x: 570, y: 90, label: 'B' },
      { id: 'C', x: 670, y: 90, label: 'C' }, { id: 'D', x: 760, y: 90, label: 'D' }
    ],
    edges: [
      { id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }, { id: 'cd', a: 'c', b: 'd' },
      { id: 'AC', a: 'A', b: 'C' }, { id: 'CB', a: 'C', b: 'B' }, { id: 'BD', a: 'B', b: 'D' }
    ],
    steps: [
      { show: ['ab', 'bc', 'cd', 'AC', 'CB', 'BD'], hl: [], hn: {}, text: 'phi sends a to A, b to C, c to B and d to D (shown under each vertex of G). It is a bijection. Now check the edges.' },
      { show: ['ab', 'bc', 'cd', 'AC', 'CB', 'BD'], hl: ['ab', 'AC'], hn: {}, text: 'Edge ab of G maps to phi(a)phi(b) = AC. AC is an edge of H, so adjacency is kept.' },
      { show: ['ab', 'bc', 'cd', 'AC', 'CB', 'BD'], hl: ['bc', 'CB'], hn: {}, text: 'Edge bc of G maps to CB. CB is an edge of H.' },
      { show: ['ab', 'bc', 'cd', 'AC', 'CB', 'BD'], hl: ['cd', 'BD'], hn: {}, text: 'Edge cd of G maps to BD. BD is an edge of H. Every edge of G maps to an edge of H, and both graphs have 3 edges. So phi is an <b>isomorphism</b>, and G and H are isomorphic.' }
    ]
  };

  /* the same bijection, now with a bad check: phi(a) = A and phi(b) = B */
  C['phi-bad'] = { kind: 'graph', label: 'A bijection that breaks adjacency', w: 800, h: 220, r: 16,
    nodes: [
      { id: 'a', x: 60, y: 90, label: 'a', sub: 'to A' }, { id: 'b', x: 160, y: 90, label: 'b', sub: 'to B' },
      { id: 'c', x: 260, y: 90, label: 'c', sub: 'to C' }, { id: 'd', x: 360, y: 90, label: 'd', sub: 'to D' },
      { id: 'A', x: 470, y: 90, label: 'A' }, { id: 'B', x: 570, y: 90, label: 'B' },
      { id: 'C', x: 670, y: 90, label: 'C' }, { id: 'D', x: 760, y: 90, label: 'D' }
    ],
    edges: [
      { id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }, { id: 'cd', a: 'c', b: 'd' },
      { id: 'AC', a: 'A', b: 'C' }, { id: 'CB', a: 'C', b: 'B' }, { id: 'BD', a: 'B', b: 'D' },
      { id: 'AB', a: 'A', b: 'B' }
    ],
    steps: [
      { show: ['ab', 'bc', 'cd', 'AC', 'CB', 'BD'], hl: [], hn: {}, text: 'Now phi sends a to A, b to B, c to C and d to D. This is still a bijection. Check the edges.' },
      { show: ['ab', 'bc', 'cd', 'AC', 'CB', 'BD'], hl: ['ab'], hn: {}, cand: ['AB'], text: 'Edge ab of G maps to AB. AB is not an edge of H (dashed line). Adjacency is broken, so phi is <b>not</b> an isomorphism.' },
      { show: ['ab', 'bc', 'cd', 'AC', 'CB', 'BD'], hl: [], hn: {}, text: 'A bijection is not enough. Adjacency must be kept, so the edges must map to edges.' }
    ]
  };

  /* not isomorphic, test 1: different number of edges. G = 5-cycle, H = path on 5 vertices */
  C['ni-count'] = { kind: 'graph', label: 'Not isomorphic: different numbers of edges', w: 720, h: 240, r: 16,
    nodes: [
      { id: 'a', x: 150, y: 40, label: 'a' }, { id: 'b', x: 230, y: 100, label: 'b' },
      { id: 'c', x: 200, y: 190, label: 'c' }, { id: 'd', x: 100, y: 190, label: 'd' },
      { id: 'e', x: 70, y: 100, label: 'e' },
      { id: '1', x: 420, y: 130, label: '1' }, { id: '2', x: 490, y: 130, label: '2' },
      { id: '3', x: 560, y: 130, label: '3' }, { id: '4', x: 630, y: 130, label: '4' },
      { id: '5', x: 700, y: 130, label: '5' }
    ],
    edges: [
      { id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }, { id: 'cd', a: 'c', b: 'd' },
      { id: 'de', a: 'd', b: 'e' }, { id: 'ea', a: 'e', b: 'a' },
      { id: 'p12', a: '1', b: '2' }, { id: 'p23', a: '2', b: '3' }, { id: 'p34', a: '3', b: '4' }, { id: 'p45', a: '4', b: '5' }
    ],
    steps: [
      { show: [], hl: [], hn: {}, text: 'G (left) is the 5-cycle a, b, c, d, e. H (right) is the path 1, 2, 3, 4, 5. Both have 5 vertices.' },
      { show: ['ab', 'bc', 'cd', 'de', 'ea'], hl: [], hn: {}, text: 'Count the edges of G: ab, bc, cd, de, ea. There are <b>5</b>.' },
      { show: ['ab', 'bc', 'cd', 'de', 'ea', 'p12', 'p23', 'p34', 'p45'], hl: [], hn: {}, text: 'Count the edges of H: 12, 23, 34, 45. There are <b>4</b>.' },
      { show: ['ab', 'bc', 'cd', 'de', 'ea', 'p12', 'p23', 'p34', 'p45'], hl: [], hn: {}, text: 'Isomorphic graphs have the same number of edges. 5 is not 4, so G and H are <b>not isomorphic</b>.' }
    ]
  };

  /* not isomorphic, test 2: degree sequence. G = triangle abc with pendant cd (degrees 2, 2, 3, 1); H = 4-cycle (2, 2, 2, 2) */
  C['ni-deg'] = { kind: 'graph', label: 'Not isomorphic: different degree sequences', w: 640, h: 240, r: 16,
    nodes: [
      { id: 'a', x: 100, y: 50, label: 'a' }, { id: 'b', x: 40, y: 170, label: 'b' },
      { id: 'c', x: 160, y: 170, label: 'c' }, { id: 'd', x: 250, y: 100, label: 'd' },
      { id: 'A', x: 440, y: 60, label: 'A' }, { id: 'B', x: 580, y: 60, label: 'B' },
      { id: 'C', x: 580, y: 180, label: 'C' }, { id: 'D', x: 440, y: 180, label: 'D' }
    ],
    edges: [
      { id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }, { id: 'ca', a: 'c', b: 'a' }, { id: 'cd', a: 'c', b: 'd' },
      { id: 'AB', a: 'A', b: 'B' }, { id: 'BC', a: 'B', b: 'C' }, { id: 'CD', a: 'C', b: 'D' }, { id: 'DA', a: 'D', b: 'A' }
    ],
    steps: [
      { show: [], hl: [], hn: {}, text: 'G (left) is a triangle abc with one extra edge cd. H (right) is a 4-cycle A, B, C, D. Both have 4 vertices and 4 edges.' },
      { show: ['ab', 'bc', 'ca', 'cd'], hl: [], hn: {}, deg: ['ab', 'bc', 'ca', 'cd'], text: 'Degrees in G: a has 2, b has 2, c has 3 and d has 1. The degree sequence is 3, 2, 2, 1.' },
      { show: ['AB', 'BC', 'CD', 'DA'], hl: [], hn: {}, deg: ['AB', 'BC', 'CD', 'DA'], text: 'Degrees in H: all four vertices have degree 2. The degree sequence is 2, 2, 2, 2.' },
      { show: ['ab', 'bc', 'ca', 'cd', 'AB', 'BC', 'CD', 'DA'], hl: [], hn: {}, text: 'The degree sequences differ. An isomorphism sends each vertex to a vertex of the same degree, so G and H are <b>not isomorphic</b>.' }
    ]
  };

  /* not isomorphic, test 3: a triangle in one graph but not in the other (same two graphs) */
  C['ni-tri'] = { kind: 'graph', label: 'Not isomorphic: a triangle in one graph only', w: 640, h: 240, r: 16,
    nodes: [
      { id: 'a', x: 100, y: 50, label: 'a' }, { id: 'b', x: 40, y: 170, label: 'b' },
      { id: 'c', x: 160, y: 170, label: 'c' }, { id: 'd', x: 250, y: 100, label: 'd' },
      { id: 'A', x: 440, y: 60, label: 'A' }, { id: 'B', x: 580, y: 60, label: 'B' },
      { id: 'C', x: 580, y: 180, label: 'C' }, { id: 'D', x: 440, y: 180, label: 'D' }
    ],
    edges: [
      { id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }, { id: 'ca', a: 'c', b: 'a' }, { id: 'cd', a: 'c', b: 'd' },
      { id: 'AB', a: 'A', b: 'B' }, { id: 'BC', a: 'B', b: 'C' }, { id: 'CD', a: 'C', b: 'D' }, { id: 'DA', a: 'D', b: 'A' }
    ],
    steps: [
      { show: ['ab', 'bc', 'ca', 'cd', 'AB', 'BC', 'CD', 'DA'], hl: [], hn: {}, text: 'G has a triangle: a, b and c are all joined to each other. H has no triangle. Its only cycle is A, B, C, D.' },
      { show: ['ab', 'bc', 'ca', 'cd', 'AB', 'BC', 'CD', 'DA'], hl: ['ab', 'bc', 'ca'], hn: { a: 'c1', b: 'c1', c: 'c1' }, text: 'The triangle abc in G.' },
      { show: ['ab', 'bc', 'ca', 'cd', 'AB', 'BC', 'CD', 'DA'], hl: [], hn: {}, text: 'Suppose an isomorphism phi existed. It keeps adjacency, so it would send the triangle abc to three vertices of H that are all joined to each other. H has no such three vertices.' },
      { show: ['ab', 'bc', 'ca', 'cd', 'AB', 'BC', 'CD', 'DA'], hl: [], hn: {}, text: 'So no isomorphism exists, and G and H are <b>not isomorphic</b>. A structure that one graph has and the other lacks proves this.' }
    ]
  };

  C['th-comp'] = { kind: 'graph', label: 'Components of a disconnected graph', w: 640, h: 220, r: 16,
    nodes: [
      { id: 'p', x: 90, y: 60, label: 'p' }, { id: 'q', x: 40, y: 150, label: 'q' }, { id: 'r', x: 140, y: 150, label: 'r' },
      { id: 's', x: 300, y: 80, label: 's' }, { id: 't', x: 380, y: 80, label: 't' },
      { id: 'u', x: 530, y: 110, label: 'u' }
    ],
    edges: [
      { id: 'pq', a: 'p', b: 'q' }, { id: 'qr', a: 'q', b: 'r' }, { id: 'pr', a: 'p', b: 'r' },
      { id: 'st', a: 's', b: 't' }
    ],
    steps: [
      { show: [], hl: [], hn: {}, text: 'A graph G with three pieces. There is no path between pieces.' },
      { show: ['pq', 'qr', 'pr'], hl: ['pq', 'qr', 'pr'], hn: { p: 'c1', q: 'c1', r: 'c1' }, text: 'Piece 1: a triangle. Every two of p, q, r are joined, so this piece is <b>connected</b>.' },
      { show: ['pq', 'qr', 'pr', 'st'], hl: ['st'], hn: { p: 'c1', q: 'c1', r: 'c1', s: 'c2', t: 'c2' }, text: 'Piece 2: the edge st. It is connected too, and it is a separate piece from the triangle.' },
      { show: ['pq', 'qr', 'pr', 'st'], hl: [], hn: { p: 'c1', q: 'c1', r: 'c1', s: 'c2', t: 'c2', u: 'c2' }, text: 'Piece 3: the single vertex u. A single vertex is also connected, so it is a piece of its own.' },
      { show: ['pq', 'qr', 'pr', 'st'], hl: [], hn: { p: 'c1', q: 'c1', r: 'c1', s: 'c2', t: 'c2', u: 'c2' }, text: 'Each connected piece is a <b>component</b>. G has three components.' }
    ]
  };

  C['th-del'] = { kind: 'graph', label: 'Deleting an edge and deleting a vertex', w: 640, h: 240, r: 16,
    nodes: [
      { id: 'a', x: 60, y: 40, label: 'a' }, { id: 'b', x: 200, y: 40, label: 'b' },
      { id: 'c', x: 200, y: 180, label: 'c' }, { id: 'd', x: 60, y: 180, label: 'd' },
      { id: 'a2', x: 360, y: 40, label: 'a' }, { id: 'b2', x: 500, y: 40, label: 'b' },
      { id: 'c2', x: 500, y: 180, label: 'c' }, { id: 'd2', x: 360, y: 180, label: 'd' }
    ],
    edges: [
      { id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }, { id: 'cd', a: 'c', b: 'd' }, { id: 'da', a: 'd', b: 'a' },
      { id: 'ac', a: 'a', b: 'c' },
      { id: 'ab2', a: 'a2', b: 'b2' }, { id: 'bc2', a: 'b2', b: 'c2' }, { id: 'cd2', a: 'c2', b: 'd2' }, { id: 'da2', a: 'd2', b: 'a2' }
    ],
    steps: [
      { show: ['ab', 'bc', 'cd', 'da', 'ac'], hl: [], hn: {}, text: 'The graph G on vertices a, b, c, d. Its edges are ab, bc, cd, da and ac.' },
      { show: ['ab', 'bc', 'cd', 'da'], hl: [], hn: {}, text: '<b>G - ac</b>: delete the edge ac only. All four vertices stay. The result has 4 edges.' },
      { show: ['ab2', 'bc2', 'cd2', 'da2'], hl: [], hn: {}, text: 'Right: the graph G - ac. It has the same four vertices and the four edges that remain.' }
    ]
  };

  C['th-con'] = { kind: 'graph', label: 'Contracting an edge', w: 640, h: 240, r: 16,
    nodes: [
      { id: 'a', x: 60, y: 40, label: 'a' }, { id: 'b', x: 200, y: 40, label: 'b' },
      { id: 'c', x: 200, y: 180, label: 'c' }, { id: 'd', x: 60, y: 180, label: 'd' },
      { id: 'x', x: 460, y: 110, label: 'a=c', sub: 'from a and c' }, { id: 'b2', x: 340, y: 40, label: 'b' }, { id: 'd2', x: 340, y: 180, label: 'd' }
    ],
    edges: [
      { id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }, { id: 'cd', a: 'c', b: 'd' }, { id: 'da', a: 'd', b: 'a' },
      { id: 'ac', a: 'a', b: 'c' },
      { id: 'xb1', a: 'b2', b: 'x' }, { id: 'xb2', a: 'b2', b: 'x', off: 14 }, { id: 'xd1', a: 'd2', b: 'x' }, { id: 'xd2', a: 'd2', b: 'x', off: 14 }
    ],
    steps: [
      { show: ['ab', 'bc', 'cd', 'da', 'ac'], hl: ['ac'], hn: {}, text: 'Left: G. The edge ac joins a and c. We contract it.' },
      { show: ['xb1', 'xb2', 'xd1', 'xd2'], hl: [], hn: {}, text: 'Right: G \\ ac. The edge ac is removed, and its ends a and c become one vertex, shown as a=c.' },
      { show: ['xb1', 'xb2', 'xd1', 'xd2'], hl: ['xb1', 'xb2'], hn: {}, text: 'The edges ab and bc both join b to the new vertex, so they become <b>multiple edges</b>. The same happens for cd and da.' }
    ]
  };

  C['th-mat'] = { kind: 'graph', label: 'Book Figure 1.20: labelled graph for the matrices', w: 360, h: 240, r: 16,
    nodes: [
      { id: '1', x: 70, y: 60, label: '1' }, { id: '2', x: 250, y: 60, label: '2' },
      { id: '3', x: 250, y: 180, label: '3' }, { id: '4', x: 70, y: 180, label: '4' }
    ],
    edges: [
      { id: 'e1', a: '1', b: '2', label: '1' }, { id: 'e2', a: '2', b: '3', label: '2' },
      { id: 'e3', a: '3', b: '4', label: '3' }, { id: 'e4', a: '4', b: '1', label: '4' },
      { id: 'e5', a: '2', b: '4', label: '5', off: 40 }, { id: 'e6', a: '2', b: '4', label: '6', off: -40 }
    ],
    steps: [
      { show: [], hl: [], hn: {}, text: 'Number the vertices 1, 2, 3, 4 and the edges 1 to 6, as in book Figure 1.20.' },
      { show: ['e1', 'e2', 'e3', 'e4'], hl: [], hn: {}, text: 'Edges 1 to 4 are the sides 12, 23, 34 and 41.' },
      { show: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6'], hl: ['e5', 'e6'], hn: {}, text: 'Edges 5 and 6 both join 2 and 4. They are multiple edges, so entry (2, 4) of A is 2.' }
    ]
  };

  C['th-bip'] = { kind: 'graph', label: 'Complete bipartite graph K₂,₃', w: 420, h: 300, r: 16,
    nodes: [
      { id: 'a1', x: 90, y: 90, label: 'a1' }, { id: 'a2', x: 90, y: 220, label: 'a2' },
      { id: 'b1', x: 330, y: 50, label: 'b1' }, { id: 'b2', x: 330, y: 150, label: 'b2' }, { id: 'b3', x: 330, y: 250, label: 'b3' }
    ],
    edges: [
      { id: 'a1b1', a: 'a1', b: 'b1' }, { id: 'a1b2', a: 'a1', b: 'b2' }, { id: 'a1b3', a: 'a1', b: 'b3' },
      { id: 'a2b1', a: 'a2', b: 'b1' }, { id: 'a2b2', a: 'a2', b: 'b2' }, { id: 'a2b3', a: 'a2', b: 'b3' }
    ],
    steps: [
      { show: [], hl: [], hn: { a1: 'c1', a2: 'c1', b1: 'c2', b2: 'c2', b3: 'c2' }, text: 'Two sets: A = {a1, a2} in green and B = {b1, b2, b3} in blue. Every edge must join A to B.' },
      { show: ['a1b1', 'a1b2', 'a1b3'], hl: ['a1b1', 'a1b2', 'a1b3'], hn: { a1: 'c1', a2: 'c1', b1: 'c2', b2: 'c2', b3: 'c2' }, text: 'a1 is joined to every vertex of B. That gives 3 edges.' },
      { show: ['a1b1', 'a1b2', 'a1b3', 'a2b1', 'a2b2', 'a2b3'], hl: ['a2b1', 'a2b2', 'a2b3'], hn: { a1: 'c1', a2: 'c1', b1: 'c2', b2: 'c2', b3: 'c2' }, text: 'a2 is joined to every vertex of B too. Now there are 6 edges, which is 2 times 3.' }
    ]
  };
})();

/* ================= Pending Chapter 1 exercises: figures ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  var K33E = ['ux', 'uy', 'uz', 'vx', 'vy', 'vz', 'wx', 'wy', 'wz'];
  C['ex117-ge'] = { kind: 'graph', label: 'Exercise 1.17: G and G - e', w: 320, h: 230, r: 14,
    nodes: [
      { id: 'u', x: 50, y: 40, label: 'u' }, { id: 'v', x: 160, y: 40, label: 'v' }, { id: 'w', x: 270, y: 40, label: 'w' },
      { id: 'x', x: 50, y: 190, label: 'x' }, { id: 'y', x: 160, y: 190, label: 'y' }, { id: 'z', x: 270, y: 190, label: 'z' }
    ],
    edges: K33E.map(function (e) { return { id: e, a: e[0], b: e[1] }; }),
    steps: [
      { show: K33E, hl: ['ux'], hn: {}, text: 'G is the graph of Figure 1.3. Its nine edges join {u, v, w} to {x, y, z}. The edge e = ux is highlighted.' },
      { show: K33E.filter(function (e) { return e !== 'ux'; }), hl: [], hn: {}, text: 'G - e: delete ux. All six vertices stay. The graph now has eight edges.' }
    ] };
  C['ex117-con'] = { kind: 'graph', label: 'Exercise 1.17: G \\ e', w: 320, h: 230, r: 14,
    nodes: [
      { id: 'X', x: 50, y: 110, label: 'X', sub: 'u and x' }, { id: 'v', x: 160, y: 40, label: 'v' }, { id: 'w', x: 270, y: 40, label: 'w' },
      { id: 'y', x: 160, y: 190, label: 'y' }, { id: 'z', x: 270, y: 190, label: 'z' }
    ],
    edges: [
      { id: 'Xy', a: 'X', b: 'y' }, { id: 'Xz', a: 'X', b: 'z' }, { id: 'Xv', a: 'X', b: 'v' }, { id: 'Xw', a: 'X', b: 'w' },
      { id: 'vy', a: 'v', b: 'y' }, { id: 'vz', a: 'v', b: 'z' }, { id: 'wy', a: 'w', b: 'y' }, { id: 'wz', a: 'w', b: 'z' }
    ],
    steps: [
      { show: ['Xy', 'Xz', 'Xv', 'Xw', 'vy', 'vz', 'wy', 'wz'], hl: ['Xy', 'Xz', 'Xv', 'Xw'], hn: { X: 'c1' }, text: 'G \\ e: u and x are merged into one vertex X. The edges at u (uy, uz) and at x (vx, wx) now leave X.' }
    ] };
  C['ex123'] = { kind: 'graph', label: 'Exercise 1.23: the graph from the incidence matrix', w: 320, h: 260, r: 14,
    nodes: [
      { id: 'v1', x: 50, y: 50, label: 'v1' }, { id: 'v2', x: 200, y: 50, label: 'v2' }, { id: 'v3', x: 300, y: 50, label: 'v3' },
      { id: 'v4', x: 50, y: 210, label: 'v4' }, { id: 'v5', x: 200, y: 210, label: 'v5' }
    ],
    edges: [
      { id: 'e1', a: 'v4', b: 'v5' }, { id: 'e2', a: 'v2', b: 'v5' }, { id: 'e3', a: 'v1', b: 'v4' }, { id: 'e4', a: 'v1', b: 'v2' },
      { id: 'e5', a: 'v1', b: 'v4', off: 14 }, { id: 'e6', a: 'v1', b: 'v5' }, { id: 'e7', a: 'v1', b: 'v4', off: 28 }, { id: 'e8', a: 'v2', b: 'v3' }
    ],
    steps: [
      { show: ['e1', 'e2', 'e4', 'e6', 'e8'], hl: [], hn: {}, text: 'Each column of the matrix has exactly two 1s, so each column is one edge. Single edges: e1 = v4v5, e2 = v2v5, e4 = v1v2, e6 = v1v5, e8 = v2v3.' },
      { show: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8'], hl: ['e3', 'e5', 'e7'], hn: {}, text: 'Columns 3, 5 and 7 each have 1s in rows 1 and 4. So v1 and v4 are joined by three edges, e3, e5 and e7.' }
    ] };
})();

/* ================= k-cubes Q(1), Q(2), Q(3): step-through by bit ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  function allStrings(k) {
    var out = [], n = 1 << k;
    for (var i = 0; i < n; i++) { var s = ''; for (var b = k - 1; b >= 0; b--) s += ((i >> b) & 1); out.push(s); }
    return out;
  }
  function kcube(k, label, pos, w, h) {
    var labels = allStrings(k);
    var nodes = labels.map(function (l) { return { id: l, x: pos[l][0], y: pos[l][1], label: l }; });
    var edges = [], byBit = [];
    for (var p = 0; p < k; p++) byBit.push([]);
    for (var i = 0; i < labels.length; i++) for (var j = i + 1; j < labels.length; j++) {
      var diff = [], a = labels[i], b = labels[j];
      for (var q = 0; q < k; q++) if (a[q] !== b[q]) diff.push(q);
      if (diff.length === 1) {
        var id = 'e' + a + '_' + b;
        edges.push({ id: id, a: a, b: b });
        byBit[diff[0]].push(id);
      }
    }
    var steps = [{ show: [], hl: [], hn: {}, text: 'Q(' + k + ') has every ' + k + '-bit string as a vertex: 2 to the power ' + k + ' = ' + (1 << k) + ' vertices.' }];
    var shown = [];
    for (var p2 = 0; p2 < k; p2++) {
      shown = shown.concat(byBit[p2]);
      steps.push({ show: shown.slice(), hl: byBit[p2].slice(), hn: {}, deg: shown.slice(),
        text: 'Flip bit ' + (p2 + 1) + ': each vertex gets one new neighbour, the string with that bit changed. The degree is now ' + (p2 + 1) + '. This adds ' + byBit[p2].length + ' edges.' });
    }
    steps.push({ show: shown.slice(), hl: [], hn: {}, deg: shown.slice(),
      text: 'Each vertex has one neighbour per bit, so every vertex has degree ' + k + '. Edges: ' + (1 << k) + ' times ' + k + ' divided by 2 = ' + edges.length + ', which is ' + k + ' times 2 to the power ' + (k - 1) + '.' });
    C[label] = { kind: 'graph', label: 'The k-cube Q(' + k + ')', w: w, h: h, r: 14, nodes: nodes, edges: edges, steps: steps };
  }
  kcube(1, 'kcube1', { '0': [60, 100], '1': [240, 100] }, 300, 200);
  kcube(2, 'kcube2', { '00': [80, 170], '01': [80, 60], '11': [240, 60], '10': [240, 170] }, 320, 230);
  kcube(3, 'kcube3', { '000': [80, 170], '010': [80, 90], '110': [200, 90], '100': [200, 170],
                       '001': [140, 120], '011': [140, 40], '111': [260, 40], '101': [260, 120] }, 340, 230);
})();

/* ================= The k-cube: three figures for the three formulas (Q(3) as the example) ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  var P = { '000': [80, 170], '001': [140, 120], '010': [80, 90], '011': [140, 40],
            '100': [200, 170], '101': [260, 120], '110': [200, 90], '111': [260, 40] };
  var L = Object.keys(P).sort();
  var nodes = L.map(function (l) { return { id: l, x: P[l][0], y: P[l][1], label: l }; });
  var edges = [], byBit = [[], [], []];
  for (var i = 0; i < L.length; i++) for (var j = i + 1; j < L.length; j++) {
    var diff = [];
    for (var q = 0; q < 3; q++) if (L[i][q] !== L[j][q]) diff.push(q);
    if (diff.length === 1) {
      var id = 'e' + L[i] + '_' + L[j];
      edges.push({ id: id, a: L[i], b: L[j] });
      byBit[diff[0]].push(id);
    }
  }
  function hnFor(fn) { var hn = {}; L.forEach(function (s) { var c = fn(s); if (c) hn[s] = c; }); return hn; }

  /* point 1: vertices = 2 x 2 x 2 = 2^3 */
  C['kcube-vert'] = { kind: 'graph', label: 'Vertices of Q(3): 2 x 2 x 2 = 8', w: 340, h: 230, r: 14, nodes: nodes, edges: edges, steps: [
    { show: [], hl: [], hn: {}, text: 'Q(3): every vertex is a string of 3 bits. Each bit is 0 or 1, so each bit has 2 choices.' },
    { show: [], hl: [], hn: hnFor(function (s) { return s[0] === '0' ? 'c1' : ''; }), text: 'Fix bit 1 at 0. Bits 2 and 3 are free: 2 x 2 = 4 vertices (the green ones).' },
    { show: [], hl: [], hn: hnFor(function (s) { return s[0] === '0' ? 'c1' : 'c2'; }), text: 'Bit 1 at 1 gives 4 more vertices (the blue ones). Total: 2 x 4 = 8 = 2^3.' },
    { show: [], hl: [], hn: hnFor(function (s) { return s[0] === '0' ? 'c1' : 'c2'; }), text: 'Each of the k bits gives a factor 2, so Q(k) has 2 x 2 x ... x 2 (k times) = 2^k vertices.' }
  ] };

  /* point 2: degree k. Vertex 000 has one neighbour per bit */
  C['kcube-deg'] = { kind: 'graph', label: 'Degree k: one neighbour per bit', w: 340, h: 230, r: 14, nodes: nodes, edges: edges, steps: [
    { show: [], hl: [], hn: { '000': 'start' }, text: 'Take the vertex 000. Each bit gives one neighbour: change that bit and keep the others.' },
    { show: ['e000_100'], hl: ['e000_100'], hn: { '000': 'start', '100': 'cur' }, text: 'Change bit 1: 000 becomes 100. One neighbour.' },
    { show: ['e000_100', 'e000_010'], hl: ['e000_010'], hn: { '000': 'start', '010': 'cur' }, text: 'Change bit 2: 000 becomes 010. A second neighbour.' },
    { show: ['e000_100', 'e000_010', 'e000_001'], hl: ['e000_001'], hn: { '000': 'start', '001': 'cur' }, text: 'Change bit 3: 000 becomes 001. A third neighbour.' },
    { show: ['e000_100', 'e000_010', 'e000_001'], hl: [], hn: { '000': 'start', '100': 'c1', '010': 'c1', '001': 'c1' }, tag: { '000': 'degree 3' }, text: 'Vertex 000 has 3 neighbours, one for each bit. So its degree is k = 3. Every vertex of Q(k) has k neighbours in the same way.' }
  ] };

  /* point 3: edges = k x 2^(k-1). Count (vertex, bit) pairs, one bit at a time */
  C['kcube-edges'] = { kind: 'graph', label: 'Edges of Q(3): 3 x 4 = 12', w: 340, h: 230, r: 14, nodes: nodes, edges: edges, steps: [
    { show: [], hl: [], hn: {}, text: 'Count pairs (vertex, bit). Q(3) has 8 vertices and 3 bits, so there are 8 x 3 = 24 pairs. Each edge is counted from both ends, so divide by 2.' },
    { show: byBit[0].slice(), hl: byBit[0].slice(), hn: {}, text: 'Bit 1: each of the 8 vertices has one bit-1 partner. That is 8 pairs. Each edge is counted twice, so 8 / 2 = 4 edges = 2^(k-1).' },
    { show: byBit[0].concat(byBit[1]), hl: byBit[1].slice(), hn: {}, text: 'Bit 2: another 8 pairs, giving 4 more edges.' },
    { show: edges.map(function (e) { return e.id; }), hl: byBit[2].slice(), hn: {}, text: 'Bit 3: another 4 edges. Total: 4 + 4 + 4 = 12 = k x 2^(k-1) = 3 x 4.' }
  ] };
})();

/* ================= Union of two graphs with disjoint vertex-sets ================= */
(function () {
  window.VIZ_CONFIGS['th-union'] = { kind: 'graph', label: 'Union of two graphs with disjoint vertex-sets', w: 520, h: 230, r: 16,
    nodes: [
      { id: 'a', x: 70, y: 50, label: 'a' }, { id: 'b', x: 30, y: 150, label: 'b' }, { id: 'c', x: 110, y: 150, label: 'c' },
      { id: 'd', x: 320, y: 60, label: 'd' }, { id: 'e', x: 420, y: 60, label: 'e' }
    ],
    edges: [
      { id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }, { id: 'ca', a: 'c', b: 'a' }, { id: 'de', a: 'd', b: 'e' }
    ],
    steps: [
      { show: ['ab', 'bc', 'ca'], hl: ['ab', 'bc', 'ca'], hn: { a: 'c1', b: 'c1', c: 'c1' }, text: 'G1: a triangle on the vertices a, b, c. Its vertex-set is {a, b, c}.' },
      { show: ['ab', 'bc', 'ca', 'de'], hl: ['de'], hn: { a: 'c1', b: 'c1', c: 'c1', d: 'c2', e: 'c2' }, text: 'G2: the edge de. Its vertex-set {d, e} is disjoint from {a, b, c}.' },
      { show: ['ab', 'bc', 'ca', 'de'], hl: [], hn: { a: 'c1', b: 'c1', c: 'c1', d: 'c2', e: 'c2' }, text: 'The union G1 U G2 has vertex-set {a, b, c, d, e} and edges ab, bc, ca, de. No edge joins the two parts, so the union is disconnected.' }
    ] };
})();

/* ================= Same degree sequence, not isomorphic: C6 and two triangles ================= */
(function () {
  var c6 = ['c0', 'c1', 'c2', 'c3', 'c4', 'c5'];
  var tri = ['t0', 't1', 't2', 't3', 't4', 't5'];
  var nodes = [
    { id: 'c0', x: 245, y: 120, label: '1' }, { id: 'c1', x: 202, y: 194, label: '2' }, { id: 'c2', x: 118, y: 194, label: '3' },
    { id: 'c3', x: 75, y: 120, label: '4' }, { id: 'c4', x: 118, y: 46, label: '5' }, { id: 'c5', x: 202, y: 46, label: '6' },
    { id: 't0', x: 380, y: 70, label: '1' }, { id: 't1', x: 430, y: 70, label: '2' }, { id: 't2', x: 405, y: 120, label: '3' },
    { id: 't3', x: 500, y: 70, label: '4' }, { id: 't4', x: 545, y: 70, label: '5' }, { id: 't5', x: 520, y: 120, label: '6' }
  ];
  var edges = [
    { id: 'c01', a: 'c0', b: 'c1' }, { id: 'c12', a: 'c1', b: 'c2' }, { id: 'c23', a: 'c2', b: 'c3' },
    { id: 'c34', a: 'c3', b: 'c4' }, { id: 'c45', a: 'c4', b: 'c5' }, { id: 'c50', a: 'c5', b: 'c0' },
    { id: 't01', a: 't0', b: 't1' }, { id: 't12', a: 't1', b: 't2' }, { id: 't20', a: 't2', b: 't0' },
    { id: 't34', a: 't3', b: 't4' }, { id: 't45', a: 't4', b: 't5' }, { id: 't53', a: 't5', b: 't3' }
  ];
  var cEdges = edges.slice(0, 6).map(function (e) { return e.id; });
  var allEdges = edges.map(function (e) { return e.id; });
  var hn = {};
  window.VIZ_CONFIGS['th-degseq'] = { kind: 'graph', label: 'Same degree sequence, not isomorphic', w: 600, h: 230, r: 14,
    nodes: nodes, edges: edges,
    steps: [
      { show: cEdges, hl: cEdges, hn: hn, deg: cEdges, text: 'Graph A is the 6-cycle C₆. Every vertex has degree 2. Degree sequence: (2, 2, 2, 2, 2, 2).' },
      { show: allEdges, hl: allEdges.slice(6), hn: hn, deg: allEdges, text: 'Graph B is two disjoint triangles. Every vertex also has degree 2. Degree sequence: (2, 2, 2, 2, 2, 2), the same as graph A.' },
      { show: allEdges, hl: [], hn: hn, deg: allEdges, text: 'But they are not isomorphic. In graph A, all six vertices are in one piece. In graph B, a vertex in one triangle can never reach the other triangle. An isomorphism keeps connectedness, so no one-to-one matching works.' }
    ] };
})();

/* ================= Unlabelled graphs: label them, then check isomorphism ================= */
(function () {
  var hide = { a: '', b: '', c: '', d: '', p: '', q: '', r: '', s: '' };
  var names1 = { a: 'a', b: 'b', c: 'c', d: 'd', p: '', q: '', r: '', s: '' };
  var names2 = { a: '', b: '', c: '', d: '', p: 'p', q: 'q', r: 'r', s: 's' };
  window.VIZ_CONFIGS['th-unlab'] = { kind: 'graph', label: 'Labelling unlabelled graphs', w: 680, h: 230, r: 16,
    nodes: [
      { id: 'a', x: 50, y: 150, label: 'a' }, { id: 'b', x: 150, y: 50, label: 'b' }, { id: 'c', x: 250, y: 150, label: 'c' }, { id: 'd', x: 340, y: 50, label: 'd' },
      { id: 'p', x: 420, y: 150, label: 'p' }, { id: 'q', x: 500, y: 60, label: 'q' }, { id: 'r', x: 580, y: 150, label: 'r' }, { id: 's', x: 650, y: 60, label: 's' }
    ],
    edges: [
      { id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }, { id: 'cd', a: 'c', b: 'd' },
      { id: 'pq', a: 'p', b: 'q' }, { id: 'qr', a: 'q', b: 'r' }, { id: 'rs', a: 'r', b: 's' }
    ],
    steps: [
      { show: [], hl: [], hn: {}, label: hide, text: 'Two unlabelled drawings. Both are drawn as a path with four vertices. No vertex has a name yet.' },
      { show: ['ab', 'bc', 'cd'], hl: [], hn: {}, label: names1, text: 'Label the first drawing a, b, c, d along its path. Its edges are ab, bc and cd.' },
      { show: ['pq', 'qr', 'rs'], hl: [], hn: {}, label: names2, text: 'Label the second drawing p, q, r, s along its path. Its edges are pq, qr and rs. The labels can be chosen in any way.' },
      { show: ['ab', 'bc', 'cd', 'pq', 'qr', 'rs'], hl: ['ab', 'bc', 'cd'], hn: {}, label: { a: 'a', b: 'b', c: 'c', d: 'd', p: 'p', q: 'q', r: 'r', s: 's' }, tag: { a: 'to s', b: 'to r', c: 'to q', d: 'to p', p: 'to d', q: 'to c', r: 'to b', s: 'to a' }, text: 'Match them with a to s, b to r, c to q, d to p. The edges ab, bc, cd go to sr, rq, qp, which are edges of the second graph.' },
      { show: ['ab', 'bc', 'cd', 'pq', 'qr', 'rs'], hl: [], hn: {}, label: { a: 'a', b: 'b', c: 'c', d: 'd', p: 'p', q: 'q', r: 'r', s: 's' }, text: 'The labelled graphs are isomorphic. So the two unlabelled drawings are isomorphic.' }
    ] };
})();

/* ================= Exercise 1.14 (ii): degree 4 on four vertices ================= */
(function () {
  window.VIZ_CONFIGS['ex114'] = { kind: 'graph', label: 'Exercise 1.14 (ii): degree sequence (1, 2, 3, 4)', w: 400, h: 250, r: 16,
    nodes: [
      { id: 'a', x: 200, y: 50, label: 'a', sub: 'degree 4' }, { id: 'b', x: 70, y: 190, label: 'b', sub: '' },
      { id: 'c', x: 200, y: 190, label: 'c', sub: '' }, { id: 'd', x: 330, y: 190, label: 'd', sub: '' }
    ],
    edges: [
      { id: 'ab', a: 'a', b: 'b' }, { id: 'ac', a: 'a', b: 'c' }, { id: 'ad', a: 'a', b: 'd' },
      { id: 'ab2', a: 'a', b: 'b', off: 14 }, { id: 'bc', a: 'b', b: 'c' }
    ],
    steps: [
      { show: [], hl: [], hn: {}, text: 'We want a vertex a of degree 4, on four vertices. Vertex a can be joined to at most the other three vertices b, c, d.' },
      { show: ['ab', 'ac', 'ad'], hl: ['ab', 'ac', 'ad'], hn: { a: 'c1' }, deg: ['ab', 'ac', 'ad'], text: 'Join a to b, c and d. Now a has degree 3. All three other vertices are used up.' },
      { show: ['ab', 'ac', 'ad', 'ab2'], hl: ['ab2'], hn: { a: 'c1' }, deg: ['ab', 'ac', 'ad', 'ab2'], text: 'To reach degree 4, a needs a fourth edge. The only option is a second edge to b. That is a multiple edge, so the graph is not simple. Degree 4 is impossible in a simple graph on four vertices.' },
      { show: ['ab', 'ac', 'ad', 'ab2', 'bc'], hl: ['bc'], hn: { a: 'c1' }, deg: ['ab', 'ac', 'ad', 'ab2', 'bc'], text: 'A multigraph does exist. Add the edge bc. The degrees are a 4, b 3, c 2, d 1, which is the sequence (1, 2, 3, 4). It has 5 edges.' }
    ] };
})();

/* ================= Exercise 1.15: two vertices of the same degree (n = 4) ================= */
(function () {
  window.VIZ_CONFIGS['ex115'] = { kind: 'graph', label: 'Exercise 1.15: n = 4 vertices', w: 400, h: 240, r: 16,
    nodes: [
      { id: 'a', x: 200, y: 40, label: 'a' }, { id: 'b', x: 70, y: 200, label: 'b' },
      { id: 'c', x: 330, y: 200, label: 'c' }, { id: 'd', x: 200, y: 130, label: 'd' }
    ],
    edges: [
      { id: 'ab', a: 'a', b: 'b' }, { id: 'ac', a: 'a', b: 'c' }, { id: 'ad', a: 'a', b: 'd' }, { id: 'bc', a: 'b', b: 'c' }
    ],
    steps: [
      { show: [], hl: [], hn: {}, text: 'Four vertices. Each degree is 0, 1, 2 or 3, which gives 4 possible values. Can all 4 values appear?' },
      { show: ['ab', 'ac', 'ad'], hl: ['ab', 'ac', 'ad'], hn: { a: 'c1' }, deg: ['ab', 'ac', 'ad'], text: 'Vertex a has degree 3. It is joined to every other vertex.' },
      { show: ['ab', 'ac', 'ad'], hl: [], hn: { a: 'c1' }, deg: ['ab', 'ac', 'ad'], text: 'Every other vertex is joined to a, so none of them has degree 0. The values 0 and 3 cannot both appear.' },
      { show: ['ab', 'ac', 'ad', 'bc'], hl: ['bc'], hn: { a: 'c1', b: 'c2', c: 'c2' }, deg: ['ab', 'ac', 'ad', 'bc'], text: 'Degrees: a 3, b 2, c 2, d 1. Only the values 1, 2 and 3 are left for 4 vertices. Four vertices and three values: two vertices must share a value. Here b and c both have degree 2.' }
    ] };
})();

/* ================= Exercise 1.22: draw the graph from its adjacency matrix ================= */
(function () {
  var all = ['e12', 'e13', 'e14', 'e14b', 'e25', 'e34', 'e35'];
  window.VIZ_CONFIGS['ex122'] = { kind: 'graph', label: 'Exercise 1.22: the graph of the adjacency matrix', w: 400, h: 260, r: 16,
    nodes: [
      { id: '1', x: 200, y: 40, label: '1' }, { id: '2', x: 70, y: 120, label: '2' }, { id: '3', x: 330, y: 120, label: '3' },
      { id: '4', x: 120, y: 225, label: '4' }, { id: '5', x: 280, y: 225, label: '5' }
    ],
    edges: [
      { id: 'e12', a: '1', b: '2' }, { id: 'e13', a: '1', b: '3' }, { id: 'e14', a: '1', b: '4' }, { id: 'e14b', a: '1', b: '4', off: 16 },
      { id: 'e25', a: '2', b: '5' }, { id: 'e34', a: '3', b: '4' }, { id: 'e35', a: '3', b: '5' }
    ],
    steps: [
      { show: [], hl: [], hn: {}, text: 'Five vertices 1 to 5. Read the matrix row by row. Row 1 is 0 1 1 2 0.' },
      { show: ['e12', 'e13', 'e14'], hl: ['e12', 'e13', 'e14'], hn: { '1': 'c1' }, text: 'Row 1: entry 1 in column 2 gives one edge 12. Entry 1 in column 3 gives one edge 13. Entry 2 in column 4 gives two edges 14.' },
      { show: ['e12', 'e13', 'e14', 'e14b'], hl: ['e14b'], hn: { '1': 'c1' }, text: 'The second edge 14 is drawn as a curve. Two edges between the same pair is a multiple edge.' },
      { show: all, hl: ['e25', 'e34', 'e35'], hn: { '1': 'c1' }, text: 'Rows 2, 3 and 5 give the rest: 25 from row 2, 34 and 35 from row 3. The matrix is symmetric, so row 5 gives the same edges 25 and 35 again.' },
      { show: all, hl: [], hn: { '1': 'c1' }, deg: all, text: 'Check: the row sums are the degrees: 4 for vertex 1, 2 for vertex 2, 3 for vertex 3, 3 for vertex 4 and 2 for vertex 5. There are 7 edges.' }
    ] };
})();

/* ================= Exercise 1.25: draw the named graphs ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  function pairs(ids) { var out = []; for (var i = 0; i < ids.length; i++) for (var j = i + 1; j < ids.length; j++) out.push([ids[i], ids[j]]); return out; }
  function E(list, prefix) { return list.map(function (p) { return { id: prefix + p[0] + p[1], a: p[0], b: p[1] }; }); }

  /* (i) null graph N5 */
  C['ex125i'] = { kind: 'graph', label: 'N₅: five vertices, no edges', w: 400, h: 120, r: 16,
    nodes: [1, 2, 3, 4, 5].map(function (k) { return { id: 'v' + k, x: 40 + (k - 1) * 80, y: 60, label: String(k) }; }),
    edges: [],
    steps: [{ show: [], hl: [], hn: {}, text: 'N₅: five vertices and no edges. Every vertex is isolated, so every degree is 0.' }] };

  /* (ii) K6 */
  var h6 = ['1', '2', '3', '4', '5', '6'];
  var pos6 = { '1': [150, 25], '2': [230, 70], '3': [230, 165], '4': [150, 210], '5': [70, 165], '6': [70, 70] };
  var cyc = [['1', '2'], ['2', '3'], ['3', '4'], ['4', '5'], ['5', '6'], ['6', '1']];
  var all6 = pairs(h6);
  var e6 = E(all6, 'k');
  var cycIds = cyc.map(function (p) { return 'k' + p[0] + p[1]; }).map(function (id) { return id; });
  var cycIds2 = e6.filter(function (e) { return cyc.some(function (p) { return (p[0] === e.a && p[1] === e.b) || (p[0] === e.b && p[1] === e.a); }); }).map(function (e) { return e.id; });
  var all6ids = e6.map(function (e) { return e.id; });
  C['ex125ii'] = { kind: 'graph', label: 'K₆: the complete graph on six vertices', w: 300, h: 240, r: 15,
    nodes: h6.map(function (k) { return { id: k, x: pos6[k][0], y: pos6[k][1], label: k }; }),
    edges: e6,
    steps: [
      { show: cycIds2, hl: cycIds2, hn: {}, text: 'Start with a hexagon: the six edges 12, 23, 34, 45, 56, 61.' },
      { show: all6ids, hl: all6ids.filter(function (id) { return cycIds2.indexOf(id) < 0; }), hn: {}, text: 'Add every other pair as a chord. There are 15 pairs in total, so K₆ has 15 edges.' }
    ] };

  /* (iii) K(2,4) */
  var top = ['A', 'B'], bot = ['1', '2', '3', '4'];
  var posK = { A: [110, 50], B: [290, 50], '1': [50, 200], '2': [150, 200], '3': [250, 200], '4': [350, 200] };
  var k24 = []; top.forEach(function (t) { bot.forEach(function (b) { k24.push({ id: t + b, a: t, b: b }); }); });
  var fromA = k24.filter(function (e) { return e.a === 'A'; }).map(function (e) { return e.id; });
  var fromB = k24.filter(function (e) { return e.a === 'B'; }).map(function (e) { return e.id; });
  C['ex125iii'] = { kind: 'graph', label: 'K₂,₄: two sides, every edge across', w: 400, h: 250, r: 16,
    nodes: [].concat(top, bot).map(function (k) { return { id: k, x: posK[k][0], y: posK[k][1], label: k }; }),
    edges: k24,
    steps: [
      { show: fromA, hl: fromA, hn: { A: 'c1', B: 'c2', '1': 'c2', '2': 'c2', '3': 'c2', '4': 'c2' }, text: 'Side A = {A, B} at the top, side B = {1, 2, 3, 4} at the bottom. Join A to all four vertices on the bottom: 4 edges.' },
      { show: fromA.concat(fromB), hl: fromB, hn: { A: 'c1', B: 'c1', '1': 'c2', '2': 'c2', '3': 'c2', '4': 'c2' }, text: 'Join B to all four bottom vertices as well. The total is 8 edges. No edge joins two vertices on the same side.' }
    ] };

  /* (iv) K(1,3) union W(4) = K4, disjoint */
  var stFour = [
    { id: 'x', x: 50, y: 40, label: 'x' }, { id: 'y', x: 50, y: 200, label: 'y' }, { id: 'z', x: 150, y: 120, label: 'z' }, { id: 'c', x: 100, y: 120, label: 'c' }
  ];
  var star = [{ id: 'cx', a: 'c', b: 'x' }, { id: 'cy', a: 'c', b: 'y' }, { id: 'cz', a: 'c', b: 'z' }];
  var w4p = { p: [290, 40], q: [390, 40], r: [290, 200], s: [390, 200] };
  var w4 = pairs(['p', 'q', 'r', 's']).map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var starIds = star.map(function (e) { return e.id; });
  var w4Ids = w4.map(function (e) { return e.id; });
  C['ex125iv'] = { kind: 'graph', label: 'K₁,₃ union W₄', w: 460, h: 240, r: 15,
    nodes: [{ id: 'c', x: 100, y: 120, label: 'c' }, { id: 'x', x: 30, y: 40, label: 'x' }, { id: 'y', x: 30, y: 200, label: 'y' }, { id: 'z', x: 170, y: 120, label: 'z' }]
      .concat(['p', 'q', 'r', 's'].map(function (k) { return { id: k, x: w4p[k][0], y: w4p[k][1], label: k }; })),
    edges: star.concat(w4),
    steps: [
      { show: starIds, hl: starIds, hn: {}, text: 'K₁,₃: a centre c joined to three leaves x, y, z. It has 3 edges.' },
      { show: starIds.concat(w4Ids), hl: w4Ids, hn: {}, text: 'W₄ is the cycle C₃ with a new hub. C₃ is the triangle pqr, and the hub s is joined to p, q, r. That is K₄: 6 edges, since every pair is joined.' },
      { show: starIds.concat(w4Ids), hl: [], hn: {}, text: 'The union has vertex-sets {c, x, y, z} and {p, q, r, s}, which are disjoint. No edge joins the two parts, so the union is two separate pieces.' }
    ] };

  /* (v) complement of C(4) */
  var sq = { a: [100, 40], b: [220, 40], c: [220, 180], d: [100, 180] };
  var c4 = [{ id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }, { id: 'cd', a: 'c', b: 'd' }, { id: 'da', a: 'd', b: 'a' }];
  var diag = [{ id: 'ac', a: 'a', b: 'c' }, { id: 'bd', a: 'b', b: 'd' }];
  C['ex125v'] = { kind: 'graph', label: 'Complement of C₄', w: 320, h: 230, r: 16,
    nodes: ['a', 'b', 'c', 'd'].map(function (k) { return { id: k, x: sq[k][0], y: sq[k][1], label: k }; }),
    edges: c4.concat(diag),
    steps: [
      { show: ['ab', 'bc', 'cd', 'da'], hl: ['ab', 'bc', 'cd', 'da'], hn: {}, text: 'C₄: the square a, b, c, d. Its edges are ab, bc, cd and da.' },
      { show: ['ac', 'bd'], hl: ['ac', 'bd'], hn: {}, text: 'The complement joins two vertices exactly when they are not joined in C₄. The non-edges are the diagonals ac and bd. So the complement is two separate edges, a and c, and b and d.' }
    ] };
})();

/* ================= Exercise 1.25 (iv): redraw W(4) with the hub in the centre ================= */
(function () {
  var star = [{ id: 'cx', a: 'c', b: 'x' }, { id: 'cy', a: 'c', b: 'y' }, { id: 'cz', a: 'c', b: 'z' }];
  var rim = [{ id: 'pq', a: 'p', b: 'q' }, { id: 'qr', a: 'q', b: 'r' }, { id: 'rp', a: 'r', b: 'p' }];
  var spokes = [{ id: 'sp', a: 's', b: 'p' }, { id: 'sq', a: 's', b: 'q' }, { id: 'sr', a: 's', b: 'r' }];
  var starIds = star.map(function (e) { return e.id; });
  var rimIds = rim.map(function (e) { return e.id; });
  var spIds = spokes.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['ex125iv'] = { kind: 'graph', label: 'K₁,₃ union W₄', w: 460, h: 240, r: 15,
    nodes: [
      { id: 'c', x: 100, y: 120, label: 'c' }, { id: 'x', x: 30, y: 40, label: 'x' }, { id: 'y', x: 30, y: 200, label: 'y' }, { id: 'z', x: 170, y: 120, label: 'z' },
      { id: 'p', x: 340, y: 35, label: 'p' }, { id: 'q', x: 425, y: 175, label: 'q' }, { id: 'r', x: 255, y: 175, label: 'r' }, { id: 's', x: 340, y: 115, label: 's', sub: 'hub' }
    ],
    edges: star.concat(rim, spokes),
    steps: [
      { show: starIds, hl: starIds, hn: {}, text: 'K₁,₃: a centre c joined to three leaves x, y, z. It has 3 edges.' },
      { show: starIds.concat(rimIds), hl: rimIds, hn: {}, text: 'W₄ starts with the cycle C₃: the triangle p, q, r. It has 3 edges.' },
      { show: starIds.concat(rimIds, spIds), hl: spIds, hn: { s: 'c1' }, text: 'The hub s is the new vertex in the middle. It is joined to every vertex of the triangle: p, q and r. Now W₄ has 6 edges, and every pair of its 4 vertices is joined, so W₄ is K₄.' },
      { show: starIds.concat(rimIds, spIds), hl: [], hn: {}, text: 'The union has vertex-sets {c, x, y, z} and {p, q, r, s}, which are disjoint. No edge joins the two parts, so the union is two separate pieces.' }
    ] };
})();

/* ================= Exercise 1.33: finding the components of the complement of K(2,3) ================= */
(function () {
  var e = [{ id: 'A1A2', a: 'A1', b: 'A2' }, { id: 'B1B2', a: 'B1', b: 'B2' }, { id: 'B1B3', a: 'B1', b: 'B3' }, { id: 'B2B3', a: 'B2', b: 'B3' }];
  var ids = e.map(function (x) { return x.id; });
  window.VIZ_CONFIGS['ex133'] = { kind: 'graph', label: 'Complement of K₂,₃: finding the components', w: 360, h: 240, r: 16,
    nodes: [
      { id: 'A1', x: 80, y: 60, label: 'A1' }, { id: 'A2', x: 180, y: 60, label: 'A2' },
      { id: 'B1', x: 80, y: 180, label: 'B1' }, { id: 'B2', x: 180, y: 180, label: 'B2' }, { id: 'B3', x: 280, y: 120, label: 'B3' }
    ],
    edges: e,
    steps: [
      { show: [], hl: [], hn: {}, text: 'The complement of K₂,₃: two vertices A1, A2 joined, and three vertices B1, B2, B3 forming a triangle. Two parts, no edges between them.' },
      { show: ['A1A2'], hl: ['A1A2'], hn: { A1: 'c1', A2: 'c1' }, text: 'Step 1: start at A1 and follow edges. You reach A2. Component 1 = {A1, A2}. Mark them visited.' },
      { show: ids, hl: ['B1B2', 'B1B3', 'B2B3'], hn: { A1: 'c1', A2: 'c1', B1: 'c2', B2: 'c2', B3: 'c2' }, text: 'Step 2: the vertices not yet visited are B1, B2, B3. Start at B1 and follow edges. You reach B2 and B3. Component 2 = {B1, B2, B3}. All vertices are now visited.' },
      { show: ids, hl: [], hn: { A1: 'c1', A2: 'c1', B1: 'c2', B2: 'c2', B3: 'c2' }, text: 'No unvisited vertices remain. The graph has 2 components. Two components, so the complement is K₂ together with K₃.' }
    ] };
})();

/* ================= Exercise 1.33: the method on a general graph, and the complement of K(4) ================= */
(function () {
  var tri = [{ id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }, { id: 'ca', a: 'c', b: 'a' }];
  var de = [{ id: 'de', a: 'd', b: 'e' }];
  var all = tri.concat(de);
  var allIds = all.map(function (x) { return x.id; });
  window.VIZ_CONFIGS['ex133m'] = { kind: 'graph', label: 'Finding the components: a general graph', w: 380, h: 240, r: 16,
    nodes: [
      { id: 'a', x: 70, y: 50, label: 'a' }, { id: 'b', x: 30, y: 150, label: 'b' }, { id: 'c', x: 110, y: 150, label: 'c' },
      { id: 'd', x: 230, y: 60, label: 'd' }, { id: 'e', x: 320, y: 60, label: 'e' },
      { id: 'f', x: 250, y: 180, label: 'f' }
    ],
    edges: all,
    steps: [
      { show: [], hl: [], hn: {}, text: 'A graph with six vertices. Use the four steps. Nothing is visited yet.' },
      { show: ['ab', 'bc', 'ca'], hl: ['ab', 'bc', 'ca'], hn: { a: 'c1', b: 'c1', c: 'c1' }, text: 'Step 1: pick a. Step 2: follow edges from a. You reach b and c. Step 3: component 1 = {a, b, c}.' },
      { show: allIds, hl: ['de'], hn: { a: 'c1', b: 'c1', c: 'c1', d: 'c2', e: 'c2' }, text: 'Step 4: repeat with the unvisited vertices. Pick d. Following edges reaches e. Component 2 = {d, e}.' },
      { show: allIds, hl: [], hn: { a: 'c1', b: 'c1', c: 'c1', d: 'c2', e: 'c2', f: 'c3' }, text: 'Step 4 again: pick f. It has no edges, so it is a component on its own. Component 3 = {f}. No vertices are left, so the graph has 3 components.' }
    ] };

  var n4 = ['p', 'q', 'r', 's'];
  window.VIZ_CONFIGS['ex133k'] = { kind: 'graph', label: 'Complement of K₄: four isolated vertices', w: 400, h: 110, r: 16,
    nodes: n4.map(function (k, i) { return { id: k, x: 60 + i * 90, y: 50, label: k.toUpperCase() }; }),
    edges: [],
    steps: [{ show: [], hl: [], hn: {}, text: 'The complement of K₄ has no edges. Each vertex is isolated, so each vertex is a component. It has 4 components.' }] };
})();

/* ================= Exercise 1.34: complete tripartite graphs K(2,2,2) and K(3,3,2) ================= */
(function () {
  function tripartite(name, label, groups, w, h) {
    // groups: array of arrays of vertex names; each group in its own column
    var nodes = [], colClass = ['c1', 'c2', 'colR'], colOf = {};
    groups.forEach(function (g, gi) {
      var x = 60 + gi * 120;
      g.forEach(function (v, vi) {
        var y = g.length === 1 ? 110 : 40 + vi * (120 / (g.length - 1));
        nodes.push({ id: v, x: x, y: y, label: v });
        colOf[v] = colClass[gi];
      });
    });
    var edges = [], ids = [];
    for (var gi = 0; gi < groups.length; gi++) for (var gj = gi + 1; gj < groups.length; gj++)
      groups[gi].forEach(function (u) { groups[gj].forEach(function (v) {
        var id = u + v; edges.push({ id: id, a: u, b: v }); ids.push(id);
      }); });
    var hnAll = {}; Object.keys(colOf).forEach(function (v) { hnAll[v] = colOf[v]; });
    var first = [];
    groups[0].forEach(function (u) { groups.slice(1).forEach(function (g) { g.forEach(function (v) { first.push(u + v); }); }); });
    var rest = ids.filter(function (id) { return first.indexOf(id) < 0; });
    window.VIZ_CONFIGS[name] = { kind: 'graph', label: label, w: w, h: h, r: 15, nodes: nodes, edges: edges,
      steps: [
        { show: [], hl: [], hn: hnAll, text: 'Three groups of vertices, one column each. Vertices in the same group are never joined. No edges are drawn yet.' },
        { show: first, hl: first, hn: hnAll, text: 'Join every vertex of the first group to every vertex of the other two groups. Each join is an edge.' },
        { show: ids, hl: rest, hn: hnAll, text: 'Join the remaining pairs of different groups. Now every pair of vertices in different groups is joined. Count: ' + ids.length + ' edges.' }
      ] };
  }
  tripartite('ex134a', 'K₂,₂,₂: three groups of two', [['a1', 'a2'], ['b1', 'b2'], ['c1', 'c2']], 340, 200);
  tripartite('ex134b', 'K₃,₃,₂: groups of three, three and two', [['a1', 'a2', 'a3'], ['b1', 'b2', 'b3'], ['c1', 'c2']], 340, 210);
})();

/* ================= Exercise 1.43: a digraph and its converse ================= */
(function () {
  var D = [{ id: 'AB', a: 'A', b: 'B', dir: true }, { id: 'BC', a: 'B', b: 'C', dir: true }, { id: 'CA', a: 'C', b: 'A', dir: true }];
  var Dc = [{ id: 'BA', a: 'Bp', b: 'Ap', dir: true }, { id: 'CB', a: 'Cp', b: 'Bp', dir: true }, { id: 'AC', a: 'Ap', b: 'Cp', dir: true }];
  var leftIds = D.map(function (e) { return e.id; });
  var rightIds = Dc.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['ex143'] = { kind: 'graph', label: 'A digraph D and its converse D-prime', w: 360, h: 220, r: 16,
    nodes: [
      { id: 'A', x: 60, y: 40, label: 'A' }, { id: 'B', x: 20, y: 170, label: 'B' }, { id: 'C', x: 110, y: 170, label: 'C' },
      { id: 'Ap', x: 250, y: 40, label: 'A' }, { id: 'Bp', x: 210, y: 170, label: 'B' }, { id: 'Cp', x: 300, y: 170, label: 'C' }
    ],
    edges: D.concat(Dc),
    steps: [
      { show: [], hl: [], hn: {}, text: 'Left: the digraph D. Right: its converse D-prime, with every arc reversed. Both have vertices A, B, C.' },
      { show: leftIds, hl: leftIds, hn: {}, text: 'D has three arcs: A to B, B to C, and C to A. This is a directed 3-cycle.' },
      { show: rightIds, hl: rightIds, hn: {}, text: 'D-prime has the reversed arcs: B to A, C to B, and A to C. This is also a directed 3-cycle, traversed the other way.' },
      { show: leftIds.concat(rightIds), hl: [], hn: { A: 'c1', B: 'c2', C: 'colR', Ap: 'c1', Bp: 'colR', Cp: 'c2' }, tag: { A: 'A to A', B: 'B to C', C: 'C to B', Ap: 'A to A', Bp: 'C to B', Cp: 'B to C' }, text: 'Isomorphism: send A to A, B to C and C to B. The arc A to B becomes A to C, which is an arc of D-prime. The arc B to C becomes C to B, and C to A becomes B to A. So D is isomorphic to its converse.' }
    ] };
})();

/* ================= Exercise 1.4: the labelling of the two Petersen drawings ================= */
(function () {
  var L = [['O1','O2'],['O2','O3'],['O3','O4'],['O4','O5'],['O5','O1'],['O1','I1'],['O2','I2'],['O5','I3'],['O3','I4'],['O4','I5'],['I1','I4'],['I1','I5'],['I2','I3'],['I2','I5'],['I3','I4']];
  var R = [['T1','T2'],['T1','L'],['T2','R'],['T1','M2'],['T2','M1'],['M1','C'],['M2','C'],['C','D'],['M1','B1'],['M2','B2'],['L','D'],['R','D'],['L','B1'],['R','B2'],['B1','B2']];
  var Lids = L.map(function (p) { return 'L' + p[0] + p[1]; });
  var Rids = R.map(function (p) { return 'R' + p[0] + p[1]; });
  var nodes = [
    { id: 'O1', x: 200, y: 35, label: 'O1' }, { id: 'O2', x: 50, y: 135, label: 'O2' }, { id: 'O3', x: 110, y: 265, label: 'O3' },
    { id: 'O4', x: 290, y: 265, label: 'O4' }, { id: 'O5', x: 350, y: 135, label: 'O5' },
    { id: 'I1', x: 200, y: 105, label: 'I1' }, { id: 'I2', x: 130, y: 160, label: 'I2' }, { id: 'I3', x: 270, y: 160, label: 'I3' },
    { id: 'I4', x: 160, y: 215, label: 'I4' }, { id: 'I5', x: 240, y: 215, label: 'I5' },
    { id: 'T1', x: 470, y: 35, label: 'T1' }, { id: 'T2', x: 650, y: 35, label: 'T2' }, { id: 'L', x: 400, y: 130, label: 'L' },
    { id: 'R', x: 720, y: 130, label: 'R' }, { id: 'M1', x: 530, y: 110, label: 'M1' }, { id: 'M2', x: 600, y: 110, label: 'M2' },
    { id: 'C', x: 565, y: 160, label: 'C' }, { id: 'D', x: 565, y: 215, label: 'D' }, { id: 'B1', x: 450, y: 265, label: 'B1' }, { id: 'B2', x: 680, y: 265, label: 'B2' }
  ];
  var edges = L.map(function (p) { return { id: 'L' + p[0] + p[1], a: p[0], b: p[1] }; })
    .concat(R.map(function (p) { return { id: 'R' + p[0] + p[1], a: p[0], b: p[1] }; }));
  var map = { B2: 'O1', M2: 'O2', T1: 'O3', T2: 'O4', R: 'O5', B1: 'I1', C: 'I2', D: 'I3', L: 'I4', M1: 'I5' };
  var lab = {}; Object.keys(map).forEach(function (k) { lab[k] = map[k]; });
  var labL = { O1: 'O1', O2: 'O2', O3: 'O3', O4: 'O4', O5: 'O5', I1: 'I1', I2: 'I2', I3: 'I3', I4: 'I4', I5: 'I5' };
  window.VIZ_CONFIGS['ex14'] = { kind: 'graph', label: 'Exercise 1.4: the labelling of the two Petersen drawings', w: 760, h: 300, r: 15,
    nodes: nodes, edges: edges,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Left: the outer ring O1 to O5 and the inner star I1 to I5. Right: the same shape with the names T1, T2, L, R, M1, M2, C, D, B1, B2.' },
      { show: Lids, hl: Lids, hn: {}, text: 'Left graph: 15 edges. Outer ring: O1O2, O2O3, O3O4, O4O5, O5O1. Spokes: O1I1, O2I2, O3I4, O4I5, O5I3. Inner star: I1I4, I1I5, I2I3, I2I5, I3I4.' },
      { show: Lids.concat(Rids), hl: Rids, hn: {}, text: 'Right graph: 15 edges with the names T, L, R, M, C, D, B.' },
      { show: Lids.concat(Rids), hl: [], hn: {}, label: lab, text: 'Relabel the right graph with the matching: B2 becomes O1, M2 becomes O2, T1 becomes O3, T2 becomes O4, R becomes O5, B1 becomes I1, C becomes I2, D becomes I3, L becomes I4, M1 becomes I5.' },
      { show: Lids.concat(Rids), hl: ['LO1O2', 'RM2B2'], hn: {}, label: lab, text: 'Check one edge: O1O2 on the left matches B2M2 on the right, and B2M2 is an edge. Doing this for all 15 edges shows the labelled graphs are the same.' }
    ] };
})();

/* ================= Exercise 1.4: easier labelling, numbers 1 to 10 on both graphs ================= */
(function () {
  var L = [['O1','O2'],['O2','O3'],['O3','O4'],['O4','O5'],['O5','O1'],['O1','I1'],['O2','I2'],['O5','I3'],['O3','I4'],['O4','I5'],['I1','I4'],['I1','I5'],['I2','I3'],['I2','I5'],['I3','I4']];
  var R = [['T1','T2'],['T1','L'],['T2','R'],['T1','M2'],['T2','M1'],['M1','C'],['M2','C'],['C','D'],['M1','B1'],['M2','B2'],['L','D'],['R','D'],['L','B1'],['R','B2'],['B1','B2']];
  var Lids = L.map(function (p) { return 'L' + p[0] + p[1]; });
  var Rids = R.map(function (p) { return 'R' + p[0] + p[1]; });
  var numL = { O1: '1', O2: '2', O3: '3', O4: '4', O5: '5', I1: '6', I2: '7', I3: '8', I4: '9', I5: '10' };
  var numR = { B2: '1', M2: '2', T1: '3', T2: '4', R: '5', B1: '6', C: '7', D: '8', L: '9', M1: '10' };
  var nodes = [
    { id: 'O1', x: 200, y: 35, label: '1' }, { id: 'O2', x: 50, y: 135, label: '2' }, { id: 'O3', x: 110, y: 265, label: '3' },
    { id: 'O4', x: 290, y: 265, label: '4' }, { id: 'O5', x: 350, y: 135, label: '5' },
    { id: 'I1', x: 200, y: 105, label: '6' }, { id: 'I2', x: 130, y: 160, label: '7' }, { id: 'I3', x: 270, y: 160, label: '8' },
    { id: 'I4', x: 160, y: 215, label: '9' }, { id: 'I5', x: 240, y: 215, label: '10' },
    { id: 'T1', x: 470, y: 35, label: 'T1' }, { id: 'T2', x: 650, y: 35, label: 'T2' }, { id: 'L', x: 400, y: 130, label: 'L' },
    { id: 'R', x: 720, y: 130, label: 'R' }, { id: 'M1', x: 530, y: 110, label: 'M1' }, { id: 'M2', x: 600, y: 110, label: 'M2' },
    { id: 'C', x: 565, y: 160, label: 'C' }, { id: 'D', x: 565, y: 215, label: 'D' }, { id: 'B1', x: 450, y: 265, label: 'B1' }, { id: 'B2', x: 680, y: 265, label: 'B2' }
  ];
  var edges = L.map(function (p) { return { id: 'L' + p[0] + p[1], a: p[0], b: p[1] }; })
    .concat(R.map(function (p) { return { id: 'R' + p[0] + p[1], a: p[0], b: p[1] }; }));
  var rightNums = {}; Object.keys(numR).forEach(function (k) { rightNums[k] = numR[k]; });
  window.VIZ_CONFIGS['ex14'] = { kind: 'graph', label: 'Exercise 1.4: the labelling with numbers 1 to 10', w: 760, h: 300, r: 15,
    nodes: nodes, edges: edges,
    steps: [
      { show: [], hl: [], hn: {}, label: numL, text: 'Left graph G: the outer ring has the numbers 1 to 5. The inner vertices are 6 to 10, each numbered by the outer vertex it is joined to (6 to 1, 7 to 2, 8 to 5, 9 to 3, 10 to 4).' },
      { show: Lids, hl: Lids, hn: {}, label: numL, text: 'Left graph edges: 12, 23, 34, 45, 15, the spokes 1-6, 2-7, 3-9, 4-10, 5-8, and the inner edges 6-9, 6-10, 7-8, 7-10, 8-9.' },
      { show: Lids.concat(Rids), hl: Rids, hn: {}, label: rightNums, text: 'Right graph H: label each vertex by the number it is matched with. B2 is 1, M2 is 2, T1 is 3, T2 is 4, R is 5, B1 is 6, C is 7, D is 8, L is 9, M1 is 10.' },
      { show: Lids.concat(Rids), hl: [], hn: {}, label: rightNums, text: 'Now the right graph has edges 12, 23, 34, 45, 15, 1-6, 2-7, 3-9, 4-10, 5-8, 6-9, 6-10, 7-8, 7-10, 8-9. These are exactly the same 15 edges as the left graph.' },
      { show: Lids.concat(Rids), hl: ['LO1O2', 'RM2B2'], hn: {}, label: rightNums, text: 'Each vertex has the same number on both sides, so the matching is "same number to same number". The edges match in both directions, so the graphs are isomorphic.' }
    ] };
})();

/* ================= Exercise 1.5: degree-2 vertices adjacent in one graph only ================= */
(function () {
  var Lp = [['A','B'],['B','C'],['C','D'],['D','A'],['A','p'],['p','q'],['q','r'],['r','s'],['s','p'],['r','C']];
  var Rp = [['TL','TR'],['TR','BR'],['BR','BL'],['BL','TL'],['TL','p2'],['TR','q2'],['p2','q2'],['p2','r2'],['q2','s2'],['r2','s2']];
  var Lids = Lp.map(function (p) { return 'L' + p[0] + p[1]; });
  var Rids = Rp.map(function (p) { return 'R' + p[0] + p[1]; });
  var nodes = [
    { id: 'A', x: 40, y: 30, label: 'A' }, { id: 'B', x: 260, y: 30, label: 'B' }, { id: 'C', x: 260, y: 250, label: 'C' }, { id: 'D', x: 40, y: 250, label: 'D' },
    { id: 'p', x: 110, y: 100, label: 'p' }, { id: 'q', x: 190, y: 100, label: 'q' }, { id: 'r', x: 190, y: 180, label: 'r' }, { id: 's', x: 110, y: 180, label: 's' },
    { id: 'TL', x: 420, y: 30, label: 'TL' }, { id: 'TR', x: 640, y: 30, label: 'TR' }, { id: 'BR', x: 640, y: 250, label: 'BR' }, { id: 'BL', x: 420, y: 250, label: 'BL' },
    { id: 'p2', x: 490, y: 100, label: 'p' }, { id: 'q2', x: 570, y: 100, label: 'q' }, { id: 'r2', x: 490, y: 180, label: 'r' }, { id: 's2', x: 570, y: 180, label: 's' }
  ];
  var edges = Lp.map(function (p) { return { id: 'L' + p[0] + p[1], a: p[0], b: p[1] }; })
    .concat(Rp.map(function (p) { return { id: 'R' + p[0] + p[1], a: p[0], b: p[1] }; }));
  var degL = { B: 'c2', D: 'c2', q: 'c2', s: 'c2' };
  var degR = { BR: 'c2', BL: 'c2', r2: 'c2', s2: 'c2' };
  window.VIZ_CONFIGS['ex15'] = { kind: 'graph', label: 'Exercise 1.5: degree-2 vertices', w: 720, h: 290, r: 15,
    nodes: nodes, edges: edges,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Two graphs with 8 vertices and 10 edges each. Vertices of degree 2 are the ones to watch.' },
      { show: Lids, hl: [], hn: degL, deg: Lids, text: 'Left graph: the degree-2 vertices are B, D, q and s. No two of them are joined. B is joined to A and C, D to A and C, q to p and r, and s to r and p.' },
      { show: Lids.concat(Rids), hl: [], hn: degR, deg: Rids, text: 'Right graph: the degree-2 vertices are BR, BL, r and s. BR is joined to BL, and r is joined to s. So they are adjacent in pairs.' },
      { show: Lids.concat(Rids), hl: ['RBRBL', 'Rr2s2'], hn: degR, text: 'An isomorphism keeps adjacency. The adjacent pair BR and BL would have to go to two adjacent degree-2 vertices on the left. There are none. So no isomorphism maps one graph onto the other.' }
    ] };
})();

/* ================= Exercise 1.4: reverted labelling (O and I on the left, the book's names on the right) ================= */
(function () {
  var L = [['O1','O2'],['O2','O3'],['O3','O4'],['O4','O5'],['O5','O1'],['O1','I1'],['O2','I2'],['O5','I3'],['O3','I4'],['O4','I5'],['I1','I4'],['I1','I5'],['I2','I3'],['I2','I5'],['I3','I4']];
  var R = [['T1','T2'],['T1','L'],['T2','R'],['T1','M2'],['T2','M1'],['M1','C'],['M2','C'],['C','D'],['M1','B1'],['M2','B2'],['L','D'],['R','D'],['L','B1'],['R','B2'],['B1','B2']];
  var Lids = L.map(function (p) { return 'L' + p[0] + p[1]; });
  var Rids = R.map(function (p) { return 'R' + p[0] + p[1]; });
  var map = { B2: 'O1', M2: 'O2', T1: 'O3', T2: 'O4', R: 'O5', B1: 'I1', C: 'I2', D: 'I3', L: 'I4', M1: 'I5' };
  var nodes = [
    { id: 'O1', x: 200, y: 35, label: 'O1' }, { id: 'O2', x: 50, y: 135, label: 'O2' }, { id: 'O3', x: 110, y: 265, label: 'O3' },
    { id: 'O4', x: 290, y: 265, label: 'O4' }, { id: 'O5', x: 350, y: 135, label: 'O5' },
    { id: 'I1', x: 200, y: 105, label: 'I1' }, { id: 'I2', x: 130, y: 160, label: 'I2' }, { id: 'I3', x: 270, y: 160, label: 'I3' },
    { id: 'I4', x: 160, y: 215, label: 'I4' }, { id: 'I5', x: 240, y: 215, label: 'I5' },
    { id: 'T1', x: 470, y: 35, label: 'T1' }, { id: 'T2', x: 650, y: 35, label: 'T2' }, { id: 'L', x: 400, y: 130, label: 'L' },
    { id: 'R', x: 720, y: 130, label: 'R' }, { id: 'M1', x: 530, y: 110, label: 'M1' }, { id: 'M2', x: 600, y: 110, label: 'M2' },
    { id: 'C', x: 565, y: 160, label: 'C' }, { id: 'D', x: 565, y: 215, label: 'D' }, { id: 'B1', x: 450, y: 265, label: 'B1' }, { id: 'B2', x: 680, y: 265, label: 'B2' }
  ];
  var edges = L.map(function (p) { return { id: 'L' + p[0] + p[1], a: p[0], b: p[1] }; })
    .concat(R.map(function (p) { return { id: 'R' + p[0] + p[1], a: p[0], b: p[1] }; }));
  window.VIZ_CONFIGS['ex14'] = { kind: 'graph', label: 'Exercise 1.4: the labelling of the two Petersen drawings', w: 760, h: 300, r: 15,
    nodes: nodes, edges: edges,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Left: the outer ring O1 to O5 and the inner star I1 to I5. Right: the same shape with the names T1, T2, L, R, M1, M2, C, D, B1, B2.' },
      { show: Lids, hl: Lids, hn: {}, text: 'Left graph: 15 edges. Outer ring: O1O2, O2O3, O3O4, O4O5, O5O1. Spokes: O1I1, O2I2, O3I4, O4I5, O5I3. Inner star: I1I4, I1I5, I2I3, I2I5, I3I4.' },
      { show: Lids.concat(Rids), hl: Rids, hn: {}, text: 'Right graph: 15 edges with the names T, L, R, M, C, D, B.' },
      { show: Lids.concat(Rids), hl: [], hn: {}, label: map, text: 'Relabel the right graph with the matching: B2 becomes O1, M2 becomes O2, T1 becomes O3, T2 becomes O4, R becomes O5, B1 becomes I1, C becomes I2, D becomes I3, L becomes I4, M1 becomes I5.' },
      { show: Lids.concat(Rids), hl: ['LO1O2', 'RM2B2'], hn: {}, label: map, text: 'Check one edge: O1O2 on the left matches B2M2 on the right, and B2M2 is an edge. Doing this for all 15 edges shows the labelled graphs are the same.' }
    ] };
})();

/* ================= Exercise 1.19: graphs and their complements ================= */
(function () {
  function pairsOf(list) { var out = []; for (var i = 0; i < list.length; i++) for (var j = i + 1; j < list.length; j++) out.push([list[i], list[j]]); return out; }
  function mk(name, label, nodes, origEdges, compEdges, texts, w, h) {
    var E = origEdges.map(function (p) { return { id: 'O' + p[0] + p[1], a: p[0], b: p[1] }; })
      .concat(compEdges.map(function (p) { return { id: 'C' + p[0] + p[1], a: p[0], b: p[1] }; }));
    var oIds = origEdges.map(function (p) { return 'O' + p[0] + p[1]; });
    var cIds = compEdges.map(function (p) { return 'C' + p[0] + p[1]; });
    window.VIZ_CONFIGS[name] = { kind: 'graph', label: label, w: w, h: h, r: 14, nodes: nodes, edges: E,
      steps: [
        { show: oIds, hl: oIds, hn: {}, text: texts[0] },
        { show: cIds, hl: cIds, hn: {}, text: texts[1] }
      ] };
  }
  // 1.13: triangle A,B,C with pendant D at C. Left original, right complement (A-D, B-D; C isolated)
  mk('ex119a', 'Figure 1.13 and its complement', [
    { id: 'A', x: 30, y: 150, label: 'A' }, { id: 'B', x: 150, y: 150, label: 'B' }, { id: 'C', x: 90, y: 40, label: 'C' }, { id: 'D', x: 200, y: 40, label: 'D' },
    { id: 'A2', x: 330, y: 150, label: 'A' }, { id: 'B2', x: 450, y: 150, label: 'B' }, { id: 'C2', x: 390, y: 40, label: 'C' }, { id: 'D2', x: 500, y: 40, label: 'D' }
  ], [['A', 'B'], ['B', 'C'], ['C', 'A'], ['C', 'D']],
    [['A2', 'D2'], ['B2', 'D2']],
    ['Left: Figure 1.13. The triangle A, B, C and the pendant edge CD. Its edges are AB, BC, CA and CD.', 'Right: the complement. Two vertices are joined in the complement exactly when they are not joined in the graph. The complement has AD and BD only. C is isolated, so it is not joined to anything.'], 540, 200);
  // 1.14: five vertices p,q,r,s,t
  mk('ex119b', 'Figure 1.14 and its complement', [
    { id: 'p', x: 50, y: 200, label: 'p' }, { id: 'q', x: 100, y: 70, label: 'q' }, { id: 'r', x: 160, y: 200, label: 'r' }, { id: 's', x: 210, y: 70, label: 's' }, { id: 't', x: 270, y: 200, label: 't' },
    { id: 'p2', x: 370, y: 200, label: 'p' }, { id: 'q2', x: 420, y: 70, label: 'q' }, { id: 'r2', x: 480, y: 200, label: 'r' }, { id: 's2', x: 530, y: 70, label: 's' }, { id: 't2', x: 590, y: 200, label: 't' }
  ], [['p', 'q'], ['q', 'r'], ['p', 'r'], ['r', 's'], ['s', 't'], ['r', 't'], ['q', 's']],
    [['p2', 's2'], ['p2', 't2'], ['q2', 't2']],
    ['Left: Figure 1.14. The edges are pq, qr, pr, rs, st, rt and qs. There are 7 edges.', 'Right: the complement has the edges ps, pt and qt, which are the pairs that are not joined on the left. So the complement is the path s, p, t, q. The vertex r is isolated.'], 640, 240);
  // 1.15: K(3,3) drawn as a hexagon with three long diagonals; complement is two triangles
  var hex = { a1: [60, 40], a2: [160, 40], a3: [210, 130], b1: [160, 220], b2: [60, 220], b3: [10, 130] };
  var nodes15 = Object.keys(hex).map(function (k) { return { id: k, x: hex[k][0], y: hex[k][1], label: k }; });
  var k33 = [['a1','b1'],['a1','b2'],['a1','b3'],['a2','b1'],['a2','b2'],['a2','b3'],['a3','b1'],['a3','b2'],['a3','b3']];
  var tri = [{ id: 'x1', x: 330, y: 40, label: 'a1' }, { id: 'x2', x: 300, y: 150, label: 'a2' }, { id: 'x3', x: 370, y: 150, label: 'a3' },
             { id: 'y1', x: 480, y: 40, label: 'b1' }, { id: 'y2', x: 450, y: 150, label: 'b2' }, { id: 'y3', x: 520, y: 150, label: 'b3' }];
  var all15 = nodes15.map(function (n) { return n; }).concat(tri);
  var E15 = k33.map(function (p, i) { return { id: 'O' + p[0] + p[1], a: p[0], b: p[1] }; })
    .concat([['x1','x2'],['x2','x3'],['x1','x3'],['y1','y2'],['y2','y3'],['y1','y3']].map(function (p) { return { id: 'C' + p[0] + p[1], a: p[0], b: p[1] }; }));
  var oIds15 = k33.map(function (p) { return 'O' + p[0] + p[1]; });
  var cIds15 = ['x1x2','x2x3','x1x3','y1y2','y2y3','y1y3'].map(function (x) { return 'C' + x; });
  window.VIZ_CONFIGS['ex119c'] = { kind: 'graph', label: 'Figure 1.15 and its complement', w: 600, h: 240, r: 14,
    nodes: all15, edges: E15,
    steps: [
      { show: oIds15, hl: oIds15, hn: {}, text: 'Left: Figure 1.15, six vertices and nine edges. Each vertex is joined to the three vertices of the other side, so it is K₃,₃.' },
      { show: cIds15, hl: cIds15, hn: {}, text: 'Right: the complement. Pairs on the same side are not joined in K₃,₃, so they are joined in the complement. The complement is two triangles: a1, a2, a3 and b1, b2, b3.' }
    ] };
})();

/* ================= Exercise 1.19 (corrected): the pendant edge of Figure 1.13 is BD ================= */
(function () {
  var nodes = [
    { id: 'A', x: 30, y: 150, label: 'A' }, { id: 'B', x: 90, y: 40, label: 'B' }, { id: 'C', x: 150, y: 150, label: 'C' }, { id: 'D', x: 200, y: 40, label: 'D' },
    { id: 'A2', x: 330, y: 150, label: 'A' }, { id: 'B2', x: 390, y: 40, label: 'B' }, { id: 'C2', x: 450, y: 150, label: 'C' }, { id: 'D2', x: 500, y: 40, label: 'D' }
  ];
  var orig = ['OAB', 'OBC', 'OCA', 'OBD'];
  var comp = ['CAD', 'CCD'];
  window.VIZ_CONFIGS['ex119a'] = { kind: 'graph', label: 'Figure 1.13 and its complement', w: 540, h: 200, r: 14,
    nodes: nodes,
    edges: [
      { id: 'OAB', a: 'A', b: 'B' }, { id: 'OBC', a: 'B', b: 'C' }, { id: 'OCA', a: 'C', b: 'A' }, { id: 'OBD', a: 'B', b: 'D' },
      { id: 'CAD', a: 'A2', b: 'D2' }, { id: 'CCD', a: 'C2', b: 'D2' }
    ],
    steps: [
      { show: orig, hl: orig, hn: {}, text: 'Left: Figure 1.13. The triangle A, B, C, and the pendant edge BD. Its edges are AB, BC, CA and BD.' },
      { show: comp, hl: comp, hn: { B2: 'c2' }, text: 'Right: the complement. The complement has AD and CD, the pairs that are not joined on the left. So it is the path A-D-C. B is joined to A, C and D on the left, so B is isolated in the complement.' }
    ] };
})();

/* ================= Exercise 1.19 (vertices kept in place, only the pendant edge moved to B) ================= */
(function () {
  var nodes = [
    { id: 'A', x: 30, y: 150, label: 'A' }, { id: 'B', x: 150, y: 150, label: 'B' }, { id: 'C', x: 90, y: 40, label: 'C' }, { id: 'D', x: 200, y: 40, label: 'D' },
    { id: 'A2', x: 330, y: 150, label: 'A' }, { id: 'B2', x: 450, y: 150, label: 'B' }, { id: 'C2', x: 390, y: 40, label: 'C' }, { id: 'D2', x: 500, y: 40, label: 'D' }
  ];
  var orig = ['OAB', 'OBC', 'OCA', 'OBD'];
  var comp = ['CAD', 'CCD'];
  window.VIZ_CONFIGS['ex119a'] = { kind: 'graph', label: 'Figure 1.13 and its complement', w: 540, h: 200, r: 14,
    nodes: nodes,
    edges: [
      { id: 'OAB', a: 'A', b: 'B' }, { id: 'OBC', a: 'B', b: 'C' }, { id: 'OCA', a: 'C', b: 'A' }, { id: 'OBD', a: 'B', b: 'D' },
      { id: 'CAD', a: 'A2', b: 'D2' }, { id: 'CCD', a: 'C2', b: 'D2' }
    ],
    steps: [
      { show: orig, hl: orig, hn: {}, text: 'Left: Figure 1.13. The triangle A, B, C, and the pendant edge BD. Its edges are AB, BC, CA and BD.' },
      { show: comp, hl: comp, hn: { B2: 'c2' }, text: 'Right: the complement. The complement has AD and CD, the pairs that are not joined on the left. So it is the path A-D-C. B is joined to A, C and D on the left, so B is isolated in the complement.' }
    ] };
})();

/* ================= Challenge 1.51: self-complementary graphs ================= */
(function(){
window.VIZ_CONFIGS["ex151a"] = {"kind": "graph", "label": "P(4) and its complement", "w": 600, "h": 200, "r": 14, "nodes": [{"id": "g1", "x": 40, "y": 60, "label": "1"}, {"id": "g2", "x": 110, "y": 60, "label": "2"}, {"id": "g3", "x": 180, "y": 60, "label": "3"}, {"id": "g4", "x": 250, "y": 60, "label": "4"}, {"id": "h1", "x": 340, "y": 60, "label": "1"}, {"id": "h2", "x": 410, "y": 60, "label": "2"}, {"id": "h3", "x": 480, "y": 60, "label": "3"}, {"id": "h4", "x": 550, "y": 60, "label": "4"}], "edges": [{"id": "G1_2", "a": "g1", "b": "g2"}, {"id": "G2_3", "a": "g2", "b": "g3"}, {"id": "G3_4", "a": "g3", "b": "g4"}, {"id": "C1_3", "a": "h1", "b": "h3"}, {"id": "C1_4", "a": "h1", "b": "h4"}, {"id": "C2_4", "a": "h2", "b": "h4"}], "steps": [{"show": ["G1_2", "G2_3", "G3_4"], "hl": ["G1_2", "G2_3", "G3_4"], "hn": {}, "text": "Left: the graph G with 3 edges."}, {"show": ["G1_2", "G2_3", "G3_4", "C1_3", "C1_4", "C2_4"], "hl": ["C1_3", "C1_4", "C2_4"], "hn": {}, "text": "Right: its complement. A pair is an edge of the complement exactly when it is not an edge of G. The complement also has 3 edges, so the counts match."}, {"show": ["G1_2", "G2_3", "G3_4", "C1_3", "C1_4", "C2_4"], "hl": [], "hn": {}, "label": {"h1": "2", "h2": "4", "h3": "1", "h4": "3"}, "text": "Relabel the complement: each vertex gets the number of the vertex it is matched with (vertex 1 of the complement is named 2, and so on). Now the complement has exactly the edges of G, so G is isomorphic to its complement."}]};
window.VIZ_CONFIGS["ex151b"] = {"kind": "graph", "label": "C₅ and its complement", "w": 540, "h": 240, "r": 14, "nodes": [{"id": "g1", "x": 90.0, "y": 40.0, "label": "1"}, {"id": "g2", "x": 166.0845213036123, "y": 95.2786404500042, "label": "2"}, {"id": "g3", "x": 137.02282018339787, "y": 184.72135954999578, "label": "3"}, {"id": "g4", "x": 42.97717981660216, "y": 184.72135954999578, "label": "4"}, {"id": "g5", "x": 13.915478696387709, "y": 95.27864045000422, "label": "5"}, {"id": "h1", "x": 390.0, "y": 40.0, "label": "1"}, {"id": "h2", "x": 466.0845213036123, "y": 95.2786404500042, "label": "2"}, {"id": "h3", "x": 437.02282018339787, "y": 184.72135954999578, "label": "3"}, {"id": "h4", "x": 342.9771798166022, "y": 184.72135954999578, "label": "4"}, {"id": "h5", "x": 313.9154786963877, "y": 95.27864045000422, "label": "5"}], "edges": [{"id": "G1_2", "a": "g1", "b": "g2"}, {"id": "G2_3", "a": "g2", "b": "g3"}, {"id": "G3_4", "a": "g3", "b": "g4"}, {"id": "G4_5", "a": "g4", "b": "g5"}, {"id": "G1_5", "a": "g1", "b": "g5"}, {"id": "C1_3", "a": "h1", "b": "h3"}, {"id": "C1_4", "a": "h1", "b": "h4"}, {"id": "C2_4", "a": "h2", "b": "h4"}, {"id": "C2_5", "a": "h2", "b": "h5"}, {"id": "C3_5", "a": "h3", "b": "h5"}], "steps": [{"show": ["G1_2", "G2_3", "G3_4", "G4_5", "G1_5"], "hl": ["G1_2", "G2_3", "G3_4", "G4_5", "G1_5"], "hn": {}, "text": "Left: the graph G with 5 edges."}, {"show": ["G1_2", "G2_3", "G3_4", "G4_5", "G1_5", "C1_3", "C1_4", "C2_4", "C2_5", "C3_5"], "hl": ["C1_3", "C1_4", "C2_4", "C2_5", "C3_5"], "hn": {}, "text": "Right: its complement. A pair is an edge of the complement exactly when it is not an edge of G. The complement also has 5 edges, so the counts match."}, {"show": ["G1_2", "G2_3", "G3_4", "G4_5", "G1_5", "C1_3", "C1_4", "C2_4", "C2_5", "C3_5"], "hl": [], "hn": {}, "label": {"h1": "1", "h2": "4", "h3": "2", "h4": "5", "h5": "3"}, "text": "Relabel the complement: each vertex gets the number of the vertex it is matched with (vertex 1 of the complement is named 1, and so on). Now the complement has exactly the edges of G, so G is isomorphic to its complement."}]};
window.VIZ_CONFIGS["ex151c"] = {"kind": "graph", "label": "The bull and its complement", "w": 540, "h": 220, "r": 14, "nodes": [{"id": "g1", "x": 90, "y": 40, "label": "1"}, {"id": "g2", "x": 50, "y": 150, "label": "2"}, {"id": "g3", "x": 130, "y": 150, "label": "3"}, {"id": "g4", "x": 170, "y": 40, "label": "4"}, {"id": "g5", "x": 10, "y": 150, "label": "5"}, {"id": "h1", "x": 390, "y": 40, "label": "1"}, {"id": "h2", "x": 350, "y": 150, "label": "2"}, {"id": "h3", "x": 430, "y": 150, "label": "3"}, {"id": "h4", "x": 470, "y": 40, "label": "4"}, {"id": "h5", "x": 310, "y": 150, "label": "5"}], "edges": [{"id": "G1_2", "a": "g1", "b": "g2"}, {"id": "G2_3", "a": "g2", "b": "g3"}, {"id": "G1_3", "a": "g1", "b": "g3"}, {"id": "G1_4", "a": "g1", "b": "g4"}, {"id": "G2_5", "a": "g2", "b": "g5"}, {"id": "C1_5", "a": "h1", "b": "h5"}, {"id": "C2_4", "a": "h2", "b": "h4"}, {"id": "C3_4", "a": "h3", "b": "h4"}, {"id": "C3_5", "a": "h3", "b": "h5"}, {"id": "C4_5", "a": "h4", "b": "h5"}], "steps": [{"show": ["G1_2", "G2_3", "G1_3", "G1_4", "G2_5"], "hl": ["G1_2", "G2_3", "G1_3", "G1_4", "G2_5"], "hn": {}, "text": "Left: the graph G with 5 edges."}, {"show": ["G1_2", "G2_3", "G1_3", "G1_4", "G2_5", "C1_5", "C2_4", "C3_4", "C3_5", "C4_5"], "hl": ["C1_5", "C2_4", "C3_4", "C3_5", "C4_5"], "hn": {}, "text": "Right: its complement. A pair is an edge of the complement exactly when it is not an edge of G. The complement also has 5 edges, so the counts match."}, {"show": ["G1_2", "G2_3", "G1_3", "G1_4", "G2_5", "C1_5", "C2_4", "C3_4", "C3_5", "C4_5"], "hl": [], "hn": {}, "label": {"h1": "4", "h2": "5", "h3": "3", "h4": "2", "h5": "1"}, "text": "Relabel the complement: each vertex gets the number of the vertex it is matched with (vertex 1 of the complement is named 4, and so on). Now the complement has exactly the edges of G, so G is isomorphic to its complement."}]};
window.VIZ_CONFIGS["ex151d"] = {"kind": "graph", "label": "An 8-vertex self-complementary graph and its complement", "w": 500, "h": 280, "r": 14, "nodes": [{"id": "g1", "x": 130.0, "y": 35.0, "label": "1"}, {"id": "g2", "x": 204.2462120245875, "y": 65.75378797541252, "label": "2"}, {"id": "g3", "x": 235.0, "y": 140.0, "label": "3"}, {"id": "g4", "x": 204.2462120245875, "y": 214.24621202458746, "label": "4"}, {"id": "g5", "x": 130.0, "y": 245.0, "label": "5"}, {"id": "g6", "x": 55.75378797541252, "y": 214.2462120245875, "label": "6"}, {"id": "g7", "x": 25.0, "y": 140.0, "label": "7"}, {"id": "g8", "x": 55.75378797541249, "y": 65.75378797541252, "label": "8"}, {"id": "h1", "x": 460.0, "y": 35.0, "label": "1"}, {"id": "h2", "x": 534.2462120245875, "y": 65.75378797541252, "label": "2"}, {"id": "h3", "x": 565.0, "y": 140.0, "label": "3"}, {"id": "h4", "x": 534.2462120245875, "y": 214.24621202458746, "label": "4"}, {"id": "h5", "x": 460.0, "y": 245.0, "label": "5"}, {"id": "h6", "x": 385.75378797541254, "y": 214.2462120245875, "label": "6"}, {"id": "h7", "x": 355.0, "y": 140.0, "label": "7"}, {"id": "h8", "x": 385.7537879754125, "y": 65.75378797541252, "label": "8"}], "edges": [{"id": "G1_3", "a": "g1", "b": "g3"}, {"id": "G1_5", "a": "g1", "b": "g5"}, {"id": "G1_6", "a": "g1", "b": "g6"}, {"id": "G1_8", "a": "g1", "b": "g8"}, {"id": "G2_4", "a": "g2", "b": "g4"}, {"id": "G2_6", "a": "g2", "b": "g6"}, {"id": "G3_8", "a": "g3", "b": "g8"}, {"id": "G4_6", "a": "g4", "b": "g6"}, {"id": "G4_7", "a": "g4", "b": "g7"}, {"id": "G4_8", "a": "g4", "b": "g8"}, {"id": "G5_6", "a": "g5", "b": "g6"}, {"id": "G5_7", "a": "g5", "b": "g7"}, {"id": "G6_8", "a": "g6", "b": "g8"}, {"id": "G7_8", "a": "g7", "b": "g8"}, {"id": "C1_2", "a": "h1", "b": "h2"}, {"id": "C1_4", "a": "h1", "b": "h4"}, {"id": "C1_7", "a": "h1", "b": "h7"}, {"id": "C2_3", "a": "h2", "b": "h3"}, {"id": "C2_5", "a": "h2", "b": "h5"}, {"id": "C2_7", "a": "h2", "b": "h7"}, {"id": "C2_8", "a": "h2", "b": "h8"}, {"id": "C3_4", "a": "h3", "b": "h4"}, {"id": "C3_5", "a": "h3", "b": "h5"}, {"id": "C3_6", "a": "h3", "b": "h6"}, {"id": "C3_7", "a": "h3", "b": "h7"}, {"id": "C4_5", "a": "h4", "b": "h5"}, {"id": "C5_8", "a": "h5", "b": "h8"}, {"id": "C6_7", "a": "h6", "b": "h7"}], "steps": [{"show": ["G1_3", "G1_5", "G1_6", "G1_8", "G2_4", "G2_6", "G3_8", "G4_6", "G4_7", "G4_8", "G5_6", "G5_7", "G6_8", "G7_8"], "hl": ["G1_3", "G1_5", "G1_6", "G1_8", "G2_4", "G2_6", "G3_8", "G4_6", "G4_7", "G4_8", "G5_6", "G5_7", "G6_8", "G7_8"], "hn": {}, "text": "Left: the graph G with 14 edges."}, {"show": ["G1_3", "G1_5", "G1_6", "G1_8", "G2_4", "G2_6", "G3_8", "G4_6", "G4_7", "G4_8", "G5_6", "G5_7", "G6_8", "G7_8", "C1_2", "C1_4", "C1_7", "C2_3", "C2_5", "C2_7", "C2_8", "C3_4", "C3_5", "C3_6", "C3_7", "C4_5", "C5_8", "C6_7"], "hl": ["C1_2", "C1_4", "C1_7", "C2_3", "C2_5", "C2_7", "C2_8", "C3_4", "C3_5", "C3_6", "C3_7", "C4_5", "C5_8", "C6_7"], "hn": {}, "text": "Right: its complement. A pair is an edge of the complement exactly when it is not an edge of G. The complement also has 14 edges, so the counts match."}, {"show": ["G1_3", "G1_5", "G1_6", "G1_8", "G2_4", "G2_6", "G3_8", "G4_6", "G4_7", "G4_8", "G5_6", "G5_7", "G6_8", "G7_8", "C1_2", "C1_4", "C1_7", "C2_3", "C2_5", "C2_7", "C2_8", "C3_4", "C3_5", "C3_6", "C3_7", "C4_5", "C5_8", "C6_7"], "hl": [], "hn": {}, "label": {"h1": "7", "h2": "8", "h3": "6", "h4": "5", "h5": "1", "h6": "2", "h7": "4", "h8": "3"}, "text": "Relabel the complement: each vertex gets the number of the vertex it is matched with (vertex 1 of the complement is named 7, and so on). Now the complement has exactly the edges of G, so G is isomorphic to its complement."}]};
})();

/* ================= Chapter 2 theory figures ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  var pos = { v: [60, 60], w: [200, 60], x: [200, 180], y: [60, 180], z: [270, 120] };
  var nodes = Object.keys(pos).map(function (k) { return { id: k, x: pos[k][0], y: pos[k][1], label: k }; });
  var edges = [
    { id: 'vw', a: 'v', b: 'w' }, { id: 'wx', a: 'w', b: 'x' }, { id: 'xy', a: 'x', b: 'y' }, { id: 'yv', a: 'y', b: 'v' },
    { id: 'yz', a: 'y', b: 'z' }, { id: 'zx', a: 'z', b: 'x' }, { id: 'xv', a: 'x', b: 'v' }
  ];
  var path = ['vw', 'wx', 'xy', 'yz'];
  var cyc = ['vw', 'wx', 'xy', 'yv'];
  var ctrail = ['vw', 'wx', 'xy', 'yz', 'zx', 'xv'];
  C['ch2walk'] = { kind: 'graph', label: 'Walk, trail, path and cycle', w: 340, h: 230, r: 15, nodes: nodes, edges: edges,
    steps: [
      { show: path, hl: path, hn: {}, text: 'A path: v, w, x, y, z. Every vertex is different and every edge is used once. This is a path of length 4.' },
      { show: cyc, hl: cyc, hn: {}, text: 'A cycle: v, w, x, y, back to v. It is a closed path with at least one edge. This is a cycle of length 4.' },
      { show: ctrail, hl: ctrail, hn: {}, text: 'A closed trail: v, w, x, y, z, x, v. Every edge is used once, but x is visited twice. So it is a trail and not a path.' }
    ] };

  // bipartite (Theorem 2.1): left, Part 1 on the even 6-cycle 1-6; right, Part 2 on the odd 5-cycle 7-11
  var hex = { '1': [160, 30], '2': [260, 90], '3': [260, 180], '4': [160, 240], '5': [60, 180], '6': [60, 90] };
  var n6 = Object.keys(hex).map(function (k) { return { id: 'h' + k, x: hex[k][0], y: hex[k][1], label: k }; });
  var e6 = [['1', '2'], ['2', '3'], ['3', '4'], ['4', '5'], ['5', '6'], ['6', '1']].map(function (p) { return { id: 'h' + p[0] + p[1], a: 'h' + p[0], b: 'h' + p[1] }; });
  var pent = { '7': [480, 40], '8': [575, 109], '9': [539, 221], '10': [421, 221], '11': [385, 109] };
  var pn = Object.keys(pent).map(function (k) { return { id: 'q' + k, x: pent[k][0], y: pent[k][1], label: k }; });
  var pe = [['7', '8'], ['8', '9'], ['9', '10'], ['10', '11'], ['11', '7']].map(function (p) { return { id: 'q' + p[0] + p[1], a: 'q' + p[0], b: 'q' + p[1] }; });
  var six = e6.map(function (e) { return e.id; });
  var five = pe.map(function (e) { return e.id; });
  var sideP1 = { h1: 'c1', h2: 'c2', h3: 'c1', h4: 'c2', h5: 'c1', h6: 'c2' };
  var sideP2 = { q7: 'c1', q8: 'c2', q11: 'c2', q9: 'c1', q10: 'c1' };
  C['ch2bip'] = { kind: 'graph', label: 'Theorem 2.1: the proof step by step', w: 620, h: 270, r: 16, nodes: n6.concat(pn), edges: e6.concat(pe),
    steps: [
      { show: [], hl: [], hn: { h1: 'c1' }, text: 'Part 1. Let G be bipartite, with sides A (green) and B (blue). Walk around the 6-cycle, starting at vertex 1 on side A.' },
      { show: ['h12'], hl: ['h12'], hn: { h1: 'c1', h2: 'c2' }, text: 'Step 1: go from 1 to 2. Every edge joins A to B, so the walk switches side. Vertex 2 is on side B.' },
      { show: ['h12', 'h23'], hl: ['h23'], hn: { h1: 'c1', h2: 'c2', h3: 'c1' }, text: 'Step 2: go from 2 to 3. The walk is back on side A.' },
      { show: ['h12', 'h23', 'h34', 'h45'], hl: ['h45'], hn: { h1: 'c1', h2: 'c2', h3: 'c1', h4: 'c2', h5: 'c1' }, text: 'Steps 3 and 4 alternate the sides. Vertex 5 is on side A.' },
      { show: ['h12', 'h23', 'h34', 'h45', 'h56'], hl: ['h56'], hn: sideP1, text: 'Step 5 reaches vertex 6 on side B.' },
      { show: six, hl: ['h61'], hn: sideP1, text: 'Step 6 returns to vertex 1 on side A. The walk took 6 steps, so the cycle has even length.' },
      { show: ['q78', 'q117'], hl: [], hn: { q7: 'c1', q8: 'c2', q11: 'c2' }, text: 'Part 2. Now every cycle is even. Take the 5-cycle 7 to 11 and pick v = 7. Vertices at even distance from 7 are on side A, and those at odd distance are on side B.' },
      { show: ['q78', 'q117', 'q89', 'q1011'], hl: [], hn: sideP2, text: 'Distance 1: vertices 8 and 11 are on side B (blue). Distance 2: vertices 9 and 10 are on side A (green).' },
      { show: five, hl: ['q910'], hn: sideP2, text: 'Suppose the edge 9-10 joins two vertices of side A. Both are at distance 2 from 7, so they have the same parity.' },
      { show: five, hl: five, hn: sideP2, text: 'The shortest paths 7, 8, 9 and 7, 11, 10, together with the edge 9-10, form the closed walk 7, 8, 9, 10, 11, 7. Its length is 2 + 1 + 2 = 5, which is odd.' },
      { show: five, hl: [], hn: sideP2, text: 'This contradicts the assumption that every cycle has even length. So in such a graph no edge joins two vertices of the same side, and G is bipartite.' }
    ] };

  // Separating set and cut-vertex: the bowtie, with centre c removed
  var cvp = { c: [200, 120], a: [90, 40], b: [90, 200], d: [310, 40], e: [310, 200] };
  var cvn = Object.keys(cvp).map(function (k) { return { id: k, x: cvp[k][0], y: cvp[k][1], label: k }; });
  var cve = [['c', 'a'], ['c', 'b'], ['a', 'b'], ['c', 'd'], ['c', 'e'], ['d', 'e']].map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var cvAll = cve.map(function (e) { return e.id; });
  C['cutv'] = { kind: 'graph', label: 'A cut-vertex: removing c', w: 380, h: 240, r: 16, nodes: cvn, edges: cve,
    steps: [
      { show: cvAll, hl: [], hn: {}, text: 'The bowtie: two triangles that share the vertex c. The graph is connected.' },
      { show: cvAll, hl: ['ca', 'cb', 'cd', 'ce'], hn: { c: 'start' }, text: 'Delete c. Every edge at c is deleted too: ca, cb, cd and ce.' },
      { show: ['ab', 'de'], hl: [], hn: { c: 'start' }, text: 'Two pieces are left: a and b, and d and e. The graph is disconnected.' },
      { show: ['ab', 'de'], hl: [], hn: { c: 'start' }, text: 'So {c} is a separating set with one vertex. c is a cut-vertex.' }
    ] };

  // Vertex connectivity and 2-connected: the 4-cycle 1-2-3-4
  var sqp = { '1': [90, 40], '2': [290, 40], '3': [290, 200], '4': [90, 200] };
  var sqn = Object.keys(sqp).map(function (k) { return { id: 'w' + k, x: sqp[k][0], y: sqp[k][1], label: k }; });
  var sqe = [['1', '2'], ['2', '3'], ['3', '4'], ['4', '1']].map(function (p) { return { id: 'v' + p[0] + p[1], a: 'w' + p[0], b: 'w' + p[1] }; });
  var sqAll = sqe.map(function (e) { return e.id; });
  C['twoconn'] = { kind: 'graph', label: 'Two paths between 1 and 3', w: 380, h: 240, r: 16, nodes: sqn, edges: sqe,
    steps: [
      { show: sqAll, hl: [], hn: {}, text: 'The 4-cycle 1, 2, 3, 4. Take the two vertices 1 and 3.' },
      { show: sqAll, hl: ['v12', 'v23'], hn: { w1: 'start', w3: 'goal' }, text: 'Path one: 1, 2, 3. It passes through vertex 2.' },
      { show: sqAll, hl: ['v14', 'v34'], hn: { w1: 'start', w3: 'goal' }, text: 'Path two: 1, 4, 3. It passes through vertex 4. The two paths share no inner vertex.' },
      { show: ['v14', 'v34'], hl: ['v14', 'v34'], hn: { w1: 'start', w3: 'goal', w2: 'c2' }, text: 'Delete vertex 2. Path one is gone, but path two, 1, 4, 3, is still there.' },
      { show: [], hl: [], hn: { w1: 'start', w3: 'start', w2: 'c1', w4: 'c1' }, text: 'Delete 1 and 3. Vertices 2 and 4 have no edge between them. So {1, 3} is a separating set of size 2, and the vertex connectivity of the 4-cycle is 2.' }
    ] };

  // 2-connected iff any two distinct vertices have two paths with no other vertex in common
  // left: 4-cycle 1-2-3-4 (2-connected); right: path 5-6-7 (not 2-connected)
  var tqp = { '1': [60, 40], '2': [180, 40], '3': [180, 160], '4': [60, 160], '5': [270, 40], '6': [330, 110], '7': [390, 40] };
  var tqn = Object.keys(tqp).map(function (k) { return { id: 'k' + k, x: tqp[k][0], y: tqp[k][1], label: k }; });
  var tqe = [['1', '2'], ['2', '3'], ['3', '4'], ['4', '1'], ['5', '6'], ['6', '7']].map(function (p) { return { id: 'k' + p[0] + p[1], a: 'k' + p[0], b: 'k' + p[1] }; });
  var sqEdges = ['k12', 'k23', 'k34', 'k41'];
  C['twoiff'] = { kind: 'graph', label: '2-connected: two paths between every pair', w: 440, h: 220, r: 16, nodes: tqn, edges: tqe,
    steps: [
      { show: sqEdges, hl: [], hn: {}, text: 'Left: a 4-cycle, with 4 vertices, so the condition applies. Right: a path 5, 6, 7, with 3 vertices.' },
      { show: sqEdges, hl: ['k12', 'k41'], hn: { k2: 'start', k4: 'goal' }, text: 'Take the pair 2 and 4. Path one: 2, 1, 4.' },
      { show: sqEdges, hl: ['k23', 'k34'], hn: { k2: 'start', k4: 'goal' }, text: 'Path two: 2, 3, 4. The two paths have no other vertex in common, so the 4-cycle passes this test for this pair.' },
      { show: ['k56', 'k67'], hl: [], hn: { k5: 'start', k7: 'goal' }, text: 'Right: take the pair 5 and 7. The path 5, 6, 7 is the only path between them.' },
      { show: ['k56', 'k67'], hl: ['k56', 'k67'], hn: { k5: 'start', k7: 'goal', k6: 'c2' }, text: 'Every path from 5 to 7 uses vertex 6. Remove 6 and the pair is cut apart, so the path is not 2-connected.' }
    ] };

  // Theorem 2.9 proof, step 3: remove the cycle C, join the trails back together (bowtie)
  var t9p = { c: [200, 120], a: [90, 40], b: [90, 200], d: [310, 40], e: [310, 200] };
  var t9n = Object.keys(t9p).map(function (k) { return { id: k, x: t9p[k][0], y: t9p[k][1], label: k }; });
  var t9e = [['c', 'a'], ['c', 'b'], ['a', 'b'], ['c', 'd'], ['c', 'e'], ['d', 'e']].map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var t9C = ['ca', 'ab', 'cb'];
  var t9R = ['cd', 'de', 'ce'];
  var t9All = t9e.map(function (e) { return e.id; });
  C['th29'] = { kind: 'graph', label: 'Theorem 2.9: remove C, then join the trails', w: 380, h: 240, r: 16, nodes: t9n, edges: t9e,
    steps: [
      { show: t9All, hl: [], hn: {}, text: 'G is connected, and every degree is even: c has degree 4, and a, b, d, e have degree 2. Start with a cycle C.' },
      { show: t9All, hl: t9C, hn: { a: 'c1', b: 'c1', c: 'c1' }, text: 'Step 1: the cycle C is the triangle a, b, c.' },
      { show: t9R, hl: [], hn: { c: 'c1' }, text: 'Otherwise remove the edges of C. The remaining graph has even degrees: c now has degree 2.' },
      { show: t9R, hl: t9R, hn: { c: 'c1' }, text: 'Each component has an Eulerian trail by induction. The triangle c, d, e has the trail c, d, e, c.' },
      { show: t9All, hl: t9C, hn: { c: 'c1' }, text: 'Since G is connected, the component meets C at c. So the trails can be joined: c, a, b, c, then c, d, e, c.' },
      { show: t9All, hl: t9All, hn: { c: 'c1' }, text: 'The result is one closed trail of G, using every edge once.' }
    ] };

  // Corollary 2.10: edges of a connected graph split into edge-disjoint cycles (bowtie)
  var c10p = { c: [200, 120], a: [90, 40], b: [90, 200], d: [310, 40], e: [310, 200] };
  var c10n = Object.keys(c10p).map(function (k) { return { id: k, x: c10p[k][0], y: c10p[k][1], label: k }; });
  var c10e = [['c', 'a'], ['c', 'b'], ['a', 'b'], ['c', 'd'], ['c', 'e'], ['d', 'e']].map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var c10All = c10e.map(function (e) { return e.id; });
  var c10C1 = ['ca', 'cb', 'ab'];
  var c10C2 = ['cd', 'ce', 'de'];
  C['cor210'] = { kind: 'graph', label: 'Corollary 2.10: two edge-disjoint cycles', w: 380, h: 240, r: 16, nodes: c10n, edges: c10e,
    steps: [
      { show: c10All, hl: [], hn: {}, text: 'A connected graph G. Can its edges be split into edge-disjoint cycles?' },
      { show: c10All, hl: c10C1, hn: { a: 'c1', b: 'c1', c: 'c1' }, text: 'Cycle one: the triangle a, b, c.' },
      { show: c10All, hl: c10C2, hn: { c: 'c2', d: 'c2', e: 'c2' }, text: 'Cycle two: the triangle c, d, e. It shares the vertex c with cycle one, but no edge.' },
      { show: c10All, hl: c10All, hn: {}, text: 'Together the two cycles use every edge exactly once. So the edges split into edge-disjoint cycles.' },
      { show: c10All, hl: [], hn: { c: 'c1', a: 'c1', b: 'c1', d: 'c1', e: 'c1' }, text: 'Each cycle adds 2 to the degree of each of its vertices. So c has degree 2 + 2 = 4, and a, b, d, e have degree 2. All degrees are even, so G is Eulerian.' }
    ] };

  // Corollary 2.11: exactly two odd vertices, add an edge between them (semi-Eulerian)
  var c11p = { a: [60, 60], b: [60, 170], c: [170, 115], d: [260, 190], e: [340, 60] };
  var c11n = Object.keys(c11p).map(function (k) { return { id: k, x: c11p[k][0], y: c11p[k][1], label: k }; });
  var c11e = [['a', 'b'], ['b', 'c'], ['c', 'a'], ['c', 'd'], ['d', 'e'], ['c', 'e']].map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var c11Base = ['ab', 'bc', 'ca', 'cd', 'de'];
  var c11All = c11Base.concat(['ce']);
  C['cor211'] = { kind: 'graph', label: 'Corollary 2.11: two odd vertices', w: 400, h: 240, r: 16, nodes: c11n, edges: c11e,
    steps: [
      { show: c11Base, hl: [], hn: {}, text: 'A connected graph G with degrees: a 2, b 2, c 3, d 2, e 1.' },
      { show: c11Base, hl: [], hn: { c: 'c2', e: 'c2' }, text: 'Exactly two vertices have odd degree: c (degree 3) and e (degree 1).' },
      { show: c11All, hl: [], hn: { c: 'c2', e: 'c2' }, dotted: ['ce'], text: 'Add a new edge ce, shown dashed, between the two odd vertices. Now every degree is even.' },
      { show: c11All, hl: c11All, hn: {}, dotted: ['ce'], text: 'By Theorem 2.9, the new graph has an Eulerian circuit.' },
      { show: c11Base, hl: ['de', 'cd', 'ca', 'ab', 'bc'], hn: { e: 'c1', c: 'c1' }, text: 'Delete the new edge ce. The trail e, d, c, a, b, c uses every original edge once. So G is semi-Eulerian, with the two odd vertices as its ends.' }
    ] };

  // Eulerian: bowtie, Euler circuit c-a-b-c-d-e-c
  var bp = { c: [200, 120], a: [90, 40], b: [90, 200], d: [310, 40], e: [310, 200] };
  var bn = Object.keys(bp).map(function (k) { return { id: k, x: bp[k][0], y: bp[k][1], label: k }; });
  var be = [['c','a'],['a','b'],['b','c'],['c','d'],['d','e'],['e','c']].map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var seq = ['ca', 'ab', 'bc', 'cd', 'de', 'ec'];
  var stepsE = [{ show: [], hl: [], hn: { c: 'c1' }, text: 'Every vertex has even degree: c has degree 4, and a, b, d, e each have degree 2. So the graph is Eulerian, by Theorem 2.9. Start at c.' }];
  for (var k = 1; k <= seq.length; k++) {
    stepsE.push({ show: seq.slice(0, k), hl: [seq[k - 1]], hn: { c: 'c1' }, text: 'Trail step ' + k + ': follow the edge ' + seq[k - 1] + ' without repeating an edge. ' + (k === seq.length ? 'Back at c after using every edge once: an Eulerian trail.' : '') });
  }
  C['ch2euler'] = { kind: 'graph', label: 'An Eulerian trail', w: 380, h: 240, r: 16, nodes: bn, edges: be, steps: stepsE };

  // Hamiltonian: K4 with the cycle 1-2-3-4-1
  var kp = { '1': [60, 40], '2': [320, 40], '3': [320, 200], '4': [60, 200] };
  var kn = Object.keys(kp).map(function (k) { return { id: 'k' + k, x: kp[k][0], y: kp[k][1], label: k }; });
  var ke = [['1','2'],['1','3'],['1','4'],['2','3'],['2','4'],['3','4']].map(function (p) { return { id: 'k' + p[0] + p[1], a: 'k' + p[0], b: 'k' + p[1] }; });
  var ham = ['k12', 'k23', 'k34', 'k14'];
  C['ch2ham'] = { kind: 'graph', label: 'A Hamiltonian cycle', w: 380, h: 240, r: 16, nodes: kn, edges: ke,
    steps: [
      { show: ke.map(function (e) { return e.id; }), hl: [], hn: {}, text: 'K₄: four vertices, every pair joined. Each vertex has degree 3, which is at least n/2 = 2, so Dirac (Corollary 2.17) says it is Hamiltonian.' },
      { show: ['k12'], hl: ['k12'], hn: {}, text: 'Find a closed walk through every vertex exactly once. Start at 1 and go to 2.' },
      { show: ['k12', 'k23'], hl: ['k23'], hn: {}, text: 'Go from 2 to 3.' },
      { show: ['k12', 'k23', 'k34'], hl: ['k34'], hn: {}, text: 'Go from 3 to 4.' },
      { show: ham, hl: ['k14'], hn: {}, text: 'Go from 4 back to 1. The cycle 1, 2, 3, 4, 1 visits each vertex once. It is a Hamiltonian cycle.' }
    ] };
})();

/* ================= Chapter 2 exercise 2.5: a disconnected graph and its complement ================= */
(function () {
  var nodes = [
    { id: 'p1', x: 40, y: 60, label: '1' }, { id: 'p2', x: 40, y: 170, label: '2' }, { id: 'p3', x: 170, y: 60, label: '3' }, { id: 'p4', x: 170, y: 170, label: '4' },
    { id: 'q1', x: 340, y: 60, label: '1' }, { id: 'q2', x: 340, y: 170, label: '2' }, { id: 'q3', x: 470, y: 60, label: '3' }, { id: 'q4', x: 470, y: 170, label: '4' }
  ];
  var G = ['Gp1p2', 'Gp3p4'];
  var Cc = ['Cq1q3', 'Cq1q4', 'Cq2q3', 'Cq2q4'];
  window.VIZ_CONFIGS['ch2c5'] = { kind: 'graph', label: 'Exercise 2.5: G disconnected, complement connected', w: 540, h: 230, r: 15,
    nodes: nodes,
    edges: [
      { id: 'Gp1p2', a: 'p1', b: 'p2' }, { id: 'Gp3p4', a: 'p3', b: 'p4' },
      { id: 'Cq1q3', a: 'q1', b: 'q3' }, { id: 'Cq1q4', a: 'q1', b: 'q4' }, { id: 'Cq2q3', a: 'q2', b: 'q3' }, { id: 'Cq2q4', a: 'q2', b: 'q4' }
    ],
    steps: [
      { show: G, hl: G, hn: {}, text: 'G has two components: {1, 2} and {3, 4}. G is disconnected.' },
      { show: Cc, hl: Cc, hn: {}, text: 'The complement joins every vertex of one component to every vertex of the other. The complement has 4 edges: 13, 14, 23 and 24.' },
      { show: Cc, hl: ['Cq1q3', 'Cq2q3'], hn: { q1: 'c1', q2: 'c1', q3: 'c1' }, text: 'Take vertices 1 and 2, which are in the same component of G. Pick 3 in the other component. Then 1 to 3 to 2 is a path in the complement. So the complement is connected.' }
    ] };
})();

/* ================= Exercise 2.1: the Petersen graph (labels as in Chapter 1, Exercise 1.4) ================= */
(function () {
  var P = { O1: [200, 35], O2: [50, 135], O3: [110, 265], O4: [290, 265], O5: [350, 135], I1: [200, 105], I2: [130, 160], I3: [270, 160], I4: [160, 215], I5: [240, 215] };
  var nodes = Object.keys(P).map(function (k) { return { id: k, x: P[k][0], y: P[k][1], label: k }; });
  var E = [['O1','O2'],['O2','O3'],['O3','O4'],['O4','O5'],['O5','O1'],['O1','I1'],['O2','I2'],['O5','I3'],['O3','I4'],['O4','I5'],['I1','I4'],['I1','I5'],['I2','I3'],['I2','I5'],['I3','I4']];
  var edges = E.map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  function ids(pairs) { return pairs.map(function (p) { var a = p[0], b = p[1]; var f = E.filter(function (q) { return (q[0] === a && q[1] === b) || (q[0] === b && q[1] === a); })[0]; return f[0] + f[1]; }); }
  function pairsOf(seq) { var out = []; for (var i = 0; i + 1 < seq.length; i++) out.push([seq[i], seq[i + 1]]); return out; }
  var trail5 = ids(pairsOf(['O1','O5','O4','O3','I4','I1']));
  var path9 = ids(pairsOf(['O1','O5','O4','O3','O2','I2','I3','I4','I1','I5']));
  var cyc5 = ids(pairsOf(['O1','O5','O4','O3','O2','O1']));
  var cyc6 = ids(pairsOf(['I1','I4','O3','O4','O5','O1','I1']));
  var cut3 = ids([['O2','O1'],['O2','O3'],['O2','I2']]);
  var all = E.map(function (p) { return p[0] + p[1]; });
  var keep3 = all.filter(function (x) { return cut3.indexOf(x) < 0; });
  var cyc8 = ids(pairsOf(['I1','I4','O3','O4','I5','I2','O2','O1','I1']));
  var cyc9 = ids(pairsOf(['I1','I4','O3','O4','I5','I2','I3','O5','O1','I1']));
  var cut4 = ids([['O1','O2'],['O2','O3'],['I2','I3'],['I2','I5']]);
  var cut5 = ids([['O1','O2'],['O2','O3'],['O5','I3'],['I2','I5'],['I3','I4']]);
  var keep4 = all.filter(function (x) { return cut4.indexOf(x) < 0; });
  var keep5 = all.filter(function (x) { return cut5.indexOf(x) < 0; });
  window.VIZ_CONFIGS['ch2pet'] = { kind: 'graph', label: 'Exercise 2.1: the Petersen graph, all cases', w: 400, h: 300, r: 15, nodes: nodes, edges: edges,
    steps: [
      { show: all, hl: [], hn: {}, text: 'The Petersen graph: 10 vertices and 15 edges. The outer ring is O1 to O5, the inner star is I1 to I5, and five spokes join them. Every vertex has degree 3.' },
      { show: all, hl: trail5, hn: { O1: 'c1', I1: 'c2' }, text: '(i) Trail of length 5: O1, O5, O4, O3, I4, I1. The five edges are all different, so it is a trail. A trail may repeat vertices, but not edges.' },
      { show: all, hl: path9, hn: { O1: 'c1', I5: 'c2' }, text: '(ii) Path of length 9: O1, O5, O4, O3, O2, I2, I3, I4, I1, I5. All ten vertices are different, so it is a path.' },
      { show: all, hl: cyc5, hn: {}, text: '(iii) Cycle of length 5: the outer ring O1, O5, O4, O3, O2, back to O1.' },
      { show: all, hl: cyc6, hn: {}, text: 'Cycle of length 6: I1, I4, O3, O4, O5, O1, back to I1.' },
      { show: all, hl: cyc8, hn: {}, text: 'Cycle of length 8: I1, I4, O3, O4, I5, I2, O2, O1, back to I1.' },
      { show: all, hl: cyc9, hn: {}, text: 'Cycle of length 9: I1, I4, O3, O4, I5, I2, I3, O5, O1, back to I1. It leaves out only O2.' },
      { show: all, dotted: cut3, hl: [], hn: { O2: 'c2' }, text: '(iv) Cutset of size 3: the three edges at O2, O1O2, O2O3 and O2I2, shown dashed. Deleting them cuts O2 off.' },
      { show: keep3, hl: [], hn: { O2: 'c2' }, text: 'After deleting the three edges, O2 is alone and the graph is disconnected.' },
      { show: all, dotted: cut4, hl: [], hn: { O2: 'c2', I2: 'c2' }, text: 'Cutset of size 4: O1O2, O2O3, I2I3 and I2I5, shown dashed. Deleting them leaves O2 and I2 apart from the rest.' },
      { show: keep4, hl: [], hn: { O2: 'c2', I2: 'c2' }, text: 'After deleting them, O2 and I2 form a separate piece.' },
      { show: all, dotted: cut5, hl: [], hn: { O2: 'c2', I2: 'c2', I3: 'c2' }, text: 'Cutset of size 5: O1O2, O2O3, O5I3, I2I5 and I3I4, shown dashed. Deleting them leaves O2, I2 and I3 apart from the rest.' },
      { show: keep5, hl: [], hn: { O2: 'c2', I2: 'c2', I3: 'c2' }, text: 'After deleting them, O2, I2 and I3 form a separate piece. Each set disconnects the graph, and removing any one of its edges reconnects it.' }
    ] };
})();

/* ================= Exercise 1.32: connected simple cubic graphs on at most eight vertices ================= */
(function(){
window.VIZ_CONFIGS["ex132_1"] = {"kind": "graph", "label": "Cubic graph 1: K₄, the complete graph on four vertices", "w": 300, "h": 290, "r": 14, "nodes": [{"id": "v0", "x": 150, "y": 30, "label": "1"}, {"id": "v1", "x": 260, "y": 140, "label": "2"}, {"id": "v2", "x": 150, "y": 250, "label": "3"}, {"id": "v3", "x": 40, "y": 140, "label": "4"}], "edges": [{"id": "e0_1", "a": "v0", "b": "v1"}, {"id": "e0_2", "a": "v0", "b": "v2"}, {"id": "e0_3", "a": "v0", "b": "v3"}, {"id": "e1_2", "a": "v1", "b": "v2"}, {"id": "e1_3", "a": "v1", "b": "v3"}, {"id": "e2_3", "a": "v2", "b": "v3"}], "steps": [{"show": ["e0_1", "e0_2", "e0_3", "e1_2", "e1_3", "e2_3"], "hl": ["e0_1", "e0_2", "e0_3", "e1_2", "e1_3", "e2_3"], "hn": {}, "text": "Cubic graph 1 on 4 vertices: every vertex has degree 3. It is K₄, the complete graph on four vertices."}]};
window.VIZ_CONFIGS["ex132_2"] = {"kind": "graph", "label": "Cubic graph 2: the triangular prism", "w": 300, "h": 290, "r": 14, "nodes": [{"id": "v0", "x": 150, "y": 30, "label": "1"}, {"id": "v1", "x": 245, "y": 85, "label": "2"}, {"id": "v2", "x": 245, "y": 195, "label": "3"}, {"id": "v3", "x": 150, "y": 250, "label": "4"}, {"id": "v4", "x": 55, "y": 195, "label": "5"}, {"id": "v5", "x": 55, "y": 85, "label": "6"}], "edges": [{"id": "e0_1", "a": "v0", "b": "v1"}, {"id": "e0_2", "a": "v0", "b": "v2"}, {"id": "e0_5", "a": "v0", "b": "v5"}, {"id": "e1_2", "a": "v1", "b": "v2"}, {"id": "e1_4", "a": "v1", "b": "v4"}, {"id": "e2_3", "a": "v2", "b": "v3"}, {"id": "e3_4", "a": "v3", "b": "v4"}, {"id": "e3_5", "a": "v3", "b": "v5"}, {"id": "e4_5", "a": "v4", "b": "v5"}], "steps": [{"show": ["e0_1", "e0_2", "e0_5", "e1_2", "e1_4", "e2_3", "e3_4", "e3_5", "e4_5"], "hl": ["e0_1", "e0_2", "e0_5", "e1_2", "e1_4", "e2_3", "e3_4", "e3_5", "e4_5"], "hn": {}, "text": "Cubic graph 2 on 6 vertices: every vertex has degree 3. It is the triangular prism."}]};
window.VIZ_CONFIGS["ex132_3"] = {"kind": "graph", "label": "Cubic graph 3: K₃,₃, bipartite", "w": 300, "h": 290, "r": 14, "nodes": [{"id": "v0", "x": 150, "y": 30, "label": "1"}, {"id": "v1", "x": 245, "y": 85, "label": "2"}, {"id": "v2", "x": 245, "y": 195, "label": "3"}, {"id": "v3", "x": 150, "y": 250, "label": "4"}, {"id": "v4", "x": 55, "y": 195, "label": "5"}, {"id": "v5", "x": 55, "y": 85, "label": "6"}], "edges": [{"id": "e0_3", "a": "v0", "b": "v3"}, {"id": "e0_4", "a": "v0", "b": "v4"}, {"id": "e0_5", "a": "v0", "b": "v5"}, {"id": "e1_3", "a": "v1", "b": "v3"}, {"id": "e1_4", "a": "v1", "b": "v4"}, {"id": "e1_5", "a": "v1", "b": "v5"}, {"id": "e2_3", "a": "v2", "b": "v3"}, {"id": "e2_4", "a": "v2", "b": "v4"}, {"id": "e2_5", "a": "v2", "b": "v5"}], "steps": [{"show": ["e0_3", "e0_4", "e0_5", "e1_3", "e1_4", "e1_5", "e2_3", "e2_4", "e2_5"], "hl": ["e0_3", "e0_4", "e0_5", "e1_3", "e1_4", "e1_5", "e2_3", "e2_4", "e2_5"], "hn": {}, "text": "Cubic graph 3 on 6 vertices: every vertex has degree 3. It is K₃,₃, bipartite."}]};
window.VIZ_CONFIGS["ex132_4"] = {"kind": "graph", "label": "Cubic graph 4: an 8-vertex cubic graph with triangles", "w": 300, "h": 290, "r": 14, "nodes": [{"id": "v0", "x": 150, "y": 30, "label": "1"}, {"id": "v1", "x": 228, "y": 62, "label": "2"}, {"id": "v2", "x": 260, "y": 140, "label": "3"}, {"id": "v3", "x": 228, "y": 218, "label": "4"}, {"id": "v4", "x": 150, "y": 250, "label": "5"}, {"id": "v5", "x": 72, "y": 218, "label": "6"}, {"id": "v6", "x": 40, "y": 140, "label": "7"}, {"id": "v7", "x": 72, "y": 62, "label": "8"}], "edges": [{"id": "e0_3", "a": "v0", "b": "v3"}, {"id": "e0_5", "a": "v0", "b": "v5"}, {"id": "e0_6", "a": "v0", "b": "v6"}, {"id": "e1_2", "a": "v1", "b": "v2"}, {"id": "e1_4", "a": "v1", "b": "v4"}, {"id": "e1_7", "a": "v1", "b": "v7"}, {"id": "e2_4", "a": "v2", "b": "v4"}, {"id": "e2_6", "a": "v2", "b": "v6"}, {"id": "e3_6", "a": "v3", "b": "v6"}, {"id": "e3_7", "a": "v3", "b": "v7"}, {"id": "e4_5", "a": "v4", "b": "v5"}, {"id": "e5_7", "a": "v5", "b": "v7"}], "steps": [{"show": ["e0_3", "e0_5", "e0_6", "e1_2", "e1_4", "e1_7", "e2_4", "e2_6", "e3_6", "e3_7", "e4_5", "e5_7"], "hl": ["e0_3", "e0_5", "e0_6", "e1_2", "e1_4", "e1_7", "e2_4", "e2_6", "e3_6", "e3_7", "e4_5", "e5_7"], "hn": {}, "text": "Cubic graph 4 on 8 vertices: every vertex has degree 3. It is an 8-vertex cubic graph with triangles."}]};
window.VIZ_CONFIGS["ex132_5"] = {"kind": "graph", "label": "Cubic graph 5: the cube Q(3), bipartite and triangle-free", "w": 300, "h": 290, "r": 14, "nodes": [{"id": "v0", "x": 150, "y": 30, "label": "1"}, {"id": "v1", "x": 228, "y": 62, "label": "2"}, {"id": "v2", "x": 260, "y": 140, "label": "3"}, {"id": "v3", "x": 228, "y": 218, "label": "4"}, {"id": "v4", "x": 150, "y": 250, "label": "5"}, {"id": "v5", "x": 72, "y": 218, "label": "6"}, {"id": "v6", "x": 40, "y": 140, "label": "7"}, {"id": "v7", "x": 72, "y": 62, "label": "8"}], "edges": [{"id": "e0_1", "a": "v0", "b": "v1"}, {"id": "e0_5", "a": "v0", "b": "v5"}, {"id": "e0_7", "a": "v0", "b": "v7"}, {"id": "e1_3", "a": "v1", "b": "v3"}, {"id": "e1_6", "a": "v1", "b": "v6"}, {"id": "e2_4", "a": "v2", "b": "v4"}, {"id": "e2_5", "a": "v2", "b": "v5"}, {"id": "e2_7", "a": "v2", "b": "v7"}, {"id": "e3_4", "a": "v3", "b": "v4"}, {"id": "e3_7", "a": "v3", "b": "v7"}, {"id": "e4_6", "a": "v4", "b": "v6"}, {"id": "e5_6", "a": "v5", "b": "v6"}], "steps": [{"show": ["e0_1", "e0_5", "e0_7", "e1_3", "e1_6", "e2_4", "e2_5", "e2_7", "e3_4", "e3_7", "e4_6", "e5_6"], "hl": ["e0_1", "e0_5", "e0_7", "e1_3", "e1_6", "e2_4", "e2_5", "e2_7", "e3_4", "e3_7", "e4_6", "e5_6"], "hn": {}, "text": "Cubic graph 5 on 8 vertices: every vertex has degree 3. It is the cube Q(3), bipartite and triangle-free."}]};
window.VIZ_CONFIGS["ex132_6"] = {"kind": "graph", "label": "Cubic graph 6: an 8-vertex cubic graph with triangles", "w": 300, "h": 290, "r": 14, "nodes": [{"id": "v0", "x": 150, "y": 30, "label": "1"}, {"id": "v1", "x": 228, "y": 62, "label": "2"}, {"id": "v2", "x": 260, "y": 140, "label": "3"}, {"id": "v3", "x": 228, "y": 218, "label": "4"}, {"id": "v4", "x": 150, "y": 250, "label": "5"}, {"id": "v5", "x": 72, "y": 218, "label": "6"}, {"id": "v6", "x": 40, "y": 140, "label": "7"}, {"id": "v7", "x": 72, "y": 62, "label": "8"}], "edges": [{"id": "e0_2", "a": "v0", "b": "v2"}, {"id": "e0_5", "a": "v0", "b": "v5"}, {"id": "e0_6", "a": "v0", "b": "v6"}, {"id": "e1_3", "a": "v1", "b": "v3"}, {"id": "e1_4", "a": "v1", "b": "v4"}, {"id": "e1_7", "a": "v1", "b": "v7"}, {"id": "e2_3", "a": "v2", "b": "v3"}, {"id": "e2_5", "a": "v2", "b": "v5"}, {"id": "e3_7", "a": "v3", "b": "v7"}, {"id": "e4_6", "a": "v4", "b": "v6"}, {"id": "e4_7", "a": "v4", "b": "v7"}, {"id": "e5_6", "a": "v5", "b": "v6"}], "steps": [{"show": ["e0_2", "e0_5", "e0_6", "e1_3", "e1_4", "e1_7", "e2_3", "e2_5", "e3_7", "e4_6", "e4_7", "e5_6"], "hl": ["e0_2", "e0_5", "e0_6", "e1_3", "e1_4", "e1_7", "e2_3", "e2_5", "e3_7", "e4_6", "e4_7", "e5_6"], "hn": {}, "text": "Cubic graph 6 on 8 vertices: every vertex has degree 3. It is an 8-vertex cubic graph with triangles."}]};
window.VIZ_CONFIGS["ex132_7"] = {"kind": "graph", "label": "Cubic graph 7: the Wagner graph (8 vertices, triangle-free, not bipartite)", "w": 300, "h": 290, "r": 14, "nodes": [{"id": "v0", "x": 150, "y": 30, "label": "1"}, {"id": "v1", "x": 228, "y": 62, "label": "2"}, {"id": "v2", "x": 260, "y": 140, "label": "3"}, {"id": "v3", "x": 228, "y": 218, "label": "4"}, {"id": "v4", "x": 150, "y": 250, "label": "5"}, {"id": "v5", "x": 72, "y": 218, "label": "6"}, {"id": "v6", "x": 40, "y": 140, "label": "7"}, {"id": "v7", "x": 72, "y": 62, "label": "8"}], "edges": [{"id": "e0_1", "a": "v0", "b": "v1"}, {"id": "e0_3", "a": "v0", "b": "v3"}, {"id": "e0_5", "a": "v0", "b": "v5"}, {"id": "e1_2", "a": "v1", "b": "v2"}, {"id": "e1_6", "a": "v1", "b": "v6"}, {"id": "e2_4", "a": "v2", "b": "v4"}, {"id": "e2_5", "a": "v2", "b": "v5"}, {"id": "e3_4", "a": "v3", "b": "v4"}, {"id": "e3_6", "a": "v3", "b": "v6"}, {"id": "e4_7", "a": "v4", "b": "v7"}, {"id": "e5_7", "a": "v5", "b": "v7"}, {"id": "e6_7", "a": "v6", "b": "v7"}], "steps": [{"show": ["e0_1", "e0_3", "e0_5", "e1_2", "e1_6", "e2_4", "e2_5", "e3_4", "e3_6", "e4_7", "e5_7", "e6_7"], "hl": ["e0_1", "e0_3", "e0_5", "e1_2", "e1_6", "e2_4", "e2_5", "e3_4", "e3_6", "e4_7", "e5_7", "e6_7"], "hn": {}, "text": "Cubic graph 7 on 8 vertices: every vertex has degree 3. It is the Wagner graph (8 vertices, triangle-free, not bipartite)."}]};
window.VIZ_CONFIGS["ex132_8"] = {"kind": "graph", "label": "Cubic graph 8: an 8-vertex cubic graph with triangles", "w": 300, "h": 290, "r": 14, "nodes": [{"id": "v0", "x": 150, "y": 30, "label": "1"}, {"id": "v1", "x": 228, "y": 62, "label": "2"}, {"id": "v2", "x": 260, "y": 140, "label": "3"}, {"id": "v3", "x": 228, "y": 218, "label": "4"}, {"id": "v4", "x": 150, "y": 250, "label": "5"}, {"id": "v5", "x": 72, "y": 218, "label": "6"}, {"id": "v6", "x": 40, "y": 140, "label": "7"}, {"id": "v7", "x": 72, "y": 62, "label": "8"}], "edges": [{"id": "e0_3", "a": "v0", "b": "v3"}, {"id": "e0_5", "a": "v0", "b": "v5"}, {"id": "e0_7", "a": "v0", "b": "v7"}, {"id": "e1_2", "a": "v1", "b": "v2"}, {"id": "e1_4", "a": "v1", "b": "v4"}, {"id": "e1_5", "a": "v1", "b": "v5"}, {"id": "e2_3", "a": "v2", "b": "v3"}, {"id": "e2_6", "a": "v2", "b": "v6"}, {"id": "e3_7", "a": "v3", "b": "v7"}, {"id": "e4_6", "a": "v4", "b": "v6"}, {"id": "e4_7", "a": "v4", "b": "v7"}, {"id": "e5_6", "a": "v5", "b": "v6"}], "steps": [{"show": ["e0_3", "e0_5", "e0_7", "e1_2", "e1_4", "e1_5", "e2_3", "e2_6", "e3_7", "e4_6", "e4_7", "e5_6"], "hl": ["e0_3", "e0_5", "e0_7", "e1_2", "e1_4", "e1_5", "e2_3", "e2_6", "e3_7", "e4_6", "e4_7", "e5_6"], "hn": {}, "text": "Cubic graph 8 on 8 vertices: every vertex has degree 3. It is an 8-vertex cubic graph with triangles."}]};
})();

/* ================= Section 2, van Steen Q6: the party of handshakes ================= */
(function () {
  var pos = { A: [150, 40], B: [60, 130], C: [240, 130], D: [110, 230], E: [200, 230] };
  var nodes = Object.keys(pos).map(function (k) { return { id: k, x: pos[k][0], y: pos[k][1], label: k }; });
  var E = [['A','B'],['A','C'],['A','D'],['B','C'],['B','E']];
  var edges = E.map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var ids = edges.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['s2q6'] = { kind: 'graph', label: 'Five people and their handshakes', w: 320, h: 270, r: 16, nodes: nodes, edges: edges,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Five people, A to E, and no handshakes yet. Each person is a vertex and each handshake is an edge.' },
      { show: ids, hl: ids, hn: {}, text: 'Add the handshakes. Each handshake is an edge joining two people.' },
      { show: ids, hl: [], hn: { A: 'c1', B: 'c1' }, deg: ids, text: 'Degrees (number of handshakes): A 3, B 3, C 2, D 1, E 1. A and B both shook 3 hands, so two people have the same degree.' }
    ] };
})();

/* ================= Section 2, van Steen Q22 / Exercise 2.5: the triangle inequality ================= */
(function () {
  var pos = { u: [60, 60], x: [170, 30], v: [280, 60], y: [280, 170], w: [170, 200], z: [60, 170] };
  var nodes = Object.keys(pos).map(function (k) { return { id: k, x: pos[k][0], y: pos[k][1], label: k }; });
  var E = [['u','x'],['x','v'],['v','y'],['y','w'],['w','z'],['z','u']];
  var edges = E.map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var uv = ['ux', 'xv'], vw = ['vy', 'yw'], uw = ['wz', 'zu'];
  window.VIZ_CONFIGS['s2q22'] = { kind: 'graph', label: 'The triangle inequality for distances', w: 340, h: 240, r: 15, nodes: nodes, edges: edges,
    steps: [
      { show: uv, hl: uv, hn: { u: 'c1', v: 'c2' }, text: 'Take a shortest path from u to v. It has length d(u,v) = 2, via x.' },
      { show: uv.concat(vw), hl: vw, hn: { u: 'c1', v: 'c2', w: 'c2' }, text: 'Take a shortest path from v to w. It has length d(v,w) = 2, via y. Joining the two paths gives a walk from u to w of length 2 + 2 = 4.' },
      { show: uv.concat(vw, uw), hl: uw, hn: { u: 'c1', w: 'c2' }, text: 'The walk from u to w has length 4, but it is not always a path. The shortest path from u to w is u, z, w, of length d(u,w) = 2. So d(u,w) = 2 is at most 4 = d(u,v) + d(v,w).' }
    ] };
})();

/* ================= PP 6: twelve edges, six vertices of degree 3, a 9-vertex example ================= */
(function () {
  var pos = { a1: [150, 40], a2: [230, 80], a3: [230, 160], a4: [150, 200], a5: [70, 160], a6: [70, 80], b1: [255, 15], b2: [255, 235], b3: [15, 120] };
  var nodes = Object.keys(pos).map(function (k) { return { id: k, x: pos[k][0], y: pos[k][1], label: k }; });
  var cyc = [['a1','a2'],['a2','a3'],['a3','a4'],['a4','a5'],['a5','a6'],['a6','a1']];
  var bed = [['b1','a1'],['b1','a2'],['b2','a3'],['b2','a4'],['b3','a5'],['b3','a6']];
  var all = cyc.concat(bed).map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var cIds = cyc.map(function (p) { return p[0] + p[1]; });
  var allIds = all.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['s2pp6'] = { kind: 'graph', label: 'PP 6: a 9-vertex graph with 12 edges', w: 320, h: 260, r: 14, nodes: nodes, edges: all,
    steps: [
      { show: cIds, hl: cIds, hn: {}, text: 'Start with a 6-cycle a1 to a6. Each a vertex has degree 2 so far.' },
      { show: allIds, hl: allIds.filter(function (x) { return cIds.indexOf(x) < 0; }), hn: {}, text: 'Add b1 joined to a1 and a2, b2 joined to a3 and a4, and b3 joined to a5 and a6. Each a vertex now has degree 3, and each b vertex has degree 2.' },
      { show: allIds, hl: [], hn: {}, deg: allIds, text: 'Check: six vertices of degree 3, three of degree 2. The degree sum is 6 times 3 plus 3 times 2 = 24, which is twice the 12 edges.' }
    ] };
})();

/* ================= PP 8(c): join i and j when i + j > n, here n = 4 ================= */
(function () {
  var pos = { '1': [60, 60], '2': [60, 200], '3': [200, 200], '4': [200, 60] };
  var nodes = Object.keys(pos).map(function (k) { return { id: 'v' + k, x: pos[k][0], y: pos[k][1], label: k }; });
  var pairs = [['1','4'],['2','3'],['2','4'],['3','4']];
  var edges = pairs.map(function (p) { return { id: 'e' + p[0] + p[1], a: 'v' + p[0], b: 'v' + p[1] }; });
  var ids = edges.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['s2pp8c'] = { kind: 'graph', label: 'PP 8(c): n = 4, join i and j when i + j > 4', w: 280, h: 260, r: 16, nodes: nodes, edges: edges,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Four vertices labelled 1 to 4. Join i and j (i not equal to j) when i + j is greater than 4.' },
      { show: ids, hl: ids, hn: {}, text: 'The pairs with sum greater than 4 are 1+4 = 5, 2+3 = 5, 2+4 = 6 and 3+4 = 7. So the edges are 14, 23, 24 and 34. The pair 1+3 = 4 is not greater than 4, so 1 and 3 are not joined.' },
      { show: ids, hl: [], hn: { v2: 'c1', v3: 'c1' }, deg: ids, text: 'Degrees: vertex 1 has 1, vertices 2 and 3 have 2, and vertex 4 has 3. Only 2 and 3 have the same degree.' }
    ] };
})();

/* ================= PP 11(a): an isolated vertex with the most edges elsewhere (n = 5) ================= */
(function () {
  var nodes = [
    { id: 'v', x: 60, y: 140, label: 'v', sub: 'degree 0' },
    { id: 'a', x: 190, y: 50, label: 'a' }, { id: 'b', x: 320, y: 50, label: 'b' },
    { id: 'c', x: 320, y: 220, label: 'c' }, { id: 'd', x: 190, y: 220, label: 'd' }
  ];
  var pairs = [['a','b'],['a','c'],['a','d'],['b','c'],['b','d'],['c','d']];
  var edges = pairs.map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var ids = edges.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['pp11a'] = { kind: 'graph', label: 'PP 11(a): n = 5, vertex v of degree 0', w: 380, h: 270, r: 16, nodes: nodes, edges: edges,
    steps: [
      { show: [], hl: [], hn: { v: 'c2' }, text: 'Suppose v has degree 0, with n = 5. The other four vertices a, b, c, d can hold at most C(4, 2) = 6 edges between them.' },
      { show: ids, hl: ids, hn: { v: 'c2' }, text: 'Join every pair of a, b, c, d. This is the most edges they can have: 6 = C(4, 2). v is still isolated.' },
      { show: ids, hl: [], hn: { v: 'c2' }, text: 'Any further edge would have to end at v, which is impossible. So a graph with v of degree 0 has at most C(n-1, 2) edges, which contradicts m > C(n-1, 2). So no vertex has degree 0.' }
    ] };
})();

/* ================= PP 11(b): a disconnected graph splits into two parts ================= */
(function () {
  var nodes = [
    { id: 'a1', x: 60, y: 80, label: 'a1' }, { id: 'a2', x: 60, y: 190, label: 'a2' },
    { id: 'b1', x: 230, y: 40, label: 'b1' }, { id: 'b2', x: 330, y: 130, label: 'b2' }, { id: 'b3', x: 230, y: 220, label: 'b3' }
  ];
  var A = [['a1','a2']], B = [['b1','b2'],['b2','b3'],['b1','b3']];
  var eA = A.map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var eB = B.map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var idsA = eA.map(function (e) { return e.id; }), idsB = eB.map(function (e) { return e.id; });
  var all = idsA.concat(idsB);
  window.VIZ_CONFIGS['pp11b'] = { kind: 'graph', label: 'PP 11(b): a disconnected graph with parts of sizes 2 and 3', w: 400, h: 260, r: 16,
    nodes: nodes, edges: eA.concat(eB),
    steps: [
      { show: [], hl: [], hn: {}, text: 'The problem gives the assumption m > C(n-1, 2), and we suppose the graph is disconnected. Split the vertices into two parts: a = 2 vertices (a1, a2) and n - a = 3 vertices (b1, b2, b3). No edge joins the two parts.' },
      { show: all, hl: all, hn: {}, text: 'The most edges inside each part: C(2, 2) + C(3, 2) = 1 + 3 = 4 edges.' },
      { show: all, hl: [], hn: {}, text: 'Compare with a = 1: all 4 other vertices in one part give C(4, 2) = 6 edges. The sum is largest at the extremes a = 1 or a = n - 1, so it is at most C(n-1, 2). This contradicts the assumption m > C(n-1, 2) from the problem. So the graph is connected.' }
    ] };
})();

/* ================= PP 11(c): K(n-1) plus one isolated vertex is disconnected ================= */
(function () {
  var nodes = [
    { id: 'a', x: 190, y: 50, label: 'a' }, { id: 'b', x: 320, y: 50, label: 'b' },
    { id: 'c', x: 320, y: 220, label: 'c' }, { id: 'd', x: 190, y: 220, label: 'd' }, { id: 'v', x: 60, y: 140, label: 'v' }
  ];
  var pairs = [['a','b'],['a','c'],['a','d'],['b','c'],['b','d'],['c','d']];
  var edges = pairs.map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var ids = edges.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['pp11c'] = { kind: 'graph', label: 'PP 11(c): Kₙ₋₁ plus an isolated vertex, n = 5', w: 380, h: 270, r: 16, nodes: nodes, edges: edges,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Take n = 5. Start with the complete graph on n - 1 = 4 vertices a, b, c, d.' },
      { show: ids, hl: ids, hn: {}, text: 'K₄ has C(4, 2) = 6 edges, which is C(n-1, 2).' },
      { show: ids, hl: [], hn: { v: 'c1' }, text: 'Add one extra vertex v with no edges. The graph has 5 vertices and 6 edges, and it is disconnected: v is a component on its own. So the bound C(n-1, 2) is the best possible.' }
    ] };
})();

/* ================= PP 12: a triangle in G or in its complement (6 vertices) ================= */
(function () {
  var pos = { v: [90, 130], x: [200, 40], y: [200, 130], z: [200, 220], u: [310, 60], w: [310, 200] };
  var nodes = Object.keys(pos).map(function (k) { return { id: k, x: pos[k][0], y: pos[k][1], label: k }; });
  var caseA = [{ id: 'vx', a: 'v', b: 'x' }, { id: 'vy', a: 'v', b: 'y' }, { id: 'vz', a: 'v', b: 'z' }, { id: 'xy', a: 'x', b: 'y' }];
  var idsA = caseA.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['pp12a'] = { kind: 'graph', label: 'PP 12(a), case 1: two of x, y, z are joined in G', w: 380, h: 270, r: 16, nodes: nodes, edges: caseA,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Six vertices. Pick v. Its five other vertices are split into neighbours of v in G and neighbours of v in the complement. One group has at least 3 vertices: here x, y and z are neighbours of v in G.' },
      { show: ['vx', 'vy', 'vz'], hl: ['vx', 'vy', 'vz'], hn: { v: 'c1' }, text: 'v is joined in G to x, y and z.' },
      { show: idsA, hl: ['xy'], hn: { v: 'c1', x: 'c2', y: 'c2' }, text: 'Case 1: two of x, y, z are joined in G, here x and y. Then v, x, y is a triangle in G.' }
    ] };
  var caseB = [{ id: 'cxy', a: 'x', b: 'y' }, { id: 'cyz', a: 'y', b: 'z' }, { id: 'cxz', a: 'x', b: 'z' }];
  var gB = [{ id: 'vx', a: 'v', b: 'x' }, { id: 'vy', a: 'v', b: 'y' }, { id: 'vz', a: 'v', b: 'z' }];
  var idsB = caseB.map(function (e) { return e.id; }), gIdsB = gB.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['pp12a2'] = { kind: 'graph', label: 'PP 12(a), case 2: x, y, z pairwise not joined in G', w: 380, h: 270, r: 16,
    nodes: nodes, edges: gB.concat(caseB),
    steps: [
      { show: gIdsB, hl: gIdsB, hn: { v: 'c1' }, text: 'v is joined in G to x, y and z. Case 2: no two of x, y, z are joined in G.' },
      { show: gIdsB.concat(idsB), hl: idsB, hn: { x: 'c2', y: 'c2', z: 'c2' }, text: 'Then all three pairs xy, yz and xz are not joined in G, so they are joined in the complement. x, y and z form a triangle in the complement.' }
    ] };
})();

/* ================= PP 12(b): C(5) and its complement have no triangle ================= */
(function () {
  var P = { '1': [150, 30], '2': [260, 110], '3': [220, 220], '4': [80, 220], '5': [40, 110] };
  var Q = { '1': [390, 30], '2': [500, 110], '3': [460, 220], '4': [320, 220], '5': [280, 110] };
  var nodes = [];
  Object.keys(P).forEach(function (k) { nodes.push({ id: 'p' + k, x: P[k][0], y: P[k][1], label: k }); });
  Object.keys(Q).forEach(function (k) { nodes.push({ id: 'q' + k, x: Q[k][0], y: Q[k][1], label: k }); });
  var G = [['1','2'],['2','3'],['3','4'],['4','5'],['5','1']];
  var C = [['1','3'],['3','5'],['5','2'],['2','4'],['4','1']];
  var gE = G.map(function (p) { return { id: 'G' + p[0] + p[1], a: 'p' + p[0], b: 'p' + p[1] }; });
  var cE = C.map(function (p) { return { id: 'C' + p[0] + p[1], a: 'q' + p[0], b: 'q' + p[1] }; });
  var gI = gE.map(function (e) { return e.id; }), cI = cE.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['pp12b'] = { kind: 'graph', label: 'PP 12(b): C₅ and its complement', w: 560, h: 260, r: 15, nodes: nodes, edges: gE.concat(cE),
    steps: [
      { show: gI, hl: gI, hn: {}, text: 'Left: the 5-cycle C₅. Going round the cycle, every triangle would need three vertices pairwise joined. No three vertices of C₅ are pairwise joined, so C₅ has no triangle.' },
      { show: gI.concat(cI), hl: cI, hn: {}, text: 'Right: the complement of C₅ is also a 5-cycle (1, 3, 5, 2, 4). It also has no triangle. So neither G nor its complement has a triangle: 5 vertices are not enough.' }
    ] };
})();

/* ================= PP 13(a): a longest path, its end's neighbours, and the cycle they close ================= */
(function () {
  var pos = { x0: [40, 130], x1: [110, 50], x2: [200, 50], x3: [270, 130], x4: [200, 210], x5: [110, 210] };
  var nodes = Object.keys(pos).map(function (k) { return { id: k, x: pos[k][0], y: pos[k][1], label: k }; });
  var P = [['x0','x1'],['x1','x2'],['x2','x3'],['x3','x4'],['x4','x5']];
  var N = [['x0','x3'],['x0','x5']];
  var pe = P.map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var ne = N.map(function (p) { return { id: p[0] + p[1], a: p[0], b: p[1] }; });
  var pI = pe.map(function (e) { return e.id; }), nI = ne.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['pp13a'] = { kind: 'graph', label: 'PP 13(a): a longest path and a cycle', w: 320, h: 260, r: 15, nodes: nodes, edges: pe.concat(ne),
    steps: [
      { show: pI, hl: pI, hn: { x0: 'c1', x5: 'c2' }, text: 'Take a longest path P = x0, x1, x2, x3, x4, x5. It has length 5.' },
      { show: pI.concat(nI), hl: nI, hn: { x0: 'c1' }, text: 'Every neighbour of x0 lies on P. Otherwise P could be made longer. Here x0 has neighbours x1, x3 and x5, all on P.' },
      { show: pI.concat(nI), hl: ['x0x5'], hn: { x0: 'c1', x5: 'c2' }, text: 'Let xj be the farthest neighbour of x0 on P, here x5 with j = 5. The vertices x0, x1, ..., x5 joined back to x0 form a cycle of length j + 1 = 6.' }
    ] };
})();

/* ================= PP 13(b): K(delta+1) with delta = 3: a path of length 3 and a cycle of length 4 ================= */
(function () {
  var pos = { '1': [70, 40], '2': [250, 40], '3': [250, 200], '4': [70, 200] };
  var nodes = Object.keys(pos).map(function (k) { return { id: 'k' + k, x: pos[k][0], y: pos[k][1], label: k }; });
  var K = [['1','2'],['1','3'],['1','4'],['2','3'],['2','4'],['3','4']];
  var ke = K.map(function (p) { return { id: 'k' + p[0] + p[1], a: 'k' + p[0], b: 'k' + p[1] }; });
  var path = ['k12', 'k23', 'k34'], cyc = ['k12', 'k23', 'k34', 'k14'];
  var all = ke.map(function (e) { return e.id; });
  window.VIZ_CONFIGS['pp13b'] = { kind: 'graph', label: 'PP 13(b): K₄, delta = 3', w: 320, h: 250, r: 16, nodes: nodes, edges: ke,
    steps: [
      { show: all, hl: [], hn: {}, text: 'K₄: every vertex has degree delta = 3. There are 4 vertices.' },
      { show: all, hl: path, hn: { k1: 'c1', k4: 'c2' }, text: 'A path through all 4 vertices: 1, 2, 3, 4. Its length is 3 = delta. So the path bound is reached.' },
      { show: all, hl: cyc, hn: {}, text: 'A cycle through all 4 vertices: 1, 2, 3, 4, back to 1. Its length is 4 = delta + 1. So the cycle bound is reached.' }
    ] };
})();

/* ================= PP 13(c): the path result without delta at least 2 ================= */
(function () {
  var nodes = [{ id: 'a', x: 50, y: 120, label: 'a' }, { id: 'b', x: 160, y: 60, label: 'b' }, { id: 'c', x: 270, y: 120, label: 'c' }];
  var E = [{ id: 'ab', a: 'a', b: 'b' }, { id: 'bc', a: 'b', b: 'c' }];
  var all = ['ab', 'bc'];
  window.VIZ_CONFIGS['pp13c'] = { kind: 'graph', label: 'PP 13(c): a path on 3 vertices', w: 320, h: 200, r: 16, nodes: nodes, edges: E,
    steps: [
      { show: all, hl: all, hn: {}, text: 'A path on 3 vertices. Its minimum degree is 1 (the two ends). The longest path has length 2, which is at least delta = 1, so the path result still holds.' },
      { show: all, hl: [], hn: {}, text: 'But there is no cycle at all. So the cycle result fails when delta is 1: a cycle of length at least delta + 1 = 2 does not exist.' }
    ] };
})();


/* ================= Chapter 2 exercises 2.44 and 2.45: figures ================= */
(function () {
  var C = window.VIZ_CONFIGS;

  // Exercise 2.44: K(3,3), the triangle-free graph on 6 vertices with 9 edges
  var lp = { a1: [60, 40], a2: [60, 120], a3: [60, 200], b1: [320, 40], b2: [320, 120], b3: [320, 200] };
  var ln = Object.keys(lp).map(function (k) { return { id: k, x: lp[k][0], y: lp[k][1], label: k.toUpperCase() }; });
  var le = [];
  ['a1','a2','a3'].forEach(function (a) { ['b1','b2','b3'].forEach(function (b) { le.push({ id: a + b, a: a, b: b }); }); });
  var allK = le.map(function (e) { return e.id; });
  var restK = ['a2b2','a2b3','a3b2','a3b3'];
  C['ch2turan'] = { kind: 'graph', label: 'K₃,₃: triangle-free, 9 edges', w: 380, h: 240, r: 16, nodes: ln, edges: le,
    steps: [
      { show: allK, hl: [], hn: {}, text: 'Six vertices in two groups of three. Every edge goes from one group to the other, so there is no triangle. It has 9 edges.' },
      { show: allK, hl: ['a1b1'], hn: { a1: 'c1', b1: 'c2' }, text: 'Pick one edge. Call its ends u (A1) and v (B1).' },
      { show: allK, hl: ['a1b1', 'a1b2', 'a1b3', 'a2b1', 'a3b1'], hn: { a1: 'c1', b1: 'c2' }, text: 'Each of the other 4 vertices has one edge to u or v. With the edge uv, we lose 4 + 1 = 5 edges.' },
      { show: restK, hl: [], hn: {}, text: 'Delete u and v. The 4 vertices left have 4 edges, and that is the most they can have: 2 x 2 = 4.' },
      { show: allK, hl: [], hn: {}, text: 'Add them: 4 left + 5 lost = 9 = 3 x 3. So 9 is the most for 6 vertices.' }
    ] };

})();

/* ================= My doubts, Chapter 1: Havel-Hakimi step 3 ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  var hp = { A: [60, 120], B: [200, 40], C: [200, 200], D: [340, 120] };
  var hn = Object.keys(hp).map(function (k) { return { id: k, x: hp[k][0], y: hp[k][1], label: k }; });
  var he = [{ id: 'AB', a: 'A', b: 'B' }, { id: 'AC', a: 'A', b: 'C' }];
  C['doubt-hh-zero'] = { kind: 'graph', label: 'The list 2, 1, 1, 0: step 3', w: 380, h: 240, r: 16, nodes: hn, edges: he,
    steps: [
      { show: [], hl: [], hn: {}, text: 'The list is 2, 1, 1, 0. Read it as: A needs 2, B needs 1, C needs 1, D needs 0.' },
      { show: ['AB', 'AC'], hl: ['AB', 'AC'], hn: { A: 'c1', B: 'c2', C: 'c2' }, text: 'Remove the 2 (A). Take 1 from the next two numbers only: B and C. A joins B and C.' },
      { show: ['AB', 'AC'], hl: [], hn: { D: 'c1' }, text: 'Now B and C need 0. The list is 0, 0, 0. D was never reached, so its 0 stays.' }
    ] };
})();

/* ================= Chapter 1: labelled graphs, pairs and two choices per pair ================= */
(function () {
  var C = window.VIZ_CONFIGS;
  var pp = { '1': [200, 40], '2': [80, 200], '3': [320, 200] };
  var pn = Object.keys(pp).map(function (k) { return { id: 'p' + k, x: pp[k][0], y: pp[k][1], label: k }; });
  var pe = [{ id: 'e12', a: 'p1', b: 'p2' }, { id: 'e13', a: 'p1', b: 'p3' }, { id: 'e23', a: 'p2', b: 'p3' }];
  function pattern(n, joined) {
    return { show: joined, hl: joined, hn: {}, text: 'Pattern ' + n + ' of 8. ' + (joined.length === 0 ? 'No pair is joined.' : 'Joined pairs: ' + joined.map(function (e) { return e.slice(1); }).join(', ') + '. The other pairs are not joined.') };
  }
  C['th-count-pairs'] = { kind: 'graph', label: 'Three vertices: three pairs, two choices each', w: 380, h: 240, r: 16, nodes: pn, edges: pe,
    steps: [
      { show: [], hl: [], hn: {}, text: 'Three vertices 1, 2, 3. There are 3 pairs: 12, 13 and 23. Each pair is joined or not joined, so each pair has 2 choices.' },
      pattern(1, []),
      pattern(2, ['e12']),
      pattern(3, ['e13']),
      pattern(4, ['e23']),
      pattern(5, ['e12', 'e13']),
      pattern(6, ['e12', 'e23']),
      pattern(7, ['e13', 'e23']),
      pattern(8, ['e12', 'e13', 'e23']),
      { show: pe.map(function (e) { return e.id; }), hl: [], hn: {}, text: 'Each of the 3 pairs has 2 choices, so the total is 2 x 2 x 2 = 8 labelled graphs. In general, n vertices give C(n,2) pairs, so 2 to the power C(n,2) labelled graphs.' }
    ] };
})();

/* ================= Chapter 2 theory (classes to date): Theorems 2.2, 2.4, 2.13, 2.14, 2.15; Corollary 2.3; applications of Section 2.4 ================= */
(function () {
  var C = window.VIZ_CONFIGS;

  // Theorem 2.2: 7 vertices, 2 components, 8 edges. Delete cycle edges until a forest remains.
  var t2p = { '1': [50, 40], '2': [170, 40], '3': [170, 140], '4': [50, 140], '5': [250, 60], '6': [320, 120], '7': [250, 190] };
  var t2n = Object.keys(t2p).map(function (k) { return { id: 'p' + k, x: t2p[k][0], y: t2p[k][1], label: k }; });
  var t2e = [['1','2'],['1','3'],['1','4'],['2','3'],['2','4'],['3','4'],['5','6'],['6','7']].map(function (p) { return { id: 'e' + p[0] + p[1], a: 'p' + p[0], b: 'p' + p[1] }; });
  var t2all = t2e.map(function (e) { return e.id; });
  C['th22'] = { kind: 'graph', label: 'Theorem 2.2: n - k <= m', w: 380, h: 240, r: 16, nodes: t2n, edges: t2e,
    steps: [
      { show: t2all, hl: [], hn: {}, text: 'n = 7 vertices and k = 2 components: K₄ on {1,2,3,4} and the path 5-6-7. m = 8 edges. The bounds are n - k = 5 and (n-k)(n-k+1)/2 = 15, so 5 <= 8 <= 15.' },
      { show: t2all, hl: ['e24'], hn: { p2: 'c2', p4: 'c2' }, text: 'Lower bound: if G has a cycle, delete an edge on it. Edge 24 lies on the cycle 2-3-4-2. Deleting it keeps the same 2 components and lowers m by 1.' },
      { show: t2all.filter(function (x) { return x !== 'e24'; }), hl: ['e13'], hn: { p1: 'c2', p3: 'c2' }, text: 'Delete 13 next. It lies on the cycle 1-2-3-1. Still 2 components.' },
      { show: t2all.filter(function (x) { return x !== 'e24' && x !== 'e13'; }), hl: ['e14'], hn: { p1: 'c2', p4: 'c2' }, text: 'Delete 14. It lies on the cycle 1-2-3-4-1. Now the K₄ part is the path 1-2-3-4: no cycles left, and m = 5 = n - k.' },
      { show: ['e12','e23','e34','e56','e67'], hl: [], hn: {}, text: 'The graph is now a forest with 2 components. Each tree with n_i vertices has n_i - 1 edges, so m = (4 - 1) + (3 - 1) = 5 = 7 - 2. This proves m >= n - k. For the upper bound, a component with n_i vertices has at most n_i(n_i - 1)/2 edges.' }
    ] };

  // Corollary 2.3: 4 vertices, more than (4-1)(4-2)/2 = 3 edges forces connectivity.
  var c3p = { '1': [60, 40], '2': [320, 40], '3': [320, 180], '4': [60, 180] };
  var c3n = Object.keys(c3p).map(function (k) { return { id: 'q' + k, x: c3p[k][0], y: c3p[k][1], label: k }; });
  var c3e = [['1','2'],['1','3'],['1','4'],['2','3'],['3','4']].map(function (p) { return { id: 'f' + p[0] + p[1], a: 'q' + p[0], b: 'q' + p[1] }; });
  var c3all = c3e.map(function (e) { return e.id; });
  C['cor23'] = { kind: 'graph', label: 'Corollary 2.3: more than 3 edges on 4 vertices', w: 380, h: 240, r: 16, nodes: c3n, edges: c3e,
    steps: [
      { show: c3all, hl: [], hn: {}, text: 'n = 4. The bound (1/2)(n-1)(n-2) = 3. This graph has 5 edges, and 5 > 3.' },
      { show: c3all, hl: [], hn: { q1: 'c1', q2: 'c1', q3: 'c1', q4: 'c1' }, text: 'Corollary 2.3: every such graph is connected. Vertex 4 is joined to 1 and 3, so every vertex can be reached from every other.' },
      { show: ['f12','f13','f23'], hl: [], hn: { q4: 'c2' }, text: 'Why it must be so: the most edges a disconnected graph on 4 vertices can have is 3 (a triangle with one vertex left alone). Any graph with 4 edges or more is connected.' }
    ] };

  // Theorem 2.4 (Menger, k = 2): two paths from 1 to 3 that share no edge.
  var m4p = { '1': [200, 30], '2': [330, 110], '3': [200, 190], '4': [70, 110] };
  var m4n = Object.keys(m4p).map(function (k) { return { id: 'r' + k, x: m4p[k][0], y: m4p[k][1], label: k }; });
  var m4e = [['1','2'],['2','3'],['3','4'],['4','1']].map(function (p) { return { id: 'g' + p[0] + p[1], a: 'r' + p[0], b: 'r' + p[1] }; });
  C['th24'] = { kind: 'graph', label: 'Theorem 2.4: two edge-disjoint paths', w: 380, h: 240, r: 16, nodes: m4n, edges: m4e,
    steps: [
      { show: ['g12','g23','g34','g41'], hl: [], hn: {}, text: 'A 4-cycle. Take the two vertices 1 and 3. We want two paths between them with no edge in common.' },
      { show: ['g12','g23','g34','g41'], hl: ['g12','g23'], hn: { r1: 'c1', r3: 'c1' }, text: 'Path 1: 1-2-3, using the edges 12 and 23.' },
      { show: ['g12','g23','g34','g41'], hl: ['g41','g34'], hn: { r1: 'c2', r3: 'c2' }, text: 'Path 2: 1-4-3, using the edges 41 and 34. The two paths share no edge, so by Theorem 2.4 (k = 2) the graph is 2-edge-connected.' }
    ] };

  // Theorem 2.13: a strongly connected digraph is Eulerian iff in-degree = out-degree at each vertex.
  var d13p = { a: [200, 40], b: [330, 180], c: [70, 180] };
  var d13n = Object.keys(d13p).map(function (k) { return { id: 'd' + k, x: d13p[k][0], y: d13p[k][1], label: k }; });
  var d13e = [['a','b'],['b','c'],['c','a']].map(function (p) { return { id: 'h' + p[0] + p[1], a: 'd' + p[0], b: 'd' + p[1], dir: true }; });
  C['th213'] = { kind: 'graph', label: 'Theorem 2.13: directed cycle', w: 380, h: 240, r: 16, nodes: d13n, edges: d13e,
    steps: [
      { show: ['hab','hbc','hca'], hl: [], hn: {}, text: 'A digraph with arcs a to b, b to c, c to a. It is strongly connected: every vertex can reach every other.' },
      { show: ['hab','hbc','hca'], hl: ['hab','hbc','hca'], hn: { da: 'c1', db: 'c1', dc: 'c1' }, text: 'Each vertex has in-degree 1 and out-degree 1. So the condition of Theorem 2.13 holds, and the digraph is Eulerian: a -> b -> c -> a uses every arc once.' }
    ] };

  // Theorems 2.14 and 2.15: infinite connected graph (two-way path) with a triangle H at v0
  var i14p = { 'v-2': [40, 120], 'v-1': [120, 120], 'v0': [200, 120], 'v1': [280, 120], 'v2': [360, 120], 't1': [250, 220], 't2': [150, 220] };
  var i14n = Object.keys(i14p).map(function (k) { return { id: 'i' + k.replace('-', 'm'), x: i14p[k][0], y: i14p[k][1], label: k }; });
  var i14e = [['v-2','v-1'],['v-1','v0'],['v0','v1'],['v1','v2']].map(function (p) { return { id: 'j' + p[0].replace('-', 'm') + p[1].replace('-', 'm'), a: 'i' + p[0].replace('-', 'm'), b: 'i' + p[1].replace('-', 'm') }; });
  var i14tri = [{ id: 'kA', a: 'iv0', b: 'it1' }, { id: 'kB', a: 'it1', b: 'it2' }, { id: 'kC', a: 'it2', b: 'iv0' }];
  var i14path = i14e.map(function (e) { return e.id; });
  var i14triIds = i14tri.map(function (e) { return e.id; });
  var i14all = i14path.concat(i14triIds);
  C['th214'] = { kind: 'graph', label: 'Theorems 2.14 and 2.15: an infinite Eulerian graph', w: 400, h: 280, r: 16, nodes: i14n, edges: i14e.concat(i14tri),
    steps: [
      { show: i14all, hl: [], hn: {}, text: 'An infinite two-way path with a triangle attached at v0. Drawn as a finite piece: the path continues forever on both sides. Condition (i): every vertex has even degree. The path vertices have degree 2, v0 has degree 4, and t1 and t2 have degree 2.' },
      { show: i14all.filter(function (x) { return x !== 'jv0v1'; }), hl: ['jv0v1'], hn: { iv0: 'c2', iv1: 'c2' }, text: 'Condition (ii): delete a finite set H, here the edge v0 v1. What is left has two infinite pieces, the left part and the right part. So at most two infinite components.' },
      { show: i14path, hl: i14triIds, hn: { iv0: 'c1', it1: 'c1', it2: 'c1' }, text: 'Condition (iii): take H to be the triangle v0, t1, t2. Every vertex of H has even degree. Delete the triangle: the path is left, one infinite component. So exactly one infinite component.' },
      { show: i14all, hl: [], hn: {}, text: 'Theorem 2.15: a connected countable graph is Eulerian exactly when conditions (i), (ii) and (iii) hold. All three hold here, so the graph is Eulerian.' }
    ] };

  // Section 2.4: shortest path labelling (Dijkstra style). Weighted graph, A to F.
  var sp = { A: [50, 120], B: [140, 40], C: [140, 200], D: [240, 40], E: [240, 200], F: [330, 120] };
  var spn = Object.keys(sp).map(function (k) { return { id: 'z' + k, x: sp[k][0], y: sp[k][1], label: k }; });
  var spe = [['A','B',4],['A','C',2],['B','C',1],['B','D',5],['C','D',8],['C','E',10],['D','E',2],['D','F',6],['E','F',2]].map(function (p) { return { id: 's' + p[0] + p[1], a: 'z' + p[0], b: 'z' + p[1], label: String(p[2]) }; });
  var spall = spe.map(function (e) { return e.id; });
  C['sp1'] = { kind: 'graph', label: 'Shortest path: labelling from A', w: 380, h: 240, r: 16, nodes: spn, edges: spe,
    steps: [
      { show: spall, hl: [], hn: { zA: 'c1' }, text: 'Weighted graph. Give A the permanent label 0. Its neighbours get temporary labels: B = 4, C = 2.' },
      { show: spall, hl: ['sAC'], hn: { zA: 'c1', zC: 'c1' }, text: 'The smallest temporary label is C = 2. Make C permanent. From C: B can improve to 2 + 1 = 3, D to 2 + 8 = 10, E to 2 + 10 = 12.' },
      { show: spall, hl: ['sBC'], hn: { zB: 'c1', zC: 'c1' }, text: 'The smallest temporary label is now B = 3. Make B permanent. From B: D can improve to 3 + 5 = 8.' },
      { show: spall, hl: ['sBD'], hn: { zD: 'c1' }, text: 'Make D permanent with label 8. From D: E can improve to 8 + 2 = 10, and F gets 8 + 6 = 14.' },
      { show: spall, hl: ['sDE','sEF'], hn: { zE: 'c1', zF: 'c1' }, text: 'Make E permanent with label 10. From E: F improves to 10 + 2 = 12. Make F permanent: the shortest path length from A to F is 12.' },
      { show: ['sAC','sBC','sBD','sDE','sEF'], hl: ['sAC','sBC','sBD','sDE','sEF'], hn: { zA: 'c2', zF: 'c2' }, text: 'Trace back from F using the labels: A-C (2), C-B (1), B-D (5), D-E (2), E-F (2). Total 2 + 1 + 5 + 2 + 2 = 12.' }
    ] };

  // Section 2.4: critical path, step by step. Arcs are tasks, numbers are days, dots are events.
  var cp = { S: [40, 120], a: [130, 40], b: [130, 200], d: [230, 40], c: [230, 200], T: [330, 120] };
  var cpn = Object.keys(cp).map(function (k) { return { id: 'y' + k, x: cp[k][0], y: cp[k][1], label: k }; });
  var cpe = [['S','a',3],['S','b',2],['a','c',4],['b','c',6],['a','d',2],['c','T',3],['d','T',5]].map(function (p) { return { id: 'k' + p[0] + p[1], a: 'y' + p[0], b: 'y' + p[1], label: String(p[2]), dir: true }; });
  var cpall = cpe.map(function (e) { return e.id; });
  var early = { yS: 'day 0', ya: 'day 3', yb: 'day 2', yd: 'day 5', yc: 'day 8', yT: 'day 11' };
  var late = { yT: 'by 11', yc: 'by 8', yd: 'by 6', yb: 'by 2', ya: 'by 4', yS: 'by 0' };
  function withTags(keys, src) { var t = {}; keys.forEach(function (k) { t[k] = src[k]; }); return t; }
  C['cp1'] = { kind: 'graph', label: 'Critical path, step by step', w: 380, h: 240, r: 16, nodes: cpn, edges: cpe,
    steps: [
      { show: cpall, hl: [], hn: { yS: 'c1' }, tag: {}, text: 'Read the network. Each arrow is a task, and the number is the days it takes. S is the start. T is the end. Question: how many days does the whole job take?' },
      { show: cpall, hl: ['kSa'], hn: { yS: 'c1', ya: 'c1' }, tag: withTags(['yS', 'ya'], early), text: 'Step 1, earliest days. S is day 0. The task S to a takes 3 days, so a is ready on day 0 + 3 = 3.' },
      { show: cpall, hl: ['kSb'], hn: { yS: 'c1', yb: 'c1' }, tag: withTags(['yS', 'ya', 'yb'], early), text: 'The task S to b takes 2 days, so b is ready on day 2.' },
      { show: cpall, hl: ['kad'], hn: { ya: 'c1', yd: 'c1' }, tag: withTags(['yS', 'ya', 'yb', 'yd'], early), text: 'The task a to d takes 2 days, so d is ready on day 3 + 2 = 5.' },
      { show: cpall, hl: ['kac', 'kbc'], hn: { yc: 'c1' }, tag: withTags(['yS', 'ya', 'yb', 'yd', 'yc'], early), text: 'Two tasks arrive at c. From a: 3 + 4 = 7. From b: 2 + 6 = 8. c must wait for both, so take the larger: day 8.' },
      { show: cpall, hl: ['kcT', 'kdT'], hn: { yT: 'c1' }, tag: early, text: 'Two tasks arrive at T. From c: 8 + 3 = 11. From d: 5 + 5 = 10. Take the larger: the whole job takes 11 days.' },
      { show: cpall, hl: ['kcT'], hn: { yT: 'c1', yc: 'c1' }, tag: withTags(['yT', 'yc'], late), text: 'Step 2, latest days, from right to left. T must finish by day 11. The task c to T takes 3 days, so c must be done by 11 - 3 = 8.' },
      { show: cpall, hl: ['kdT'], hn: { yT: 'c1', yd: 'c1' }, tag: withTags(['yT', 'yc', 'yd'], late), text: 'The task d to T takes 5 days, so d must be done by 11 - 5 = 6.' },
      { show: cpall, hl: ['kbc'], hn: { yc: 'c1', yb: 'c1' }, tag: withTags(['yT', 'yc', 'yd', 'yb'], late), text: 'The task b to c takes 6 days, so b must be done by 8 - 6 = 2.' },
      { show: cpall, hl: ['kac', 'kad'], hn: { ya: 'c1' }, tag: withTags(['yT', 'yc', 'yd', 'yb', 'ya'], late), text: 'Two tasks leave a. To c: 8 - 4 = 4. To d: 6 - 2 = 4. Take the smaller: a must be done by day 4.' },
      { show: cpall, hl: ['kSa', 'kSb'], hn: { yS: 'c1' }, tag: late, text: 'Two tasks leave S. To a: 4 - 3 = 1. To b: 2 - 2 = 0. Take the smaller: S must start by day 0.' },
      { show: cpall, hl: ['kSb', 'kbc', 'kcT'], hn: { yS: 'c2', yb: 'c2', yc: 'c2', yT: 'c2' }, tag: {}, text: 'Step 3, critical path. Slack 0 means no room to wait. S, b, c and T have slack 0. The chain S to b to c to T is the critical path: 2 + 6 + 3 = 11 days. Any delay on these tasks delays the whole job.' },
      { show: cpall, hl: ['kSa', 'kad'], hn: { ya: 'c1', yd: 'c1' }, tag: {}, text: 'Tasks a and d have slack 1 each. Each can be 1 day late without making the job longer.' }
    ] };

  // Section 2.4: travelling salesman on 4 cities. Check all three tours through A.
  var tp = { A: [60, 40], B: [320, 40], C: [320, 200], D: [60, 200] };
  var tn = Object.keys(tp).map(function (k) { return { id: 'u' + k, x: tp[k][0], y: tp[k][1], label: k }; });
  var te = [['A','B',2,'ab'],['B','C',3,'bc'],['C','D',4,'cd'],['D','A',5,'da'],['A','C',6,'ac'],['B','D',7,'bd']].map(function (p) { return { id: p[3], a: 'u' + p[0], b: 'u' + p[1], label: String(p[2]) }; });
  var tall = te.map(function (e) { return e.id; });
  C['tsp1'] = { kind: 'graph', label: 'Travelling salesman: four cities', w: 380, h: 240, r: 16, nodes: tn, edges: te,
    steps: [
      { show: tall, hl: [], hn: {}, text: 'Four cities with distances on the edges. A tour visits every city once and returns to the start. Here there are three tours that start at A.' },
      { show: tall, hl: ['ab','bc','cd','da'], hn: { uA: 'c1' }, text: 'Tour A-B-C-D-A: 2 + 3 + 4 + 5 = 14.' },
      { show: tall, hl: ['ab','bd','cd','ac'], hn: { uA: 'c2' }, text: 'Tour A-B-D-C-A: 2 + 7 + 4 + 6 = 19.' },
      { show: tall, hl: ['ac','bc','bd','da'], hn: { uA: 'c2' }, text: 'Tour A-C-B-D-A: 6 + 3 + 7 + 5 = 21. The shortest tour has length 14. With many cities, checking every tour takes too long, so heuristics are used.' }
    ] };

  // Exercise PP 20 (Mantel): K(2,3), triangle-free, 5 vertices, 6 = floor(25/4) edges.
  var mp = { u1: [60, 90], u2: [60, 190], w1: [320, 40], w2: [320, 140], w3: [320, 240] };
  var mn = Object.keys(mp).map(function (k) { return { id: 'm' + k, x: mp[k][0], y: mp[k][1], label: k }; });
  var me = [];
  ['u1','u2'].forEach(function (a) { ['w1','w2','w3'].forEach(function (b) { me.push({ id: 'n' + a + b, a: 'm' + a, b: 'm' + b }); }); });
  var mall = me.map(function (e) { return e.id; });
  C['pp20'] = { kind: 'graph', label: 'Mantel: K₂,₃ has 6 edges', w: 380, h: 280, r: 16, nodes: mn, edges: me,
    steps: [
      { show: mall, hl: [], hn: {}, text: 'K₂,₃: 5 vertices, no triangle. It has 2 x 3 = 6 edges, which equals floor(5^2/4) = 6. So the bound of Problem 20 is reached.' }
    ] };

  // PP 49: two triangles sharing a vertex (a bowtie). Every edge lies in exactly one cycle.
  var bp = { v: [200, 120], a: [110, 50], b: [110, 190], c: [290, 50], d: [290, 190] };
  var bn = Object.keys(bp).map(function (k) { return { id: 'o' + k, x: bp[k][0], y: bp[k][1], label: k }; });
  var be = [['v','a'],['a','b'],['b','v'],['v','c'],['c','d'],['d','v']].map(function (p) { return { id: 'q' + p[0] + p[1], a: 'o' + p[0], b: 'o' + p[1] }; });
  var ball = be.map(function (e) { return e.id; });
  C['pp49'] = { kind: 'graph', label: 'Two triangles sharing v', w: 380, h: 260, r: 16, nodes: bn, edges: be,
    steps: [
      { show: ball, hl: ['qva','qab','qbv'], hn: { ov: 'c1' }, text: 'Triangle v-a-b: it uses 2 of the edges at v.' },
      { show: ball, hl: ['qvc','qcd','qdv'], hn: { ov: 'c2' }, text: 'Triangle v-c-d: it uses the other 2 edges at v. deg(v) = 4 is even. Every other vertex lies on one triangle, so it has degree 2.' }
    ] };
})();

/* ================= Exercise 2.31(i): bipartite graph with odd vertex count is non-Hamiltonian ================= */
(function () {
  window.VIZ_CONFIGS['ch231'] = {"kind": "graph", "label": "Exercise 2.31(i): bipartite graph with an odd number of vertices", "w": 360, "h": 340, "r": 15, "nodes": [{"id": "a1", "x": 80, "y": 100, "label": "a1"}, {"id": "a2", "x": 80, "y": 240, "label": "a2"}, {"id": "b1", "x": 280, "y": 40, "label": "b1"}, {"id": "b2", "x": 280, "y": 170, "label": "b2"}, {"id": "b3", "x": 280, "y": 300, "label": "b3"}], "edges": [{"id": "a1b1", "a": "a1", "b": "b1"}, {"id": "a1b2", "a": "a1", "b": "b2"}, {"id": "a1b3", "a": "a1", "b": "b3"}, {"id": "a2b1", "a": "a2", "b": "b1"}, {"id": "a2b2", "a": "a2", "b": "b2"}, {"id": "a2b3", "a": "a2", "b": "b3"}], "steps": [{"show": ["a1b1", "a1b2", "a1b3", "a2b1", "a2b2", "a2b3"], "hl": [], "hn": {"a1": "c1", "a2": "c1", "b1": "c2", "b2": "c2", "b3": "c2"}, "text": "G is bipartite with sides A = {a1, a2} (green) and B = {b1, b2, b3} (blue). Every edge joins a vertex of A to a vertex of B. G has 5 vertices, an odd number."}, {"show": ["a1b1", "a1b2", "a1b3", "a2b1", "a2b2", "a2b3"], "hl": ["a1b1", "b1a2", "a2b2", "b2a1"], "hn": {}, "text": "Try to build a cycle: a1, b1, a2, b2, back to a1. This is a cycle of length 4. It misses b3, so it is not a Hamiltonian cycle."}, {"show": ["a1b1", "a1b2", "a1b3", "a2b1", "a2b2", "a2b3"], "hl": ["a1b1", "b1a2", "a2b2", "b2a1"], "hn": {"a1": "c1", "b1": "c2", "a2": "c1", "b2": "c2"}, "text": "Going round any cycle, the vertices alternate A, B, A, B, and so on. Each step moves from one side to the other, so a cycle has as many A-vertices as B-vertices. Its length is even."}, {"show": ["a1b1", "a1b2", "a1b3", "a2b1", "a2b2", "a2b3"], "hl": [], "hn": {"a1": "c1", "a2": "c1", "b1": "c2", "b2": "c2", "b3": "c2"}, "text": "A Hamiltonian cycle must use all 5 vertices, so its length would be 5, which is odd. This contradicts the even length from the step before."}, {"show": ["a1b1", "a1b2", "a1b3", "a2b1", "a2b2", "a2b3"], "hl": [], "hn": {}, "text": "So no Hamiltonian cycle exists. In general: a bipartite graph with an odd number of vertices is non-Hamiltonian."}]};
})();

/* ================= Exercise 2.20: Fleury's algorithm on the graph of Figure 2.21 ================= */
(function () {
  window.VIZ_CONFIGS['ch220'] = {"kind": "graph", "label": "Exercise 2.20: Fleury's algorithm on the graph of Figure 2.21", "w": 520, "h": 270, "r": 15, "nodes": [{"id": "a", "x": 60, "y": 50, "label": "a"}, {"id": "u", "x": 195, "y": 50, "label": "u"}, {"id": "b", "x": 60, "y": 220, "label": "b"}, {"id": "c", "x": 195, "y": 220, "label": "c"}, {"id": "d", "x": 331, "y": 50, "label": "d"}, {"id": "e", "x": 331, "y": 220, "label": "e"}, {"id": "f", "x": 470, "y": 50, "label": "f"}, {"id": "g", "x": 470, "y": 220, "label": "g"}], "edges": [{"id": "au", "a": "a", "b": "u"}, {"id": "ac", "a": "a", "b": "c"}, {"id": "bu", "a": "b", "b": "u"}, {"id": "bc", "a": "b", "b": "c"}, {"id": "uc", "a": "u", "b": "c"}, {"id": "ud", "a": "u", "b": "d"}, {"id": "ce", "a": "c", "b": "e"}, {"id": "de", "a": "d", "b": "e"}, {"id": "df", "a": "d", "b": "f"}, {"id": "eg", "a": "e", "b": "g"}, {"id": "ef", "a": "e", "b": "f"}, {"id": "gd", "a": "g", "b": "d"}], "steps": [{"show": ["au", "ac", "bu", "bc", "uc", "ud", "ce", "de", "df", "eg", "ef", "gd"], "hl": [], "hn": {}, "text": "The graph of Figure 2.21, with the vertices named a to g and u as in the table. It has 8 vertices and 12 edges. Every vertex has even degree (a, b, f, g have degree 2; u, c, d, e have degree 4), so an Eulerian trail exists."}, {"show": ["au", "ac", "bu", "bc", "uc", "ud", "ce", "de", "df", "eg", "ef", "gd"], "hl": ["au"], "hn": {"a": "c1"}, "text": "Fleury step 1: start at a. Both a-u and a-c are safe (neither is a bridge). Take a-u."}, {"show": ["au", "ac", "bu", "bc", "uc", "ud", "ce", "de", "df", "eg", "ef", "gd"], "hl": ["au", "bu", "bc", "uc"], "hn": {"u": "c2", "b": "c2", "c": "c2"}, "text": "Take u-b, then b-c, then c-u. The trail so far is a, u, b, c, u."}, {"show": ["au", "ac", "bu", "bc", "uc", "ud", "ce", "de", "df", "eg", "ef", "gd"], "hl": ["ud", "df", "ef"], "hn": {"d": "c2", "f": "c2", "e": "c2"}, "text": "Fleury step 2: at u only u-d is left, so take it. Then d-f, then f-e."}, {"show": ["au", "ac", "bu", "bc", "uc", "ud", "ce", "de", "df", "eg", "ef", "gd"], "hl": ["eg", "gd"], "hn": {"g": "c2"}, "text": "Fleury step 3: at e, the edges e-c, e-d and e-g are left. Take e-g, which is not a bridge (the rest of the graph stays connected). Then g-d."}, {"show": ["au", "ac", "bu", "bc", "uc", "ud", "ce", "de", "df", "eg", "ef", "gd"], "hl": ["de", "ce", "ac"], "hn": {"d": "c2", "e": "c2", "c": "c2"}, "text": "Fleury step 4: at d take d-e. At e take e-c, the last edge at e. Then c-a, the last edge at c. The trail returns to a."}, {"show": ["au", "ac", "bu", "bc", "uc", "ud", "ce", "de", "df", "eg", "ef", "gd"], "hl": ["au", "ac", "bu", "bc", "uc", "ud", "ce", "de", "df", "eg", "ef", "gd"], "hn": {"a": "c1"}, "text": "The Eulerian trail: a, u, b, c, u, d, f, e, g, d, e, c, a. It uses all 12 edges once each."}]};
})();

/* ================= Rahman exercises 1.3, 2.1 and 2.6 ================= */
(function () {
  window.VIZ_CONFIGS['r13'] = {"kind": "graph", "label": "Rahman 1.3: conflict graph", "w": 400, "h": 300, "r": 17, "nodes": [{"id": "Abir", "x": 70, "y": 50, "label": "Ab"}, {"id": "Bony", "x": 60, "y": 230, "label": "Bo"}, {"id": "Dristy", "x": 150, "y": 30, "label": "Dr"}, {"id": "Elis", "x": 130, "y": 270, "label": "El"}, {"id": "Faria", "x": 250, "y": 30, "label": "Fa"}, {"id": "Snigdha", "x": 270, "y": 270, "label": "Sn"}, {"id": "Subir", "x": 340, "y": 230, "label": "Su"}, {"id": "Jony", "x": 330, "y": 50, "label": "Jo"}], "edges": [{"id": "Abir-Bony", "a": "Abir", "b": "Bony"}, {"id": "Abir-Elis", "a": "Abir", "b": "Elis"}, {"id": "Abir-Snigdha", "a": "Abir", "b": "Snigdha"}, {"id": "Abir-Subir", "a": "Abir", "b": "Subir"}, {"id": "Bony-Dristy", "a": "Bony", "b": "Dristy"}, {"id": "Bony-Faria", "a": "Bony", "b": "Faria"}, {"id": "Bony-Snigdha", "a": "Bony", "b": "Snigdha"}, {"id": "Bony-Subir", "a": "Bony", "b": "Subir"}, {"id": "Bony-Jony", "a": "Bony", "b": "Jony"}, {"id": "Dristy-Elis", "a": "Dristy", "b": "Elis"}, {"id": "Dristy-Snigdha", "a": "Dristy", "b": "Snigdha"}, {"id": "Dristy-Subir", "a": "Dristy", "b": "Subir"}, {"id": "Elis-Faria", "a": "Elis", "b": "Faria"}, {"id": "Elis-Snigdha", "a": "Elis", "b": "Snigdha"}, {"id": "Elis-Subir", "a": "Elis", "b": "Subir"}, {"id": "Elis-Jony", "a": "Elis", "b": "Jony"}, {"id": "Faria-Snigdha", "a": "Faria", "b": "Snigdha"}, {"id": "Faria-Subir", "a": "Faria", "b": "Subir"}, {"id": "Snigdha-Subir", "a": "Snigdha", "b": "Subir"}, {"id": "Snigdha-Jony", "a": "Snigdha", "b": "Jony"}, {"id": "Subir-Jony", "a": "Subir", "b": "Jony"}], "steps": [{"show": [], "hl": [], "hn": {}, "text": "One vertex per person. Ab is Abir, Dr Dristy, Fa Faria, Jo Jony, Bo Bony, El Elis, Sn Snigdha, Su Subir."}, {"show": [], "hl": [], "hn": {"Abir": "c1", "Dristy": "c1", "Faria": "c1", "Jony": "c1", "Bony": "c2", "Elis": "c2"}, "text": "Identical choices: {Abir, Dristy, Faria, Jony} in green and {Bony, Elis} in blue. No edges join people inside a class."}, {"show": ["Abir-Bony", "Abir-Elis", "Abir-Snigdha", "Abir-Subir", "Bony-Dristy", "Bony-Faria", "Bony-Snigdha", "Bony-Subir", "Bony-Jony", "Dristy-Elis", "Dristy-Snigdha", "Dristy-Subir", "Elis-Faria", "Elis-Snigdha", "Elis-Subir", "Elis-Jony", "Faria-Snigdha", "Faria-Subir", "Snigdha-Subir", "Snigdha-Jony", "Subir-Jony"], "hl": [], "hn": {"Abir": "c1", "Dristy": "c1", "Faria": "c1", "Jony": "c1", "Bony": "c2", "Elis": "c2"}, "text": "Join every two people whose choices differ. There are 21 edges."}, {"show": ["Abir-Bony", "Abir-Elis", "Bony-Dristy", "Bony-Faria", "Bony-Jony", "Dristy-Elis", "Elis-Faria", "Elis-Jony"], "hl": ["Abir-Bony", "Abir-Elis", "Bony-Dristy", "Bony-Faria", "Bony-Jony", "Dristy-Elis", "Elis-Faria", "Elis-Jony"], "hn": {"Abir": "c1", "Dristy": "c1", "Faria": "c1", "Jony": "c1", "Bony": "c2", "Elis": "c2"}, "text": "Remove Snigdha and Subir. Only edges between green and blue remain. Green and blue are two conflict-free groups."}, {"show": ["Abir-Bony", "Abir-Elis", "Bony-Dristy", "Bony-Faria", "Bony-Jony", "Dristy-Elis", "Elis-Faria", "Elis-Jony"], "hl": [], "hn": {"Abir": "c1", "Dristy": "c1", "Faria": "c1", "Jony": "c1", "Bony": "c2", "Elis": "c2"}, "text": "No two groups can hold more than 4 + 2 = 6 people. So the smallest number of absent people is 2."}]};
  window.VIZ_CONFIGS['r21'] = {"kind": "graph", "label": "Rahman 2.1: a regular graph of odd degree", "w": 400, "h": 260, "r": 16, "nodes": [{"id": "a", "x": 200, "y": 40, "label": "a"}, {"id": "b", "x": 80, "y": 220, "label": "b"}, {"id": "c", "x": 320, "y": 220, "label": "c"}, {"id": "d", "x": 200, "y": 150, "label": "d"}], "edges": [{"id": "ab", "a": "a", "b": "b"}, {"id": "ac", "a": "a", "b": "c"}, {"id": "ad", "a": "a", "b": "d"}, {"id": "bc", "a": "b", "b": "c"}, {"id": "bd", "a": "b", "b": "d"}, {"id": "cd", "a": "c", "b": "d"}], "steps": [{"show": ["ab", "ac", "ad", "bc", "bd", "cd"], "hl": [], "hn": {}, "text": "K₄: every vertex has degree 3, which is odd."}, {"show": ["ab", "ac", "ad", "bc", "bd", "cd"], "hl": ["ab", "ac", "ad"], "hn": {"a": "c1"}, "text": "Count at vertex a: 3 edges end there. The same holds at b, c and d, giving 4 times 3 = 12 edge ends."}, {"show": ["ab", "ac", "ad", "bc", "bd", "cd"], "hl": ["ab", "ac", "ad", "bc", "bd", "cd"], "hn": {}, "text": "Count by edges: 6 edges, each with 2 ends, give 12. So n times r = 2m."}, {"show": ["ab", "ac", "ad", "bc", "bd", "cd"], "hl": [], "hn": {}, "text": "With 5 vertices of degree 3 there would be 15 edge ends. 15 is odd, so no such graph exists."}]};
  window.VIZ_CONFIGS['r26'] = {"kind": "graph", "label": "Rahman 2.6: degrees 0 and n - 1 cannot both occur", "w": 400, "h": 270, "r": 20, "nodes": [{"id": "v", "x": 90, "y": 60, "label": "v: 3"}, {"id": "u", "x": 310, "y": 60, "label": "u: 0"}, {"id": "s", "x": 90, "y": 220, "label": "s"}, {"id": "t", "x": 310, "y": 220, "label": "t"}], "edges": [{"id": "vs", "a": "v", "b": "s"}, {"id": "vt", "a": "v", "b": "t"}, {"id": "vu", "a": "v", "b": "u"}, {"id": "st", "a": "s", "b": "t"}], "steps": [{"show": [], "hl": [], "hn": {}, "text": "Take n = 4. Different degrees would mean the degrees are 0, 1, 2 and 3. Let v have degree 3 and u have degree 0."}, {"show": ["vs", "vt", "vu"], "hl": ["vs", "vt", "vu"], "hn": {"v": "c1"}, "text": "v has degree 3, so v is joined to every other vertex, including u."}, {"show": ["vs", "vt", "vu"], "hl": ["vu"], "hn": {"u": "c2", "v": "c1"}, "text": "The edge v-u gives u degree at least 1. But u has degree 0. Contradiction."}]};
})();

/* ================= Section 3: bipartite graphs ================= */
(function () {
  window.VIZ_CONFIGS['s3-bip'] = {"kind": "graph", "label": "Bipartite graph K₃,₃", "w": 400, "h": 280, "r": 16, "nodes": [{"id": "a1", "x": 100, "y": 50, "label": "a1"}, {"id": "a2", "x": 100, "y": 140, "label": "a2"}, {"id": "a3", "x": 100, "y": 230, "label": "a3"}, {"id": "b1", "x": 300, "y": 50, "label": "b1"}, {"id": "b2", "x": 300, "y": 140, "label": "b2"}, {"id": "b3", "x": 300, "y": 230, "label": "b3"}], "edges": [{"id": "a1b1", "a": "a1", "b": "b1"}, {"id": "a1b2", "a": "a1", "b": "b2"}, {"id": "a1b3", "a": "a1", "b": "b3"}, {"id": "a2b1", "a": "a2", "b": "b1"}, {"id": "a2b2", "a": "a2", "b": "b2"}, {"id": "a2b3", "a": "a2", "b": "b3"}, {"id": "a3b1", "a": "a3", "b": "b1"}, {"id": "a3b2", "a": "a3", "b": "b2"}, {"id": "a3b3", "a": "a3", "b": "b3"}], "steps": [{"show": [], "hl": [], "hn": {"a1": "c1", "a2": "c1", "a3": "c1", "b1": "c2", "b2": "c2", "b3": "c2"}, "text": "Six vertices in two sides. Colour one side green and the other blue."}, {"show": ["a1b1", "a1b2", "a1b3"], "hl": ["a1b1", "a1b2", "a1b3"], "hn": {"a1": "c1", "a2": "c1", "a3": "c1", "b1": "c2", "b2": "c2", "b3": "c2"}, "text": "Draw edges only between the two sides."}, {"show": ["a1b1", "a1b2", "a1b3", "a2b1", "a2b2", "a2b3", "a3b1", "a3b2", "a3b3"], "hl": [], "hn": {"a1": "c1", "a2": "c1", "a3": "c1", "b1": "c2", "b2": "c2", "b3": "c2"}, "text": "Join every green vertex to every blue one. This is K₃,₃: 3 + 3 = 6 vertices and 3 x 3 = 9 edges."}]};
  window.VIZ_CONFIGS['s3-color'] = {"kind": "graph", "label": "Colouring test on a 5-cycle and a 4-cycle", "w": 390, "h": 220, "r": 16, "nodes": [{"id": "p1", "x": 70, "y": 60, "label": "1"}, {"id": "p2", "x": 150, "y": 40, "label": "2"}, {"id": "p3", "x": 190, "y": 120, "label": "3"}, {"id": "p4", "x": 110, "y": 170, "label": "4"}, {"id": "p5", "x": 40, "y": 130, "label": "5"}, {"id": "q1", "x": 260, "y": 60, "label": "1"}, {"id": "q2", "x": 340, "y": 60, "label": "2"}, {"id": "q3", "x": 340, "y": 150, "label": "3"}, {"id": "q4", "x": 260, "y": 150, "label": "4"}], "edges": [{"id": "p1p2", "a": "p1", "b": "p2"}, {"id": "p2p3", "a": "p2", "b": "p3"}, {"id": "p3p4", "a": "p3", "b": "p4"}, {"id": "p4p5", "a": "p4", "b": "p5"}, {"id": "p5p1", "a": "p5", "b": "p1"}, {"id": "q1q2", "a": "q1", "b": "q2"}, {"id": "q2q3", "a": "q2", "b": "q3"}, {"id": "q3q4", "a": "q3", "b": "q4"}, {"id": "q4q1", "a": "q4", "b": "q1"}], "steps": [{"show": ["p1p2", "p2p3", "p3p4", "p4p5", "p5p1", "q1q2", "q2q3", "q3q4", "q4q1"], "hl": [], "hn": {}, "text": "A 5-cycle on the left and a 4-cycle on the right. Try to colour each with two colours."}, {"show": ["p1p2", "p2p3", "p3p4", "p4p5", "p5p1", "q1q2", "q2q3", "q3q4", "q4q1"], "hl": ["p1p2", "p5p1", "q1q2", "q4q1"], "hn": {"p1": "c1", "q1": "c1", "p2": "c2", "p5": "c2", "q2": "c2", "q4": "c2"}, "text": "Colour one vertex of each green, then its neighbours blue."}, {"show": ["p1p2", "p2p3", "p3p4", "p4p5", "p5p1", "q1q2", "q2q3", "q3q4", "q4q1"], "hl": ["p3p4"], "hn": {"p1": "c1", "p3": "c1", "p4": "c1", "q1": "c1", "q3": "c1", "p2": "c2", "p5": "c2", "q2": "c2", "q4": "c2"}, "text": "Colour the next ones green. On the left, p3 and p4 are joined and both green: the test fails."}, {"show": ["p1p2", "p2p3", "p3p4", "p4p5", "p5p1", "q1q2", "q2q3", "q3q4", "q4q1"], "hl": ["q1q2", "q2q3", "q3q4", "q4q1"], "hn": {"q1": "c1", "q3": "c1", "q2": "c2", "q4": "c2"}, "text": "The odd cycle is not bipartite. The even cycle on the right is bipartite."}]};
  window.VIZ_CONFIGS['s3-max'] = {"kind": "graph", "label": "Six vertices: which split gives the most edges?", "w": 400, "h": 300, "r": 16, "nodes": [{"id": "v1", "x": 200, "y": 35, "label": ""}, {"id": "v2", "x": 300, "y": 92, "label": ""}, {"id": "v3", "x": 300, "y": 207, "label": ""}, {"id": "v4", "x": 200, "y": 265, "label": ""}, {"id": "v5", "x": 100, "y": 208, "label": ""}, {"id": "v6", "x": 100, "y": 93, "label": ""}], "edges": [{"id": "v1v2", "a": "v1", "b": "v2"}, {"id": "v1v3", "a": "v1", "b": "v3"}, {"id": "v1v4", "a": "v1", "b": "v4"}, {"id": "v1v5", "a": "v1", "b": "v5"}, {"id": "v1v6", "a": "v1", "b": "v6"}, {"id": "v2v3", "a": "v2", "b": "v3"}, {"id": "v2v4", "a": "v2", "b": "v4"}, {"id": "v2v5", "a": "v2", "b": "v5"}, {"id": "v2v6", "a": "v2", "b": "v6"}, {"id": "v3v4", "a": "v3", "b": "v4"}, {"id": "v3v6", "a": "v3", "b": "v6"}, {"id": "v4v5", "a": "v4", "b": "v5"}, {"id": "v5v6", "a": "v5", "b": "v6"}], "steps": [{"show": ["v1v2", "v1v3", "v1v4", "v1v5", "v1v6"], "hl": [], "hn": {"v1": "c1", "v2": "c2", "v3": "c2", "v4": "c2", "v5": "c2", "v6": "c2"}, "text": "Six vertices split 1 green and 5 blue: 1 x 5 = 5 edges."}, {"show": ["v1v3", "v1v4", "v1v5", "v1v6", "v2v3", "v2v4", "v2v5", "v2v6"], "hl": [], "hn": {"v1": "c1", "v2": "c1", "v3": "c2", "v4": "c2", "v5": "c2", "v6": "c2"}, "text": "Split 2 and 4: 2 x 4 = 8 edges."}, {"show": ["v1v2", "v1v4", "v1v6", "v2v3", "v3v4", "v3v6", "v2v5", "v4v5", "v5v6"], "hl": [], "hn": {"v1": "c1", "v3": "c1", "v5": "c1", "v2": "c2", "v4": "c2", "v6": "c2"}, "text": "Split 3 and 3: 3 x 3 = 9 edges. This is the most: 6 x 6 / 4 = 9."}]};
  window.VIZ_CONFIGS['s3-half'] = {"kind": "graph", "label": "Moving vertices to get many crossing edges (K₅)", "w": 400, "h": 280, "r": 16, "nodes": [{"id": "v1", "x": 200, "y": 40, "label": "v1"}, {"id": "v2", "x": 320, "y": 130, "label": "v2"}, {"id": "v3", "x": 270, "y": 250, "label": "v3"}, {"id": "v4", "x": 130, "y": 250, "label": "v4"}, {"id": "v5", "x": 80, "y": 130, "label": "v5"}], "edges": [{"id": "v1v2", "a": "v1", "b": "v2"}, {"id": "v1v3", "a": "v1", "b": "v3"}, {"id": "v1v4", "a": "v1", "b": "v4"}, {"id": "v1v5", "a": "v1", "b": "v5"}, {"id": "v2v3", "a": "v2", "b": "v3"}, {"id": "v2v4", "a": "v2", "b": "v4"}, {"id": "v2v5", "a": "v2", "b": "v5"}, {"id": "v3v4", "a": "v3", "b": "v4"}, {"id": "v3v5", "a": "v3", "b": "v5"}, {"id": "v4v5", "a": "v4", "b": "v5"}], "steps": [{"show": ["v1v2", "v1v3", "v1v4", "v1v5", "v2v3", "v2v4", "v2v5", "v3v4", "v3v5", "v4v5"], "hl": [], "hn": {"v1": "c1", "v2": "c1", "v3": "c1", "v4": "c1", "v5": "c1"}, "text": "K₅ has 10 edges. Start with all five vertices green. No edge crosses."}, {"show": ["v1v2", "v1v3", "v1v4", "v1v5", "v2v3", "v2v4", "v2v5", "v3v4", "v3v5", "v4v5"], "hl": ["v1v2", "v1v3", "v1v4", "v1v5"], "hn": {"v2": "c1", "v3": "c1", "v4": "c1", "v5": "c1", "v1": "c2"}, "text": "v1 has 4 neighbours in its own team and none in the other. Move it to blue. Now 4 edges cross."}, {"show": ["v1v2", "v1v3", "v1v4", "v1v5", "v2v3", "v2v4", "v2v5", "v3v4", "v3v5", "v4v5"], "hl": ["v1v3", "v1v4", "v1v5", "v2v3", "v2v4", "v2v5"], "hn": {"v3": "c1", "v4": "c1", "v5": "c1", "v1": "c2", "v2": "c2"}, "text": "v2 has 3 own-team neighbours and 1 across. Move it to blue. Now 6 edges cross."}, {"show": ["v1v2", "v1v3", "v1v4", "v1v5", "v2v3", "v2v4", "v2v5", "v3v4", "v3v5", "v4v5"], "hl": ["v1v3", "v1v4", "v1v5", "v2v3", "v2v4", "v2v5"], "hn": {"v3": "c1", "v4": "c1", "v5": "c1", "v1": "c2", "v2": "c2"}, "text": "Every vertex now has at least half of its edges across. 6 is at least 10/2 = 5."}]};
  window.VIZ_CONFIGS['s3-q7'] = {"kind": "graph", "label": "Two bipartite components make one bipartite graph", "w": 400, "h": 280, "r": 16, "nodes": [{"id": "x1", "x": 50, "y": 60, "label": ""}, {"id": "x2", "x": 150, "y": 60, "label": ""}, {"id": "x3", "x": 100, "y": 160, "label": ""}, {"id": "x4", "x": 100, "y": 240, "label": ""}, {"id": "y1", "x": 250, "y": 60, "label": ""}, {"id": "y2", "x": 350, "y": 60, "label": ""}, {"id": "y3", "x": 250, "y": 180, "label": ""}, {"id": "y4", "x": 350, "y": 180, "label": ""}], "edges": [{"id": "x1x3", "a": "x1", "b": "x3"}, {"id": "x2x3", "a": "x2", "b": "x3"}, {"id": "x3x4", "a": "x3", "b": "x4"}, {"id": "y1y2", "a": "y1", "b": "y2"}, {"id": "y2y4", "a": "y2", "b": "y4"}, {"id": "y4y3", "a": "y4", "b": "y3"}, {"id": "y3y1", "a": "y3", "b": "y1"}], "steps": [{"show": ["x1x3", "x2x3", "x3x4", "y1y2", "y2y4", "y4y3", "y3y1"], "hl": [], "hn": {}, "text": "A graph with two components."}, {"show": ["x1x3", "x2x3", "x3x4", "y1y2", "y2y4", "y4y3", "y3y1"], "hl": ["x1x3", "x2x3", "x3x4"], "hn": {"x1": "c1", "x2": "c1", "x4": "c1", "x3": "c2"}, "text": "Colour the first component."}, {"show": ["x1x3", "x2x3", "x3x4", "y1y2", "y2y4", "y4y3", "y3y1"], "hl": [], "hn": {"x1": "c1", "x2": "c1", "x4": "c1", "y1": "c1", "y4": "c1", "x3": "c2", "y2": "c2", "y3": "c2"}, "text": "Colour the second. Green is side A, blue is side B. No edge joins two vertices of one side."}]};
  window.VIZ_CONFIGS['s3-q8'] = {"kind": "graph", "label": "K₃,₃ and its complement", "w": 400, "h": 280, "r": 16, "nodes": [{"id": "a1", "x": 100, "y": 50, "label": "a1"}, {"id": "a2", "x": 100, "y": 140, "label": "a2"}, {"id": "a3", "x": 100, "y": 230, "label": "a3"}, {"id": "b1", "x": 300, "y": 50, "label": "b1"}, {"id": "b2", "x": 300, "y": 140, "label": "b2"}, {"id": "b3", "x": 300, "y": 230, "label": "b3"}], "edges": [{"id": "a1b1", "a": "a1", "b": "b1"}, {"id": "a1b2", "a": "a1", "b": "b2"}, {"id": "a1b3", "a": "a1", "b": "b3"}, {"id": "a2b1", "a": "a2", "b": "b1"}, {"id": "a2b2", "a": "a2", "b": "b2"}, {"id": "a2b3", "a": "a2", "b": "b3"}, {"id": "a3b1", "a": "a3", "b": "b1"}, {"id": "a3b2", "a": "a3", "b": "b2"}, {"id": "a3b3", "a": "a3", "b": "b3"}, {"id": "a1a2", "a": "a1", "b": "a2"}, {"id": "a2a3", "a": "a2", "b": "a3"}, {"id": "b1b2", "a": "b1", "b": "b2"}, {"id": "b2b3", "a": "b2", "b": "b3"}, {"id": "a1a3", "a": "a1", "b": "a3", "off": 45}, {"id": "b1b3", "a": "b1", "b": "b3", "off": -45}], "steps": [{"show": ["a1b1", "a1b2", "a1b3", "a2b1", "a2b2", "a2b3", "a3b1", "a3b2", "a3b3"], "hl": [], "hn": {"a1": "c1", "a2": "c1", "a3": "c1", "b1": "c2", "b2": "c2", "b3": "c2"}, "text": "K₃,₃ is bipartite."}, {"show": ["a1a2", "a2a3", "a1a3", "b1b2", "b2b3", "b1b3"], "hl": [], "hn": {}, "text": "The complement has exactly the missing edges: two triangles."}, {"show": ["a1a2", "a2a3", "a1a3", "b1b2", "b2b3", "b1b3"], "hl": ["a1a2", "a2a3", "a1a3"], "hn": {}, "text": "A triangle is an odd cycle. So the complement is not bipartite."}]};
  window.VIZ_CONFIGS['s3-q40'] = {"kind": "graph", "label": "A 2-regular bipartite graph has equal sides", "w": 400, "h": 280, "r": 16, "nodes": [{"id": "a1", "x": 100, "y": 50, "label": "a1"}, {"id": "a2", "x": 100, "y": 140, "label": "a2"}, {"id": "a3", "x": 100, "y": 230, "label": "a3"}, {"id": "b1", "x": 300, "y": 50, "label": "b1"}, {"id": "b2", "x": 300, "y": 140, "label": "b2"}, {"id": "b3", "x": 300, "y": 230, "label": "b3"}], "edges": [{"id": "a1b1", "a": "a1", "b": "b1"}, {"id": "a1b2", "a": "a1", "b": "b2"}, {"id": "a2b2", "a": "a2", "b": "b2"}, {"id": "a2b3", "a": "a2", "b": "b3"}, {"id": "a3b3", "a": "a3", "b": "b3"}, {"id": "a3b1", "a": "a3", "b": "b1"}], "steps": [{"show": ["a1b1", "a1b2", "a2b2", "a2b3", "a3b3", "a3b1"], "hl": [], "hn": {"a1": "c1", "a2": "c1", "a3": "c1", "b1": "c2", "b2": "c2", "b3": "c2"}, "text": "A bipartite graph where every degree is 2."}, {"show": ["a1b1", "a1b2", "a2b2", "a2b3", "a3b3", "a3b1"], "hl": ["a1b1", "a1b2"], "hn": {"a1": "c1"}, "text": "Count from the green side: 2 x 3 = 6 edges."}, {"show": ["a1b1", "a1b2", "a2b2", "a2b3", "a3b3", "a3b1"], "hl": ["a1b1", "a3b1"], "hn": {"b1": "c2"}, "text": "Count from the blue side: 2 x (number of blue vertices) = 6. So there are 3 blue vertices."}]};
  window.VIZ_CONFIGS['s3-q49'] = {"kind": "graph", "label": "A subgraph keeps the two colours", "w": 400, "h": 280, "r": 16, "nodes": [{"id": "a1", "x": 100, "y": 50, "label": "a1"}, {"id": "a2", "x": 100, "y": 140, "label": "a2"}, {"id": "a3", "x": 100, "y": 230, "label": "a3"}, {"id": "b1", "x": 300, "y": 50, "label": "b1"}, {"id": "b2", "x": 300, "y": 140, "label": "b2"}, {"id": "b3", "x": 300, "y": 230, "label": "b3"}], "edges": [{"id": "a1b1", "a": "a1", "b": "b1"}, {"id": "a1b2", "a": "a1", "b": "b2"}, {"id": "a1b3", "a": "a1", "b": "b3"}, {"id": "a2b1", "a": "a2", "b": "b1"}, {"id": "a2b2", "a": "a2", "b": "b2"}, {"id": "a2b3", "a": "a2", "b": "b3"}, {"id": "a3b1", "a": "a3", "b": "b1"}, {"id": "a3b2", "a": "a3", "b": "b2"}, {"id": "a3b3", "a": "a3", "b": "b3"}], "steps": [{"show": ["a1b1", "a1b2", "a1b3", "a2b1", "a2b2", "a2b3", "a3b1", "a3b2", "a3b3"], "hl": [], "hn": {"a1": "c1", "a2": "c1", "a3": "c1", "b1": "c2", "b2": "c2", "b3": "c2"}, "text": "G is bipartite."}, {"show": ["a1b1", "a1b2", "a2b2"], "hl": ["a1b1", "a1b2", "a2b2"], "hn": {"a1": "c1", "a2": "c1", "a3": "c1", "b1": "c2", "b2": "c2", "b3": "c2"}, "text": "Keep only some edges and vertices. This is a subgraph H."}, {"show": ["a1b1", "a1b2", "a2b2"], "hl": [], "hn": {"a1": "c1", "a2": "c1", "b1": "c2", "b2": "c2"}, "text": "H uses the same colours, and every edge still joins green to blue."}]};
  window.VIZ_CONFIGS['s3-tree'] = {"kind": "graph", "label": "Colouring a tree by distance from a root", "w": 400, "h": 280, "r": 16, "nodes": [{"id": "r", "x": 200, "y": 40, "label": "r"}, {"id": "s", "x": 110, "y": 120, "label": "s"}, {"id": "t", "x": 290, "y": 120, "label": "t"}, {"id": "u", "x": 60, "y": 220, "label": "u"}, {"id": "v", "x": 160, "y": 220, "label": "v"}, {"id": "w", "x": 290, "y": 220, "label": "w"}], "edges": [{"id": "rs", "a": "r", "b": "s"}, {"id": "rt", "a": "r", "b": "t"}, {"id": "su", "a": "s", "b": "u"}, {"id": "sv", "a": "s", "b": "v"}, {"id": "tw", "a": "t", "b": "w"}], "steps": [{"show": ["rs", "rt", "su", "sv", "tw"], "hl": [], "hn": {"r": "c1"}, "text": "A tree: connected, no cycle. Pick the root r."}, {"show": ["rs", "rt", "su", "sv", "tw"], "hl": ["rs", "rt"], "hn": {"r": "c1", "s": "c2", "t": "c2"}, "text": "Distance 1 from r: colour blue."}, {"show": ["rs", "rt", "su", "sv", "tw"], "hl": ["su", "sv", "tw"], "hn": {"r": "c1", "u": "c1", "v": "c1", "w": "c1", "s": "c2", "t": "c2"}, "text": "Distance 2: colour green. Every edge joins green to blue, so the tree is bipartite."}]};
  window.VIZ_CONFIGS['s3-pp17'] = {"kind": "graph", "label": "a = 8 vertices, degree d = 3", "w": 400, "h": 290, "r": 16, "nodes": [{"id": "x0", "x": 100, "y": 40, "label": "x0"}, {"id": "x1", "x": 100, "y": 110, "label": "x1"}, {"id": "x2", "x": 100, "y": 180, "label": "x2"}, {"id": "x3", "x": 100, "y": 250, "label": "x3"}, {"id": "y0", "x": 300, "y": 40, "label": "y0"}, {"id": "y1", "x": 300, "y": 110, "label": "y1"}, {"id": "y2", "x": 300, "y": 180, "label": "y2"}, {"id": "y3", "x": 300, "y": 250, "label": "y3"}], "edges": [{"id": "x0y0", "a": "x0", "b": "y0"}, {"id": "x0y1", "a": "x0", "b": "y1"}, {"id": "x0y2", "a": "x0", "b": "y2"}, {"id": "x1y1", "a": "x1", "b": "y1"}, {"id": "x1y2", "a": "x1", "b": "y2"}, {"id": "x1y3", "a": "x1", "b": "y3"}, {"id": "x2y2", "a": "x2", "b": "y2"}, {"id": "x2y3", "a": "x2", "b": "y3"}, {"id": "x2y0", "a": "x2", "b": "y0"}, {"id": "x3y3", "a": "x3", "b": "y3"}, {"id": "x3y0", "a": "x3", "b": "y0"}, {"id": "x3y1", "a": "x3", "b": "y1"}], "steps": [{"show": [], "hl": [], "hn": {"x0": "c1", "x1": "c1", "x2": "c1", "x3": "c1", "y0": "c2", "y1": "c2", "y2": "c2", "y3": "c2"}, "text": "Eight vertices: four x and four y. We want every degree to be 3."}, {"show": ["x0y0", "x0y1", "x0y2"], "hl": ["x0y0", "x0y1", "x0y2"], "hn": {"x0": "c1"}, "text": "Join x0 to y0, y1, y2."}, {"show": ["x0y0", "x0y1", "x0y2", "x1y1", "x1y2", "x1y3"], "hl": ["x1y1", "x1y2", "x1y3"], "hn": {"x1": "c1"}, "text": "Join x1 to y1, y2, y3. Each x moves one step down."}, {"show": ["x0y0", "x0y1", "x0y2", "x1y1", "x1y2", "x1y3", "x2y2", "x2y3", "x2y0", "x3y3", "x3y0", "x3y1"], "hl": ["x2y2", "x2y3", "x2y0", "x3y3", "x3y0", "x3y1"], "hn": {"x2": "c1", "x3": "c1"}, "text": "Join x2 to y2, y3, y0, and x3 to y3, y0, y1. Count round the circle."}, {"show": ["x0y0", "x0y1", "x0y2", "x1y1", "x1y2", "x1y3", "x2y2", "x2y3", "x2y0", "x3y3", "x3y0", "x3y1"], "hl": [], "hn": {"x0": "c1", "x1": "c1", "x2": "c1", "x3": "c1", "y0": "c2", "y1": "c2", "y2": "c2", "y3": "c2"}, "text": "Every x and every y now has degree 3."}]};
  window.VIZ_CONFIGS['s3-pp18'] = {"kind": "graph", "label": "G = K₃ and a bipartite subgraph H", "w": 400, "h": 280, "r": 16, "nodes": [{"id": "a", "x": 200, "y": 50, "label": "a"}, {"id": "b", "x": 90, "y": 220, "label": "b"}, {"id": "c", "x": 310, "y": 220, "label": "c"}], "edges": [{"id": "ab", "a": "a", "b": "b"}, {"id": "bc", "a": "b", "b": "c"}, {"id": "ac", "a": "a", "b": "c"}], "steps": [{"show": ["ab", "bc", "ac"], "hl": [], "hn": {}, "text": "G = K₃: a triangle. It is complete."}, {"show": ["ab", "bc", "ac"], "hl": ["ab", "ac"], "hn": {}, "text": "H is the path b, a, c. It uses two edges of G."}, {"show": ["ab", "ac"], "hl": ["ab", "ac"], "hn": {"a": "c1", "b": "c2", "c": "c2"}, "text": "H is bipartite: a is green, b and c are blue."}]};
})();

/* ================= Section 9: Eulerian and Hamiltonian graphs ================= */
  window.VIZ_CONFIGS['s9-k5'] = {"kind": "graph", "label": "K5", "w": 400, "h": 300, "r": 16, "nodes": [{"id": "a", "x": 200, "y": 35, "label": "a"}, {"id": "b", "x": 309, "y": 114, "label": "b"}, {"id": "c", "x": 268, "y": 243, "label": "c"}, {"id": "d", "x": 132, "y": 243, "label": "d"}, {"id": "e", "x": 91, "y": 114, "label": "e"}], "edges": [{"id": "a-b", "a": "a", "b": "b"}, {"id": "a-c", "a": "a", "b": "c"}, {"id": "a-d", "a": "a", "b": "d"}, {"id": "a-e", "a": "a", "b": "e"}, {"id": "b-c", "a": "b", "b": "c"}, {"id": "b-d", "a": "b", "b": "d"}, {"id": "b-e", "a": "b", "b": "e"}, {"id": "c-d", "a": "c", "b": "d"}, {"id": "c-e", "a": "c", "b": "e"}, {"id": "d-e", "a": "d", "b": "e"}], "steps": [{"show": ["a-b", "a-c", "a-d", "a-e", "b-c", "b-d", "b-e", "c-d", "c-e", "d-e"], "hl": [], "hn": {}, "text": "The complete graph K₅."}, {"show": ["a-b", "a-c", "a-d", "a-e", "b-c", "b-d", "b-e", "c-d", "c-e", "d-e"], "hl": ["a-b", "b-c", "c-d", "d-e", "a-e"], "hn": {}, "text": "The outer cycle a, b, c, d, e visits every vertex. So K₅ is Hamiltonian."}]};
  window.VIZ_CONFIGS['s9-k23'] = {"kind": "graph", "label": "K₂,₃", "w": 400, "h": 300, "r": 16, "nodes": [{"id": "x", "x": 100, "y": 100, "label": "x"}, {"id": "y", "x": 100, "y": 200, "label": "y"}, {"id": "p", "x": 300, "y": 60, "label": "p"}, {"id": "q", "x": 300, "y": 150, "label": "q"}, {"id": "r", "x": 300, "y": 240, "label": "r"}], "edges": [{"id": "p-x", "a": "x", "b": "p"}, {"id": "q-x", "a": "x", "b": "q"}, {"id": "r-x", "a": "x", "b": "r"}, {"id": "p-y", "a": "y", "b": "p"}, {"id": "q-y", "a": "y", "b": "q"}, {"id": "r-y", "a": "y", "b": "r"}], "steps": [{"show": ["p-x", "q-x", "r-x", "p-y", "q-y", "r-y"], "hl": [], "hn": {"x": "c1", "y": "c1", "p": "c2", "q": "c2", "r": "c2"}, "text": "K₂,₃: two green vertices and three blue ones."}, {"show": ["p-x", "q-x", "r-x", "p-y", "q-y", "r-y"], "hl": ["p-x", "q-x", "q-y", "r-y"], "hn": {"x": "c1", "y": "c1", "p": "c2", "q": "c2", "r": "c2"}, "text": "The path p, x, q, y, r visits every vertex. So it is semi-Hamiltonian."}, {"show": ["p-x", "q-x", "r-x", "p-y", "q-y", "r-y"], "hl": [], "hn": {"x": "c1", "y": "c1", "p": "c2", "q": "c2", "r": "c2"}, "text": "A cycle must alternate colours, so it needs equal numbers. 2 is not 3: no Hamiltonian cycle."}]};
  window.VIZ_CONFIGS['s9-oct'] = {"kind": "graph", "label": "Octahedron", "w": 400, "h": 300, "r": 16, "nodes": [{"id": "1", "x": 200, "y": 30, "label": "1"}, {"id": "2", "x": 304, "y": 90, "label": "2"}, {"id": "3", "x": 304, "y": 210, "label": "3"}, {"id": "4", "x": 200, "y": 270, "label": "4"}, {"id": "5", "x": 96, "y": 210, "label": "5"}, {"id": "6", "x": 96, "y": 90, "label": "6"}], "edges": [{"id": "1-2", "a": "1", "b": "2"}, {"id": "1-3", "a": "1", "b": "3"}, {"id": "1-5", "a": "1", "b": "5"}, {"id": "1-6", "a": "1", "b": "6"}, {"id": "2-3", "a": "2", "b": "3"}, {"id": "2-4", "a": "2", "b": "4"}, {"id": "2-6", "a": "2", "b": "6"}, {"id": "3-4", "a": "3", "b": "4"}, {"id": "3-5", "a": "3", "b": "5"}, {"id": "4-5", "a": "4", "b": "5"}, {"id": "4-6", "a": "4", "b": "6"}, {"id": "5-6", "a": "5", "b": "6"}], "steps": [{"show": ["1-2", "1-3", "1-5", "1-6", "2-3", "2-4", "2-6", "3-4", "3-5", "4-5", "4-6", "5-6"], "hl": [], "hn": {}, "text": "The octahedron: 6 vertices, each of degree 4."}, {"show": ["1-2", "1-3", "1-5", "1-6", "2-3", "2-4", "2-6", "3-4", "3-5", "4-5", "4-6", "5-6"], "hl": ["1-2", "2-3", "3-4", "4-5", "5-6", "1-6"], "hn": {}, "text": "The cycle 1, 2, 3, 4, 5, 6 uses only its edges. So it is Hamiltonian."}]};
  window.VIZ_CONFIGS['s9-w5'] = {"kind": "graph", "label": "Wheel W₅", "w": 400, "h": 300, "r": 16, "nodes": [{"id": "h", "x": 200, "y": 155, "label": "h"}, {"id": "1", "x": 200, "y": 35, "label": "1"}, {"id": "2", "x": 320, "y": 155, "label": "2"}, {"id": "3", "x": 200, "y": 275, "label": "3"}, {"id": "4", "x": 80, "y": 155, "label": "4"}], "edges": [{"id": "1-2", "a": "1", "b": "2"}, {"id": "2-3", "a": "2", "b": "3"}, {"id": "3-4", "a": "3", "b": "4"}, {"id": "1-4", "a": "4", "b": "1"}, {"id": "1-h", "a": "h", "b": "1"}, {"id": "2-h", "a": "h", "b": "2"}, {"id": "3-h", "a": "h", "b": "3"}, {"id": "4-h", "a": "h", "b": "4"}], "steps": [{"show": ["1-2", "2-3", "3-4", "1-4", "1-h", "2-h", "3-h", "4-h"], "hl": [], "hn": {}, "text": "The wheel W₅: a hub h and a 4-cycle."}, {"show": ["1-2", "2-3", "3-4", "1-4", "1-h", "2-h", "3-h", "4-h"], "hl": ["1-h", "1-2", "2-3", "3-4", "4-h"], "hn": {}, "text": "Go h, 1, 2, 3, 4 and back to h. So the wheel is Hamiltonian."}]};
  window.VIZ_CONFIGS['s9-q4'] = {"kind": "graph", "label": "The 4-cube Q₄", "w": 460, "h": 440, "r": 11, "nodes": [{"id": "0000", "x": 40, "y": 93, "label": ""}, {"id": "0001", "x": 40, "y": 413, "label": ""}, {"id": "0010", "x": 120, "y": 40, "label": ""}, {"id": "0011", "x": 120, "y": 360, "label": ""}, {"id": "0100", "x": 360, "y": 93, "label": ""}, {"id": "0101", "x": 360, "y": 413, "label": ""}, {"id": "0110", "x": 440, "y": 40, "label": ""}, {"id": "0111", "x": 440, "y": 360, "label": ""}, {"id": "1000", "x": 130, "y": 158, "label": ""}, {"id": "1001", "x": 130, "y": 298, "label": ""}, {"id": "1010", "x": 176, "y": 130, "label": ""}, {"id": "1011", "x": 176, "y": 270, "label": ""}, {"id": "1100", "x": 270, "y": 158, "label": ""}, {"id": "1101", "x": 270, "y": 298, "label": ""}, {"id": "1110", "x": 316, "y": 130, "label": ""}, {"id": "1111", "x": 316, "y": 270, "label": ""}], "edges": [{"id": "0000-0001", "a": "0000", "b": "0001"}, {"id": "0000-0010", "a": "0000", "b": "0010"}, {"id": "0000-0100", "a": "0000", "b": "0100"}, {"id": "0000-1000", "a": "0000", "b": "1000"}, {"id": "0001-0011", "a": "0001", "b": "0011"}, {"id": "0001-0101", "a": "0001", "b": "0101"}, {"id": "0001-1001", "a": "0001", "b": "1001"}, {"id": "0010-0011", "a": "0010", "b": "0011"}, {"id": "0010-0110", "a": "0010", "b": "0110"}, {"id": "0010-1010", "a": "0010", "b": "1010"}, {"id": "0011-0111", "a": "0011", "b": "0111"}, {"id": "0011-1011", "a": "0011", "b": "1011"}, {"id": "0100-0101", "a": "0100", "b": "0101"}, {"id": "0100-0110", "a": "0100", "b": "0110"}, {"id": "0100-1100", "a": "0100", "b": "1100"}, {"id": "0101-0111", "a": "0101", "b": "0111"}, {"id": "0101-1101", "a": "0101", "b": "1101"}, {"id": "0110-0111", "a": "0110", "b": "0111"}, {"id": "0110-1110", "a": "0110", "b": "1110"}, {"id": "0111-1111", "a": "0111", "b": "1111"}, {"id": "1000-1001", "a": "1000", "b": "1001"}, {"id": "1000-1010", "a": "1000", "b": "1010"}, {"id": "1000-1100", "a": "1000", "b": "1100"}, {"id": "1001-1011", "a": "1001", "b": "1011"}, {"id": "1001-1101", "a": "1001", "b": "1101"}, {"id": "1010-1011", "a": "1010", "b": "1011"}, {"id": "1010-1110", "a": "1010", "b": "1110"}, {"id": "1011-1111", "a": "1011", "b": "1111"}, {"id": "1100-1101", "a": "1100", "b": "1101"}, {"id": "1100-1110", "a": "1100", "b": "1110"}, {"id": "1101-1111", "a": "1101", "b": "1111"}, {"id": "1110-1111", "a": "1110", "b": "1111"}], "steps": [{"show": ["0000-0001", "0000-0010", "0000-0100", "0000-1000", "0001-0011", "0001-0101", "0001-1001", "0010-0011", "0010-0110", "0010-1010", "0011-0111", "0011-1011", "0100-0101", "0100-0110", "0100-1100", "0101-0111", "0101-1101", "0110-0111", "0110-1110", "0111-1111", "1000-1001", "1000-1010", "1000-1100", "1001-1011", "1001-1101", "1010-1011", "1010-1110", "1011-1111", "1100-1101", "1100-1110", "1101-1111", "1110-1111"], "hl": [], "hn": {}, "text": "Q₄: 16 vertices. Two vertices are joined if their labels differ in one digit."}, {"show": ["0000-0001", "0000-0010", "0000-0100", "0000-1000", "0001-0011", "0001-0101", "0001-1001", "0010-0011", "0010-0110", "0010-1010", "0011-0111", "0011-1011", "0100-0101", "0100-0110", "0100-1100", "0101-0111", "0101-1101", "0110-0111", "0110-1110", "0111-1111", "1000-1001", "1000-1010", "1000-1100", "1001-1011", "1001-1101", "1010-1011", "1010-1110", "1011-1111", "1100-1101", "1100-1110", "1101-1111", "1110-1111"], "hl": ["0000-0001", "0001-0011", "0010-0011", "0010-0110", "0110-0111", "0101-0111", "0100-0101", "0100-1100", "1100-1101", "1101-1111", "1110-1111", "1010-1110", "1010-1011", "1001-1011", "1000-1001", "0000-1000"], "hn": {}, "text": "Change one digit at a time (Gray code). The 16 labels form a Hamiltonian cycle."}]};
  window.VIZ_CONFIGS['s9-q98'] = {"kind": "graph", "label": "Fleury on the graph of Q98", "w": 400, "h": 320, "r": 16, "nodes": [{"id": "1", "x": 70, "y": 110, "label": "1"}, {"id": "2", "x": 140, "y": 40, "label": "2"}, {"id": "3", "x": 260, "y": 40, "label": "3"}, {"id": "4", "x": 330, "y": 110, "label": "4"}, {"id": "8", "x": 70, "y": 210, "label": "8"}, {"id": "5", "x": 330, "y": 210, "label": "5"}, {"id": "7", "x": 140, "y": 280, "label": "7"}, {"id": "6", "x": 260, "y": 280, "label": "6"}], "edges": [{"id": "1-2", "a": "1", "b": "2"}, {"id": "1-6", "a": "1", "b": "6"}, {"id": "2-3", "a": "2", "b": "3"}, {"id": "2-6", "a": "2", "b": "6"}, {"id": "2-5", "a": "2", "b": "5"}, {"id": "3-4", "a": "3", "b": "4"}, {"id": "3-8", "a": "3", "b": "8"}, {"id": "3-7", "a": "3", "b": "7"}, {"id": "4-7", "a": "4", "b": "7"}, {"id": "5-6", "a": "5", "b": "6"}, {"id": "6-7", "a": "6", "b": "7"}, {"id": "7-8", "a": "7", "b": "8"}], "steps": [{"show": ["1-2", "1-6", "2-3", "2-5", "2-6", "3-4", "3-7", "3-8", "4-7", "5-6", "6-7", "7-8"], "hl": [], "hn": {"1": "c1"}, "text": "All degrees are even (2 or 4). Start at vertex 1."}, {"show": ["1-2", "1-6", "2-3", "2-5", "2-6", "3-4", "3-7", "3-8", "4-7", "5-6", "6-7", "7-8"], "hl": ["1-2"], "hn": {"2": "c1"}, "text": "Go from 1 to 2 and delete that edge. Tour so far: 1, 2."}, {"show": ["1-6", "2-3", "2-5", "2-6", "3-4", "3-7", "3-8", "4-7", "5-6", "6-7", "7-8"], "hl": ["2-3"], "hn": {"3": "c1"}, "text": "Go from 2 to 3 and delete that edge. Tour so far: 1, 2, 3."}, {"show": ["1-6", "2-5", "2-6", "3-4", "3-7", "3-8", "4-7", "5-6", "6-7", "7-8"], "hl": ["3-4"], "hn": {"4": "c1"}, "text": "Go from 3 to 4 and delete that edge. Tour so far: 1, 2, 3, 4."}, {"show": ["1-6", "2-5", "2-6", "3-7", "3-8", "4-7", "5-6", "6-7", "7-8"], "hl": ["4-7"], "hn": {"7": "c1"}, "text": "Go from 4 to 7 and delete that edge. Tour so far: 1, 2, 3, 4, 7."}, {"show": ["1-6", "2-5", "2-6", "3-7", "3-8", "5-6", "6-7", "7-8"], "hl": ["3-7"], "hn": {"3": "c1"}, "text": "Go from 7 to 3 and delete that edge. Do not use the edge to 6: it is a bridge now. Tour so far: 1, 2, 3, 4, 7, 3."}, {"show": ["1-6", "2-5", "2-6", "3-8", "5-6", "6-7", "7-8"], "hl": ["3-8"], "hn": {"8": "c1"}, "text": "Go from 3 to 8 and delete that edge. Tour so far: 1, 2, 3, 4, 7, 3, 8."}, {"show": ["1-6", "2-5", "2-6", "5-6", "6-7", "7-8"], "hl": ["7-8"], "hn": {"7": "c1"}, "text": "Go from 8 to 7 and delete that edge. Tour so far: 1, 2, 3, 4, 7, 3, 8, 7."}, {"show": ["1-6", "2-5", "2-6", "5-6", "6-7"], "hl": ["6-7"], "hn": {"6": "c1"}, "text": "Go from 7 to 6 and delete that edge. Tour so far: 1, 2, 3, 4, 7, 3, 8, 7, 6."}, {"show": ["1-6", "2-5", "2-6", "5-6"], "hl": ["2-6"], "hn": {"2": "c1"}, "text": "Go from 6 to 2 and delete that edge. Do not use the edge to 1: it is a bridge now. Tour so far: 1, 2, 3, 4, 7, 3, 8, 7, 6, 2."}, {"show": ["1-6", "2-5", "5-6"], "hl": ["2-5"], "hn": {"5": "c1"}, "text": "Go from 2 to 5 and delete that edge. Tour so far: 1, 2, 3, 4, 7, 3, 8, 7, 6, 2, 5."}, {"show": ["1-6", "5-6"], "hl": ["5-6"], "hn": {"6": "c1"}, "text": "Go from 5 to 6 and delete that edge. Tour so far: 1, 2, 3, 4, 7, 3, 8, 7, 6, 2, 5, 6."}, {"show": ["1-6"], "hl": ["1-6"], "hn": {"1": "c1"}, "text": "Go from 6 to 1 and delete that edge. Tour so far: 1, 2, 3, 4, 7, 3, 8, 7, 6, 2, 5, 6, 1."}]};
  window.VIZ_CONFIGS['s9-q106'] = {"kind": "graph", "label": "Removing vertices from K₂,₃", "w": 400, "h": 300, "r": 16, "nodes": [{"id": "x", "x": 100, "y": 100, "label": "x"}, {"id": "y", "x": 100, "y": 200, "label": "y"}, {"id": "p", "x": 300, "y": 60, "label": "p"}, {"id": "q", "x": 300, "y": 150, "label": "q"}, {"id": "r", "x": 300, "y": 240, "label": "r"}], "edges": [{"id": "p-x", "a": "x", "b": "p"}, {"id": "q-x", "a": "x", "b": "q"}, {"id": "r-x", "a": "x", "b": "r"}, {"id": "p-y", "a": "y", "b": "p"}, {"id": "q-y", "a": "y", "b": "q"}, {"id": "r-y", "a": "y", "b": "r"}], "steps": [{"show": ["p-x", "q-x", "r-x", "p-y", "q-y", "r-y"], "hl": [], "hn": {"x": "c2", "y": "c2"}, "text": "Take S = {x, y}, two vertices."}, {"show": [], "hl": [], "hn": {"p": "c1", "q": "c1", "r": "c1"}, "text": "Remove S and its edges. Three separate vertices are left: 3 components."}, {"show": ["p-x", "q-x", "r-x", "p-y", "q-y", "r-y"], "hl": [], "hn": {"x": "c1", "y": "c1", "p": "c2", "q": "c2", "r": "c2"}, "text": "3 is more than |S| = 2. So K₂,₃ is not Hamiltonian."}]};
  window.VIZ_CONFIGS['s9-q112'] = {"kind": "graph", "label": "A 4-regular graph on 7 vertices", "w": 400, "h": 300, "r": 16, "nodes": [{"id": "0", "x": 200, "y": 35, "label": "0"}, {"id": "1", "x": 294, "y": 80, "label": "1"}, {"id": "2", "x": 317, "y": 182, "label": "2"}, {"id": "3", "x": 252, "y": 263, "label": "3"}, {"id": "4", "x": 148, "y": 263, "label": "4"}, {"id": "5", "x": 83, "y": 182, "label": "5"}, {"id": "6", "x": 106, "y": 80, "label": "6"}], "edges": [{"id": "0-2", "a": "0", "b": "2"}, {"id": "0-3", "a": "0", "b": "3"}, {"id": "0-4", "a": "0", "b": "4"}, {"id": "0-5", "a": "0", "b": "5"}, {"id": "1-3", "a": "1", "b": "3"}, {"id": "1-4", "a": "1", "b": "4"}, {"id": "1-5", "a": "1", "b": "5"}, {"id": "1-6", "a": "1", "b": "6"}, {"id": "2-4", "a": "2", "b": "4"}, {"id": "2-5", "a": "2", "b": "5"}, {"id": "2-6", "a": "2", "b": "6"}, {"id": "3-5", "a": "3", "b": "5"}, {"id": "3-6", "a": "3", "b": "6"}, {"id": "4-6", "a": "4", "b": "6"}], "steps": [{"show": ["0-2", "0-3", "0-4", "0-5", "1-3", "1-4", "1-5", "1-6", "2-4", "2-5", "2-6", "3-5", "3-6", "4-6"], "hl": [], "hn": {}, "text": "7 vertices, each of degree 4. Here k = 4 and 2k \u2212 1 = 7."}, {"show": ["0-2", "0-3", "0-4", "0-5", "1-3", "1-4", "1-5", "1-6", "2-4", "2-5", "2-6", "3-5", "3-6", "4-6"], "hl": ["0-2", "2-4", "4-6", "1-6", "1-3", "3-5", "0-5"], "hn": {}, "text": "The cycle 0, 2, 4, 6, 1, 3, 5 is Hamiltonian."}]};
  window.VIZ_CONFIGS['s9-pp51'] = {"kind": "graph", "label": "Three edge-disjoint Hamiltonian cycles in K₇", "w": 400, "h": 320, "r": 16, "nodes": [{"id": "0", "x": 200, "y": 30, "label": "0"}, {"id": "1", "x": 313, "y": 95, "label": "1"}, {"id": "2", "x": 313, "y": 225, "label": "2"}, {"id": "3", "x": 200, "y": 290, "label": "3"}, {"id": "4", "x": 87, "y": 225, "label": "4"}, {"id": "5", "x": 87, "y": 95, "label": "5"}, {"id": "z", "x": 200, "y": 160, "label": "\u221e"}], "edges": [{"id": "0-1", "a": "0", "b": "1"}, {"id": "0-2", "a": "0", "b": "2"}, {"id": "0-3", "a": "0", "b": "3"}, {"id": "0-4", "a": "0", "b": "4"}, {"id": "0-5", "a": "0", "b": "5"}, {"id": "0-z", "a": "0", "b": "z"}, {"id": "1-2", "a": "1", "b": "2"}, {"id": "1-3", "a": "1", "b": "3"}, {"id": "1-4", "a": "1", "b": "4"}, {"id": "1-5", "a": "1", "b": "5"}, {"id": "1-z", "a": "1", "b": "z"}, {"id": "2-3", "a": "2", "b": "3"}, {"id": "2-4", "a": "2", "b": "4"}, {"id": "2-5", "a": "2", "b": "5"}, {"id": "2-z", "a": "2", "b": "z"}, {"id": "3-4", "a": "3", "b": "4"}, {"id": "3-5", "a": "3", "b": "5"}, {"id": "3-z", "a": "3", "b": "z"}, {"id": "4-5", "a": "4", "b": "5"}, {"id": "4-z", "a": "4", "b": "z"}, {"id": "5-z", "a": "5", "b": "z"}], "steps": [{"show": ["0-1", "0-2", "0-3", "0-4", "0-5", "0-z", "1-2", "1-3", "1-4", "1-5", "1-z", "2-3", "2-4", "2-5", "2-z", "3-4", "3-5", "3-z", "4-5", "4-z", "5-z"], "hl": [], "hn": {}, "text": "K₇: six vertices on a circle and one vertex \u221e in the centre."}, {"show": ["0-1", "0-2", "0-3", "0-4", "0-5", "0-z", "1-2", "1-3", "1-4", "1-5", "1-z", "2-3", "2-4", "2-5", "2-z", "3-4", "3-5", "3-z", "4-5", "4-z", "5-z"], "hl": ["0-1", "1-5", "2-5", "2-4", "3-4", "3-z", "0-z"], "hn": {}, "text": "Cycle 1: \u221e, 0, 1, 5, 2, 4, 3, \u221e."}, {"show": ["0-1", "0-2", "0-3", "0-4", "0-5", "0-z", "1-2", "1-3", "1-4", "1-5", "1-z", "2-3", "2-4", "2-5", "2-z", "3-4", "3-5", "3-z", "4-5", "4-z", "5-z"], "hl": ["1-2", "0-2", "0-3", "3-5", "4-5", "4-z", "1-z"], "hn": {}, "text": "Cycle 2: \u221e, 1, 2, 0, 3, 5, 4, \u221e. It is cycle 1 turned by 1 step."}, {"show": ["0-1", "0-2", "0-3", "0-4", "0-5", "0-z", "1-2", "1-3", "1-4", "1-5", "1-z", "2-3", "2-4", "2-5", "2-z", "3-4", "3-5", "3-z", "4-5", "4-z", "5-z"], "hl": ["2-3", "1-3", "1-4", "0-4", "0-5", "5-z", "2-z"], "hn": {}, "text": "Cycle 3: \u221e, 2, 3, 1, 4, 0, 5, \u221e. It is cycle 1 turned by 2 steps."}]};
  window.VIZ_CONFIGS['s9-pp52'] = {"kind": "graph", "label": "Adding a new vertex", "w": 400, "h": 320, "r": 16, "nodes": [{"id": "x", "x": 100, "y": 100, "label": "x"}, {"id": "y", "x": 100, "y": 200, "label": "y"}, {"id": "p", "x": 300, "y": 60, "label": "p"}, {"id": "q", "x": 300, "y": 150, "label": "q"}, {"id": "r", "x": 300, "y": 240, "label": "r"}, {"id": "n", "x": 200, "y": 280, "label": "w"}], "edges": [{"id": "p-x", "a": "x", "b": "p"}, {"id": "q-x", "a": "x", "b": "q"}, {"id": "r-x", "a": "x", "b": "r"}, {"id": "p-y", "a": "y", "b": "p"}, {"id": "q-y", "a": "y", "b": "q"}, {"id": "r-y", "a": "y", "b": "r"}, {"id": "n-x", "a": "n", "b": "x"}, {"id": "n-y", "a": "n", "b": "y"}, {"id": "n-p", "a": "n", "b": "p"}, {"id": "n-q", "a": "n", "b": "q"}, {"id": "n-r", "a": "n", "b": "r"}], "steps": [{"show": ["p-x", "q-x", "r-x", "p-y", "q-y", "r-y"], "hl": [], "hn": {}, "text": "G has 5 vertices and every degree is at least 2 = (5 \u2212 1)/2."}, {"show": ["p-x", "q-x", "r-x", "p-y", "q-y", "r-y", "n-x", "n-y", "n-p", "n-q", "n-r"], "hl": ["n-x", "n-y", "n-p", "n-q", "n-r"], "hn": {}, "text": "Add a new vertex w joined to all of them. Now every degree is at least 3."}, {"show": ["p-x", "q-x", "r-x", "p-y", "q-y", "r-y", "n-x", "n-y", "n-p", "n-q", "n-r"], "hl": ["n-p", "p-x", "q-x", "q-y", "r-y", "n-r"], "hn": {}, "text": "Dirac gives a Hamiltonian cycle: w, p, x, q, y, r, w."}, {"show": ["p-x", "q-x", "r-x", "p-y", "q-y", "r-y"], "hl": ["p-x", "q-x", "q-y", "r-y"], "hn": {}, "text": "Delete w. The cycle opens into a path p, x, q, y, r through all of G."}]};
  window.VIZ_CONFIGS['s9-pet'] = {"kind": "graph", "label": "Petersen graph: girth and circumference", "w": 400, "h": 320, "r": 14, "nodes": [{"id": "0", "x": 200, "y": 30, "label": "0"}, {"id": "1", "x": 328, "y": 123, "label": "1"}, {"id": "2", "x": 279, "y": 274, "label": "2"}, {"id": "3", "x": 121, "y": 274, "label": "3"}, {"id": "4", "x": 72, "y": 123, "label": "4"}, {"id": "5", "x": 200, "y": 95, "label": "5"}, {"id": "6", "x": 267, "y": 143, "label": "6"}, {"id": "7", "x": 241, "y": 222, "label": "7"}, {"id": "8", "x": 159, "y": 222, "label": "8"}, {"id": "9", "x": 133, "y": 143, "label": "9"}], "edges": [{"id": "0-1", "a": "0", "b": "1"}, {"id": "1-2", "a": "1", "b": "2"}, {"id": "2-3", "a": "2", "b": "3"}, {"id": "3-4", "a": "3", "b": "4"}, {"id": "0-4", "a": "4", "b": "0"}, {"id": "5-7", "a": "5", "b": "7"}, {"id": "6-8", "a": "6", "b": "8"}, {"id": "7-9", "a": "7", "b": "9"}, {"id": "5-8", "a": "8", "b": "5"}, {"id": "6-9", "a": "9", "b": "6"}, {"id": "0-5", "a": "0", "b": "5"}, {"id": "1-6", "a": "1", "b": "6"}, {"id": "2-7", "a": "2", "b": "7"}, {"id": "3-8", "a": "3", "b": "8"}, {"id": "4-9", "a": "4", "b": "9"}], "steps": [{"show": ["0-1", "1-2", "2-3", "3-4", "0-4", "5-7", "6-8", "7-9", "5-8", "6-9", "0-5", "1-6", "2-7", "3-8", "4-9"], "hl": [], "hn": {}, "text": "The Petersen graph. Outer ring 0 to 4, inner star 5 to 9."}, {"show": ["0-1", "1-2", "2-3", "3-4", "0-4", "5-7", "6-8", "7-9", "5-8", "6-9", "0-5", "1-6", "2-7", "3-8", "4-9"], "hl": ["0-1", "1-2", "2-3", "3-4", "0-4"], "hn": {}, "text": "A shortest cycle has length 5. So the girth is 5."}, {"show": ["0-1", "1-2", "2-3", "3-4", "0-4", "5-7", "6-8", "7-9", "5-8", "6-9", "0-5", "1-6", "2-7", "3-8", "4-9"], "hl": ["0-5", "5-8", "6-8", "6-9", "4-9", "3-4", "2-3", "1-2", "0-1"], "hn": {}, "text": "A longest cycle has length 9: 0, 5, 8, 6, 9, 4, 3, 2, 1. So the circumference is 9."}]};
  window.VIZ_CONFIGS['s9-b1'] = {"kind": "graph", "label": "6 vertices and 7 edges with an Euler tour", "w": 400, "h": 300, "r": 16, "nodes": [{"id": "a", "x": 50, "y": 80, "label": "a"}, {"id": "b", "x": 50, "y": 220, "label": "b"}, {"id": "s", "x": 170, "y": 150, "label": "s"}, {"id": "c", "x": 260, "y": 60, "label": "c"}, {"id": "d", "x": 350, "y": 150, "label": "d"}, {"id": "e", "x": 260, "y": 240, "label": "e"}], "edges": [{"id": "a-b", "a": "a", "b": "b"}, {"id": "b-s", "a": "b", "b": "s"}, {"id": "a-s", "a": "a", "b": "s"}, {"id": "c-s", "a": "s", "b": "c"}, {"id": "c-d", "a": "c", "b": "d"}, {"id": "d-e", "a": "d", "b": "e"}, {"id": "e-s", "a": "e", "b": "s"}], "steps": [{"show": ["a-b", "b-s", "a-s", "c-s", "c-d", "d-e", "e-s"], "hl": [], "hn": {"s": "c1"}, "text": "A triangle and a 4-cycle that share the vertex s. 6 vertices, 7 edges."}, {"show": ["a-b", "b-s", "a-s", "c-s", "c-d", "d-e", "e-s"], "hl": ["a-b", "b-s", "a-s", "c-s", "c-d", "d-e", "e-s"], "hn": {"s": "c1"}, "text": "Every degree is even, so there is an Euler tour. 7 is odd, so claim (ii) is false."}]};
window.VIZ_CONFIGS['s3-across'] = {"kind": "graph", "label": "A vertex with 5 neighbours", "w": 400, "h": 300, "r": 18, "nodes": [{"id": "v", "x": 200, "y": 150, "label": "v"}, {"id": "1", "x": 60, "y": 70, "label": ""}, {"id": "2", "x": 60, "y": 230, "label": ""}, {"id": "3", "x": 340, "y": 50, "label": ""}, {"id": "4", "x": 340, "y": 150, "label": ""}, {"id": "5", "x": 340, "y": 250, "label": ""}], "edges": [{"id": "v1", "a": "v", "b": "1"}, {"id": "v2", "a": "v", "b": "2"}, {"id": "v3", "a": "v", "b": "3"}, {"id": "v4", "a": "v", "b": "4"}, {"id": "v5", "a": "v", "b": "5"}], "steps": [{"show": ["v1", "v2", "v3", "v4", "v5"], "hl": ["v1", "v2"], "hn": {"v": "c1", "1": "c1", "2": "c1", "3": "c2", "4": "c2", "5": "c2"}, "text": "v is green. It has 2 green neighbours (own) and 3 blue neighbours (across). 2 + 3 = 5."}, {"show": ["v1", "v2", "v3", "v4", "v5"], "hl": ["v3", "v4", "v5"], "hn": {"v": "c1", "1": "c1", "2": "c1", "3": "c2", "4": "c2", "5": "c2"}, "text": "own = 2 is not more than across = 3, so v stays. 3 is at least 5/2."}]};

/* ================= Wilson chapter 3: trees ================= */
  window.VIZ_CONFIGS['c3-t6'] = {"nr": 9, "kind": "graph", "label": "The six trees on six vertices", "w": 570, "h": 340, "r": 9, "nodes": [{"id": "t0v1", "x": 30, "y": 135, "label": ""}, {"id": "t0v2", "x": 62, "y": 135, "label": ""}, {"id": "t0v3", "x": 95, "y": 135, "label": ""}, {"id": "t0v4", "x": 128, "y": 135, "label": ""}, {"id": "t0v5", "x": 160, "y": 135, "label": ""}, {"id": "t0v0", "x": 95, "y": 25, "label": ""}, {"id": "t1v2", "x": 220, "y": 80, "label": ""}, {"id": "t1v3", "x": 263, "y": 80, "label": ""}, {"id": "t1v4", "x": 307, "y": 80, "label": ""}, {"id": "t1v5", "x": 350, "y": 135, "label": ""}, {"id": "t1v1", "x": 350, "y": 80, "label": ""}, {"id": "t1v0", "x": 285, "y": 25, "label": ""}, {"id": "t2v2", "x": 410, "y": 80, "label": ""}, {"id": "t2v3", "x": 453, "y": 80, "label": ""}, {"id": "t2v4", "x": 497, "y": 135, "label": ""}, {"id": "t2v5", "x": 540, "y": 135, "label": ""}, {"id": "t2v1", "x": 518, "y": 80, "label": ""}, {"id": "t2v0", "x": 461, "y": 25, "label": ""}, {"id": "t3v3", "x": 30, "y": 305, "label": ""}, {"id": "t3v4", "x": 95, "y": 305, "label": ""}, {"id": "t3v0", "x": 62, "y": 250, "label": ""}, {"id": "t3v5", "x": 160, "y": 305, "label": ""}, {"id": "t3v2", "x": 160, "y": 250, "label": ""}, {"id": "t3v1", "x": 111, "y": 195, "label": ""}, {"id": "t4v3", "x": 220, "y": 250, "label": ""}, {"id": "t4v4", "x": 285, "y": 305, "label": ""}, {"id": "t4v1", "x": 285, "y": 250, "label": ""}, {"id": "t4v5", "x": 350, "y": 305, "label": ""}, {"id": "t4v2", "x": 350, "y": 250, "label": ""}, {"id": "t4v0", "x": 285, "y": 195, "label": ""}, {"id": "t5v4", "x": 410, "y": 268, "label": ""}, {"id": "t5v0", "x": 410, "y": 232, "label": ""}, {"id": "t5v5", "x": 540, "y": 305, "label": ""}, {"id": "t5v3", "x": 540, "y": 268, "label": ""}, {"id": "t5v2", "x": 540, "y": 232, "label": ""}, {"id": "t5v1", "x": 475, "y": 195, "label": ""}], "edges": [{"id": "t0v0-t0v1", "a": "t0v1", "b": "t0v0"}, {"id": "t0v0-t0v2", "a": "t0v2", "b": "t0v0"}, {"id": "t0v0-t0v3", "a": "t0v3", "b": "t0v0"}, {"id": "t0v0-t0v4", "a": "t0v4", "b": "t0v0"}, {"id": "t0v0-t0v5", "a": "t0v0", "b": "t0v5"}, {"id": "t1v0-t1v2", "a": "t1v2", "b": "t1v0"}, {"id": "t1v0-t1v3", "a": "t1v3", "b": "t1v0"}, {"id": "t1v0-t1v4", "a": "t1v4", "b": "t1v0"}, {"id": "t1v0-t1v1", "a": "t1v0", "b": "t1v1"}, {"id": "t1v1-t1v5", "a": "t1v1", "b": "t1v5"}, {"id": "t2v0-t2v2", "a": "t2v2", "b": "t2v0"}, {"id": "t2v0-t2v3", "a": "t2v3", "b": "t2v0"}, {"id": "t2v0-t2v1", "a": "t2v0", "b": "t2v1"}, {"id": "t2v1-t2v4", "a": "t2v4", "b": "t2v1"}, {"id": "t2v1-t2v5", "a": "t2v1", "b": "t2v5"}, {"id": "t3v0-t3v3", "a": "t3v3", "b": "t3v0"}, {"id": "t3v0-t3v4", "a": "t3v4", "b": "t3v0"}, {"id": "t3v0-t3v1", "a": "t3v0", "b": "t3v1"}, {"id": "t3v1-t3v2", "a": "t3v1", "b": "t3v2"}, {"id": "t3v2-t3v5", "a": "t3v2", "b": "t3v5"}, {"id": "t4v0-t4v3", "a": "t4v3", "b": "t4v0"}, {"id": "t4v1-t4v4", "a": "t4v4", "b": "t4v1"}, {"id": "t4v0-t4v1", "a": "t4v1", "b": "t4v0"}, {"id": "t4v0-t4v2", "a": "t4v0", "b": "t4v2"}, {"id": "t4v2-t4v5", "a": "t4v2", "b": "t4v5"}, {"id": "t5v0-t5v4", "a": "t5v4", "b": "t5v0"}, {"id": "t5v0-t5v1", "a": "t5v0", "b": "t5v1"}, {"id": "t5v1-t5v2", "a": "t5v1", "b": "t5v2"}, {"id": "t5v2-t5v3", "a": "t5v2", "b": "t5v3"}, {"id": "t5v3-t5v5", "a": "t5v3", "b": "t5v5"}], "steps": [{"show": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5", "t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v1", "t1v1-t1v5", "t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v1", "t2v1-t2v4", "t2v1-t2v5", "t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v5", "t4v0-t4v3", "t4v1-t4v4", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v5", "t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v2", "t5v2-t5v3", "t5v3-t5v5"], "hl": [], "hn": {}, "text": "All 6 trees."}, {"show": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5", "t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v1", "t1v1-t1v5", "t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v1", "t2v1-t2v4", "t2v1-t2v5", "t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v5", "t4v0-t4v3", "t4v1-t4v4", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v5", "t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v2", "t5v2-t5v3", "t5v3-t5v5"], "hl": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5"], "hn": {}, "text": "Tree 1. Degrees: 5, 1, 1, 1, 1, 1."}, {"show": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5", "t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v1", "t1v1-t1v5", "t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v1", "t2v1-t2v4", "t2v1-t2v5", "t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v5", "t4v0-t4v3", "t4v1-t4v4", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v5", "t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v2", "t5v2-t5v3", "t5v3-t5v5"], "hl": ["t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v1", "t1v1-t1v5"], "hn": {}, "text": "Tree 2. Degrees: 4, 2, 1, 1, 1, 1."}, {"show": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5", "t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v1", "t1v1-t1v5", "t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v1", "t2v1-t2v4", "t2v1-t2v5", "t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v5", "t4v0-t4v3", "t4v1-t4v4", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v5", "t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v2", "t5v2-t5v3", "t5v3-t5v5"], "hl": ["t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v1", "t2v1-t2v4", "t2v1-t2v5"], "hn": {}, "text": "Tree 3. Degrees: 3, 3, 1, 1, 1, 1."}, {"show": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5", "t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v1", "t1v1-t1v5", "t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v1", "t2v1-t2v4", "t2v1-t2v5", "t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v5", "t4v0-t4v3", "t4v1-t4v4", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v5", "t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v2", "t5v2-t5v3", "t5v3-t5v5"], "hl": ["t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v5"], "hn": {}, "text": "Tree 4. Degrees: 3, 2, 2, 1, 1, 1."}, {"show": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5", "t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v1", "t1v1-t1v5", "t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v1", "t2v1-t2v4", "t2v1-t2v5", "t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v5", "t4v0-t4v3", "t4v1-t4v4", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v5", "t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v2", "t5v2-t5v3", "t5v3-t5v5"], "hl": ["t4v0-t4v3", "t4v1-t4v4", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v5"], "hn": {}, "text": "Tree 5. Degrees: 3, 2, 2, 1, 1, 1."}, {"show": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5", "t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v1", "t1v1-t1v5", "t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v1", "t2v1-t2v4", "t2v1-t2v5", "t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v5", "t4v0-t4v3", "t4v1-t4v4", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v5", "t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v2", "t5v2-t5v3", "t5v3-t5v5"], "hl": ["t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v2", "t5v2-t5v3", "t5v3-t5v5"], "hn": {}, "text": "Tree 6. Degrees: 2, 2, 2, 2, 1, 1."}]};
  window.VIZ_CONFIGS['c3-t7'] = {"nr": 9, "kind": "graph", "label": "The eleven trees on seven vertices", "w": 760, "h": 510, "r": 9, "nodes": [{"id": "t0v1", "x": 30, "y": 135, "label": ""}, {"id": "t0v2", "x": 56, "y": 135, "label": ""}, {"id": "t0v3", "x": 82, "y": 135, "label": ""}, {"id": "t0v4", "x": 108, "y": 135, "label": ""}, {"id": "t0v5", "x": 134, "y": 135, "label": ""}, {"id": "t0v6", "x": 160, "y": 135, "label": ""}, {"id": "t0v0", "x": 95, "y": 25, "label": ""}, {"id": "t1v2", "x": 220, "y": 80, "label": ""}, {"id": "t1v3", "x": 252, "y": 80, "label": ""}, {"id": "t1v4", "x": 285, "y": 80, "label": ""}, {"id": "t1v5", "x": 318, "y": 80, "label": ""}, {"id": "t1v6", "x": 350, "y": 135, "label": ""}, {"id": "t1v1", "x": 350, "y": 80, "label": ""}, {"id": "t1v0", "x": 285, "y": 25, "label": ""}, {"id": "t2v2", "x": 410, "y": 80, "label": ""}, {"id": "t2v3", "x": 442, "y": 80, "label": ""}, {"id": "t2v4", "x": 475, "y": 80, "label": ""}, {"id": "t2v5", "x": 508, "y": 135, "label": ""}, {"id": "t2v6", "x": 540, "y": 135, "label": ""}, {"id": "t2v1", "x": 524, "y": 80, "label": ""}, {"id": "t2v0", "x": 463, "y": 25, "label": ""}, {"id": "t3v3", "x": 600, "y": 135, "label": ""}, {"id": "t3v4", "x": 643, "y": 135, "label": ""}, {"id": "t3v5", "x": 687, "y": 135, "label": ""}, {"id": "t3v0", "x": 643, "y": 80, "label": ""}, {"id": "t3v6", "x": 730, "y": 135, "label": ""}, {"id": "t3v2", "x": 730, "y": 80, "label": ""}, {"id": "t3v1", "x": 687, "y": 25, "label": ""}, {"id": "t4v3", "x": 30, "y": 250, "label": ""}, {"id": "t4v4", "x": 73, "y": 250, "label": ""}, {"id": "t4v5", "x": 117, "y": 305, "label": ""}, {"id": "t4v1", "x": 117, "y": 250, "label": ""}, {"id": "t4v6", "x": 160, "y": 305, "label": ""}, {"id": "t4v2", "x": 160, "y": 250, "label": ""}, {"id": "t4v0", "x": 95, "y": 195, "label": ""}, {"id": "t5v3", "x": 220, "y": 305, "label": ""}, {"id": "t5v4", "x": 263, "y": 305, "label": ""}, {"id": "t5v0", "x": 242, "y": 250, "label": ""}, {"id": "t5v5", "x": 307, "y": 250, "label": ""}, {"id": "t5v6", "x": 350, "y": 305, "label": ""}, {"id": "t5v2", "x": 350, "y": 250, "label": ""}, {"id": "t5v1", "x": 299, "y": 195, "label": ""}, {"id": "t6v3", "x": 410, "y": 305, "label": ""}, {"id": "t6v4", "x": 453, "y": 305, "label": ""}, {"id": "t6v0", "x": 432, "y": 250, "label": ""}, {"id": "t6v5", "x": 497, "y": 305, "label": ""}, {"id": "t6v6", "x": 540, "y": 305, "label": ""}, {"id": "t6v2", "x": 518, "y": 250, "label": ""}, {"id": "t6v1", "x": 475, "y": 195, "label": ""}, {"id": "t7v4", "x": 600, "y": 268, "label": ""}, {"id": "t7v5", "x": 665, "y": 268, "label": ""}, {"id": "t7v0", "x": 632, "y": 232, "label": ""}, {"id": "t7v6", "x": 730, "y": 305, "label": ""}, {"id": "t7v3", "x": 730, "y": 268, "label": ""}, {"id": "t7v2", "x": 730, "y": 232, "label": ""}, {"id": "t7v1", "x": 681, "y": 195, "label": ""}, {"id": "t8v4", "x": 30, "y": 402, "label": ""}, {"id": "t8v5", "x": 95, "y": 438, "label": ""}, {"id": "t8v1", "x": 95, "y": 402, "label": ""}, {"id": "t8v6", "x": 160, "y": 475, "label": ""}, {"id": "t8v3", "x": 160, "y": 438, "label": ""}, {"id": "t8v2", "x": 160, "y": 402, "label": ""}, {"id": "t8v0", "x": 95, "y": 365, "label": ""}, {"id": "t9v4", "x": 220, "y": 475, "label": ""}, {"id": "t9v0", "x": 220, "y": 420, "label": ""}, {"id": "t9v5", "x": 285, "y": 475, "label": ""}, {"id": "t9v2", "x": 285, "y": 420, "label": ""}, {"id": "t9v6", "x": 350, "y": 475, "label": ""}, {"id": "t9v3", "x": 350, "y": 420, "label": ""}, {"id": "t9v1", "x": 285, "y": 365, "label": ""}, {"id": "t10v5", "x": 410, "y": 475, "label": ""}, {"id": "t10v0", "x": 410, "y": 438, "label": ""}, {"id": "t10v1", "x": 410, "y": 402, "label": ""}, {"id": "t10v6", "x": 540, "y": 475, "label": ""}, {"id": "t10v4", "x": 540, "y": 438, "label": ""}, {"id": "t10v3", "x": 540, "y": 402, "label": ""}, {"id": "t10v2", "x": 475, "y": 365, "label": ""}], "edges": [{"id": "t0v0-t0v1", "a": "t0v1", "b": "t0v0"}, {"id": "t0v0-t0v2", "a": "t0v2", "b": "t0v0"}, {"id": "t0v0-t0v3", "a": "t0v3", "b": "t0v0"}, {"id": "t0v0-t0v4", "a": "t0v4", "b": "t0v0"}, {"id": "t0v0-t0v5", "a": "t0v5", "b": "t0v0"}, {"id": "t0v0-t0v6", "a": "t0v0", "b": "t0v6"}, {"id": "t1v0-t1v2", "a": "t1v2", "b": "t1v0"}, {"id": "t1v0-t1v3", "a": "t1v3", "b": "t1v0"}, {"id": "t1v0-t1v4", "a": "t1v4", "b": "t1v0"}, {"id": "t1v0-t1v5", "a": "t1v5", "b": "t1v0"}, {"id": "t1v0-t1v1", "a": "t1v0", "b": "t1v1"}, {"id": "t1v1-t1v6", "a": "t1v1", "b": "t1v6"}, {"id": "t2v0-t2v2", "a": "t2v2", "b": "t2v0"}, {"id": "t2v0-t2v3", "a": "t2v3", "b": "t2v0"}, {"id": "t2v0-t2v4", "a": "t2v4", "b": "t2v0"}, {"id": "t2v0-t2v1", "a": "t2v0", "b": "t2v1"}, {"id": "t2v1-t2v5", "a": "t2v5", "b": "t2v1"}, {"id": "t2v1-t2v6", "a": "t2v1", "b": "t2v6"}, {"id": "t3v0-t3v3", "a": "t3v3", "b": "t3v0"}, {"id": "t3v0-t3v4", "a": "t3v4", "b": "t3v0"}, {"id": "t3v0-t3v5", "a": "t3v5", "b": "t3v0"}, {"id": "t3v0-t3v1", "a": "t3v0", "b": "t3v1"}, {"id": "t3v1-t3v2", "a": "t3v1", "b": "t3v2"}, {"id": "t3v2-t3v6", "a": "t3v2", "b": "t3v6"}, {"id": "t4v0-t4v3", "a": "t4v3", "b": "t4v0"}, {"id": "t4v0-t4v4", "a": "t4v4", "b": "t4v0"}, {"id": "t4v1-t4v5", "a": "t4v5", "b": "t4v1"}, {"id": "t4v0-t4v1", "a": "t4v1", "b": "t4v0"}, {"id": "t4v0-t4v2", "a": "t4v0", "b": "t4v2"}, {"id": "t4v2-t4v6", "a": "t4v2", "b": "t4v6"}, {"id": "t5v0-t5v3", "a": "t5v3", "b": "t5v0"}, {"id": "t5v0-t5v4", "a": "t5v4", "b": "t5v0"}, {"id": "t5v0-t5v1", "a": "t5v0", "b": "t5v1"}, {"id": "t5v1-t5v5", "a": "t5v5", "b": "t5v1"}, {"id": "t5v1-t5v2", "a": "t5v1", "b": "t5v2"}, {"id": "t5v2-t5v6", "a": "t5v2", "b": "t5v6"}, {"id": "t6v0-t6v3", "a": "t6v3", "b": "t6v0"}, {"id": "t6v0-t6v4", "a": "t6v4", "b": "t6v0"}, {"id": "t6v0-t6v1", "a": "t6v0", "b": "t6v1"}, {"id": "t6v1-t6v2", "a": "t6v1", "b": "t6v2"}, {"id": "t6v2-t6v5", "a": "t6v5", "b": "t6v2"}, {"id": "t6v2-t6v6", "a": "t6v2", "b": "t6v6"}, {"id": "t7v0-t7v4", "a": "t7v4", "b": "t7v0"}, {"id": "t7v0-t7v5", "a": "t7v5", "b": "t7v0"}, {"id": "t7v0-t7v1", "a": "t7v0", "b": "t7v1"}, {"id": "t7v1-t7v2", "a": "t7v1", "b": "t7v2"}, {"id": "t7v2-t7v3", "a": "t7v2", "b": "t7v3"}, {"id": "t7v3-t7v6", "a": "t7v3", "b": "t7v6"}, {"id": "t8v0-t8v4", "a": "t8v4", "b": "t8v0"}, {"id": "t8v1-t8v5", "a": "t8v5", "b": "t8v1"}, {"id": "t8v0-t8v1", "a": "t8v1", "b": "t8v0"}, {"id": "t8v0-t8v2", "a": "t8v0", "b": "t8v2"}, {"id": "t8v2-t8v3", "a": "t8v2", "b": "t8v3"}, {"id": "t8v3-t8v6", "a": "t8v3", "b": "t8v6"}, {"id": "t9v0-t9v4", "a": "t9v4", "b": "t9v0"}, {"id": "t9v0-t9v1", "a": "t9v0", "b": "t9v1"}, {"id": "t9v2-t9v5", "a": "t9v5", "b": "t9v2"}, {"id": "t9v1-t9v2", "a": "t9v2", "b": "t9v1"}, {"id": "t9v1-t9v3", "a": "t9v1", "b": "t9v3"}, {"id": "t9v3-t9v6", "a": "t9v3", "b": "t9v6"}, {"id": "t10v0-t10v5", "a": "t10v5", "b": "t10v0"}, {"id": "t10v0-t10v1", "a": "t10v0", "b": "t10v1"}, {"id": "t10v1-t10v2", "a": "t10v1", "b": "t10v2"}, {"id": "t10v2-t10v3", "a": "t10v2", "b": "t10v3"}, {"id": "t10v3-t10v4", "a": "t10v3", "b": "t10v4"}, {"id": "t10v4-t10v6", "a": "t10v4", "b": "t10v6"}], "steps": [{"show": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5", "t0v0-t0v6", "t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v5", "t1v0-t1v1", "t1v1-t1v6", "t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v4", "t2v0-t2v1", "t2v1-t2v5", "t2v1-t2v6", "t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v5", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v6", "t4v0-t4v3", "t4v0-t4v4", "t4v1-t4v5", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v6", "t5v0-t5v3", "t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v5", "t5v1-t5v2", "t5v2-t5v6", "t6v0-t6v3", "t6v0-t6v4", "t6v0-t6v1", "t6v1-t6v2", "t6v2-t6v5", "t6v2-t6v6", "t7v0-t7v4", "t7v0-t7v5", "t7v0-t7v1", "t7v1-t7v2", "t7v2-t7v3", "t7v3-t7v6", "t8v0-t8v4", "t8v1-t8v5", "t8v0-t8v1", "t8v0-t8v2", "t8v2-t8v3", "t8v3-t8v6", "t9v0-t9v4", "t9v0-t9v1", "t9v2-t9v5", "t9v1-t9v2", "t9v1-t9v3", "t9v3-t9v6", "t10v0-t10v5", "t10v0-t10v1", "t10v1-t10v2", "t10v2-t10v3", "t10v3-t10v4", "t10v4-t10v6"], "hl": [], "hn": {}, "text": "All 11 trees."}, {"show": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5", "t0v0-t0v6", "t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v5", "t1v0-t1v1", "t1v1-t1v6", "t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v4", "t2v0-t2v1", "t2v1-t2v5", "t2v1-t2v6", "t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v5", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v6", "t4v0-t4v3", "t4v0-t4v4", "t4v1-t4v5", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v6", "t5v0-t5v3", "t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v5", "t5v1-t5v2", "t5v2-t5v6", "t6v0-t6v3", "t6v0-t6v4", "t6v0-t6v1", "t6v1-t6v2", "t6v2-t6v5", "t6v2-t6v6", "t7v0-t7v4", "t7v0-t7v5", "t7v0-t7v1", "t7v1-t7v2", "t7v2-t7v3", "t7v3-t7v6", "t8v0-t8v4", "t8v1-t8v5", "t8v0-t8v1", "t8v0-t8v2", "t8v2-t8v3", "t8v3-t8v6", "t9v0-t9v4", "t9v0-t9v1", "t9v2-t9v5", "t9v1-t9v2", "t9v1-t9v3", "t9v3-t9v6", "t10v0-t10v5", "t10v0-t10v1", "t10v1-t10v2", "t10v2-t10v3", "t10v3-t10v4", "t10v4-t10v6"], "hl": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5", "t0v0-t0v6"], "hn": {}, "text": "Tree 1. Degrees: 6, 1, 1, 1, 1, 1, 1."}, {"show": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5", "t0v0-t0v6", "t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v5", "t1v0-t1v1", "t1v1-t1v6", "t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v4", "t2v0-t2v1", "t2v1-t2v5", "t2v1-t2v6", "t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v5", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v6", "t4v0-t4v3", "t4v0-t4v4", "t4v1-t4v5", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v6", "t5v0-t5v3", "t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v5", "t5v1-t5v2", "t5v2-t5v6", "t6v0-t6v3", "t6v0-t6v4", "t6v0-t6v1", "t6v1-t6v2", "t6v2-t6v5", "t6v2-t6v6", "t7v0-t7v4", "t7v0-t7v5", "t7v0-t7v1", "t7v1-t7v2", "t7v2-t7v3", "t7v3-t7v6", "t8v0-t8v4", "t8v1-t8v5", "t8v0-t8v1", "t8v0-t8v2", "t8v2-t8v3", "t8v3-t8v6", "t9v0-t9v4", "t9v0-t9v1", "t9v2-t9v5", "t9v1-t9v2", "t9v1-t9v3", "t9v3-t9v6", "t10v0-t10v5", "t10v0-t10v1", "t10v1-t10v2", "t10v2-t10v3", "t10v3-t10v4", "t10v4-t10v6"], "hl": ["t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v5", "t1v0-t1v1", "t1v1-t1v6"], "hn": {}, "text": "Tree 2. Degrees: 5, 2, 1, 1, 1, 1, 1."}, {"show": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5", "t0v0-t0v6", "t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v5", "t1v0-t1v1", "t1v1-t1v6", "t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v4", "t2v0-t2v1", "t2v1-t2v5", "t2v1-t2v6", "t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v5", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v6", "t4v0-t4v3", "t4v0-t4v4", "t4v1-t4v5", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v6", "t5v0-t5v3", "t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v5", "t5v1-t5v2", "t5v2-t5v6", "t6v0-t6v3", "t6v0-t6v4", "t6v0-t6v1", "t6v1-t6v2", "t6v2-t6v5", "t6v2-t6v6", "t7v0-t7v4", "t7v0-t7v5", "t7v0-t7v1", "t7v1-t7v2", "t7v2-t7v3", "t7v3-t7v6", "t8v0-t8v4", "t8v1-t8v5", "t8v0-t8v1", "t8v0-t8v2", "t8v2-t8v3", "t8v3-t8v6", "t9v0-t9v4", "t9v0-t9v1", "t9v2-t9v5", "t9v1-t9v2", "t9v1-t9v3", "t9v3-t9v6", "t10v0-t10v5", "t10v0-t10v1", "t10v1-t10v2", "t10v2-t10v3", "t10v3-t10v4", "t10v4-t10v6"], "hl": ["t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v4", "t2v0-t2v1", "t2v1-t2v5", "t2v1-t2v6"], "hn": {}, "text": "Tree 3. Degrees: 4, 3, 1, 1, 1, 1, 1."}, {"show": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5", "t0v0-t0v6", "t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v5", "t1v0-t1v1", "t1v1-t1v6", "t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v4", "t2v0-t2v1", "t2v1-t2v5", "t2v1-t2v6", "t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v5", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v6", "t4v0-t4v3", "t4v0-t4v4", "t4v1-t4v5", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v6", "t5v0-t5v3", "t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v5", "t5v1-t5v2", "t5v2-t5v6", "t6v0-t6v3", "t6v0-t6v4", "t6v0-t6v1", "t6v1-t6v2", "t6v2-t6v5", "t6v2-t6v6", "t7v0-t7v4", "t7v0-t7v5", "t7v0-t7v1", "t7v1-t7v2", "t7v2-t7v3", "t7v3-t7v6", "t8v0-t8v4", "t8v1-t8v5", "t8v0-t8v1", "t8v0-t8v2", "t8v2-t8v3", "t8v3-t8v6", "t9v0-t9v4", "t9v0-t9v1", "t9v2-t9v5", "t9v1-t9v2", "t9v1-t9v3", "t9v3-t9v6", "t10v0-t10v5", "t10v0-t10v1", "t10v1-t10v2", "t10v2-t10v3", "t10v3-t10v4", "t10v4-t10v6"], "hl": ["t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v5", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v6"], "hn": {}, "text": "Tree 4. Degrees: 4, 2, 2, 1, 1, 1, 1."}, {"show": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5", "t0v0-t0v6", "t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v5", "t1v0-t1v1", "t1v1-t1v6", "t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v4", "t2v0-t2v1", "t2v1-t2v5", "t2v1-t2v6", "t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v5", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v6", "t4v0-t4v3", "t4v0-t4v4", "t4v1-t4v5", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v6", "t5v0-t5v3", "t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v5", "t5v1-t5v2", "t5v2-t5v6", "t6v0-t6v3", "t6v0-t6v4", "t6v0-t6v1", "t6v1-t6v2", "t6v2-t6v5", "t6v2-t6v6", "t7v0-t7v4", "t7v0-t7v5", "t7v0-t7v1", "t7v1-t7v2", "t7v2-t7v3", "t7v3-t7v6", "t8v0-t8v4", "t8v1-t8v5", "t8v0-t8v1", "t8v0-t8v2", "t8v2-t8v3", "t8v3-t8v6", "t9v0-t9v4", "t9v0-t9v1", "t9v2-t9v5", "t9v1-t9v2", "t9v1-t9v3", "t9v3-t9v6", "t10v0-t10v5", "t10v0-t10v1", "t10v1-t10v2", "t10v2-t10v3", "t10v3-t10v4", "t10v4-t10v6"], "hl": ["t4v0-t4v3", "t4v0-t4v4", "t4v1-t4v5", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v6"], "hn": {}, "text": "Tree 5. Degrees: 4, 2, 2, 1, 1, 1, 1."}, {"show": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5", "t0v0-t0v6", "t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v5", "t1v0-t1v1", "t1v1-t1v6", "t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v4", "t2v0-t2v1", "t2v1-t2v5", "t2v1-t2v6", "t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v5", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v6", "t4v0-t4v3", "t4v0-t4v4", "t4v1-t4v5", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v6", "t5v0-t5v3", "t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v5", "t5v1-t5v2", "t5v2-t5v6", "t6v0-t6v3", "t6v0-t6v4", "t6v0-t6v1", "t6v1-t6v2", "t6v2-t6v5", "t6v2-t6v6", "t7v0-t7v4", "t7v0-t7v5", "t7v0-t7v1", "t7v1-t7v2", "t7v2-t7v3", "t7v3-t7v6", "t8v0-t8v4", "t8v1-t8v5", "t8v0-t8v1", "t8v0-t8v2", "t8v2-t8v3", "t8v3-t8v6", "t9v0-t9v4", "t9v0-t9v1", "t9v2-t9v5", "t9v1-t9v2", "t9v1-t9v3", "t9v3-t9v6", "t10v0-t10v5", "t10v0-t10v1", "t10v1-t10v2", "t10v2-t10v3", "t10v3-t10v4", "t10v4-t10v6"], "hl": ["t5v0-t5v3", "t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v5", "t5v1-t5v2", "t5v2-t5v6"], "hn": {}, "text": "Tree 6. Degrees: 3, 3, 2, 1, 1, 1, 1."}, {"show": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5", "t0v0-t0v6", "t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v5", "t1v0-t1v1", "t1v1-t1v6", "t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v4", "t2v0-t2v1", "t2v1-t2v5", "t2v1-t2v6", "t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v5", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v6", "t4v0-t4v3", "t4v0-t4v4", "t4v1-t4v5", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v6", "t5v0-t5v3", "t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v5", "t5v1-t5v2", "t5v2-t5v6", "t6v0-t6v3", "t6v0-t6v4", "t6v0-t6v1", "t6v1-t6v2", "t6v2-t6v5", "t6v2-t6v6", "t7v0-t7v4", "t7v0-t7v5", "t7v0-t7v1", "t7v1-t7v2", "t7v2-t7v3", "t7v3-t7v6", "t8v0-t8v4", "t8v1-t8v5", "t8v0-t8v1", "t8v0-t8v2", "t8v2-t8v3", "t8v3-t8v6", "t9v0-t9v4", "t9v0-t9v1", "t9v2-t9v5", "t9v1-t9v2", "t9v1-t9v3", "t9v3-t9v6", "t10v0-t10v5", "t10v0-t10v1", "t10v1-t10v2", "t10v2-t10v3", "t10v3-t10v4", "t10v4-t10v6"], "hl": ["t6v0-t6v3", "t6v0-t6v4", "t6v0-t6v1", "t6v1-t6v2", "t6v2-t6v5", "t6v2-t6v6"], "hn": {}, "text": "Tree 7. Degrees: 3, 3, 2, 1, 1, 1, 1."}, {"show": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5", "t0v0-t0v6", "t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v5", "t1v0-t1v1", "t1v1-t1v6", "t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v4", "t2v0-t2v1", "t2v1-t2v5", "t2v1-t2v6", "t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v5", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v6", "t4v0-t4v3", "t4v0-t4v4", "t4v1-t4v5", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v6", "t5v0-t5v3", "t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v5", "t5v1-t5v2", "t5v2-t5v6", "t6v0-t6v3", "t6v0-t6v4", "t6v0-t6v1", "t6v1-t6v2", "t6v2-t6v5", "t6v2-t6v6", "t7v0-t7v4", "t7v0-t7v5", "t7v0-t7v1", "t7v1-t7v2", "t7v2-t7v3", "t7v3-t7v6", "t8v0-t8v4", "t8v1-t8v5", "t8v0-t8v1", "t8v0-t8v2", "t8v2-t8v3", "t8v3-t8v6", "t9v0-t9v4", "t9v0-t9v1", "t9v2-t9v5", "t9v1-t9v2", "t9v1-t9v3", "t9v3-t9v6", "t10v0-t10v5", "t10v0-t10v1", "t10v1-t10v2", "t10v2-t10v3", "t10v3-t10v4", "t10v4-t10v6"], "hl": ["t7v0-t7v4", "t7v0-t7v5", "t7v0-t7v1", "t7v1-t7v2", "t7v2-t7v3", "t7v3-t7v6"], "hn": {}, "text": "Tree 8. Degrees: 3, 2, 2, 2, 1, 1, 1."}, {"show": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5", "t0v0-t0v6", "t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v5", "t1v0-t1v1", "t1v1-t1v6", "t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v4", "t2v0-t2v1", "t2v1-t2v5", "t2v1-t2v6", "t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v5", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v6", "t4v0-t4v3", "t4v0-t4v4", "t4v1-t4v5", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v6", "t5v0-t5v3", "t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v5", "t5v1-t5v2", "t5v2-t5v6", "t6v0-t6v3", "t6v0-t6v4", "t6v0-t6v1", "t6v1-t6v2", "t6v2-t6v5", "t6v2-t6v6", "t7v0-t7v4", "t7v0-t7v5", "t7v0-t7v1", "t7v1-t7v2", "t7v2-t7v3", "t7v3-t7v6", "t8v0-t8v4", "t8v1-t8v5", "t8v0-t8v1", "t8v0-t8v2", "t8v2-t8v3", "t8v3-t8v6", "t9v0-t9v4", "t9v0-t9v1", "t9v2-t9v5", "t9v1-t9v2", "t9v1-t9v3", "t9v3-t9v6", "t10v0-t10v5", "t10v0-t10v1", "t10v1-t10v2", "t10v2-t10v3", "t10v3-t10v4", "t10v4-t10v6"], "hl": ["t8v0-t8v4", "t8v1-t8v5", "t8v0-t8v1", "t8v0-t8v2", "t8v2-t8v3", "t8v3-t8v6"], "hn": {}, "text": "Tree 9. Degrees: 3, 2, 2, 2, 1, 1, 1."}, {"show": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5", "t0v0-t0v6", "t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v5", "t1v0-t1v1", "t1v1-t1v6", "t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v4", "t2v0-t2v1", "t2v1-t2v5", "t2v1-t2v6", "t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v5", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v6", "t4v0-t4v3", "t4v0-t4v4", "t4v1-t4v5", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v6", "t5v0-t5v3", "t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v5", "t5v1-t5v2", "t5v2-t5v6", "t6v0-t6v3", "t6v0-t6v4", "t6v0-t6v1", "t6v1-t6v2", "t6v2-t6v5", "t6v2-t6v6", "t7v0-t7v4", "t7v0-t7v5", "t7v0-t7v1", "t7v1-t7v2", "t7v2-t7v3", "t7v3-t7v6", "t8v0-t8v4", "t8v1-t8v5", "t8v0-t8v1", "t8v0-t8v2", "t8v2-t8v3", "t8v3-t8v6", "t9v0-t9v4", "t9v0-t9v1", "t9v2-t9v5", "t9v1-t9v2", "t9v1-t9v3", "t9v3-t9v6", "t10v0-t10v5", "t10v0-t10v1", "t10v1-t10v2", "t10v2-t10v3", "t10v3-t10v4", "t10v4-t10v6"], "hl": ["t9v0-t9v4", "t9v0-t9v1", "t9v2-t9v5", "t9v1-t9v2", "t9v1-t9v3", "t9v3-t9v6"], "hn": {}, "text": "Tree 10. Degrees: 3, 2, 2, 2, 1, 1, 1."}, {"show": ["t0v0-t0v1", "t0v0-t0v2", "t0v0-t0v3", "t0v0-t0v4", "t0v0-t0v5", "t0v0-t0v6", "t1v0-t1v2", "t1v0-t1v3", "t1v0-t1v4", "t1v0-t1v5", "t1v0-t1v1", "t1v1-t1v6", "t2v0-t2v2", "t2v0-t2v3", "t2v0-t2v4", "t2v0-t2v1", "t2v1-t2v5", "t2v1-t2v6", "t3v0-t3v3", "t3v0-t3v4", "t3v0-t3v5", "t3v0-t3v1", "t3v1-t3v2", "t3v2-t3v6", "t4v0-t4v3", "t4v0-t4v4", "t4v1-t4v5", "t4v0-t4v1", "t4v0-t4v2", "t4v2-t4v6", "t5v0-t5v3", "t5v0-t5v4", "t5v0-t5v1", "t5v1-t5v5", "t5v1-t5v2", "t5v2-t5v6", "t6v0-t6v3", "t6v0-t6v4", "t6v0-t6v1", "t6v1-t6v2", "t6v2-t6v5", "t6v2-t6v6", "t7v0-t7v4", "t7v0-t7v5", "t7v0-t7v1", "t7v1-t7v2", "t7v2-t7v3", "t7v3-t7v6", "t8v0-t8v4", "t8v1-t8v5", "t8v0-t8v1", "t8v0-t8v2", "t8v2-t8v3", "t8v3-t8v6", "t9v0-t9v4", "t9v0-t9v1", "t9v2-t9v5", "t9v1-t9v2", "t9v1-t9v3", "t9v3-t9v6", "t10v0-t10v5", "t10v0-t10v1", "t10v1-t10v2", "t10v2-t10v3", "t10v3-t10v4", "t10v4-t10v6"], "hl": ["t10v0-t10v5", "t10v0-t10v1", "t10v1-t10v2", "t10v2-t10v3", "t10v3-t10v4", "t10v4-t10v6"], "hn": {}, "text": "Tree 11. Degrees: 2, 2, 2, 2, 2, 1, 1."}]};
  window.VIZ_CONFIGS['c3-eq'] = {"kind": "graph", "label": "One tree, several descriptions", "w": 400, "h": 300, "r": 15, "nodes": [{"id": "a", "x": 60, "y": 90, "label": "a"}, {"id": "b", "x": 150, "y": 150, "label": "b"}, {"id": "c", "x": 250, "y": 150, "label": "c"}, {"id": "d", "x": 340, "y": 90, "label": "d"}, {"id": "e", "x": 150, "y": 250, "label": "e"}, {"id": "f", "x": 340, "y": 230, "label": "f"}], "edges": [{"id": "a-b", "a": "a", "b": "b"}, {"id": "b-c", "a": "b", "b": "c"}, {"id": "c-d", "a": "c", "b": "d"}, {"id": "b-e", "a": "b", "b": "e"}, {"id": "c-f", "a": "c", "b": "f"}, {"id": "e-f", "a": "e", "b": "f"}], "steps": [{"show": ["a-b", "b-c", "c-d", "b-e", "c-f"], "hl": [], "hn": {}, "text": "A tree on 6 vertices: connected, no cycle, 6 \u2212 1 = 5 edges."}, {"show": ["a-b", "b-c", "c-d", "b-e", "c-f"], "hl": ["a-b", "b-c", "c-f"], "hn": {}, "text": "Between a and f there is exactly one path: a, b, c, f."}, {"show": ["a-b", "c-d", "b-e", "c-f"], "hl": [], "hn": {"a": "c1", "b": "c1", "e": "c1", "c": "c2", "d": "c2", "f": "c2"}, "text": "Every edge is a bridge. Delete bc and the tree falls into two parts."}, {"show": ["a-b", "b-c", "c-d", "b-e", "c-f", "e-f"], "hl": ["b-e", "b-c", "c-f", "e-f"], "hn": {}, "text": "Add one new edge ef. Exactly one cycle appears: e, b, c, f."}]};
  window.VIZ_CONFIGS['c3-count'] = {"kind": "graph", "label": "The two shapes on four vertices", "w": 400, "h": 230, "r": 15, "nodes": [{"id": "1", "x": 70, "y": 60, "label": ""}, {"id": "2", "x": 70, "y": 160, "label": ""}, {"id": "3", "x": 170, "y": 160, "label": ""}, {"id": "4", "x": 170, "y": 60, "label": ""}, {"id": "c", "x": 300, "y": 110, "label": ""}, {"id": "x", "x": 300, "y": 40, "label": ""}, {"id": "y", "x": 240, "y": 190, "label": ""}, {"id": "z", "x": 360, "y": 190, "label": ""}], "edges": [{"id": "1-2", "a": "1", "b": "2"}, {"id": "2-3", "a": "2", "b": "3"}, {"id": "3-4", "a": "3", "b": "4"}, {"id": "c-x", "a": "c", "b": "x"}, {"id": "c-y", "a": "c", "b": "y"}, {"id": "c-z", "a": "c", "b": "z"}], "steps": [{"show": ["1-2", "2-3", "3-4", "c-x", "c-y", "c-z"], "hl": ["1-2", "2-3", "3-4"], "hn": {}, "text": "A path. It can be labelled in 4!/2 = 12 ways."}, {"show": ["1-2", "2-3", "3-4", "c-x", "c-y", "c-z"], "hl": ["c-x", "c-y", "c-z"], "hn": {"c": "c1"}, "text": "A star. Only the centre label matters: 4 ways. In total 12 + 4 = 16."}]};
  window.VIZ_CONFIGS['c3-k4e'] = {"kind": "graph", "label": "The 8 spanning trees of K₄ minus an edge", "w": 400, "h": 300, "r": 15, "nodes": [{"id": "a", "x": 80, "y": 150, "label": "a"}, {"id": "b", "x": 320, "y": 150, "label": "b"}, {"id": "c", "x": 200, "y": 50, "label": "c"}, {"id": "d", "x": 200, "y": 250, "label": "d"}], "edges": [{"id": "a-b", "a": "a", "b": "b"}, {"id": "a-c", "a": "a", "b": "c"}, {"id": "a-d", "a": "a", "b": "d"}, {"id": "b-c", "a": "b", "b": "c"}, {"id": "b-d", "a": "b", "b": "d"}], "steps": [{"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": [], "hn": {}, "text": "K₄ \u2212 e: the edge cd is missing."}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": ["a-b", "a-c", "a-d"], "hn": {}, "text": "Spanning tree 1 of 8."}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": ["a-b", "a-c", "b-d"], "hn": {}, "text": "Spanning tree 2 of 8."}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": ["a-b", "a-d", "b-c"], "hn": {}, "text": "Spanning tree 3 of 8."}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": ["a-b", "b-c", "b-d"], "hn": {}, "text": "Spanning tree 4 of 8."}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": ["a-c", "a-d", "b-c"], "hn": {}, "text": "Spanning tree 5 of 8."}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": ["a-c", "a-d", "b-d"], "hn": {}, "text": "Spanning tree 6 of 8."}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": ["a-c", "b-c", "b-d"], "hn": {}, "text": "Spanning tree 7 of 8."}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": ["a-d", "b-c", "b-d"], "hn": {}, "text": "Spanning tree 8 of 8."}]};
  window.VIZ_CONFIGS['c3-search'] = {"kind": "graph", "label": "Searching a small tree", "w": 400, "h": 290, "r": 15, "nodes": [{"id": "d", "x": 50, "y": 240, "label": "d"}, {"id": "e", "x": 200, "y": 240, "label": "e"}, {"id": "b", "x": 125, "y": 140, "label": "b"}, {"id": "f", "x": 350, "y": 240, "label": "f"}, {"id": "c", "x": 350, "y": 140, "label": "c"}, {"id": "a", "x": 238, "y": 40, "label": "a"}], "edges": [{"id": "a-b", "a": "a", "b": "b"}, {"id": "a-c", "a": "a", "b": "c"}, {"id": "b-d", "a": "b", "b": "d"}, {"id": "b-e", "a": "b", "b": "e"}, {"id": "c-f", "a": "c", "b": "f"}], "steps": [{"show": ["a-b", "a-c", "b-d", "b-e", "c-f"], "hl": [], "hn": {"a": "c1"}, "text": "Breadth-first search, visit 1: a. Order so far: a."}, {"show": ["a-b", "a-c", "b-d", "b-e", "c-f"], "hl": ["a-b"], "hn": {"a": "c1", "b": "c1"}, "text": "Breadth-first search, visit 2: b. Order so far: a, b."}, {"show": ["a-b", "a-c", "b-d", "b-e", "c-f"], "hl": ["a-b", "a-c"], "hn": {"a": "c1", "b": "c1", "c": "c1"}, "text": "Breadth-first search, visit 3: c. Order so far: a, b, c."}, {"show": ["a-b", "a-c", "b-d", "b-e", "c-f"], "hl": ["a-b", "a-c", "b-d"], "hn": {"a": "c1", "b": "c1", "c": "c1", "d": "c1"}, "text": "Breadth-first search, visit 4: d. Order so far: a, b, c, d."}, {"show": ["a-b", "a-c", "b-d", "b-e", "c-f"], "hl": ["a-b", "a-c", "b-d", "b-e"], "hn": {"a": "c1", "b": "c1", "c": "c1", "d": "c1", "e": "c1"}, "text": "Breadth-first search, visit 5: e. Order so far: a, b, c, d, e."}, {"show": ["a-b", "a-c", "b-d", "b-e", "c-f"], "hl": ["a-b", "a-c", "b-d", "b-e", "c-f"], "hn": {"a": "c1", "b": "c1", "c": "c1", "d": "c1", "e": "c1", "f": "c1"}, "text": "Breadth-first search, visit 6: f. Order so far: a, b, c, d, e, f."}, {"show": ["a-b", "a-c", "b-d", "b-e", "c-f"], "hl": [], "hn": {"a": "c1"}, "text": "Depth-first search, visit 1: a. Order so far: a."}, {"show": ["a-b", "a-c", "b-d", "b-e", "c-f"], "hl": ["a-b"], "hn": {"a": "c1", "b": "c1"}, "text": "Depth-first search, visit 2: b. Order so far: a, b."}, {"show": ["a-b", "a-c", "b-d", "b-e", "c-f"], "hl": ["a-b", "b-d"], "hn": {"a": "c1", "b": "c1", "d": "c1"}, "text": "Depth-first search, visit 3: d. Order so far: a, b, d."}, {"show": ["a-b", "a-c", "b-d", "b-e", "c-f"], "hl": ["a-b", "b-d", "b-e"], "hn": {"a": "c1", "b": "c1", "d": "c1", "e": "c1"}, "text": "Depth-first search, visit 4: e. Order so far: a, b, d, e."}, {"show": ["a-b", "a-c", "b-d", "b-e", "c-f"], "hl": ["a-b", "b-d", "b-e", "a-c"], "hn": {"a": "c1", "b": "c1", "d": "c1", "e": "c1", "c": "c1"}, "text": "Depth-first search, visit 5: c. Order so far: a, b, d, e, c."}, {"show": ["a-b", "a-c", "b-d", "b-e", "c-f"], "hl": ["a-b", "b-d", "b-e", "a-c", "c-f"], "hn": {"a": "c1", "b": "c1", "d": "c1", "e": "c1", "c": "c1", "f": "c1"}, "text": "Depth-first search, visit 6: f. Order so far: a, b, d, e, c, f."}]};
  window.VIZ_CONFIGS['c3-f30'] = {"kind": "graph", "label": "Tree of Figure 3.30", "w": 500, "h": 310, "r": 15, "nodes": [{"id": "e", "x": 30, "y": 195, "label": "e"}, {"id": "f", "x": 118, "y": 195, "label": "f"}, {"id": "b", "x": 74, "y": 115, "label": "b"}, {"id": "g", "x": 206, "y": 195, "label": "g"}, {"id": "c", "x": 206, "y": 115, "label": "c"}, {"id": "h", "x": 294, "y": 195, "label": "h"}, {"id": "j", "x": 382, "y": 275, "label": "j"}, {"id": "k", "x": 470, "y": 275, "label": "k"}, {"id": "i", "x": 426, "y": 195, "label": "i"}, {"id": "d", "x": 360, "y": 115, "label": "d"}, {"id": "a", "x": 213, "y": 35, "label": "a"}], "edges": [{"id": "a-b", "a": "a", "b": "b"}, {"id": "a-c", "a": "a", "b": "c"}, {"id": "a-d", "a": "a", "b": "d"}, {"id": "b-e", "a": "b", "b": "e"}, {"id": "b-f", "a": "b", "b": "f"}, {"id": "c-g", "a": "c", "b": "g"}, {"id": "d-h", "a": "d", "b": "h"}, {"id": "d-i", "a": "d", "b": "i"}, {"id": "i-j", "a": "i", "b": "j"}, {"id": "i-k", "a": "i", "b": "k"}], "steps": [{"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": [], "hn": {"a": "c1"}, "text": "Breadth-first search, visit 1: a. Order so far: a."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": ["a-b"], "hn": {"a": "c1", "b": "c1"}, "text": "Breadth-first search, visit 2: b. Order so far: a, b."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": ["a-b", "a-c"], "hn": {"a": "c1", "b": "c1", "c": "c1"}, "text": "Breadth-first search, visit 3: c. Order so far: a, b, c."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": ["a-b", "a-c", "a-d"], "hn": {"a": "c1", "b": "c1", "c": "c1", "d": "c1"}, "text": "Breadth-first search, visit 4: d. Order so far: a, b, c, d."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": ["a-b", "a-c", "a-d", "b-e"], "hn": {"a": "c1", "b": "c1", "c": "c1", "d": "c1", "e": "c1"}, "text": "Breadth-first search, visit 5: e. Order so far: a, b, c, d, e."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": ["a-b", "a-c", "a-d", "b-e", "b-f"], "hn": {"a": "c1", "b": "c1", "c": "c1", "d": "c1", "e": "c1", "f": "c1"}, "text": "Breadth-first search, visit 6: f. Order so far: a, b, c, d, e, f."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g"], "hn": {"a": "c1", "b": "c1", "c": "c1", "d": "c1", "e": "c1", "f": "c1", "g": "c1"}, "text": "Breadth-first search, visit 7: g. Order so far: a, b, c, d, e, f, g."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h"], "hn": {"a": "c1", "b": "c1", "c": "c1", "d": "c1", "e": "c1", "f": "c1", "g": "c1", "h": "c1"}, "text": "Breadth-first search, visit 8: h. Order so far: a, b, c, d, e, f, g, h."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i"], "hn": {"a": "c1", "b": "c1", "c": "c1", "d": "c1", "e": "c1", "f": "c1", "g": "c1", "h": "c1", "i": "c1"}, "text": "Breadth-first search, visit 9: i. Order so far: a, b, c, d, e, f, g, h, i."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j"], "hn": {"a": "c1", "b": "c1", "c": "c1", "d": "c1", "e": "c1", "f": "c1", "g": "c1", "h": "c1", "i": "c1", "j": "c1"}, "text": "Breadth-first search, visit 10: j. Order so far: a, b, c, d, e, f, g, h, i, j."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hn": {"a": "c1", "b": "c1", "c": "c1", "d": "c1", "e": "c1", "f": "c1", "g": "c1", "h": "c1", "i": "c1", "j": "c1", "k": "c1"}, "text": "Breadth-first search, visit 11: k. Order so far: a, b, c, d, e, f, g, h, i, j, k."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": [], "hn": {"a": "c1"}, "text": "Depth-first search, visit 1: a. Order so far: a."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": ["a-b"], "hn": {"a": "c1", "b": "c1"}, "text": "Depth-first search, visit 2: b. Order so far: a, b."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": ["a-b", "b-e"], "hn": {"a": "c1", "b": "c1", "e": "c1"}, "text": "Depth-first search, visit 3: e. Order so far: a, b, e."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": ["a-b", "b-e", "b-f"], "hn": {"a": "c1", "b": "c1", "e": "c1", "f": "c1"}, "text": "Depth-first search, visit 4: f. Order so far: a, b, e, f."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": ["a-b", "b-e", "b-f", "a-c"], "hn": {"a": "c1", "b": "c1", "e": "c1", "f": "c1", "c": "c1"}, "text": "Depth-first search, visit 5: c. Order so far: a, b, e, f, c."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": ["a-b", "b-e", "b-f", "a-c", "c-g"], "hn": {"a": "c1", "b": "c1", "e": "c1", "f": "c1", "c": "c1", "g": "c1"}, "text": "Depth-first search, visit 6: g. Order so far: a, b, e, f, c, g."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": ["a-b", "b-e", "b-f", "a-c", "c-g", "a-d"], "hn": {"a": "c1", "b": "c1", "e": "c1", "f": "c1", "c": "c1", "g": "c1", "d": "c1"}, "text": "Depth-first search, visit 7: d. Order so far: a, b, e, f, c, g, d."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": ["a-b", "b-e", "b-f", "a-c", "c-g", "a-d", "d-h"], "hn": {"a": "c1", "b": "c1", "e": "c1", "f": "c1", "c": "c1", "g": "c1", "d": "c1", "h": "c1"}, "text": "Depth-first search, visit 8: h. Order so far: a, b, e, f, c, g, d, h."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": ["a-b", "b-e", "b-f", "a-c", "c-g", "a-d", "d-h", "d-i"], "hn": {"a": "c1", "b": "c1", "e": "c1", "f": "c1", "c": "c1", "g": "c1", "d": "c1", "h": "c1", "i": "c1"}, "text": "Depth-first search, visit 9: i. Order so far: a, b, e, f, c, g, d, h, i."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": ["a-b", "b-e", "b-f", "a-c", "c-g", "a-d", "d-h", "d-i", "i-j"], "hn": {"a": "c1", "b": "c1", "e": "c1", "f": "c1", "c": "c1", "g": "c1", "d": "c1", "h": "c1", "i": "c1", "j": "c1"}, "text": "Depth-first search, visit 10: j. Order so far: a, b, e, f, c, g, d, h, i, j."}, {"show": ["a-b", "a-c", "a-d", "b-e", "b-f", "c-g", "d-h", "d-i", "i-j", "i-k"], "hl": ["a-b", "b-e", "b-f", "a-c", "c-g", "a-d", "d-h", "d-i", "i-j", "i-k"], "hn": {"a": "c1", "b": "c1", "e": "c1", "f": "c1", "c": "c1", "g": "c1", "d": "c1", "h": "c1", "i": "c1", "j": "c1", "k": "c1"}, "text": "Depth-first search, visit 11: k. Order so far: a, b, e, f, c, g, d, h, i, j, k."}]};
  window.VIZ_CONFIGS['c3-f31'] = {"kind": "graph", "label": "Tree of Figure 3.31", "w": 500, "h": 380, "r": 15, "nodes": [{"id": "a", "x": 30, "y": 275, "label": "a"}, {"id": "g", "x": 30, "y": 195, "label": "g"}, {"id": "b", "x": 118, "y": 275, "label": "b"}, {"id": "c", "x": 206, "y": 275, "label": "c"}, {"id": "d", "x": 294, "y": 275, "label": "d"}, {"id": "h", "x": 206, "y": 195, "label": "h"}, {"id": "j", "x": 118, "y": 115, "label": "j"}, {"id": "e", "x": 382, "y": 275, "label": "e"}, {"id": "f", "x": 470, "y": 275, "label": "f"}, {"id": "i", "x": 426, "y": 195, "label": "i"}, {"id": "k", "x": 426, "y": 115, "label": "k"}, {"id": "l", "x": 272, "y": 35, "label": "l"}], "edges": [{"id": "j-l", "a": "l", "b": "j"}, {"id": "k-l", "a": "l", "b": "k"}, {"id": "g-j", "a": "j", "b": "g"}, {"id": "h-j", "a": "j", "b": "h"}, {"id": "a-g", "a": "g", "b": "a"}, {"id": "b-h", "a": "h", "b": "b"}, {"id": "c-h", "a": "h", "b": "c"}, {"id": "d-h", "a": "h", "b": "d"}, {"id": "i-k", "a": "k", "b": "i"}, {"id": "e-i", "a": "i", "b": "e"}, {"id": "f-i", "a": "i", "b": "f"}], "steps": [{"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": [], "hn": {"l": "c1"}, "text": "Breadth-first search, visit 1: l. Order so far: l."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l"], "hn": {"l": "c1", "j": "c1"}, "text": "Breadth-first search, visit 2: j. Order so far: l, j."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l", "k-l"], "hn": {"l": "c1", "j": "c1", "k": "c1"}, "text": "Breadth-first search, visit 3: k. Order so far: l, j, k."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l", "k-l", "g-j"], "hn": {"l": "c1", "j": "c1", "k": "c1", "g": "c1"}, "text": "Breadth-first search, visit 4: g. Order so far: l, j, k, g."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l", "k-l", "g-j", "h-j"], "hn": {"l": "c1", "j": "c1", "k": "c1", "g": "c1", "h": "c1"}, "text": "Breadth-first search, visit 5: h. Order so far: l, j, k, g, h."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l", "k-l", "g-j", "h-j", "i-k"], "hn": {"l": "c1", "j": "c1", "k": "c1", "g": "c1", "h": "c1", "i": "c1"}, "text": "Breadth-first search, visit 6: i. Order so far: l, j, k, g, h, i."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l", "k-l", "g-j", "h-j", "i-k", "a-g"], "hn": {"l": "c1", "j": "c1", "k": "c1", "g": "c1", "h": "c1", "i": "c1", "a": "c1"}, "text": "Breadth-first search, visit 7: a. Order so far: l, j, k, g, h, i, a."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l", "k-l", "g-j", "h-j", "i-k", "a-g", "b-h"], "hn": {"l": "c1", "j": "c1", "k": "c1", "g": "c1", "h": "c1", "i": "c1", "a": "c1", "b": "c1"}, "text": "Breadth-first search, visit 8: b. Order so far: l, j, k, g, h, i, a, b."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l", "k-l", "g-j", "h-j", "i-k", "a-g", "b-h", "c-h"], "hn": {"l": "c1", "j": "c1", "k": "c1", "g": "c1", "h": "c1", "i": "c1", "a": "c1", "b": "c1", "c": "c1"}, "text": "Breadth-first search, visit 9: c. Order so far: l, j, k, g, h, i, a, b, c."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l", "k-l", "g-j", "h-j", "i-k", "a-g", "b-h", "c-h", "d-h"], "hn": {"l": "c1", "j": "c1", "k": "c1", "g": "c1", "h": "c1", "i": "c1", "a": "c1", "b": "c1", "c": "c1", "d": "c1"}, "text": "Breadth-first search, visit 10: d. Order so far: l, j, k, g, h, i, a, b, c, d."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l", "k-l", "g-j", "h-j", "i-k", "a-g", "b-h", "c-h", "d-h", "e-i"], "hn": {"l": "c1", "j": "c1", "k": "c1", "g": "c1", "h": "c1", "i": "c1", "a": "c1", "b": "c1", "c": "c1", "d": "c1", "e": "c1"}, "text": "Breadth-first search, visit 11: e. Order so far: l, j, k, g, h, i, a, b, c, d, e."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l", "k-l", "g-j", "h-j", "i-k", "a-g", "b-h", "c-h", "d-h", "e-i", "f-i"], "hn": {"l": "c1", "j": "c1", "k": "c1", "g": "c1", "h": "c1", "i": "c1", "a": "c1", "b": "c1", "c": "c1", "d": "c1", "e": "c1", "f": "c1"}, "text": "Breadth-first search, visit 12: f. Order so far: l, j, k, g, h, i, a, b, c, d, e, f."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": [], "hn": {"l": "c1"}, "text": "Depth-first search, visit 1: l. Order so far: l."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l"], "hn": {"l": "c1", "j": "c1"}, "text": "Depth-first search, visit 2: j. Order so far: l, j."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l", "g-j"], "hn": {"l": "c1", "j": "c1", "g": "c1"}, "text": "Depth-first search, visit 3: g. Order so far: l, j, g."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l", "g-j", "a-g"], "hn": {"l": "c1", "j": "c1", "g": "c1", "a": "c1"}, "text": "Depth-first search, visit 4: a. Order so far: l, j, g, a."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l", "g-j", "a-g", "h-j"], "hn": {"l": "c1", "j": "c1", "g": "c1", "a": "c1", "h": "c1"}, "text": "Depth-first search, visit 5: h. Order so far: l, j, g, a, h."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l", "g-j", "a-g", "h-j", "b-h"], "hn": {"l": "c1", "j": "c1", "g": "c1", "a": "c1", "h": "c1", "b": "c1"}, "text": "Depth-first search, visit 6: b. Order so far: l, j, g, a, h, b."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l", "g-j", "a-g", "h-j", "b-h", "c-h"], "hn": {"l": "c1", "j": "c1", "g": "c1", "a": "c1", "h": "c1", "b": "c1", "c": "c1"}, "text": "Depth-first search, visit 7: c. Order so far: l, j, g, a, h, b, c."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l", "g-j", "a-g", "h-j", "b-h", "c-h", "d-h"], "hn": {"l": "c1", "j": "c1", "g": "c1", "a": "c1", "h": "c1", "b": "c1", "c": "c1", "d": "c1"}, "text": "Depth-first search, visit 8: d. Order so far: l, j, g, a, h, b, c, d."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l", "g-j", "a-g", "h-j", "b-h", "c-h", "d-h", "k-l"], "hn": {"l": "c1", "j": "c1", "g": "c1", "a": "c1", "h": "c1", "b": "c1", "c": "c1", "d": "c1", "k": "c1"}, "text": "Depth-first search, visit 9: k. Order so far: l, j, g, a, h, b, c, d, k."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l", "g-j", "a-g", "h-j", "b-h", "c-h", "d-h", "k-l", "i-k"], "hn": {"l": "c1", "j": "c1", "g": "c1", "a": "c1", "h": "c1", "b": "c1", "c": "c1", "d": "c1", "k": "c1", "i": "c1"}, "text": "Depth-first search, visit 10: i. Order so far: l, j, g, a, h, b, c, d, k, i."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l", "g-j", "a-g", "h-j", "b-h", "c-h", "d-h", "k-l", "i-k", "e-i"], "hn": {"l": "c1", "j": "c1", "g": "c1", "a": "c1", "h": "c1", "b": "c1", "c": "c1", "d": "c1", "k": "c1", "i": "c1", "e": "c1"}, "text": "Depth-first search, visit 11: e. Order so far: l, j, g, a, h, b, c, d, k, i, e."}, {"show": ["j-l", "k-l", "g-j", "h-j", "a-g", "b-h", "c-h", "d-h", "i-k", "e-i", "f-i"], "hl": ["j-l", "g-j", "a-g", "h-j", "b-h", "c-h", "d-h", "k-l", "i-k", "e-i", "f-i"], "hn": {"l": "c1", "j": "c1", "g": "c1", "a": "c1", "h": "c1", "b": "c1", "c": "c1", "d": "c1", "k": "c1", "i": "c1", "e": "c1", "f": "c1"}, "text": "Depth-first search, visit 12: f. Order so far: l, j, g, a, h, b, c, d, k, i, e, f."}]};
  window.VIZ_CONFIGS['c3-grow'] = {"kind": "graph", "label": "A graph that grows one vertex at a time", "w": 400, "h": 290, "r": 15, "nodes": [{"id": "0", "x": 60, "y": 240, "label": "0"}, {"id": "1", "x": 200, "y": 240, "label": "1"}, {"id": "2", "x": 130, "y": 140, "label": "2"}, {"id": "3", "x": 270, "y": 150, "label": "3"}, {"id": "4", "x": 60, "y": 60, "label": "4"}], "edges": [{"id": "0-1", "a": "0", "b": "1"}, {"id": "0-2", "a": "0", "b": "2"}, {"id": "1-2", "a": "1", "b": "2"}, {"id": "1-3", "a": "1", "b": "3"}, {"id": "2-3", "a": "2", "b": "3"}, {"id": "0-4", "a": "0", "b": "4"}, {"id": "2-4", "a": "2", "b": "4"}], "steps": [{"show": ["0-1"], "hl": ["0-1"], "hn": {"0": "c1", "1": "c2"}, "text": "Start: one edge 01. 2 vertices, 1 edge = 2\u00b72 \u2212 3."}, {"show": ["0-1", "0-2", "1-2"], "hl": ["0-2", "1-2"], "hn": {"0": "c1", "1": "c2", "2": "c3"}, "text": "Add vertex 2, joined to both ends of an edge. 3 edges."}, {"show": ["0-1", "0-2", "1-2", "1-3", "2-3"], "hl": ["1-3", "2-3"], "hn": {"0": "c1", "1": "c2", "2": "c3", "3": "c1"}, "text": "Add vertex 3 on edge 12. 5 edges. It gets the third colour."}, {"show": ["0-1", "0-2", "1-2", "1-3", "2-3", "0-4", "2-4"], "hl": ["0-4", "2-4"], "hn": {"0": "c1", "1": "c2", "2": "c3", "3": "c1", "4": "c2"}, "text": "Add vertex 4 on edge 02. 7 edges = 2\u00b75 \u2212 3, still connected, still 3 colours."}]};
  window.VIZ_CONFIGS['c3-forest'] = {"kind": "graph", "label": "Building a forest", "w": 400, "h": 300, "r": 15, "nodes": [{"id": "0", "x": 60, "y": 80, "label": "0"}, {"id": "1", "x": 180, "y": 50, "label": "1"}, {"id": "2", "x": 300, "y": 80, "label": "2"}, {"id": "3", "x": 60, "y": 220, "label": "3"}, {"id": "4", "x": 180, "y": 250, "label": "4"}, {"id": "5", "x": 300, "y": 220, "label": "5"}], "edges": [{"id": "0-1", "a": "0", "b": "1"}, {"id": "1-2", "a": "1", "b": "2"}, {"id": "0-2", "a": "0", "b": "2"}, {"id": "3-4", "a": "3", "b": "4"}, {"id": "2-3", "a": "2", "b": "3"}, {"id": "0-4", "a": "0", "b": "4"}, {"id": "4-5", "a": "4", "b": "5"}], "steps": [{"show": [], "hl": [], "hn": {}, "text": "6 vertices, no edges: 6 components."}, {"show": ["0-1"], "hl": ["0-1"], "hn": {}, "text": "Pair 01: different components, so add the edge. 1 edges, 5 components: their sum is 6."}, {"show": ["0-1", "1-2"], "hl": ["1-2"], "hn": {}, "text": "Pair 12: different components, so add the edge. 2 edges, 4 components: their sum is 6."}, {"show": ["0-1", "1-2", "0-2"], "hl": ["0-2"], "hn": {}, "text": "Pair 02: already connected. Skip it, or a cycle would appear."}, {"show": ["0-1", "1-2", "3-4"], "hl": ["3-4"], "hn": {}, "text": "Pair 34: different components, so add the edge. 3 edges, 3 components: their sum is 6."}, {"show": ["0-1", "1-2", "3-4", "2-3"], "hl": ["2-3"], "hn": {}, "text": "Pair 23: different components, so add the edge. 4 edges, 2 components: their sum is 6."}, {"show": ["0-1", "1-2", "3-4", "2-3", "0-4"], "hl": ["0-4"], "hn": {}, "text": "Pair 04: already connected. Skip it, or a cycle would appear."}, {"show": ["0-1", "1-2", "3-4", "2-3", "4-5"], "hl": ["4-5"], "hn": {}, "text": "Pair 45: different components, so add the edge. 5 edges, 1 components: their sum is 6."}]};
  window.VIZ_CONFIGS['c3-f34'] = {"kind": "graph", "label": "Spanning trees of Figure 3.4", "w": 400, "h": 300, "r": 15, "nodes": [{"id": "a", "x": 100, "y": 60, "label": "a"}, {"id": "b", "x": 300, "y": 60, "label": "b"}, {"id": "c", "x": 300, "y": 240, "label": "c"}, {"id": "d", "x": 100, "y": 240, "label": "d"}], "edges": [{"id": "a-b", "a": "a", "b": "b"}, {"id": "b-c", "a": "b", "b": "c"}, {"id": "c-d", "a": "c", "b": "d"}, {"id": "a-d", "a": "a", "b": "d"}, {"id": "a-c", "a": "a", "b": "c"}], "steps": [{"show": ["a-b", "b-c", "c-d", "a-d", "a-c"], "hl": [], "hn": {}, "text": "The graph. It has 8 spanning trees."}, {"show": ["a-b", "b-c", "c-d", "a-d", "a-c"], "hl": ["a-b", "b-c", "c-d"], "hn": {}, "text": "Tree 1 of 8: ab, bc, cd."}, {"show": ["a-b", "b-c", "c-d", "a-d", "a-c"], "hl": ["a-b", "b-c", "a-d"], "hn": {}, "text": "Tree 2 of 8: ab, bc, ad."}, {"show": ["a-b", "b-c", "c-d", "a-d", "a-c"], "hl": ["a-b", "c-d", "a-d"], "hn": {}, "text": "Tree 3 of 8: ab, cd, ad."}, {"show": ["a-b", "b-c", "c-d", "a-d", "a-c"], "hl": ["a-b", "c-d", "a-c"], "hn": {}, "text": "Tree 4 of 8: ab, cd, ac."}, {"show": ["a-b", "b-c", "c-d", "a-d", "a-c"], "hl": ["a-b", "a-d", "a-c"], "hn": {}, "text": "Tree 5 of 8: ab, ad, ac."}, {"show": ["a-b", "b-c", "c-d", "a-d", "a-c"], "hl": ["b-c", "c-d", "a-d"], "hn": {}, "text": "Tree 6 of 8: bc, cd, ad."}, {"show": ["a-b", "b-c", "c-d", "a-d", "a-c"], "hl": ["b-c", "c-d", "a-c"], "hn": {}, "text": "Tree 7 of 8: bc, cd, ac."}, {"show": ["a-b", "b-c", "c-d", "a-d", "a-c"], "hl": ["b-c", "a-d", "a-c"], "hn": {}, "text": "Tree 8 of 8: bc, ad, ac."}]};
  window.VIZ_CONFIGS['c3-f35'] = {"kind": "graph", "label": "Spanning trees of Figure 3.5", "w": 400, "h": 300, "r": 15, "nodes": [{"id": "a", "x": 70, "y": 60, "label": "a"}, {"id": "d", "x": 70, "y": 240, "label": "d"}, {"id": "e", "x": 200, "y": 150, "label": "e"}, {"id": "b", "x": 330, "y": 60, "label": "b"}, {"id": "c", "x": 330, "y": 240, "label": "c"}], "edges": [{"id": "a-d", "a": "a", "b": "d"}, {"id": "a-e", "a": "a", "b": "e"}, {"id": "d-e", "a": "d", "b": "e"}, {"id": "b-c", "a": "b", "b": "c"}, {"id": "b-e", "a": "b", "b": "e"}, {"id": "c-e", "a": "c", "b": "e"}], "steps": [{"show": ["a-d", "a-e", "d-e", "b-c", "b-e", "c-e"], "hl": [], "hn": {}, "text": "The graph. It has 9 spanning trees."}, {"show": ["a-d", "a-e", "d-e", "b-c", "b-e", "c-e"], "hl": ["a-d", "a-e", "b-c", "b-e"], "hn": {}, "text": "Tree 1 of 9: ad, ae, bc, be."}, {"show": ["a-d", "a-e", "d-e", "b-c", "b-e", "c-e"], "hl": ["a-d", "a-e", "b-c", "c-e"], "hn": {}, "text": "Tree 2 of 9: ad, ae, bc, ce."}, {"show": ["a-d", "a-e", "d-e", "b-c", "b-e", "c-e"], "hl": ["a-d", "a-e", "b-e", "c-e"], "hn": {}, "text": "Tree 3 of 9: ad, ae, be, ce."}, {"show": ["a-d", "a-e", "d-e", "b-c", "b-e", "c-e"], "hl": ["a-d", "d-e", "b-c", "b-e"], "hn": {}, "text": "Tree 4 of 9: ad, de, bc, be."}, {"show": ["a-d", "a-e", "d-e", "b-c", "b-e", "c-e"], "hl": ["a-d", "d-e", "b-c", "c-e"], "hn": {}, "text": "Tree 5 of 9: ad, de, bc, ce."}, {"show": ["a-d", "a-e", "d-e", "b-c", "b-e", "c-e"], "hl": ["a-d", "d-e", "b-e", "c-e"], "hn": {}, "text": "Tree 6 of 9: ad, de, be, ce."}, {"show": ["a-d", "a-e", "d-e", "b-c", "b-e", "c-e"], "hl": ["a-e", "d-e", "b-c", "b-e"], "hn": {}, "text": "Tree 7 of 9: ae, de, bc, be."}, {"show": ["a-d", "a-e", "d-e", "b-c", "b-e", "c-e"], "hl": ["a-e", "d-e", "b-c", "c-e"], "hn": {}, "text": "Tree 8 of 9: ae, de, bc, ce."}, {"show": ["a-d", "a-e", "d-e", "b-c", "b-e", "c-e"], "hl": ["a-e", "d-e", "b-e", "c-e"], "hn": {}, "text": "Tree 9 of 9: ae, de, be, ce."}]};
  window.VIZ_CONFIGS['c3-star'] = {"kind": "graph", "label": "A tree that is complete bipartite is a star", "w": 400, "h": 300, "r": 15, "nodes": [{"id": "s", "x": 200, "y": 150, "label": ""}, {"id": "0", "x": 200, "y": 40, "label": ""}, {"id": "1", "x": 305, "y": 116, "label": ""}, {"id": "2", "x": 265, "y": 239, "label": ""}, {"id": "3", "x": 135, "y": 239, "label": ""}, {"id": "4", "x": 95, "y": 116, "label": ""}], "edges": [{"id": "0-s", "a": "s", "b": "0"}, {"id": "1-s", "a": "s", "b": "1"}, {"id": "2-s", "a": "s", "b": "2"}, {"id": "3-s", "a": "s", "b": "3"}, {"id": "4-s", "a": "s", "b": "4"}], "steps": [{"show": ["0-s", "1-s", "2-s", "3-s", "4-s"], "hl": [], "hn": {"s": "c1", "0": "c2", "1": "c2", "2": "c2", "3": "c2", "4": "c2"}, "text": "K₁,₅: one centre joined to five leaves. 6 vertices, 5 edges: a tree."}]};
  window.VIZ_CONFIGS['c3-bridge'] = {"kind": "graph", "label": "An edge in every spanning tree", "w": 400, "h": 300, "r": 15, "nodes": [{"id": "u", "x": 100, "y": 150, "label": "u"}, {"id": "v", "x": 220, "y": 150, "label": "v"}, {"id": "p", "x": 40, "y": 70, "label": "p"}, {"id": "q", "x": 40, "y": 230, "label": "q"}, {"id": "w", "x": 320, "y": 80, "label": "w"}, {"id": "x", "x": 320, "y": 220, "label": "x"}], "edges": [{"id": "p-u", "a": "p", "b": "u"}, {"id": "q-u", "a": "q", "b": "u"}, {"id": "u-v", "a": "u", "b": "v"}, {"id": "v-w", "a": "v", "b": "w"}, {"id": "w-x", "a": "w", "b": "x"}, {"id": "v-x", "a": "v", "b": "x"}], "steps": [{"show": ["p-u", "q-u", "u-v", "v-w", "w-x", "v-x"], "hl": ["u-v"], "hn": {}, "text": "The edge uv is a bridge."}, {"show": ["p-u", "q-u", "u-v", "v-w", "w-x", "v-x"], "hl": ["p-u", "q-u", "u-v", "v-w", "w-x"], "hn": {}, "text": "One spanning tree. It uses uv."}, {"show": ["p-u", "q-u", "u-v", "v-w", "w-x", "v-x"], "hl": ["p-u", "q-u", "u-v", "v-x", "w-x"], "hn": {}, "text": "Another spanning tree. It uses uv too. Without uv the two sides cannot be joined."}, {"show": ["p-u", "q-u", "v-w", "w-x", "v-x"], "hl": [], "hn": {"p": "c1", "q": "c1", "u": "c1", "v": "c2", "w": "c2", "x": "c2"}, "text": "Delete uv: two components."}]};
  window.VIZ_CONFIGS['c3-c1'] = {"kind": "graph", "label": "A tree with one centre", "w": 400, "h": 300, "r": 15, "nodes": [{"id": "1", "x": 30, "y": 150, "label": "1"}, {"id": "2", "x": 87, "y": 150, "label": "2"}, {"id": "3", "x": 144, "y": 150, "label": "3"}, {"id": "4", "x": 201, "y": 150, "label": "4"}, {"id": "5", "x": 258, "y": 150, "label": "5"}, {"id": "6", "x": 315, "y": 150, "label": "6"}, {"id": "7", "x": 372, "y": 150, "label": "7"}], "edges": [{"id": "1-2", "a": "1", "b": "2"}, {"id": "2-3", "a": "2", "b": "3"}, {"id": "3-4", "a": "3", "b": "4"}, {"id": "4-5", "a": "4", "b": "5"}, {"id": "5-6", "a": "5", "b": "6"}, {"id": "6-7", "a": "6", "b": "7"}], "steps": [{"show": ["1-2", "2-3", "3-4", "4-5", "5-6", "6-7"], "hl": [], "hn": {}, "text": "A tree on 7 vertices."}, {"show": ["2-3", "3-4", "4-5", "5-6"], "hl": [], "hn": {}, "text": "Delete all end vertices: 1, 7."}, {"show": ["3-4", "4-5"], "hl": [], "hn": {}, "text": "Delete all end vertices: 2, 6."}, {"show": [], "hl": [], "hn": {}, "text": "Delete all end vertices: 3, 5."}, {"show": ["1-2", "2-3", "3-4", "4-5", "5-6", "6-7"], "hl": [], "hn": {"4": "c1"}, "text": "Left: 4. One centre."}]};
  window.VIZ_CONFIGS['c3-c2'] = {"kind": "graph", "label": "A tree with two centres", "w": 400, "h": 300, "r": 15, "nodes": [{"id": "1", "x": 35, "y": 180, "label": "1"}, {"id": "2", "x": 101, "y": 180, "label": "2"}, {"id": "3", "x": 167, "y": 180, "label": "3"}, {"id": "4", "x": 233, "y": 180, "label": "4"}, {"id": "5", "x": 299, "y": 180, "label": "5"}, {"id": "6", "x": 365, "y": 180, "label": "6"}, {"id": "7", "x": 101, "y": 90, "label": "7"}], "edges": [{"id": "1-2", "a": "1", "b": "2"}, {"id": "2-3", "a": "2", "b": "3"}, {"id": "3-4", "a": "3", "b": "4"}, {"id": "4-5", "a": "4", "b": "5"}, {"id": "5-6", "a": "5", "b": "6"}, {"id": "2-7", "a": "2", "b": "7"}], "steps": [{"show": ["1-2", "2-3", "3-4", "4-5", "5-6", "2-7"], "hl": [], "hn": {}, "text": "A tree on 7 vertices."}, {"show": ["2-3", "3-4", "4-5"], "hl": [], "hn": {}, "text": "Delete all end vertices: 1, 6, 7."}, {"show": ["3-4"], "hl": [], "hn": {}, "text": "Delete all end vertices: 2, 5."}, {"show": ["1-2", "2-3", "3-4", "4-5", "5-6", "2-7"], "hl": [], "hn": {"3": "c1", "4": "c1"}, "text": "Left: 3 and 4. Two adjacent centres."}]};
  window.VIZ_CONFIGS['c3-swap'] = {"kind": "graph", "label": "Changing T1 into T2 one edge at a time", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "a", "x": 60, "y": 60, "label": "a"}, {"id": "b", "x": 60, "y": 240, "label": "b"}, {"id": "c", "x": 150, "y": 150, "label": "c"}, {"id": "d", "x": 270, "y": 150, "label": "d"}, {"id": "e", "x": 350, "y": 60, "label": "e"}, {"id": "f", "x": 350, "y": 240, "label": "f"}], "edges": [{"id": "a-c", "a": "a", "b": "c"}, {"id": "b-c", "a": "b", "b": "c"}, {"id": "c-d", "a": "c", "b": "d"}, {"id": "d-e", "a": "d", "b": "e"}, {"id": "d-f", "a": "d", "b": "f"}, {"id": "a-b", "a": "a", "b": "b"}, {"id": "a-e", "a": "a", "b": "e"}, {"id": "e-f", "a": "e", "b": "f"}], "steps": [{"show": ["a-c", "b-c", "c-d", "d-e", "d-f", "a-b", "a-e", "e-f"], "hl": [], "cls": {}, "hn": {}, "text": "The graph G. It has two spanning trees, T\u2081 and T\u2082."}, {"show": ["a-c", "b-c", "c-d", "d-e", "d-f"], "hl": [], "cls": {"a-c": "tree", "b-c": "tree", "c-d": "tree", "d-e": "tree", "d-f": "tree"}, "hn": {}, "text": "T\u2081 (green): ac, bc, cd, de, df."}, {"show": ["a-b", "b-c", "a-e", "e-f", "d-f"], "hl": [], "cls": {"a-b": "comp", "b-c": "comp", "a-e": "comp", "e-f": "comp", "d-f": "comp"}, "hn": {}, "text": "T\u2082 (dashed): ab, bc, ae, ef, df."}, {"show": ["a-c", "b-c", "c-d", "d-e", "d-f", "a-b", "a-e", "e-f"], "hl": [], "cls": {"a-c": "tree", "b-c": "set", "c-d": "tree", "d-e": "tree", "d-f": "set", "a-b": "comp", "a-e": "comp", "e-f": "comp"}, "hn": {}, "text": "Both together. Shared by both: bc and df. Goal: turn the green tree into T\u2082, one edge at a time."}, {"show": ["a-c", "b-c", "c-d", "d-e", "d-f", "a-b", "a-e", "e-f"], "hl": [], "cls": {"a-c": "common", "b-c": "tree", "c-d": "tree", "d-e": "tree", "d-f": "tree", "a-b": "comp", "a-e": "comp", "e-f": "comp"}, "hn": {}, "text": "Swap 1. Pick e = ac: it is in the green tree but not in T\u2082."}, {"show": ["b-c", "c-d", "d-e", "d-f"], "hl": [], "cls": {"b-c": "tree", "c-d": "tree", "d-e": "tree", "d-f": "tree"}, "hn": {"a": "c1", "b": "c2", "c": "c2", "d": "c2", "e": "c2", "f": "c2"}, "text": "Remove ac. The tree splits into {a} and {b, c, d, e, f}."}, {"show": ["b-c", "c-d", "d-e", "d-f", "a-b"], "hl": [], "cls": {"b-c": "tree", "c-d": "tree", "d-e": "tree", "d-f": "tree", "a-b": "set"}, "hn": {"a": "c1", "b": "c2", "c": "c2", "d": "c2", "e": "c2", "f": "c2"}, "text": "T\u2082 is connected, so it has an edge joining the two parts: f = ab (red)."}, {"show": ["b-c", "c-d", "d-e", "d-f", "a-b"], "hl": [], "cls": {"b-c": "tree", "c-d": "tree", "d-e": "tree", "d-f": "tree", "a-b": "tree"}, "hn": {}, "text": "Add ab. A spanning tree again. It now shares 3 edges with T\u2082."}, {"show": ["a-c", "b-c", "c-d", "d-e", "d-f", "a-b", "a-e", "e-f"], "hl": [], "cls": {"a-c": "comp", "b-c": "tree", "c-d": "common", "d-e": "tree", "d-f": "tree", "a-b": "tree", "a-e": "comp", "e-f": "comp"}, "hn": {}, "text": "Swap 2. Pick e = cd: it is in the green tree but not in T\u2082."}, {"show": ["b-c", "d-e", "d-f", "a-b"], "hl": [], "cls": {"b-c": "tree", "d-e": "tree", "d-f": "tree", "a-b": "tree"}, "hn": {"a": "c1", "b": "c1", "c": "c1", "d": "c2", "e": "c2", "f": "c2"}, "text": "Remove cd. The tree splits into {a, b, c} and {d, e, f}."}, {"show": ["b-c", "d-e", "d-f", "a-b", "a-e"], "hl": [], "cls": {"b-c": "tree", "d-e": "tree", "d-f": "tree", "a-b": "tree", "a-e": "set"}, "hn": {"a": "c1", "b": "c1", "c": "c1", "d": "c2", "e": "c2", "f": "c2"}, "text": "T\u2082 is connected, so it has an edge joining the two parts: f = ae (red)."}, {"show": ["b-c", "d-e", "d-f", "a-b", "a-e"], "hl": [], "cls": {"b-c": "tree", "d-e": "tree", "d-f": "tree", "a-b": "tree", "a-e": "tree"}, "hn": {}, "text": "Add ae. A spanning tree again. It now shares 4 edges with T\u2082."}, {"show": ["a-c", "b-c", "c-d", "d-e", "d-f", "a-b", "a-e", "e-f"], "hl": [], "cls": {"a-c": "comp", "b-c": "tree", "c-d": "comp", "d-e": "common", "d-f": "tree", "a-b": "tree", "a-e": "tree", "e-f": "comp"}, "hn": {}, "text": "Swap 3. Pick e = de: it is in the green tree but not in T\u2082."}, {"show": ["b-c", "d-f", "a-b", "a-e"], "hl": [], "cls": {"b-c": "tree", "d-f": "tree", "a-b": "tree", "a-e": "tree"}, "hn": {"a": "c2", "b": "c2", "c": "c2", "d": "c1", "e": "c2", "f": "c1"}, "text": "Remove de. The tree splits into {d, f} and {a, b, c, e}."}, {"show": ["b-c", "d-f", "a-b", "a-e", "e-f"], "hl": [], "cls": {"b-c": "tree", "d-f": "tree", "a-b": "tree", "a-e": "tree", "e-f": "set"}, "hn": {"a": "c2", "b": "c2", "c": "c2", "d": "c1", "e": "c2", "f": "c1"}, "text": "T\u2082 is connected, so it has an edge joining the two parts: f = ef (red)."}, {"show": ["b-c", "d-f", "a-b", "a-e", "e-f"], "hl": [], "cls": {"b-c": "tree", "d-f": "tree", "a-b": "tree", "a-e": "tree", "e-f": "tree"}, "hn": {}, "text": "Add ef. A spanning tree again. It now shares 5 edges with T\u2082."}, {"show": ["b-c", "d-f", "a-b", "a-e", "e-f"], "hl": [], "cls": {"b-c": "tree", "d-f": "tree", "a-b": "tree", "a-e": "tree", "e-f": "tree"}, "hn": {}, "text": "After 3 swaps the green tree is exactly T\u2082. Every stage in between was a spanning tree."}]};
  window.VIZ_CONFIGS['c3-k2s'] = {"kind": "graph", "label": "Spanning trees of K₂,₄", "w": 400, "h": 280, "r": 15, "nodes": [{"id": "x", "x": 100, "y": 100, "label": "x"}, {"id": "y", "x": 100, "y": 200, "label": "y"}, {"id": "1", "x": 300, "y": 51, "label": "1"}, {"id": "2", "x": 300, "y": 117, "label": "2"}, {"id": "3", "x": 300, "y": 183, "label": "3"}, {"id": "4", "x": 300, "y": 249, "label": "4"}], "edges": [{"id": "1-x", "a": "x", "b": "1"}, {"id": "2-x", "a": "x", "b": "2"}, {"id": "3-x", "a": "x", "b": "3"}, {"id": "4-x", "a": "x", "b": "4"}, {"id": "1-y", "a": "y", "b": "1"}, {"id": "2-y", "a": "y", "b": "2"}, {"id": "3-y", "a": "y", "b": "3"}, {"id": "4-y", "a": "y", "b": "4"}], "steps": [{"show": ["1-x", "2-x", "3-x", "4-x", "1-y", "2-y", "3-y", "4-y"], "hl": [], "hn": {}, "text": "K₂,₄: x and y are each joined to 1, 2, 3, 4."}, {"show": ["1-x", "2-x", "3-x", "4-x", "1-y", "2-y", "3-y", "4-y"], "hl": ["1-x", "2-x", "3-x", "4-x", "1-y"], "hn": {"1": "c1"}, "text": "A spanning tree. Vertex 1 is joined to both x and y; each other vertex picks one of them."}, {"show": ["1-x", "2-x", "3-x", "4-x", "1-y", "2-y", "3-y", "4-y"], "hl": ["1-x", "2-x", "3-x", "1-y", "4-y"], "hn": {"1": "c1"}, "text": "A spanning tree. Vertex 1 is joined to both x and y; each other vertex picks one of them."}, {"show": ["1-x", "2-x", "3-x", "4-x", "1-y", "2-y", "3-y", "4-y"], "hl": ["1-x", "2-x", "4-x", "1-y", "3-y"], "hn": {"1": "c1"}, "text": "A spanning tree. Vertex 1 is joined to both x and y; each other vertex picks one of them."}]};
  window.VIZ_CONFIGS['c3-dc'] = {"kind": "graph", "label": "K2,3 and K2,3 without the edge ux", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "u", "x": 100, "y": 90, "label": "u"}, {"id": "v", "x": 100, "y": 220, "label": "v"}, {"id": "x", "x": 300, "y": 40, "label": "x"}, {"id": "y", "x": 300, "y": 150, "label": "y"}, {"id": "z", "x": 300, "y": 260, "label": "z"}], "edges": [{"id": "u-x", "a": "u", "b": "x"}, {"id": "u-y", "a": "u", "b": "y"}, {"id": "u-z", "a": "u", "b": "z"}, {"id": "v-x", "a": "v", "b": "x"}, {"id": "v-y", "a": "v", "b": "y"}, {"id": "v-z", "a": "v", "b": "z"}], "steps": [{"show": ["u-x", "u-y", "u-z", "v-x", "v-y", "v-z"], "hl": [], "cls": {"u-x": "common"}, "hn": {}, "text": "K\u2082,\u2083. Choose the edge e = ux (red)."}, {"show": ["u-y", "u-z", "v-x", "v-y", "v-z"], "hl": [], "cls": {"v-x": "common"}, "hn": {"x": "c2"}, "text": "G \u2212 e: remove ux. Now x is joined only to v, so vx is in every spanning tree."}, {"show": ["u-y", "u-z", "v-x", "v-y", "v-z"], "hl": [], "cls": {"u-y": "set", "u-z": "set", "v-y": "set", "v-z": "set", "v-x": "tree"}, "hn": {}, "text": "The other four edges form a cycle C\u2084. Remove any one of them: t(G \u2212 e) = 4."}]};
  window.VIZ_CONFIGS['c3-dcc'] = {"kind": "graph", "label": "K2,3 with the edge ux contracted", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "w", "x": 80, "y": 150, "label": "ux"}, {"id": "v", "x": 320, "y": 150, "label": "v"}, {"id": "y", "x": 200, "y": 45, "label": "y"}, {"id": "z", "x": 200, "y": 255, "label": "z"}], "edges": [{"id": "w-v", "a": "w", "b": "v"}, {"id": "w-y", "a": "w", "b": "y"}, {"id": "w-z", "a": "w", "b": "z"}, {"id": "v-y", "a": "v", "b": "y"}, {"id": "v-z", "a": "v", "b": "z"}], "steps": [{"show": ["w-v", "w-y", "w-z", "v-y", "v-z"], "hl": [], "cls": {}, "hn": {"w": "c1"}, "text": "G \\ e: u and x merge into one vertex, ux."}, {"show": ["w-v", "w-y", "w-z", "v-y", "v-z"], "hl": [], "cls": {}, "hn": {"y": "c2", "z": "c2"}, "text": "This is K\u2084 on ux, v, y, z with the edge yz missing. So t(G \\ e) = 16 \u2212 8 = 8."}]};
  window.VIZ_CONFIGS['c3-c7'] = {"kind": "graph", "label": "A graph with no cut vertex", "w": 400, "h": 300, "r": 15, "nodes": [{"id": "0", "x": 200, "y": 35, "label": "0"}, {"id": "1", "x": 290, "y": 78, "label": "1"}, {"id": "2", "x": 312, "y": 176, "label": "2"}, {"id": "3", "x": 250, "y": 254, "label": "3"}, {"id": "4", "x": 150, "y": 254, "label": "4"}, {"id": "5", "x": 88, "y": 176, "label": "5"}, {"id": "6", "x": 110, "y": 78, "label": "6"}], "edges": [{"id": "0-1", "a": "0", "b": "1"}, {"id": "1-2", "a": "1", "b": "2"}, {"id": "2-3", "a": "2", "b": "3"}, {"id": "3-4", "a": "3", "b": "4"}, {"id": "4-5", "a": "4", "b": "5"}, {"id": "5-6", "a": "5", "b": "6"}, {"id": "0-6", "a": "6", "b": "0"}], "steps": [{"show": ["0-1", "1-2", "2-3", "3-4", "4-5", "5-6", "0-6"], "hl": [], "hn": {}, "text": "The 7-cycle."}, {"show": ["1-2", "2-3", "3-4", "4-5", "5-6"], "hl": ["1-2", "2-3", "3-4", "4-5", "5-6"], "hn": {"0": "c2"}, "text": "Delete vertex 0. The rest is still one path, so 0 is not a cut vertex. The same holds for every vertex."}]};
  window.VIZ_CONFIGS['c3-bow'] = {"kind": "graph", "label": "Two triangles that share a vertex", "w": 400, "h": 300, "r": 15, "nodes": [{"id": "c", "x": 200, "y": 150, "label": "c"}, {"id": "a", "x": 80, "y": 60, "label": "a"}, {"id": "b", "x": 80, "y": 240, "label": "b"}, {"id": "d", "x": 320, "y": 60, "label": "d"}, {"id": "e", "x": 320, "y": 240, "label": "e"}], "edges": [{"id": "a-c", "a": "c", "b": "a"}, {"id": "b-c", "a": "c", "b": "b"}, {"id": "a-b", "a": "a", "b": "b"}, {"id": "c-d", "a": "c", "b": "d"}, {"id": "c-e", "a": "c", "b": "e"}, {"id": "d-e", "a": "d", "b": "e"}], "steps": [{"show": ["a-c", "b-c", "a-b", "c-d", "c-e", "d-e"], "hl": [], "hn": {}, "text": "No edge is a bridge: each lies on a triangle."}, {"show": ["a-c", "b-c", "a-b", "c-d", "c-e", "d-e"], "hl": [], "hn": {"c": "c2"}, "text": "Only c is a cut vertex."}]};
  window.VIZ_CONFIGS['c3-k13'] = {"kind": "graph", "label": "The star K₁,₃", "w": 400, "h": 260, "r": 15, "nodes": [{"id": "c", "x": 200, "y": 120, "label": ""}, {"id": "a", "x": 80, "y": 220, "label": ""}, {"id": "b", "x": 320, "y": 220, "label": ""}, {"id": "d", "x": 200, "y": 30, "label": ""}], "edges": [{"id": "a-c", "a": "c", "b": "a"}, {"id": "b-c", "a": "c", "b": "b"}, {"id": "c-d", "a": "c", "b": "d"}], "steps": [{"show": ["a-c", "b-c", "c-d"], "hl": [], "hn": {}, "text": "A tree with 4 vertices."}, {"show": ["a-c", "b-c", "c-d"], "hl": ["a-c", "b-c"], "hn": {}, "text": "A longest path has only 2 edges, not 3."}]};
  window.VIZ_CONFIGS['c3-leaves'] = {"kind": "graph", "label": "A vertex of degree 4 forces 4 leaves", "w": 400, "h": 300, "r": 15, "nodes": [{"id": "c", "x": 200, "y": 150, "label": ""}, {"id": "1", "x": 90, "y": 60, "label": ""}, {"id": "2", "x": 90, "y": 240, "label": ""}, {"id": "3", "x": 310, "y": 60, "label": ""}, {"id": "4", "x": 310, "y": 240, "label": ""}, {"id": "l", "x": 30, "y": 30, "label": ""}, {"id": "m", "x": 370, "y": 270, "label": ""}], "edges": [{"id": "1-c", "a": "c", "b": "1"}, {"id": "2-c", "a": "c", "b": "2"}, {"id": "3-c", "a": "c", "b": "3"}, {"id": "4-c", "a": "c", "b": "4"}, {"id": "1-l", "a": "1", "b": "l"}, {"id": "4-m", "a": "4", "b": "m"}], "steps": [{"show": ["1-c", "2-c", "3-c", "4-c", "1-l", "4-m"], "hl": [], "hn": {"c": "c2"}, "text": "c has degree 4."}, {"show": ["1-l", "4-m"], "hl": [], "hn": {"1": "c1", "2": "c1", "3": "c1", "4": "c1", "l": "c1", "m": "c1"}, "text": "Remove c. Four pieces are left."}, {"show": ["1-c", "2-c", "3-c", "4-c", "1-l", "4-m"], "hl": ["1-c", "2-c", "3-c", "4-c", "1-l", "4-m"], "hn": {"l": "c1", "2": "c1", "3": "c1", "m": "c1"}, "text": "Each piece contains a leaf of the tree: l, 2, 3, m."}]};
  window.VIZ_CONFIGS['c3-p4'] = {"kind": "graph", "label": "A path on 4 vertices and its complement", "w": 400, "h": 300, "r": 15, "nodes": [{"id": "a", "x": 100, "y": 60, "label": "a"}, {"id": "b", "x": 300, "y": 60, "label": "b"}, {"id": "c", "x": 300, "y": 240, "label": "c"}, {"id": "d", "x": 100, "y": 240, "label": "d"}], "edges": [{"id": "a-b", "a": "a", "b": "b"}, {"id": "b-c", "a": "b", "b": "c"}, {"id": "c-d", "a": "c", "b": "d"}, {"id": "b-d", "a": "b", "b": "d"}, {"id": "a-d", "a": "a", "b": "d"}, {"id": "a-c", "a": "a", "b": "c"}], "steps": [{"show": ["a-b", "b-c", "c-d", "b-d", "a-d", "a-c"], "hl": ["a-b", "b-c", "c-d"], "hn": {}, "text": "The path a, b, c, d: a tree with 3 edges."}, {"show": ["a-b", "b-c", "c-d", "b-d", "a-d", "a-c"], "hl": ["b-d", "a-d", "a-c"], "hn": {}, "text": "The other 3 edges of K₄: the path b, d, a, c. Also a tree."}]};

/* ================= sections 7 and 8 ================= */
  window.VIZ_CONFIGS['s7-comp'] = {"kind": "graph", "label": "A disconnected graph and its complement", "w": 400, "h": 290, "r": 20, "nodes": [{"id": "a", "x": 60, "y": 90, "label": "a"}, {"id": "b", "x": 60, "y": 230, "label": "b"}, {"id": "c", "x": 160, "y": 160, "label": "c"}, {"id": "d", "x": 320, "y": 90, "label": "d"}, {"id": "e", "x": 320, "y": 230, "label": "e"}], "edges": [{"id": "a-b", "a": "a", "b": "b"}, {"id": "a-c", "a": "a", "b": "c"}, {"id": "b-c", "a": "b", "b": "c"}, {"id": "d-e", "a": "d", "b": "e"}, {"id": "a-d", "a": "a", "b": "d"}, {"id": "a-e", "a": "a", "b": "e"}, {"id": "b-d", "a": "b", "b": "d"}, {"id": "b-e", "a": "b", "b": "e"}, {"id": "c-d", "a": "c", "b": "d"}, {"id": "c-e", "a": "c", "b": "e"}], "steps": [{"show": ["a-b", "a-c", "b-c", "d-e"], "hl": [], "hn": {"a": "c1", "b": "c1", "c": "c1", "d": "c2", "e": "c2"}, "text": "G has two components: {a, b, c} and {d, e}."}, {"show": ["a-d", "a-e", "b-d", "b-e", "c-d", "c-e"], "hl": ["a-d", "a-e", "b-d", "b-e", "c-d", "c-e"], "hn": {"a": "c1", "b": "c1", "c": "c1", "d": "c2", "e": "c2"}, "text": "In the complement every vertex of one side is joined to every vertex of the other."}]};
  window.VIZ_CONFIGS['s7-embed'] = {"kind": "graph", "label": "Fitting a tree into a graph with large minimum degree", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "1", "x": 80, "y": 80, "label": "1"}, {"id": "2", "x": 200, "y": 150, "label": "2"}, {"id": "3", "x": 320, "y": 80, "label": "3"}, {"id": "4", "x": 200, "y": 260, "label": "4"}], "edges": [{"id": "1-2", "a": "1", "b": "2"}, {"id": "1-3", "a": "1", "b": "3"}, {"id": "1-4", "a": "1", "b": "4"}, {"id": "2-3", "a": "2", "b": "3"}, {"id": "2-4", "a": "2", "b": "4"}, {"id": "3-4", "a": "3", "b": "4"}], "steps": [{"show": ["1-2", "1-3", "1-4", "2-3", "2-4", "3-4"], "hl": [], "hn": {}, "text": "G = K₄ has minimum degree 3 = n \u2212 1 for a tree with n = 4 vertices."}, {"show": ["1-2", "1-3", "1-4", "2-3", "2-4", "3-4"], "hl": ["1-2", "2-3"], "hn": {"1": "c1", "2": "c1", "3": "c1"}, "text": "Place the smaller tree first (without the leaf 4)."}, {"show": ["1-2", "1-3", "1-4", "2-3", "2-4", "3-4"], "hl": ["1-2", "2-3", "2-4"], "hn": {"1": "c1", "2": "c1", "3": "c1", "4": "c2"}, "text": "Vertex 2 has degree at least 3, and only 2 neighbours are used. So a free neighbour takes the leaf."}]};
  window.VIZ_CONFIGS['s7-helly'] = {"kind": "graph", "label": "Subtrees that meet in pairs share a vertex", "w": 400, "h": 290, "r": 20, "nodes": [{"id": "a", "x": 50, "y": 150, "label": "a"}, {"id": "b", "x": 130, "y": 150, "label": "b"}, {"id": "x", "x": 210, "y": 150, "label": "x"}, {"id": "c", "x": 290, "y": 80, "label": "c"}, {"id": "d", "x": 290, "y": 230, "label": "d"}, {"id": "e", "x": 370, "y": 80, "label": "e"}], "edges": [{"id": "a-b", "a": "a", "b": "b"}, {"id": "b-x", "a": "b", "b": "x"}, {"id": "x-c", "a": "x", "b": "c"}, {"id": "x-d", "a": "x", "b": "d"}, {"id": "c-e", "a": "c", "b": "e"}], "steps": [{"show": ["a-b", "b-x", "x-c", "x-d", "c-e"], "hl": [], "hn": {}, "text": "A tree."}, {"show": ["a-b", "b-x", "x-c", "x-d", "c-e"], "hl": ["a-b", "b-x"], "hn": {}, "text": "Subtree 1: a, b, x."}, {"show": ["a-b", "b-x", "x-c", "x-d", "c-e"], "hl": ["x-c", "c-e"], "hn": {}, "text": "Subtree 2: x, c, e."}, {"show": ["a-b", "b-x", "x-c", "x-d", "c-e"], "hl": ["b-x", "x-d"], "hn": {}, "text": "Subtree 3: b, x, d."}, {"show": ["a-b", "b-x", "x-c", "x-d", "c-e"], "hl": [], "hn": {"x": "c2"}, "text": "Each pair meets. All three contain x."}]};
  window.VIZ_CONFIGS['s7-diam'] = {"kind": "graph", "label": "A longest path passes through the centre", "w": 400, "h": 260, "r": 20, "nodes": [{"id": "1", "x": 40, "y": 120, "label": "1"}, {"id": "2", "x": 120, "y": 120, "label": "2"}, {"id": "3", "x": 200, "y": 120, "label": "3"}, {"id": "4", "x": 280, "y": 120, "label": "4"}, {"id": "5", "x": 360, "y": 120, "label": "5"}, {"id": "6", "x": 200, "y": 220, "label": "6"}, {"id": "7", "x": 280, "y": 220, "label": "7"}], "edges": [{"id": "1-2", "a": "1", "b": "2"}, {"id": "2-3", "a": "2", "b": "3"}, {"id": "3-4", "a": "3", "b": "4"}, {"id": "4-5", "a": "4", "b": "5"}, {"id": "3-6", "a": "3", "b": "6"}, {"id": "4-7", "a": "4", "b": "7"}], "steps": [{"show": ["1-2", "2-3", "3-4", "4-5", "3-6", "4-7"], "hl": [], "hn": {}, "text": "A tree."}, {"show": ["1-2", "2-3", "3-4", "4-5", "3-6", "4-7"], "hl": ["1-2", "2-3", "3-4", "4-5"], "hn": {}, "text": "A longest path: 1, 2, 3, 4, 5, of length 4."}, {"show": ["1-2", "2-3", "3-4", "4-5", "3-6", "4-7"], "hl": ["1-2", "2-3", "3-4", "4-5"], "hn": {"3": "c2"}, "text": "Its middle vertex 3 is the centre."}]};
  window.VIZ_CONFIGS['s8-full'] = {"kind": "graph", "label": "A full binary tree grows from two smaller ones", "w": 400, "h": 280, "r": 20, "nodes": [{"id": "r", "x": 200, "y": 40, "label": "r"}, {"id": "a", "x": 110, "y": 130, "label": "a"}, {"id": "b", "x": 290, "y": 130, "label": "b"}, {"id": "c", "x": 60, "y": 230, "label": "c"}, {"id": "d", "x": 160, "y": 230, "label": "d"}], "edges": [{"id": "r-a", "a": "r", "b": "a"}, {"id": "r-b", "a": "r", "b": "b"}, {"id": "a-c", "a": "a", "b": "c"}, {"id": "a-d", "a": "a", "b": "d"}], "steps": [{"show": ["r-a", "r-b"], "hl": [], "hn": {"r": "c2"}, "text": "The root r has two children a and b."}, {"show": ["r-a", "r-b", "a-c", "a-d"], "hl": ["a-c", "a-d"], "hn": {}, "text": "a also has two children. Every vertex has 0 or 2 children: a full binary tree."}, {"show": ["r-a", "r-b", "a-c", "a-d"], "hl": ["a-c", "a-d"], "hn": {"a": "c1", "c": "c1", "d": "c1", "b": "c3", "r": "c2"}, "text": "Left subtree of r (a, c, d) and right subtree (b): n(T) = 1 + 3 + 1 = 5, h(T) = 1 + max(1, 0) = 2."}]};
  window.VIZ_CONFIGS['s8-q136'] = {"kind": "graph", "label": "Sink tree rooted at 7", "w": 500, "h": 350, "r": 20, "nodes": [{"id": "1", "x": 40, "y": 190, "label": "1"}, {"id": "2", "x": 150, "y": 70, "label": "2"}, {"id": "3", "x": 150, "y": 190, "label": "3"}, {"id": "4", "x": 150, "y": 300, "label": "4"}, {"id": "5", "x": 320, "y": 70, "label": "5"}, {"id": "6", "x": 320, "y": 190, "label": "6"}, {"id": "7", "x": 450, "y": 190, "label": "7"}], "edges": [{"id": "1-2", "a": "1", "b": "2", "label": "4", "dir": true}, {"id": "1-3", "a": "1", "b": "3", "label": "6", "dir": true}, {"id": "1-4", "a": "1", "b": "4", "label": "8", "dir": true}, {"id": "2-3", "a": "2", "b": "3", "label": "1", "dir": true}, {"id": "2-5", "a": "2", "b": "5", "label": "7", "dir": true}, {"id": "3-4", "a": "3", "b": "4", "label": "2", "dir": true}, {"id": "3-5", "a": "3", "b": "5", "label": "5", "dir": true}, {"id": "3-6", "a": "3", "b": "6", "label": "4", "dir": true}, {"id": "4-6", "a": "4", "b": "6", "label": "5", "dir": true}, {"id": "5-6", "a": "5", "b": "6", "label": "7", "off": 30, "dir": true}, {"id": "6-5", "a": "6", "b": "5", "label": "1", "off": 30, "dir": true}, {"id": "5-7", "a": "5", "b": "7", "label": "6", "dir": true}, {"id": "6-7", "a": "6", "b": "7", "label": "8", "dir": true}], "steps": [{"show": ["1-2", "1-3", "1-4", "2-3", "2-5", "3-4", "3-5", "3-6", "4-6", "5-6", "6-5", "5-7", "6-7"], "hl": [], "hn": {"7": "c2"}, "text": "The network. We want a shortest route from every vertex to 7."}, {"show": ["1-2", "1-3", "1-4", "2-3", "2-5", "3-4", "3-5", "3-6", "4-6", "5-6", "6-5", "5-7", "6-7"], "hl": ["5-7"], "hn": {"7": "c1", "5": "c1"}, "text": "Fix 5: distance 6, next vertex 7."}, {"show": ["1-2", "1-3", "1-4", "2-3", "2-5", "3-4", "3-5", "3-6", "4-6", "5-6", "6-5", "5-7", "6-7"], "hl": ["5-7", "6-5"], "hn": {"7": "c1", "5": "c1", "6": "c1"}, "text": "Fix 6: distance 7, next vertex 5."}, {"show": ["1-2", "1-3", "1-4", "2-3", "2-5", "3-4", "3-5", "3-6", "4-6", "5-6", "6-5", "5-7", "6-7"], "hl": ["5-7", "6-5", "3-5"], "hn": {"7": "c1", "5": "c1", "6": "c1", "3": "c1"}, "text": "Fix 3: distance 11, next vertex 5."}, {"show": ["1-2", "1-3", "1-4", "2-3", "2-5", "3-4", "3-5", "3-6", "4-6", "5-6", "6-5", "5-7", "6-7"], "hl": ["5-7", "6-5", "3-5", "2-3"], "hn": {"7": "c1", "5": "c1", "6": "c1", "3": "c1", "2": "c1"}, "text": "Fix 2: distance 12, next vertex 3."}, {"show": ["1-2", "1-3", "1-4", "2-3", "2-5", "3-4", "3-5", "3-6", "4-6", "5-6", "6-5", "5-7", "6-7"], "hl": ["5-7", "6-5", "3-5", "2-3", "4-6"], "hn": {"7": "c1", "5": "c1", "6": "c1", "3": "c1", "2": "c1", "4": "c1"}, "text": "Fix 4: distance 12, next vertex 6."}, {"show": ["1-2", "1-3", "1-4", "2-3", "2-5", "3-4", "3-5", "3-6", "4-6", "5-6", "6-5", "5-7", "6-7"], "hl": ["5-7", "6-5", "3-5", "2-3", "4-6", "1-2"], "hn": {"7": "c1", "5": "c1", "6": "c1", "3": "c1", "2": "c1", "4": "c1", "1": "c1"}, "text": "Fix 1: distance 16, next vertex 2."}]};
  window.VIZ_CONFIGS['s8-q137'] = {"kind": "graph", "label": "Sink tree rooted at 1", "w": 480, "h": 300, "r": 20, "nodes": [{"id": "1", "x": 60, "y": 150, "label": "1"}, {"id": "2", "x": 180, "y": 60, "label": "2"}, {"id": "3", "x": 320, "y": 60, "label": "3"}, {"id": "4", "x": 180, "y": 240, "label": "4"}, {"id": "5", "x": 320, "y": 200, "label": "5"}, {"id": "6", "x": 430, "y": 130, "label": "6"}], "edges": [{"id": "1-2", "a": "1", "b": "2", "label": "4"}, {"id": "1-3", "a": "1", "b": "3", "label": "7"}, {"id": "1-4", "a": "1", "b": "4", "label": "3"}, {"id": "2-3", "a": "2", "b": "3", "label": "3"}, {"id": "2-5", "a": "2", "b": "5", "label": "2"}, {"id": "3-6", "a": "3", "b": "6", "label": "2"}, {"id": "4-5", "a": "4", "b": "5", "label": "3"}, {"id": "5-6", "a": "5", "b": "6", "label": "2"}], "steps": [{"show": ["1-2", "1-3", "1-4", "2-3", "2-5", "3-6", "4-5", "5-6"], "hl": [], "hn": {"1": "c2"}, "text": "The weighted graph."}, {"show": ["1-2", "1-3", "1-4", "2-3", "2-5", "3-6", "4-5", "5-6"], "hl": ["1-4"], "hn": {"1": "c1", "4": "c1"}, "text": "Fix 4: distance 3 from 1."}, {"show": ["1-2", "1-3", "1-4", "2-3", "2-5", "3-6", "4-5", "5-6"], "hl": ["1-2", "1-4"], "hn": {"1": "c1", "4": "c1", "2": "c1"}, "text": "Fix 2: distance 4 from 1."}, {"show": ["1-2", "1-3", "1-4", "2-3", "2-5", "3-6", "4-5", "5-6"], "hl": ["1-2", "1-4", "4-5"], "hn": {"1": "c1", "4": "c1", "2": "c1", "5": "c1"}, "text": "Fix 5: distance 6 from 1."}, {"show": ["1-2", "1-3", "1-4", "2-3", "2-5", "3-6", "4-5", "5-6"], "hl": ["1-2", "1-3", "1-4", "4-5"], "hn": {"1": "c1", "4": "c1", "2": "c1", "5": "c1", "3": "c1"}, "text": "Fix 3: distance 7 from 1."}, {"show": ["1-2", "1-3", "1-4", "2-3", "2-5", "3-6", "4-5", "5-6"], "hl": ["1-2", "1-3", "1-4", "4-5", "5-6"], "hn": {"1": "c1", "4": "c1", "2": "c1", "5": "c1", "3": "c1", "6": "c1"}, "text": "Fix 6: distance 8 from 1."}]};
  window.VIZ_CONFIGS['c3-tc'] = {"kind": "graph", "label": "A spanning tree T and its complement", "w": 400, "h": 290, "r": 20, "nodes": [{"id": "v", "x": 120, "y": 60, "label": "v"}, {"id": "w", "x": 280, "y": 60, "label": "w"}, {"id": "x", "x": 40, "y": 230, "label": "x"}, {"id": "y", "x": 200, "y": 230, "label": "y"}, {"id": "z", "x": 360, "y": 230, "label": "z"}], "edges": [{"id": "x-v", "a": "x", "b": "v", "label": "T"}, {"id": "v-y", "a": "v", "b": "y", "label": "T"}, {"id": "v-z", "a": "v", "b": "z", "label": "T"}, {"id": "w-z", "a": "w", "b": "z", "label": "T"}, {"id": "x-y", "a": "x", "b": "y"}, {"id": "v-w", "a": "v", "b": "w"}, {"id": "y-z", "a": "y", "b": "z"}, {"id": "w-y", "a": "w", "b": "y"}], "steps": [{"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {}, "hn": {}, "text": "The graph G: 5 vertices, 8 edges."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree", "x-y": "faint", "v-w": "faint", "y-z": "faint", "w-y": "faint"}, "hn": {}, "text": "T is the spanning tree: the thick green edges marked T (xv, vy, vz, wz)."}, {"show": ["x-v", "v-y", "v-z", "w-z"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree"}, "hn": {}, "text": "T reaches all 5 vertices and has no cycle."}, {"show": ["x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-y": "comp", "v-w": "comp", "y-z": "comp", "w-y": "comp"}, "hn": {}, "text": "The complement of T is G with the edges of T removed: xy, vw, yz, wy (dashed)."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree", "x-y": "comp", "v-w": "comp", "y-z": "comp", "w-y": "comp"}, "hn": {}, "text": "Together: each edge of G is either in T (green) or in the complement (dashed), never both."}]};
  window.VIZ_CONFIGS['c3-thm32i'] = {"kind": "graph", "label": "Theorem 3.2 (i): every cutset meets T", "w": 400, "h": 290, "r": 20, "nodes": [{"id": "v", "x": 120, "y": 60, "label": "v"}, {"id": "w", "x": 280, "y": 60, "label": "w"}, {"id": "x", "x": 40, "y": 230, "label": "x"}, {"id": "y", "x": 200, "y": 230, "label": "y"}, {"id": "z", "x": 360, "y": 230, "label": "z"}], "edges": [{"id": "x-v", "a": "x", "b": "v", "label": "T"}, {"id": "v-y", "a": "v", "b": "y", "label": "T"}, {"id": "v-z", "a": "v", "b": "z", "label": "T"}, {"id": "w-z", "a": "w", "b": "z", "label": "T"}, {"id": "x-y", "a": "x", "b": "y"}, {"id": "v-w", "a": "v", "b": "w"}, {"id": "y-z", "a": "y", "b": "z"}, {"id": "w-y", "a": "w", "b": "y"}], "steps": [{"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree", "x-y": "comp", "v-w": "comp", "y-z": "comp", "w-y": "comp"}, "hn": {}, "text": "Green = T. Dashed = complement of T. Now take cutsets one at a time."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "set", "v-y": "tree", "v-z": "tree", "w-z": "tree", "x-y": "set", "v-w": "comp", "y-z": "comp", "w-y": "comp"}, "hn": {}, "text": "The first cutset C* = {xv, xy}, in red."}, {"show": ["v-y", "v-z", "w-z", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree", "x-y": "comp", "v-w": "comp", "y-z": "comp", "w-y": "comp"}, "hn": {"v": "c1", "w": "c1", "x": "c2", "y": "c1", "z": "c1"}, "text": "Remove C*. G falls into two parts: H (v, w, y, z) and K (x)."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "common", "v-y": "tree", "v-z": "tree", "w-z": "tree", "x-y": "set", "v-w": "comp", "y-z": "comp", "w-y": "comp"}, "hn": {"v": "c1", "w": "c1", "x": "c2", "y": "c1", "z": "c1"}, "text": "T touches every vertex and is connected. So T needs an edge from H to K. Here it is xv (very thick)."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "common", "v-y": "faint", "v-z": "faint", "w-z": "faint", "x-y": "faint", "v-w": "faint", "y-z": "faint", "w-y": "faint"}, "hn": {"v": "c1", "w": "c1", "x": "c2", "y": "c1", "z": "c1"}, "text": "That edge xv is in C* and in T. So C* has an edge in common with T."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "set", "w-z": "tree", "x-y": "comp", "v-w": "set", "y-z": "set", "w-y": "set"}, "hn": {}, "text": "The second cutset C* = {vz, vw, yz, wy}, in red."}, {"show": ["x-v", "v-y", "w-z", "x-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree", "x-y": "comp", "v-w": "comp", "y-z": "comp", "w-y": "comp"}, "hn": {"v": "c1", "w": "c2", "x": "c1", "y": "c1", "z": "c2"}, "text": "Remove C*. G falls into two parts: H (v, x, y) and K (w, z)."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "common", "w-z": "tree", "x-y": "comp", "v-w": "set", "y-z": "set", "w-y": "set"}, "hn": {"v": "c1", "w": "c2", "x": "c1", "y": "c1", "z": "c2"}, "text": "T touches every vertex and is connected. So T needs an edge from H to K. Here it is vz (very thick)."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "faint", "v-y": "faint", "v-z": "common", "w-z": "faint", "x-y": "faint", "v-w": "faint", "y-z": "faint", "w-y": "faint"}, "hn": {"v": "c1", "w": "c2", "x": "c1", "y": "c1", "z": "c2"}, "text": "That edge vz is in C* and in T. So C* has an edge in common with T."}]};
  window.VIZ_CONFIGS['c3-thm32ii'] = {"kind": "graph", "label": "Theorem 3.2 (ii): every cycle meets the complement", "w": 400, "h": 290, "r": 20, "nodes": [{"id": "v", "x": 120, "y": 60, "label": "v"}, {"id": "w", "x": 280, "y": 60, "label": "w"}, {"id": "x", "x": 40, "y": 230, "label": "x"}, {"id": "y", "x": 200, "y": 230, "label": "y"}, {"id": "z", "x": 360, "y": 230, "label": "z"}], "edges": [{"id": "x-v", "a": "x", "b": "v", "label": "T"}, {"id": "v-y", "a": "v", "b": "y", "label": "T"}, {"id": "v-z", "a": "v", "b": "z", "label": "T"}, {"id": "w-z", "a": "w", "b": "z", "label": "T"}, {"id": "x-y", "a": "x", "b": "y"}, {"id": "v-w", "a": "v", "b": "w"}, {"id": "y-z", "a": "y", "b": "z"}, {"id": "w-y", "a": "w", "b": "y"}], "steps": [{"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree", "x-y": "comp", "v-w": "comp", "y-z": "comp", "w-y": "comp"}, "hn": {}, "text": "Green = T. Dashed = complement of T. Now take cycles one at a time."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "set", "v-z": "set", "w-z": "tree", "x-y": "comp", "v-w": "comp", "y-z": "set", "w-y": "comp"}, "hn": {}, "text": "The cycle C through v, y, z, in red."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "set", "v-z": "set", "w-z": "tree", "x-y": "comp", "v-w": "comp", "y-z": "common", "w-y": "comp"}, "hn": {}, "text": "Its edges that are not in T: yz (very thick). They are in the complement."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "set", "x-y": "comp", "v-w": "comp", "y-z": "set", "w-y": "set"}, "hn": {}, "text": "The cycle C through w, y, z, in red."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "set", "x-y": "comp", "v-w": "comp", "y-z": "common", "w-y": "common"}, "hn": {}, "text": "Its edges that are not in T: wy, yz (very thick). They are in the complement."}, {"show": ["x-v", "v-y", "v-z", "w-z"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree"}, "hn": {}, "text": "Why it must happen: suppose a cycle had no edge in the complement. Then every edge of it is in T."}, {"show": ["x-v", "v-y", "v-z", "w-z"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree"}, "hn": {}, "text": "But T has no cycle: every path in T is a dead end. So every cycle of G uses an edge of the complement."}]};
  window.VIZ_CONFIGS['c3-fcyc'] = {"kind": "graph", "label": "Fundamental cycles of T", "w": 400, "h": 290, "r": 20, "nodes": [{"id": "v", "x": 120, "y": 60, "label": "v"}, {"id": "w", "x": 280, "y": 60, "label": "w"}, {"id": "x", "x": 40, "y": 230, "label": "x"}, {"id": "y", "x": 200, "y": 230, "label": "y"}, {"id": "z", "x": 360, "y": 230, "label": "z"}], "edges": [{"id": "x-v", "a": "x", "b": "v", "label": "e1"}, {"id": "v-y", "a": "v", "b": "y", "label": "e2"}, {"id": "v-z", "a": "v", "b": "z", "label": "e3", "lt": 0.34}, {"id": "w-z", "a": "w", "b": "z", "label": "e4"}, {"id": "x-y", "a": "x", "b": "y", "label": "e5"}, {"id": "v-w", "a": "v", "b": "w", "label": "e6"}, {"id": "y-z", "a": "y", "b": "z", "label": "e7"}, {"id": "w-y", "a": "w", "b": "y", "label": "e8", "lt": 0.3}], "steps": [{"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree", "x-y": "comp", "v-w": "comp", "y-z": "comp", "w-y": "comp"}, "hn": {}, "text": "T is green: e1, e2, e3, e4. The edges not in T are dashed: e5, e6, e7, e8."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree", "x-y": "common"}, "hn": {}, "text": "Add e5, one edge outside T, to T."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "set", "v-y": "set", "v-z": "tree", "w-z": "tree", "x-y": "common", "v-w": "faint", "y-z": "faint", "w-y": "faint"}, "hn": {}, "text": "This closes exactly one cycle: {e1, e2, e5}, in red. Only e5 is outside T."}, {"show": ["x-v", "v-y", "v-z", "w-z", "v-w"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree", "v-w": "common"}, "hn": {}, "text": "Add e6, one edge outside T, to T."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "set", "w-z": "set", "x-y": "faint", "v-w": "common", "y-z": "faint", "w-y": "faint"}, "hn": {}, "text": "This closes exactly one cycle: {e3, e4, e6}, in red. Only e6 is outside T."}, {"show": ["x-v", "v-y", "v-z", "w-z", "y-z"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree", "y-z": "common"}, "hn": {}, "text": "Add e7, one edge outside T, to T."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "set", "v-z": "set", "w-z": "tree", "x-y": "faint", "v-w": "faint", "y-z": "common", "w-y": "faint"}, "hn": {}, "text": "This closes exactly one cycle: {e2, e3, e7}, in red. Only e7 is outside T."}, {"show": ["x-v", "v-y", "v-z", "w-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree", "w-y": "common"}, "hn": {}, "text": "Add e8, one edge outside T, to T."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "set", "v-z": "set", "w-z": "set", "x-y": "faint", "v-w": "faint", "y-z": "faint", "w-y": "common"}, "hn": {}, "text": "This closes exactly one cycle: {e2, e3, e4, e8}, in red. Only e8 is outside T."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree", "x-y": "comp", "v-w": "comp", "y-z": "comp", "w-y": "comp"}, "hn": {}, "text": "4 edges outside T give 4 fundamental cycles. This equals \u03b3(G) = 8 \u2212 5 + 1 = 4."}]};
  window.VIZ_CONFIGS['c3-fcut'] = {"kind": "graph", "label": "Fundamental cutsets of T", "w": 400, "h": 290, "r": 20, "nodes": [{"id": "v", "x": 120, "y": 60, "label": "v"}, {"id": "w", "x": 280, "y": 60, "label": "w"}, {"id": "x", "x": 40, "y": 230, "label": "x"}, {"id": "y", "x": 200, "y": 230, "label": "y"}, {"id": "z", "x": 360, "y": 230, "label": "z"}], "edges": [{"id": "x-v", "a": "x", "b": "v", "label": "e1"}, {"id": "v-y", "a": "v", "b": "y", "label": "e2"}, {"id": "v-z", "a": "v", "b": "z", "label": "e3", "lt": 0.34}, {"id": "w-z", "a": "w", "b": "z", "label": "e4"}, {"id": "x-y", "a": "x", "b": "y", "label": "e5"}, {"id": "v-w", "a": "v", "b": "w", "label": "e6"}, {"id": "y-z", "a": "y", "b": "z", "label": "e7"}, {"id": "w-y", "a": "w", "b": "y", "label": "e8", "lt": 0.3}], "steps": [{"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree", "x-y": "comp", "v-w": "comp", "y-z": "comp", "w-y": "comp"}, "hn": {}, "text": "T is green: e1, e2, e3, e4. The other edges are dashed."}, {"show": ["v-y", "v-z", "w-z"], "hl": [], "cls": {"v-y": "tree", "v-z": "tree", "w-z": "tree"}, "hn": {"v": "c2", "w": "c2", "x": "c1", "y": "c2", "z": "c2"}, "text": "Remove e1 from T. T falls into two parts: {x} and {v, w, y, z}."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "common", "v-y": "tree", "v-z": "tree", "w-z": "tree", "x-y": "set", "v-w": "comp", "y-z": "comp", "w-y": "comp"}, "hn": {"v": "c2", "w": "c2", "x": "c1", "y": "c2", "z": "c2"}, "text": "Now take every edge of G between the two parts: {e1, e5}, in red. Only e1 belongs to T."}, {"show": ["x-v", "v-z", "w-z"], "hl": [], "cls": {"x-v": "tree", "v-z": "tree", "w-z": "tree"}, "hn": {"v": "c1", "w": "c1", "x": "c1", "y": "c2", "z": "c1"}, "text": "Remove e2 from T. T falls into two parts: {v, w, x, z} and {y}."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "common", "v-z": "tree", "w-z": "tree", "x-y": "set", "v-w": "comp", "y-z": "set", "w-y": "set"}, "hn": {"v": "c1", "w": "c1", "x": "c1", "y": "c2", "z": "c1"}, "text": "Now take every edge of G between the two parts: {e2, e5, e7, e8}, in red. Only e2 belongs to T."}, {"show": ["x-v", "v-y", "w-z"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "w-z": "tree"}, "hn": {"v": "c1", "w": "c2", "x": "c1", "y": "c1", "z": "c2"}, "text": "Remove e3 from T. T falls into two parts: {v, x, y} and {w, z}."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "common", "w-z": "tree", "x-y": "comp", "v-w": "set", "y-z": "set", "w-y": "set"}, "hn": {"v": "c1", "w": "c2", "x": "c1", "y": "c1", "z": "c2"}, "text": "Now take every edge of G between the two parts: {e3, e6, e7, e8}, in red. Only e3 belongs to T."}, {"show": ["x-v", "v-y", "v-z"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree"}, "hn": {"v": "c2", "w": "c1", "x": "c2", "y": "c2", "z": "c2"}, "text": "Remove e4 from T. T falls into two parts: {w} and {v, x, y, z}."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "common", "x-y": "comp", "v-w": "set", "y-z": "comp", "w-y": "set"}, "hn": {"v": "c2", "w": "c1", "x": "c2", "y": "c2", "z": "c2"}, "text": "Now take every edge of G between the two parts: {e4, e6, e8}, in red. Only e4 belongs to T."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree", "x-y": "comp", "v-w": "comp", "y-z": "comp", "w-y": "comp"}, "hn": {}, "text": "4 edges of T give 4 fundamental cutsets. This equals \u03be(G) = 5 \u2212 1 = 4."}]};
  window.VIZ_CONFIGS['c3-mt'] = {"kind": "graph", "label": "Building the matrix of K4 minus an edge", "panel": true, "w": 400, "h": 290, "r": 20, "nodes": [{"id": "a", "x": 80, "y": 150, "label": "a"}, {"id": "b", "x": 320, "y": 150, "label": "b"}, {"id": "c", "x": 200, "y": 45, "label": "c"}, {"id": "d", "x": 200, "y": 245, "label": "d"}], "edges": [{"id": "a-b", "a": "a", "b": "b"}, {"id": "a-c", "a": "a", "b": "c"}, {"id": "a-d", "a": "a", "b": "d"}, {"id": "b-c", "a": "b", "b": "c"}, {"id": "b-d", "a": "b", "b": "d"}], "steps": [{"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": [], "hn": {}, "text": "K\u2084 \u2212 e: the edge cd is missing. M has one row and one column for each vertex.", "panel": "<table><caption class=\"sr-only\">Matrix M</caption><tr><th></th><th scope=\"col\">a</th><th scope=\"col\">b</th><th scope=\"col\">c</th><th scope=\"col\">d</th></tr><tr><th scope=\"row\">a</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th scope=\"row\">b</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th scope=\"row\">c</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th scope=\"row\">d</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table>"}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": ["a-b", "a-c", "a-d"], "hn": {"a": "c1"}, "text": "Diagonal entry for a: it has 3 edges, so write deg(a) = 3.", "panel": "<table><caption class=\"sr-only\">Matrix M</caption><tr><th></th><th scope=\"col\">a</th><th scope=\"col\">b</th><th scope=\"col\">c</th><th scope=\"col\">d</th></tr><tr><th scope=\"row\">a</th><td class=\"new\">3</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th scope=\"row\">b</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th scope=\"row\">c</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th scope=\"row\">d</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table>"}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": ["a-b", "b-c", "b-d"], "hn": {"b": "c1"}, "text": "Diagonal entry for b: it has 3 edges, so write deg(b) = 3.", "panel": "<table><caption class=\"sr-only\">Matrix M</caption><tr><th></th><th scope=\"col\">a</th><th scope=\"col\">b</th><th scope=\"col\">c</th><th scope=\"col\">d</th></tr><tr><th scope=\"row\">a</th><td class=\"\">3</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th scope=\"row\">b</th><td class=\"\"></td><td class=\"new\">3</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th scope=\"row\">c</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th scope=\"row\">d</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table>"}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": ["a-c", "b-c"], "hn": {"c": "c1"}, "text": "Diagonal entry for c: it has 2 edges, so write deg(c) = 2.", "panel": "<table><caption class=\"sr-only\">Matrix M</caption><tr><th></th><th scope=\"col\">a</th><th scope=\"col\">b</th><th scope=\"col\">c</th><th scope=\"col\">d</th></tr><tr><th scope=\"row\">a</th><td class=\"\">3</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th scope=\"row\">b</th><td class=\"\"></td><td class=\"\">3</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th scope=\"row\">c</th><td class=\"\"></td><td class=\"\"></td><td class=\"new\">2</td><td class=\"\"></td></tr><tr><th scope=\"row\">d</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table>"}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": ["a-d", "b-d"], "hn": {"d": "c1"}, "text": "Diagonal entry for d: it has 2 edges, so write deg(d) = 2.", "panel": "<table><caption class=\"sr-only\">Matrix M</caption><tr><th></th><th scope=\"col\">a</th><th scope=\"col\">b</th><th scope=\"col\">c</th><th scope=\"col\">d</th></tr><tr><th scope=\"row\">a</th><td class=\"\">3</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th scope=\"row\">b</th><td class=\"\"></td><td class=\"\">3</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th scope=\"row\">c</th><td class=\"\"></td><td class=\"\"></td><td class=\"\">2</td><td class=\"\"></td></tr><tr><th scope=\"row\">d</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"new\">2</td></tr></table>"}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": ["a-b"], "hn": {"a": "c1", "b": "c1"}, "text": "a and b are adjacent: write \u22121 in both matching places.", "panel": "<table><caption class=\"sr-only\">Matrix M</caption><tr><th></th><th scope=\"col\">a</th><th scope=\"col\">b</th><th scope=\"col\">c</th><th scope=\"col\">d</th></tr><tr><th scope=\"row\">a</th><td class=\"\">3</td><td class=\"new\">\u22121</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th scope=\"row\">b</th><td class=\"new\">\u22121</td><td class=\"\">3</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th scope=\"row\">c</th><td class=\"\"></td><td class=\"\"></td><td class=\"\">2</td><td class=\"\"></td></tr><tr><th scope=\"row\">d</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\">2</td></tr></table>"}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": ["a-c"], "hn": {"a": "c1", "c": "c1"}, "text": "a and c are adjacent: write \u22121 in both matching places.", "panel": "<table><caption class=\"sr-only\">Matrix M</caption><tr><th></th><th scope=\"col\">a</th><th scope=\"col\">b</th><th scope=\"col\">c</th><th scope=\"col\">d</th></tr><tr><th scope=\"row\">a</th><td class=\"\">3</td><td class=\"\">\u22121</td><td class=\"new\">\u22121</td><td class=\"\"></td></tr><tr><th scope=\"row\">b</th><td class=\"\">\u22121</td><td class=\"\">3</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th scope=\"row\">c</th><td class=\"new\">\u22121</td><td class=\"\"></td><td class=\"\">2</td><td class=\"\"></td></tr><tr><th scope=\"row\">d</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\">2</td></tr></table>"}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": ["a-d"], "hn": {"a": "c1", "d": "c1"}, "text": "a and d are adjacent: write \u22121 in both matching places.", "panel": "<table><caption class=\"sr-only\">Matrix M</caption><tr><th></th><th scope=\"col\">a</th><th scope=\"col\">b</th><th scope=\"col\">c</th><th scope=\"col\">d</th></tr><tr><th scope=\"row\">a</th><td class=\"\">3</td><td class=\"\">\u22121</td><td class=\"\">\u22121</td><td class=\"new\">\u22121</td></tr><tr><th scope=\"row\">b</th><td class=\"\">\u22121</td><td class=\"\">3</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th scope=\"row\">c</th><td class=\"\">\u22121</td><td class=\"\"></td><td class=\"\">2</td><td class=\"\"></td></tr><tr><th scope=\"row\">d</th><td class=\"new\">\u22121</td><td class=\"\"></td><td class=\"\"></td><td class=\"\">2</td></tr></table>"}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": ["b-c"], "hn": {"b": "c1", "c": "c1"}, "text": "b and c are adjacent: write \u22121 in both matching places.", "panel": "<table><caption class=\"sr-only\">Matrix M</caption><tr><th></th><th scope=\"col\">a</th><th scope=\"col\">b</th><th scope=\"col\">c</th><th scope=\"col\">d</th></tr><tr><th scope=\"row\">a</th><td class=\"\">3</td><td class=\"\">\u22121</td><td class=\"\">\u22121</td><td class=\"\">\u22121</td></tr><tr><th scope=\"row\">b</th><td class=\"\">\u22121</td><td class=\"\">3</td><td class=\"new\">\u22121</td><td class=\"\"></td></tr><tr><th scope=\"row\">c</th><td class=\"\">\u22121</td><td class=\"new\">\u22121</td><td class=\"\">2</td><td class=\"\"></td></tr><tr><th scope=\"row\">d</th><td class=\"\">\u22121</td><td class=\"\"></td><td class=\"\"></td><td class=\"\">2</td></tr></table>"}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": ["b-d"], "hn": {"b": "c1", "d": "c1"}, "text": "b and d are adjacent: write \u22121 in both matching places.", "panel": "<table><caption class=\"sr-only\">Matrix M</caption><tr><th></th><th scope=\"col\">a</th><th scope=\"col\">b</th><th scope=\"col\">c</th><th scope=\"col\">d</th></tr><tr><th scope=\"row\">a</th><td class=\"\">3</td><td class=\"\">\u22121</td><td class=\"\">\u22121</td><td class=\"\">\u22121</td></tr><tr><th scope=\"row\">b</th><td class=\"\">\u22121</td><td class=\"\">3</td><td class=\"\">\u22121</td><td class=\"new\">\u22121</td></tr><tr><th scope=\"row\">c</th><td class=\"\">\u22121</td><td class=\"\">\u22121</td><td class=\"\">2</td><td class=\"\"></td></tr><tr><th scope=\"row\">d</th><td class=\"\">\u22121</td><td class=\"new\">\u22121</td><td class=\"\"></td><td class=\"\">2</td></tr></table>"}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": [], "hn": {"c": "c2", "d": "c2"}, "text": "c and d are not adjacent: write 0. M is complete.", "panel": "<table><caption class=\"sr-only\">Matrix M</caption><tr><th></th><th scope=\"col\">a</th><th scope=\"col\">b</th><th scope=\"col\">c</th><th scope=\"col\">d</th></tr><tr><th scope=\"row\">a</th><td class=\"\">3</td><td class=\"\">\u22121</td><td class=\"\">\u22121</td><td class=\"\">\u22121</td></tr><tr><th scope=\"row\">b</th><td class=\"\">\u22121</td><td class=\"\">3</td><td class=\"\">\u22121</td><td class=\"\">\u22121</td></tr><tr><th scope=\"row\">c</th><td class=\"\">\u22121</td><td class=\"\">\u22121</td><td class=\"\">2</td><td class=\"pick\">0</td></tr><tr><th scope=\"row\">d</th><td class=\"\">\u22121</td><td class=\"\">\u22121</td><td class=\"pick\">0</td><td class=\"\">2</td></tr></table>"}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": ["a-b", "a-c", "a-d"], "hn": {"a": "c1"}, "text": "Check: every row adds up to 0 (the degree cancels the \u22121s).", "panel": "<table><caption class=\"sr-only\">Matrix M</caption><tr><th></th><th scope=\"col\">a</th><th scope=\"col\">b</th><th scope=\"col\">c</th><th scope=\"col\">d</th></tr><tr><th scope=\"row\">a</th><td class=\"neg\">3</td><td class=\"neg\">\u22121</td><td class=\"neg\">\u22121</td><td class=\"neg\">\u22121</td></tr><tr><th scope=\"row\">b</th><td class=\"\">\u22121</td><td class=\"\">3</td><td class=\"\">\u22121</td><td class=\"\">\u22121</td></tr><tr><th scope=\"row\">c</th><td class=\"\">\u22121</td><td class=\"\">\u22121</td><td class=\"\">2</td><td class=\"\">0</td></tr><tr><th scope=\"row\">d</th><td class=\"\">\u22121</td><td class=\"\">\u22121</td><td class=\"\">0</td><td class=\"\">2</td></tr></table>"}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": [], "hn": {"a": "c2"}, "text": "Delete one row and the same column. Here: row a and column a. A 3 \u00d7 3 matrix is left.", "panel": "<table><caption class=\"sr-only\">Matrix M</caption><tr><th></th><th scope=\"col\">a</th><th scope=\"col\">b</th><th scope=\"col\">c</th><th scope=\"col\">d</th></tr><tr><th scope=\"row\">a</th><td class=\"gone\">3</td><td class=\"gone\">\u22121</td><td class=\"gone\">\u22121</td><td class=\"gone\">\u22121</td></tr><tr><th scope=\"row\">b</th><td class=\"gone\">\u22121</td><td class=\"\">3</td><td class=\"\">\u22121</td><td class=\"\">\u22121</td></tr><tr><th scope=\"row\">c</th><td class=\"gone\">\u22121</td><td class=\"\">\u22121</td><td class=\"\">2</td><td class=\"\">0</td></tr><tr><th scope=\"row\">d</th><td class=\"gone\">\u22121</td><td class=\"\">\u22121</td><td class=\"\">0</td><td class=\"\">2</td></tr></table>"}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": [], "hn": {}, "text": "Determinant, first term: take 3 (red), times the small determinant of the shaded block: 3 \u00d7 (2 \u00d7 2 \u2212 0 \u00d7 0) = 12.", "panel": "<table><caption class=\"sr-only\">Matrix M</caption><tr><th></th><th scope=\"col\">a</th><th scope=\"col\">b</th><th scope=\"col\">c</th><th scope=\"col\">d</th></tr><tr><th scope=\"row\">a</th><td class=\"gone\">3</td><td class=\"gone\">\u22121</td><td class=\"gone\">\u22121</td><td class=\"gone\">\u22121</td></tr><tr><th scope=\"row\">b</th><td class=\"gone\">\u22121</td><td class=\"pick\">3</td><td class=\"\">\u22121</td><td class=\"\">\u22121</td></tr><tr><th scope=\"row\">c</th><td class=\"gone\">\u22121</td><td class=\"\">\u22121</td><td class=\"neg\">2</td><td class=\"neg\">0</td></tr><tr><th scope=\"row\">d</th><td class=\"gone\">\u22121</td><td class=\"\">\u22121</td><td class=\"neg\">0</td><td class=\"neg\">2</td></tr></table>"}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": [], "hn": {}, "text": "Second term, with a minus sign: \u2212(\u22121) \u00d7 ((\u22121) \u00d7 2 \u2212 0 \u00d7 (\u22121)) = \u22122.", "panel": "<table><caption class=\"sr-only\">Matrix M</caption><tr><th></th><th scope=\"col\">a</th><th scope=\"col\">b</th><th scope=\"col\">c</th><th scope=\"col\">d</th></tr><tr><th scope=\"row\">a</th><td class=\"gone\">3</td><td class=\"gone\">\u22121</td><td class=\"gone\">\u22121</td><td class=\"gone\">\u22121</td></tr><tr><th scope=\"row\">b</th><td class=\"gone\">\u22121</td><td class=\"\">3</td><td class=\"pick\">\u22121</td><td class=\"\">\u22121</td></tr><tr><th scope=\"row\">c</th><td class=\"gone\">\u22121</td><td class=\"neg\">\u22121</td><td class=\"\">2</td><td class=\"neg\">0</td></tr><tr><th scope=\"row\">d</th><td class=\"gone\">\u22121</td><td class=\"neg\">\u22121</td><td class=\"\">0</td><td class=\"neg\">2</td></tr></table>"}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": [], "hn": {}, "text": "Third term, with a plus sign: +(\u22121) \u00d7 ((\u22121) \u00d7 0 \u2212 2 \u00d7 (\u22121)) = \u22122.", "panel": "<table><caption class=\"sr-only\">Matrix M</caption><tr><th></th><th scope=\"col\">a</th><th scope=\"col\">b</th><th scope=\"col\">c</th><th scope=\"col\">d</th></tr><tr><th scope=\"row\">a</th><td class=\"gone\">3</td><td class=\"gone\">\u22121</td><td class=\"gone\">\u22121</td><td class=\"gone\">\u22121</td></tr><tr><th scope=\"row\">b</th><td class=\"gone\">\u22121</td><td class=\"\">3</td><td class=\"\">\u22121</td><td class=\"pick\">\u22121</td></tr><tr><th scope=\"row\">c</th><td class=\"gone\">\u22121</td><td class=\"neg\">\u22121</td><td class=\"neg\">2</td><td class=\"\">0</td></tr><tr><th scope=\"row\">d</th><td class=\"gone\">\u22121</td><td class=\"neg\">\u22121</td><td class=\"neg\">0</td><td class=\"\">2</td></tr></table>"}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": [], "hn": {}, "text": "Total: 12 \u2212 2 \u2212 2 = 8. So K\u2084 \u2212 e has 8 spanning trees.", "panel": "<table><caption class=\"sr-only\">Matrix M</caption><tr><th></th><th scope=\"col\">a</th><th scope=\"col\">b</th><th scope=\"col\">c</th><th scope=\"col\">d</th></tr><tr><th scope=\"row\">a</th><td class=\"gone\">3</td><td class=\"gone\">\u22121</td><td class=\"gone\">\u22121</td><td class=\"gone\">\u22121</td></tr><tr><th scope=\"row\">b</th><td class=\"gone\">\u22121</td><td class=\"\">3</td><td class=\"\">\u22121</td><td class=\"\">\u22121</td></tr><tr><th scope=\"row\">c</th><td class=\"gone\">\u22121</td><td class=\"\">\u22121</td><td class=\"\">2</td><td class=\"\">0</td></tr><tr><th scope=\"row\">d</th><td class=\"gone\">\u22121</td><td class=\"\">\u22121</td><td class=\"\">0</td><td class=\"\">2</td></tr></table>"}, {"show": ["a-b", "a-c", "a-d", "b-c", "b-d"], "hl": [], "hn": {"d": "c2"}, "text": "Any other vertex gives the same number. Deleting row d and column d: 3 \u00d7 5 \u2212 3 \u2212 4 = 8.", "panel": "<table><caption class=\"sr-only\">Matrix M</caption><tr><th></th><th scope=\"col\">a</th><th scope=\"col\">b</th><th scope=\"col\">c</th><th scope=\"col\">d</th></tr><tr><th scope=\"row\">a</th><td class=\"\">3</td><td class=\"\">\u22121</td><td class=\"\">\u22121</td><td class=\"gone\">\u22121</td></tr><tr><th scope=\"row\">b</th><td class=\"\">\u22121</td><td class=\"\">3</td><td class=\"\">\u22121</td><td class=\"gone\">\u22121</td></tr><tr><th scope=\"row\">c</th><td class=\"\">\u22121</td><td class=\"\">\u22121</td><td class=\"\">2</td><td class=\"gone\">0</td></tr><tr><th scope=\"row\">d</th><td class=\"gone\">\u22121</td><td class=\"gone\">\u22121</td><td class=\"gone\">0</td><td class=\"gone\">2</td></tr></table>"}]};
  window.VIZ_CONFIGS['c3-f36cyc'] = {"kind": "graph", "label": "Figure 3.6: ranks and fundamental cycles", "w": 400, "h": 320, "r": 20, "nodes": [{"id": "a", "x": 200, "y": 45, "label": "a"}, {"id": "b", "x": 350, "y": 135, "label": "b"}, {"id": "c", "x": 290, "y": 245, "label": "c"}, {"id": "d", "x": 110, "y": 245, "label": "d"}, {"id": "e", "x": 50, "y": 135, "label": "e"}], "edges": [{"id": "ab", "a": "a", "b": "b", "label": "ab"}, {"id": "bc", "a": "b", "b": "c", "label": "bc"}, {"id": "cd", "a": "c", "b": "d", "label": "cd"}, {"id": "de", "a": "d", "b": "e", "label": "de"}, {"id": "ea", "a": "e", "b": "a", "label": "ea"}, {"id": "ad", "a": "a", "b": "d", "label": "ad"}, {"id": "ac", "a": "a", "b": "c", "label": "ac"}, {"id": "f", "a": "d", "b": "c", "label": "f", "off": 45}], "steps": [{"show": ["ab", "bc", "cd", "de", "ea", "ad", "ac", "f"], "hl": [], "cls": {"ab": "tree", "bc": "tree", "cd": "tree", "de": "tree"}, "hn": {}, "tag": {}, "text": "The graph of Figure 3.6. The given tree T is ab, bc, cd, de."}, {"show": ["ab", "bc", "cd", "de", "ea", "ad", "ac", "f"], "hl": [], "cls": {}, "hn": {}, "tag": {"a": "1", "b": "2", "c": "3", "d": "4", "e": "5"}, "text": "Step 1. Count the vertices: n = 5."}, {"show": ["ab", "bc", "cd", "de", "ea", "ad", "ac", "f"], "hl": [], "cls": {}, "hn": {}, "tag": {}, "text": "Step 2. Count the edges, including the curved edge f: m = 8."}, {"show": ["ab", "bc", "cd", "de", "ea", "ad", "ac", "f"], "hl": [], "cls": {"ea": "common", "ab": "set", "bc": "set", "cd": "set", "de": "set"}, "hn": {}, "tag": {}, "text": "Step 3. Cycle {ea, ab, bc, cd, de} (red). Only ea is not in T."}, {"show": ["ab", "bc", "cd", "de", "ad", "ac", "f"], "hl": [], "cls": {}, "hn": {}, "tag": {}, "text": "Remove ea. Edges removed so far: 1."}, {"show": ["ab", "bc", "cd", "de", "ad", "ac", "f"], "hl": [], "cls": {"ad": "common", "ab": "set", "bc": "set", "cd": "set"}, "hn": {}, "tag": {}, "text": "Step 3. Cycle {ad, ab, bc, cd} (red). Only ad is not in T."}, {"show": ["ab", "bc", "cd", "de", "ac", "f"], "hl": [], "cls": {}, "hn": {}, "tag": {}, "text": "Remove ad. Edges removed so far: 2."}, {"show": ["ab", "bc", "cd", "de", "ac", "f"], "hl": [], "cls": {"ac": "common", "ab": "set", "bc": "set"}, "hn": {}, "tag": {}, "text": "Step 3. Cycle {ac, ab, bc} (red). Only ac is not in T."}, {"show": ["ab", "bc", "cd", "de", "f"], "hl": [], "cls": {}, "hn": {}, "tag": {}, "text": "Remove ac. Edges removed so far: 3."}, {"show": ["ab", "bc", "cd", "de", "f"], "hl": [], "cls": {"f": "common", "cd": "set"}, "hn": {}, "tag": {}, "text": "Step 3. Cycle {f, cd} (red). Only f is not in T."}, {"show": ["ab", "bc", "cd", "de"], "hl": [], "cls": {}, "hn": {}, "tag": {}, "text": "Remove f. Edges removed so far: 4."}, {"show": ["ab", "bc", "cd", "de"], "hl": [], "cls": {"ab": "tree", "bc": "tree", "cd": "tree", "de": "tree"}, "hn": {}, "tag": {}, "text": "No cycle is left: only T remains."}, {"show": ["ab", "bc", "cd", "de", "ea", "ad", "ac", "f"], "hl": [], "cls": {"ab": "tree", "bc": "tree", "cd": "tree", "de": "tree", "ea": "comp", "ad": "comp", "ac": "comp", "f": "comp"}, "hn": {}, "tag": {}, "text": "Step 4. Cycle rank \u03b3 = 4 edges removed. The 4 red cycles are the fundamental set of cycles."}, {"show": ["ab", "bc", "cd", "de"], "hl": [], "cls": {"ab": "tree", "bc": "tree", "cd": "tree", "de": "tree"}, "hn": {}, "tag": {}, "text": "Step 5. Cutset rank \u03be = 4 edges left in T."}]};
  window.VIZ_CONFIGS['c3-f36cut'] = {"kind": "graph", "label": "Figure 3.6: fundamental cutsets", "w": 400, "h": 320, "r": 20, "nodes": [{"id": "a", "x": 200, "y": 45, "label": "a"}, {"id": "b", "x": 350, "y": 135, "label": "b"}, {"id": "c", "x": 290, "y": 245, "label": "c"}, {"id": "d", "x": 110, "y": 245, "label": "d"}, {"id": "e", "x": 50, "y": 135, "label": "e"}], "edges": [{"id": "ab", "a": "a", "b": "b", "label": "ab"}, {"id": "bc", "a": "b", "b": "c", "label": "bc"}, {"id": "cd", "a": "c", "b": "d", "label": "cd"}, {"id": "de", "a": "d", "b": "e", "label": "de"}, {"id": "ea", "a": "e", "b": "a", "label": "ea"}, {"id": "ad", "a": "a", "b": "d", "label": "ad"}, {"id": "ac", "a": "a", "b": "c", "label": "ac"}, {"id": "f", "a": "d", "b": "c", "label": "f", "off": 45}], "steps": [{"show": ["ab", "bc", "cd", "de", "ea", "ad", "ac", "f"], "hl": [], "cls": {"ab": "tree", "bc": "tree", "cd": "tree", "de": "tree", "ea": "comp", "ad": "comp", "ac": "comp", "f": "comp"}, "hn": {}, "text": "T is green: ab, bc, cd, de. The other edges are dashed."}, {"show": ["bc", "cd", "de"], "hl": [], "cls": {"bc": "tree", "cd": "tree", "de": "tree"}, "hn": {"a": "c1", "b": "c2", "c": "c2", "d": "c2", "e": "c2"}, "text": "Remove ab from T. T falls into two parts: {a} and {b, c, d, e}."}, {"show": ["ab", "bc", "cd", "de", "ea", "ad", "ac", "f"], "hl": [], "cls": {"ab": "common", "bc": "tree", "cd": "tree", "de": "tree", "ea": "set", "ad": "set", "ac": "set", "f": "comp"}, "hn": {"a": "c1", "b": "c2", "c": "c2", "d": "c2", "e": "c2"}, "text": "Take every edge of G between the two parts: {ab, ea, ad, ac}, in red. Only ab belongs to T."}, {"show": ["ab", "cd", "de"], "hl": [], "cls": {"ab": "tree", "cd": "tree", "de": "tree"}, "hn": {"a": "c1", "b": "c1", "c": "c2", "d": "c2", "e": "c2"}, "text": "Remove bc from T. T falls into two parts: {a, b} and {c, d, e}."}, {"show": ["ab", "bc", "cd", "de", "ea", "ad", "ac", "f"], "hl": [], "cls": {"ab": "tree", "bc": "common", "cd": "tree", "de": "tree", "ea": "set", "ad": "set", "ac": "set", "f": "comp"}, "hn": {"a": "c1", "b": "c1", "c": "c2", "d": "c2", "e": "c2"}, "text": "Take every edge of G between the two parts: {bc, ea, ad, ac}, in red. Only bc belongs to T."}, {"show": ["ab", "bc", "de"], "hl": [], "cls": {"ab": "tree", "bc": "tree", "de": "tree"}, "hn": {"a": "c1", "b": "c1", "c": "c1", "d": "c2", "e": "c2"}, "text": "Remove cd from T. T falls into two parts: {a, b, c} and {d, e}."}, {"show": ["ab", "bc", "cd", "de", "ea", "ad", "ac", "f"], "hl": [], "cls": {"ab": "tree", "bc": "tree", "cd": "common", "de": "tree", "ea": "set", "ad": "set", "ac": "comp", "f": "set"}, "hn": {"a": "c1", "b": "c1", "c": "c1", "d": "c2", "e": "c2"}, "text": "Take every edge of G between the two parts: {cd, ea, ad, f}, in red. Only cd belongs to T."}, {"show": ["ab", "bc", "cd"], "hl": [], "cls": {"ab": "tree", "bc": "tree", "cd": "tree"}, "hn": {"a": "c1", "b": "c1", "c": "c1", "d": "c1", "e": "c2"}, "text": "Remove de from T. T falls into two parts: {a, b, c, d} and {e}."}, {"show": ["ab", "bc", "cd", "de", "ea", "ad", "ac", "f"], "hl": [], "cls": {"ab": "tree", "bc": "tree", "cd": "tree", "de": "common", "ea": "set", "ad": "comp", "ac": "comp", "f": "comp"}, "hn": {"a": "c1", "b": "c1", "c": "c1", "d": "c1", "e": "c2"}, "text": "Take every edge of G between the two parts: {de, ea}, in red. Only de belongs to T."}, {"show": ["ab", "bc", "cd", "de", "ea", "ad", "ac", "f"], "hl": [], "cls": {"ab": "tree", "bc": "tree", "cd": "tree", "de": "tree", "ea": "comp", "ad": "comp", "ac": "comp", "f": "comp"}, "hn": {}, "text": "4 edges of T give 4 fundamental cutsets: \u03be = 5 \u2212 1 = 4."}]};
  window.VIZ_CONFIGS['c3-rank'] = {"kind": "graph", "label": "Finding the cycle rank and cutset rank", "w": 400, "h": 290, "r": 20, "nodes": [{"id": "v", "x": 120, "y": 60, "label": "v"}, {"id": "w", "x": 280, "y": 60, "label": "w"}, {"id": "x", "x": 40, "y": 230, "label": "x"}, {"id": "y", "x": 200, "y": 230, "label": "y"}, {"id": "z", "x": 360, "y": 230, "label": "z"}], "edges": [{"id": "x-v", "a": "x", "b": "v", "label": "1"}, {"id": "v-y", "a": "v", "b": "y", "label": "2"}, {"id": "v-z", "a": "v", "b": "z", "label": "3", "lt": 0.34}, {"id": "w-z", "a": "w", "b": "z", "label": "4"}, {"id": "x-y", "a": "x", "b": "y", "label": "5"}, {"id": "v-w", "a": "v", "b": "w", "label": "6"}, {"id": "y-z", "a": "y", "b": "z", "label": "7"}, {"id": "w-y", "a": "w", "b": "y", "label": "8", "lt": 0.3}], "steps": [{"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {}, "hn": {}, "tag": {}, "text": "Goal: find the cycle rank \u03b3 and the cutset rank \u03be of this graph."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {}, "hn": {}, "tag": {"v": "1", "w": "2", "x": "3", "y": "4", "z": "5"}, "text": "Step 1. Count the vertices: n = 5."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {}, "hn": {}, "tag": {}, "text": "Step 2. Count the edges (they are numbered): m = 8."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "set", "v-y": "set", "x-y": "set"}, "hn": {}, "tag": {}, "text": "Step 3. Find a cycle: edges 1, 2, 5 (red)."}, {"show": ["x-v", "v-y", "v-z", "w-z", "v-w", "y-z", "w-y"], "hl": [], "cls": {}, "hn": {}, "tag": {}, "text": "Remove one edge of it: edge 5. Edges removed so far: 1."}, {"show": ["x-v", "v-y", "v-z", "w-z", "v-w", "y-z", "w-y"], "hl": [], "cls": {"v-w": "set", "w-z": "set", "v-z": "set"}, "hn": {}, "tag": {}, "text": "Step 3. Find a cycle: edges 3, 4, 6 (red)."}, {"show": ["x-v", "v-y", "v-z", "w-z", "y-z", "w-y"], "hl": [], "cls": {}, "hn": {}, "tag": {}, "text": "Remove one edge of it: edge 6. Edges removed so far: 2."}, {"show": ["x-v", "v-y", "v-z", "w-z", "y-z", "w-y"], "hl": [], "cls": {"v-y": "set", "v-z": "set", "y-z": "set"}, "hn": {}, "tag": {}, "text": "Step 3. Find a cycle: edges 2, 3, 7 (red)."}, {"show": ["x-v", "v-y", "v-z", "w-z", "w-y"], "hl": [], "cls": {}, "hn": {}, "tag": {}, "text": "Remove one edge of it: edge 7. Edges removed so far: 3."}, {"show": ["x-v", "v-y", "v-z", "w-z", "w-y"], "hl": [], "cls": {"w-y": "set", "w-z": "set", "v-z": "set", "v-y": "set"}, "hn": {}, "tag": {}, "text": "Step 3. Find a cycle: edges 2, 3, 4, 8 (red)."}, {"show": ["x-v", "v-y", "v-z", "w-z"], "hl": [], "cls": {}, "hn": {}, "tag": {}, "text": "Remove one edge of it: edge 8. Edges removed so far: 4."}, {"show": ["x-v", "v-y", "v-z", "w-z"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree"}, "hn": {}, "tag": {}, "text": "No cycle is left. This is a spanning tree."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree", "x-y": "comp", "v-w": "comp", "y-z": "comp", "w-y": "comp"}, "hn": {}, "tag": {}, "text": "Step 4. Cycle rank = number of edges removed (dashed): \u03b3 = 4."}, {"show": ["x-v", "v-y", "v-z", "w-z"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree"}, "hn": {}, "tag": {}, "text": "Step 5. Cutset rank = number of edges left in the tree: \u03be = 4."}, {"show": ["x-v", "v-y", "v-z", "w-z", "x-y", "v-w", "y-z", "w-y"], "hl": [], "cls": {"x-v": "tree", "v-y": "tree", "v-z": "tree", "w-z": "tree", "x-y": "comp", "v-w": "comp", "y-z": "comp", "w-y": "comp"}, "hn": {}, "tag": {}, "text": "Check: \u03b3 = m \u2212 n + 1 = 8 \u2212 5 + 1 = 4. \u03be = n \u2212 1 = 5 \u2212 1 = 4. Together \u03b3 + \u03be = 8 = m."}]};
  window.VIZ_CONFIGS['c3-rankk'] = {"kind": "graph", "label": "Ranks of a graph in two pieces", "w": 400, "h": 290, "r": 20, "nodes": [{"id": "a", "x": 60, "y": 230, "label": "a"}, {"id": "b", "x": 140, "y": 70, "label": "b"}, {"id": "c", "x": 220, "y": 230, "label": "c"}, {"id": "d", "x": 320, "y": 70, "label": "d"}, {"id": "e", "x": 320, "y": 230, "label": "e"}], "edges": [{"id": "a-b", "a": "a", "b": "b"}, {"id": "b-c", "a": "b", "b": "c"}, {"id": "a-c", "a": "a", "b": "c"}, {"id": "d-e", "a": "d", "b": "e"}], "steps": [{"show": ["a-b", "b-c", "a-c", "d-e"], "hl": [], "cls": {}, "hn": {}, "tag": {}, "text": "This graph is in two pieces, so k = 2. n = 5, m = 4."}, {"show": ["a-b", "b-c", "d-e"], "hl": [], "cls": {"a-b": "tree", "b-c": "tree", "d-e": "tree"}, "hn": {}, "tag": {}, "text": "Break the only cycle: remove edge ac. 1 edge removed."}, {"show": ["a-b", "b-c", "a-c", "d-e"], "hl": [], "cls": {"a-b": "tree", "b-c": "tree", "d-e": "tree", "a-c": "comp"}, "hn": {}, "tag": {}, "text": "Each piece is now a tree. \u03b3 = 1 = 4 \u2212 5 + 2. \u03be = 3 = 5 \u2212 2."}]};
  window.VIZ_CONFIGS['c3-n125'] = {"kind": "graph", "label": "Counting labelled trees on five vertices", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "1", "x": 200, "y": 150, "label": "1"}, {"id": "2", "x": 200, "y": 45, "label": "2"}, {"id": "3", "x": 60, "y": 230, "label": "3"}, {"id": "4", "x": 200, "y": 260, "label": "4"}, {"id": "5", "x": 340, "y": 230, "label": "5"}], "edges": [{"id": "1-2", "a": "1", "b": "2"}, {"id": "1-3", "a": "1", "b": "3"}, {"id": "1-4", "a": "1", "b": "4"}, {"id": "1-5", "a": "1", "b": "5"}, {"id": "2-3", "a": "2", "b": "3"}, {"id": "2-4", "a": "2", "b": "4"}, {"id": "2-5", "a": "2", "b": "5"}, {"id": "3-4", "a": "3", "b": "4"}, {"id": "3-5", "a": "3", "b": "5"}, {"id": "4-5", "a": "4", "b": "5"}], "steps": [{"show": ["1-2", "1-3", "1-4", "1-5"], "hl": ["1-2", "1-3", "1-4", "1-5"], "hn": {"1": "c1"}, "text": "Shape 1, the star: choose the centre. 5 trees."}, {"show": ["1-2", "2-3", "3-4", "4-5"], "hl": ["1-2", "2-3", "3-4", "4-5"], "hn": {}, "text": "Shape 2, the path: 5!/2 = 60 trees."}, {"show": ["1-2", "1-3", "1-4", "2-5"], "hl": ["1-2", "1-3", "1-4", "2-5"], "hn": {"1": "c1", "2": "c2"}, "text": "Shape 3, the fork: 5 \u00d7 4 \u00d7 3 = 60 trees. Total 5 + 60 + 60 = 125."}, {"show": [], "hl": [], "hn": {"1": "c1", "2": "c2"}, "text": "Now the general idea. Fix the degrees: deg 1 = 3, deg 2 = 2, the others 1."}, {"show": ["1-2", "2-3", "1-4", "1-5"], "hl": ["1-2", "2-3", "1-4", "1-5"], "hn": {"1": "c1", "2": "c2"}, "text": "Tree 1 of 3: vertex 2 takes leaf 3, vertex 1 takes 4 and 5."}, {"show": ["1-2", "2-4", "1-3", "1-5"], "hl": ["1-2", "2-4", "1-3", "1-5"], "hn": {"1": "c1", "2": "c2"}, "text": "Tree 2 of 3: vertex 2 takes leaf 4, vertex 1 takes 3 and 5."}, {"show": ["1-2", "2-5", "1-3", "1-4"], "hl": ["1-2", "2-5", "1-3", "1-4"], "hn": {"1": "c1", "2": "c2"}, "text": "Tree 3 of 3: vertex 2 takes leaf 5, vertex 1 takes 3 and 4."}, {"show": ["1-2", "2-5", "1-3", "1-4"], "hl": ["1-2", "2-5", "1-3", "1-4"], "hn": {"1": "c1", "2": "c2"}, "text": "So 3 trees, and the formula agrees: 3! / (2! \u00d7 1!) = 3."}]};
  window.VIZ_CONFIGS['s4-adj'] = {"kind": "graph", "label": "s4-adj", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "1", "x": 90, "y": 70, "label": "1"}, {"id": "2", "x": 90, "y": 230, "label": "2"}, {"id": "3", "x": 210, "y": 150, "label": "3"}, {"id": "4", "x": 340, "y": 150, "label": "4"}], "edges": [{"id": "1>2", "a": "1", "b": "2"}, {"id": "1>3", "a": "1", "b": "3"}, {"id": "2>3", "a": "2", "b": "3"}, {"id": "3>4", "a": "3", "b": "4"}], "steps": [{"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {}, "text": "A graph on 4 vertices. A has one row and one column for each vertex.", "panel": "<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set"}, "hn": {"1": "c1", "2": "c1"}, "text": "Edge 12: write 1 in row 1 column 2, and in row 2 column 1.", "panel": "<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\"></td><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>2</th><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>3": "set"}, "hn": {"1": "c1", "3": "c1"}, "text": "Edge 13: write 1 in row 1 column 3, and in row 3 column 1.", "panel": "<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\"></td><td class=\"\">1</td><td class=\"new\">1</td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"2>3": "set"}, "hn": {"2": "c1", "3": "c1"}, "text": "Edge 23: write 1 in row 2 column 3, and in row 3 column 2.", "panel": "<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\"></td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\"></td><td class=\"new\">1</td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"3>4": "set"}, "hn": {"3": "c1", "4": "c1"}, "text": "Edge 34: write 1 in row 3 column 4, and in row 4 column 3.", "panel": "<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\"></td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\"></td><td class=\"\">1</td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\"></td><td class=\"new\">1</td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"new\">1</td><td class=\"\"></td></tr></table>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {}, "text": "All other entries are 0. A is symmetric, and each row sum is a degree.", "panel": "<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table>"}], "panel": true};
  window.VIZ_CONFIGS['s4-walk'] = {"kind": "graph", "label": "Filling A squared one box at a time", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "1", "x": 90, "y": 70, "label": "1"}, {"id": "2", "x": 90, "y": 230, "label": "2"}, {"id": "3", "x": 210, "y": 150, "label": "3"}, {"id": "4", "x": 340, "y": 150, "label": "4"}], "edges": [{"id": "1>2", "a": "1", "b": "2"}, {"id": "1>3", "a": "1", "b": "3"}, {"id": "2>3", "a": "2", "b": "3"}, {"id": "3>4", "a": "3", "b": "4"}], "steps": [{"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {}, "text": "Think of 4 towns and some roads. A walk of length 2 is a trip that uses 2 roads.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A (1 = road, 0 = no road)</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set"}, "hn": {"1": "c1", "2": "c2"}, "text": "Road 1–2: write 1 in box (1,2) and box (2,1).", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A (1 = road, 0 = no road)</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\"></td><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>2</th><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>3": "set"}, "hn": {"1": "c1", "3": "c2"}, "text": "Road 1–3: write 1 in box (1,3) and box (3,1).", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A (1 = road, 0 = no road)</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\"></td><td class=\"\">1</td><td class=\"new\">1</td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"2>3": "set"}, "hn": {"2": "c1", "3": "c2"}, "text": "Road 2–3: write 1 in box (2,3) and box (3,2).", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A (1 = road, 0 = no road)</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\"></td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\"></td><td class=\"new\">1</td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"3>4": "set"}, "hn": {"3": "c1", "4": "c2"}, "text": "Road 3–4: write 1 in box (3,4) and box (4,3).", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A (1 = road, 0 = no road)</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\"></td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\"></td><td class=\"\">1</td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\"></td><td class=\"new\">1</td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"new\">1</td><td class=\"\"></td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {}, "text": "Every other box has no road, so write 0. A is just a yes/no table of roads.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A (1 = road, 0 = no road)</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"neg\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"neg\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"neg\">0</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {}, "text": "To go from town i to town j in two roads, you must stop in one town in between. Is there a road i → middle? Is there a road middle → j? Multiply: you get 1 only when both roads exist. Add over all middle towns. That is the number of trips.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A (1 = road, 0 = no road)</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {}, "text": "We fill A² one box at a time. Box (i, j) counts the trips of 2 roads from town i to town j. So we look for a middle town.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>A²</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set", "1>3": "set"}, "hn": {"1": "c1"}, "text": "Box (row 1, column 1): 0 + 1 + 1 + 0 = 2. Go to a neighbour and come back: 1→2→1, 1→3→1. Town 1 has 2 roads.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"neg\">0</td><td class=\"new\">1</td><td class=\"new\">1</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"new\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"new\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"neg\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>A²</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"new\">2</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 1→middle?</th><th>road middle→1?</th><th>multiply</th></tr><tr><th>1</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>2</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>3</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>4</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add: number of trips</th><td class=\"pick\">2</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>3": "set", "2>3": "set"}, "hn": {"1": "c1", "2": "c2"}, "text": "Box (row 1, column 2): 0 + 0 + 1 + 0 = 1. Only town 3 has a road to both 1 and 2: 1→3→2.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"new\">1</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"new\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>A²</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 1→middle?</th><th>road middle→2?</th><th>multiply</th></tr><tr><th>1</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>2</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>3</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>4</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add: number of trips</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set", "2>3": "set"}, "hn": {"1": "c1", "3": "c2"}, "text": "Box (row 1, column 3): 0 + 1 + 0 + 0 = 1. Only town 2 has a road to both 1 and 3: 1→2→3.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"neg\">0</td><td class=\"new\">1</td><td class=\"neg\">1</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"new\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"neg\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"neg\">1</td><td class=\"\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>A²</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"new\">1</td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 1→middle?</th><th>road middle→3?</th><th>multiply</th></tr><tr><th>1</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>2</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>3</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>4</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add: number of trips</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>3": "set", "3>4": "set"}, "hn": {"1": "c1", "4": "c2"}, "text": "Box (row 1, column 4): 0 + 0 + 1 + 0 = 1. Only town 3 has a road to both 1 and 4: 1→3→4.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"new\">1</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"neg\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"new\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"neg\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>A²</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"new\">1</td></tr><tr><th>2</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 1→middle?</th><th>road middle→4?</th><th>multiply</th></tr><tr><th>1</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>2</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>3</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>4</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add: number of trips</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"2>3": "set", "1>3": "set"}, "hn": {"2": "c1", "1": "c2"}, "text": "Box (row 2, column 1): 0 + 0 + 1 + 0 = 1. Only town 3 has a road to both 2 and 1: 2→3→1.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"neg\">1</td><td class=\"neg\">0</td><td class=\"new\">1</td><td class=\"neg\">0</td></tr><tr><th>3</th><td class=\"new\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"neg\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>A²</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 2→middle?</th><th>road middle→1?</th><th>multiply</th></tr><tr><th>1</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>2</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>3</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>4</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add: number of trips</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set", "2>3": "set"}, "hn": {"2": "c1"}, "text": "Box (row 2, column 2): 1 + 0 + 1 + 0 = 2. Go to a neighbour and come back: 2→1→2, 2→3→2. Town 2 has 2 roads.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"new\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"new\">1</td><td class=\"neg\">0</td><td class=\"new\">1</td><td class=\"neg\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"new\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>A²</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"new\">2</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 2→middle?</th><th>road middle→2?</th><th>multiply</th></tr><tr><th>1</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>2</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>3</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>4</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add: number of trips</th><td class=\"pick\">2</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set", "1>3": "set"}, "hn": {"2": "c1", "3": "c2"}, "text": "Box (row 2, column 3): 1 + 0 + 0 + 0 = 1. Only town 1 has a road to both 2 and 3: 2→1→3.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"new\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"new\">1</td><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"neg\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"neg\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"neg\">1</td><td class=\"\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>A²</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">2</td><td class=\"new\">1</td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 2→middle?</th><th>road middle→3?</th><th>multiply</th></tr><tr><th>1</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>2</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>3</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>4</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add: number of trips</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"2>3": "set", "3>4": "set"}, "hn": {"2": "c1", "4": "c2"}, "text": "Box (row 2, column 4): 0 + 0 + 1 + 0 = 1. Only town 3 has a road to both 2 and 4: 2→3→4.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"neg\">1</td><td class=\"neg\">0</td><td class=\"new\">1</td><td class=\"neg\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"new\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"neg\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>A²</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">2</td><td class=\"\">1</td><td class=\"new\">1</td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 2→middle?</th><th>road middle→4?</th><th>multiply</th></tr><tr><th>1</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>2</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>3</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>4</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add: number of trips</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"2>3": "set", "1>2": "set"}, "hn": {"3": "c1", "1": "c2"}, "text": "Box (row 3, column 1): 0 + 1 + 0 + 0 = 1. Only town 2 has a road to both 3 and 1: 3→2→1.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"new\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"neg\">1</td><td class=\"new\">1</td><td class=\"neg\">0</td><td class=\"neg\">1</td></tr><tr><th>4</th><td class=\"neg\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>A²</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>3</th><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 3→middle?</th><th>road middle→1?</th><th>multiply</th></tr><tr><th>1</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>2</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>3</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>4</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add: number of trips</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>3": "set", "1>2": "set"}, "hn": {"3": "c1", "2": "c2"}, "text": "Box (row 3, column 2): 1 + 0 + 0 + 0 = 1. Only town 1 has a road to both 3 and 2: 3→1→2.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"new\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"new\">1</td><td class=\"neg\">1</td><td class=\"neg\">0</td><td class=\"neg\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>A²</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 3→middle?</th><th>road middle→2?</th><th>multiply</th></tr><tr><th>1</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>2</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>3</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>4</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add: number of trips</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>3": "set", "2>3": "set", "3>4": "set"}, "hn": {"3": "c1"}, "text": "Box (row 3, column 3): 1 + 1 + 0 + 1 = 3. Go to a neighbour and come back: 3→1→3, 3→2→3, 3→4→3. Town 3 has 3 roads.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"new\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"new\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"new\">1</td><td class=\"new\">1</td><td class=\"neg\">0</td><td class=\"new\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"new\">1</td><td class=\"\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>A²</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"new\">3</td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 3→middle?</th><th>road middle→3?</th><th>multiply</th></tr><tr><th>1</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>2</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>3</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>4</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th colspan=\"3\">add: number of trips</th><td class=\"pick\">3</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {"3": "c1", "4": "c2"}, "text": "Box (row 3, column 4): 0 + 0 + 0 + 0 = 0. No town has a road to both 3 and 4.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"neg\">0</td></tr><tr><th>3</th><td class=\"neg\">1</td><td class=\"neg\">1</td><td class=\"neg\">0</td><td class=\"neg\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"neg\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>A²</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">3</td><td class=\"new\">0</td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 3→middle?</th><th>road middle→4?</th><th>multiply</th></tr><tr><th>1</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>2</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>3</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>4</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add: number of trips</th><td class=\"pick\">0</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"3>4": "set", "1>3": "set"}, "hn": {"4": "c1", "1": "c2"}, "text": "Box (row 4, column 1): 0 + 0 + 1 + 0 = 1. Only town 3 has a road to both 4 and 1: 4→3→1.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"neg\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"new\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"new\">1</td><td class=\"neg\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>A²</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">3</td><td class=\"\">0</td></tr><tr><th>4</th><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 4→middle?</th><th>road middle→1?</th><th>multiply</th></tr><tr><th>1</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>2</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>3</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>4</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add: number of trips</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"3>4": "set", "2>3": "set"}, "hn": {"4": "c1", "2": "c2"}, "text": "Box (row 4, column 2): 0 + 0 + 1 + 0 = 1. Only town 3 has a road to both 4 and 2: 4→3→2.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"neg\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"new\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"new\">1</td><td class=\"neg\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>A²</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">3</td><td class=\"\">0</td></tr><tr><th>4</th><td class=\"\">1</td><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 4→middle?</th><th>road middle→2?</th><th>multiply</th></tr><tr><th>1</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>2</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>3</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>4</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add: number of trips</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {"4": "c1", "3": "c2"}, "text": "Box (row 4, column 3): 0 + 0 + 0 + 0 = 0. No town has a road to both 4 and 3.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"neg\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"neg\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"neg\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"neg\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>A²</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">3</td><td class=\"\">0</td></tr><tr><th>4</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"new\">0</td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 4→middle?</th><th>road middle→3?</th><th>multiply</th></tr><tr><th>1</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>2</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>3</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>4</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add: number of trips</th><td class=\"pick\">0</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"3>4": "set"}, "hn": {"4": "c1"}, "text": "Box (row 4, column 4): 0 + 0 + 1 + 0 = 1. Go to a neighbour and come back: 4→3→4. Town 4 has 1 road.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"neg\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"new\">1</td></tr><tr><th>4</th><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"new\">1</td><td class=\"neg\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>A²</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">3</td><td class=\"\">0</td></tr><tr><th>4</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"new\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 4→middle?</th><th>road middle→4?</th><th>multiply</th></tr><tr><th>1</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>2</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>3</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>4</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add: number of trips</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {}, "text": "A² is full. Each diagonal box is the number of roads at that town.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>A²</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"new\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"new\">2</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"new\">3</td><td class=\"\">0</td></tr><tr><th>4</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"new\">1</td></tr></table></div>"}], "panel": true, "road": true};
  window.VIZ_CONFIGS['s4-tri'] = {"kind": "graph", "label": "s4-tri", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "1", "x": 90, "y": 70, "label": "1"}, {"id": "2", "x": 90, "y": 230, "label": "2"}, {"id": "3", "x": 210, "y": 150, "label": "3"}, {"id": "4", "x": 340, "y": 150, "label": "4"}], "edges": [{"id": "1>2", "a": "1", "b": "2"}, {"id": "1>3", "a": "1", "b": "3"}, {"id": "2>3", "a": "2", "b": "3"}, {"id": "3>4", "a": "3", "b": "4"}], "steps": [{"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set", "2>3": "set", "1>3": "set"}, "hn": {}, "text": "Three towns, 1, 2 and 3, are joined by a ring of roads: one triangle."}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set", "2>3": "set", "1>3": "set"}, "hn": {"1": "c1"}, "text": "Round trip 1: 1→2→3→1. It starts and ends at town 1."}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set", "2>3": "set", "1>3": "set"}, "hn": {"1": "c1"}, "text": "Round trip 2: 1→3→2→1. It starts and ends at town 1."}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set", "2>3": "set", "1>3": "set"}, "hn": {"2": "c1"}, "text": "Round trip 3: 2→1→3→2. It starts and ends at town 2."}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set", "2>3": "set", "1>3": "set"}, "hn": {"2": "c1"}, "text": "Round trip 4: 2→3→1→2. It starts and ends at town 2."}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set", "2>3": "set", "1>3": "set"}, "hn": {"3": "c1"}, "text": "Round trip 5: 3→1→2→3. It starts and ends at town 3."}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set", "2>3": "set", "1>3": "set"}, "hn": {"3": "c1"}, "text": "Round trip 6: 3→2→1→3. It starts and ends at town 3."}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set", "2>3": "set", "1>3": "set"}, "hn": {}, "text": "The diagonal of A³ is 2, 2, 2, 0. So there are 6 round trips of 3 roads, all on one triangle: 6 = 6 × 1.", "panel": "<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"new\">2</td><td class=\"\">3</td><td class=\"\">4</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"\">3</td><td class=\"new\">2</td><td class=\"\">4</td><td class=\"\">1</td></tr><tr><th>3</th><td class=\"\">4</td><td class=\"\">4</td><td class=\"new\">2</td><td class=\"\">3</td></tr><tr><th>4</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">3</td><td class=\"new\">0</td></tr></table>"}], "panel": true, "road": true};
  window.VIZ_CONFIGS['s4-bip'] = {"kind": "graph", "label": "s4-bip", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "a", "x": 70, "y": 70, "label": "a"}, {"id": "b", "x": 330, "y": 70, "label": "b"}, {"id": "c", "x": 70, "y": 230, "label": "c"}, {"id": "d", "x": 330, "y": 230, "label": "d"}], "edges": [{"id": "a>b", "a": "a", "b": "b"}, {"id": "a>d", "a": "a", "b": "d"}, {"id": "c>b", "a": "c", "b": "b"}], "steps": [{"show": ["a>b", "a>d", "c>b"], "hl": [], "cls": {}, "hn": {"a": "c1", "c": "c1", "b": "c2", "d": "c2"}, "text": "A bipartite graph: one side is {a, c}, the other is {b, d}."}, {"show": ["a>b", "a>d", "c>b"], "hl": [], "cls": {}, "hn": {"a": "c1", "c": "c1", "b": "c2", "d": "c2"}, "text": "List side {a, c} first. The two shaded blocks are zero, because no edge stays inside a side.", "panel": "<table><tr><th></th><th>a</th><th>c</th><th>b</th><th>d</th></tr><tr><th>a</th><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>c</th><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>b</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"neg\">0</td><td class=\"neg\">0</td></tr><tr><th>d</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"neg\">0</td><td class=\"neg\">0</td></tr></table>"}], "panel": true};
  window.VIZ_CONFIGS['s4-perm'] = {"kind": "graph", "label": "s4-perm", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "1", "x": 50, "y": 150, "label": "1"}, {"id": "2", "x": 150, "y": 70, "label": "2"}, {"id": "3", "x": 250, "y": 230, "label": "3"}, {"id": "4", "x": 350, "y": 150, "label": "4"}], "edges": [{"id": "1>2", "a": "1", "b": "2"}, {"id": "2>3", "a": "2", "b": "3"}, {"id": "3>4", "a": "3", "b": "4"}, {"id": "1>3", "a": "1", "b": "3"}, {"id": "1>4", "a": "1", "b": "4"}, {"id": "2>4", "a": "2", "b": "4"}], "steps": [{"show": ["1>2", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {}, "text": "Graph of A₁: the path 1, 2, 3, 4.", "panel": "<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table>"}, {"show": ["1>3", "1>4", "2>4"], "hl": [], "cls": {}, "hn": {}, "text": "Graph of A₂: also a path, 3, 1, 4, 2.", "panel": "<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>4</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr></table>"}, {"show": ["1>3", "1>4", "2>4"], "hl": [], "cls": {}, "hn": {}, "text": "So rename 1→3, 2→1, 3→4, 4→2. Then path 1, 2, 3, 4 becomes path 3, 1, 4, 2.", "tag": {"3": "was 1", "1": "was 2", "4": "was 3", "2": "was 4"}}], "panel": true};
  window.VIZ_CONFIGS['s4-inc'] = {"kind": "graph", "label": "s4-inc", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "1", "x": 90, "y": 70, "label": "1"}, {"id": "2", "x": 90, "y": 230, "label": "2"}, {"id": "3", "x": 210, "y": 150, "label": "3"}, {"id": "4", "x": 340, "y": 150, "label": "4"}], "edges": [{"id": "1>2", "a": "1", "b": "2", "label": "e1"}, {"id": "1>3", "a": "1", "b": "3", "label": "e2"}, {"id": "2>3", "a": "2", "b": "3", "label": "e3"}, {"id": "3>4", "a": "3", "b": "4", "label": "e4"}], "steps": [{"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set"}, "hn": {"1": "c1", "2": "c1"}, "text": "Column e1 is the edge 12: a 1 in rows 1 and 2. The column adds to 2.", "panel": "<table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>2</th><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>3": "set"}, "hn": {"1": "c1", "3": "c1"}, "text": "Column e2 is the edge 13: a 1 in rows 1 and 3. The column adds to 2.", "panel": "<table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"\">1</td><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\"></td><td class=\"\"></td></tr></table>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"2>3": "set"}, "hn": {"2": "c1", "3": "c1"}, "text": "Column e3 is the edge 23: a 1 in rows 2 and 3. The column adds to 2.", "panel": "<table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"new\">1</td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"new\">1</td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\"></td></tr></table>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"3>4": "set"}, "hn": {"3": "c1", "4": "c1"}, "text": "Column e4 is the edge 34: a 1 in rows 3 and 4. The column adds to 2.", "panel": "<table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"new\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"new\">1</td></tr></table>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {}, "text": "M Mᵀ has the degrees on the diagonal and A elsewhere.", "panel": "<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"new\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"new\">2</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"new\">3</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"new\">1</td></tr></table>"}], "panel": true};
  window.VIZ_CONFIGS['s4-g1'] = {"kind": "graph", "label": "s4-g1", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "1", "x": 60, "y": 110, "label": "1"}, {"id": "2", "x": 170, "y": 40, "label": "2"}, {"id": "3", "x": 320, "y": 80, "label": "3"}, {"id": "4", "x": 340, "y": 200, "label": "4"}, {"id": "5", "x": 280, "y": 270, "label": "5"}, {"id": "6", "x": 100, "y": 240, "label": "6"}], "edges": [{"id": "1>2", "a": "1", "b": "2"}, {"id": "1>3", "a": "1", "b": "3"}, {"id": "1>4", "a": "1", "b": "4"}, {"id": "2>5", "a": "2", "b": "5"}, {"id": "2>6", "a": "2", "b": "6"}, {"id": "3>5", "a": "3", "b": "5"}, {"id": "3>6", "a": "3", "b": "6"}, {"id": "4>5", "a": "4", "b": "5"}, {"id": "4>6", "a": "4", "b": "6"}, {"id": "1>5", "a": "1", "b": "5"}, {"id": "1>6", "a": "1", "b": "6"}, {"id": "2>3", "a": "2", "b": "3"}, {"id": "2>4", "a": "2", "b": "4"}, {"id": "3>4", "a": "3", "b": "4"}, {"id": "5>6", "a": "5", "b": "6"}], "steps": [{"show": ["1>2", "1>3", "1>4", "2>5", "2>6", "3>5", "3>6", "4>5", "4>6"], "hl": [], "cls": {}, "hn": {}, "text": "The given graph, and its adjacency matrix.", "panel": "<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>5</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>6</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr></table>"}, {"show": ["1>5", "1>6", "2>3", "2>4", "3>4", "5>6"], "hl": [], "cls": {"1>5": "comp", "1>6": "comp", "2>3": "comp", "2>4": "comp", "3>4": "comp", "5>6": "comp"}, "hn": {}, "text": "The complement (dashed): exactly the missing pairs.", "panel": "<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>5</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>6</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table>"}], "panel": true};
  window.VIZ_CONFIGS['s4-g2'] = {"kind": "graph", "label": "s4-g2", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "1", "x": 60, "y": 140, "label": "1"}, {"id": "2", "x": 160, "y": 60, "label": "2"}, {"id": "3", "x": 320, "y": 60, "label": "3"}, {"id": "4", "x": 330, "y": 200, "label": "4"}, {"id": "5", "x": 200, "y": 270, "label": "5"}], "edges": [{"id": "1>2", "a": "1", "b": "2"}, {"id": "1>4", "a": "1", "b": "4"}, {"id": "2>3", "a": "2", "b": "3"}, {"id": "2>4", "a": "2", "b": "4"}, {"id": "2>5", "a": "2", "b": "5"}, {"id": "3>4", "a": "3", "b": "4"}, {"id": "3>5", "a": "3", "b": "5"}, {"id": "1>3", "a": "1", "b": "3"}, {"id": "1>5", "a": "1", "b": "5"}, {"id": "4>5", "a": "4", "b": "5"}], "steps": [{"show": ["1>2", "1>4", "2>3", "2>4", "2>5", "3>4", "3>5"], "hl": [], "cls": {}, "hn": {}, "text": "The given graph, and its adjacency matrix.", "panel": "<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>5</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr></table>"}, {"show": ["1>3", "1>5", "4>5"], "hl": [], "cls": {"1>3": "comp", "1>5": "comp", "4>5": "comp"}, "hn": {}, "text": "The complement (dashed): exactly the missing pairs.", "panel": "<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>5</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table>"}], "panel": true};
  window.VIZ_CONFIGS['s4-g1bip'] = {"kind": "graph", "label": "s4-g1bip", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "1", "x": 60, "y": 110, "label": "1"}, {"id": "2", "x": 170, "y": 40, "label": "2"}, {"id": "3", "x": 320, "y": 80, "label": "3"}, {"id": "4", "x": 340, "y": 200, "label": "4"}, {"id": "5", "x": 280, "y": 270, "label": "5"}, {"id": "6", "x": 100, "y": 240, "label": "6"}], "edges": [{"id": "1>2", "a": "1", "b": "2"}, {"id": "1>3", "a": "1", "b": "3"}, {"id": "1>4", "a": "1", "b": "4"}, {"id": "2>5", "a": "2", "b": "5"}, {"id": "2>6", "a": "2", "b": "6"}, {"id": "3>5", "a": "3", "b": "5"}, {"id": "3>6", "a": "3", "b": "6"}, {"id": "4>5", "a": "4", "b": "5"}, {"id": "4>6", "a": "4", "b": "6"}], "steps": [{"show": ["1>2", "1>3", "1>4", "2>5", "2>6", "3>5", "3>6", "4>5", "4>6"], "hl": [], "cls": {}, "hn": {"2": "c1", "3": "c1", "4": "c1", "1": "c2", "5": "c2", "6": "c2"}, "text": "G₁ is bipartite: {2, 3, 4} and {1, 5, 6}."}, {"show": ["1>2", "1>3", "1>4", "2>5", "2>6", "3>5", "3>6", "4>5", "4>6"], "hl": [], "cls": {}, "hn": {"2": "c1", "3": "c1", "4": "c1", "1": "c2", "5": "c2", "6": "c2"}, "text": "All 3 × 3 = 9 edges between the sides are present, so G₁ is K₃,₃."}]};
  window.VIZ_CONFIGS['s4-g2odd'] = {"kind": "graph", "label": "s4-g2odd", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "1", "x": 60, "y": 140, "label": "1"}, {"id": "2", "x": 160, "y": 60, "label": "2"}, {"id": "3", "x": 320, "y": 60, "label": "3"}, {"id": "4", "x": 330, "y": 200, "label": "4"}, {"id": "5", "x": 200, "y": 270, "label": "5"}], "edges": [{"id": "1>2", "a": "1", "b": "2"}, {"id": "1>4", "a": "1", "b": "4"}, {"id": "2>3", "a": "2", "b": "3"}, {"id": "2>4", "a": "2", "b": "4"}, {"id": "2>5", "a": "2", "b": "5"}, {"id": "3>4", "a": "3", "b": "4"}, {"id": "3>5", "a": "3", "b": "5"}], "steps": [{"show": ["1>2", "1>4", "2>3", "2>4", "2>5", "3>4", "3>5"], "hl": [], "cls": {}, "hn": {}, "text": "G₂."}, {"show": ["1>2", "1>4", "2>3", "2>4", "2>5", "3>4", "3>5"], "hl": [], "cls": {"1>2": "set", "2>4": "set", "1>4": "set"}, "hn": {}, "text": "The cycle 1, 2, 4, 1 has length 3, so G₂ is not bipartite."}]};
  window.VIZ_CONFIGS['s4-a3'] = {"kind": "graph", "label": "s4-a3", "w": 400, "h": 220, "r": 20, "nodes": [{"id": "x", "x": 80, "y": 60, "label": "x"}, {"id": "u", "x": 130, "y": 160, "label": "u"}, {"id": "v", "x": 270, "y": 160, "label": "v"}, {"id": "y", "x": 320, "y": 60, "label": "y"}], "edges": [{"id": "u>v", "a": "u", "b": "v"}, {"id": "x>v", "a": "x", "b": "v"}, {"id": "y>u", "a": "y", "b": "u"}], "steps": [{"show": ["u>v", "x>v", "y>u"], "hl": [], "cls": {}, "hn": {}, "text": "An edge uv. Count walks of length 3 from u to v."}, {"show": ["u>v", "x>v", "y>u"], "hl": [], "cls": {"u>v": "set", "x>v": "set"}, "hn": {"u": "c1", "v": "c2"}, "text": "Walks u, v, x, v: one for each neighbour x of v. That is deg(v) walks."}, {"show": ["u>v", "x>v", "y>u"], "hl": [], "cls": {"u>v": "set", "y>u": "set"}, "hn": {"u": "c1", "v": "c2"}, "text": "Walks u, y, u, v: one for each neighbour y of u. That is deg(u) walks."}, {"show": ["u>v", "x>v", "y>u"], "hl": [], "cls": {"u>v": "common"}, "hn": {}, "text": "The walk u, v, u, v is in both lists. So there are at least deg(u) + deg(v) − 1 walks."}]};
  window.VIZ_CONFIGS['s4-conn'] = {"kind": "graph", "label": "s4-conn", "w": 400, "h": 190, "r": 20, "nodes": [{"id": "1", "x": 60, "y": 100, "label": "1"}, {"id": "2", "x": 160, "y": 100, "label": "2"}, {"id": "3", "x": 260, "y": 100, "label": "3"}, {"id": "4", "x": 360, "y": 100, "label": "4"}], "edges": [{"id": "1>2", "a": "1", "b": "2"}, {"id": "2>3", "a": "2", "b": "3"}, {"id": "3>4", "a": "3", "b": "4"}], "steps": [{"show": ["1>2", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set"}, "hn": {"1": "c1", "2": "c2"}, "text": "B₁ = A: only neighbours are reached from vertex 1."}, {"show": ["1>2", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set", "2>3": "set"}, "hn": {"1": "c1", "2": "c2", "3": "c2"}, "text": "B₂: vertex 3 is reached too. Entry (1,4) is still 0."}, {"show": ["1>2", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set", "2>3": "set", "3>4": "set"}, "hn": {"1": "c1", "2": "c2", "3": "c2", "4": "c2"}, "text": "B₃: vertex 4 is reached. No zero is left, and 3 = diam(G)."}]};
  window.VIZ_CONFIGS['s4-eig'] = {"kind": "graph", "label": "s4-eig", "w": 400, "h": 260, "r": 20, "nodes": [{"id": "a", "x": 200, "y": 40, "label": "a"}, {"id": "b", "x": 320, "y": 200, "label": "b"}, {"id": "c", "x": 80, "y": 200, "label": "c"}, {"id": "d", "x": 200, "y": 140, "label": "d"}], "edges": [{"id": "a>b", "a": "a", "b": "b"}, {"id": "a>c", "a": "a", "b": "c"}, {"id": "a>d", "a": "a", "b": "d"}, {"id": "b>c", "a": "b", "b": "c"}, {"id": "b>d", "a": "b", "b": "d"}, {"id": "c>d", "a": "c", "b": "d"}], "steps": [{"show": ["a>b", "a>c", "a>d", "b>c", "b>d", "c>d"], "hl": [], "cls": {}, "hn": {}, "text": "K₄. Put the number 1 on every vertex: this is the vector x.", "tag": {"a": "1", "b": "1", "c": "1", "d": "1"}}, {"show": ["a>b", "a>c", "a>d", "b>c", "b>d", "c>d"], "hl": [], "cls": {}, "hn": {}, "text": "Ax replaces each number by the sum of the neighbours: every vertex gets 3.", "tag": {"a": "3", "b": "3", "c": "3", "d": "3"}}, {"show": ["a>b", "a>c", "a>d", "b>c", "b>d", "c>d"], "hl": [], "cls": {}, "hn": {}, "text": "So Ax = 3x: 3 is an eigenvalue of K₄.", "tag": {"a": "3 × 1", "b": "3 × 1", "c": "3 × 1", "d": "3 × 1"}}]};
  window.VIZ_CONFIGS['s4-cosp'] = {"kind": "graph", "label": "s4-cosp", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "c", "x": 90, "y": 150, "label": "c"}, {"id": "l1", "x": 30, "y": 60, "label": ""}, {"id": "l2", "x": 150, "y": 60, "label": ""}, {"id": "l3", "x": 30, "y": 240, "label": ""}, {"id": "l4", "x": 150, "y": 240, "label": ""}, {"id": "p", "x": 240, "y": 90, "label": ""}, {"id": "q", "x": 340, "y": 90, "label": ""}, {"id": "r", "x": 340, "y": 200, "label": ""}, {"id": "s", "x": 240, "y": 200, "label": ""}, {"id": "t", "x": 290, "y": 270, "label": ""}], "edges": [{"id": "c>l1", "a": "c", "b": "l1"}, {"id": "c>l2", "a": "c", "b": "l2"}, {"id": "c>l3", "a": "c", "b": "l3"}, {"id": "c>l4", "a": "c", "b": "l4"}, {"id": "p>q", "a": "p", "b": "q"}, {"id": "q>r", "a": "q", "b": "r"}, {"id": "r>s", "a": "r", "b": "s"}, {"id": "s>p", "a": "s", "b": "p"}], "steps": [{"show": ["c>l1", "c>l2", "c>l3", "c>l4", "p>q", "q>r", "r>s", "s>p"], "hl": [], "cls": {}, "hn": {}, "text": "Left: K₁,₄. Right: C₄ plus one lonely vertex. Both have eigenvalues 2, 0, 0, 0, −2."}, {"show": ["c>l1", "c>l2", "c>l3", "c>l4", "p>q", "q>r", "r>s", "s>p"], "hl": [], "cls": {}, "hn": {"c": "c1", "t": "c2"}, "text": "The left graph is connected. The right graph is not. So the spectrum does not determine the graph."}]};
  window.VIZ_CONFIGS['s4-p4'] = {"kind": "graph", "label": "s4-p4", "w": 400, "h": 180, "r": 20, "nodes": [{"id": "1", "x": 60, "y": 100, "label": "1"}, {"id": "2", "x": 160, "y": 60, "label": "2"}, {"id": "3", "x": 260, "y": 60, "label": "3"}, {"id": "4", "x": 360, "y": 100, "label": "4"}], "edges": [{"id": "1>2", "a": "1", "b": "2"}, {"id": "2>3", "a": "2", "b": "3"}, {"id": "3>4", "a": "3", "b": "4"}, {"id": "2>4", "a": "2", "b": "4"}, {"id": "1>4", "a": "1", "b": "4"}, {"id": "1>3", "a": "1", "b": "3"}], "steps": [{"show": ["1>2", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {"1": "c1", "4": "c2"}, "text": "P₄ has diameter 3."}, {"show": ["2>4", "1>4", "1>3"], "hl": [], "cls": {"2>4": "comp", "1>4": "comp", "1>3": "comp"}, "hn": {"2": "c1", "3": "c2"}, "text": "Its complement (dashed) is again a path: 2, 4, 1, 3. So its diameter is also 3."}]};
  window.VIZ_CONFIGS['s5-strong'] = {"kind": "graph", "label": "s5-strong", "w": 400, "h": 250, "r": 20, "nodes": [{"id": "a", "x": 60, "y": 80, "label": "a"}, {"id": "b", "x": 160, "y": 80, "label": "b"}, {"id": "c", "x": 110, "y": 200, "label": "c"}, {"id": "x", "x": 240, "y": 80, "label": "x"}, {"id": "y", "x": 350, "y": 80, "label": "y"}, {"id": "z", "x": 295, "y": 200, "label": "z"}], "edges": [{"id": "a>b", "a": "a", "b": "b", "dir": true}, {"id": "b>c", "a": "b", "b": "c", "dir": true}, {"id": "c>a", "a": "c", "b": "a", "dir": true}, {"id": "x>y", "a": "x", "b": "y", "dir": true}, {"id": "y>z", "a": "y", "b": "z", "dir": true}, {"id": "x>z", "a": "x", "b": "z", "dir": true}], "steps": [{"show": ["a>b", "b>c", "c>a", "x>y", "y>z", "x>z"], "hl": [], "cls": {}, "hn": {}, "text": "Left: arcs go round. Right: two arcs leave x and none enters it."}, {"show": ["a>b", "b>c", "c>a", "x>y", "y>z", "x>z"], "hl": [], "cls": {"a>b": "set", "b>c": "set", "c>a": "set"}, "hn": {}, "text": "Left is strongly connected: follow the circle from anywhere to anywhere."}, {"show": ["a>b", "b>c", "c>a", "x>y", "y>z", "x>z"], "hl": [], "cls": {}, "hn": {"x": "c2"}, "text": "Right is not: no path goes back to x."}]};
  window.VIZ_CONFIGS['s5-ham'] = {"kind": "graph", "label": "s5-ham", "w": 400, "h": 310, "r": 20, "nodes": [{"id": "1", "x": 200, "y": 40, "label": "1"}, {"id": "2", "x": 340, "y": 140, "label": "2"}, {"id": "3", "x": 285, "y": 270, "label": "3"}, {"id": "4", "x": 115, "y": 270, "label": "4"}, {"id": "5", "x": 60, "y": 140, "label": "5"}], "edges": [{"id": "1>2", "a": "1", "b": "2", "dir": true}, {"id": "2>3", "a": "2", "b": "3", "dir": true}, {"id": "1>3", "a": "1", "b": "3", "dir": true}, {"id": "4>1", "a": "4", "b": "1", "dir": true}, {"id": "2>4", "a": "2", "b": "4", "dir": true}, {"id": "4>3", "a": "4", "b": "3", "dir": true}, {"id": "5>1", "a": "5", "b": "1", "dir": true}, {"id": "5>2", "a": "5", "b": "2", "dir": true}, {"id": "3>5", "a": "3", "b": "5", "dir": true}, {"id": "4>5", "a": "4", "b": "5", "dir": true}], "steps": [{"show": ["1>2", "2>3", "1>3", "4>1", "2>4", "4>3", "5>1", "5>2", "3>5", "4>5"], "hl": [], "cls": {"1>2": "set"}, "hn": {"1": "c1", "2": "c1"}, "text": "A tournament on 5 players. Start with the path 1 → 2."}, {"show": ["1>2", "2>3", "1>3", "4>1", "2>4", "4>3", "5>1", "5>2", "3>5", "4>5"], "hl": [], "cls": {"1>2": "set", "2>3": "set"}, "hn": {"3": "c2"}, "text": "Insert 3: 2 beat 3, so put it at the end. Path 1, 2, 3."}, {"show": ["1>2", "2>3", "1>3", "4>1", "2>4", "4>3", "5>1", "5>2", "3>5", "4>5"], "hl": [], "cls": {"4>1": "set", "1>2": "set", "2>3": "set"}, "hn": {"4": "c2"}, "text": "Insert 4: 4 beat 1, so put it at the front. Path 4, 1, 2, 3."}, {"show": ["1>2", "2>3", "1>3", "4>1", "2>4", "4>3", "5>1", "5>2", "3>5", "4>5"], "hl": [], "cls": {"4>5": "set", "5>1": "set", "1>2": "set", "2>3": "set"}, "hn": {"5": "c2"}, "text": "Insert 5: 5 beat 1 but lost to 4. So it goes between 4 and 1. Path 4, 5, 1, 2, 3."}]};
  window.VIZ_CONFIGS['s5-trans'] = {"kind": "graph", "label": "s5-trans", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "1", "x": 90, "y": 60, "label": "1"}, {"id": "2", "x": 310, "y": 60, "label": "2"}, {"id": "3", "x": 310, "y": 240, "label": "3"}, {"id": "4", "x": 90, "y": 240, "label": "4"}], "edges": [{"id": "1>2", "a": "1", "b": "2", "dir": true}, {"id": "2>3", "a": "2", "b": "3", "dir": true}, {"id": "3>4", "a": "3", "b": "4", "dir": true}, {"id": "1>3", "a": "1", "b": "3", "dir": true}, {"id": "2>4", "a": "2", "b": "4", "dir": true}, {"id": "1>4", "a": "1", "b": "4", "dir": true}, {"id": "4>1", "a": "4", "b": "1", "dir": true}], "steps": [{"show": ["1>2", "2>3", "3>4", "1>3", "2>4", "1>4"], "hl": [], "cls": {}, "hn": {}, "text": "Transitive: every arc goes from the smaller number to the larger."}, {"show": ["1>2", "2>3", "3>4", "1>3", "2>4", "4>1"], "hl": [], "cls": {"1>2": "set", "2>4": "set", "4>1": "set"}, "hn": {}, "text": "Turn one arc round: 4 → 1. Now 1 → 2 → 4 → 1 is a directed cycle."}]};
  window.VIZ_CONFIGS['s5-x235'] = {"kind": "graph", "label": "s5-x235", "w": 400, "h": 310, "r": 20, "nodes": [{"id": "a", "x": 200, "y": 35, "label": "a"}, {"id": "b", "x": 340, "y": 135, "label": "b"}, {"id": "c", "x": 285, "y": 270, "label": "c"}, {"id": "d", "x": 115, "y": 270, "label": "d"}, {"id": "e", "x": 60, "y": 135, "label": "e"}], "edges": [{"id": "a>e", "a": "a", "b": "e", "dir": true}, {"id": "a>b", "a": "a", "b": "b", "dir": true}, {"id": "b>e", "a": "b", "b": "e", "dir": true}, {"id": "b>d", "a": "b", "b": "d", "dir": true}, {"id": "c>a", "a": "c", "b": "a", "dir": true}, {"id": "c>b", "a": "c", "b": "b", "dir": true}, {"id": "d>a", "a": "d", "b": "a", "dir": true}, {"id": "d>c", "a": "d", "b": "c", "dir": true}, {"id": "e>d", "a": "e", "b": "d", "dir": true}, {"id": "e>c", "a": "e", "b": "c", "dir": true}], "steps": [{"show": ["a>e", "a>b", "b>e", "b>d", "c>a", "c>b", "d>a", "d>c", "e>d", "e>c"], "hl": [], "cls": {}, "hn": {}, "text": "The tournament of Figure 2.23."}, {"show": ["a>e", "a>b", "b>e", "b>d", "c>a", "c>b", "d>a", "d>c", "e>d", "e>c"], "hl": [], "cls": {"a>e": "set"}, "hn": {"e": "c1"}, "text": "a → e. Path so far: a, e."}, {"show": ["a>e", "a>b", "b>e", "b>d", "c>a", "c>b", "d>a", "d>c", "e>d", "e>c"], "hl": [], "cls": {"a>e": "set", "e>c": "set"}, "hn": {"c": "c1"}, "text": "e → c. Path so far: a, e, c."}, {"show": ["a>e", "a>b", "b>e", "b>d", "c>a", "c>b", "d>a", "d>c", "e>d", "e>c"], "hl": [], "cls": {"a>e": "set", "e>c": "set", "c>b": "set"}, "hn": {"b": "c1"}, "text": "c → b. Path so far: a, e, c, b."}, {"show": ["a>e", "a>b", "b>e", "b>d", "c>a", "c>b", "d>a", "d>c", "e>d", "e>c"], "hl": [], "cls": {"a>e": "set", "e>c": "set", "c>b": "set", "b>d": "set"}, "hn": {"d": "c1"}, "text": "b → d. Path so far: a, e, c, b, d."}, {"show": ["a>e", "a>b", "b>e", "b>d", "c>a", "c>b", "d>a", "d>c", "e>d", "e>c"], "hl": [], "cls": {"a>e": "set", "e>c": "set", "c>b": "set", "b>d": "set", "d>a": "set"}, "hn": {"a": "c1"}, "text": "d → a. Path so far: a, e, c, b, d, a."}, {"show": ["a>e", "a>b", "b>e", "b>d", "c>a", "c>b", "d>a", "d>c", "e>d", "e>c"], "hl": [], "cls": {"a>e": "set", "e>c": "set", "c>b": "set", "b>d": "set", "d>a": "set"}, "hn": {}, "text": "Every vertex once, back at a: a Hamiltonian cycle."}]};
  window.VIZ_CONFIGS['s5-euler'] = {"kind": "graph", "label": "s5-euler", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "a", "x": 70, "y": 70, "label": "a"}, {"id": "b", "x": 70, "y": 230, "label": "b"}, {"id": "c", "x": 200, "y": 150, "label": "c"}, {"id": "d", "x": 330, "y": 70, "label": "d"}, {"id": "e", "x": 330, "y": 230, "label": "e"}], "edges": [{"id": "c>a", "a": "c", "b": "a", "dir": true}, {"id": "a>b", "a": "a", "b": "b", "dir": true}, {"id": "b>c", "a": "b", "b": "c", "dir": true}, {"id": "c>d", "a": "c", "b": "d", "dir": true}, {"id": "d>e", "a": "d", "b": "e", "dir": true}, {"id": "e>c", "a": "e", "b": "c", "dir": true}], "steps": [{"show": ["c>a", "a>b", "b>c", "c>d", "d>e", "e>c"], "hl": [], "cls": {}, "hn": {"c": "c1"}, "text": "Every degree is even, so there is an Euler circuit: c, a, b, c, d, e, c."}, {"show": ["c>a", "a>b", "b>c", "c>d", "d>e", "e>c"], "hl": [], "cls": {"c>a": "set", "a>b": "set", "b>c": "set", "c>d": "set", "d>e": "set", "e>c": "set"}, "hn": {}, "text": "Point each edge the way the circuit walks it. Following the circuit reaches every vertex from every vertex."}]};
  window.VIZ_CONFIGS['s5-source'] = {"kind": "graph", "label": "s5-source", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "a", "x": 70, "y": 70, "label": "a"}, {"id": "b", "x": 70, "y": 230, "label": "b"}, {"id": "c", "x": 200, "y": 150, "label": "c"}, {"id": "d", "x": 330, "y": 70, "label": "d"}, {"id": "e", "x": 330, "y": 230, "label": "e"}], "edges": [{"id": "a>b", "a": "a", "b": "b", "dir": true}, {"id": "b>c", "a": "b", "b": "c", "dir": true}, {"id": "a>c", "a": "a", "b": "c", "dir": true}, {"id": "c>d", "a": "c", "b": "d", "dir": true}, {"id": "d>e", "a": "d", "b": "e", "dir": true}, {"id": "c>e", "a": "c", "b": "e", "dir": true}], "steps": [{"show": ["a>b", "b>c", "a>c", "c>d", "d>e", "c>e"], "hl": [], "cls": {"a>b": "set", "a>c": "set"}, "hn": {"a": "c1"}, "text": "Choose one vertex, a. Point all its edges away from it."}, {"show": ["a>b", "b>c", "a>c", "c>d", "d>e", "c>e"], "hl": [], "cls": {}, "hn": {"a": "c2"}, "text": "No arc enters a, so nothing can reach a. The digraph is not strongly connected."}]};
  window.VIZ_CONFIGS['s5-cyc29'] = {"kind": "graph", "label": "s5-cyc29", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "v", "x": 70, "y": 150, "label": "v"}, {"id": "u", "x": 200, "y": 70, "label": "u"}, {"id": "w", "x": 330, "y": 150, "label": "w"}, {"id": "x", "x": 200, "y": 240, "label": "x"}], "edges": [{"id": "v>u", "a": "v", "b": "u", "dir": true}, {"id": "u>w", "a": "u", "b": "w", "dir": true}, {"id": "w>x", "a": "w", "b": "x", "dir": true}, {"id": "x>v", "a": "x", "b": "v", "dir": true}], "steps": [{"show": ["v>u", "u>w", "w>x", "x>v"], "hl": [], "cls": {"v>u": "set", "u>w": "set"}, "hn": {"v": "c1", "w": "c2"}, "text": "A path from v to w."}, {"show": ["v>u", "u>w", "w>x", "x>v"], "hl": [], "cls": {"v>u": "set", "u>w": "set", "w>x": "common", "x>v": "common"}, "hn": {"v": "c1", "w": "c2"}, "text": "A path from w back to v. Together they give a directed cycle through v."}]};
  window.VIZ_CONFIGS['s5-cut79'] = {"kind": "graph", "label": "s5-cut79", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "a", "x": 70, "y": 80, "label": "a"}, {"id": "b", "x": 70, "y": 220, "label": "b"}, {"id": "c", "x": 320, "y": 80, "label": "c"}, {"id": "d", "x": 320, "y": 220, "label": "d"}], "edges": [{"id": "a>b", "a": "a", "b": "b", "dir": true}, {"id": "b>c", "a": "b", "b": "c", "dir": true}, {"id": "c>d", "a": "c", "b": "d", "dir": true}, {"id": "d>a", "a": "d", "b": "a", "dir": true}], "steps": [{"show": ["a>b", "b>c", "c>d", "d>a"], "hl": [], "cls": {}, "hn": {"a": "c1", "b": "c1", "c": "c2", "d": "c2"}, "text": "Take X = {a, b}. The vertices outside X are c and d."}, {"show": ["a>b", "b>c", "c>d", "d>a"], "hl": [], "cls": {"b>c": "set"}, "hn": {"a": "c1", "b": "c1", "c": "c2", "d": "c2"}, "text": "A strongly connected digraph must have an arc leaving X: here b → c."}]};
  window.VIZ_CONFIGS['s5-rev'] = {"kind": "graph", "label": "s5-rev", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "a", "x": 200, "y": 50, "label": "a"}, {"id": "b", "x": 320, "y": 230, "label": "b"}, {"id": "c", "x": 80, "y": 230, "label": "c"}], "edges": [{"id": "a>b", "a": "a", "b": "b", "dir": true, "off": 18}, {"id": "b>c", "a": "b", "b": "c", "dir": true, "off": 18}, {"id": "c>a", "a": "c", "b": "a", "dir": true, "off": 18}, {"id": "b>a", "a": "b", "b": "a", "dir": true, "off": 18}, {"id": "c>b", "a": "c", "b": "b", "dir": true, "off": 18}, {"id": "a>c", "a": "a", "b": "c", "dir": true, "off": 18}], "steps": [{"show": ["a>b", "b>c", "c>a"], "hl": [], "cls": {}, "hn": {}, "text": "A tournament and its matrix A.", "panel": "<table><tr><th></th><th>a</th><th>b</th><th>c</th></tr><tr><th>a</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>b</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>c</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr></table>"}, {"show": ["b>a", "c>b", "a>c"], "hl": [], "cls": {}, "hn": {}, "text": "Aᵀ: every arc is turned round. A + Aᵀ has 1 everywhere off the diagonal.", "panel": "<table><tr><th></th><th>a</th><th>b</th><th>c</th></tr><tr><th>a</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>b</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>c</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table>"}], "panel": true};
  window.VIZ_CONFIGS['s5-pp31'] = {"kind": "graph", "label": "s5-pp31", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "1", "x": 90, "y": 60, "label": "1"}, {"id": "2", "x": 310, "y": 60, "label": "2"}, {"id": "3", "x": 310, "y": 240, "label": "3"}, {"id": "4", "x": 90, "y": 240, "label": "4"}], "edges": [{"id": "1>2", "a": "1", "b": "2", "dir": true}, {"id": "2>3", "a": "2", "b": "3", "dir": true}, {"id": "3>4", "a": "3", "b": "4", "dir": true}, {"id": "4>1", "a": "4", "b": "1", "dir": true, "off": 20}, {"id": "1>3", "a": "1", "b": "3", "dir": true}, {"id": "1>4", "a": "1", "b": "4", "dir": true, "off": 20}], "steps": [{"show": ["1>2", "2>3", "3>4", "4>1"], "hl": [], "cls": {"1>2": "set", "2>3": "set", "3>4": "set"}, "hn": {}, "text": "Suppose there is a directed cycle 1 → 2 → 3 → 4 → 1, and the tournament is transitive."}, {"show": ["1>2", "2>3", "3>4", "4>1", "1>3"], "hl": [], "cls": {"1>3": "set"}, "hn": {}, "text": "1 → 2 and 2 → 3 force 1 → 3."}, {"show": ["1>2", "2>3", "3>4", "1>3", "1>4"], "hl": [], "cls": {"1>3": "set", "3>4": "set", "1>4": "set"}, "hn": {}, "text": "1 → 3 and 3 → 4 force 1 → 4."}, {"show": ["1>2", "2>3", "3>4", "4>1", "1>3", "1>4"], "hl": [], "cls": {"4>1": "common", "1>4": "common"}, "hn": {}, "text": "But the cycle already has 4 → 1. Two arcs between 1 and 4 is impossible."}]};
  window.VIZ_CONFIGS['s5-deg'] = {"kind": "graph", "label": "s5-deg", "w": 400, "h": 290, "r": 20, "nodes": [{"id": "a", "x": 70, "y": 70, "label": "a"}, {"id": "b", "x": 330, "y": 70, "label": "b"}, {"id": "c", "x": 330, "y": 230, "label": "c"}, {"id": "d", "x": 70, "y": 230, "label": "d"}], "edges": [{"id": "a>b", "a": "a", "b": "b", "dir": true}, {"id": "b>c", "a": "b", "b": "c", "dir": true}, {"id": "c>d", "a": "c", "b": "d", "dir": true}, {"id": "d>a", "a": "d", "b": "a", "dir": true}, {"id": "a>c", "a": "a", "b": "c", "dir": true}], "steps": [{"show": [], "hl": [], "cls": {}, "hn": {}, "text": "A digraph with 5 arcs. Each vertex shows out / in.", "tag": {"a": "0 / 0", "b": "0 / 0", "c": "0 / 0", "d": "0 / 0"}}, {"show": ["a>b"], "hl": [], "cls": {"a>b": "set"}, "hn": {}, "text": "Arc a → b adds 1 to one out-degree and 1 to one in-degree.", "tag": {"a": "1 / 0", "b": "0 / 1", "c": "0 / 0", "d": "0 / 0"}}, {"show": ["a>b", "b>c"], "hl": [], "cls": {"b>c": "set"}, "hn": {}, "text": "Arc b → c adds 1 to one out-degree and 1 to one in-degree.", "tag": {"a": "1 / 0", "b": "1 / 1", "c": "0 / 1", "d": "0 / 0"}}, {"show": ["a>b", "b>c", "c>d"], "hl": [], "cls": {"c>d": "set"}, "hn": {}, "text": "Arc c → d adds 1 to one out-degree and 1 to one in-degree.", "tag": {"a": "1 / 0", "b": "1 / 1", "c": "1 / 1", "d": "0 / 1"}}, {"show": ["a>b", "b>c", "c>d", "d>a"], "hl": [], "cls": {"d>a": "set"}, "hn": {}, "text": "Arc d → a adds 1 to one out-degree and 1 to one in-degree.", "tag": {"a": "1 / 1", "b": "1 / 1", "c": "1 / 1", "d": "1 / 1"}}, {"show": ["a>b", "b>c", "c>d", "d>a", "a>c"], "hl": [], "cls": {"a>c": "set"}, "hn": {}, "text": "Arc a → c adds 1 to one out-degree and 1 to one in-degree.", "tag": {"a": "2 / 1", "b": "1 / 1", "c": "1 / 2", "d": "1 / 1"}}, {"show": ["a>b", "b>c", "c>d", "d>a", "a>c"], "hl": [], "cls": {}, "hn": {}, "text": "Out-degrees add to 5, in-degrees add to 5: the number of arcs.", "tag": {"a": "2 / 1", "b": "1 / 1", "c": "1 / 2", "d": "1 / 1"}}]};
  window.VIZ_CONFIGS['s6-pp32'] = {"kind": "graph", "label": "s6-pp32", "w": 480, "h": 280, "r": 24, "nodes": [{"id": "0", "x": 40, "y": 150, "label": "∅"}, {"id": "M", "x": 120, "y": 150, "label": "M"}, {"id": "MC", "x": 220, "y": 70, "label": "MC"}, {"id": "MP", "x": 220, "y": 230, "label": "MP"}, {"id": "MCI", "x": 330, "y": 30, "label": "MCI"}, {"id": "MCP", "x": 330, "y": 150, "label": "MCP"}, {"id": "end", "x": 440, "y": 150, "label": "end"}], "edges": [{"id": "0>M", "a": "0", "b": "M", "dir": true, "label": "8"}, {"id": "M>MC", "a": "M", "b": "MC", "dir": true, "label": "3"}, {"id": "M>MP", "a": "M", "b": "MP", "dir": true, "label": "6"}, {"id": "MC>MCI", "a": "MC", "b": "MCI", "dir": true, "label": "3"}, {"id": "MC>MCP", "a": "MC", "b": "MCP", "dir": true, "label": "8"}, {"id": "MP>MCP", "a": "MP", "b": "MCP", "dir": true, "label": "3"}, {"id": "MCI>end", "a": "MCI", "b": "end", "dir": true, "label": "8"}, {"id": "MCP>end", "a": "MCP", "b": "end", "dir": true, "label": "2"}], "steps": [{"show": ["0>M", "M>MC", "M>MP", "MC>MCI", "MC>MCP", "MP>MCP", "MCI>end", "MCP>end"], "hl": [], "cls": {}, "hn": {}, "text": "Each vertex is the set of jobs already done. Each arc does one more job.", "tag": {"0": "0"}}, {"show": ["0>M", "M>MC", "M>MP", "MC>MCI", "MC>MCP", "MP>MCP", "MCI>end", "MCP>end"], "hl": [], "cls": {"0>M": "set"}, "hn": {"M": "c1"}, "text": "From the start: M is reached at 8.", "tag": {"0": "0", "M": "8"}}, {"show": ["0>M", "M>MC", "M>MP", "MC>MCI", "MC>MCP", "MP>MCP", "MCI>end", "MCP>end"], "hl": [], "cls": {"M>MC": "set", "M>MP": "set"}, "hn": {"MC": "c1"}, "text": "From M: MC = 8 + 3 = 11 and MP = 8 + 6 = 14.", "tag": {"0": "0", "M": "8", "MC": "11", "MP": "14"}}, {"show": ["0>M", "M>MC", "M>MP", "MC>MCI", "MC>MCP", "MP>MCP", "MCI>end", "MCP>end"], "hl": [], "cls": {"MC>MCI": "set", "MC>MCP": "set"}, "hn": {"MCI": "c1"}, "text": "From MC: MCI = 14 and MCP = 19.", "tag": {"0": "0", "M": "8", "MC": "11", "MP": "14", "MCI": "14", "MCP": "19"}}, {"show": ["0>M", "M>MC", "M>MP", "MC>MCI", "MC>MCP", "MP>MCP", "MCI>end", "MCP>end"], "hl": [], "cls": {"MP>MCP": "set"}, "hn": {"MP": "c1"}, "text": "From MP: MCP = 14 + 3 = 17, better than 19.", "tag": {"0": "0", "M": "8", "MC": "11", "MP": "14", "MCI": "14", "MCP": "17"}}, {"show": ["0>M", "M>MC", "M>MP", "MC>MCI", "MC>MCP", "MP>MCP", "MCI>end", "MCP>end"], "hl": [], "cls": {"MCP>end": "set", "MCI>end": "faint"}, "hn": {"end": "c1"}, "text": "From MCI: end = 22. From MCP: end = 17 + 2 = 19, the best.", "tag": {"0": "0", "M": "8", "MC": "11", "MP": "14", "MCI": "14", "MCP": "17", "end": "19"}}, {"show": ["0>M", "M>MC", "M>MP", "MC>MCI", "MC>MCP", "MP>MCP", "MCI>end", "MCP>end"], "hl": [], "cls": {"0>M": "common", "M>MP": "common", "MP>MCP": "common", "MCP>end": "common"}, "hn": {}, "text": "Trace back: end, MCP, MP, M, start. Order M, P, C, I in 19 units.", "tag": {"0": "0", "M": "8", "MC": "11", "MP": "14", "MCI": "14", "MCP": "17", "end": "19"}}], "nr": 24};
  window.VIZ_CONFIGS['s6-pp33'] = {"kind": "graph", "label": "s6-pp33", "w": 400, "h": 290, "r": 20, "nodes": [{"id": "A", "x": 60, "y": 60, "label": "A"}, {"id": "B", "x": 60, "y": 220, "label": "B"}, {"id": "C", "x": 180, "y": 250, "label": "C"}, {"id": "D", "x": 180, "y": 120, "label": "D"}, {"id": "E", "x": 330, "y": 220, "label": "E"}, {"id": "F", "x": 330, "y": 80, "label": "F"}], "edges": [{"id": "B>C", "a": "B", "b": "C", "dir": true}, {"id": "A>D", "a": "A", "b": "D", "dir": true}, {"id": "B>D", "a": "B", "b": "D", "dir": true}, {"id": "A>E", "a": "A", "b": "E", "dir": true}, {"id": "C>E", "a": "C", "b": "E", "dir": true}, {"id": "D>F", "a": "D", "b": "F", "dir": true}, {"id": "C>F", "a": "C", "b": "F", "dir": true}], "steps": [{"show": ["B>C", "A>D", "B>D", "A>E", "C>E", "D>F", "C>F"], "hl": [], "cls": {}, "hn": {}, "text": "An arc X → Y means X must be finished before Y. (Arcs that follow from others are left out.)"}, {"show": ["B>C", "A>D", "B>D", "A>E", "C>E", "D>F", "C>F"], "hl": [], "cls": {}, "hn": {"B": "c1", "C": "c1", "E": "c1"}, "text": "Cheap choices: B before A (200), C after A (200), E after F (100)."}, {"show": ["B>C", "A>D", "B>D", "A>E", "C>E", "D>F", "C>F"], "hl": [], "cls": {}, "hn": {}, "text": "The order B, A, C, D, F, E keeps every arrow and takes all three cheap choices.", "tag": {"B": "1st", "A": "2nd", "C": "3rd", "D": "4th", "F": "5th", "E": "6th"}}, {"show": ["B>C", "A>D", "B>D", "A>E", "C>E", "D>F", "C>F"], "hl": [], "cls": {}, "hn": {}, "text": "B, A, D, C, F, E also works, at the same cost.", "tag": {"B": "1st", "A": "2nd", "D": "3rd", "C": "4th", "F": "5th", "E": "6th"}}]};
  window.VIZ_CONFIGS['s6-pp34'] = {"kind": "graph", "label": "s6-pp34", "w": 400, "h": 280, "r": 20, "nodes": [{"id": "s", "x": 40, "y": 90, "label": "go"}, {"id": "1", "x": 150, "y": 90, "label": ""}, {"id": "2", "x": 260, "y": 90, "label": ""}, {"id": "3", "x": 370, "y": 90, "label": "", "subDy": -30}, {"id": "4", "x": 370, "y": 220, "label": ""}, {"id": "5", "x": 150, "y": 220, "label": "end"}], "edges": [{"id": "s>1", "a": "s", "b": "1", "dir": true, "label": "study 3"}, {"id": "1>2", "a": "1", "b": "2", "dir": true, "label": "e-mail 1"}, {"id": "2>3", "a": "2", "b": "3", "dir": true, "label": "eat 1"}, {"id": "3>4", "a": "3", "b": "4", "dir": true, "label": "sleep 5"}, {"id": "4>5", "a": "4", "b": "5", "dir": true, "label": "study 3"}], "steps": [{"show": ["s>1"], "hl": [], "cls": {}, "hn": {}, "text": "Time 0: start studying. The pizza is ordered so that it has arrived by time 4.", "tag": {"s": "t=0", "1": "t=3"}}, {"show": ["s>1", "1>2"], "hl": [], "cls": {}, "hn": {}, "text": "3 to 4: e-mail, between the two study sessions, so it takes 1 hour.", "tag": {"s": "t=0", "1": "t=3", "2": "t=4"}}, {"show": ["s>1", "1>2", "2>3"], "hl": [], "cls": {}, "hn": {}, "text": "4 to 5: eat the pizza.", "tag": {"s": "t=0", "1": "t=3", "2": "t=4", "3": "t=5"}}, {"show": ["s>1", "1>2", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {}, "text": "5 to 10: sleep 5 hours (studying remains).", "tag": {"s": "t=0", "1": "t=3", "2": "t=4", "3": "t=5", "4": "t=10"}}, {"show": ["s>1", "1>2", "2>3", "3>4", "4>5"], "hl": [], "cls": {}, "hn": {}, "text": "10 to 13: second study session. Total 13 hours.", "tag": {"s": "t=0", "1": "t=3", "2": "t=4", "3": "t=5", "4": "t=10", "5": "t=13"}}]};
  window.VIZ_CONFIGS['s6-q61'] = {"kind": "graph", "label": "s6-q61", "w": 460, "h": 290, "r": 20, "nodes": [{"id": "v0", "x": 160, "y": 150, "label": "v0"}, {"id": "v1", "x": 40, "y": 150, "label": "v1"}, {"id": "v2", "x": 100, "y": 60, "label": "v2"}, {"id": "v3", "x": 100, "y": 240, "label": "v3"}, {"id": "v4", "x": 260, "y": 150, "label": "v4"}, {"id": "v5", "x": 330, "y": 60, "label": "v5"}, {"id": "v6", "x": 330, "y": 240, "label": "v6"}, {"id": "v7", "x": 420, "y": 150, "label": "v7"}], "edges": [{"id": "v1>v2", "a": "v1", "b": "v2", "label": "2"}, {"id": "v1>v3", "a": "v1", "b": "v3", "label": "6"}, {"id": "v2>v5", "a": "v2", "b": "v5", "label": "1"}, {"id": "v2>v0", "a": "v2", "b": "v0", "label": "3"}, {"id": "v0>v3", "a": "v0", "b": "v3", "label": "1"}, {"id": "v0>v4", "a": "v0", "b": "v4", "label": "6"}, {"id": "v3>v6", "a": "v3", "b": "v6", "label": "4"}, {"id": "v4>v5", "a": "v4", "b": "v5", "label": "5"}, {"id": "v4>v6", "a": "v4", "b": "v6", "label": "3"}, {"id": "v5>v7", "a": "v5", "b": "v7", "label": "4"}, {"id": "v6>v7", "a": "v6", "b": "v7", "label": "2"}], "steps": [{"show": ["v1>v2", "v1>v3", "v2>v5", "v2>v0", "v0>v3", "v0>v4", "v3>v6", "v4>v5", "v4>v6", "v5>v7", "v6>v7"], "hl": [], "cls": {}, "hn": {"v4": "c1"}, "text": "Start at v4 with label 0.", "tag": {"v4": "0"}}, {"show": ["v1>v2", "v1>v3", "v2>v5", "v2>v0", "v0>v3", "v0>v4", "v3>v6", "v4>v5", "v4>v6", "v5>v7", "v6>v7"], "hl": [], "cls": {}, "hn": {"v4": "c1"}, "text": "From v4: v6 = 3, v5 = 5, v0 = 6.", "tag": {"v4": "0", "v6": "3?", "v5": "5?", "v0": "6?"}}, {"show": ["v1>v2", "v1>v3", "v2>v5", "v2>v0", "v0>v3", "v0>v4", "v3>v6", "v4>v5", "v4>v6", "v5>v7", "v6>v7"], "hl": [], "cls": {"v4>v6": "set"}, "hn": {"v6": "c1"}, "text": "Smallest is v6 = 3. Make it permanent. It offers v7 = 5 and v3 = 7.", "tag": {"v4": "0", "v6": "3", "v5": "5?", "v0": "6?", "v7": "5?", "v3": "7?"}}, {"show": ["v1>v2", "v1>v3", "v2>v5", "v2>v0", "v0>v3", "v0>v4", "v3>v6", "v4>v5", "v4>v6", "v5>v7", "v6>v7"], "hl": [], "cls": {"v4>v6": "set", "v4>v5": "set"}, "hn": {"v5": "c1"}, "text": "v5 = 5 becomes permanent. It offers v2 = 6. (v7 through v5 would be 9.)", "tag": {"v4": "0", "v6": "3", "v5": "5", "v0": "6?", "v7": "5?", "v3": "7?", "v2": "6?"}}, {"show": ["v1>v2", "v1>v3", "v2>v5", "v2>v0", "v0>v3", "v0>v4", "v3>v6", "v4>v5", "v4>v6", "v5>v7", "v6>v7"], "hl": [], "cls": {"v4>v6": "set", "v4>v5": "set", "v6>v7": "set"}, "hn": {"v7": "c1"}, "text": "v7 = 5 becomes permanent.", "tag": {"v4": "0", "v6": "3", "v5": "5", "v0": "6?", "v7": "5", "v3": "7?", "v2": "6?"}}, {"show": ["v1>v2", "v1>v3", "v2>v5", "v2>v0", "v0>v3", "v0>v4", "v3>v6", "v4>v5", "v4>v6", "v5>v7", "v6>v7"], "hl": [], "cls": {"v4>v6": "set", "v4>v5": "set", "v6>v7": "set", "v0>v4": "set"}, "hn": {"v0": "c1"}, "text": "v0 = 6 becomes permanent. Through v0, v3 is 7: a tie with v6.", "tag": {"v4": "0", "v6": "3", "v5": "5", "v0": "6", "v7": "5", "v3": "7?", "v2": "6?"}}, {"show": ["v1>v2", "v1>v3", "v2>v5", "v2>v0", "v0>v3", "v0>v4", "v3>v6", "v4>v5", "v4>v6", "v5>v7", "v6>v7"], "hl": [], "cls": {"v4>v6": "set", "v4>v5": "set", "v6>v7": "set", "v0>v4": "set", "v2>v5": "set"}, "hn": {"v2": "c1"}, "text": "v2 = 6 becomes permanent. It offers v1 = 8.", "tag": {"v4": "0", "v6": "3", "v5": "5", "v0": "6", "v7": "5", "v3": "7?", "v2": "6", "v1": "8?"}}, {"show": ["v1>v2", "v1>v3", "v2>v5", "v2>v0", "v0>v3", "v0>v4", "v3>v6", "v4>v5", "v4>v6", "v5>v7", "v6>v7"], "hl": [], "cls": {"v4>v6": "set", "v4>v5": "set", "v6>v7": "set", "v0>v4": "set", "v2>v5": "set", "v0>v3": "set"}, "hn": {"v3": "c1"}, "text": "v3 = 7. Keep the edge v0v3.", "tag": {"v4": "0", "v6": "3", "v5": "5", "v0": "6", "v7": "5", "v3": "7", "v2": "6", "v1": "8?"}}, {"show": ["v1>v2", "v1>v3", "v2>v5", "v2>v0", "v0>v3", "v0>v4", "v3>v6", "v4>v5", "v4>v6", "v5>v7", "v6>v7"], "hl": [], "cls": {"v4>v6": "set", "v4>v5": "set", "v6>v7": "set", "v0>v4": "set", "v2>v5": "set", "v0>v3": "set", "v1>v2": "set"}, "hn": {"v1": "c1"}, "text": "v1 = 8. All labels are permanent.", "tag": {"v4": "0", "v6": "3", "v5": "5", "v0": "6", "v7": "5", "v3": "7", "v2": "6", "v1": "8"}}, {"show": ["v1>v2", "v1>v3", "v2>v5", "v2>v0", "v0>v3", "v0>v4", "v3>v6", "v4>v5", "v4>v6", "v5>v7", "v6>v7"], "hl": [], "cls": {"v4>v6": "tree", "v4>v5": "tree", "v6>v7": "tree", "v0>v4": "tree", "v2>v5": "tree", "v0>v3": "tree", "v1>v2": "tree"}, "hn": {}, "text": "T(v4) has weight 3 + 5 + 2 + 6 + 1 + 1 + 2 = 20.", "tag": {"v4": "0", "v6": "3", "v5": "5", "v0": "6", "v7": "5", "v3": "7", "v2": "6", "v1": "8"}}, {"show": ["v1>v2", "v1>v3", "v2>v5", "v2>v0", "v0>v3", "v0>v4", "v3>v6", "v4>v5", "v4>v6", "v5>v7", "v6>v7"], "hl": [], "cls": {"v4>v6": "tree", "v4>v5": "tree", "v6>v7": "tree", "v0>v4": "tree", "v2>v5": "tree", "v1>v2": "tree", "v3>v6": "set"}, "hn": {}, "text": "T*(v4) uses v6v3 instead of v0v3. Same distances, weight 23.", "tag": {"v4": "0", "v6": "3", "v5": "5", "v0": "6", "v7": "5", "v3": "7", "v2": "6", "v1": "8"}}]};
  window.VIZ_CONFIGS['s6-q60'] = {"kind": "graph", "label": "s6-q60", "w": 400, "h": 280, "r": 20, "nodes": [{"id": "u", "x": 70, "y": 150, "label": "u"}, {"id": "v", "x": 200, "y": 150, "label": "v"}, {"id": "x", "x": 330, "y": 80, "label": "x"}, {"id": "y", "x": 330, "y": 220, "label": "y"}], "edges": [{"id": "u>v", "a": "u", "b": "v"}, {"id": "v>x", "a": "v", "b": "x"}, {"id": "v>y", "a": "v", "b": "y"}, {"id": "u>x", "a": "u", "b": "x"}], "steps": [{"show": ["u>v", "v>x", "v>y", "u>x"], "hl": [], "cls": {}, "hn": {"u": "c1", "v": "c1"}, "text": "Settled set S = {u, v}. The neighbours of v are u, x and y."}, {"show": ["u>v", "v>x", "v>y", "u>x"], "hl": [], "cls": {}, "hn": {"u": "c1", "v": "c1", "x": "c2", "y": "c2"}, "text": "N(v) contains u, which is already settled. Only x and y are candidates."}]};
  window.VIZ_CONFIGS['s4-mid'] = {"kind": "graph", "label": "Trying every middle town from 1 to 2", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "1", "x": 90, "y": 70, "label": "1"}, {"id": "2", "x": 90, "y": 230, "label": "2"}, {"id": "3", "x": 210, "y": 150, "label": "3"}, {"id": "4", "x": 340, "y": 150, "label": "4"}], "edges": [{"id": "1>2", "a": "1", "b": "2"}, {"id": "1>3", "a": "1", "b": "3"}, {"id": "2>3", "a": "2", "b": "3"}, {"id": "3>4", "a": "3", "b": "4"}], "steps": [{"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {}, "text": "Think of 4 towns and some roads. A walk of length 2 is a trip that uses 2 roads.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A (1 = road, 0 = no road)</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set"}, "hn": {"1": "c1", "2": "c2"}, "text": "Road 1–2: write 1 in box (1,2) and box (2,1).", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A (1 = road, 0 = no road)</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\"></td><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>2</th><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>3": "set"}, "hn": {"1": "c1", "3": "c2"}, "text": "Road 1–3: write 1 in box (1,3) and box (3,1).", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A (1 = road, 0 = no road)</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\"></td><td class=\"\">1</td><td class=\"new\">1</td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"2>3": "set"}, "hn": {"2": "c1", "3": "c2"}, "text": "Road 2–3: write 1 in box (2,3) and box (3,2).", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A (1 = road, 0 = no road)</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\"></td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\"></td><td class=\"new\">1</td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"3>4": "set"}, "hn": {"3": "c1", "4": "c2"}, "text": "Road 3–4: write 1 in box (3,4) and box (4,3).", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A (1 = road, 0 = no road)</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\"></td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\"></td><td class=\"\">1</td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\"></td><td class=\"new\">1</td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"new\">1</td><td class=\"\"></td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {}, "text": "Every other box has no road, so write 0. A is just a yes/no table of roads.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A (1 = road, 0 = no road)</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"neg\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"neg\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"neg\">0</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {}, "text": "To go from town i to town j in two roads, you must stop in one town in between. Is there a road i → middle? Is there a road middle → j? Multiply: you get 1 only when both roads exist. Add over all middle towns. That is the number of trips.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A (1 = road, 0 = no road)</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {"1": "c1", "2": "c2"}, "text": "Question: how many 2-step trips go from town 1 to town 2? Look at row 1 and column 2 of A.", "panel": "<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"neg\">1</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"neg\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set"}, "hn": {"1": "c1", "2": "c2"}, "text": "Middle town 1: 0 × 1 = 0. There is no road 1 to 1.", "panel": "<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"new\">0</td><td class=\"new\">1</td><td class=\"neg\">1</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"neg\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 1→middle?</th><th>road middle→2?</th><th>multiply</th></tr><tr><th>1</th><td>0</td><td>1</td><td class=\"\">0</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set"}, "hn": {"1": "c1", "2": "c2"}, "text": "Middle town 2: 1 × 0 = 0. There is no road 2 to 2.", "panel": "<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"neg\">0</td><td class=\"new\">1</td><td class=\"neg\">1</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"new\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"neg\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 1→middle?</th><th>road middle→2?</th><th>multiply</th></tr><tr><th>1</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>2</th><td>1</td><td>0</td><td class=\"\">0</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>3": "set", "2>3": "set"}, "hn": {"1": "c1", "2": "c2"}, "text": "Middle town 3: 1 × 1 = 1. Both roads exist, so this is 1 trip.", "panel": "<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"new\">1</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"new\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 1→middle?</th><th>road middle→2?</th><th>multiply</th></tr><tr><th>1</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>2</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>3</th><td>1</td><td>1</td><td class=\"new\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {"1": "c1", "2": "c2"}, "text": "Middle town 4: 0 × 0 = 0. There is no road 1 to 4.", "panel": "<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"neg\">1</td><td class=\"new\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"neg\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"new\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 1→middle?</th><th>road middle→2?</th><th>multiply</th></tr><tr><th>1</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>2</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>3</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>4</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add: number of trips</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>3": "common", "2>3": "common"}, "hn": {"1": "c1", "2": "c2"}, "text": "Add the four results: 0 + 0 + 1 + 0 = 1. So the entry (1,2) of A² is 1: the trip 1 → 3 → 2.", "panel": "<table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"new\">1</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"new\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"neg\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table><div style=\"text-align:center;margin:0 12px\"><strong>Try every middle town</strong><table><tr><th>middle</th><th>road 1→middle?</th><th>road middle→2?</th><th>multiply</th></tr><tr><th>1</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>2</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>3</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>4</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add: number of trips</th><td class=\"pick\">1</td></tr></table></div>"}], "panel": true, "road": true};
  window.VIZ_CONFIGS['s4-pmat'] = {"kind": "graph", "label": "A permutation matrix renames vertices 1 and 2", "panel": true, "w": 400, "h": 150, "r": 20, "nodes": [{"id": "a", "x": 80, "y": 75, "label": "1"}, {"id": "b", "x": 200, "y": 75, "label": "2"}, {"id": "c", "x": 320, "y": 75, "label": "3"}], "edges": [{"id": "a-b", "a": "a", "b": "b"}, {"id": "b-c", "a": "b", "b": "c"}], "steps": [{"show": ["a-b", "b-c"], "hl": [], "hn": {}, "text": "A path 1, 2, 3 and its matrix A. Vertex 2 is in the middle.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table></div>", "label": {"a": "1", "b": "2", "c": "3"}}, {"show": ["a-b", "b-c"], "hl": [], "hn": {"a": "c1", "b": "c2"}, "text": "We want to swap the names 1 and 2.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table></div>", "label": {"a": "1", "b": "2", "c": "3"}}, {"show": ["a-b", "b-c"], "hl": [], "hn": {"a": "c1", "b": "c2"}, "text": "To build P, start with the identity matrix I. Swapping names 1 and 2 means swapping rows 1 and 2.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>I</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"neg\">1</td><td class=\"neg\">0</td><td class=\"neg\">0</td></tr><tr><th>row 2</th><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"neg\">0</td></tr><tr><th>row 3</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>P</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>row 2</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>row 3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div>", "label": {"a": "1", "b": "2", "c": "3"}}, {"show": ["a-b", "b-c"], "hl": [], "hn": {"a": "c1", "b": "c2"}, "text": "Box (row 1, column 1) = 0. Row 1 of P is row 2 of I. Its 1 is in column 2, not column 1, so this box is 0.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>I</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>row 2</th><td class=\"new\">0</td><td class=\"neg\">1</td><td class=\"neg\">0</td></tr><tr><th>row 3</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>P</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"new\">0</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>row 2</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>row 3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div>", "label": {"a": "1", "b": "2", "c": "3"}}, {"show": ["a-b", "b-c"], "hl": [], "hn": {"a": "c1", "b": "c2"}, "text": "Box (row 1, column 2) = 1. Row 1 of P is row 2 of I. Its 1 is in column 2, so this box is 1.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>I</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>row 2</th><td class=\"neg\">0</td><td class=\"new\">1</td><td class=\"neg\">0</td></tr><tr><th>row 3</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>P</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"\">0</td><td class=\"new\">1</td><td class=\"\"></td></tr><tr><th>row 2</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>row 3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div>", "label": {"a": "1", "b": "2", "c": "3"}}, {"show": ["a-b", "b-c"], "hl": [], "hn": {"a": "c1", "b": "c2"}, "text": "Box (row 1, column 3) = 0. Row 1 of P is row 2 of I. Its 1 is in column 2, not column 3, so this box is 0.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>I</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>row 2</th><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"new\">0</td></tr><tr><th>row 3</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>P</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"new\">0</td></tr><tr><th>row 2</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>row 3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div>", "label": {"a": "1", "b": "2", "c": "3"}}, {"show": ["a-b", "b-c"], "hl": [], "hn": {"a": "c1", "b": "c2"}, "text": "Box (row 2, column 1) = 1. Row 2 of P is row 1 of I. Its 1 is in column 1, so this box is 1.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>I</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"new\">1</td><td class=\"neg\">0</td><td class=\"neg\">0</td></tr><tr><th>row 2</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>row 3</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>P</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>row 2</th><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>row 3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div>", "label": {"a": "1", "b": "2", "c": "3"}}, {"show": ["a-b", "b-c"], "hl": [], "hn": {"a": "c1", "b": "c2"}, "text": "Box (row 2, column 2) = 0. Row 2 of P is row 1 of I. Its 1 is in column 1, not column 2, so this box is 0.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>I</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"neg\">1</td><td class=\"new\">0</td><td class=\"neg\">0</td></tr><tr><th>row 2</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>row 3</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>P</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>row 2</th><td class=\"\">1</td><td class=\"new\">0</td><td class=\"\"></td></tr><tr><th>row 3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div>", "label": {"a": "1", "b": "2", "c": "3"}}, {"show": ["a-b", "b-c"], "hl": [], "hn": {"a": "c1", "b": "c2"}, "text": "Box (row 2, column 3) = 0. Row 2 of P is row 1 of I. Its 1 is in column 1, not column 3, so this box is 0.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>I</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"neg\">1</td><td class=\"neg\">0</td><td class=\"new\">0</td></tr><tr><th>row 2</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>row 3</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>P</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>row 2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"new\">0</td></tr><tr><th>row 3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div>", "label": {"a": "1", "b": "2", "c": "3"}}, {"show": ["a-b", "b-c"], "hl": [], "hn": {"a": "c1", "b": "c2"}, "text": "Box (row 3, column 1) = 0. Row 3 is not swapped, so it is row 3 of I. Its 1 is in column 3, not column 1, so this box is 0.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>I</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>row 2</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>row 3</th><td class=\"new\">0</td><td class=\"neg\">0</td><td class=\"neg\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>P</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>row 2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>row 3</th><td class=\"new\">0</td><td class=\"\"></td><td class=\"\"></td></tr></table></div>", "label": {"a": "1", "b": "2", "c": "3"}}, {"show": ["a-b", "b-c"], "hl": [], "hn": {"a": "c1", "b": "c2"}, "text": "Box (row 3, column 2) = 0. Row 3 is not swapped, so it is row 3 of I. Its 1 is in column 3, not column 2, so this box is 0.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>I</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>row 2</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>row 3</th><td class=\"neg\">0</td><td class=\"new\">0</td><td class=\"neg\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>P</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>row 2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>row 3</th><td class=\"\">0</td><td class=\"new\">0</td><td class=\"\"></td></tr></table></div>", "label": {"a": "1", "b": "2", "c": "3"}}, {"show": ["a-b", "b-c"], "hl": [], "hn": {"a": "c1", "b": "c2"}, "text": "Box (row 3, column 3) = 1. Row 3 is not swapped, so it is row 3 of I. Its 1 is in column 3, so this box is 1.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>I</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>row 2</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>row 3</th><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"new\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>P</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>row 2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>row 3</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"new\">1</td></tr></table></div>", "label": {"a": "1", "b": "2", "c": "3"}}, {"show": ["a-b", "b-c"], "hl": [], "hn": {"a": "c1", "b": "c2"}, "text": "P is ready. Every row and every column has exactly one 1.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>I</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>row 2</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>row 3</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>P</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>row 1</th><td class=\"\">0</td><td class=\"new\">1</td><td class=\"\">0</td></tr><tr><th>row 2</th><td class=\"new\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>row 3</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"new\">1</td></tr></table></div>", "label": {"a": "1", "b": "2", "c": "3"}}, {"show": ["a-b", "b-c"], "hl": [], "hn": {"a": "c1", "b": "c2"}, "text": "P × A swaps rows 1 and 2 of A.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>1</th><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"neg\">1</td><td class=\"neg\">0</td><td class=\"neg\">1</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>PA</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>1</th><td class=\"new\">1</td><td class=\"new\">0</td><td class=\"new\">1</td></tr><tr><th>2</th><td class=\"new\">0</td><td class=\"new\">1</td><td class=\"new\">0</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table></div>", "label": {"a": "1", "b": "2", "c": "3"}}, {"show": ["a-b", "b-c"], "hl": [], "hn": {"a": "c1", "b": "c2"}, "text": "Then × Pᵀ swaps columns 1 and 2.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>PA</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>1</th><td class=\"neg\">1</td><td class=\"neg\">0</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>PAPᵀ</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>1</th><td class=\"new\">0</td><td class=\"new\">1</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"new\">1</td><td class=\"new\">0</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"new\">1</td><td class=\"new\">0</td><td class=\"\">0</td></tr></table></div>", "label": {"a": "1", "b": "2", "c": "3"}}, {"show": ["a-b", "b-c"], "hl": [], "hn": {"a": "c1", "b": "c2"}, "text": "PAPᵀ is the matrix of the renamed graph: now vertex 1 is in the middle.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>PAPᵀ</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr></table></div>", "label": {"a": "2", "b": "1", "c": "3"}}, {"show": ["a-b", "b-c"], "hl": [], "hn": {}, "text": "The picture did not change. Only the names did. So the two graphs are isomorphic.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>A (before)</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>PAPᵀ (after)</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr></table></div>", "label": {"a": "2", "b": "1", "c": "3"}}]};
  window.VIZ_CONFIGS['s4-trips'] = {"kind": "graph", "label": "Trips from town 1 to town 2 using 1, 2 and 3 roads", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "1", "x": 90, "y": 70, "label": "1"}, {"id": "2", "x": 90, "y": 230, "label": "2"}, {"id": "3", "x": 210, "y": 150, "label": "3"}, {"id": "4", "x": 340, "y": 150, "label": "4"}], "edges": [{"id": "1>2", "a": "1", "b": "2"}, {"id": "1>3", "a": "1", "b": "3"}, {"id": "2>3", "a": "2", "b": "3"}, {"id": "3>4", "a": "3", "b": "4"}], "steps": [{"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set"}, "hn": {"1": "c1", "2": "c2"}, "text": "Box (1,2) of A: trip 1 of 1 is 1→2 (1 road)."}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>3": "set", "2>3": "set"}, "hn": {"1": "c1", "2": "c2"}, "text": "Box (1,2) of A²: trip 1 of 1 is 1→3→2 (2 roads)."}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set"}, "hn": {"1": "c1", "2": "c2"}, "text": "Box (1,2) of A³: trip 1 of 3 is 1→2→1→2 (3 roads)."}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set", "2>3": "set"}, "hn": {"1": "c1", "2": "c2"}, "text": "Box (1,2) of A³: trip 2 of 3 is 1→2→3→2 (3 roads)."}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>3": "set", "1>2": "set"}, "hn": {"1": "c1", "2": "c2"}, "text": "Box (1,2) of A³: trip 3 of 3 is 1→3→1→2 (3 roads)."}], "road": true};
  window.VIZ_CONFIGS['s4-mmt'] = {"kind": "graph", "label": "Filling M M transpose one box at a time", "w": 400, "h": 300, "r": 20, "nodes": [{"id": "1", "x": 90, "y": 70, "label": "1"}, {"id": "2", "x": 90, "y": 230, "label": "2"}, {"id": "3", "x": 210, "y": 150, "label": "3"}, {"id": "4", "x": 340, "y": 150, "label": "4"}], "edges": [{"id": "1>2", "a": "1", "b": "2", "label": "e1"}, {"id": "1>3", "a": "1", "b": "3", "label": "e2"}, {"id": "2>3", "a": "2", "b": "3", "label": "e3"}, {"id": "3>4", "a": "3", "b": "4", "label": "e4"}], "steps": [{"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {}, "text": "M has one row per town and one column per road. A 1 means the town is an end of that road.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>M (1 = town on that road)</strong><table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {}, "text": "Mᵀ is M turned on its side. So box (i, k) of M Mᵀ = row i of M times row k of M. It counts the roads that touch both town i and town k.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>M (1 = town on that road)</strong><table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>M Mᵀ</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set", "1>3": "set"}, "hn": {"1": "c1"}, "text": "Box (1,1) = 2. Same town twice, so we count all roads at town 1: e1, e2. That is its degree.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>M (1 = town on that road)</strong><table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"new\">1</td><td class=\"new\">1</td><td class=\"neg\">0</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>M Mᵀ</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"new\">2</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every road</strong><table><tr><th>road</th><th>town 1 on it?</th><th>town 1 on it?</th><th>multiply</th></tr><tr><th>e1</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>e2</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>e3</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>e4</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add</th><td class=\"pick\">2</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set"}, "hn": {"1": "c1", "2": "c2"}, "text": "Box (1,2) = 1. Only road e1 joins towns 1 and 2. So it is 1, the same as A.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>M (1 = town on that road)</strong><table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"new\">1</td><td class=\"neg\">1</td><td class=\"neg\">0</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"new\">1</td><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"neg\">0</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>M Mᵀ</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every road</strong><table><tr><th>road</th><th>town 1 on it?</th><th>town 2 on it?</th><th>multiply</th></tr><tr><th>e1</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>e2</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>e3</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>e4</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>3": "set"}, "hn": {"1": "c1", "3": "c2"}, "text": "Box (1,3) = 1. Only road e2 joins towns 1 and 3. So it is 1, the same as A.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>M (1 = town on that road)</strong><table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"neg\">1</td><td class=\"new\">1</td><td class=\"neg\">0</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"neg\">0</td><td class=\"new\">1</td><td class=\"neg\">1</td><td class=\"neg\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>M Mᵀ</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"new\">1</td><td class=\"\"></td></tr><tr><th>2</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every road</strong><table><tr><th>road</th><th>town 1 on it?</th><th>town 3 on it?</th><th>multiply</th></tr><tr><th>e1</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>e2</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>e3</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>e4</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {"1": "c1", "4": "c2"}, "text": "Box (1,4) = 0. No road touches both 1 and 4. So it is 0, the same as A.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>M (1 = town on that road)</strong><table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"neg\">1</td><td class=\"neg\">1</td><td class=\"neg\">0</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"neg\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>M Mᵀ</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"new\">0</td></tr><tr><th>2</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every road</strong><table><tr><th>road</th><th>town 1 on it?</th><th>town 4 on it?</th><th>multiply</th></tr><tr><th>e1</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>e2</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>e3</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>e4</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add</th><td class=\"pick\">0</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set"}, "hn": {"2": "c1", "1": "c2"}, "text": "Box (2,1) = 1. Only road e1 joins towns 2 and 1. So it is 1, the same as A.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>M (1 = town on that road)</strong><table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"new\">1</td><td class=\"neg\">1</td><td class=\"neg\">0</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"new\">1</td><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"neg\">0</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>M Mᵀ</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every road</strong><table><tr><th>road</th><th>town 2 on it?</th><th>town 1 on it?</th><th>multiply</th></tr><tr><th>e1</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>e2</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>e3</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>e4</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>2": "set", "2>3": "set"}, "hn": {"2": "c1"}, "text": "Box (2,2) = 2. Same town twice, so we count all roads at town 2: e1, e3. That is its degree.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>M (1 = town on that road)</strong><table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"new\">1</td><td class=\"neg\">0</td><td class=\"new\">1</td><td class=\"neg\">0</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>M Mᵀ</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"new\">2</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every road</strong><table><tr><th>road</th><th>town 2 on it?</th><th>town 2 on it?</th><th>multiply</th></tr><tr><th>e1</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>e2</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>e3</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>e4</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add</th><td class=\"pick\">2</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"2>3": "set"}, "hn": {"2": "c1", "3": "c2"}, "text": "Box (2,3) = 1. Only road e3 joins towns 2 and 3. So it is 1, the same as A.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>M (1 = town on that road)</strong><table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"neg\">1</td><td class=\"neg\">0</td><td class=\"new\">1</td><td class=\"neg\">0</td></tr><tr><th>3</th><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"new\">1</td><td class=\"neg\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>M Mᵀ</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">2</td><td class=\"new\">1</td><td class=\"\"></td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every road</strong><table><tr><th>road</th><th>town 2 on it?</th><th>town 3 on it?</th><th>multiply</th></tr><tr><th>e1</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>e2</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>e3</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>e4</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {"2": "c1", "4": "c2"}, "text": "Box (2,4) = 0. No road touches both 2 and 4. So it is 0, the same as A.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>M (1 = town on that road)</strong><table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"neg\">1</td><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"neg\">0</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"neg\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>M Mᵀ</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">2</td><td class=\"\">1</td><td class=\"new\">0</td></tr><tr><th>3</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every road</strong><table><tr><th>road</th><th>town 2 on it?</th><th>town 4 on it?</th><th>multiply</th></tr><tr><th>e1</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>e2</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>e3</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>e4</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add</th><td class=\"pick\">0</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>3": "set"}, "hn": {"3": "c1", "1": "c2"}, "text": "Box (3,1) = 1. Only road e2 joins towns 3 and 1. So it is 1, the same as A.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>M (1 = town on that road)</strong><table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"neg\">1</td><td class=\"new\">1</td><td class=\"neg\">0</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"neg\">0</td><td class=\"new\">1</td><td class=\"neg\">1</td><td class=\"neg\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>M Mᵀ</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every road</strong><table><tr><th>road</th><th>town 3 on it?</th><th>town 1 on it?</th><th>multiply</th></tr><tr><th>e1</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>e2</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>e3</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>e4</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"2>3": "set"}, "hn": {"3": "c1", "2": "c2"}, "text": "Box (3,2) = 1. Only road e3 joins towns 3 and 2. So it is 1, the same as A.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>M (1 = town on that road)</strong><table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"neg\">1</td><td class=\"neg\">0</td><td class=\"new\">1</td><td class=\"neg\">0</td></tr><tr><th>3</th><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"new\">1</td><td class=\"neg\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>M Mᵀ</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"new\">1</td><td class=\"\"></td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every road</strong><table><tr><th>road</th><th>town 3 on it?</th><th>town 2 on it?</th><th>multiply</th></tr><tr><th>e1</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>e2</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>e3</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>e4</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"1>3": "set", "2>3": "set", "3>4": "set"}, "hn": {"3": "c1"}, "text": "Box (3,3) = 3. Same town twice, so we count all roads at town 3: e2, e3, e4. That is its degree.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>M (1 = town on that road)</strong><table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"neg\">0</td><td class=\"new\">1</td><td class=\"new\">1</td><td class=\"new\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>M Mᵀ</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"new\">3</td><td class=\"\"></td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every road</strong><table><tr><th>road</th><th>town 3 on it?</th><th>town 3 on it?</th><th>multiply</th></tr><tr><th>e1</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>e2</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>e3</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th>e4</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th colspan=\"3\">add</th><td class=\"pick\">3</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"3>4": "set"}, "hn": {"3": "c1", "4": "c2"}, "text": "Box (3,4) = 1. Only road e4 joins towns 3 and 4. So it is 1, the same as A.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>M (1 = town on that road)</strong><table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"neg\">1</td><td class=\"new\">1</td></tr><tr><th>4</th><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"new\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>M Mᵀ</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">3</td><td class=\"new\">1</td></tr><tr><th>4</th><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every road</strong><table><tr><th>road</th><th>town 3 on it?</th><th>town 4 on it?</th><th>multiply</th></tr><tr><th>e1</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>e2</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>e3</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th>e4</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th colspan=\"3\">add</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {"4": "c1", "1": "c2"}, "text": "Box (4,1) = 0. No road touches both 4 and 1. So it is 0, the same as A.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>M (1 = town on that road)</strong><table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"neg\">1</td><td class=\"neg\">1</td><td class=\"neg\">0</td><td class=\"neg\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"neg\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>M Mᵀ</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">3</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"new\">0</td><td class=\"\"></td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every road</strong><table><tr><th>road</th><th>town 4 on it?</th><th>town 1 on it?</th><th>multiply</th></tr><tr><th>e1</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>e2</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>e3</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>e4</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add</th><td class=\"pick\">0</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {"4": "c1", "2": "c2"}, "text": "Box (4,2) = 0. No road touches both 4 and 2. So it is 0, the same as A.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>M (1 = town on that road)</strong><table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"neg\">1</td><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"neg\">0</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"neg\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>M Mᵀ</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">3</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"new\">0</td><td class=\"\"></td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every road</strong><table><tr><th>road</th><th>town 4 on it?</th><th>town 2 on it?</th><th>multiply</th></tr><tr><th>e1</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>e2</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>e3</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>e4</th><td>1</td><td>0</td><td class=\"\">0</td></tr><tr><th colspan=\"3\">add</th><td class=\"pick\">0</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"3>4": "set"}, "hn": {"4": "c1", "3": "c2"}, "text": "Box (4,3) = 1. Only road e4 joins towns 4 and 3. So it is 1, the same as A.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>M (1 = town on that road)</strong><table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"neg\">0</td><td class=\"neg\">1</td><td class=\"neg\">1</td><td class=\"new\">1</td></tr><tr><th>4</th><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"new\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>M Mᵀ</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">3</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"new\">1</td><td class=\"\"></td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every road</strong><table><tr><th>road</th><th>town 4 on it?</th><th>town 3 on it?</th><th>multiply</th></tr><tr><th>e1</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>e2</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>e3</th><td>0</td><td>1</td><td class=\"\">0</td></tr><tr><th>e4</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th colspan=\"3\">add</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {"3>4": "set"}, "hn": {"4": "c1"}, "text": "Box (4,4) = 1. Same town twice, so we count all roads at town 4: e4. That is its degree.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>M (1 = town on that road)</strong><table><tr><th></th><th>e1</th><th>e2</th><th>e3</th><th>e4</th></tr><tr><th>1</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"neg\">0</td><td class=\"new\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>M Mᵀ</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">2</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">3</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"new\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>Try every road</strong><table><tr><th>road</th><th>town 4 on it?</th><th>town 4 on it?</th><th>multiply</th></tr><tr><th>e1</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>e2</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>e3</th><td>0</td><td>0</td><td class=\"\">0</td></tr><tr><th>e4</th><td>1</td><td>1</td><td class=\"new\">1</td></tr><tr><th colspan=\"3\">add</th><td class=\"pick\">1</td></tr></table></div>"}, {"show": ["1>2", "1>3", "2>3", "3>4"], "hl": [], "cls": {}, "hn": {}, "text": "Split the full table into two. The diagonal holds the degrees: that is D. The other boxes are exactly A. So M Mᵀ = D + A.", "panel": "<div style=\"text-align:center;margin:0 12px\"><strong>M Mᵀ</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"new\">2</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"new\">2</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"new\">3</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"new\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>D (degrees)</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"new\">2</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">0</td><td class=\"new\">2</td><td class=\"\">0</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"new\">3</td><td class=\"\">0</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">0</td><td class=\"new\">1</td></tr></table></div><div style=\"text-align:center;margin:0 12px\"><strong>A (roads)</strong><table><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>1</th><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>2</th><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr><tr><th>3</th><td class=\"\">1</td><td class=\"\">1</td><td class=\"\">0</td><td class=\"\">1</td></tr><tr><th>4</th><td class=\"\">0</td><td class=\"\">0</td><td class=\"\">1</td><td class=\"\">0</td></tr></table></div>"}], "panel": true};
