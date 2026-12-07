import type { ApCourse } from "../types";

type ApUnit = ApCourse["units"][number];

const unit1: ApUnit = {
  number: 1,
  title: "Kinematics",
  examWeight: "10–15%",
  summary:
    "Describe motion with position, velocity and acceleration in one and two dimensions, using equations, graphs and vectors, and compare motion across reference frames.",
  topics: [
    "1.1 Scalars and Vectors in One Dimension",
    "1.2 Displacement, Velocity, and Acceleration",
    "1.3 Representing Motion",
    "1.4 Reference Frames and Relative Motion",
    "1.5 Vectors and Motion in Two Dimensions",
  ],
  slides: [
    {
      title: "Scalars and vectors",
      points: [
        "A scalar has only magnitude (distance, speed, time, mass); a vector has magnitude and direction (displacement, velocity, acceleration, force).",
        "In one dimension, direction is shown with a sign: choose a positive direction and keep it for the whole problem.",
        "Distance is the total path length; displacement is the straight-line change in position, final minus initial.",
      ],
      terms: [
        { term: "Displacement", definition: "Change in position, Δx = x_f − x_i, a vector." },
        { term: "Distance", definition: "Total length of the path traveled, a scalar." },
      ],
      check: {
        question: "Which of the following quantities is a scalar?",
        choices: ["Velocity", "Displacement", "Speed", "Acceleration"],
        answerIndex: 2,
        explanation: "Speed has magnitude only. Velocity, displacement and acceleration all carry a direction.",
      },
    },
    {
      title: "Displacement, velocity, acceleration",
      points: [
        "Average velocity = Δx/Δt (a vector); average speed = total distance/Δt (a scalar).",
        "Average acceleration = Δv/Δt. A negative acceleration does not necessarily mean slowing down.",
        "An object speeds up when velocity and acceleration point the same way, and slows down when they point opposite ways.",
      ],
      example: {
        prompt: "A cart's velocity changes from 4 m/s to 16 m/s in 3 s. Find its average acceleration.",
        steps: ["a = Δv/Δt", "a = (16 − 4)/3"],
        answer: "4 m/s²",
      },
      check: {
        question:
          "A hiker walks 30 m east then 40 m north in a total time of 10 s. What is the magnitude of her average velocity?",
        choices: ["7 m/s", "5 m/s", "10 m/s", "3.5 m/s"],
        answerIndex: 1,
        explanation: "Displacement is √(30² + 40²) = 50 m, so average velocity = 50 m / 10 s = 5 m/s. The 7 m/s is average speed.",
      },
    },
    {
      title: "Constant-acceleration equations",
      points: [
        "For constant acceleration along a line: v = v₀ + at, Δx = v₀t + ½at², v² = v₀² + 2aΔx.",
        "Pick the equation that omits the quantity you neither know nor need.",
        "Free fall near Earth's surface has a ≈ 10 m/s² downward, regardless of the object's mass, when air resistance is negligible.",
      ],
      example: {
        prompt: "A car moving at 20 m/s brakes uniformly at 5 m/s². How far does it travel before stopping?",
        steps: ["v² = v₀² + 2aΔx with v = 0", "0 = 400 + 2(−5)Δx", "Δx = 400/10"],
        answer: "40 m",
      },
      check: {
        question: "A ball is dropped from rest and falls 20 m. Using g = 10 m/s², how long does the fall take?",
        choices: ["1 s", "1.4 s", "2 s", "4 s"],
        answerIndex: 2,
        explanation: "Δy = ½gt² gives 20 = 5t², so t² = 4 and t = 2 s.",
      },
    },
    {
      title: "Reading motion graphs",
      points: [
        "On a position–time graph, slope = velocity. On a velocity–time graph, slope = acceleration and area = displacement.",
        "Area below the time axis counts as negative displacement.",
        "A curved x–t graph means the velocity is changing; a straight v–t graph means constant acceleration.",
      ],
      check: {
        question: "A velocity–time graph is a horizontal line located below the time axis. The object is:",
        choices: [
          "Speeding up in the positive direction",
          "At rest",
          "Accelerating in the negative direction",
          "Moving in the negative direction with constant velocity",
        ],
        answerIndex: 3,
        explanation: "A horizontal line has zero slope (zero acceleration); being below the axis means the velocity is negative and constant.",
      },
    },
    {
      title: "Projectile motion in two dimensions",
      points: [
        "Treat the horizontal and vertical motions independently, linked only by the shared time.",
        "Horizontal: constant velocity (a_x = 0) when air resistance is ignored. Vertical: constant acceleration g downward.",
        "At the top of the path the vertical velocity is zero, but the acceleration is still g downward.",
      ],
      example: {
        prompt: "A ball is rolled horizontally off a 20 m high table at 12 m/s. Where does it land? (g = 10 m/s²)",
        steps: ["Vertical: 20 = ½(10)t², so t = 2 s", "Horizontal: x = vₓt = 12 × 2"],
        answer: "24 m from the base of the table",
      },
      check: {
        question: "At the highest point of a projectile's flight (air resistance ignored), the acceleration is:",
        choices: ["Zero", "g, directed downward", "g, directed upward", "Dependent on the horizontal speed"],
        answerIndex: 1,
        explanation: "Gravity acts the entire flight, so the acceleration is g downward even though the vertical velocity is momentarily zero.",
      },
    },
    {
      title: "Reference frames and relative motion",
      points: [
        "Velocity depends on the observer's frame: v(A relative to C) = v(A relative to B) + v(B relative to C).",
        "In one dimension, add velocities with signs; in two dimensions, add them as vectors.",
        "Accelerations are the same in any two frames that move at constant velocity relative to each other.",
      ],
      example: {
        prompt: "A passenger walks forward at 2 m/s inside a train moving at 15 m/s. How fast is she moving relative to the ground?",
        steps: ["v = 2 + 15"],
        answer: "17 m/s in the direction of the train",
      },
      check: {
        question:
          "A boat heads straight across a river at 4 m/s relative to the water. The current is 3 m/s downstream. What is the boat's speed relative to the bank?",
        choices: ["1 m/s", "3 m/s", "5 m/s", "7 m/s"],
        answerIndex: 2,
        explanation: "The two velocities are perpendicular, so the speed is √(4² + 3²) = 5 m/s.",
      },
    },
  ],
  practice: [
    {
      topic: "1.1 Scalars and Vectors in One Dimension",
      difficulty: "easy",
      question: "A runner completes one full lap of a 400 m track in 80 s. For the lap, the runner's average speed and average velocity are:",
      choices: [
        "0 and 5 m/s",
        "5 m/s and 0",
        "5 m/s and 5 m/s",
        "0 and 0",
      ],
      answerIndex: 1,
      explanation: "Average speed = 400 m / 80 s = 5 m/s. The runner ends where she started, so net displacement and average velocity are zero.",
    },
    {
      topic: "1.2 Displacement, Velocity, and Acceleration",
      difficulty: "easy",
      question: "An object's velocity changes from +6 m/s to −2 m/s in 4 s. Its average acceleration is:",
      choices: ["+2 m/s²", "+1 m/s²", "−2 m/s²", "−1 m/s²"],
      answerIndex: 2,
      explanation: "a = (−2 − 6)/4 = −2 m/s². The sign matters: the final velocity is negative.",
    },
    {
      topic: "1.3 Representing Motion",
      difficulty: "medium",
      passage:
        "A cart's velocity increases uniformly from 0 to 8 m/s during the first 2 s, then stays constant at 8 m/s from t = 2 s to t = 5 s.",
      question: "What is the cart's displacement from t = 0 to t = 5 s?",
      choices: ["24 m", "28 m", "40 m", "32 m"],
      answerIndex: 3,
      explanation: "Area under the v–t graph: triangle ½(2)(8) = 8 m plus rectangle (3)(8) = 24 m, total 32 m.",
    },
    {
      topic: "1.3 Representing Motion",
      difficulty: "medium",
      question:
        "A car starting from rest accelerates uniformly and travels 18 m in the first 3 s. How far does it travel in the first 6 s?",
      choices: ["36 m", "72 m", "54 m", "144 m"],
      answerIndex: 1,
      explanation: "From rest, Δx = ½at² ∝ t². Doubling the time quadruples the distance: 4 × 18 = 72 m.",
    },
    {
      topic: "1.3 Representing Motion",
      difficulty: "medium",
      passage: "A particle moves along a line with constant acceleration according to x = 2t + 3t², where x is in meters and t is in seconds.",
      question: "What is the particle's velocity at t = 2 s?",
      choices: ["8 m/s", "14 m/s", "16 m/s", "10 m/s"],
      answerIndex: 1,
      explanation: "Compare with x = v₀t + ½at²: v₀ = 2 m/s and ½a = 3, so a = 6 m/s². Then v = 2 + 6(2) = 14 m/s.",
    },
    {
      topic: "1.4 Reference Frames and Relative Motion",
      difficulty: "medium",
      question:
        "Car A is behind car B on a straight road. A moves east at 25 m/s and B moves east at 15 m/s. What is the velocity of A as observed by the driver of B?",
      choices: ["10 m/s west", "15 m/s east", "10 m/s east", "40 m/s east"],
      answerIndex: 2,
      explanation: "v(A rel. B) = v_A − v_B = 25 − 15 = 10 m/s east: B's driver sees A pulling ahead.",
    },
    {
      topic: "1.5 Vectors and Motion in Two Dimensions",
      difficulty: "hard",
      question:
        "A ball is launched from level ground at 20 m/s at 30° above the horizontal. Ignoring air resistance and using g = 10 m/s², what is its maximum height?",
      choices: ["5 m", "10 m", "20 m", "2.5 m"],
      answerIndex: 0,
      explanation: "The vertical launch speed is 20 sin 30° = 10 m/s. Then h = v_y²/(2g) = 100/20 = 5 m.",
    },
    {
      topic: "1.5 Vectors and Motion in Two Dimensions",
      difficulty: "hard",
      question:
        "One ball is dropped from rest from a cliff edge while a second ball is thrown horizontally from the same height at the same instant. Ignoring air resistance, which statement is correct?",
      choices: [
        "The dropped ball lands first.",
        "The thrown ball lands first.",
        "A faster horizontal throw keeps the thrown ball in the air longer.",
        "Both balls land at the same time.",
      ],
      answerIndex: 3,
      explanation: "Vertical motion is independent of horizontal motion. Both start with zero vertical velocity and fall the same height, so they take the same time.",
    },
  ],
};

