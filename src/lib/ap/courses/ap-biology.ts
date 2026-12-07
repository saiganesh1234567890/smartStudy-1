import type { ApCourse } from "../types";

export const course: ApCourse = {
  slug: "ap-biology",
  name: "AP Biology",
  tagline: "From molecules to ecosystems: read the data, design the experiment, explain the life.",
  accent: "green",
  examFormat: [
    "Section I: 60 multiple-choice questions (discrete or in stimulus sets of about 4-5) · 1 hr 30 min · 50% of score",
    "Section II: 6 free-response questions · 1 hr 30 min · 50% of score",
    "FRQ: 2 long questions (9 points each) on interpreting and evaluating experimental results, one involving graphing",
    "FRQ: 4 short questions (4 points each): scientific investigation, conceptual analysis, analysis of a model or visual representation, data analysis",
    "Calculators allowed; AP Biology equations and formulas sheet provided; MCQ taken in the Bluebook app, FRQ handwritten",
  ],
  cedUrl: "https://apcentral.collegeboard.org/courses/ap-biology",
  sources: [
    "https://apcentral.collegeboard.org/courses/ap-biology/course",
    "https://apcentral.collegeboard.org/courses/ap-biology/exam",
    "https://apcentral.collegeboard.org/media/pdf/ap-biology-course-and-exam-description.pdf",
  ],
  units: [
    // ───────────────────────── UNIT 1 ─────────────────────────
    {
      number: 1,
      title: "Chemistry of Life",
      examWeight: "8–11%",
      summary:
        "Water's polarity and the structure of the four classes of biological macromolecules explain how living systems are built and why their shape determines their function.",
      topics: [
        "1.1 Structure of Water and Hydrogen Bonding",
        "1.2 Elements of Life",
        "1.3 Introduction to Macromolecules",
        "1.4 Carbohydrates",
        "1.5 Lipids",
        "1.6 Nucleic Acids",
        "1.7 Proteins",
      ],
      slides: [
        {
          title: "Water: a polar molecule with big consequences",
          points: [
            "Oxygen pulls shared electrons harder than hydrogen does, so water has a partial negative end (O) and partial positive ends (H): it is polar.",
            "Hydrogen bonds form between the δ⁺ H of one water and the δ⁻ O of another; each bond is weak but together they are strong.",
            "Cohesion (water-water) gives surface tension; adhesion (water-other surface) lets water climb narrow tubes such as xylem.",
            "Many hydrogen bonds give water a high specific heat, so it buffers temperature changes. Ice is less dense than liquid water because its hydrogen bonds lock into an open lattice.",
          ],
          terms: [
            { term: "Cohesion", definition: "Attraction between like molecules, such as water to water." },
            { term: "Adhesion", definition: "Attraction between unlike substances, such as water to a cell wall." },
            { term: "Specific heat", definition: "Energy needed to raise the temperature of 1 g of a substance by 1 °C." },
          ],
          check: {
            question: "Which property of water best explains why a lake is slow to heat up on a sunny day?",
            choices: [
              "Water is less dense as a solid than as a liquid",
              "Hydrogen bonds absorb much of the added energy before molecules speed up",
              "Water molecules adhere to the lake bed",
              "Water is a universal nonpolar solvent",
            ],
            answerIndex: 1,
            explanation:
              "Added heat first breaks and reforms many hydrogen bonds, so temperature rises slowly (high specific heat). The other options describe different properties or are false.",
          },
        },
        {
          title: "Elements of life and building blocks",
          points: [
            "Living things are built mostly from C, H, O, N, P, and S; carbon's four bonds let it form chains, rings, and branches.",
            "Carbohydrates, lipids, proteins, and nucleic acids differ in elemental makeup: only proteins (usually) contain S, and nucleic acids and phospholipids contain P.",
            "Nitrogen appears in amino acids and nucleotides; phosphorus is in the backbone of DNA/RNA and in ATP.",
            "Elements are cycled between the environment and organisms, and organisms must acquire them to build molecules.",
          ],
          check: {
            question: "Which pair of elements would be found in a nucleic acid but NOT in a typical carbohydrate?",
            choices: ["Carbon and hydrogen", "Oxygen and carbon", "Nitrogen and phosphorus", "Hydrogen and sulfur"],
            answerIndex: 2,
            explanation:
              "Carbohydrates contain only C, H, and O. Nucleic acids add nitrogen (in bases) and phosphorus (in the phosphate backbone).",
          },
        },
        {
          title: "Macromolecules: polymers from monomers",
          points: [
            "Polymers are built by dehydration synthesis (condensation): a bond forms between monomers and one H₂O is removed.",
            "Hydrolysis uses H₂O to break a bond, splitting a polymer into monomers.",
            "Monomers: monosaccharides (carbohydrates), amino acids (proteins), nucleotides (nucleic acids). Lipids are not true polymers but are built from fatty acids and glycerol.",
            "Directionality matters: nucleic acids run 5′ → 3′, and proteins have an N-terminus and C-terminus.",
          ],
          terms: [
            { term: "Dehydration synthesis", definition: "Reaction joining monomers while removing water." },
            { term: "Hydrolysis", definition: "Reaction breaking a bond by adding water." },
          ],
          check: {
            question: "Forming a peptide bond between two amino acids releases which product?",
            choices: ["H₂O", "CO₂", "O₂", "ATP"],
            answerIndex: 0,
            explanation: "Peptide bond formation is dehydration synthesis, so one water molecule is released.",
          },
        },
        {
          title: "Carbohydrates and lipids",
          points: [
            "Carbohydrates: monosaccharides link by glycosidic bonds. Starch and glycogen store energy (α linkages); cellulose is structural (β linkages) and is not digestible by most animals.",
            "Lipids are mostly nonpolar hydrocarbons, so they are hydrophobic. Triglycerides store energy; saturated fats have no C=C double bonds, unsaturated fats do.",
            "Phospholipids are amphipathic: polar phosphate head, nonpolar fatty-acid tails. In water they form bilayers with tails hidden inside.",
            "Steroids have four fused rings (cholesterol is a membrane component and hormone precursor).",
          ],
          check: {
            question: "Why do phospholipids spontaneously form a bilayer in water?",
            choices: [
              "Tails bond covalently to each other",
              "Heads are nonpolar and avoid water",
              "Hydrophilic heads face water while hydrophobic tails are sheltered inside",
              "Water is removed from between the heads",
            ],
            answerIndex: 2,
            explanation: "Amphipathic molecules orient so polar heads contact water and nonpolar tails cluster away from it.",
          },
        },
        {
          title: "Nucleic acids",
          points: [
            "A nucleotide = 5-carbon sugar + phosphate + nitrogenous base. DNA uses deoxyribose and A, T, G, C; RNA uses ribose and A, U, G, C.",
            "Nucleotides join through phosphodiester bonds, giving a sugar-phosphate backbone with 5′ and 3′ ends.",
            "DNA is a double helix of two antiparallel strands held by hydrogen bonds: A pairs with T (2 bonds), G pairs with C (3 bonds).",
            "Purines (A, G) have two rings; pyrimidines (C, T, U) have one.",
          ],
          example: {
            prompt: "A double-stranded DNA sample is 30% adenine. What percent is guanine?",
            steps: ["A pairs with T, so T = 30%.", "A + T = 60%, leaving 40% for G + C.", "G pairs with C, so G = C = 20%."],
            answer: "20% guanine",
          },
          check: {
            question: "Which feature is found in RNA but not DNA?",
            choices: ["Thymine", "Deoxyribose", "Uracil", "Double helix always"],
            answerIndex: 2,
            explanation: "RNA uses uracil in place of thymine and ribose rather than deoxyribose.",
          },
        },
        {
          title: "Proteins: four levels of structure",
          points: [
            "Primary: the amino acid sequence. Secondary: α helices and β sheets stabilized by backbone hydrogen bonds.",
            "Tertiary: 3-D folding driven by R-group interactions (hydrophobic clustering, hydrogen bonds, ionic bonds, disulfide bridges).",
            "Quaternary: several polypeptides assembled into one functional protein (for example hemoglobin).",
            "Changing the sequence can change folding and function; heat, pH extremes, or chemicals can denature a protein by disrupting non-covalent interactions.",
          ],
          check: {
            question: "A single amino acid substitution changes a protein's function. Which level of structure was changed first?",
            choices: ["Primary", "Secondary", "Tertiary", "Quaternary"],
            answerIndex: 0,
            explanation: "The substitution alters the amino acid sequence (primary structure); effects on higher levels follow from that.",
          },
        },
      ],
      practice: [
        {
          topic: "1.1 Structure of Water and Hydrogen Bonding",
          difficulty: "easy",
          question: "A water strider walks on a pond surface without sinking. Which property is most directly responsible?",
          choices: [
            "Adhesion of water to the insect's legs",
            "Cohesion among water molecules producing surface tension",
            "Water's low specific heat",
            "Ice floating on liquid water",
          ],
          answerIndex: 1,
          explanation: "Hydrogen bonds make water molecules cohere strongly at the surface, producing surface tension that supports light objects.",
        },
        {
          topic: "1.3 Introduction to Macromolecules",
          difficulty: "easy",
          question: "Two glucose molecules are joined into maltose. Which statement best describes the reaction?",
          choices: [
            "Hydrolysis that consumes one water",
            "Oxidation that releases CO₂",
            "Dehydration synthesis that releases one water",
            "Phosphorylation that consumes ATP",
          ],
          answerIndex: 2,
          explanation: "Joining monomers by a glycosidic bond is dehydration synthesis, which removes an H₂O.",
        },
        {
          topic: "1.5 Lipids",
          difficulty: "medium",
          question: "A researcher drops phospholipids into water and observes spherical bilayer vesicles. Which arrangement is found in the bilayer?",
          choices: [
            "Hydrophobic heads face outward toward water",
            "Hydrophilic tails face inward toward each other",
            "Hydrophobic tails face each other in the interior and hydrophilic heads face the water",
            "Heads and tails are randomly mixed",
          ],
          answerIndex: 2,
          explanation: "Amphipathic phospholipids shield nonpolar tails from water in the interior while polar heads contact the aqueous surroundings.",
        },
        {
          topic: "1.6 Nucleic Acids",
          difficulty: "medium",
          passage:
            "A researcher analyzes the base composition of a nucleic acid sample from a virus: adenine 20%, uracil 30%, guanine 25%, cytosine 25%.",
          question: "Which conclusion is best supported by these data?",
          choices: [
            "It is double-stranded DNA because A and G are both present",
            "It is double-stranded RNA because A + G = 45%",
            "It is double-stranded DNA because G equals C",
            "It is single-stranded RNA because it contains uracil and A does not equal U",
          ],
          answerIndex: 3,
          explanation:
            "Uracil occurs only in RNA. In a double-stranded molecule A would equal U (or T); here 20% ≠ 30%, so the molecule is single-stranded.",
        },
        {
          topic: "1.7 Proteins",
          difficulty: "medium",
          passage:
            "An enzyme has a leucine (nonpolar) residue buried in its hydrophobic core. A mutation replaces it with aspartate, which is negatively charged and polar. The mutant enzyme has almost no activity.",
          question: "Which is the most likely explanation?",
          choices: [
            "The mutation changed the DNA backbone of the enzyme",
            "The charged residue disrupts hydrophobic interactions in the core, altering tertiary structure and the active site",
            "Aspartate forms peptide bonds that leucine cannot",
            "The mutant enzyme has a different number of subunits by definition",
          ],
          answerIndex: 1,
          explanation:
            "A charged residue in a nonpolar core is destabilizing, so tertiary folding (and thus active-site shape) is altered, reducing function.",
        },
        {
          topic: "1.7 Proteins",
          difficulty: "hard",
          passage:
            "A purified protein is treated with urea, which disrupts hydrogen bonds and hydrophobic interactions but does not break peptide bonds. Enzyme activity: before urea = 100%; in urea = 3%; after urea is slowly removed = 96%.",
          question: "Which conclusion do these results best support?",
          choices: [
            "Urea destroys the primary structure permanently",
            "Folding into a functional shape is not required for enzyme activity",
            "Peptide bonds are the main force maintaining tertiary structure",
            "The amino acid sequence contains the information needed to refold into the active conformation",
          ],
          answerIndex: 3,
          explanation:
            "Because peptide bonds were intact and function returned when urea was removed, the primary sequence alone directs refolding. Activity loss in urea shows folding is needed for function.",
        },
        {
          topic: "1.1 Structure of Water and Hydrogen Bonding",
          difficulty: "hard",
          passage:
            "Equal masses of water (specific heat 4.18 J/g·°C) and ethanol (2.44 J/g·°C) each absorb 500 J of heat. The ethanol warms by a larger amount than the water.",
          question: "Which statement best explains the difference?",
          choices: [
            "Water has extensive hydrogen bonding, so more energy is absorbed in disrupting bonds per degree of temperature rise",
            "Ethanol has stronger cohesion than water",
            "Water molecules are larger, so they move more slowly",
            "Ethanol molecules cannot absorb thermal energy",
          ],
          answerIndex: 0,
          explanation:
            "More hydrogen bonding in water means a larger share of added energy goes into bond disruption instead of raising molecular motion, giving a smaller temperature rise.",
        },
        {
          topic: "1.4 Carbohydrates",
          difficulty: "hard",
          question:
            "Both starch and cellulose are polymers of glucose, yet humans digest starch but not cellulose. Which statement best explains this?",
          choices: [
            "Cellulose contains amino acids",
            "The different glycosidic linkage orientation gives cellulose a shape that human digestive enzymes cannot bind",
            "Starch is made of fructose, not glucose",
            "Cellulose is a lipid",
          ],
          answerIndex: 1,
          explanation:
            "Starch has α linkages and cellulose has β linkages; enzyme active sites are shape-specific, so human amylase cannot hydrolyze cellulose.",
        },
      ],
    },

    // ───────────────────────── UNIT 2 ─────────────────────────
    {
      number: 2,
      title: "Cells",
      examWeight: "10–13%",
      summary:
        "Cell structure, size limits, and the selectively permeable membrane determine how cells exchange matter, organize reactions, and trace back to ancient prokaryotic ancestors.",
      topics: [
        "2.1 Cell Structure and Function",
        "2.2 Cell Size",
        "2.3 Plasma Membrane",
        "2.4 Membrane Permeability",
        "2.5 Membrane Transport",
        "2.6 Facilitated Diffusion",
        "2.7 Tonicity and Osmoregulation",
        "2.8 Mechanisms of Transport",
        "2.9 Cell Compartmentalization",
        "2.10 Origins of Cell Compartmentalization",
      ],
      slides: [
        {
          title: "Organelles: structure fits function",
          points: [
            "Ribosomes build proteins; rough ER (ribosome-studded) makes secreted and membrane proteins, smooth ER makes lipids and detoxifies.",
            "The Golgi modifies, sorts, and packages proteins into vesicles; lysosomes digest with hydrolytic enzymes at low pH.",
            "Mitochondria and chloroplasts have double membranes and folded inner membranes that increase surface area for energy reactions.",
            "Prokaryotes lack membrane-bound organelles and a nucleus; eukaryotes have both. Cell types with high protein secretion have abundant rough ER and Golgi.",
          ],
          check: {
            question: "Pancreatic cells that secrete large amounts of digestive enzymes would be expected to have extensive:",
            choices: ["Chloroplasts", "Lysosome-free cytoplasm", "Rough ER and Golgi apparatus", "Cell walls"],
            answerIndex: 2,
            explanation: "Secreted proteins are made on rough ER, then modified and packaged by the Golgi.",
          },
        },
        {
          title: "Cell size and surface area-to-volume",
          points: [
            "Materials enter and wastes leave across the plasma membrane (surface area), but the need for them scales with volume.",
            "As a cell grows, volume rises faster than surface area, so SA:V falls and exchange becomes less efficient.",
            "Cells and organelles increase SA:V with folds, microvilli, or by staying small and flat.",
            "This is why large organisms have many small cells and specialized exchange surfaces.",
          ],
          example: {
            prompt: "Compare cubic cells with side 2 µm and side 4 µm. Which has the larger SA:V?",
            steps: [
              "Cube SA = 6s², V = s³.",
              "Side 2: SA = 24, V = 8, SA:V = 3.",
              "Side 4: SA = 96, V = 64, SA:V = 1.5.",
            ],
            answer: "The 2 µm cell has twice the SA:V (3 vs 1.5), so it exchanges materials more efficiently.",
          },
          check: {
            question: "When a spherical cell doubles its radius, its surface area-to-volume ratio:",
            choices: ["Doubles", "Is halved", "Stays the same", "Quadruples"],
            answerIndex: 1,
            explanation: "SA:V for a sphere is 3/r, so doubling r halves the ratio.",
          },
        },
        {
          title: "The plasma membrane and permeability",
          points: [
            "The fluid mosaic model: a phospholipid bilayer with embedded proteins, cholesterol, and carbohydrates.",
            "Small nonpolar molecules (O₂, CO₂) and small uncharged polar molecules (H₂O in small amounts) cross directly; ions and large polar molecules need transport proteins.",
            "Integral proteins span the bilayer (channels, carriers, receptors); peripheral proteins sit on the surface.",
            "Glycoproteins and glycolipids on the outer surface function in cell recognition.",
          ],
          check: {
            question: "Which molecule would cross a phospholipid bilayer most readily without a protein?",
            choices: ["Na⁺", "Glucose", "O₂", "A large protein"],
            answerIndex: 2,
            explanation: "Small nonpolar molecules like O₂ dissolve in the hydrophobic core; ions and large polar molecules cannot.",
          },
        },
        {
          title: "Passive and active transport",
          points: [
            "Passive transport moves substances down their concentration gradient with no cellular energy: simple diffusion, facilitated diffusion (channels or carriers), and osmosis.",
            "Active transport moves substances against a gradient using ATP (for example the Na⁺/K⁺ pump) or coupled to another gradient (secondary active transport).",
            "Facilitated diffusion rates level off when carriers are saturated.",
            "Endocytosis and exocytosis move large particles in bulk via vesicles and require energy.",
          ],
          terms: [
            { term: "Facilitated diffusion", definition: "Passive movement of a substance through a membrane protein down its gradient." },
            { term: "Active transport", definition: "Movement against a gradient using energy." },
          ],
          check: {
            question: "Which observation best indicates active transport of an ion into a cell?",
            choices: [
              "The ion enters until inside and outside concentrations are equal",
              "The ion accumulates inside at a higher concentration than outside, and uptake stops when ATP production is inhibited",
              "The rate of entry rises linearly with concentration forever",
              "The ion enters faster when the temperature is lowered",
            ],
            answerIndex: 1,
            explanation: "Accumulation against a gradient that depends on ATP indicates active transport.",
          },
        },
        {
          title: "Osmosis, tonicity, and water potential",
          points: [
            "Water moves from higher to lower water potential (Ψ). Ψ = Ψs + Ψp; pure water at open atmosphere has Ψ = 0.",
            "Solute potential Ψs = −iCRT (i = ionization constant, C = molarity, R = 0.0831 L·bar/mol·K, T = Kelvin). More solute → more negative Ψs.",
            "Animal cells in hypotonic solution swell and may lyse; in hypertonic solution they shrink. Plant cells become turgid in hypotonic solutions (positive Ψp) and plasmolyze in hypertonic ones.",
            "Contractile vacuoles and kidneys are examples of osmoregulation.",
          ],
          example: {
            prompt: "Find Ψs of a 0.4 M sucrose solution at 25 °C (i = 1).",
            steps: ["T = 25 + 273 = 298 K.", "Ψs = −iCRT = −(1)(0.4)(0.0831)(298).", "0.0831 × 298 = 24.76; × 0.4 = 9.91."],
            answer: "Ψs ≈ −9.9 bars",
          },
          check: {
            question: "A plant cell (Ψ = −5 bars) is placed in a solution with Ψ = −2 bars. Water will:",
            choices: ["Leave the cell", "Enter the cell", "Not move", "Move only if ATP is supplied"],
            answerIndex: 1,
            explanation: "Water moves toward lower (more negative) Ψ, so it moves into the cell at −5 bars.",
          },
        },
        {
          title: "Compartmentalization and the origin of organelles",
          points: [
            "Membrane-bound compartments isolate reactions, maintain different conditions (such as low pH in lysosomes), and increase efficiency.",
            "Endosymbiotic theory: mitochondria and chloroplasts descended from prokaryotes engulfed by an ancestral cell.",
            "Evidence: double membranes, their own circular DNA, ribosomes similar to bacterial ones, and reproduction by binary fission-like division.",
            "The nuclear envelope and endomembrane system likely arose from infolding of the plasma membrane.",
          ],
          check: {
            question: "Which observation best supports the endosymbiotic origin of mitochondria?",
            choices: [
              "They are found in all prokaryotes",
              "They contain their own circular DNA and bacteria-like ribosomes",
              "They are located next to the nucleus",
              "They have a single membrane with no proteins",
            ],
            answerIndex: 1,
            explanation: "Circular DNA and bacteria-like ribosomes are traits of prokaryotes, consistent with a bacterial ancestry.",
          },
        },
      ],
      practice: [
        {
          topic: "2.1 Cell Structure and Function",
          difficulty: "easy",
          question: "Which cell type would be expected to contain the greatest number of mitochondria?",
          choices: ["Skin cell in the outer dead layer", "Fat-storage cell", "Actively contracting cardiac muscle cell", "Red blood cell"],
          answerIndex: 2,
          explanation: "Cardiac muscle needs large amounts of ATP; mature red blood cells in mammals lack mitochondria.",
        },
        {
          topic: "2.2 Cell Size",
          difficulty: "easy",
          question: "A cubic cell has sides of 1 cm; another has sides of 3 cm. Which statement is correct?",
          choices: [
            "The 1 cm cell has the larger SA:V (6 vs 2), so exchange is more efficient",
            "The 3 cm cell has the larger SA:V",
            "Both have the same SA:V",
            "SA:V does not affect exchange",
          ],
          answerIndex: 0,
          explanation: "1 cm: SA 6, V 1, ratio 6. 3 cm: SA 54, V 27, ratio 2. Smaller cells have higher SA:V.",
        },
        {
          topic: "2.6 Facilitated Diffusion",
          difficulty: "medium",
          passage:
            "Glucose uptake into red blood cells is measured at increasing external glucose concentrations. Uptake rises steeply at low concentrations and then levels off at a maximum. Cells given ATP inhibitors show the same uptake.",
          question: "What best explains the plateau and the ATP-inhibitor result?",
          choices: [
            "Facilitated diffusion: carrier proteins become saturated, and no ATP is needed",
            "Active transport: ATP is made faster than it is used",
            "Simple diffusion: glucose dissolves in the bilayer",
            "Endocytosis: vesicles fill with glucose",
          ],
          answerIndex: 0,
          explanation: "A limited number of carriers saturates (plateau), and the lack of ATP dependence indicates passive, facilitated transport.",
        },
        {
          topic: "2.5 Membrane Transport",
          difficulty: "medium",
          passage:
            "Root cells are bathed in a solution containing 5 mM K⁺; the cells contain 100 mM K⁺. When cyanide (which blocks ATP production) is added, K⁺ uptake falls to near zero.",
          question: "Which process is mainly responsible for K⁺ uptake?",
          choices: ["Simple diffusion", "Active transport", "Osmosis", "Facilitated diffusion"],
          answerIndex: 1,
          explanation: "K⁺ is moved against its gradient and depends on ATP, which is active transport.",
        },
        {
          topic: "2.7 Tonicity and Osmoregulation",
          difficulty: "medium",
          question:
            "What is the solute potential of a 0.3 M sucrose solution at 27 °C? (i = 1; R = 0.0831 L·bar/mol·K)",
          choices: ["+7.5 bars", "−0.75 bars", "−24.9 bars", "−7.5 bars"],
          answerIndex: 3,
          explanation: "Ψs = −iCRT = −(1)(0.3)(0.0831)(300) = −7.48 ≈ −7.5 bars. T must be in kelvin, and Ψs is negative.",
        },
        {
          topic: "2.7 Tonicity and Osmoregulation",
          difficulty: "hard",
          passage:
            "Potato cores of equal initial mass were soaked in sucrose solutions. Percent change in mass: 0.0 M: +18%; 0.2 M: +6%; 0.4 M: −5%; 0.6 M: −14%.",
          question:
            "Assuming a linear relationship between 0.2 M and 0.4 M, which concentration best estimates the solute concentration of the potato cells (no net change in mass)?",
          choices: ["0.15 M", "0.20 M", "0.31 M", "0.45 M"],
          answerIndex: 2,
          explanation:
            "Mass change goes from +6 to −5 (11 percentage points) over 0.2 M. Zero is reached 6/11 of the way: 0.2 + 0.2 × (6/11) ≈ 0.31 M.",
        },
        {
          topic: "2.9 Cell Compartmentalization",
          difficulty: "medium",
          question: "What is a key advantage of housing hydrolytic enzymes inside lysosomes?",
          choices: [
            "It makes the enzymes more hydrophobic",
            "It allows the cell to avoid using ATP",
            "Digestive reactions occur at low pH and are kept separate from the rest of the cell",
            "It converts the enzymes into structural proteins",
          ],
          answerIndex: 2,
          explanation: "Compartmentalization isolates potentially destructive reactions and allows optimal conditions (acidic pH) without harming the cytosol.",
        },
        {
          topic: "2.10 Origins of Cell Compartmentalization",
          difficulty: "hard",
          question: "Which observation provides the strongest evidence that chloroplasts arose from a photosynthetic bacterium?",
          choices: [
            "Chloroplasts are found only in animal cells",
            "Chloroplasts are the same size as the nucleus",
            "Chloroplasts contain chlorophyll",
            "Chloroplasts contain circular DNA and ribosomes whose rRNA sequences are most similar to those of cyanobacteria",
          ],
          answerIndex: 3,
          explanation: "Genetic similarity to cyanobacteria and prokaryotic genome organization directly support descent from a bacterium; chlorophyll alone does not.",
        },
      ],
    },

    // ───────────────────────── UNIT 3 ─────────────────────────
    {
      number: 3,
      title: "Cellular Energetics",
      examWeight: "12–16%",
      summary:
        "Enzymes speed up the reactions that let cells capture energy in photosynthesis and release it through cellular respiration, linked by ATP and electron carriers.",
      topics: [
        "3.1 Enzymes",
        "3.2 Environmental Impacts on Enzyme Function",
        "3.3 Cellular Energy",
        "3.4 Photosynthesis",
        "3.5 Cellular Respiration",
      ],
      slides: [
        {
          title: "Enzymes lower activation energy",
          points: [
            "Enzymes are biological catalysts (usually proteins) that lower the activation energy of a reaction without being consumed.",
            "Substrates bind at the active site; induced fit tightens binding and stabilizes the transition state. Enzymes do not change ΔG or the equilibrium.",
            "Competitive inhibitors bind the active site (can be overcome with more substrate); noncompetitive/allosteric inhibitors bind elsewhere and change enzyme shape (Vmax falls).",
            "Rate rises with substrate concentration until enzymes are saturated.",
          ],
          terms: [
            { term: "Activation energy", definition: "Energy needed to reach the transition state of a reaction." },
            { term: "Allosteric regulation", definition: "Binding at a site other than the active site changes enzyme activity." },
          ],
          check: {
            question: "A competitive inhibitor's effect is reduced by:",
            choices: ["Lowering substrate concentration", "Raising substrate concentration", "Adding more inhibitor", "Lowering enzyme concentration"],
            answerIndex: 1,
            explanation: "Substrate competes with the inhibitor for the active site, so a high substrate concentration overcomes inhibition.",
          },
        },
        {
          title: "Temperature, pH, and enzyme activity",
          points: [
            "Each enzyme has an optimum temperature and pH where activity is highest.",
            "Below the optimum, rates are low due to less molecular motion; above it, hydrogen and ionic bonds break and the enzyme denatures.",
            "Extreme pH changes ionization of R groups and alters the active site shape; pepsin works at pH ~2, trypsin near pH 8.",
            "Experiments: change one variable, keep others constant, and measure the rate of product formation or substrate use.",
          ],
          check: {
            question: "An enzyme's activity falls to near zero at 80 °C and does not return when cooled. The most likely reason is:",
            choices: [
              "Substrate was used up",
              "Cooling reduces activation energy",
              "The enzyme denatured irreversibly, changing the active site",
              "The product was inhibitory",
            ],
            answerIndex: 2,
            explanation: "Heat disrupts non-covalent bonds that maintain shape; if refolding does not occur, activity is lost permanently.",
          },
        },
        {
          title: "Energy, ATP, and free energy",
          points: [
            "Living systems follow the laws of thermodynamics and need a constant input of energy because energy is lost as heat.",
            "ΔG < 0 reactions are exergonic (spontaneous); ΔG > 0 reactions are endergonic and need energy input.",
            "ATP hydrolysis (ΔG ≈ −30 kJ/mol) is coupled to endergonic reactions; the net ΔG of a coupled pair must be negative.",
            "Energy flows in (from sunlight or chemicals) and is stored in organic molecules and ATP.",
          ],
          example: {
            prompt: "A reaction has ΔG = +7 kJ/mol. It is coupled to ATP hydrolysis with ΔG = −30 kJ/mol. Is the coupled process spontaneous?",
            steps: ["Add the free-energy changes: +7 + (−30).", "Net ΔG = −23 kJ/mol."],
            answer: "Yes, ΔG = −23 kJ/mol < 0, so the coupled reaction is spontaneous.",
          },
          check: {
            question: "Which statement about ΔG is correct?",
            choices: [
              "A reaction with ΔG > 0 releases energy",
              "Enzymes make ΔG more negative",
              "ΔG < 0 indicates an exergonic reaction",
              "ATP hydrolysis has a positive ΔG",
            ],
            answerIndex: 2,
            explanation: "Negative ΔG means the products have less free energy than the reactants; exergonic.",
          },
        },
        {
          title: "Photosynthesis",
          points: [
            "Light reactions (thylakoid membranes): photosystems absorb light, split H₂O (releasing O₂ and H⁺), pass electrons along a chain, pump H⁺, and make ATP (chemiosmosis) and NADPH.",
            "Calvin cycle (stroma): rubisco fixes CO₂ onto RuBP; ATP and NADPH reduce the product to G3P, which builds glucose and other organics.",
            "O₂ released in photosynthesis comes from water, not CO₂.",
            "Overall: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂. Limiting factors include light, CO₂, and temperature.",
          ],
          check: {
            question: "If a plant is moved into darkness, the Calvin cycle soon stops mainly because:",
            choices: [
              "Rubisco is destroyed",
              "ATP and NADPH from the light reactions are no longer supplied",
              "CO₂ cannot dissolve in the dark",
              "Water is no longer available",
            ],
            answerIndex: 1,
            explanation: "The Calvin cycle depends on ATP and NADPH produced by the light reactions.",
          },
        },
        {
          title: "Cellular respiration",
          points: [
            "Glycolysis (cytosol): glucose → 2 pyruvate, net 2 ATP and 2 NADH; no O₂ required.",
            "Pyruvate oxidation and the Krebs cycle (mitochondrial matrix) release CO₂ and make NADH, FADH₂, and a little ATP.",
            "The electron transport chain (inner mitochondrial membrane) uses NADH/FADH₂ to pump H⁺; O₂ is the final electron acceptor forming H₂O; ATP synthase uses the H⁺ gradient to make most ATP (~26–28 of ~30–32).",
            "Without O₂, fermentation regenerates NAD⁺ so glycolysis can continue (lactic acid in muscle, ethanol + CO₂ in yeast) but yields only 2 ATP per glucose.",
          ],
          check: {
            question: "A poison blocks the electron transport chain. Which result is most expected?",
            choices: [
              "The H⁺ gradient across the inner membrane collapses and ATP synthesis by ATP synthase falls sharply",
              "Glycolysis produces more ATP than before",
              "O₂ consumption increases",
              "CO₂ is no longer produced in any pathway",
            ],
            answerIndex: 0,
            explanation: "Without electron flow, protons are no longer pumped and ATP synthase loses its driving force; O₂ use falls.",
          },
        },
      ],
      practice: [
        {
          topic: "3.1 Enzymes",
          difficulty: "easy",
          question: "How do enzymes speed up reactions?",
          choices: [
            "By increasing the free energy of the products",
            "By lowering the activation energy",
            "By being consumed in the reaction",
            "By making ΔG more negative",
          ],
          answerIndex: 1,
          explanation: "Enzymes lower activation energy but do not change ΔG or get used up.",
        },
        {
          topic: "3.2 Environmental Impacts on Enzyme Function",
          difficulty: "medium",
          passage:
            "Relative activity of an enzyme at different pH values: pH 2 = 5%; pH 4 = 30%; pH 6 = 90%; pH 8 = 40%; pH 10 = 2%.",
          question: "Which is the best interpretation of these data?",
          choices: [
            "The enzyme's optimum is near pH 6 and activity drops at extremes because shape changes alter the active site",
            "The enzyme works best in strongly acidic conditions",
            "pH has no effect on this enzyme",
            "The enzyme is competitively inhibited at pH 10",
          ],
          answerIndex: 0,
          explanation: "Activity peaks near pH 6 and falls on either side, consistent with pH-dependent changes to ionization and structure.",
        },
        {
          topic: "3.1 Enzymes",
          difficulty: "medium",
          passage:
            "Reaction rates of an enzyme were measured at several substrate concentrations with and without an inhibitor. At low substrate concentration the inhibitor lowers the rate a lot. At very high substrate concentration, rates with and without the inhibitor are nearly identical.",
          question: "What type of inhibitor is most likely?",
          choices: ["Noncompetitive", "Irreversible denaturing agent", "Competitive", "A coenzyme"],
          answerIndex: 2,
          explanation: "High substrate overcomes the inhibition and Vmax is unchanged, which is characteristic of competitive inhibition.",
        },
        {
          topic: "3.3 Cellular Energy",
          difficulty: "medium",
          question:
            "Reaction X has ΔG = +12 kJ/mol. ATP hydrolysis has ΔG = −30 kJ/mol. If the two are coupled, what is the net ΔG?",
          choices: ["+42 kJ/mol", "+18 kJ/mol", "−42 kJ/mol", "−18 kJ/mol"],
          answerIndex: 3,
          explanation: "Net ΔG = +12 + (−30) = −18 kJ/mol; the coupled process is spontaneous.",
        },
        {
          topic: "3.4 Photosynthesis",
          difficulty: "medium",
          passage:
            "Algae were supplied with water containing the heavy oxygen isotope ¹⁸O and CO₂ containing normal ¹⁶O. The O₂ gas released was analyzed.",
          question: "Which result would be expected, and what does it show?",
          choices: [
            "Labeled O₂ is released; O₂ comes from water",
            "No labeled O₂; O₂ comes from CO₂",
            "Labeled O₂ in glucose only; O₂ comes from glucose",
            "Labeled O₂ is released; O₂ comes from CO₂",
          ],
          answerIndex: 0,
          explanation: "Photolysis of water in the light reactions releases O₂, so the released oxygen would carry the ¹⁸O label.",
        },
        {
          topic: "3.5 Cellular Respiration",
          difficulty: "easy",
          question: "What is the net yield of glycolysis from one glucose molecule?",
          choices: [
            "2 pyruvate, 2 net ATP, 2 NADH",
            "6 CO₂, 4 ATP, 2 FADH₂",
            "1 pyruvate, 36 ATP",
            "2 lactate, 32 ATP, 2 O₂",
          ],
          answerIndex: 0,
          explanation: "Glycolysis in the cytosol produces 2 pyruvate, a net gain of 2 ATP, and 2 NADH per glucose.",
        },
        {
          topic: "3.5 Cellular Respiration",
          difficulty: "hard",
          passage:
            "Isolated mitochondria are given pyruvate and ADP. Oxygen consumption is high. When cyanide (blocks the final electron transfer to O₂) is added, O₂ consumption stops and ATP production by the mitochondria drops to near zero. Adding a chemical that makes the inner membrane leaky to H⁺ (but not cyanide) causes high O₂ consumption but low ATP production.",
          question: "Which conclusion is best supported?",
          choices: [
            "ATP production by the mitochondria does not depend on O₂",
            "ATP synthesis depends on a proton gradient across the inner membrane established by electron transport",
            "Leaky membranes increase ATP production",
            "Cyanide acts by increasing the proton gradient",
          ],
          answerIndex: 1,
          explanation:
            "Without electron flow (cyanide) there is no ATP; with a leaky membrane, electron flow continues (O₂ use high) but the gradient is dissipated, so ATP synthesis is low.",
        },
        {
          topic: "3.4 Photosynthesis",
          difficulty: "hard",
          question:
            "In the light reactions, which sequence correctly shows the origin of electrons and their final fate?",
          choices: [
            "From NADPH to water to O₂",
            "From CO₂ to chlorophyll to ATP",
            "From glucose to NADPH to the Calvin cycle",
            "From water to photosystem II, through the chain, to photosystem I, and finally to NADP⁺",
          ],
          answerIndex: 3,
          explanation: "Water is split to supply electrons to PSII; electrons pass through the chain and PSI and reduce NADP⁺ to NADPH.",
        },
      ],
    },

    // ───────────────────────── UNIT 4 ─────────────────────────
    {
      number: 4,
      title: "Cell Communication and Cell Cycle",
      examWeight: "10–15%",
      summary:
        "Cells detect and respond to signals through receptor-mediated pathways and feedback, and the cell cycle is tightly regulated so that cells divide only when appropriate.",
      topics: [
        "4.1 Cell Communication",
        "4.2 Introduction to Signal Transduction",
        "4.3 Signal Transduction Pathways",
        "4.4 Feedback",
        "4.5 Cell Cycle",
        "4.6 Regulation of Cell Cycle",
      ],
      slides: [
        {
          title: "Modes of cell communication",
          points: [
            "Direct contact: gap junctions (animals) and plasmodesmata (plants), plus cell-surface recognition.",
            "Local signaling: autocrine (same cell), paracrine (neighbors, such as neurotransmitters at a synapse).",
            "Long-distance signaling: endocrine hormones carried in the blood.",
            "Cell communication is found even in bacteria (quorum sensing) and yeast mating signals, suggesting ancient evolutionary origins.",
          ],
          check: {
            question: "A hormone secreted by a gland, carried in the blood, and acting on distant target cells is an example of:",
            choices: ["Autocrine signaling", "Paracrine signaling", "Endocrine signaling", "Direct contact"],
            answerIndex: 2,
            explanation: "Endocrine signals travel through the bloodstream to distant targets.",
          },
        },
        {
          title: "Signal transduction: receptor to response",
          points: [
            "Three stages: reception (ligand binds receptor), transduction (relay inside the cell), and response (change in gene expression, enzyme activity, or cell behavior).",
            "Hydrophilic ligands (peptide hormones) bind cell-surface receptors; small hydrophobic ligands (steroid hormones) cross the membrane and bind intracellular receptors that act as transcription factors.",
            "Second messengers such as cAMP and Ca²⁺ spread the signal quickly.",
            "Receptors are specific: only cells with the matching receptor respond.",
          ],
          check: {
            question: "Which signal most likely binds a receptor inside the cell?",
            choices: ["Insulin", "Epinephrine", "Estrogen", "A neurotransmitter such as GABA"],
            answerIndex: 2,
            explanation: "Estrogen is a steroid, a hydrophobic molecule that can pass through the plasma membrane to reach intracellular receptors.",
          },
        },
        {
          title: "Transduction pathways and amplification",
          points: [
            "Many pathways use protein kinases that phosphorylate the next protein in a cascade; phosphatases remove the phosphate to turn the signal off.",
            "Each step can activate many molecules, so one signal molecule can create a large response (amplification).",
            "A mutated receptor or kinase can be stuck on or off, causing responses without the signal or no response despite the signal.",
            "Different cells can respond differently to the same signal because they have different downstream proteins.",
          ],
          check: {
            question: "A mutation prevents a kinase in a cascade from phosphorylating its target. When the ligand is present, the cell will most likely:",
            choices: [
              "Show an amplified response",
              "Have a reduced or absent response",
              "Respond even without the ligand",
              "Produce more receptors",
            ],
            answerIndex: 1,
            explanation: "A broken relay step blocks the signal from reaching the response.",
          },
        },
        {
          title: "Feedback",
          points: [
            "Negative feedback reverses a change and keeps a variable near a set point: insulin lowers blood glucose, which reduces further insulin release.",
            "Positive feedback amplifies a change and moves the system away from the starting point: oxytocin and uterine contractions during labor; fruit ripening with ethylene.",
            "Homeostasis relies mostly on negative feedback; positive feedback usually drives a process to completion.",
            "Disruption of feedback (for example, receptor defects) can cause disease.",
          ],
          check: {
            question: "Increasing uterine contraction stimulates more oxytocin release, which causes stronger contractions. This is:",
            choices: ["Negative feedback", "Positive feedback", "Homeostasis at a set point", "Competitive inhibition"],
            answerIndex: 1,
            explanation: "The output amplifies the stimulus, so this is positive feedback.",
          },
        },
        {
          title: "The cell cycle",
          points: [
            "Interphase (G₁, S, G₂): cell grows, DNA is replicated in S; mitosis (prophase, metaphase, anaphase, telophase) then cytokinesis produce two genetically identical daughter cells.",
            "Metaphase: chromosomes line up at the equator; anaphase: sister chromatids separate toward opposite poles.",
            "Cells that do not divide stay in G₀.",
            "Counting cells in each stage estimates the time spent there: fraction of cells × total cycle time.",
          ],
          example: {
            prompt:
              "In 200 counted cells, 30 are in mitosis. The cell cycle lasts 24 h. How long does mitosis last?",
            steps: ["Fraction in mitosis = 30/200 = 0.15.", "Time = 0.15 × 24 h = 3.6 h."],
            answer: "About 3.6 hours",
          },
          check: {
            question: "During which phase do sister chromatids separate?",
            choices: ["Prophase", "Metaphase", "Anaphase", "S phase"],
            answerIndex: 2,
            explanation: "Anaphase begins when the sister chromatids are pulled apart.",
          },
        },
        {
          title: "Regulation of the cell cycle",
          points: [
            "Cyclins and cyclin-dependent kinases (CDKs) drive transitions; checkpoints at G₁/S, G₂/M, and the spindle (M) checkpoint confirm that conditions are right.",
            "p53 and other tumor suppressors halt the cycle or trigger apoptosis if DNA is damaged.",
            "Proto-oncogenes promote growth; mutations can turn them into oncogenes. Loss of tumor suppressors removes the brakes. Cancer arises from accumulated mutations.",
            "Apoptosis (programmed cell death) removes damaged or unneeded cells.",
          ],
          check: {
            question: "A cell has a nonfunctional p53 protein and sustains DNA damage. Which outcome is most likely?",
            choices: [
              "The cell arrests permanently at metaphase",
              "The cell divides despite the damage, passing on mutations",
              "The cell repairs all damage automatically",
              "The cell skips S phase",
            ],
            answerIndex: 1,
            explanation: "p53 normally stops the cycle for repair or triggers apoptosis; without it, damaged cells keep dividing.",
          },
        },
      ],
      practice: [
        {
          topic: "4.1 Cell Communication",
          difficulty: "easy",
          question: "Which structure allows direct communication between adjacent plant cells?",
          choices: ["Gap junction", "Plasmodesmata", "Desmosome", "Tight junction"],
          answerIndex: 1,
          explanation: "Plasmodesmata are channels through plant cell walls linking cytoplasm; gap junctions play that role in animals.",
        },
        {
          topic: "4.4 Feedback",
          difficulty: "easy",
          question: "After a meal, blood glucose rises, insulin is secreted, and glucose levels return toward normal. This is an example of:",
          choices: ["Positive feedback", "Negative feedback", "Signal amplification only", "Apoptosis"],
          answerIndex: 1,
          explanation: "The response counteracts the change, restoring the set point: negative feedback.",
        },
        {
          topic: "4.2 Introduction to Signal Transduction",
          difficulty: "medium",
          passage:
            "Cells in a culture dish are exposed to hormone H. Cells with the receptor for H show a response. Cells without the receptor do not. When H is chemically attached to large beads that cannot enter cells, receptor-containing cells still respond.",
          question: "What can be concluded about the receptor for H?",
          choices: [
            "It is located inside the nucleus",
            "It is on the cell surface",
            "It is not required for the response",
            "H must enter the cell to cause any response",
          ],
          answerIndex: 1,
          explanation: "Beads that cannot enter the cell still trigger a response, so the receptor must be on the cell surface.",
        },
        {
          topic: "4.3 Signal Transduction Pathways",
          difficulty: "medium",
          question: "A mutation causes a receptor to be active even without its ligand. Which result would most likely follow?",
          choices: [
            "No downstream signal at any time",
            "Continuous downstream signaling and response",
            "Increased degradation of the ligand",
            "The signal can only be amplified once",
          ],
          answerIndex: 1,
          explanation: "A constitutively active receptor keeps the pathway on regardless of ligand.",
        },
        {
          topic: "4.5 Cell Cycle",
          difficulty: "medium",
          passage:
            "A sample of 200 actively dividing cells is examined: interphase = 170, prophase = 12, metaphase = 6, anaphase = 4, telophase = 8. The cell cycle takes 24 hours.",
          question: "Approximately how long does the mitotic (M) phase last?",
          choices: ["1.2 h", "3.6 h", "4.8 h", "20.4 h"],
          answerIndex: 1,
          explanation: "Mitotic cells = 12 + 6 + 4 + 8 = 30; 30/200 = 0.15; 0.15 × 24 h = 3.6 h.",
        },
        {
          topic: "4.6 Regulation of Cell Cycle",
          difficulty: "hard",
          passage:
            "Cytoplasm from a cell in M phase is injected into a G₂-phase cell, which enters mitosis early. Cytoplasm from a G₁ cell injected into a G₂ cell has no effect.",
          question: "What is the best conclusion?",
          choices: [
            "The nucleus alone controls entry into mitosis",
            "G₁ cytoplasm inhibits mitosis",
            "M-phase cytoplasm contains a factor that triggers mitosis",
            "Mitosis begins only after DNA replication is repeated",
          ],
          answerIndex: 2,
          explanation: "Only M-phase cytoplasm induced mitosis, so it contains a cytoplasmic trigger (such as a cyclin-CDK complex).",
        },
        {
          topic: "4.6 Regulation of Cell Cycle",
          difficulty: "hard",
          question:
            "Which mutation would be most likely to contribute to uncontrolled cell division?",
          choices: [
            "Loss-of-function in a gene that encodes a DNA-damage checkpoint protein",
            "Loss-of-function in a gene that encodes a growth-factor-activated oncogene",
            "A mutation that disables the cell's ribosomes",
            "A mutation that prevents apoptosis from occurring in a mitochondrion-free cell",
          ],
          answerIndex: 0,
          explanation: "Losing checkpoint/tumor-suppressor function removes a brake on division. Loss of an oncogene would reduce, not increase, proliferation.",
        },
        {
          topic: "4.4 Feedback",
          difficulty: "hard",
          passage:
            "A signaling pathway produces product P, which binds and inhibits the first enzyme in the pathway. A mutation prevents P from binding that enzyme.",
          question: "What is the most likely consequence?",
          choices: [
            "P levels will stay at a stable set point",
            "P levels will rise excessively because negative feedback is lost",
            "The pathway will shut down",
            "The enzyme will become competitively inhibited",
          ],
          answerIndex: 1,
          explanation: "Feedback inhibition normally limits P. Without it, the pathway continues producing P.",
        },
      ],
    },

    // ───────────────────────── UNIT 5 ─────────────────────────
    {
      number: 5,
      title: "Heredity",
      examWeight: "8–11%",
      summary:
        "Meiosis and fertilization generate genetic variation, and patterns of inheritance (Mendelian and non-Mendelian) can be predicted with probability and tested with statistics.",
      topics: [
        "5.1 Meiosis",
        "5.2 Meiosis and Genetic Diversity",
        "5.3 Mendelian Genetics",
        "5.4 Non-Mendelian Genetics",
        "5.5 Environmental Effects on Phenotype",
      ],
      slides: [
        {
          title: "Meiosis: halving the chromosome number",
          points: [
            "Meiosis consists of one round of DNA replication followed by two divisions (meiosis I and II), producing four genetically different haploid cells from one diploid cell.",
            "Meiosis I separates homologous chromosomes (reduction division); meiosis II separates sister chromatids (like mitosis).",
            "Fertilization restores the diploid number.",
            "Mitosis makes two identical diploid cells; meiosis makes four unique haploid cells.",
          ],
          check: {
            question: "Which event reduces the chromosome number from diploid to haploid?",
            choices: [
              "Separation of sister chromatids in anaphase II",
              "Separation of homologous chromosomes in anaphase I",
              "DNA replication in S phase",
              "Cytokinesis after mitosis",
            ],
            answerIndex: 1,
            explanation: "Homologs separate in anaphase I, so each daughter cell receives only one chromosome of each pair.",
          },
        },
        {
          title: "Sources of genetic diversity",
          points: [
            "Crossing over in prophase I swaps segments between homologous chromosomes, producing recombinant chromatids.",
            "Independent assortment of homologous pairs in metaphase I gives 2ⁿ possible gamete combinations (n = haploid number), not counting crossing over.",
            "Random fertilization further multiplies diversity.",
            "Nondisjunction (failure to separate) produces gametes with extra or missing chromosomes, such as trisomy 21.",
          ],
          example: {
            prompt: "How many different chromosome combinations are possible in gametes from an organism with 2n = 8 (ignoring crossing over)?",
            steps: ["n = 4.", "Combinations = 2ⁿ = 2⁴ = 16."],
            answer: "16",
          },
          check: {
            question: "Nondisjunction of one chromosome pair in meiosis I results in gametes that are:",
            choices: [
              "All normal",
              "Two normal and two abnormal",
              "All four abnormal (two with n+1 and two with n−1)",
              "Diploid for all chromosomes",
            ],
            answerIndex: 2,
            explanation: "If the homologs fail to separate in meiosis I, all four resulting gametes have an abnormal number for that chromosome.",
          },
        },
        {
          title: "Mendelian genetics and probability",
          points: [
            "Law of segregation: two alleles for a gene separate into different gametes. Law of independent assortment: genes on different chromosomes assort independently.",
            "Genotype (alleles) differs from phenotype (observable trait); dominant alleles mask recessive ones in heterozygotes.",
            "Probabilities: multiplication rule for independent events (and), addition rule for alternatives (or).",
            "A test cross (unknown × homozygous recessive) reveals the unknown genotype.",
          ],
          example: {
            prompt: "In AaBb × AaBb, what is the probability of an aaBb offspring?",
            steps: ["P(aa) from Aa × Aa = 1/4.", "P(Bb) from Bb × Bb = 1/2.", "Multiply: 1/4 × 1/2 = 1/8."],
            answer: "1/8",
          },
          check: {
            question: "Aa × Aa. What is the probability that three children in a row all have the aa genotype?",
            choices: ["1/4", "1/12", "1/64", "3/4"],
            answerIndex: 2,
            explanation: "(1/4)³ = 1/64 by the multiplication rule.",
          },
        },
        {
          title: "Chi-square tests",
          points: [
            "χ² = Σ (observed − expected)² / expected compares observed counts to those predicted by a null hypothesis.",
            "Degrees of freedom = number of categories − 1. Compare χ² to the critical value (at p = 0.05: df 1 = 3.84, df 2 = 5.99, df 3 = 7.81).",
            "If χ² < critical value, fail to reject the null (differences can be due to chance). If χ² > critical value, reject the null.",
            "Failing to reject does not prove the hypothesis; it means the data are consistent with it.",
          ],
          example: {
            prompt: "A cross predicted 3:1 purple:white. Of 100 offspring, 78 are purple and 22 are white. Test the 3:1 hypothesis.",
            steps: [
              "Expected: 75 purple and 25 white.",
              "χ² = (78−75)²/75 + (22−25)²/25 = 9/75 + 9/25 = 0.12 + 0.36 = 0.48.",
              "df = 1; critical value 3.84; 0.48 < 3.84.",
            ],
            answer: "Fail to reject the null; the data are consistent with a 3:1 ratio.",
          },
          check: {
            question: "A χ² value of 6.2 with 2 degrees of freedom (critical value 5.99 at p = 0.05) means:",
            choices: [
              "Fail to reject the null hypothesis",
              "Reject the null hypothesis",
              "The null hypothesis is proven true",
              "The sample size is too large",
            ],
            answerIndex: 1,
            explanation: "6.2 > 5.99, so the deviation is unlikely to be due to chance alone; reject the null.",
          },
        },
        {
          title: "Non-Mendelian inheritance",
          points: [
            "Incomplete dominance (blended phenotype), codominance (both alleles expressed, as in AB blood), and multiple alleles.",
            "Sex-linked traits: genes on the X chromosome show different male and female patterns because males (XY) have one X allele.",
            "Linked genes on the same chromosome are inherited together more often than expected; recombination frequency (%) indicates map distance (1% = 1 map unit).",
            "Polygenic traits show continuous variation; mitochondrial and chloroplast genes are inherited maternally in many organisms.",
          ],
          example: {
            prompt:
              "A test cross of a dihybrid gives 420 + 380 parental-type and 100 + 100 recombinant offspring. What is the distance between the genes?",
            steps: ["Total = 800 + 200 = 1000.", "Recombination frequency = 200/1000 = 20%."],
            answer: "20 map units",
          },
          check: {
            question: "A red-eyed heterozygous female fruit fly (XᴿXʳ) is crossed with a white-eyed male (XʳY). What fraction of the sons are white-eyed?",
            choices: ["0", "1/4", "1/2", "All"],
            answerIndex: 2,
            explanation: "Sons get the mother's X; half receive Xʳ (white) and half Xᴿ (red).",
          },
        },
        {
          title: "Environment and phenotype",
          points: [
            "Phenotype depends on genotype and environment: temperature, nutrition, light, and chemicals can alter gene expression.",
            "Examples: hydrangea flower color varies with soil pH; Himalayan rabbit fur color depends on temperature; human height depends on genes and nutrition.",
            "Genetically identical organisms (clones, identical twins) can differ because of environment and epigenetic effects.",
            "Norm of reaction: the range of phenotypes one genotype can produce across environments.",
          ],
          check: {
            question: "Genetically identical plants grown in acidic vs. basic soil have different flower colors. This best illustrates:",
            choices: [
              "Independent assortment",
              "Environmental influence on phenotype",
              "Codominance",
              "Nondisjunction",
            ],
            answerIndex: 1,
            explanation: "Same genotype, different environment, different phenotype: environment affects expression.",
          },
        },
      ],
      practice: [
        {
          topic: "5.1 Meiosis",
          difficulty: "easy",
          question: "A diploid cell with 2n = 12 undergoes meiosis. How many chromosomes are in each resulting cell?",
          choices: ["24", "12", "6", "3"],
          answerIndex: 2,
          explanation: "Meiosis produces haploid cells; n = 6.",
        },
        {
          topic: "5.2 Meiosis and Genetic Diversity",
          difficulty: "easy",
          question: "Which process in prophase I directly generates new allele combinations on a single chromosome?",
          choices: ["Independent assortment", "Crossing over", "Cytokinesis", "DNA replication"],
          answerIndex: 1,
          explanation: "Crossing over exchanges segments between homologs, creating recombinant chromatids.",
        },
        {
          topic: "5.3 Mendelian Genetics",
          difficulty: "medium",
          question: "In a cross AaBb × AaBb (independent assortment, complete dominance), what is the probability of an offspring that is aabb?",
          choices: ["1/4", "1/8", "1/16", "3/16"],
          answerIndex: 2,
          explanation: "P(aa) = 1/4 and P(bb) = 1/4; 1/4 × 1/4 = 1/16.",
        },
        {
          topic: "5.3 Mendelian Genetics",
          difficulty: "hard",
          passage:
            "Two heterozygous pea plants are crossed, and the null hypothesis is a 3:1 ratio of yellow to green seeds. Of 600 offspring, 410 are yellow and 190 are green. (Critical value for df = 1 at p = 0.05 is 3.84.)",
          question: "What is the correct statistical conclusion?",
          choices: [
            "χ² ≈ 0.5; fail to reject the null",
            "χ² ≈ 14.2; reject the null; the data do not fit 3:1",
            "χ² ≈ 3.6; fail to reject the null",
            "χ² ≈ 14.2; fail to reject the null",
          ],
          answerIndex: 1,
          explanation:
            "Expected: 450 yellow, 150 green. χ² = 40²/450 + 40²/150 = 3.56 + 10.67 ≈ 14.2 > 3.84, so reject the null.",
        },
        {
          topic: "5.4 Non-Mendelian Genetics",
          difficulty: "medium",
          passage:
            "Two unaffected parents have a daughter with a rare disease. Several unaffected relatives of both parents also have affected children.",
          question: "Which pattern of inheritance is most consistent?",
          choices: ["Autosomal dominant", "X-linked dominant", "Autosomal recessive", "Y-linked"],
          answerIndex: 2,
          explanation: "Unaffected parents with an affected daughter indicates a recessive allele; a daughter being affected rules out Y-linked and indicates the allele is not X-linked from an unaffected father.",
        },
        {
          topic: "5.4 Non-Mendelian Genetics",
          difficulty: "hard",
          passage:
            "A test cross between a heterozygous AaBb organism and aabb produces: AaBb 440, aabb 440, Aabb 60, aaBb 60.",
          question: "What is the map distance between genes A and B?",
          choices: ["6 map units", "12 map units", "50 map units", "88 map units"],
          answerIndex: 1,
          explanation: "Recombinants = 60 + 60 = 120 of 1000 offspring = 12%, so 12 map units. The genes are linked.",
        },
        {
          topic: "5.2 Meiosis and Genetic Diversity",
          difficulty: "hard",
          question:
            "Nondisjunction of one chromosome pair occurs in meiosis II of a single cell. What is the expected outcome for that chromosome in the four gametes?",
          choices: [
            "Four gametes with n+1",
            "Two normal gametes, one with n+1 and one with n−1",
            "Four gametes with n−1",
            "All four gametes normal",
          ],
          answerIndex: 1,
          explanation:
            "Meiosis I was normal, so one daughter cell divides normally (two normal gametes) while the other fails to separate its sister chromatids (one n+1, one n−1).",
        },
        {
          topic: "5.5 Environmental Effects on Phenotype",
          difficulty: "medium",
          question:
            "Cuttings from the same plant are grown at 15 °C and 30 °C. The cuttings at 30 °C are taller and have lighter leaves. Which explanation is best?",
          choices: [
            "The cuttings have different genotypes",
            "Mutation occurred in the 30 °C cuttings",
            "Environmental differences affected gene expression and phenotype",
            "Meiosis occurred during growth",
          ],
          answerIndex: 2,
          explanation: "Cuttings from one plant are genetically identical, so the phenotypic difference arises from the environment.",
        },
        {
          topic: "5.4 Non-Mendelian Genetics",
          difficulty: "medium",
          question:
            "A red-flowered snapdragon (RR) is crossed with a white-flowered plant (rr), and all F₁ plants are pink. What is the expected phenotypic ratio in the F₂?",
          choices: ["3 red : 1 white", "1 red : 2 pink : 1 white", "All pink", "1 red : 1 white"],
          answerIndex: 1,
          explanation: "Incomplete dominance: Rr × Rr gives 1 RR : 2 Rr : 1 rr, which is 1 red : 2 pink : 1 white.",
        },
      ],
    },

    // ───────────────────────── UNIT 6 ─────────────────────────
    {
      number: 6,
      title: "Gene Expression and Regulation",
      examWeight: "12–16%",
      summary:
        "DNA stores genetic information that is replicated, transcribed, and translated into proteins; regulation, mutation, and biotechnology determine and manipulate how genes are used.",
      topics: [
        "6.1 DNA and RNA Structure",
        "6.2 DNA Replication",
        "6.3 Transcription and RNA Processing",
        "6.4 Translation",
        "6.5 Regulation of Gene Expression",
        "6.6 Gene Expression and Cell Specialization",
        "6.7 Mutations",
        "6.8 Biotechnology",
      ],
      slides: [
        {
          title: "DNA replication",
          points: [
            "Replication is semiconservative: each new double helix has one old strand and one new strand (Meselson–Stahl).",
            "Helicase unwinds, primase makes RNA primers, DNA polymerase adds nucleotides 5′ → 3′ (leading strand continuous; lagging strand in Okazaki fragments), and ligase seals gaps.",
            "Topoisomerase relieves strain; replication starts at origins and proceeds bidirectionally.",
            "Eukaryotic chromosomes are linear and have telomeres that shorten with each round unless telomerase is active.",
          ],
          example: {
            prompt:
              "E. coli grown for many generations in ¹⁵N (heavy) are moved to ¹⁴N (light) medium. What DNA densities appear after two replications?",
            steps: [
              "After 1 round: all DNA is hybrid (one heavy and one light strand).",
              "After 2 rounds: hybrid duplexes each separate into one heavy and one light strand, and each strand gets a new light partner.",
              "So half the molecules are hybrid and half are entirely light.",
            ],
            answer: "50% hybrid (¹⁵N/¹⁴N) and 50% light (¹⁴N/¹⁴N)",
          },
          check: {
            question: "DNA polymerase can add nucleotides only to:",
            choices: ["The 5′ end of a strand", "The 3′ end of a strand", "Either end", "Only to RNA"],
            answerIndex: 1,
            explanation: "Synthesis proceeds 5′ → 3′ by adding to a free 3′ OH.",
          },
        },
        {
          title: "Transcription and RNA processing",
          points: [
            "RNA polymerase reads the template strand 3′ → 5′ and builds mRNA 5′ → 3′ using ribonucleotides (A pairs with U).",
            "Stages: initiation at a promoter, elongation, termination.",
            "In eukaryotes pre-mRNA is processed: a 5′ cap, a poly-A tail, and splicing removes introns while exons are joined. Alternative splicing makes multiple proteins from one gene.",
            "mRNA moves from the nucleus to the cytoplasm for translation.",
          ],
          example: {
            prompt: "Template DNA is 3′-TACGGA-5′. What is the mRNA?",
            steps: ["Pair each template base: T→A, A→U, C→G, G→C, G→C, A→U.", "mRNA is written 5′→3′."],
            answer: "5′-AUGCCU-3′",
          },
          check: {
            question: "In eukaryotes, which modification removes noncoding sequences from pre-mRNA?",
            choices: ["Capping", "Polyadenylation", "Splicing", "Replication"],
            answerIndex: 2,
            explanation: "Splicing removes introns and joins exons.",
          },
        },
        {
          title: "Translation",
          points: [
            "Ribosomes read mRNA codons (three nucleotides) and tRNAs with matching anticodons bring specific amino acids.",
            "Initiation at the start codon AUG (Met), elongation (peptide bonds at the A, P, E sites), and termination at stop codons (UAA, UAG, UGA).",
            "The genetic code is nearly universal, redundant (several codons per amino acid), and not ambiguous.",
            "Proteins may be sorted by signal sequences to the ER or other destinations.",
          ],
          check: {
            question: "A tRNA with the anticodon 3′-UAC-5′ pairs with which mRNA codon?",
            choices: ["5′-AUG-3′", "5′-UAC-3′", "5′-ATG-3′", "5′-GUA-3′"],
            answerIndex: 0,
            explanation: "Anticodon 3′-UAC-5′ pairs antiparallel with 5′-AUG-3′, the start codon.",
          },
        },
        {
          title: "Regulation of gene expression",
          points: [
            "Prokaryotes: operons group genes under one promoter. The lac operon is inducible: the repressor blocks transcription until lactose (the inducer) binds the repressor. The trp operon is repressible: tryptophan activates the repressor.",
            "Eukaryotes: transcription factors, enhancers, and silencers; chromatin modification (acetylation opens chromatin; DNA methylation silences); and regulatory RNAs.",
            "Specific transcription factors binding to regulatory DNA control when and where genes are expressed.",
            "Cell specialization results from differential gene expression, not different genomes.",
          ],
          check: {
            question: "A mutation prevents the lac repressor from binding the operator. In the absence of lactose, the lac genes will be:",
            choices: ["Never transcribed", "Transcribed constitutively", "Transcribed only with lactose", "Degraded"],
            answerIndex: 1,
            explanation: "Without repressor binding, RNA polymerase can transcribe the operon all the time.",
          },
        },
        {
          title: "Mutations",
          points: [
            "Point mutations: silent (same amino acid), missense (different amino acid), nonsense (premature stop).",
            "Insertions or deletions that are not multiples of three cause frameshifts, usually altering all downstream amino acids.",
            "Mutations arise from replication errors or mutagens; only germ-line mutations are inherited.",
            "Mutations are the original source of new alleles and thus of genetic variation for evolution.",
          ],
          check: {
            question: "Which mutation is usually most disruptive to the resulting protein?",
            choices: [
              "A silent substitution in the third base of a codon",
              "A single-nucleotide deletion near the start of the coding sequence",
              "A missense mutation at the end of the protein",
              "A mutation in an intron's middle with no splicing signals",
            ],
            answerIndex: 1,
            explanation: "A frameshift early in the sequence changes nearly every downstream codon.",
          },
        },
        {
          title: "Biotechnology",
          points: [
            "Gel electrophoresis separates DNA fragments by size: DNA is negatively charged and moves toward the positive electrode; smaller fragments migrate farther.",
            "PCR amplifies a target DNA sequence with primers and heat-stable polymerase through cycles of denaturing, annealing, and extending.",
            "Restriction enzymes cut DNA at specific sequences; ligase joins fragments, so recombinant DNA can be made; bacterial transformation introduces plasmids.",
            "Genetic engineering and DNA sequencing are used in medicine, agriculture, and forensics; CRISPR can edit genes.",
          ],
          check: {
            question: "In gel electrophoresis, which DNA fragment travels the farthest?",
            choices: ["The largest fragment", "The smallest fragment", "The one with the most GC", "All travel the same distance"],
            answerIndex: 1,
            explanation: "Smaller fragments move more easily through the gel matrix.",
          },
        },
      ],
      practice: [
        {
          topic: "6.2 DNA Replication",
          difficulty: "easy",
          question: "A DNA molecule is replicated once. Each of the two new molecules consists of:",
          choices: [
            "Two entirely new strands",
            "One original strand and one new strand",
            "One half of each parental strand",
            "RNA and DNA strands",
          ],
          answerIndex: 1,
          explanation: "Replication is semiconservative.",
        },
        {
          topic: "6.3 Transcription and RNA Processing",
          difficulty: "easy",
          question: "The template strand of a gene reads 3′-TACGGA-5′. What mRNA sequence is transcribed?",
          choices: ["5′-ATGCCT-3′", "5′-TACGGA-3′", "5′-AUGCCU-3′", "5′-UACGGA-3′"],
          answerIndex: 2,
          explanation: "T→A, A→U, C→G, G→C, G→C, A→U gives 5′-AUGCCU-3′.",
        },
        {
          topic: "6.4 Translation",
          difficulty: "medium",
          passage:
            "Partial genetic code: AUG = Met; UUU and UUC = Phe; GGC and GGA = Gly; UGG = Trp; UAA = stop. An mRNA reads 5′-AUG UUU GGC UGG UAA-3′. A mutation changes the third codon GGC to GGA.",
          question: "What is the effect on the polypeptide?",
          choices: [
            "The polypeptide is shortened",
            "Phe is replaced by Trp",
            "A frameshift occurs",
            "No change in the amino acid sequence (silent mutation)",
          ],
          answerIndex: 3,
          explanation: "GGC and GGA both code for Gly, so the sequence is unchanged.",
        },
        {
          topic: "6.7 Mutations",
          difficulty: "medium",
          question:
            "Which change in a coding sequence would most likely result in a nonfunctional truncated protein?",
          choices: [
            "A nucleotide substitution that creates a premature stop codon",
            "A substitution that changes a codon to another for the same amino acid",
            "A mutation in the third position that is silent",
            "Insertion of three nucleotides in a row at a codon boundary",
          ],
          answerIndex: 0,
          explanation: "A nonsense mutation ends translation early, producing a truncated protein; the others are silent or add only one amino acid.",
        },
        {
          topic: "6.5 Regulation of Gene Expression",
          difficulty: "medium",
          passage:
            "In E. coli, wild-type cells make β-galactosidase only when lactose is present. A mutant strain makes β-galactosidase whether or not lactose is present. The mutant's lacI gene (repressor) and operator sequences were sequenced; the operator is normal.",
          question: "Which mutation would explain the observation?",
          choices: [
            "A mutation that prevents the repressor from binding the operator",
            "A mutation in the promoter that prevents RNA polymerase binding",
            "A mutation that increases lactose uptake only",
            "A mutation that prevents translation of lacZ",
          ],
          answerIndex: 0,
          explanation: "With a normal operator, the problem must be in the repressor (lacI); a repressor that cannot bind the operator causes constitutive expression.",
        },
        {
          topic: "6.5 Regulation of Gene Expression",
          difficulty: "hard",
          passage:
            "A reporter gene (luciferase) is placed under control of a promoter. Relative light output in cultured cells: promoter alone = 5; promoter + enhancer = 80; promoter + enhancer with the transcription-factor binding site deleted = 6.",
          question: "Which conclusion is best supported?",
          choices: [
            "The enhancer reduces transcription",
            "Transcription factor binding to the enhancer increases transcription from the promoter",
            "The promoter is not required for expression",
            "The luciferase gene is translated only without an enhancer",
          ],
          answerIndex: 1,
          explanation: "The enhancer boosts output 16-fold, and removing the transcription factor binding site abolishes the effect.",
        },
        {
          topic: "6.8 Biotechnology",
          difficulty: "medium",
          passage:
            "A plasmid is cut by a restriction enzyme into fragments of 200, 900, and 1,800 base pairs and the products are run on an agarose gel.",
          question: "Which statement is correct?",
          choices: [
            "The 1,800 bp fragment will migrate farthest toward the negative electrode",
            "The 200 bp fragment will migrate farthest toward the positive electrode",
            "All fragments migrate equal distances",
            "The 900 bp fragment will remain in the well",
          ],
          answerIndex: 1,
          explanation: "DNA is negatively charged so it moves toward the positive electrode, and the smallest fragment migrates farthest.",
        },
        {
          topic: "6.8 Biotechnology",
          difficulty: "hard",
          passage:
            "Bacteria are transformed with a plasmid containing an ampicillin-resistance gene. Plates: (1) no plasmid, no ampicillin: dense lawn; (2) no plasmid, ampicillin: no growth; (3) plasmid, ampicillin: some colonies.",
          question: "What is the purpose of plate 2?",
          choices: [
            "To show that the plasmid kills the bacteria",
            "To show that ampicillin is required for bacterial growth",
            "To show that untransformed cells cannot survive on ampicillin",
            "To measure the transformation efficiency",
          ],
          answerIndex: 2,
          explanation: "Plate 2 is a negative control confirming that colonies on plate 3 survived because of the plasmid.",
        },
        {
          topic: "6.6 Gene Expression and Cell Specialization",
          difficulty: "easy",
          question: "Why do a neuron and a liver cell from the same person differ in structure and function?",
          choices: [
            "They contain different genes",
            "They express different subsets of genes",
            "Only the neuron has a nucleus",
            "Only the liver cell undergoes transcription",
          ],
          answerIndex: 1,
          explanation: "Cells have the same genome but differential gene expression produces specialization.",
        },
      ],
    },

    // ───────────────────────── UNIT 7 ─────────────────────────
    {
      number: 7,
      title: "Natural Selection",
      examWeight: "13–20%",
      summary:
        "Heritable variation and differential survival drive evolution, which is supported by genetic, anatomical, and fossil evidence and can be modeled with population genetics and phylogenies.",
      topics: [
        "7.1 Introduction to Natural Selection",
        "7.2 Natural Selection",
        "7.3 Artificial Selection",
        "7.4 Population Genetics",
        "7.5 Hardy–Weinberg Equilibrium",
        "7.6 Evidence of Evolution",
        "7.7 Common Ancestry",
        "7.8 Continuing Evolution",
        "7.9 Phylogeny",
        "7.10 Speciation",
        "7.11 Variations in Populations",
        "7.12 Origins of Life on Earth",
      ],
      slides: [
        {
          title: "Natural selection and adaptation",
          points: [
            "Requirements: variation among individuals, heritability of that variation, and differential survival and reproduction (fitness).",
            "Selection acts on phenotypes of individuals, but populations evolve (allele frequencies change over generations).",
            "Adaptations are heritable traits that increase fitness in a given environment; they are not purposeful or acquired within a lifetime.",
            "Artificial selection is the same process with humans choosing which individuals reproduce (crops, dog breeds).",
          ],
          check: {
            question: "Which statement about natural selection is correct?",
            choices: [
              "Individuals evolve by using traits more",
              "Populations evolve as allele frequencies change across generations",
              "Evolution always makes organisms more complex",
              "Traits acquired during life are inherited",
            ],
            answerIndex: 1,
            explanation: "Individuals do not evolve; populations do. Selection changes allele frequencies when traits are heritable.",
          },
        },
        {
          title: "Types of selection and variation",
          points: [
            "Directional selection favors one extreme phenotype, stabilizing selection favors the intermediate, and disruptive selection favors both extremes.",
            "Genetic drift (random change in allele frequency) is strongest in small populations; the bottleneck and founder effects are examples.",
            "Gene flow (migration) moves alleles between populations and reduces differences.",
            "Mutation and recombination generate new variation; sexual selection favors traits that increase mating success.",
          ],
          check: {
            question: "After a drought, finches with larger, deeper beaks survive better and the population's mean beak depth increases. This is:",
            choices: ["Stabilizing selection", "Disruptive selection", "Directional selection", "Genetic drift"],
            answerIndex: 2,
            explanation: "One extreme phenotype is favored and the mean shifts: directional selection.",
          },
        },
        {
          title: "Hardy–Weinberg equilibrium",
          points: [
            "For two alleles: p + q = 1 and p² + 2pq + q² = 1.",
            "Allele frequencies stay constant if there is no selection, no mutation, no gene flow, random mating, and a very large population.",
            "Deviation from expected genotype frequencies indicates that evolution is occurring.",
            "To solve: start with q² (the recessive phenotype frequency), take the square root for q, then p = 1 − q and 2pq.",
          ],
          example: {
            prompt: "In a population, 16% show a recessive phenotype. Find p, q, and the frequency of heterozygotes.",
            steps: ["q² = 0.16, so q = 0.4.", "p = 1 − 0.4 = 0.6.", "2pq = 2 × 0.6 × 0.4 = 0.48."],
            answer: "p = 0.6, q = 0.4, heterozygotes = 48%",
          },
          check: {
            question: "In a population at Hardy–Weinberg equilibrium, p = 0.7. What is the frequency of heterozygotes?",
            choices: ["0.09", "0.21", "0.42", "0.49"],
            answerIndex: 2,
            explanation: "q = 0.3; 2pq = 2(0.7)(0.3) = 0.42.",
          },
        },
        {
          title: "Evidence of evolution and common ancestry",
          points: [
            "Fossils show sequences of change; homologous structures (such as limb bones in bats and whales) show shared ancestry; analogous structures show convergent evolution.",
            "Molecular evidence: universal genetic code, shared genes, and DNA/protein sequence similarity track relatedness.",
            "Biogeography and observed evolution (antibiotic resistance, pesticide resistance, finch beaks) show evolution happening now.",
            "Vestigial structures and embryological similarities also support common descent.",
          ],
          check: {
            question: "The wing of a bat and the arm of a human have the same bone arrangement. These are:",
            choices: ["Analogous structures", "Homologous structures", "Vestigial structures", "Convergent traits"],
            answerIndex: 1,
            explanation: "Similar structure from a shared ancestor is homology.",
          },
        },
        {
          title: "Phylogeny and speciation",
          points: [
            "Phylogenetic trees and cladograms show evolutionary relationships; nodes are common ancestors, and more recent common ancestors indicate closer relationship.",
            "Species can be defined by reproductive isolation (biological species concept).",
            "Allopatric speciation follows geographic isolation; sympatric speciation occurs without it (for example polyploidy in plants).",
            "Prezygotic barriers (habitat, temporal, behavioral, mechanical, gametic) and postzygotic barriers (hybrid inviability or sterility) maintain separation. Adaptive radiation produces many species rapidly.",
          ],
          check: {
            question: "A river changes course and splits a squirrel population; after many generations the two groups cannot interbreed. This is:",
            choices: ["Sympatric speciation", "Allopatric speciation", "Polyploidy", "Hybrid vigor"],
            answerIndex: 1,
            explanation: "Geographic isolation leading to reproductive isolation is allopatric speciation.",
          },
        },
        {
          title: "Origins of life on Earth",
          points: [
            "The early Earth had a reducing atmosphere and energy sources; organic molecules may have formed abiotically.",
            "Laboratory experiments with gases such as CH₄, NH₃, H₂, and H₂O plus electrical sparks produced amino acids, supporting abiotic synthesis.",
            "The RNA world hypothesis proposes RNA first stored information and catalyzed reactions (ribozymes).",
            "Protocells (lipid vesicles) and the earliest fossils (stromatolites) mark steps toward cells; photosynthesis later raised atmospheric O₂.",
          ],
          check: {
            question: "Which finding most strongly supports the RNA world hypothesis?",
            choices: [
              "DNA is more stable than RNA",
              "Some RNA molecules (ribozymes) catalyze chemical reactions",
              "Proteins contain amino acids",
              "Ribosomes are found in all cells",
            ],
            answerIndex: 1,
            explanation: "RNA that can both store information and act as a catalyst could have preceded DNA and proteins.",
          },
        },
      ],
      practice: [
        {
          topic: "7.2 Natural Selection",
          difficulty: "easy",
          question: "Which of the following is required for natural selection to cause evolution?",
          choices: [
            "Acquired traits that are passed on",
            "Heritable variation that affects survival or reproduction",
            "Absence of mutation",
            "Equal reproduction of all individuals",
          ],
          answerIndex: 1,
          explanation: "Variation must be heritable and linked to differences in fitness.",
        },
        {
          topic: "7.6 Evidence of Evolution",
          difficulty: "easy",
          question: "The forelimbs of whales, bats, and humans share a similar bone arrangement despite different functions. This is best explained by:",
          choices: [
            "Convergent evolution",
            "Inheritance of acquired characteristics",
            "Common ancestry",
            "Independent origins",
          ],
          answerIndex: 2,
          explanation: "Homologous structures reflect descent from a common ancestor with modification.",
        },
        {
          topic: "7.5 Hardy–Weinberg Equilibrium",
          difficulty: "medium",
          question:
            "In a population at Hardy–Weinberg equilibrium of 500 individuals, 4% show the recessive phenotype. How many individuals are expected to be heterozygous?",
          choices: ["20", "80", "160", "320"],
          answerIndex: 2,
          explanation: "q² = 0.04 so q = 0.2, p = 0.8; 2pq = 0.32; 0.32 × 500 = 160.",
        },
        {
          topic: "7.5 Hardy–Weinberg Equilibrium",
          difficulty: "medium",
          question: "Which situation would cause a population to deviate from Hardy–Weinberg equilibrium?",
          choices: [
            "Random mating in a very large population",
            "No mutation occurring",
            "Immigration of individuals with different allele frequencies",
            "No selection acting on the gene",
          ],
          answerIndex: 2,
          explanation: "Gene flow changes allele frequencies; the other choices are conditions of equilibrium.",
        },
        {
          topic: "7.11 Variations in Populations",
          difficulty: "hard",
          passage:
            "Finches on an island were measured before and after a drought. Mean beak depth before: 9.2 mm; among survivors: 9.9 mm; mean beak depth of offspring of survivors: 9.8 mm. Seeds available after the drought were larger and harder.",
          question: "Which conclusion is best supported?",
          choices: [
            "Individuals changed their beak depth by using their beaks",
            "Beak depth is not heritable",
            "Directional selection occurred and beak depth has a heritable component",
            "Genetic drift is the only explanation",
          ],
          answerIndex: 2,
          explanation: "Survivors had larger beaks and their offspring also had larger mean beaks, showing selection on a heritable trait.",
        },
        {
          topic: "7.8 Continuing Evolution",
          difficulty: "medium",
          passage:
            "A bacterial culture is exposed to an antibiotic. 99.99% of cells die, but the survivors multiply. Subsequent generations show 95% survival when exposed to the same antibiotic.",
          question: "Which statement best explains this?",
          choices: [
            "The antibiotic caused resistance mutations in all cells",
            "Resistant cells were present before exposure and were selected for",
            "Bacteria learned to resist the drug",
            "Resistance is acquired by chance only after exposure",
          ],
          answerIndex: 1,
          explanation: "Pre-existing variation (random mutation) allowed some cells to survive; selection increased their frequency.",
        },
        {
          topic: "7.9 Phylogeny",
          difficulty: "medium",
          passage:
            "A cladogram shows species W and X sharing a common ancestor (node 1). Node 1 and species Y share a more distant common ancestor (node 2). Species Z diverged from the lineage leading to all of the others before node 2.",
          question: "Which statement is supported?",
          choices: [
            "W and Y are more closely related to each other than W is to X",
            "Z is more closely related to Y than W is",
            "W and X share a more recent common ancestor than either does with Y",
            "All four species share a common ancestor more recent than node 1",
          ],
          answerIndex: 2,
          explanation: "W and X share the most recent node (node 1), so they are each other's closest relatives.",
        },
        {
          topic: "7.10 Speciation",
          difficulty: "easy",
          question: "Two species of fireflies live in the same meadow but flash different patterns. This reproductive barrier is:",
          choices: ["Postzygotic", "Geographic", "Behavioral prezygotic", "Hybrid sterility"],
          answerIndex: 2,
          explanation: "Different mating signals prevent mating before zygote formation (behavioral isolation).",
        },
        {
          topic: "7.12 Origins of Life on Earth",
          difficulty: "hard",
          passage:
            "A sealed apparatus contains CH₄, NH₃, H₂, and water vapor. Electrical sparks pass through the gases for a week, and the water that condenses is analyzed. It contains several amino acids. A control apparatus without sparks yields almost none.",
          question: "What can be concluded?",
          choices: [
            "Life formed in the apparatus",
            "Organic building blocks can form abiotically from simple gases with an energy source",
            "Early Earth had an oxygen-rich atmosphere",
            "Amino acids can form only in living cells",
          ],
          answerIndex: 1,
          explanation: "The sparks supplied energy, producing amino acids without living organisms; this supports abiotic synthesis (not the origin of life itself).",
        },
      ],
    },

    // ───────────────────────── UNIT 8 ─────────────────────────
    {
      number: 8,
      title: "Ecology",
      examWeight: "10–15%",
      summary:
        "Organisms respond to their environment, energy flows through ecosystems, populations grow and are limited, and communities depend on interactions and biodiversity that can be disrupted.",
      topics: [
        "8.1 Responses to the Environment",
        "8.2 Energy Flow Through Ecosystems",
        "8.3 Population Ecology",
        "8.4 Effect of Density on Populations",
        "8.5 Community Ecology",
        "8.6 Biodiversity",
        "8.7 Disruptions in Ecosystems",
      ],
      slides: [
        {
          title: "Responses to the environment",
          points: [
            "Organisms respond to stimuli with behaviors and physiology that improve survival and reproduction: migration, hibernation, photoperiod responses, and plant tropisms.",
            "Plants in shade often grow taller and thinner to reach light (phenotypic plasticity).",
            "Social behaviors include cooperation, kin selection, and alarm calls; communication uses visual, chemical, or auditory signals.",
            "Innate behaviors are genetically programmed; learned behaviors change with experience.",
          ],
          check: {
            question: "Seedlings grown in shade are taller than genetically identical seedlings in full sun. This is best described as:",
            choices: [
              "A mutation",
              "A plastic response of the phenotype to the environment",
              "Natural selection within one generation",
              "Genetic drift",
            ],
            answerIndex: 1,
            explanation: "Identical genotypes with different phenotypes in different environments show phenotypic plasticity.",
          },
        },
        {
          title: "Energy flow through ecosystems",
          points: [
            "Energy enters as sunlight (photosynthesis, or chemosynthesis) and flows one way through trophic levels; matter cycles (carbon, nitrogen, phosphorus, water).",
            "Only about 10% of energy transfers from one trophic level to the next; the rest is lost as heat or used in metabolism, limiting the length of food chains.",
            "Producers, primary consumers, secondary consumers, and decomposers have different roles; decomposers recycle nutrients.",
            "Energy and biomass pyramids usually narrow toward the top.",
          ],
          example: {
            prompt: "Producers fix 20,000 kJ. Using the 10% rule, how much energy reaches tertiary consumers?",
            steps: [
              "Primary consumers: 10% × 20,000 = 2,000 kJ.",
              "Secondary consumers: 200 kJ.",
              "Tertiary consumers: 20 kJ.",
            ],
            answer: "20 kJ",
          },
          check: {
            question: "Why are food chains usually limited to four or five trophic levels?",
            choices: [
              "Predators are too large",
              "Most energy is lost as heat at each transfer, leaving too little at the top",
              "Decomposers use all the energy",
              "Plants consume energy from herbivores",
            ],
            answerIndex: 1,
            explanation: "About 90% of energy is lost at each step.",
          },
        },
        {
          title: "Population growth",
          points: [
            "Population growth rate: dN/dt = births − deaths (+ net migration). Per capita growth rate r = (births − deaths)/N.",
            "Exponential growth: dN/dt = r_max × N, with J-shaped curves when resources are unlimited.",
            "Logistic growth: dN/dt = r_max × N × (K − N)/K, an S-shaped curve leveling at the carrying capacity K.",
            "Density-dependent factors (competition, disease, predation) intensify with density; density-independent factors (fire, storms) do not.",
          ],
          example: {
            prompt: "A population has N = 800, K = 1000, and r_max = 0.5 per year. Find dN/dt using the logistic model.",
            steps: ["(K − N)/K = 200/1000 = 0.2.", "dN/dt = 0.5 × 800 × 0.2 = 80."],
            answer: "80 individuals per year",
          },
          check: {
            question: "Which is a density-dependent limiting factor?",
            choices: ["A hurricane", "A volcanic eruption", "Spread of an infectious disease", "A flood"],
            answerIndex: 2,
            explanation: "Disease spreads more readily in crowded populations; storms and floods affect populations regardless of density.",
          },
        },
        {
          title: "Community ecology",
          points: [
            "Interactions: competition (−/−), predation (+/−), parasitism (+/−), mutualism (+/+), and commensalism (+/0).",
            "Competitive exclusion: two species cannot indefinitely occupy the same niche; resource partitioning reduces competition.",
            "Keystone species have large effects on community structure relative to their abundance; removing one can reduce diversity.",
            "Succession: primary (starting on bare rock) and secondary (after disturbance with soil intact) lead toward a more stable community.",
          ],
          check: {
            question: "Removing a sea star predator causes mussels to take over, reducing the number of species in a tide pool. The sea star is a:",
            choices: ["Decomposer", "Keystone species", "Invasive species", "Primary producer"],
            answerIndex: 1,
            explanation: "A keystone species has a disproportionately large effect on community diversity.",
          },
        },
        {
          title: "Biodiversity",
          points: [
            "Biodiversity includes species richness (number of species) and evenness (relative abundance).",
            "Simpson's diversity index: D = 1 − Σ(n/N)², where n is the count of one species and N is the total. Higher D means greater diversity.",
            "More diverse ecosystems tend to be more resilient to disturbance and maintain function.",
            "Genetic diversity within a species allows adaptation to changing conditions.",
          ],
          example: {
            prompt: "Community B has 90 individuals of species 1 and 10 of species 2. Find Simpson's D.",
            steps: ["(90/100)² = 0.81; (10/100)² = 0.01.", "Sum = 0.82.", "D = 1 − 0.82 = 0.18."],
            answer: "D = 0.18 (low diversity); a community with 50/50 would have D = 0.50",
          },
          check: {
            question: "Which community has the highest diversity index?",
            choices: [
              "Four species, with one making up 97% of individuals",
              "Two species, 50% each",
              "Four species with 25% each",
              "One species",
            ],
            answerIndex: 2,
            explanation: "Four evenly represented species gives D = 1 − 4(0.0625) = 0.75, higher than the other options.",
          },
        },
        {
          title: "Disruptions in ecosystems",
          points: [
            "Human activities (habitat destruction, pollution, overharvesting, climate change) and natural events (fires, volcanoes) can disrupt ecosystems.",
            "Invasive species lack natural predators and can outcompete native species, reducing biodiversity.",
            "Eutrophication: fertilizer runoff → algal bloom → decomposers consume O₂ → fish die.",
            "Rising atmospheric CO₂ from fossil fuels contributes to global warming, shifting ranges and phenology and acidifying oceans. Biodiversity loss can reduce ecosystem stability.",
          ],
          check: {
            question: "Fertilizer runoff into a lake leads to massive fish deaths mainly because:",
            choices: [
              "The fertilizer poisons the fish directly",
              "Algal blooms die and decomposition depletes dissolved oxygen",
              "Predators increase",
              "Water temperature drops",
            ],
            answerIndex: 1,
            explanation: "Nutrient enrichment → bloom → decomposition by oxygen-consuming microbes → hypoxia.",
          },
        },
      ],
      practice: [
        {
          topic: "8.2 Energy Flow Through Ecosystems",
          difficulty: "easy",
          question:
            "Producers in an ecosystem fix 50,000 kJ of energy. Assuming 10% transfer efficiency, how much reaches secondary consumers?",
          choices: ["5,000 kJ", "500 kJ", "50 kJ", "5 kJ"],
          answerIndex: 1,
          explanation: "Primary consumers get 5,000 kJ; secondary consumers get 10% of that, 500 kJ.",
        },
        {
          topic: "8.3 Population Ecology",
          difficulty: "easy",
          question:
            "A population of 200 mice has 30 births and 10 deaths in a year, with no migration. What is the per capita growth rate?",
          choices: ["0.05", "0.10", "0.15", "0.20"],
          answerIndex: 1,
          explanation: "Net change = 30 − 10 = 20; 20/200 = 0.10.",
        },
        {
          topic: "8.4 Effect of Density on Populations",
          difficulty: "medium",
          question: "Which factor is density-independent?",
          choices: [
            "Competition for nesting sites",
            "A wildfire that kills individuals regardless of population size",
            "Parasite transmission",
            "Territorial aggression",
          ],
          answerIndex: 1,
          explanation: "A wildfire's effect does not depend on how crowded the population is.",
        },
        {
          topic: "8.5 Community Ecology",
          difficulty: "medium",
          passage:
            "In a tidal-pool experiment, plots with the predatory sea star had 15 species after a year. In plots where the sea star was removed, only 8 species remained, with mussels dominating the space.",
          question: "Which is the best interpretation?",
          choices: [
            "Sea stars compete with mussels for food",
            "The sea star is a keystone predator that prevents competitive exclusion by mussels",
            "Mussels are a keystone species",
            "Sea stars have no effect on diversity",
          ],
          answerIndex: 1,
          explanation: "Removing the predator allowed one competitor to dominate, reducing species number.",
        },
        {
          topic: "8.1 Responses to the Environment",
          difficulty: "medium",
          passage:
            "Genetically identical seedlings were grown for 4 weeks. Mean height: full light = 8 cm; shade = 15 cm. Mean leaf area: full light = 12 cm²; shade = 9 cm².",
          question: "Which statement is best supported?",
          choices: [
            "The seedlings in shade have a different genotype",
            "Seedlings respond to low light by elongating, which may help them reach light",
            "Shade increases leaf area",
            "Height is not influenced by environment",
          ],
          answerIndex: 1,
          explanation: "Identical genotypes produced different phenotypes: stem elongation in shade is a plastic response.",
        },
        {
          topic: "8.6 Biodiversity",
          difficulty: "hard",
          passage:
            "Simpson's diversity index: D = 1 − Σ(n/N)². Community A has two species of 50 individuals each. Community B has two species with 90 and 10 individuals.",
          question: "What are D for A and B?",
          choices: ["A = 0.18; B = 0.50", "A = 0.50; B = 0.82", "A = 0.50; B = 0.18", "A = 1.0; B = 0.9"],
          answerIndex: 2,
          explanation: "A: 1 − (0.25 + 0.25) = 0.50. B: 1 − (0.81 + 0.01) = 0.18. A is more diverse because species are evenly represented.",
        },
        {
          topic: "8.7 Disruptions in Ecosystems",
          difficulty: "hard",
          passage:
            "After heavy fertilizer use in a watershed, a lake shows: algae biomass up 8×; dissolved oxygen at the bottom falls from 8 mg/L to 1 mg/L; fish kills occur.",
          question: "Which sequence best explains these data?",
          choices: [
            "Fertilizer → increased fish respiration → low oxygen",
            "Fertilizer → algal bloom → algae die and decomposers use oxygen → hypoxia",
            "Fertilizer → less algae → less photosynthesis → less oxygen",
            "Fertilizer → more oxygen → fish toxicity",
          ],
          answerIndex: 1,
          explanation: "Nutrient enrichment fuels blooms; decomposition of dead algae consumes dissolved oxygen.",
        },
        {
          topic: "8.3 Population Ecology",
          difficulty: "hard",
          question:
            "A population has N = 800, K = 1000, and r_max = 0.5 per year. Using the logistic growth equation, what is the population growth rate dN/dt?",
          choices: ["40", "80", "320", "400"],
          answerIndex: 1,
          explanation: "dN/dt = r_max N (K − N)/K = 0.5 × 800 × (200/1000) = 80 individuals per year.",
        },
        {
          topic: "8.2 Energy Flow Through Ecosystems",
          difficulty: "medium",
          question: "Which statement about ecosystems is correct?",
          choices: [
            "Energy is recycled while matter flows one way",
            "Energy flows one way and is lost as heat, while matter is recycled",
            "Both energy and matter are recycled",
            "Neither energy nor matter moves between trophic levels",
          ],
          answerIndex: 1,
          explanation: "Ecosystems need a continuous energy input; nutrients are cycled by decomposers and producers.",
        },
      ],
    },
  ],
};
