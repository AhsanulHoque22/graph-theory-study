/* Shared behaviour for every study-material page.
   - Registry: where every named item lives (section page + anchor).
   - data-goto="key" links resolve to the right page and anchor, from any page.
   - Each figure with data-goto gets a "Go to" link under it.
   - Every page gets a Previous / Next section footer.
   Add new sections or items to REGISTRY; every page picks them up. */
(function () {
  'use strict';

  var SECTIONS = [
    { n: 1, title: 'Modelling with graphs', file: 'S01_Modelling_with_graphs.html' },
    { n: 2, title: 'Degrees, paths and distance', file: 'S02_Degrees_paths_distance.html' },
    { n: 3, title: 'Bipartite graphs', file: 'S03_Bipartite_graphs.html' },
    { n: 4, title: 'Graphs and matrices', file: 'S04_Graphs_and_matrices.html' },
    { n: 5, title: 'Directed graphs and tournaments', file: 'S05_Directed_graphs_and_tournaments.html' },
    { n: 6, title: 'Scheduling: paths in directed networks', file: 'S06_Scheduling.html' },
    { n: 7, title: 'Trees', file: 'Chapter3_Exercises.html' },
    { n: 9, title: 'Eulerian and Hamiltonian graphs', file: 'S09_Eulerian_and_Hamiltonian_graphs.html' },
    { n: 10, title: 'Planar graphs', file: 'S10_Planar_graphs.html' },
    { n: 11, title: 'Colouring', file: 'S11_Colouring.html' },
    { n: 12, title: 'Connectivity, matchings and flows', file: null },
    { n: 13, title: 'Spectral graph theory', file: null },
    { n: 14, title: 'Random graphs and networks', file: 'S14_Random_graphs_and_networks.html' }
  ];

  /* key -> label and the section number that holds it */
  var REGISTRY = {
    'm46': { s: 4, file: 'S04_Graphs_and_matrices.html', label: '4.6 Eigenvectors by hand' },
    'm47': { s: 4, file: 'S04_Graphs_and_matrices.html', label: '4.7 Symmetric spectrum' },
    'm48': { s: 4, file: 'S04_Graphs_and_matrices.html', label: '4.8 Spectra of simple families' },
    'm49': { s: 4, file: 'S04_Graphs_and_matrices.html', label: '4.9 Distances' },
    'm410': { s: 4, file: 'S04_Graphs_and_matrices.html', label: '4.10 Laplacian spectrum' },
    'th-dig': { s: 1, file: 'Chapter1_Exercises.html', label: 'Digraphs (Chapter 1 notes)' },
    'w20': { s: 1, file: 'Chapter1_Exercises.html', label: 'Exercise 1.20' },
    'w21': { s: 1, file: 'Chapter1_Exercises.html', label: 'Exercise 1.21' },
    'w22': { s: 1, file: 'Chapter1_Exercises.html', label: 'Exercise 1.22' },
    'w23': { s: 1, file: 'Chapter1_Exercises.html', label: 'Exercise 1.23' },
    'w24': { s: 1, file: 'Chapter1_Exercises.html', label: 'Exercise 1.24' },
    'w35': { s: 1, file: 'Chapter1_Exercises.html', label: 'Exercise 1.35' },
    'w36': { s: 1, file: 'Chapter1_Exercises.html', label: 'Exercise 1.36' },
    'w37': { s: 1, file: 'Chapter1_Exercises.html', label: 'Exercise 1.37' },
    'w39': { s: 1, file: 'Chapter1_Exercises.html', label: 'Exercise 1.39' },
    'w41': { s: 1, file: 'Chapter1_Exercises.html', label: 'Exercise 1.41' },
    'w43': { s: 1, file: 'Chapter1_Exercises.html', label: 'Exercise 1.43' },
    'x222': { s: 2, file: 'Chapter2_Exercises.html', label: 'Exercise 2.22' },
    'x223': { s: 2, file: 'Chapter2_Exercises.html', label: 'Exercise 2.23' },
    // S10 begin
    "pl1": { s: 10, file: 'S10_Planar_graphs.html', label: "Concept 10.1 Planar graphs and plane drawings" },
    "pl2": { s: 10, file: 'S10_Planar_graphs.html', label: "Concept 10.2 K3,3 and K5 are not planar (Theorem 4.1)" },
    "pl3": { s: 10, file: 'S10_Planar_graphs.html', label: "Concept 10.3 Kuratowski's theorem (Theorems 4.2 and 4.3)" },
    "pl4": { s: 10, file: 'S10_Planar_graphs.html', label: "Concept 10.4 Faces (regions) of a plane graph" },
    "pl5": { s: 10, file: 'S10_Planar_graphs.html', label: "Concept 10.5 Euler's formula (Theorem 4.5) and its corollaries 4.6 and 4.7" },
    "pl6": { s: 10, file: 'S10_Planar_graphs.html', label: "Concept 10.6 The bounds E ≤ 3V − 6 and E ≤ 2V − 4 (Corollary 4.8)" },
    "pl7": { s: 10, file: 'S10_Planar_graphs.html', label: "Concept 10.7 K5 and K3,3 again, by counting (Corollary 4.9)" },
    "pl8": { s: 10, file: 'S10_Planar_graphs.html', label: "Concept 10.8 A vertex of degree at most 5 (Theorem 4.10)" },
    "w4-4": { s: 10, file: 'S10_Planar_graphs.html', label: "Exercise 4.4: which complete and complete bipartite graphs are planar?" },
    "w4-13": { s: 10, file: 'S10_Planar_graphs.html', label: "Exercise 4.13: verify Euler's formula" },
    "w4-15": { s: 10, file: 'S10_Planar_graphs.html', label: "Exercise 4.15: girth 5 and the Petersen graph" },
    "w4-16": { s: 10, file: 'S10_Planar_graphs.html', label: "Exercise 4.16: pentagons and hexagons" },
    "w4-17": { s: 10, file: 'S10_Planar_graphs.html', label: "Exercise 4.17: a face with at most four edges" },
    "w4-19": { s: 10, file: 'S10_Planar_graphs.html', label: "Exercise 4.19(i): a graph and its complement" },
    "w5-8": { s: 10, file: 'S10_Planar_graphs.html', label: "Exercise 5.8(i): a triangle-free planar graph has a vertex of degree at most 3" },
    "pp54": { s: 10, file: 'S10_Planar_graphs.html', label: "PP 54: a vertex of small degree" },
    "pp55": { s: 10, file: 'S10_Planar_graphs.html', label: "PP 55: planar graphs with several components" },
    "pp56": { s: 10, file: 'S10_Planar_graphs.html', label: "PP 56: regions and the bound with equality" },
    "pp57": { s: 10, file: 'S10_Planar_graphs.html', label: "PP 57: regions of degree at least 4" },
    "pp58": { s: 10, file: 'S10_Planar_graphs.html', label: "PP 58: regions with at least five edges" },
    "nx3": { s: 10, file: 'S10_Planar_graphs.html', label: "NX section 3: bounds, is_planar and a certificate" },
    "nx3try": { s: 10, file: 'S10_Planar_graphs.html', label: "NX section 3, try it yourself (a), (b), (c)" },
    "nx3mcq": { s: 10, file: 'S10_Planar_graphs.html', label: "NX section 3, MCQ 3" },
    // S10 end
    // S11 begin
    "cl1": { s: 11, file: 'S11_Colouring.html', label: "Concept 11.1 Colouring vertices" },
    "cl2": { s: 11, file: 'S11_Colouring.html', label: "Concept 11.2 Colouring planar graphs (Theorems 5.3, 5.4, 5.5)" },
    "cl3": { s: 11, file: 'S11_Colouring.html', label: "Concept 11.3 Chromatic polynomials (Section 5.2)" },
    "cl4": { s: 11, file: 'S11_Colouring.html', label: "Concept 11.4 Colouring maps (Section 5.3)" },
    "cl6": { s: 11, file: 'S11_Colouring.html', label: "Concept 11.6 Colouring edges (Section 5.5)" },
    "w5-6": { s: 11, file: 'S11_Colouring.html', label: "Exercise 5.6: a lecture timetable" },
    "w5-7": { s: 11, file: 'S11_Colouring.html', label: "Exercise 5.7: a regular graph has \\chi(G)\\ge n/(n-d)" },
    "w5-9": { s: 11, file: 'S11_Colouring.html', label: "Exercises 5.9 and 5.10: counting colourings of K_n and K_{1,s}" },
    "w5-11": { s: 11, file: 'S11_Colouring.html', label: "Exercise 5.11: the six connected graphs on four vertices" },
    "w5-12": { s: 11, file: 'S11_Colouring.html', label: "Exercises 5.12 and 5.13: K_{2,s} and the cycle C_n" },
    "w5-14": { s: 11, file: 'S11_Colouring.html', label: "Exercise 5.14: a graph that is not connected" },
    "w5-15": { s: 11, file: 'S11_Colouring.html', label: "Exercise 5.15: the coefficients (used by 5.16)" },
    "w5-16": { s: 11, file: 'S11_Colouring.html', label: "Exercise 5.16(i): P_G(k)=k(k-1)^n forces a tree" },
    "col-pp61": { s: 11, file: 'S11_Colouring.html', label: "PP 61: planar, chromatic number 3, not Hamiltonian" },
    "col-pp62": { s: 11, file: 'S11_Colouring.html', label: "PP 62: \\chi(G)\\le n-\\alpha+1" },
    "col-pp63": { s: 11, file: 'S11_Colouring.html', label: "PP 63: critical graphs" },
    "nx3col": { s: 11, file: 'S11_Colouring.html', label: "NX section 3: greedy colouring checked edge by edge" },
    "nx-c2": { s: 11, file: 'S11_Colouring.html', label: "NX Problem C2: independent sets and n/\\alpha" },
    "r7-thm": { s: 11, file: 'S11_Colouring.html', label: "Rahman Theorem 7.5.1: deletion and contraction" },
    "r7-4": { s: 11, file: 'S11_Colouring.html', label: "Rahman Chapter 7, Exercise 4" },
    "r7-5": { s: 11, file: 'S11_Colouring.html', label: "Rahman Chapter 7, Exercise 5" },
    // S11 end
    // S14 begin
    pp80: { s: 14, file: 'S14_Random_graphs_and_networks.html', label: "PP 80: random graphs" },
    pp81: { s: 14, file: 'S14_Random_graphs_and_networks.html', label: "PP 81: degrees in G(n,p)" },
    pp82: { s: 14, file: 'S14_Random_graphs_and_networks.html', label: "PP 82: clustering coefficient" },
    pp83: { s: 14, file: 'S14_Random_graphs_and_networks.html', label: "PP 83: short cycles and the first moment" },
    pp85: { s: 14, file: 'S14_Random_graphs_and_networks.html', label: "PP 85: a large bipartite subgraph" },
    nxC5: { s: 14, file: 'S14_Random_graphs_and_networks.html', label: "NX Problem C5: predicting a simulation" },
    nxC6: { s: 14, file: 'S14_Random_graphs_and_networks.html', label: "NX Problem C6: a random three-way cut" },
    nxtry: { s: 14, file: 'S14_Random_graphs_and_networks.html', label: "NX: \"Try it yourself\" (a) to (f)" },
    nx2mcq: { s: 14, file: 'S14_Random_graphs_and_networks.html', label: "NX MCQ 1 and MCQ 2" },
    // S14 end
    // NX start
    'nx-how': { s: 15, file: 'NX_Code_Notes.html', label: "Reading code: how to think" },
    'nx-2a': { s: 15, file: 'NX_Code_Notes.html', label: "2.1 Edges and triangles" },
    'nx-2b': { s: 15, file: 'NX_Code_Notes.html', label: "2.2 Degrees" },
    'nx-2c': { s: 15, file: 'NX_Code_Notes.html', label: "2.3 The giant component" },
    'nx-2d': { s: 15, file: 'NX_Code_Notes.html', label: "2.4 The connectivity threshold" },
    'nx-2e': { s: 15, file: 'NX_Code_Notes.html', label: "2.5 A real network: clustering and friends" },
    'nx-t2': { s: 15, file: 'NX_Code_Notes.html', label: "NX Section 2: Try it yourself (a) to (f)" },
    'nx-mcq12': { s: 15, file: 'NX_Code_Notes.html', label: "NX Section 2: MCQ 1 and MCQ 2" },
    'nx-3a': { s: 15, file: 'NX_Code_Notes.html', label: "3.1 Planarity: the edge bounds" },
    'nx-3b': { s: 15, file: 'NX_Code_Notes.html', label: "3.2 A certificate for “not planar”" },
    'nx-3c': { s: 15, file: 'NX_Code_Notes.html', label: "3.3 Colouring: greedy and brute force" },
    'nx-t3': { s: 15, file: 'NX_Code_Notes.html', label: "NX Section 3: Try it yourself (a) to (e)" },
    'nx-mcq34': { s: 15, file: 'NX_Code_Notes.html', label: "NX Section 3: MCQ 3 and MCQ 4" },
    'nx-4a': { s: 15, file: 'NX_Code_Notes.html', label: "4.1 Trees, bridges and cut vertices" },
    'nx-4b': { s: 15, file: 'NX_Code_Notes.html', label: "4.2 Counting labelled trees" },
    'nx-4c': { s: 15, file: 'NX_Code_Notes.html', label: "4.3 The matrix-tree theorem" },
    'nx-t4': { s: 15, file: 'NX_Code_Notes.html', label: "NX Section 4: Try it yourself (a) to (d)" },
    'nx-mcq56': { s: 15, file: 'NX_Code_Notes.html', label: "NX Section 4: MCQ 5 and MCQ 6" },
    'nx-5a': { s: 15, file: 'NX_Code_Notes.html', label: "5.1 Distances" },
    'nx-5b': { s: 15, file: 'NX_Code_Notes.html', label: "5.2 The adjacency spectrum" },
    'nx-5c': { s: 15, file: 'NX_Code_Notes.html', label: "5.3 The Laplacian spectrum" },
    'nx-t5': { s: 15, file: 'NX_Code_Notes.html', label: "NX Section 5: Try it yourself (a) to (e)" },
    'nx-mcq78': { s: 15, file: 'NX_Code_Notes.html', label: "NX Section 5: MCQ 7 and MCQ 8" },
    'nx-c1': { s: 15, file: 'NX_Code_Notes.html', label: "Problem C1: a cut vertex" },
    'nx-c2': { s: 15, file: 'NX_Code_Notes.html', label: "Problem C2: an independent set" },
    'nx-c3': { s: 15, file: 'NX_Code_Notes.html', label: "Problem C3: a growing graph" },
    'nx-c4': { s: 15, file: 'NX_Code_Notes.html', label: "Problem C4: building a forest" },
    'nx-c5': { s: 15, file: 'NX_Code_Notes.html', label: "Problem C5: predicting a simulation" },
    'nx-c6': { s: 15, file: 'NX_Code_Notes.html', label: "Problem C6: a random three-way cut" },
    // NX end
    'x239': { s: 6, file: 'S06_Scheduling.html', label: 'Exercise 2.39' },
    'x240': { s: 6, file: 'S06_Scheduling.html', label: 'Exercise 2.40' },
    'c2crit': { s: 6, file: 'S06_Scheduling.html', label: 'Critical path problem' },
    'm41': { s: 4, file: 'S04_Graphs_and_matrices.html', label: 'Adjacency matrix' },
    'm42': { s: 4, file: 'S04_Graphs_and_matrices.html', label: 'Walks and powers of A' },
    'm43': { s: 4, file: 'S04_Graphs_and_matrices.html', label: 'Bipartite block form' },
    'm44': { s: 4, file: 'S04_Graphs_and_matrices.html', label: 'Permutation and incidence matrices' },
    'm45': { s: 4, file: 'S04_Graphs_and_matrices.html', label: 'Eigenvalues and spectrum' },
    'vm1': { s: 4, file: 'S04_Graphs_and_matrices.html', label: 'van Steen Q1' },
    'vm2': { s: 4, file: 'S04_Graphs_and_matrices.html', label: 'van Steen Q2' },
    'vm3': { s: 4, file: 'S04_Graphs_and_matrices.html', label: 'van Steen Q3' },
    'x245': { s: 4, file: 'S04_Graphs_and_matrices.html', label: 'Exercise 2.45' },
    'pp22': { s: 4, file: 'S04_Graphs_and_matrices.html', label: 'PP 22' },
    'pp23': { s: 4, file: 'S04_Graphs_and_matrices.html', label: 'PP 23' },
    'pp74': { s: 4, file: 'S04_Graphs_and_matrices.html', label: 'PP 74' },
    'pp75': { s: 4, file: 'S04_Graphs_and_matrices.html', label: 'PP 75' },
    'pp76': { s: 4, file: 'S04_Graphs_and_matrices.html', label: 'PP 76' },
    'nx5': { s: 4, file: 'S04_Graphs_and_matrices.html', label: 'NX Section 5' },
    'nx5mcq': { s: 4, file: 'S04_Graphs_and_matrices.html', label: 'NX MCQ 7, 8' },
    'd51': { s: 5, file: 'S05_Directed_graphs_and_tournaments.html', label: 'Strong connectivity' },
    'd52': { s: 5, file: 'S05_Directed_graphs_and_tournaments.html', label: 'Tournaments' },
    'd53': { s: 5, file: 'S05_Directed_graphs_and_tournaments.html', label: 'Digraph clustering coefficient' },
    'x235': { s: 5, file: 'S05_Directed_graphs_and_tournaments.html', label: 'Exercise 2.35' },
    'vd67': { s: 5, file: 'S05_Directed_graphs_and_tournaments.html', label: 'van Steen Q67' },
    'vd68': { s: 5, file: 'S05_Directed_graphs_and_tournaments.html', label: 'van Steen Q68' },
    'vd79': { s: 5, file: 'S05_Directed_graphs_and_tournaments.html', label: 'van Steen Q79' },
    'pp28': { s: 5, file: 'S05_Directed_graphs_and_tournaments.html', label: 'PP 28' },
    'pp29': { s: 5, file: 'S05_Directed_graphs_and_tournaments.html', label: 'PP 29' },
    'pp30': { s: 5, file: 'S05_Directed_graphs_and_tournaments.html', label: 'PP 30' },
    'pp31': { s: 5, file: 'S05_Directed_graphs_and_tournaments.html', label: 'PP 31' },
    'p63': { s: 6, file: 'S06_Scheduling.html', label: 'Dijkstra on a digraph' },
    c2sp: { s: 6, file: 'S06_Scheduling.html', label: 'Shortest path problem' },
    c2sp: { s: 6, file: 'S06_Scheduling.html', label: 'Shortest path problem' },
    /* Wilson chapter 3 page */
    c3tree: { s: 7, file: 'Chapter3_Exercises.html', label: 'Theorem 3.1' },
    c3forest: { s: 7, file: 'Chapter3_Exercises.html', label: 'Forests' },
    c3span: { s: 7, file: 'Chapter3_Exercises.html', label: 'Spanning trees and Theorem 3.2' },
    c3fund: { s: 7, file: 'Chapter3_Exercises.html', label: 'Fundamental cycles and cutsets' },
    c3count: { s: 7, file: 'Chapter3_Exercises.html', label: 'Counting labelled trees' },
    c3matrix: { s: 7, file: 'Chapter3_Exercises.html', label: 'Matrix-tree theorem' },
    c3search: { s: 7, file: 'Chapter3_Exercises.html', label: 'BFS and DFS' },
    y31: { s: 7, file: 'Chapter3_Exercises.html', label: 'Exercise 3.1' },
    y32: { s: 7, file: 'Chapter3_Exercises.html', label: 'Exercise 3.2' },
    y33: { s: 7, file: 'Chapter3_Exercises.html', label: 'Exercise 3.3' },
    y34: { s: 7, file: 'Chapter3_Exercises.html', label: 'Exercise 3.4' },
    y35: { s: 7, file: 'Chapter3_Exercises.html', label: 'Exercise 3.5' },
    y36: { s: 7, file: 'Chapter3_Exercises.html', label: 'Exercise 3.6' },
    y37: { s: 7, file: 'Chapter3_Exercises.html', label: 'Exercise 3.7' },
    y38: { s: 7, file: 'Chapter3_Exercises.html', label: 'Exercise 3.8' },
    y39: { s: 7, file: 'Chapter3_Exercises.html', label: 'Exercise 3.9' },
    y310: { s: 7, file: 'Chapter3_Exercises.html', label: 'Exercise 3.10' },
    y311: { s: 7, file: 'Chapter3_Exercises.html', label: 'Exercise 3.11' },
    y312: { s: 7, file: 'Chapter3_Exercises.html', label: 'Exercise 3.12' },
    y318: { s: 7, file: 'Chapter3_Exercises.html', label: 'Exercise 3.18' },
    y319: { s: 7, file: 'Chapter3_Exercises.html', label: 'Exercise 3.19' },
    y325: { s: 7, file: 'Chapter3_Exercises.html', label: 'Exercise 3.25' },
    y326: { s: 7, file: 'Chapter3_Exercises.html', label: 'Exercise 3.26' },
    y332: { s: 7, file: 'Chapter3_Exercises.html', label: 'Exercise 3.32' },
    vq117: { s: 7, file: 'Chapter3_Exercises.html', label: 'van Steen Q117' },
    vq119: { s: 7, file: 'Chapter3_Exercises.html', label: 'van Steen Q119' },
    vq124: { s: 7, file: 'Chapter3_Exercises.html', label: 'van Steen Q124' },
    vq126: { s: 7, file: 'Chapter3_Exercises.html', label: 'van Steen Q126' },
    r41: { s: 7, file: 'Chapter3_Exercises.html', label: 'Rahman 4.1' },
    r42: { s: 7, file: 'Chapter3_Exercises.html', label: 'Rahman 4.2' },
    r43: { s: 7, file: 'Chapter3_Exercises.html', label: 'Rahman 4.3' },
    r415: { s: 7, file: 'Chapter3_Exercises.html', label: 'Rahman 4.15' },
    nx4: { s: 7, file: 'Chapter3_Exercises.html', label: 'NX Section 4' },
    nxmcq: { s: 7, file: 'Chapter3_Exercises.html', label: 'NX Section 4' },
    nxc1: { s: 7, file: 'Chapter3_Exercises.html', label: 'NX Problem C1' },
    nxc3: { s: 7, file: 'Chapter3_Exercises.html', label: 'NX Problem C3' },
    nxc4: { s: 7, file: 'Chapter3_Exercises.html', label: 'NX Problem C4' },
    pp35: { s: 7, file: 'Chapter3_Exercises.html', label: 'PP 35' },
    pp36: { s: 7, file: 'Chapter3_Exercises.html', label: 'PP 36' },
    pp37: { s: 7, file: 'Chapter3_Exercises.html', label: 'PP 37' },
    pp38: { s: 7, file: 'Chapter3_Exercises.html', label: 'PP 38' },
    pp39: { s: 7, file: 'Chapter3_Exercises.html', label: 'PP 39' },
    vq116: { s: 7, file: 'Chapter3_Exercises.html', label: 'van Steen Q116' },
    vq118: { s: 7, file: 'Chapter3_Exercises.html', label: 'van Steen Q118' },
    vq120: { s: 7, file: 'Chapter3_Exercises.html', label: 'van Steen Q120' },
    vq121: { s: 7, file: 'Chapter3_Exercises.html', label: 'van Steen Q121' },
    vq123: { s: 7, file: 'Chapter3_Exercises.html', label: 'van Steen Q123' },
    vq127: { s: 7, file: 'Chapter3_Exercises.html', label: 'van Steen Q127' },
    vq132: { s: 7, file: 'Chapter3_Exercises.html', label: 'van Steen Q132' },
    pp40: { s: 7, file: 'Chapter3_Exercises.html', label: 'PP 40' },
    pp41: { s: 7, file: 'Chapter3_Exercises.html', label: 'PP 41' },
    w33: { s: 3, file: 'Chapter1_Exercises.html', label: 'Exercise 1.33' },
    /* section 9, and the earlier items it links to */
    q98: { s: 9, label: 'van Steen Q98' },
    q106: { s: 9, label: 'van Steen Q106' },
    pp53: { s: 9, label: 'PP 53' },
    p18a: { s: 9, label: '2018 B-1(a)' },
    p18b: { s: 9, label: '2018 A-2' },
    c2euler: { s: 9, file: 'Chapter2_Exercises.html', label: 'Eulerian graphs' },
    c2digraph: { s: 9, file: 'Chapter2_Exercises.html', label: 'Eulerian digraphs' },
    c2infinite: { s: 9, file: 'Chapter2_Exercises.html', label: 'Infinite Eulerian graphs' },
    c2tsp: { s: 9, file: 'Chapter2_Exercises.html', label: 'Travelling salesman' },
    x215: { s: 9, file: 'Chapter2_Exercises.html', label: 'Exercise 2.15' },
    x216: { s: 9, file: 'Chapter2_Exercises.html', label: 'Exercise 2.16' },
    x217: { s: 9, file: 'Chapter2_Exercises.html', label: 'Exercise 2.17' },
    x219: { s: 9, file: 'Chapter2_Exercises.html', label: 'Exercise 2.19' },
    x2_20: { s: 9, file: 'Chapter2_Exercises.html', label: 'Exercise 2.20' },
    x242: { s: 9, file: 'Chapter2_Exercises.html', label: 'Exercise 2.42' },
    x243: { s: 9, file: 'Chapter2_Exercises.html', label: 'Exercise 2.43' },
    pp49: { s: 9, file: 'Chapter2_Exercises.html', label: 'PP 49' },
    pp50: { s: 9, file: 'Chapter2_Exercises.html', label: 'PP 50' },
    /* section 3, and the chapter-page items it links to */
    c31: { s: 3, label: 'Concept 3.1: bipartite graphs' },
    c32: { s: 3, label: 'Concept 3.2: colouring and odd cycles' },
    c33: { s: 3, label: 'Concept 3.3: the most edges' },
    c34: { s: 3, label: 'Concept 3.4: a large bipartite part' },
    q7: { s: 3, label: 'van Steen Q₇' },
    q8: { s: 3, label: 'van Steen Q₈' },
    q40: { s: 3, label: 'van Steen Q40' },
    q42: { s: 3, label: 'van Steen Q42' },
    q49: { s: 3, label: 'van Steen Q49' },
    ex34: { s: 3, label: 'Wilson Exercise 3.4(i)' },
    pp17: { s: 3, label: 'PP 17: every degree d' },
    pp18: { s: 3, label: 'PP 18: complete and bipartite subgraphs' },
    pp19: { s: 3, file: 'Chapter2_Exercises.html', label: 'PP 19' },
    pp20: { s: 3, file: 'Chapter2_Exercises.html', label: 'PP 20' },
    pp21: { s: 3, file: 'Chapter2_Exercises.html', label: 'PP 21' },
    c2bip: { s: 3, file: 'Chapter2_Exercises.html', label: 'Theorem 2.1' },
    x231: { s: 3, file: 'Chapter2_Exercises.html', label: 'Exercise 2.31(i)' },
    x244: { s: 3, file: 'Chapter2_Exercises.html', label: 'Exercise 2.44' },
    w26: { s: 3, file: 'Chapter1_Exercises.html', label: 'Exercise 1.26' },
    w27: { s: 3, file: 'Chapter1_Exercises.html', label: 'Exercise 1.27' },
    c11: { s: 1, label: 'Concept 1.1: what a graph is' },
    c12: { s: 1, label: 'Concept 1.2: the state graph' },
    c13: { s: 1, label: 'Concept 1.3: directed graphs' },
    c14: { s: 1, label: 'Concept 1.4: breadth-first search' },
    c15: { s: 1, label: 'Concept 1.5: puzzles with graph pictures' },
    'ch0notes': { s: 1, file: 'Chapter0_Exercises.html', label: 'Chapter 0: short notes' },
    'ch0-01': { s: 1, file: 'Chapter0_Exercises.html', label: 'Exercise 0.1' }, 'ch0-02': { s: 1, file: 'Chapter0_Exercises.html', label: 'Exercise 0.2' },
    'ch0-03': { s: 1, file: 'Chapter0_Exercises.html', label: 'Exercise 0.3' }, 'ch0-04': { s: 1, file: 'Chapter0_Exercises.html', label: 'Exercise 0.4' },
    'ch0-05': { s: 1, file: 'Chapter0_Exercises.html', label: 'Exercise 0.5' }, 'ch0-06': { s: 1, file: 'Chapter0_Exercises.html', label: 'Exercise 0.6' },
    'ch0-07': { s: 1, file: 'Chapter0_Exercises.html', label: 'Exercise 0.7' },
    'th-iso': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: isomorphism' }, 'th-comp': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: components' },
    'th-sub': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: subgraphs, deleting and contracting' }, 'th-del': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: deleting' }, 'th-con': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: contracting' },
    'th-mat': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: adjacency and incidence matrices' }, 'th-bip': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: bipartite graphs' },
    'th-basic': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: basic terms' }, 'th-count': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: counting graphs' }, 'th-deg': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: degree sequences' },
    'th-named': { s: 1, file: 'Chapter1_Exercises.html', label: 'Theory: named families' },
    'c2walk': { s: 2, file: 'Chapter2_Exercises.html', label: 'Chapter 2: walks, trails, paths and cycles' },
    'c2conn': { s: 2, file: 'Chapter2_Exercises.html', label: 'Chapter 2: connectivity and edges' },
    'c2bip': { s: 2, file: 'Chapter2_Exercises.html', label: 'Chapter 2: bipartite graphs' },
    'c2edges': { s: 2, file: 'Chapter2_Exercises.html', label: 'Chapter 2: bounds on the number of edges' },
    'c2sep': { s: 2, file: 'Chapter2_Exercises.html', label: 'Chapter 2: separating sets and cut-vertices' },
    'c2kappa': { s: 2, file: 'Chapter2_Exercises.html', label: 'Chapter 2: vertex connectivity and 2-connected graphs' },
    'c2euler': { s: 2, file: 'Chapter2_Exercises.html', label: 'Chapter 2: Eulerian graphs' },
    'c2ham': { s: 2, file: 'Chapter2_Exercises.html', label: 'Chapter 2: Hamiltonian graphs' },
    ex147: { s: 1, label: 'Exercise 1.47' }, ex148: { s: 1, label: 'Exercise 1.48' },
    ex149: { s: 1, label: 'Exercise 1.49' }, ex150: { s: 1, label: 'Exercise 1.50' },
    pp1: { s: 1, label: 'PP 1: wolf, goat and cabbage' }, pp2: { s: 1, label: 'PP 2: jealous husbands' },
    pp3: { s: 1, label: 'PP 3: three jealous wives' }, pp4: { s: 1, label: 'PP 4: water jugs' },
    r13: { s: 1, label: 'Rahman 1.3: conflict graph' },
    ex236: { s: 1, label: 'Exercise 2.36: shortest path from A to G' }, ex238: { s: 1, label: 'Exercise 2.38: shortest paths from S' }, ex07: { s: 1, label: 'Exercise 0.7: the Hampton Court maze' },
    r21: { s: 2, label: 'Rahman 2.1: regular graph of odd degree' }, r26: { s: 2, label: 'Rahman 2.6: distinct degrees' },
    c21: { s: 2, label: 'Concept 2.1: degree and the handshaking lemma' },
    c22: { s: 2, label: 'Concept 2.2: density, complete graphs, complements' },
    c23: { s: 2, label: 'Concept 2.3: walks, paths, distance, diameter' },
    c24: { s: 2, label: 'Concept 2.4: proof tools' },
    q4: { s: 2, label: 'Exercise 2.1 (van Steen Q₄)' }, q5: { s: 2, label: 'Exercise 2.2 (van Steen Q₅)' },
    q6: { s: 2, label: 'Exercise 2.3 (van Steen Q₆)' }, q21: { s: 2, label: 'Exercise 2.4 (van Steen Q21)' },
    q22: { s: 2, label: 'Exercise 2.5 (van Steen Q22)' },
    pp5: { s: 2, label: 'PP 5: density' }, pp6: { s: 2, label: 'PP 6: twelve edges, six vertices of degree 3' },
    pp7: { s: 2, label: 'PP 7: degrees 5 or 6' }, pp8: { s: 2, label: 'PP 8: same degree' },
    pp9: { s: 2, label: 'PP 9: n vertices, n edges' }, pp10: { s: 2, label: 'PP 10: paths of length 2' },
    pp11: { s: 2, label: 'PP 11: many edges force connectivity' }, pp12: { s: 2, label: 'PP 12: a triangle or its complement' },
    pp13: { s: 2, label: 'PP 13: long paths and cycles' }, pp14: { s: 2, label: 'PP 14: longest paths share a vertex' },
    pp15: { s: 2, label: 'PP 15: diameter at most 2' }, pp16: { s: 2, label: 'PP 16: diameter of the complement' }
  };

  var body = document.body;
  var here = body.getAttribute('data-section') === '3c' ? 7 : parseInt(body.getAttribute('data-section'), 10); // Chapter 3 page is Section 7

  var currentFile = location.pathname.split('/').pop();

  function pageFor(key) {
    var item = REGISTRY[key];
    if (!item) return null;
    var file = item.file || (SECTIONS[item.s - 1] && SECTIONS[item.s - 1].file);
    if (!file) return null;
    return { file: file, s: item.s, label: item.label };
  }

  function hrefFor(key) {
    var p = pageFor(key);
    if (!p) return null;
    return (p.file === currentFile ? '' : p.file) + '#' + key;
  }

  /* 1. resolve every data-goto link on the page */
  document.querySelectorAll('[data-goto]').forEach(function (el) {
    if (el.tagName === 'A') return;
  });
  document.querySelectorAll('a[data-goto]').forEach(function (a) {
    var key = a.getAttribute('data-goto');
    var href = hrefFor(key);
    if (!href && document.getElementById(key)) href = '#' + key; // an item on this same page
    if (href) a.setAttribute('href', href);
    else { a.setAttribute('aria-disabled', 'true'); a.removeAttribute('href'); a.textContent = a.textContent + ' (not written yet)'; }
    if (!a.textContent.trim() || a.textContent.trim() === '') a.textContent = (REGISTRY[key] || {}).label || key;
  });

  /* 2. a "Go to" row under each figure that belongs to an item */
  document.querySelectorAll('.viz[data-goto]').forEach(function (viz) {
    var key = viz.getAttribute('data-goto');
    var p = pageFor(key);
    if (!p) return;
    if (p.file === currentFile) return; // a figure already sits in its own item: no self-link
    var row = document.createElement('p');
    row.className = 'viz-goto';
    var a = document.createElement('a');
    a.className = 'goto';
    a.href = hrefFor(key);
    a.textContent = 'Go to: ' + p.label;
    row.appendChild(a);
    viz.parentNode.insertBefore(row, viz.nextSibling);
  });

  /* 3. Previous / Next section footer on every page */
  var footer = document.getElementById('section-nav');
  if (footer) {
    var prev = SECTIONS[here - 2], next = SECTIONS[here];
    footer.innerHTML = '';
    function link(sec, dir) {
      var el = document.createElement(sec && sec.file ? 'a' : 'span');
      el.className = 'nav-link' + (sec && sec.file ? '' : ' disabled');
      var label = sec ? ('Section ' + sec.n + ': ' + sec.title) : 'none';
      if (sec && sec.file) el.setAttribute('href', sec.file);
      el.textContent = (dir === 'prev' ? '← ' : '') + label + (dir === 'next' ? ' →' : '');
      if (sec && !sec.file) el.textContent += ' (not written yet)';
      return el;
    }
    if (prev) footer.appendChild(link(prev, 'prev'));
    else footer.appendChild(document.createElement('span'));
    var backPlan = document.createElement('a');
    backPlan.className = 'nav-link';
    backPlan.href = '../Graph_Theory_Study_Plan.html';
    backPlan.textContent = 'Back to the study plan';
    footer.appendChild(backPlan);
    if (next) footer.appendChild(link(next, 'next'));
  }
  /* 4. Top bar drop-downs: hovering a top bar button lists the items in that part (rule N22) */
  function labelOf(article) {
    var h = article.querySelector('h3');
    return h ? h.textContent.trim() : article.id;
  }
  document.querySelectorAll('nav.index a[href^="#"]').forEach(function (link) {
    var id = link.getAttribute('href').slice(1);
    var part = document.getElementById(id);
    if (!part) return;
    var items = [];
    part.querySelectorAll('article[id]').forEach(function (art) {
      if (!art.closest('.doubts') || part.id === 'doubts') items.push(art);
    });
    if (!items.length) return;
    var group = document.createElement('span');
    group.className = 'nav-group';
    link.parentNode.insertBefore(group, link);
    group.appendChild(link);
    var menu = document.createElement('ul');
    menu.className = 'nav-menu';
    menu.setAttribute('aria-label', link.textContent.trim() + ' items');
    items.forEach(function (art) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + art.id;
      a.textContent = labelOf(art);
      li.appendChild(a);
      menu.appendChild(li);
    });
    group.appendChild(menu);
  });

  /* 5. Highlight a line (rule N29). Select text, then press Highlight in the toolbar.
     Highlights are kept per page in localStorage and painted again on every visit.
     Each text block (p, li, h4, td, dt, dd) has a key: its article id and its position in that article. */
  var HL_KEY = 'gt-highlights-' + (currentFile || 'index');
  var HL_BLOCKS = 'p, li, h4, td, dt, dd';
  var HL_EXTRA = 'h1, h2, h3, summary, th, figcaption, blockquote, div.math';
  var HL_SKIP = '.viz, nav, .progress-block, .topbar, .viz-goto';
  var hlStore = {};
  try { hlStore = JSON.parse(localStorage.getItem(HL_KEY) || '{}'); } catch (e) { hlStore = {}; }

  function hlSave() {
    try { localStorage.setItem(HL_KEY, JSON.stringify(hlStore)); } catch (e) { /* storage full or blocked: highlight still works this visit */ }
  }

  var blocks = [];

  /* A block is a list of units: a run of text (length = its characters) or one MathJax formula (length 1). */
  function hlUnits(block) {
    var out = [];
    (function walk(node) {
      for (var c = node.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 3) { if (c.data.length) out.push({ type: 'text', node: c, len: c.data.length }); }
        else if (c.nodeType === 1) {
          var tag = c.tagName.toLowerCase();
          if (tag === 'mjx-container') out.push({ type: 'math', el: c, len: 1 });
          else if (tag !== 'script' && tag !== 'style') walk(c);
        }
      }
    })(block);
    return out;
  }

  function hlLength(block) {
    return hlUnits(block).reduce(function (s, u) { return s + u.len; }, 0);
  }

  /* offset, in units, of a DOM point from the start of the block. A point inside a formula counts as
     just before the formula (start point) or just after it (end point). */
  function hlPos(block, bn, bo, isStart) {
    var base = bn.nodeType === 3 ? bn.parentNode : bn;
    var mc = base.closest ? base.closest('mjx-container') : null;
    if (mc && block.contains(mc)) {
      bo = Array.prototype.indexOf.call(mc.parentNode.childNodes, mc) + (isStart ? 0 : 1);
      bn = mc.parentNode;
    }
    var r = document.createRange();
    r.setStart(block, 0);
    r.setEnd(bn, bo);
    var pos = 0;
    hlUnits(block).forEach(function (u) {
      if (u.type === 'math') { if (r.intersectsNode(u.el)) pos += 1; return; }
      if (u.node === bn) { pos += bo; return; }
      if (r.intersectsNode(u.node)) pos += u.len;
    });
    return pos;
  }

  function hlUnwrap(block) {
    block.querySelectorAll('mark.hl').forEach(function (m) {
      var parent = m.parentNode;
      while (m.firstChild) parent.insertBefore(m.firstChild, m);
      parent.removeChild(m);
    });
    block.querySelectorAll('.hl-math').forEach(function (f) { f.classList.remove('hl-math'); f.removeAttribute('title'); });
    block.normalize();
  }

  function hlWrap(block, s, e) {
    var pos = 0;
    hlUnits(block).forEach(function (u) {
      if (u.type === 'math') {
        if (pos >= s && pos < e) { u.el.classList.add('hl-math'); u.el.title = 'Click to remove this highlight'; }
        pos += 1;
        return;
      }
      var from = pos, a = Math.max(s, pos), z = Math.min(e, pos + u.len);
      pos += u.len;
      if (a >= z) return;
      var start = a - from, end = z - from;
      var mid = u.node;
      if (start > 0) mid = mid.splitText(start);
      if (mid.data.length > end - start) mid.splitText(end - start);
      var m = document.createElement('mark');
      m.className = 'hl';
      m.title = 'Click to remove this highlight';
      mid.parentNode.insertBefore(m, mid);
      m.appendChild(mid);
    });
  }

  function hlPaint(block) {
    hlUnwrap(block);
    (hlStore[block.getAttribute('data-hl-key')] || []).forEach(function (iv) {
      hlWrap(block, iv[0], iv[1]);
    });
  }

  /* keys: text blocks as before (oid#n), so saved highlights keep their place; headings, table headers,
     summaries, captions, quotes and display formulas get their own prefix (x:oid#n) */
  function buildBlocks() {
    /* a bullet that has a nested list: its own lead text sits outside any block, so wrap it in a span to make it highlightable */
    document.querySelectorAll('li').forEach(function (li) {
      if (li.closest(HL_SKIP)) return;
      var kids = Array.prototype.slice.call(li.childNodes), lead = [];
      for (var i = 0; i < kids.length; i++) {
        var k = kids[i];
        if (k.nodeType === 1 && (k.tagName === 'UL' || k.tagName === 'OL')) break;
        lead.push(k);
      }
      if (lead.length === kids.length || !lead.some(function (n) { return (n.textContent || '').trim(); })) return;
      var sp = document.createElement('span');
      sp.className = 'hl-lead';
      li.insertBefore(sp, lead[0]);
      lead.forEach(function (n) { sp.appendChild(n); });
    });
    var counts = {};
    document.querySelectorAll(HL_BLOCKS).forEach(function (el) {
      if (el.closest(HL_SKIP)) return;
      if (el.querySelector(HL_BLOCKS)) return; /* only the innermost block gets a key */
      var owner = el.closest('article[id], section[id]');
      var oid = owner ? owner.id : 'main';
      counts[oid] = (counts[oid] || 0) + 1;
      el.setAttribute('data-hl-key', oid + '#' + counts[oid]);
      blocks.push(el);
    });
    var counts3 = {};
    document.querySelectorAll('span.hl-lead').forEach(function (el) {
      var owner = el.closest('article[id], section[id]');
      var oid = owner ? owner.id : 'main';
      counts3[oid] = (counts3[oid] || 0) + 1;
      el.setAttribute('data-hl-key', 'l:' + oid + '#' + counts3[oid]);
      blocks.push(el);
    });
    var counts2 = {};
    document.querySelectorAll(HL_EXTRA).forEach(function (el) {
      if (el.closest(HL_SKIP)) return;
      if (el.closest(HL_BLOCKS) || el.querySelector(HL_BLOCKS + ', ' + HL_EXTRA)) return; /* innermost, outside text blocks */
      var owner = el.closest('article[id], section[id]');
      var oid = owner ? owner.id : 'main';
      counts2[oid] = (counts2[oid] || 0) + 1;
      el.setAttribute('data-hl-key', 'x:' + oid + '#' + counts2[oid]);
      blocks.push(el);
    });
  }

  /* MathJax typesets the formulas after the script runs: build the blocks and paint only after that */
  function whenTypeset(fn) {
    function ready() {
      var mj = window.MathJax;
      if (mj && mj.startup && mj.startup.promise) mj.startup.promise.then(fn, fn);
      else fn();
    }
    if (document.readyState === 'complete') ready();
    else window.addEventListener('load', ready);
  }

  whenTypeset(function () {
    buildBlocks();
    blocks.forEach(function (b) {
      if (hlStore[b.getAttribute('data-hl-key')]) hlPaint(b);
    });
  });

  function hlMerge(list) {
    var sorted = list.slice().sort(function (a, b) { return a[0] - b[0]; });
    var out = [];
    sorted.forEach(function (iv) {
      var last = out[out.length - 1];
      if (last && iv[0] <= last[1]) last[1] = Math.max(last[1], iv[1]);
      else out.push([iv[0], iv[1]]);
    });
    return out;
  }

  function hlSubtract(list, s, e) {
    var out = [];
    list.forEach(function (iv) {
      if (iv[1] <= s || iv[0] >= e) { out.push(iv); return; }
      if (iv[0] < s) out.push([iv[0], s]);
      if (iv[1] > e) out.push([e, iv[1]]);
    });
    return out;
  }

  /* the selection, if it touches a text block */
  function hlSelection() {
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return null;
    var r = sel.getRangeAt(0);
    var touches = blocks.some(function (b) { return r.intersectsNode(b); });
    return touches ? r : null;
  }

  /* per block: the unit span of the selection inside that block */
  function hlSpans(r) {
    var spans = [];
    blocks.forEach(function (b) {
      if (!r.intersectsNode(b)) return;
      var s = 0, e = hlLength(b);
      if (b.contains(r.startContainer)) s = hlPos(b, r.startContainer, r.startOffset, true);
      if (b.contains(r.endContainer)) e = hlPos(b, r.endContainer, r.endOffset, false);
      if (e > s) spans.push({ block: b, key: b.getAttribute('data-hl-key'), s: s, e: e });
    });
    return spans;
  }

  /* the floating toolbar */
  var bar = document.createElement('div');
  bar.className = 'hl-bar';
  bar.setAttribute('role', 'toolbar');
  bar.setAttribute('aria-label', 'Highlight selected text');
  function hlButton(text, onPick) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    b.addEventListener('mousedown', function (ev) { ev.preventDefault(); }); /* keep the selection */
    b.addEventListener('click', onPick);
    return b;
  }
  var status = document.createElement('span');
  status.className = 'sr-only';
  status.setAttribute('aria-live', 'polite');
  bar.appendChild(hlButton('Highlight', function () { hlAdd(); }));
  document.body.appendChild(bar);
  document.body.appendChild(status); /* outside the toolbar, so screen readers hear it while the toolbar is hidden */

  function hlHide() { bar.classList.remove('is-open'); }

  function hlPlace(r) {
    var rect = r.getBoundingClientRect();
    var x = Math.min(Math.max(rect.left + rect.width / 2, 150), window.innerWidth - 150);
    var y = rect.top > 60 ? rect.top - 48 : rect.bottom + 8;
    bar.style.left = x + 'px';
    bar.style.top = y + 'px';
  }

  function hlAdd() {
    var r = hlSelection();
    if (!r) return;
    var spans = hlSpans(r); /* read every offset before the DOM changes */
    spans.forEach(function (sp) {
      hlStore[sp.key] = hlMerge((hlStore[sp.key] || []).concat([[sp.s, sp.e]]));
      hlPaint(sp.block);
    });
    hlSave();
    status.textContent = 'Highlighted';
    window.getSelection().removeAllRanges();
    hlHide();
  }

  document.addEventListener('selectionchange', function () {
    var r = hlSelection();
    if (!r) { hlHide(); return; }
    hlPlace(r);
    bar.classList.add('is-open');
  });
  /* scrolling keeps the toolbar with the selection; it only hides when the selection is gone */
  window.addEventListener('scroll', function () {
    var r = hlSelection();
    if (!r) { hlHide(); return; }
    hlPlace(r);
    bar.classList.add('is-open');
  }, { passive: true });

  /* click a highlight (text or formula) to remove it: subtract its span from the block's saved list */
  document.addEventListener('click', function (ev) {
    var m = ev.target.closest ? ev.target.closest('mark.hl, .hl-math') : null;
    if (!m) return;
    var block = m.closest('[data-hl-key]');
    if (!block) return;
    var key = block.getAttribute('data-hl-key');
    var s = hlPos(block, m, 0, true);
    var e = s + (m.classList.contains('hl-math') ? 1 : m.textContent.length);
    var list = hlSubtract(hlStore[key] || [], s, e);
    if (list.length) hlStore[key] = list; else delete hlStore[key];
    hlPaint(block);
    hlSave();
    status.textContent = 'Highlight removed';
  });
})();