const unit2: ApUnit = {
  number: 2,
  title: "Force and Translational Dynamics",
  examWeight: "18–23%",
  summary:
    "Use Newton's laws, free-body diagrams and force models (gravity, friction, springs, circular motion) to predict how systems accelerate.",
  topics: [
    "2.1 Systems and Center of Mass",
    "2.2 Forces and Free-Body Diagrams",
    "2.3 Newton's Third Law",
    "2.4 Newton's First Law",
    "2.5 Newton's Second Law",
    "2.6 Gravitational Force",
    "2.7 Kinetic and Static Friction",
    "2.8 Spring Forces",
    "2.9 Circular Motion",
  ],
  slides: [
    {
      title: "Systems and center of mass",
      points: [
        "A system is the set of objects you choose to analyze; forces between objects inside the system are internal and cancel in pairs.",
        "Only external forces change the motion of the system's center of mass.",
        "For point masses on a line: x_cm = (m₁x₁ + m₂x₂ + …)/(m₁ + m₂ + …).",
      ],
      example: {
        prompt: "A 2 kg mass sits at x = 0 and a 6 kg mass sits at x = 4 m. Where is the center of mass?",
        steps: ["x_cm = (2·0 + 6·4)/(2 + 6)", "x_cm = 24/8"],
        answer: "3 m (closer to the heavier mass)",
      },
      check: {
        question: "A 1 kg mass is at x = 0 and a 3 kg mass is at x = 8 m. The center of mass is at:",
        choices: ["2 m", "4 m", "6 m", "8 m"],
        answerIndex: 2,
        explanation: "x_cm = (1·0 + 3·8)/4 = 6 m.",
      },
    },
    {
      title: "Free-body diagrams and Newton's third law",
      points: [
        "A free-body diagram shows only the forces acting ON one object, drawn as arrows from a single point.",
        "Typical forces: weight (gravity), normal, friction, tension, applied, spring.",
        "Newton's third law: forces come in pairs on two different objects, equal in magnitude, opposite in direction, same type.",
      ],
      check: {
        question: "Which force is the third-law partner of Earth's gravitational pull on a resting book?",
        choices: [
          "The table's normal force on the book",
          "The book's gravitational pull on Earth",
          "The book's push on the table",
          "The table's friction on the book",
        ],
        answerIndex: 1,
        explanation: "Third-law pairs are the same type of force between the same two objects. Earth pulls the book, so the book pulls Earth.",
      },
    },
    {
      title: "Newton's first and second laws",
      points: [
        "First law: with zero net force, an object keeps its velocity (rest or constant velocity).",
        "Second law: ΣF = ma, with the acceleration in the direction of the net force.",
        "Apply it separately along each axis; choose axes that line up with the acceleration.",
      ],
      example: {
        prompt: "A 5 kg block is pulled by a 30 N horizontal force against 10 N of friction. Find its acceleration.",
        steps: ["ΣF = 30 − 10 = 20 N", "a = ΣF/m = 20/5"],
        answer: "4 m/s² in the direction of the pull",
      },
      check: {
        question: "A crate slides at constant velocity across a floor while a 40 N horizontal push acts on it. The friction force on the crate is:",
        choices: ["0 N", "Less than 40 N", "40 N opposing the motion", "More than 40 N"],
        answerIndex: 2,
        explanation: "Constant velocity means zero net force, so friction must exactly balance the 40 N push.",
      },
    },
    {
      title: "Gravity, friction and springs",
      points: [
        "Weight near Earth: F_g = mg, directed toward Earth's center. Universal gravitation: F = Gm₁m₂/r².",
        "Static friction adjusts up to a maximum f_s ≤ μ_s F_N; kinetic friction is f_k = μ_k F_N, opposing sliding.",
        "Spring force: F = −kx, proportional to stretch or compression from equilibrium; the slope of an F–x graph is k.",
      ],
      example: {
        prompt: "A 10 kg box on a floor with μ_k = 0.3 is pushed horizontally by 50 N. Find its acceleration (g = 10 m/s²).",
        steps: ["F_N = mg = 100 N", "f_k = 0.3(100) = 30 N", "a = (50 − 30)/10"],
        answer: "2 m/s²",
      },
      check: {
        question: "A spring with k = 200 N/m is stretched 0.05 m from equilibrium. The spring force magnitude is:",
        choices: ["4 N", "10 N", "100 N", "0.25 N"],
        answerIndex: 1,
        explanation: "F = kx = 200 × 0.05 = 10 N.",
      },
    },
    {
      title: "Inclined planes",
      points: [
        "Tilt axes: one along the incline, one perpendicular to it.",
        "Component of weight along the incline = mg sin θ; perpendicular to it = mg cos θ, so F_N = mg cos θ (no other vertical forces).",
        "Without friction, a = g sin θ down the slope, independent of mass.",
      ],
      example: {
        prompt: "A 4 kg block slides down a frictionless 30° incline. Find its acceleration (g = 10 m/s²).",
        steps: ["Force along incline = mg sin 30° = 4(10)(0.5) = 20 N", "a = 20/4"],
        answer: "5 m/s²",
      },
      check: {
        question: "On a frictionless incline, the mass of a sliding block is doubled. Its acceleration:",
        choices: ["Doubles", "Halves", "Stays the same", "Becomes zero"],
        answerIndex: 2,
        explanation: "Both the force down the slope (mg sin θ) and the inertia scale with m, so a = g sin θ is unchanged.",
      },
    },
    {
      title: "Circular motion",
      points: [
        "An object moving in a circle at constant speed accelerates toward the center: a_c = v²/r.",
        "Centripetal force is not a new force; it is the net inward force supplied by tension, gravity, friction or a normal force.",
        "If the inward net force vanishes, the object moves off along a straight tangent.",
      ],
      example: {
        prompt: "A 1000 kg car rounds a curve of radius 50 m at 10 m/s. What net inward force is required?",
        steps: ["a_c = v²/r = 100/50 = 2 m/s²", "F = ma = 1000 × 2"],
        answer: "2000 N toward the center",
      },
      check: {
        question: "A car travels around a flat circular curve. What supplies the centripetal force?",
        choices: ["A centrifugal force", "The normal force", "Static friction between tires and road", "The engine's driving force"],
        answerIndex: 2,
        explanation: "On a flat road the only horizontal force pointing toward the center is the static friction of the tires.",
      },
    },
  ],
  practice: [
    {
      topic: "2.3 Newton's Third Law",
      difficulty: "easy",
      question: "A heavy truck collides head-on with a small car. During the collision, how do the magnitudes of the force of the truck on the car and the force of the car on the truck compare?",
      choices: [
        "The force on the car is larger.",
        "The force on the truck is larger.",
        "The forces are equal in magnitude.",
        "It cannot be determined without knowing the masses.",
      ],
      answerIndex: 2,
      explanation: "Newton's third law: the two forces are always equal in magnitude. The car suffers the greater acceleration because its mass is smaller.",
    },
    {
      topic: "2.5 Newton's Second Law",
      difficulty: "easy",
      question: "A 3 kg object is acted on by only two horizontal forces: 12 N toward the east and 6 N toward the west. Its acceleration is:",
      choices: ["2 m/s² east", "4 m/s² east", "6 m/s² east", "6 m/s² west"],
      answerIndex: 0,
      explanation: "Net force = 12 − 6 = 6 N east, so a = 6/3 = 2 m/s² east.",
    },
    {
      topic: "2.1 Systems and Center of Mass",
      difficulty: "easy",
      question: "A 1 kg mass is located at x = 0 and a 2 kg mass is at x = 6 m. The center of mass of the two-mass system is at:",
      choices: ["2 m", "3 m", "4.5 m", "4 m"],
      answerIndex: 3,
      explanation: "x_cm = (1·0 + 2·6)/(1 + 2) = 12/3 = 4 m.",
    },
    {
      topic: "2.7 Kinetic and Static Friction",
      difficulty: "medium",
      question:
        "A 20 kg crate rests on a floor where μ_s = 0.5 and μ_k = 0.4 (g = 10 m/s²). A person pushes horizontally with 90 N. What is the friction force on the crate?",
      choices: ["0 N", "80 N", "90 N", "100 N"],
      answerIndex: 2,
      explanation: "Maximum static friction is 0.5 × 200 = 100 N. The 90 N push is below that, so the crate stays at rest and static friction equals 90 N.",
    },
    {
      topic: "2.5 Newton's Second Law",
      difficulty: "medium",
      question:
        "A 2 kg block and a 3 kg block rest on a frictionless table, connected by a light string. A horizontal 10 N force pulls on the 3 kg block, directly away from the 2 kg block, so the string stays taut. What is the tension in the string?",
      choices: ["10 N", "6 N", "5 N", "4 N"],
      answerIndex: 3,
      explanation: "Both blocks accelerate at a = 10/5 = 2 m/s². The string alone accelerates the 2 kg block: T = 2 × 2 = 4 N.",
    },
    {
      topic: "2.8 Spring Forces",
      difficulty: "medium",
      passage: "A graph of spring force versus stretch is a straight line through the origin. At a stretch of 0.06 m the force is 12 N.",
      question: "What is the spring constant?",
      choices: ["72 N/m", "2 N/m", "200 N/m", "0.005 N/m"],
      answerIndex: 2,
      explanation: "k is the slope of the F–x graph: 12 N / 0.06 m = 200 N/m.",
    },
    {
      topic: "2.9 Circular Motion",
      difficulty: "medium",
      question:
        "A 0.2 kg ball on a string is whirled in a horizontal circle of radius 0.5 m at a constant speed of 4 m/s. What is the net force on the ball?",
      choices: ["6.4 N", "3.2 N", "1.6 N", "12.8 N"],
      answerIndex: 0,
      explanation: "F = mv²/r = 0.2 × 16 / 0.5 = 6.4 N, directed toward the center.",
    },
    {
      topic: "2.9 Circular Motion",
      difficulty: "hard",
      question: "A car drives around a flat curve of fixed radius. If the car's speed is doubled, the net inward force needed to keep it on the same circle:",
      choices: ["Doubles", "Quadruples", "Stays the same", "Increases by a factor of √2"],
      answerIndex: 1,
      explanation: "F = mv²/r depends on v², so doubling the speed quadruples the required force.",
    },
    {
      topic: "2.2 Forces and Free-Body Diagrams",
      difficulty: "hard",
      question:
        "A 60 kg person stands on a scale in an elevator that is accelerating upward at 2 m/s² (g = 10 m/s²). The scale reads:",
      choices: ["480 N", "600 N", "720 N", "1200 N"],
      answerIndex: 2,
      explanation: "Take up as positive: N − mg = ma, so N = m(g + a) = 60 × 12 = 720 N.",
    },
  ],
};

const unit3: ApUnit = {
  number: 3,
  title: "Work, Energy, and Power",
  examWeight: "18–23%",
  summary:
    "Track energy transfers using work, kinetic energy, potential energy and power, and use conservation of energy to analyze motion without solving for forces at each instant.",
  topics: [
    "3.1 Translational Kinetic Energy",
    "3.2 Work",
    "3.3 Potential Energy",
    "3.4 Conservation of Energy",
    "3.5 Power",
  ],
  slides: [
    {
      title: "Translational kinetic energy",
      points: [
        "K = ½mv²: a scalar that is never negative and depends on speed squared.",
        "Work–energy theorem: the net work on an object equals its change in kinetic energy, W_net = ΔK.",
        "Energy is measured in joules: 1 J = 1 N·m = 1 kg·m²/s².",
      ],
      example: {
        prompt: "A 2 kg cart speeds up from 3 m/s to 5 m/s. How much net work was done on it?",
        steps: ["K_i = ½(2)(9) = 9 J", "K_f = ½(2)(25) = 25 J", "W_net = 25 − 9"],
        answer: "16 J",
      },
      check: {
        question: "If an object's speed doubles, its kinetic energy:",
        choices: ["Doubles", "Triples", "Quadruples", "Stays the same"],
        answerIndex: 2,
        explanation: "K ∝ v², so doubling v multiplies K by 4.",
      },
    },
    {
      title: "Work",
      points: [
        "Work by a constant force: W = Fd cos θ, where θ is the angle between the force and the displacement.",
        "A force perpendicular to the motion does zero work; a force opposing the motion does negative work.",
        "On a force–position graph, the area under the curve is the work done.",
      ],
      example: {
        prompt: "A 20 N force at 60° above the horizontal pulls a sled 5 m along the ground. How much work does the force do?",
        steps: ["W = Fd cos θ", "W = 20 × 5 × cos 60° = 100 × 0.5"],
        answer: "50 J",
      },
      check: {
        question: "A satellite moves in a perfectly circular orbit. The work done by gravity on it during one orbit is:",
        choices: ["Positive", "Zero", "Negative", "Equal to its kinetic energy"],
        answerIndex: 1,
        explanation: "Gravity points toward the center, perpendicular to the velocity at every instant, so it does no work.",
      },
    },
    {
      title: "Potential energy",
      points: [
        "Gravitational potential energy near Earth: ΔU_g = mgΔh (choose any zero level, only changes matter).",
        "Elastic potential energy of a spring: U_s = ½kx², measured from the relaxed length.",
        "Potential energy belongs to a system of interacting objects, not to a single object.",
      ],
      example: {
        prompt: "A spring with k = 100 N/m is stretched 0.2 m. How much energy is stored?",
        steps: ["U_s = ½kx²", "U_s = ½(100)(0.04)"],
        answer: "2 J",
      },
      check: {
        question: "A spring is stretched twice as far from equilibrium as before. The stored energy becomes:",
        choices: ["Twice as large", "Three times as large", "Four times as large", "Half as large"],
        answerIndex: 2,
        explanation: "U_s ∝ x², so doubling the stretch quadruples the energy.",
      },
    },
    {
      title: "Conservation of energy",
      points: [
        "For a system with no external work and no dissipation, total mechanical energy K + U stays constant.",
        "General statement: ΔE_system = W_external; energy is transferred, never destroyed.",
        "Use energy for speeds at different heights or spring positions; it skips the path details.",
      ],
      example: {
        prompt: "A 0.5 kg ball is dropped from rest from 5 m. How fast is it moving just before it hits the ground? (g = 10 m/s²)",
        steps: ["mgh = ½mv²", "v² = 2gh = 2(10)(5) = 100"],
        answer: "10 m/s",
      },
      check: {
        question: "A frictionless roller coaster car starts from rest 20 m above the ground. Using g = 10 m/s², its speed at ground level is:",
        choices: ["10 m/s", "14 m/s", "20 m/s", "40 m/s"],
        answerIndex: 2,
        explanation: "v = √(2gh) = √(2 × 10 × 20) = √400 = 20 m/s.",
      },
    },
    {
      title: "Dissipative forces and energy accounting",
      points: [
        "Friction and drag do negative work on the moving object and raise the thermal (internal) energy of the surfaces.",
        "Include thermal energy in the system and total energy is still conserved: K_i + U_i = K_f + U_f + ΔE_thermal.",
        "Energy bar charts help track what changes form.",
      ],
      example: {
        prompt: "A 2 kg block slides from rest down a ramp 3 m high and is moving 6 m/s at the bottom. How much thermal energy is produced? (g = 10 m/s²)",
        steps: ["U_i = mgh = 2(10)(3) = 60 J", "K_f = ½(2)(36) = 36 J", "Thermal = 60 − 36"],
        answer: "24 J",
      },
      check: {
        question: "A sliding block loses mechanical energy to friction. Where does that energy go?",
        choices: [
          "It disappears",
          "It becomes thermal energy of the block and surface",
          "It becomes gravitational potential energy",
          "It is stored in the normal force",
        ],
        answerIndex: 1,
        explanation: "Energy is conserved; the lost mechanical energy increases the thermal energy of the block and the surface.",
      },
    },
    {
      title: "Power",
      points: [
        "Average power = W/Δt = ΔE/Δt, measured in watts (1 W = 1 J/s).",
        "Instantaneous power for a force along the velocity: P = Fv cos θ.",
        "At constant speed against a constant resisting force, the driving power equals force times speed.",
      ],
      example: {
        prompt: "A motor lifts a 50 kg load at a steady 2 m/s. What power does it supply? (g = 10 m/s²)",
        steps: ["F = mg = 500 N (constant speed)", "P = Fv = 500 × 2"],
        answer: "1000 W",
      },
      check: {
        question: "A machine does 600 J of work in 3 s. Its average power is:",
        choices: ["200 W", "1800 W", "600 W", "0.005 W"],
        answerIndex: 0,
        explanation: "P = W/t = 600/3 = 200 W.",
      },
    },
  ],
  practice: [
    {
      topic: "3.1 Translational Kinetic Energy",
      difficulty: "easy",
      question: "A 4 kg object moves at 3 m/s. Its kinetic energy is:",
      choices: ["12 J", "18 J", "6 J", "36 J"],
      answerIndex: 1,
      explanation: "K = ½mv² = ½(4)(9) = 18 J.",
    },
    {
      topic: "3.2 Work",
      difficulty: "easy",
      question: "A person carries a 20 kg backpack 10 m horizontally at constant velocity. The work done by the gravitational force on the backpack is:",
      choices: ["2000 J", "200 J", "−200 J", "0 J"],
      answerIndex: 3,
      explanation: "Gravity is vertical and the displacement is horizontal (θ = 90°), so W = Fd cos 90° = 0.",
    },
    {
      topic: "3.2 Work",
      difficulty: "medium",
      passage:
        "A force along the x-axis rises linearly from 0 to 10 N as the object moves from x = 0 to x = 2 m, then stays constant at 10 N from x = 2 m to x = 6 m.",
      question: "How much work does the force do from x = 0 to x = 6 m?",
      choices: ["40 J", "50 J", "60 J", "20 J"],
      answerIndex: 1,
      explanation: "Area under the F–x graph: triangle ½(2)(10) = 10 J plus rectangle (4)(10) = 40 J, total 50 J.",
    },
    {
      topic: "3.3 Potential Energy",
      difficulty: "medium",
      question: "A spring with k = 400 N/m is compressed 0.1 m from its relaxed length. The elastic potential energy stored is:",
      choices: ["2 J", "4 J", "20 J", "40 J"],
      answerIndex: 0,
      explanation: "U = ½kx² = ½(400)(0.01) = 2 J.",
    },
    {
      topic: "3.4 Conservation of Energy",
      difficulty: "medium",
      question:
        "A 0.5 kg block on a frictionless horizontal surface is pushed against a spring (k = 200 N/m) compressed 0.1 m, then released. What is the block's speed as it leaves the spring?",
      choices: ["4 m/s", "1 m/s", "0.4 m/s", "2 m/s"],
      answerIndex: 3,
      explanation: "Stored energy ½(200)(0.01) = 1 J becomes kinetic energy: ½(0.5)v² = 1, so v² = 4 and v = 2 m/s.",
    },
    {
      topic: "3.4 Conservation of Energy",
      difficulty: "hard",
      question:
        "Two identical blocks are released from rest at the tops of two frictionless ramps of equal height. Ramp A is steep and short; ramp B is gentle and long. How do the blocks' speeds at the bottoms compare?",
      choices: [
        "The block on A is faster.",
        "The block on B is faster.",
        "The speeds are equal.",
        "They cannot be compared without knowing the mass.",
      ],
      answerIndex: 2,
      explanation: "Both lose the same gravitational potential energy mgh, so both gain the same kinetic energy and have the same speed. Only the travel times differ.",
    },
    {
      topic: "3.4 Conservation of Energy",
      difficulty: "hard",
      question:
        "A 2 kg block slides from rest down a ramp 3 m high and reaches the bottom moving at 6 m/s (g = 10 m/s²). How much mechanical energy was converted to thermal energy?",
      choices: ["24 J", "36 J", "12 J", "60 J"],
      answerIndex: 0,
      explanation: "Initial U = 2(10)(3) = 60 J; final K = ½(2)(36) = 36 J. The difference, 24 J, became thermal energy.",
    },
    {
      topic: "3.5 Power",
      difficulty: "medium",
      question: "An engine does 4500 J of work in 30 s. Its average power output is:",
      choices: ["15 W", "135 W", "150 W", "1500 W"],
      answerIndex: 2,
      explanation: "P = W/t = 4500/30 = 150 W.",
    },
    {
      topic: "3.5 Power",
      difficulty: "hard",
      question: "A car moves at a constant 20 m/s on a level road against a total resistive force of 500 N. What power must the engine deliver to the wheels?",
      choices: ["25 W", "10,000 W", "500 W", "20,000 W"],
      answerIndex: 1,
      explanation: "At constant velocity the driving force equals the 500 N resistance, so P = Fv = 500 × 20 = 10,000 W.",
    },
  ],
};

const unit4: ApUnit = {
  number: 4,
  title: "Linear Momentum",
  examWeight: "10–15%",
  summary:
    "Use momentum and impulse to analyze interactions and collisions, and apply conservation of momentum to isolated systems.",
  topics: [
    "4.1 Linear Momentum",
    "4.2 Change in Momentum and Impulse",
    "4.3 Conservation of Linear Momentum",
    "4.4 Elastic and Inelastic Collisions",
  ],
  slides: [
    {
      title: "Linear momentum",
      points: [
        "Momentum p = mv is a vector pointing in the direction of the velocity; units kg·m/s.",
        "The momentum of a system is the vector sum of the momenta of its parts.",
        "Newton's second law in momentum form: F_net = Δp/Δt.",
      ],
      example: {
        prompt: "A 2 kg cart moves at +3 m/s and a 1 kg cart moves at −4 m/s. What is the system's total momentum?",
        steps: ["p₁ = 2(3) = +6 kg·m/s", "p₂ = 1(−4) = −4 kg·m/s", "p = 6 − 4"],
        answer: "+2 kg·m/s",
      },
      check: {
        question: "A 1000 kg car moves at 2 m/s and a 0.1 kg ball moves at 100 m/s. Which has more momentum?",
        choices: ["The ball", "The car", "They are equal", "Cannot be determined"],
        answerIndex: 1,
        explanation: "The car's momentum is 2000 kg·m/s; the ball's is only 10 kg·m/s.",
      },
    },
    {
      title: "Impulse",
      points: [
        "Impulse J = F_avg Δt = Δp, in N·s (same as kg·m/s).",
        "On a force–time graph, the area under the curve is the impulse.",
        "For the same Δp, a longer contact time means a smaller average force (airbags, crumple zones, catching a ball).",
      ],
      example: {
        prompt: "A 0.15 kg ball approaches a bat at 20 m/s and leaves in the opposite direction at 30 m/s. What impulse acts on the ball?",
        steps: ["Take the outgoing direction as +", "Δp = 0.15(+30) − 0.15(−20)", "Δp = 4.5 + 3.0"],
        answer: "7.5 N·s in the outgoing direction",
      },
      check: {
        question: "Stopping a moving object over a longer time, with the same change in momentum, requires:",
        choices: ["A larger average force", "A smaller average force", "A larger impulse", "A smaller impulse"],
        answerIndex: 1,
        explanation: "Impulse is fixed by Δp, so F_avg = Δp/Δt decreases when Δt increases.",
      },
    },
    {
      title: "Conservation of linear momentum",
      points: [
        "If the net external force on a system is zero, its total momentum is constant.",
        "Internal forces (collisions, explosions, push-offs) can redistribute momentum but not change the total.",
        "Conservation applies to each component separately in two dimensions.",
      ],
      example: {
        prompt: "A 60 kg skater at rest pushes off a 40 kg skater, who glides away at 3 m/s on frictionless ice. How fast does the 60 kg skater move?",
        steps: ["Initial total p = 0", "0 = 60v − 40(3)", "v = 120/60"],
        answer: "2 m/s in the opposite direction",
      },
      check: {
        question: "Two skaters push off each other on frictionless ice. The total momentum of the two-skater system:",
        choices: ["Increases", "Decreases", "Remains constant", "Depends on who pushes harder"],
        answerIndex: 2,
        explanation: "No net external force acts on the pair, so momentum is conserved. The pushes are internal.",
      },
    },
    {
      title: "Elastic and inelastic collisions",
      points: [
        "Momentum is conserved in every collision of an isolated system.",
        "Elastic: total kinetic energy is conserved. Inelastic: some kinetic energy becomes thermal or deformation energy.",
        "Perfectly inelastic: objects stick together and move with a common velocity, losing the most kinetic energy consistent with momentum conservation.",
      ],
      example: {
        prompt: "A 3 kg cart at 4 m/s hits a stationary 1 kg cart and they stick. Find the final speed and the kinetic energy lost.",
        steps: ["3(4) = (3 + 1)v, so v = 3 m/s", "K_i = ½(3)(16) = 24 J; K_f = ½(4)(9) = 18 J", "Lost = 24 − 18"],
        answer: "3 m/s; 6 J lost",
      },
      check: {
        question: "In a perfectly inelastic collision between two objects, which is conserved?",
        choices: ["Kinetic energy only", "Momentum only", "Both momentum and kinetic energy", "Neither"],
        answerIndex: 1,
        explanation: "Momentum is conserved in any isolated collision; kinetic energy is lost when the objects stick together.",
      },
    },
    {
      title: "Force–time graphs and system choices",
      points: [
        "A system's momentum can change only through external impulse; choose a system so that the interaction is internal.",
        "Compare Δp of each object separately: in an interaction, they are equal and opposite.",
        "Check results with limiting cases, such as an object much heavier than the one it hits.",
      ],
      check: {
        question: "A small ball bounces off a massive wall and returns with the same speed. Compared with simply stopping, the ball's change in momentum is:",
        choices: ["The same", "Half as large", "Twice as large", "Zero"],
        answerIndex: 2,
        explanation: "Stopping gives Δp = mv. Reversing the velocity gives Δp = m(v) − m(−v) = 2mv, twice as much.",
      },
    },
  ],
  practice: [
    {
      topic: "4.1 Linear Momentum",
      difficulty: "easy",
      question: "A 0.5 kg ball moves west at 6 m/s. Its momentum is:",
      choices: ["3 kg·m/s east", "12 kg·m/s west", "3 kg·m/s west", "18 kg·m/s west"],
      answerIndex: 2,
      explanation: "p = mv = 0.5 × 6 = 3 kg·m/s, in the direction of the velocity (west).",
    },
    {
      topic: "4.2 Change in Momentum and Impulse",
      difficulty: "easy",
      question: "A constant net force of 20 N acts on an object for 0.5 s. The impulse delivered is:",
      choices: ["40 N·s", "20 N·s", "0.025 N·s", "10 N·s"],
      answerIndex: 3,
      explanation: "J = FΔt = 20 × 0.5 = 10 N·s.",
    },
    {
      topic: "4.2 Change in Momentum and Impulse",
      difficulty: "medium",
      passage:
        "A net force on a 4 kg object that starts at rest rises linearly from 0 to 8 N during the first 1 s, then falls linearly to 0 at t = 3 s.",
      question: "What is the object's speed at t = 3 s?",
      choices: ["1.5 m/s", "3 m/s", "6 m/s", "12 m/s"],
      answerIndex: 1,
      explanation: "Impulse = area of the triangle = ½(3 s)(8 N) = 12 N·s. Then v = J/m = 12/4 = 3 m/s.",
    },
    {
      topic: "4.2 Change in Momentum and Impulse",
      difficulty: "medium",
      question: "An airbag reduces injury in a collision mainly because it:",
      choices: [
        "Reduces the passenger's change in momentum",
        "Reduces the passenger's mass",
        "Lengthens the stopping time, so the average force is smaller for the same impulse",
        "Converts the impulse into kinetic energy",
      ],
      answerIndex: 2,
      explanation: "The passenger's Δp is fixed by the crash, but F_avg = Δp/Δt falls when the stopping time Δt increases.",
    },
    {
      topic: "4.3 Conservation of Linear Momentum",
      difficulty: "medium",
      question: "A 2 kg cart moving at 6 m/s collides with a 4 kg cart at rest. They stick together. Their common speed is:",
      choices: ["1 m/s", "2 m/s", "3 m/s", "4 m/s"],
      answerIndex: 1,
      explanation: "2(6) = (2 + 4)v, so v = 12/6 = 2 m/s.",
    },
    {
      topic: "4.4 Elastic and Inelastic Collisions",
      difficulty: "hard",
      question:
        "A 2 kg cart moving at 6 m/s sticks to a 4 kg cart initially at rest. How much kinetic energy is converted to other forms?",
      choices: ["0 J", "12 J", "36 J", "24 J"],
      answerIndex: 3,
      explanation: "K_i = ½(2)(36) = 36 J. After sticking at 2 m/s, K_f = ½(6)(4) = 12 J. The loss is 24 J.",
    },
    {
      topic: "4.3 Conservation of Linear Momentum",
      difficulty: "hard",
      question:
        "A 50 kg skater (not counting the ball) stands at rest on frictionless ice and throws a 2 kg ball forward at 10 m/s relative to the ice. What is the skater's recoil speed?",
      choices: ["0.2 m/s", "4 m/s", "0.4 m/s", "0.8 m/s"],
      answerIndex: 2,
      explanation: "Total momentum stays zero: 50v = 2(10), so v = 0.4 m/s opposite the throw.",
    },
    {
      topic: "4.3 Conservation of Linear Momentum",
      difficulty: "hard",
      question:
        "A 6 kg object at rest breaks apart. A 2 kg piece moves east at 9 m/s. What is the velocity of the other 4 kg piece?",
      choices: ["4.5 m/s west", "2.25 m/s west", "9 m/s west", "4.5 m/s east"],
      answerIndex: 0,
      explanation: "Momentum starts at zero: 4v = −2(9), so v = −4.5 m/s, i.e. 4.5 m/s west.",
    },
  ],
};

const unit5: ApUnit = {
  number: 5,
  title: "Torque and Rotational Dynamics",
  examWeight: "10–15%",
  summary:
    "Extend kinematics and Newton's laws to rotation using angular quantities, torque and rotational inertia.",
  topics: [
    "5.1 Rotational Kinematics",
    "5.2 Connecting Linear and Rotational Motion",
    "5.3 Torque",
    "5.4 Rotational Inertia",
    "5.5 Rotational Equilibrium and Newton's First Law in Rotational Form",
    "5.6 Newton's Second Law in Rotational Form",
  ],
  slides: [
    {
      title: "Rotational kinematics",
      points: [
        "Angular position θ, angular velocity ω and angular acceleration α (rad, rad/s, rad/s²) mirror x, v and a.",
        "For constant α: ω = ω₀ + αt, Δθ = ω₀t + ½αt², ω² = ω₀² + 2αΔθ.",
        "One revolution = 2π rad; angular quantities have a sign set by the chosen positive rotation direction (e.g., counterclockwise).",
      ],
      example: {
        prompt: "A wheel starts from rest with α = 4 rad/s² for 3 s. Find ω and the angle turned.",
        steps: ["ω = αt = 4 × 3 = 12 rad/s", "Δθ = ½αt² = ½(4)(9)"],
        answer: "ω = 12 rad/s; Δθ = 18 rad",
      },
      check: {
        question: "A turntable's angular velocity changes from 2 rad/s to 8 rad/s in 2 s at constant acceleration. Its angular acceleration is:",
        choices: ["1.5 rad/s²", "3 rad/s²", "6 rad/s²", "12 rad/s²"],
        answerIndex: 1,
        explanation: "α = Δω/Δt = (8 − 2)/2 = 3 rad/s².",
      },
    },
    {
      title: "Connecting linear and rotational motion",
      points: [
        "For a point at distance r from the axis on a rigidly rotating object: v = ωr (tangential), a_t = αr, a_c = ω²r = v²/r.",
        "All points share the same ω and α; points farther out move faster and have a larger tangential speed.",
        "A rolling object without slipping has v_cm = ωR.",
      ],
      example: {
        prompt: "A wheel spins at 10 rad/s. How fast is a point 0.3 m from the axis moving?",
        steps: ["v = ωr = 10 × 0.3"],
        answer: "3 m/s",
      },
      check: {
        question: "For two points on a rotating disk, one near the center and one near the rim, which quantity is the same?",
        choices: ["Linear speed", "Centripetal acceleration", "Angular velocity", "Distance traveled per second"],
        answerIndex: 2,
        explanation: "Every point of a rigid rotating body has the same ω; speed and centripetal acceleration grow with r.",
      },
    },
    {
      title: "Torque",
      points: [
        "Torque measures a force's ability to rotate an object about an axis: τ = rF sin θ, where θ is the angle between r and F.",
        "Equivalent view: τ = F × (lever arm) = (perpendicular distance from axis to the line of the force) × F.",
        "Sign by direction of rotation it would cause; units N·m.",
      ],
      example: {
        prompt: "A 40 N force acts on a wrench 0.5 m from the bolt. What is the torque if the force is perpendicular to the wrench, and if it makes a 30° angle with the wrench?",
        steps: ["τ = rF sin θ", "θ = 90°: 0.5 × 40 × 1 = 20 N·m", "θ = 30°: 0.5 × 40 × 0.5 = 10 N·m"],
        answer: "20 N·m and 10 N·m",
      },
      check: {
        question: "A force applied directly along the line through the axis (pointing at the pivot) produces a torque of:",
        choices: ["The maximum value", "Half the maximum", "Zero", "Equal to F alone"],
        answerIndex: 2,
        explanation: "θ = 0 so sin θ = 0: the lever arm is zero and the force cannot twist the object.",
      },
    },
    {
      title: "Rotational inertia",
      points: [
        "Rotational inertia I measures resistance to changes in rotation; for point masses I = Σmr².",
        "I depends on how mass is distributed relative to the axis: mass far from the axis contributes much more.",
        "The same object has different I for different axes.",
      ],
      example: {
        prompt: "Two 1 kg masses sit at the ends of a light rod, each 0.5 m from an axis through the rod's center. Find I.",
        steps: ["I = Σmr² = 1(0.25) + 1(0.25)"],
        answer: "0.5 kg·m²",
      },
      check: {
        question: "A figure skater extends both arms outward. Her rotational inertia about her vertical axis:",
        choices: ["Decreases", "Increases", "Stays the same", "Becomes zero"],
        answerIndex: 1,
        explanation: "Moving mass farther from the axis increases Σmr², so I increases.",
      },
    },
    {
      title: "Rotational equilibrium",
      points: [
        "In equilibrium, Στ = 0 about any axis and ΣF = 0 (an object can be in equilibrium while at rest or rotating at constant ω).",
        "Choose a pivot that eliminates unknown forces from the torque equation.",
        "A uniform beam's weight acts at its center.",
      ],
      example: {
        prompt: "A 30 kg child sits 2 m from the pivot of a balanced seesaw. Where must a 20 kg child sit on the other side?",
        steps: ["30(2) = 20x", "x = 60/20"],
        answer: "3 m from the pivot",
      },
      check: {
        question: "A light meter stick is pivoted at its 50 cm mark. A 0.2 kg mass hangs at the 20 cm mark. Where must a 0.3 kg mass hang to balance the stick?",
        choices: ["At the 60 cm mark", "At the 70 cm mark", "At the 80 cm mark", "At the 90 cm mark"],
        answerIndex: 1,
        explanation: "The first mass is 30 cm left of the pivot: 0.2(30) = 0.3d gives d = 20 cm to the right, i.e. the 70 cm mark.",
      },
    },
    {
      title: "Newton's second law for rotation",
      points: [
        "Στ = Iα: net torque produces angular acceleration inversely proportional to rotational inertia.",
        "Combine with Στ = 0 for equilibrium, and with F = ma for pulleys and rolling.",
        "Direction of α follows the direction of the net torque.",
      ],
      example: {
        prompt: "A net torque of 12 N·m acts on a wheel with I = 3 kg·m². Find α.",
        steps: ["α = Στ/I = 12/3"],
        answer: "4 rad/s²",
      },
      check: {
        question: "The same net torque is applied to two disks. Disk B has twice the rotational inertia of disk A. Compared with A, B's angular acceleration is:",
        choices: ["Twice as large", "The same", "Half as large", "Four times smaller"],
        answerIndex: 2,
        explanation: "α = Στ/I, so doubling I halves α.",
      },
    },
  ],
  practice: [
    {
      topic: "5.1 Rotational Kinematics",
      difficulty: "easy",
      question: "A fan starts from rest and has a constant angular acceleration of 2 rad/s² for 5 s. Its final angular velocity is:",
      choices: ["2.5 rad/s", "7 rad/s", "10 rad/s", "25 rad/s"],
      answerIndex: 2,
      explanation: "ω = αt = 2 × 5 = 10 rad/s.",
    },
    {
      topic: "5.1 Rotational Kinematics",
      difficulty: "medium",
      question: "A disk rotating at 8 rad/s slows uniformly to rest with an angular acceleration of −4 rad/s². Through how many radians does it turn while stopping?",
      choices: ["8 rad", "2 rad", "4 rad", "16 rad"],
      answerIndex: 0,
      explanation: "ω² = ω₀² + 2αΔθ gives 0 = 64 − 8Δθ, so Δθ = 8 rad.",
    },
    {
      topic: "5.2 Connecting Linear and Rotational Motion",
      difficulty: "medium",
      question: "A bicycle wheel of radius 0.4 m rotates at 15 rad/s. How fast does a point on the rim move?",
      choices: ["0.027 m/s", "15 m/s", "37.5 m/s", "6 m/s"],
      answerIndex: 3,
      explanation: "v = ωr = 15 × 0.4 = 6 m/s.",
    },
    {
      topic: "5.3 Torque",
      difficulty: "easy",
      question: "A 30 N force is applied perpendicular to a lever arm at a distance of 0.2 m from the pivot. The torque is:",
      choices: ["0.67 N·m", "6 N·m", "50 N·m", "150 N·m"],
      answerIndex: 1,
      explanation: "τ = rF = 0.2 × 30 = 6 N·m.",
    },
    {
      topic: "5.3 Torque",
      difficulty: "medium",
      question: "A 20 N force is applied to the end of a 0.6 m wrench at an angle of 30° to the wrench's length. The torque about the bolt is:",
      choices: ["12 N·m", "10.4 N·m", "6 N·m", "3 N·m"],
      answerIndex: 2,
      explanation: "τ = rF sin θ = 0.6 × 20 × 0.5 = 6 N·m.",
    },
    {
      topic: "5.4 Rotational Inertia",
      difficulty: "medium",
      question: "Two 2 kg point masses are fixed at distances of 1 m and 3 m from a rotation axis. The total rotational inertia about that axis is:",
      choices: ["10 kg·m²", "20 kg·m²", "40 kg·m²", "8 kg·m²"],
      answerIndex: 1,
      explanation: "I = Σmr² = 2(1²) + 2(3²) = 2 + 18 = 20 kg·m².",
    },
    {
      topic: "5.5 Rotational Equilibrium and Newton's First Law in Rotational Form",
      difficulty: "hard",
      question:
        "A light rod is pivoted at its midpoint. A 6 kg mass hangs 0.5 m left of the pivot. At what distance to the right must a 4 kg mass hang to keep the rod balanced?",
      choices: ["0.33 m", "0.5 m", "1.5 m", "0.75 m"],
      answerIndex: 3,
      explanation: "Στ = 0: 6(0.5) = 4x, so x = 3/4 = 0.75 m.",
    },
    {
      topic: "5.6 Newton's Second Law in Rotational Form",
      difficulty: "hard",
      question: "A disk with rotational inertia 0.5 kg·m² is acted on by a net torque of 3 N·m, starting from rest. How long does it take to reach 12 rad/s?",
      choices: ["0.5 s", "1 s", "2 s", "4 s"],
      answerIndex: 2,
      explanation: "α = τ/I = 3/0.5 = 6 rad/s². Then t = ω/α = 12/6 = 2 s.",
    },
  ],
};

const unit6: ApUnit = {
  number: 6,
  title: "Energy and Momentum of Rotating Systems",
  examWeight: "5–8%",
  summary:
    "Apply energy and angular momentum ideas to spinning objects, rolling motion and orbiting satellites.",
  topics: [
    "6.1 Rotational Kinetic Energy",
    "6.2 Torque and Work",
    "6.3 Angular Momentum and Angular Impulse",
    "6.4 Conservation of Angular Momentum",
    "6.5 Rolling",
    "6.6 Motion of Orbiting Satellites",
  ],
  slides: [
    {
      title: "Rotational kinetic energy",
      points: [
        "A rotating rigid object has kinetic energy K = ½Iω².",
        "For an object moving and rotating, total K = ½mv_cm² + ½Iω².",
        "K depends on ω², so doubling the spin rate quadruples the kinetic energy.",
      ],
      example: {
        prompt: "A flywheel has I = 0.4 kg·m² and spins at 5 rad/s. Find its kinetic energy.",
        steps: ["K = ½Iω² = ½(0.4)(25)"],
        answer: "5 J",
      },
      check: {
        question: "If a spinning disk's angular velocity doubles, its rotational kinetic energy:",
        choices: ["Doubles", "Quadruples", "Stays the same", "Halves"],
        answerIndex: 1,
        explanation: "K = ½Iω² ∝ ω², so doubling ω multiplies K by 4.",
      },
    },
    {
      title: "Torque and work",
      points: [
        "Work by a constant torque: W = τΔθ (θ in radians).",
        "Work–energy for rotation: W_net = ΔK_rot.",
        "Power delivered by a torque: P = τω.",
      ],
      example: {
        prompt: "A 6 N·m torque turns a shaft through 2 rad. How much work does the torque do?",
        steps: ["W = τΔθ = 6 × 2"],
        answer: "12 J",
      },
      check: {
        question: "A motor applies a constant 10 N·m of torque to a shaft spinning at 20 rad/s. The power delivered is:",
        choices: ["0.5 W", "30 W", "200 W", "2000 W"],
        answerIndex: 2,
        explanation: "P = τω = 10 × 20 = 200 W.",
      },
    },
    {
      title: "Angular momentum and angular impulse",
      points: [
        "Angular momentum of a rigid object: L = Iω. For a point mass moving past a pivot: L = mvr sin θ (r sin θ is the perpendicular distance).",
        "Angular impulse: τΔt = ΔL.",
        "A particle moving in a straight line can still have angular momentum about a point not on its path.",
      ],
      example: {
        prompt: "A disk has I = 2 kg·m² and ω = 3 rad/s. A constant 4 N·m torque then acts for 2 s in the same direction. Find ΔL.",
        steps: ["L_i = 2 × 3 = 6 kg·m²/s", "ΔL = τΔt = 4 × 2"],
        answer: "ΔL = 8 kg·m²/s",
      },
      check: {
        question: "A 2 kg mass moves at 3 m/s in a circle of radius 0.5 m. Its angular momentum about the center is:",
        choices: ["1.5 kg·m²/s", "3 kg·m²/s", "6 kg·m²/s", "12 kg·m²/s"],
        answerIndex: 1,
        explanation: "L = mvr = 2 × 3 × 0.5 = 3 kg·m²/s.",
      },
    },
    {
      title: "Conservation of angular momentum",
      points: [
        "With zero net external torque, L = Iω is constant: if I decreases, ω increases.",
        "Kinetic energy is generally not conserved in such changes; the internal work done to change I changes K.",
        "Examples: a diver tucking, a skater pulling in her arms, a student on a rotating stool.",
      ],
      example: {
        prompt: "A skater spins at 2 rad/s with I = 4 kg·m², then pulls in her arms so I = 2 kg·m². Find her new ω and the change in K.",
        steps: ["I₁ω₁ = I₂ω₂, so ω₂ = 4(2)/2 = 4 rad/s", "K₁ = ½(4)(4) = 8 J; K₂ = ½(2)(16) = 16 J"],
        answer: "ω = 4 rad/s; K doubles from 8 J to 16 J",
      },
      check: {
        question: "A spinning skater pulls in her arms. Her angular momentum and angular speed:",
        choices: [
          "L stays constant; ω increases",
          "L increases; ω stays constant",
          "L decreases; ω increases",
          "Both stay constant",
        ],
        answerIndex: 0,
        explanation: "No external torque, so L is constant. Her I decreases, so ω must increase.",
      },
    },
    {
      title: "Rolling",
      points: [
        "Rolling without slipping: v_cm = ωR, and the contact point is momentarily at rest.",
        "Total kinetic energy = ½mv² + ½Iω²; for a solid disk (I = ½mR²) this is ¾mv².",
        "Objects with smaller I/(mR²) roll down an incline faster because less energy goes into spinning.",
      ],
      example: {
        prompt: "A 2 kg solid cylinder rolls without slipping at 4 m/s. What is its total kinetic energy? (I = ½mR²)",
        steps: ["K_trans = ½(2)(16) = 16 J", "K_rot = ½(½mR²)(v/R)² = ¼mv² = 8 J", "K = 16 + 8"],
        answer: "24 J",
      },
      check: {
        question: "A solid disk and a hoop of equal mass and radius are released from rest at the top of an incline and roll without slipping. Which reaches the bottom first?",
        choices: ["The hoop", "The disk", "They tie", "It depends on the mass"],
        answerIndex: 1,
        explanation: "The disk has smaller I/(mR²), so less of its energy is rotational and it gains translational speed faster.",
      },
    },
    {
      title: "Orbiting satellites",
      points: [
        "Gravity supplies the centripetal force for a circular orbit: GMm/r² = mv²/r.",
        "Angular momentum about the central body is conserved because gravity exerts no torque about it: mvr is constant at perigee and apogee.",
        "In an elliptical orbit, the satellite moves fastest at closest approach and slowest at farthest.",
      ],
      example: {
        prompt: "A satellite passes perigee (r = 7×10⁶ m) at 8 km/s. How fast is it at apogee (r = 14×10⁶ m)?",
        steps: ["mv₁r₁ = mv₂r₂", "v₂ = 8 × (7/14)"],
        answer: "4 km/s",
      },
      check: {
        question: "In an elliptical orbit, where is the satellite's speed greatest?",
        choices: ["At the farthest point", "At the closest point", "Midway between", "The speed is constant"],
        answerIndex: 1,
        explanation: "Angular momentum mvr is conserved, so the smallest r gives the largest v.",
      },
    },
  ],
  practice: [
    {
      topic: "6.1 Rotational Kinetic Energy",
      difficulty: "easy",
      question: "A wheel has rotational inertia 2 kg·m² and angular velocity 3 rad/s. Its rotational kinetic energy is:",
      choices: ["6 J", "9 J", "18 J", "12 J"],
      answerIndex: 1,
      explanation: "K = ½Iω² = ½(2)(9) = 9 J.",
    },
    {
      topic: "6.1 Rotational Kinetic Energy",
      difficulty: "medium",
      question: "A spinning disk has 20 J of rotational kinetic energy. If its angular velocity is tripled, with I unchanged, its kinetic energy becomes:",
      choices: ["60 J", "90 J", "120 J", "180 J"],
      answerIndex: 3,
      explanation: "K ∝ ω², so tripling ω gives 9 × 20 = 180 J.",
    },
    {
      topic: "6.2 Torque and Work",
      difficulty: "medium",
      question:
        "A constant 5 N·m torque turns a wheel (I = 2.5 kg·m²) through 4 rad starting from rest. What is the wheel's final angular speed?",
      choices: ["8 rad/s", "16 rad/s", "4 rad/s", "2 rad/s"],
      answerIndex: 2,
      explanation: "W = τΔθ = 20 J = ½Iω² = 1.25ω², so ω² = 16 and ω = 4 rad/s.",
    },
    {
      topic: "6.3 Angular Momentum and Angular Impulse",
      difficulty: "easy",
      question: "A 2 kg point mass moves at 3 m/s in a circle of radius 0.5 m. Its angular momentum about the center is:",
      choices: ["3 kg·m²/s", "1.5 kg·m²/s", "6 kg·m²/s", "12 kg·m²/s"],
      answerIndex: 0,
      explanation: "L = mvr = 2 × 3 × 0.5 = 3 kg·m²/s.",
    },
    {
      topic: "6.4 Conservation of Angular Momentum",
      difficulty: "medium",
      question: "A spinning student on a frictionless stool rotates at 3 rad/s. She pulls in her arms, reducing her rotational inertia to one-third of its original value. Her new angular speed is:",
      choices: ["1 rad/s", "6 rad/s", "9 rad/s", "27 rad/s"],
      answerIndex: 2,
      explanation: "L = Iω is conserved: ω₂ = ω₁(I₁/I₂) = 3 × 3 = 9 rad/s.",
    },
    {
      topic: "6.4 Conservation of Angular Momentum",
      difficulty: "hard",
      question: "In the previous situation (I reduced to one-third, no external torque), what happens to the student's rotational kinetic energy?",
      choices: ["It is unchanged.", "It becomes 9 times larger.", "It decreases to one-third.", "It triples."],
      answerIndex: 3,
      explanation: "K = L²/(2I). With L constant and I reduced to I/3, K triples. The extra energy comes from work her muscles do pulling the arms inward.",
    },
    {
      topic: "6.5 Rolling",
      difficulty: "hard",
      question:
        "A hoop and a solid disk of equal mass and radius are released from rest at the top of an incline and roll without slipping. Which statement is correct?",
      choices: [
        "They reach the bottom at the same time.",
        "The hoop arrives first.",
        "The arrival order depends on the radius.",
        "The disk arrives first.",
      ],
      answerIndex: 3,
      explanation: "a = g sin θ / (1 + I/mR²): the disk (I/mR² = ½) accelerates faster than the hoop (I/mR² = 1), independent of mass and radius.",
    },
    {
      topic: "6.6 Motion of Orbiting Satellites",
      difficulty: "hard",
      question: "A satellite in an elliptical orbit moves at speed v at perigee, at distance r from the planet's center. What is its speed at apogee, at distance 3r?",
      choices: ["v/9", "v/3", "v", "3v"],
      answerIndex: 1,
      explanation: "Gravity exerts no torque about the planet's center, so mvr is constant: v·r = v′·3r gives v′ = v/3.",
    },
  ],
};

const unit7: ApUnit = {
  number: 7,
  title: "Oscillations",
  examWeight: "5–8%",
  summary:
    "Analyze simple harmonic motion of springs and pendulums: restoring forces, period and frequency, graphs, and energy exchange.",
  topics: [
    "7.1 Defining Simple Harmonic Motion (SHM)",
    "7.2 Frequency and Period of SHM",
    "7.3 Representing and Analyzing SHM",
    "7.4 Energy of Simple Harmonic Oscillators",
  ],
  slides: [
    {
      title: "Defining simple harmonic motion",
      points: [
        "SHM occurs when the net force is a restoring force proportional to displacement from equilibrium and directed toward it: F = −kx.",
        "Acceleration is therefore a = −(k/m)x: it is zero at equilibrium and maximum at the extremes.",
        "Amplitude A is the maximum displacement from equilibrium.",
      ],
      check: {
        question: "A mass on a spring oscillates in SHM. At the point of maximum displacement, the mass's velocity and acceleration are:",
        choices: [
          "Both zero",
          "Both maximum",
          "Velocity maximum, acceleration zero",
          "Velocity zero, acceleration maximum",
        ],
        answerIndex: 3,
        explanation: "At the turning point the mass momentarily stops, but the spring force (and hence the acceleration) is largest there.",
      },
    },
    {
      title: "Period and frequency",
      points: [
        "Period T is the time per cycle; frequency f = 1/T in hertz.",
        "Mass–spring: T = 2π√(m/k). Simple pendulum (small angles): T = 2π√(L/g).",
        "Period does not depend on amplitude for SHM, and a pendulum's period does not depend on its mass.",
      ],
      example: {
        prompt: "A 0.5 kg mass on a spring with k = 200 N/m oscillates. Find the period.",
        steps: ["T = 2π√(m/k) = 2π√(0.5/200)", "√0.0025 = 0.05", "T = 2π(0.05)"],
        answer: "≈ 0.31 s",
      },
      check: {
        question: "The mass on a vertical or horizontal spring is quadrupled. The period of oscillation:",
        choices: ["Doubles", "Quadruples", "Is halved", "Is unchanged"],
        answerIndex: 0,
        explanation: "T ∝ √m, so quadrupling m multiplies T by 2.",
      },
    },
    {
      title: "Representing and analyzing SHM",
      points: [
        "Position is sinusoidal: for a start at maximum displacement, x = A cos(2πt/T).",
        "Velocity is zero at the extremes and maximum in magnitude at equilibrium; acceleration is opposite in sign to x.",
        "On an x–t graph, slope is v; on a v–t graph, slope is a. Velocity graph is shifted a quarter period from position.",
      ],
      check: {
        question: "On a position–time graph of SHM, when is the object moving with the greatest speed?",
        choices: [
          "At the maximum and minimum of the curve",
          "When the curve crosses x = 0",
          "Whenever the curve is above the axis",
          "At all times; speed is constant",
        ],
        answerIndex: 1,
        explanation: "The steepest slope occurs at the equilibrium crossings, where speed is greatest.",
      },
    },
    {
      title: "Energy of simple harmonic oscillators",
      points: [
        "Total energy of a spring oscillator is constant: E = ½kA² = ½mv² + ½kx².",
        "At equilibrium all energy is kinetic: v_max = A√(k/m). At the extremes all energy is potential.",
        "Energy is proportional to A²: doubling amplitude quadruples the energy but leaves the period unchanged.",
      ],
      example: {
        prompt: "A 1 kg mass on a k = 100 N/m spring has amplitude 0.2 m. Find the total energy and maximum speed.",
        steps: ["E = ½kA² = ½(100)(0.04) = 2 J", "v_max = A√(k/m) = 0.2 × 10"],
        answer: "E = 2 J; v_max = 2 m/s",
      },
      check: {
        question: "When a spring oscillator is at half its amplitude, what fraction of its total energy is elastic potential energy?",
        choices: ["1/8", "1/4", "1/2", "3/4"],
        answerIndex: 1,
        explanation: "U = ½kx² ∝ x². At x = A/2, U = (1/4)(½kA²), so one-fourth of the total.",
      },
    },
    {
      title: "Pendulums and experiments",
      points: [
        "For small angles (under about 15°), a pendulum is approximately SHM with T = 2π√(L/g).",
        "A graph of T² versus L is a straight line through the origin with slope 4π²/g; use it to find g.",
        "Vary one quantity at a time and measure many periods to reduce timing error.",
      ],
      example: {
        prompt: "A T² versus L graph has a slope of 4.0 s²/m. What value of g does it indicate?",
        steps: ["slope = 4π²/g", "g = 4π²/4.0 = 39.5/4.0"],
        answer: "≈ 9.9 m/s²",
      },
      check: {
        question: "Which change to a simple pendulum would NOT change its period (small angles)?",
        choices: [
          "Using a longer string",
          "Taking it to a location with different g",
          "Replacing the bob with one of twice the mass",
          "Shortening the string",
        ],
        answerIndex: 2,
        explanation: "The period depends on L and g only, not on the bob's mass.",
      },
    },
  ],
  practice: [
    {
      topic: "7.2 Frequency and Period of SHM",
      difficulty: "easy",
      question: "An oscillator completes 20 full cycles in 10 s. Its period is:",
      choices: ["0.2 s", "0.5 s", "2 s", "20 s"],
      answerIndex: 1,
      explanation: "f = 20/10 = 2 Hz, so T = 1/f = 0.5 s.",
    },
    {
      topic: "7.1 Defining Simple Harmonic Motion (SHM)",
      difficulty: "easy",
      question: "A block oscillates on a horizontal spring on a frictionless surface. At the instant it is at its maximum displacement from equilibrium:",
      choices: [
        "Its speed and acceleration are both zero.",
        "Its speed and acceleration are both at their maxima.",
        "Its speed is at a maximum and its acceleration is zero.",
        "Its speed is zero and its acceleration is at a maximum.",
      ],
      answerIndex: 3,
      explanation: "The block is momentarily at rest at the extreme, and the restoring force there is largest.",
    },
    {
      topic: "7.2 Frequency and Period of SHM",
      difficulty: "medium",
      question: "A 4 kg mass hangs on a spring of k = 100 N/m and oscillates. The period is approximately:",
      choices: ["0.20 s", "0.63 s", "1.26 s", "6.3 s"],
      answerIndex: 2,
      explanation: "T = 2π√(m/k) = 2π√(0.04) = 2π(0.2) ≈ 1.26 s.",
    },
    {
      topic: "7.2 Frequency and Period of SHM",
      difficulty: "medium",
      question: "A simple pendulum is moved to a planet where g is one-fourth of its value on Earth. The pendulum's period becomes:",
      choices: ["Half as large", "Unchanged", "Four times as large", "Twice as large"],
      answerIndex: 3,
      explanation: "T = 2π√(L/g) ∝ 1/√g. With g/4, T is multiplied by √4 = 2.",
    },
    {
      topic: "7.4 Energy of Simple Harmonic Oscillators",
      difficulty: "medium",
      question: "A spring (k = 50 N/m) oscillator has an amplitude of 0.4 m. What is its total mechanical energy?",
      choices: ["4 J", "2 J", "8 J", "20 J"],
      answerIndex: 0,
      explanation: "E = ½kA² = ½(50)(0.16) = 4 J.",
    },
    {
      topic: "7.4 Energy of Simple Harmonic Oscillators",
      difficulty: "hard",
      question: "A 2 kg block on a spring of k = 200 N/m oscillates with amplitude 0.1 m. What is its speed as it passes through equilibrium?",
      choices: ["0.1 m/s", "10 m/s", "1 m/s", "20 m/s"],
      answerIndex: 2,
      explanation: "½kA² = ½mv²: v = A√(k/m) = 0.1 × √100 = 1 m/s.",
    },
    {
      topic: "7.3 Representing and Analyzing SHM",
      difficulty: "hard",
      passage:
        "The position of a mass on a spring is x = 0.2 cos(πt), where x is in meters and t is in seconds. The mass is at x = +0.2 m at t = 0.",
      question: "Which describes the mass at t = 0.5 s?",
      choices: [
        "Passing equilibrium, moving in the negative direction at maximum speed",
        "At x = +0.2 m, momentarily at rest",
        "Passing equilibrium, moving in the positive direction at maximum speed",
        "At x = −0.2 m, momentarily at rest",
      ],
      answerIndex: 0,
      explanation: "At t = 0.5 s, x = 0.2 cos(π/2) = 0. The period is 2 s, so this is a quarter cycle after the positive extreme: the mass moves toward negative x at maximum speed.",
    },
    {
      topic: "7.4 Energy of Simple Harmonic Oscillators",
      difficulty: "hard",
      question: "A mass on a spring oscillates with amplitude A. The amplitude is doubled. Which statement about the new motion is correct?",
      choices: [
        "The period doubles and the maximum speed doubles.",
        "The period is unchanged and the maximum speed is unchanged.",
        "The period is unchanged and the maximum speed doubles.",
        "The period doubles and the maximum speed is unchanged.",
      ],
      answerIndex: 2,
      explanation: "Period depends only on m and k. The maximum speed A√(k/m) is proportional to A, so it doubles (and total energy quadruples).",
    },
  ],
};

const unit8: ApUnit = {
  number: 8,
  title: "Fluids",
  examWeight: "10–15%",
  summary:
    "Relate density, pressure and buoyancy in static fluids, and use continuity and Bernoulli's equation for moving fluids.",
  topics: [
    "8.1 Internal Structure and Density",
    "8.2 Pressure",
    "8.3 Fluids and Newton's Laws",
    "8.4 Fluids and Conservation Laws",
  ],
  slides: [
    {
      title: "Density",
      points: [
        "Density ρ = m/V, in kg/m³; water is about 1000 kg/m³.",
        "Density is a property of the material (for uniform samples), independent of the sample's size.",
        "Compare densities to predict floating or sinking.",
      ],
      example: {
        prompt: "A block has mass 0.6 kg and volume 400 cm³ (4 × 10⁻⁴ m³). Find its density.",
        steps: ["ρ = m/V = 0.6/(4 × 10⁻⁴)"],
        answer: "1500 kg/m³",
      },
      check: {
        question: "A solid block is cut in half. The density of each half is:",
        choices: ["Half the original", "Double the original", "The same as the original", "Zero"],
        answerIndex: 2,
        explanation: "Both mass and volume halve, so m/V is unchanged.",
      },
    },
    {
      title: "Pressure",
      points: [
        "Pressure P = F/A (perpendicular force per area), in pascals (N/m²).",
        "In a static fluid of uniform density: P = P₀ + ρgh at depth h.",
        "Pressure at the same depth in a connected fluid is the same, regardless of container shape.",
      ],
      example: {
        prompt: "What is the gauge pressure at 5 m depth in water? (ρ = 1000 kg/m³, g = 10 m/s²)",
        steps: ["P_gauge = ρgh = 1000 × 10 × 5"],
        answer: "50,000 Pa",
      },
      check: {
        question: "Two connected containers of different shapes hold the same water at the same level. The pressure at the bottom of each is:",
        choices: [
          "Greater in the wider container",
          "Greater in the narrower container",
          "The same",
          "Zero in the narrower one",
        ],
        answerIndex: 2,
        explanation: "Pressure depends on depth, density and g only, not on container shape or volume.",
      },
    },
    {
      title: "Buoyancy",
      points: [
        "Buoyant force = weight of displaced fluid: F_B = ρ_fluid V_displaced g, directed upward.",
        "A floating object has F_B equal to its weight, so the submerged fraction = ρ_object/ρ_fluid.",
        "Apparent weight of a submerged object = true weight − F_B.",
      ],
      example: {
        prompt: "A rock of volume 2 × 10⁻³ m³ is fully submerged in water. Find the buoyant force. (g = 10 m/s²)",
        steps: ["F_B = ρVg = 1000 × 0.002 × 10"],
        answer: "20 N",
      },
      check: {
        question: "A wooden block of density 600 kg/m³ floats in water. What fraction of its volume is submerged?",
        choices: ["40%", "60%", "100%", "It depends on the block's mass"],
        answerIndex: 1,
        explanation: "Fraction = ρ_block/ρ_water = 600/1000 = 0.6.",
      },
    },
    {
      title: "Continuity",
      points: [
        "For an incompressible fluid in steady flow, the volume flow rate is constant: A₁v₁ = A₂v₂.",
        "A fluid speeds up where the pipe narrows and slows where it widens.",
        "Mass flow is also conserved, which is why the equation works for any incompressible fluid.",
      ],
      example: {
        prompt: "Water flows at 2 m/s in a pipe of cross-section 4 cm² into a section of 1 cm². How fast does it flow in the narrow section?",
        steps: ["A₁v₁ = A₂v₂", "v₂ = (4 × 2)/1"],
        answer: "8 m/s",
      },
      check: {
        question: "Water flows in a pipe that gradually widens to twice its original cross-sectional area. The water's speed in the wide section is:",
        choices: ["Doubled", "Halved", "Unchanged", "Four times as large"],
        answerIndex: 1,
        explanation: "A₁v₁ = A₂v₂ with A₂ = 2A₁ gives v₂ = v₁/2.",
      },
    },
    {
      title: "Bernoulli's equation",
      points: [
        "Energy conservation along a streamline: P + ½ρv² + ρgy = constant.",
        "At the same height, faster flow means lower pressure.",
        "Torricelli: for an open tank with a small hole at depth h, the exit speed is v = √(2gh).",
      ],
      example: {
        prompt: "In a horizontal pipe, water speeds up from 2 m/s to 8 m/s. By how much does the pressure drop? (ρ = 1000 kg/m³)",
        steps: ["ΔP = ½ρ(v₂² − v₁²)", "ΔP = ½(1000)(64 − 4)"],
        answer: "30,000 Pa lower in the fast section",
      },
      check: {
        question: "Water flows steadily through a horizontal pipe that has a narrow section. Compared with the wide section, the pressure in the narrow section is:",
        choices: ["Higher", "Lower", "The same", "Not determined by Bernoulli's equation"],
        answerIndex: 1,
        explanation: "The water is faster in the narrow part, and at constant height Bernoulli's equation gives lower pressure there.",
      },
    },
  ],
  practice: [
    {
      topic: "8.1 Internal Structure and Density",
      difficulty: "easy",
      question: "A solid piece of metal has a mass of 2.7 kg and a volume of 1.0 × 10⁻³ m³. Its density is:",
      choices: ["2,700 kg/m³", "270 kg/m³", "27 kg/m³", "0.0027 kg/m³"],
      answerIndex: 0,
      explanation: "ρ = m/V = 2.7/0.001 = 2700 kg/m³.",
    },
    {
      topic: "8.2 Pressure",
      difficulty: "easy",
      question: "A 600 N person stands on a floor, with a total contact area of 0.03 m² between her shoes and the floor. The pressure she exerts is:",
      choices: ["18 Pa", "2,000 Pa", "20,000 Pa", "180,000 Pa"],
      answerIndex: 2,
      explanation: "P = F/A = 600/0.03 = 20,000 Pa.",
    },
    {
      topic: "8.2 Pressure",
      difficulty: "medium",
      question:
        "At the surface of a lake the pressure is 1.0 × 10⁵ Pa. What is the absolute pressure at a depth of 10 m? (ρ = 1000 kg/m³, g = 10 m/s²)",
      choices: ["1.0 × 10⁵ Pa", "2.0 × 10⁵ Pa", "1.0 × 10⁶ Pa", "1.01 × 10⁵ Pa"],
      answerIndex: 1,
      explanation: "P = P₀ + ρgh = 1.0 × 10⁵ + (1000)(10)(10) = 2.0 × 10⁵ Pa.",
    },
    {
      topic: "8.3 Fluids and Newton's Laws",
      difficulty: "medium",
      question: "A block of volume 3 × 10⁻³ m³ is fully submerged in water. What is the buoyant force on it? (ρ_water = 1000 kg/m³, g = 10 m/s²)",
      choices: ["3 N", "300 N", "30 N", "3000 N"],
      answerIndex: 2,
      explanation: "F_B = ρ_water V g = 1000 × 0.003 × 10 = 30 N.",
    },
    {
      topic: "8.3 Fluids and Newton's Laws",
      difficulty: "medium",
      question: "A uniform wooden block with a density of 600 kg/m³ floats in water. What fraction of the block is below the water line?",
      choices: ["40%", "100%", "30%", "60%"],
      answerIndex: 3,
      explanation: "Floating equilibrium: ρ_block V g = ρ_water V_sub g, so V_sub/V = 600/1000 = 0.6.",
    },
    {
      topic: "8.3 Fluids and Newton's Laws",
      difficulty: "hard",
      question:
        "An object weighs 50 N in air and has an apparent weight of 30 N when fully submerged in water. What is the object's density? (ρ_water = 1000 kg/m³, g = 10 m/s²)",
      choices: ["2,500 kg/m³", "1,500 kg/m³", "2,000 kg/m³", "5,000 kg/m³"],
      answerIndex: 0,
      explanation: "F_B = 50 − 30 = 20 N, so V = 20/(1000 × 10) = 2 × 10⁻³ m³. The mass is 5 kg, so ρ = 5/0.002 = 2500 kg/m³.",
    },
    {
      topic: "8.4 Fluids and Conservation Laws",
      difficulty: "medium",
      question: "Water flows at 6 m/s through a pipe section of area 3 cm² into a section of area 12 cm². Its speed in the wider section is:",
      choices: ["24 m/s", "1.5 m/s", "3 m/s", "12 m/s"],
      answerIndex: 1,
      explanation: "A₁v₁ = A₂v₂ gives v₂ = (3 × 6)/12 = 1.5 m/s.",
    },
    {
      topic: "8.4 Fluids and Conservation Laws",
      difficulty: "hard",
      question: "Water flows steadily through a horizontal pipe that narrows. How does the pressure in the narrow section compare with that in the wide section?",
      choices: [
        "It is greater in the narrow section, since the water moves faster there.",
        "It is equal in both, since the pipe is horizontal.",
        "It is greater in the wide section, since the water moves slower there.",
        "It cannot be compared without knowing the pipe length.",
      ],
      answerIndex: 2,
      explanation: "Continuity makes the water faster in the narrow section; at constant height, Bernoulli's equation then gives a lower pressure there.",
    },
    {
      topic: "8.4 Fluids and Conservation Laws",
      difficulty: "hard",
      question:
        "A large open tank of water has a small hole 1.8 m below the water surface. Ignoring viscosity, how fast does water leave the hole? (g = 10 m/s²)",
      choices: ["3 m/s", "9 m/s", "6 m/s", "18 m/s"],
      answerIndex: 2,
      explanation: "Bernoulli between the surface and the hole gives v = √(2gh) = √(2 × 10 × 1.8) = √36 = 6 m/s.",
    },
  ],
};

export const course: ApCourse = {
  slug: "ap-physics-1",
  name: "AP Physics 1: Algebra-Based",
  tagline: "Forces, energy and rotation: model the motion of everything from falling balls to spinning skaters.",
  accent: "blue",
  examFormat: [
    "Total exam time: 3 hours, calculator allowed on both sections",
    "Section I: 42 multiple-choice questions · 85 min · 50% of score",
    "Section II: 4 free-response questions · 95 min · 50% of score",
    "FRQ 1: Mathematical Routines · FRQ 2: Translation Between Representations · FRQ 3: Experimental Design and Analysis · FRQ 4: Qualitative/Quantitative Translation",
  ],
  cedUrl: "https://apcentral.collegeboard.org/pdf/ap-physics-1-course-and-exam-description.pdf",
  sources: [
    "https://apcentral.collegeboard.org/courses/ap-physics-1",
    "https://apcentral.collegeboard.org/pdf/ap-physics-1-course-and-exam-description.pdf",
  ],
  units: [unit1, unit2, unit3, unit4, unit5, unit6, unit7, unit8],
};
