import type { ApCourse } from "../types";

export const course: ApCourse = {
  slug: "ap-statistics",
  name: "AP Statistics",
  tagline: "Turn messy data into evidence you can defend.",
  accent: "teal",
  examFormat: [
    "Total exam time: 3 hours. A graphing calculator with statistical capabilities is expected for both sections; formulas and tables are provided.",
    "Section I: 42 multiple-choice questions · 90 min · 50% of score (discrete and set-based questions)",
    "Section II: 4 free-response questions · 90 min · 50% of score (each question 12.5%, scored out of 10 points)",
    "FRQ 1: Multi-focus on Practices 1 and 2 (formulate questions, collect data)",
    "FRQ 2: Multi-focus on Practices 3 and 4 (analyze data, interpret results)",
    "FRQ 3: Inference (a hypothesis test or a confidence interval)",
    "FRQ 4: Multi-focus on Practices 2, 3, and 4",
    "Multiple-choice weighting by unit: U1 20–30% · U2 15–25% · U3 15–25% · U4 10–20% · U5 10–20%",
  ],
  cedUrl: "https://apcentral.collegeboard.org/courses/ap-statistics",
  sources: [
    "https://apcentral.collegeboard.org/media/pdf/ap-statistics-course-and-exam-description.pdf",
    "https://apcentral.collegeboard.org/courses/ap-statistics/exam",
  ],
  units: [
    // ───────────────────────── UNIT 1 ─────────────────────────
    {
      number: 1,
      title: "Exploring One-Variable Data and Collecting Data",
      examWeight: "20–30%",
      summary:
        "Learn to ask investigative questions, describe distributions of one variable with graphs and summary statistics, and understand how sampling and experimental design determine what conclusions a study can support.",
      topics: [
        "1.1 Introducing Statistics: What Can We Learn from Data?",
        "1.2 Variables",
        "1.3 Tabular Representation and Summary Statistics for One Categorical Variable",
        "1.4 Graphical Representations for One Categorical Variable",
        "1.5 Graphical Representations for One Quantitative Variable",
        "1.6 Descriptions for One Quantitative Variable Distributions",
        "1.7 Summary Statistics for One Quantitative Variable",
        "1.8 Graphical Representations of Summary Statistics for One Quantitative Variable",
        "1.9 Comparisons of the Distributions for One Quantitative Variable",
        "1.10 The Investigative Question Revisited and Data Collection",
        "1.11 Random Sampling",
        "1.12 Potential Problems with Sampling",
        "1.13 Experimental Design",
      ],
      slides: [
        {
          title: "Questions, variables, and types of data",
          points: [
            "A statistical investigative question anticipates variability in the data and can only be answered by collecting and analyzing data.",
            "Individuals are the people or objects described; a variable is a characteristic that can differ among individuals.",
            "Categorical variables place individuals into groups; quantitative variables take numerical values where arithmetic makes sense.",
            "A number is not automatically quantitative: zip codes and jersey numbers are labels, so they are categorical.",
          ],
          terms: [
            { term: "Categorical variable", definition: "A variable that records which group or category an individual belongs to." },
            { term: "Quantitative variable", definition: "A variable recording a numerical amount, so sums and averages are meaningful." },
          ],
          check: {
            question: "Which of the following is a categorical variable?",
            choices: [
              "Height of a student in centimeters",
              "Number of pets a student owns",
              "Area code of a student's phone number",
              "Minutes spent commuting to school",
            ],
            answerIndex: 2,
            explanation:
              "An area code is a label for a region; averaging area codes would be meaningless. The other three are numerical measurements or counts.",
          },
        },
        {
          title: "Graphing and describing distributions",
          points: [
            "Categorical data: bar graphs (or tables of counts and relative frequencies). Quantitative data: dotplots, stemplots, histograms.",
            "Describe a quantitative distribution with shape, center, spread, and unusual features (outliers, gaps, clusters), always in context.",
            "Right-skewed distributions have a long tail toward large values; the mean is pulled above the median.",
            "Comparisons must use comparative language such as 'is larger than', not just separate descriptions.",
          ],
          terms: [
            { term: "Skewed right", definition: "A distribution whose longer tail extends toward the larger values." },
            { term: "Outlier", definition: "A value that falls far from the overall pattern of the data." },
          ],
          check: {
            question:
              "House prices in a city are strongly skewed to the right. Which statement about the mean and median is most likely true?",
            choices: [
              "The mean is less than the median",
              "The mean is greater than the median",
              "The mean equals the median",
              "No relationship can be expected",
            ],
            answerIndex: 1,
            explanation:
              "Large values in the right tail pull the mean upward, while the median is resistant to extreme values.",
          },
        },
        {
          title: "Summary statistics and boxplots",
          points: [
            "Center: mean x̄ = (Σx)/n or median. Spread: standard deviation s, range, or IQR = Q3 − Q1.",
            "The median and IQR are resistant to outliers; the mean, standard deviation, and range are not.",
            "Outlier rule: a value is an outlier if it is below Q1 − 1.5(IQR) or above Q3 + 1.5(IQR).",
            "A boxplot displays the five-number summary: minimum, Q1, median, Q3, maximum (outliers shown as separate points).",
          ],
          example: {
            prompt: "Data: 3, 5, 7, 8, 10, 12, 14, 40. Find the median, IQR, and decide whether 40 is an outlier.",
            steps: [
              "n = 8, so the median is the average of the 4th and 5th values: (8 + 10)/2 = 9.",
              "Lower half 3, 5, 7, 8 has median Q1 = (5 + 7)/2 = 6. Upper half 10, 12, 14, 40 has median Q3 = (12 + 14)/2 = 13.",
              "IQR = 13 − 6 = 7, so 1.5(IQR) = 10.5.",
              "Upper fence = 13 + 10.5 = 23.5. Since 40 > 23.5, it is an outlier.",
            ],
            answer: "Median = 9, IQR = 7, and 40 is an outlier.",
          },
          check: {
            question: "Which summary statistic is resistant to an extreme outlier?",
            choices: ["Mean", "Standard deviation", "Range", "IQR"],
            answerIndex: 3,
            explanation:
              "The IQR depends only on the middle 50% of the data. The mean, standard deviation, and range all change substantially when an extreme value is added.",
          },
        },
        {
          title: "Relative position: z-scores",
          points: [
            "A z-score z = (x − μ)/σ (or (x − x̄)/s) tells how many standard deviations a value is above or below the mean.",
            "Z-scores let you compare values from different distributions measured on different scales.",
            "Adding a constant to every value shifts the mean but not the standard deviation; multiplying by a constant scales both.",
          ],
          example: {
            prompt: "A student scores 640 on a test with mean 500 and standard deviation 100. Find the z-score and interpret it.",
            steps: ["z = (640 − 500)/100 = 140/100 = 1.4."],
            answer: "z = 1.4: the score is 1.4 standard deviations above the mean.",
          },
          check: {
            question: "Every value in a data set is increased by 10. What happens to the mean and standard deviation?",
            choices: [
              "Mean increases by 10; standard deviation is unchanged",
              "Mean increases by 10; standard deviation increases by 10",
              "Mean is unchanged; standard deviation increases by 10",
              "Both are multiplied by 10",
            ],
            answerIndex: 0,
            explanation:
              "Shifting every value moves the center but leaves the spread (distances between values) exactly the same.",
          },
        },
        {
          title: "Sampling methods and bias",
          points: [
            "A simple random sample (SRS) gives every group of size n an equal chance of being chosen.",
            "Stratified: split the population into similar groups and take an SRS from every group. Cluster: randomly select whole groups and survey everyone in them.",
            "Systematic: select every kth individual after a random start.",
            "Bias sources: voluntary response, undercoverage, nonresponse, and response bias (wording or dishonest answers). Convenience samples are not random.",
          ],
          terms: [
            { term: "Stratified random sample", definition: "An SRS taken from each of several non-overlapping groups (strata) of the population." },
            { term: "Cluster sample", definition: "A random selection of entire groups, with every member of each chosen group included." },
          ],
          check: {
            question:
              "A researcher divides a county into 40 neighborhoods, randomly selects 5 neighborhoods, and surveys every household in those 5. This is a",
            choices: ["Simple random sample", "Stratified random sample", "Systematic sample", "Cluster sample"],
            answerIndex: 3,
            explanation:
              "Whole groups (neighborhoods) were randomly chosen and everyone inside was surveyed, which defines a cluster sample.",
          },
        },
        {
          title: "Observational studies and experiments",
          points: [
            "Observational studies observe without imposing treatments, so they can show association but not causation.",
            "An experiment imposes treatments on experimental units. Key principles: comparison (control group), random assignment, replication, and control of other variables.",
            "Random assignment balances confounding variables across groups on average, which is what supports cause-and-effect conclusions.",
            "Blinding reduces bias from expectations; blocking groups similar units first, then randomizes within each block to remove variability from a known source.",
          ],
          terms: [
            { term: "Confounding variable", definition: "A variable related to both the explanatory and response variables that clouds the effect of the treatment." },
            { term: "Randomized block design", definition: "Units are grouped into blocks of similar units, and treatments are randomly assigned within each block." },
          ],
          check: {
            question: "Which feature of a study is the main reason it can support a cause-and-effect conclusion?",
            choices: [
              "A very large sample size",
              "Data collected over a long time",
              "Random selection of participants from a population",
              "Random assignment of treatments to units",
            ],
            answerIndex: 3,
            explanation:
              "Random assignment creates comparable groups, so differences in the response can be attributed to the treatment. Random selection supports generalizing to a population, not causation.",
          },
        },
      ],
      practice: [
        {
          topic: "1.2 Variables",
          difficulty: "easy",
          question: "Which of the following is a quantitative variable?",
          choices: [
            "Student ID number",
            "Home zip code",
            "Number of text messages sent today",
            "Favorite music genre",
          ],
          answerIndex: 2,
          explanation:
            "Only the number of text messages is a numerical count where averages make sense. ID numbers and zip codes are labels; genre is categorical.",
        },
        {
          topic: "1.7 Summary Statistics for One Quantitative Variable",
          difficulty: "easy",
          passage: "A small data set: 3, 5, 6, 8, 100.",
          question: "Which statement best describes the center of this data?",
          choices: [
            "The mean, 24.4, is best because it uses every value",
            "The median, 6, is better because the value 100 inflates the mean",
            "The mean and median are equal",
            "The median is 8 because it is the fourth value",
          ],
          answerIndex: 1,
          explanation:
            "The median is the middle value, 6. The mean is (3+5+6+8+100)/5 = 24.4, which is dragged far above the typical value by the outlier 100.",
        },
        {
          topic: "1.7 Summary Statistics for One Quantitative Variable",
          difficulty: "medium",
          passage: "A distribution has Q1 = 20 and Q3 = 32.",
          question: "Using the 1.5 × IQR rule, what is the upper fence beyond which values are considered outliers?",
          choices: ["38", "44", "47", "50"],
          answerIndex: 3,
          explanation:
            "IQR = 32 − 20 = 12 and 1.5(12) = 18. The upper fence is Q3 + 18 = 50. A common error is adding 1.5 to Q3 or using the median.",
        },
        {
          topic: "1.9 Comparisons of the Distributions for One Quantitative Variable",
          difficulty: "medium",
          passage:
            "Maria scored 82 on a test with mean 70 and standard deviation 8. Jon scored 74 on a different test with mean 62 and standard deviation 6.",
          question: "Relative to their own test's distribution, who performed better?",
          choices: [
            "Jon, because his z-score is 2.0 versus Maria's 1.5",
            "Maria, because her raw score is higher",
            "They performed equally because both scored 12 points above their means",
            "Maria, because her z-score is 1.5 versus Jon's 0.8",
          ],
          answerIndex: 0,
          explanation:
            "Maria: z = (82 − 70)/8 = 1.5. Jon: z = (74 − 62)/6 = 2.0. Both are 12 points above the mean, but Jon's test had less spread, so he is farther from average in standard-deviation units.",
        },
        {
          topic: "1.11 Random Sampling",
          difficulty: "medium",
          question:
            "A school has 400 students in each grade 9 through 12. An administrator randomly selects 25 students from each grade to survey. This sampling method is best described as",
          choices: [
            "A simple random sample of 100 students",
            "A cluster sample",
            "A stratified random sample",
            "A convenience sample",
          ],
          answerIndex: 2,
          explanation:
            "The population was split into groups (grades) and an SRS was taken from each, which is stratified sampling. A cluster sample would survey whole groups.",
        },
        {
          topic: "1.12 Potential Problems with Sampling",
          difficulty: "easy",
          question:
            "A radio host asks listeners to call in to vote on whether the city should build a new stadium, then reports the percent of callers in favor as the opinion of the city. The main problem is",
          choices: [
            "Undercoverage bias",
            "Voluntary response bias",
            "Response bias from poor wording",
            "A sample size that is too small to compute a percent",
          ],
          answerIndex: 1,
          explanation:
            "Listeners chose to respond, and people with strong opinions are more likely to call. That is voluntary response bias.",
        },
        {
          topic: "1.13 Experimental Design",
          difficulty: "medium",
          question: "What is the primary purpose of randomly assigning subjects to treatment groups in an experiment?",
          choices: [
            "To ensure the results can be generalized to the entire population",
            "To make sure every subject receives the same treatment",
            "To eliminate all variability in the response variable",
            "To make the groups roughly comparable so that confounding variables are balanced on average",
          ],
          answerIndex: 3,
          explanation:
            "Random assignment spreads lurking variables evenly across groups on average. Generalizing to a population depends on random selection, not random assignment.",
        },
        {
          topic: "1.13 Experimental Design",
          difficulty: "hard",
          passage:
            "A farmer wants to compare two fertilizers using 40 plots. Half of the plots have clay soil and half have sandy soil, and soil type is known to strongly affect yield.",
          question: "Which design is best for comparing the fertilizers?",
          choices: [
            "Within each soil type, randomly assign half of the plots to each fertilizer, then compare yields",
            "Put fertilizer 1 on all clay plots and fertilizer 2 on all sandy plots",
            "Randomly assign fertilizers to all 40 plots, ignoring soil type, so soil cannot matter",
            "Let the farmer choose which fertilizer goes on each plot to get the best results",
          ],
          answerIndex: 0,
          explanation:
            "Blocking by soil type and randomizing within each block removes soil variability from the comparison. Option 2 confounds fertilizer with soil; option 4 is not random.",
        },
      ],
    },

    // ───────────────────────── UNIT 2 ─────────────────────────
    {
      number: 2,
      title: "Probability, Random Variables, and Probability Distributions",
      examWeight: "15–25%",
      summary:
        "Describe relationships between two categorical variables, model chance with probability rules, and use random variables, the binomial and normal distributions, and the Central Limit Theorem to reason about variability.",
      topics: [
        "2.1 Tabular and Graphical Representations for the Distributions of Two Categorical Variables",
        "2.2 Summary Statistics for Two Categorical Variables",
        "2.3 Estimating Probabilities Using Simulation",
        "2.4 Introduction to Probability",
        "2.5 Mutually Exclusive Events",
        "2.6 Conditional Probability",
        "2.7 Independent Events and Unions of Events",
        "2.8 Introduction to Random Variables and Probability Distributions",
        "2.9 Parameters of Random Variables",
        "2.10 The Binomial Distribution",
        "2.11 The Normal Distribution",
        "2.12 Sampling Distributions and the Central Limit Theorem",
      ],
      slides: [
        {
          title: "Two categorical variables and simulation",
          points: [
            "A two-way table gives joint counts; marginal distributions are the row or column totals; conditional distributions compare percentages within a group.",
            "Association: conditional distributions differ across groups. If they match, the variables look independent.",
            "Simulation estimates a probability by repeating a random process many times and finding the relative frequency of the event.",
          ],
          example: {
            prompt:
              "Drink preference by age group: Under 30 had 18 tea and 42 coffee; 30 and over had 36 tea and 24 coffee. Find P(tea) and P(tea | under 30).",
            steps: [
              "Total = 18 + 42 + 36 + 24 = 120. Total tea = 18 + 36 = 54.",
              "P(tea) = 54/120 = 0.45.",
              "Among the under-30 group (60 people), 18 chose tea, so P(tea | under 30) = 18/60 = 0.30.",
            ],
            answer: "P(tea) = 0.45 and P(tea | under 30) = 0.30, so tea is less popular among the younger group.",
          },
          check: {
            question: "Using the same table, what is P(30 and over | tea)?",
            choices: ["36/60 = 0.60", "36/120 = 0.30", "36/54 ≈ 0.667", "54/120 = 0.45"],
            answerIndex: 2,
            explanation:
              "Condition on tea drinkers: there are 54, and 36 of them are 30 or over. The condition goes in the denominator.",
          },
        },
        {
          title: "Probability rules",
          points: [
            "Probabilities lie between 0 and 1. Complement rule: P(not A) = 1 − P(A).",
            "Addition rule: P(A or B) = P(A) + P(B) − P(A and B). For mutually exclusive events P(A and B) = 0.",
            "Multiplication rule for independent events: P(A and B) = P(A) · P(B).",
            "Mutually exclusive events cannot both occur; independent events do not affect each other's probability. Events with positive probabilities cannot be both.",
          ],
          example: {
            prompt: "Events A and B are mutually exclusive with P(A) = 0.5 and P(B) = 0.3. Find P(A or B) and P(neither).",
            steps: ["Mutually exclusive, so P(A or B) = 0.5 + 0.3 = 0.8.", "P(neither) = 1 − 0.8 = 0.2."],
            answer: "P(A or B) = 0.8 and P(neither) = 0.2.",
          },
          check: {
            question: "If A and B are independent with P(A) = 0.3 and P(B) = 0.4, what is P(A and B)?",
            choices: ["0.70", "0.12", "0.10", "0.58"],
            answerIndex: 1,
            explanation: "For independent events multiply: 0.3 × 0.4 = 0.12. The value 0.58 is P(A or B), and 0.70 is just the sum.",
          },
        },
        {
          title: "Conditional probability and independence",
          points: [
            "P(B | A) = P(A and B) / P(A): the probability of B given that A is known to have occurred.",
            "General multiplication rule: P(A and B) = P(A) · P(B | A).",
            "A and B are independent exactly when P(B | A) = P(B), equivalently P(A and B) = P(A)P(B).",
          ],
          example: {
            prompt: "P(A) = 0.40, P(B) = 0.50, and P(A and B) = 0.12. Are A and B independent?",
            steps: [
              "P(B | A) = 0.12/0.40 = 0.30.",
              "Compare with P(B) = 0.50. Since 0.30 ≠ 0.50, knowing A changes the probability of B.",
              "Check with products: 0.40 × 0.50 = 0.20 ≠ 0.12.",
            ],
            answer: "Not independent, because P(B | A) = 0.30 ≠ P(B) = 0.50.",
          },
          check: {
            question: "If events A and B are independent, which statement must be true?",
            choices: ["P(A and B) = 0", "P(A | B) = P(A)", "P(A or B) = P(A) + P(B)", "P(A) = P(B)"],
            answerIndex: 1,
            explanation: "Independence means knowing B does not change the probability of A. The other statements describe mutually exclusive events or are unrelated.",
          },
        },
        {
          title: "Random variables and their parameters",
          points: [
            "A discrete random variable X has a probability distribution: values with probabilities that sum to 1.",
            "Mean (expected value): μX = Σ x·P(x). Variance: σX² = Σ (x − μX)² P(x), and σX is its square root.",
            "Linear change Y = a + bX gives μY = a + bμX and σY = |b|σX.",
          ],
          example: {
            prompt: "X takes values 1, 2, 3 with probabilities 0.2, 0.5, 0.3. Find the mean and standard deviation.",
            steps: [
              "μ = 1(0.2) + 2(0.5) + 3(0.3) = 0.2 + 1.0 + 0.9 = 2.1.",
              "σ² = (1 − 2.1)²(0.2) + (2 − 2.1)²(0.5) + (3 − 2.1)²(0.3) = 0.242 + 0.005 + 0.243 = 0.49.",
              "σ = √0.49 = 0.7.",
            ],
            answer: "μ = 2.1 and σ = 0.7.",
          },
          check: {
            question: "For the same X (mean 2.1, standard deviation 0.7), what are the mean and standard deviation of 3X − 1?",
            choices: ["5.3 and 1.4", "6.3 and 2.1", "5.3 and 2.1", "5.3 and 0.7"],
            answerIndex: 2,
            explanation: "Mean: 3(2.1) − 1 = 5.3. Standard deviation: |3|(0.7) = 2.1; subtracting 1 does not change spread.",
          },
        },
        {
          title: "The binomial distribution",
          points: [
            "Binomial setting: fixed number of trials n, two outcomes (success/failure), independent trials, constant success probability p.",
            "P(X = k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ, where C(n, k) = n!/(k!(n − k)!). On a calculator use binompdf and binomcdf.",
            "Mean μX = np and standard deviation σX = √(np(1 − p)).",
            "Sampling without replacement is approximately binomial if the sample is less than 10% of the population.",
          ],
          example: {
            prompt: "A free-throw shooter makes 40% of attempts, each independent. In 5 attempts find P(exactly 2 made), the mean, and the standard deviation.",
            steps: [
              "P(X = 2) = C(5, 2)(0.4)²(0.6)³ = 10 × 0.16 × 0.216 = 0.3456.",
              "Mean = 5(0.4) = 2.",
              "σ = √(5 × 0.4 × 0.6) = √1.2 ≈ 1.095.",
            ],
            answer: "P(X = 2) ≈ 0.346, mean = 2, standard deviation ≈ 1.10.",
          },
          check: {
            question: "Which random variable is best modeled by a binomial distribution?",
            choices: [
              "The number of flips needed to get the first head with a fair coin",
              "The heights of 20 randomly chosen adults",
              "The number of red cards in 5 cards dealt from a 10-card deck with 5 red cards",
              "The number of heads in 20 independent flips of a fair coin",
            ],
            answerIndex: 3,
            explanation: "Twenty independent flips with constant p = 0.5 and a count of successes fits BINS. The first option has no fixed n, and the card deck is sampling without replacement from a tiny population.",
          },
        },
        {
          title: "Normal distribution and the Central Limit Theorem",
          points: [
            "Normal curves are symmetric and bell-shaped, described by μ and σ. Standardize with z = (x − μ)/σ and use normalcdf or a z-table.",
            "Empirical rule: about 68%, 95%, 99.7% of values within 1, 2, 3 standard deviations of the mean.",
            "Sampling distribution of x̄: mean μ, standard deviation σ/√n, and approximately normal if the population is normal or n is large (CLT, roughly n ≥ 30).",
            "The standard deviation of a sampling distribution shrinks as n grows, but only like 1/√n.",
          ],
          example: {
            prompt: "Heights are N(170, 8) cm. Find the proportion taller than 182 cm.",
            steps: ["z = (182 − 170)/8 = 1.5.", "P(Z > 1.5) = 1 − 0.9332 = 0.0668."],
            answer: "About 6.7% of heights exceed 182 cm.",
          },
          check: {
            question: "A population has σ = 12. What is the standard deviation of x̄ for random samples of size n = 36?",
            choices: ["12", "6", "2", "0.33"],
            answerIndex: 2,
            explanation: "σ/√n = 12/√36 = 12/6 = 2. Forgetting the square root (12/36 = 0.33) is a common mistake.",
          },
        },
      ],
      practice: [
        {
          topic: "2.6 Conditional Probability",
          difficulty: "easy",
          passage:
            "Students were asked whether they play a sport.\n               Plays   Does not play   Total\nJuniors          30         20            50\nSeniors          24         36            60\nTotal            54         56           110",
          question: "A student who plays a sport is chosen at random. What is the probability the student is a junior?",
          choices: ["30/110 ≈ 0.273", "30/50 = 0.600", "30/54 ≈ 0.556", "54/110 ≈ 0.491"],
          answerIndex: 2,
          explanation: "Condition on sport players: 54 of them, of whom 30 are juniors, so 30/54. The value 30/50 is P(plays | junior).",
        },
        {
          topic: "2.7 Independent Events and Unions of Events",
          difficulty: "medium",
          passage: "For events A and B: P(A) = 0.4, P(B) = 0.5, and P(A or B) = 0.7.",
          question: "Which statement is correct?",
          choices: [
            "A and B are mutually exclusive",
            "A and B are independent but not mutually exclusive",
            "A and B are both independent and mutually exclusive",
            "A and B are neither independent nor mutually exclusive",
          ],
          answerIndex: 1,
          explanation:
            "P(A and B) = 0.4 + 0.5 − 0.7 = 0.2. Since this is not 0, the events are not mutually exclusive; since 0.4 × 0.5 = 0.2, they are independent.",
        },
        {
          topic: "2.9 Parameters of Random Variables",
          difficulty: "medium",
          passage: "X = number of defective items in a box. P(0) = 0.1, P(1) = 0.3, P(2) = 0.4, P(3) = 0.2.",
          question: "What is the standard deviation of X?",
          choices: ["0.81", "1.70", "1.92", "0.90"],
          answerIndex: 3,
          explanation:
            "μ = 0(0.1) + 1(0.3) + 2(0.4) + 3(0.2) = 1.7. E(X²) = 0.3 + 1.6 + 1.8 = 3.7, so variance = 3.7 − 1.7² = 0.81 and σ = 0.9. The value 0.81 is the variance.",
        },
        {
          topic: "2.10 The Binomial Distribution",
          difficulty: "medium",
          question: "Each of 10 independent trials succeeds with probability 0.3. What is the probability of exactly 2 successes?",
          choices: ["0.233", "0.267", "0.090", "0.383"],
          answerIndex: 0,
          explanation:
            "P(X = 2) = C(10, 2)(0.3)²(0.7)⁸ = 45 × 0.09 × 0.05765 ≈ 0.2335. The value 0.267 is P(X = 3) and 0.383 is P(X ≤ 2).",
        },
        {
          topic: "2.10 The Binomial Distribution",
          difficulty: "medium",
          question:
            "A company knows 15% of its shipped packages arrive late, independently. Among 200 shipped packages, what are the mean and standard deviation of the number arriving late?",
          choices: ["30 and 25.5", "30 and 5.48", "30 and 5.05", "0.15 and 0.0357"],
          answerIndex: 2,
          explanation: "Mean = 200(0.15) = 30. σ = √(200 × 0.15 × 0.85) = √25.5 ≈ 5.05. The value 25.5 is the variance.",
        },
        {
          topic: "2.11 The Normal Distribution",
          difficulty: "easy",
          question:
            "Adult heights in a group are approximately normal with mean 65 inches and standard deviation 3 inches. What proportion is taller than 70 inches?",
          choices: ["0.048", "0.952", "0.067", "0.159"],
          answerIndex: 0,
          explanation: "z = (70 − 65)/3 ≈ 1.67, and the area above is 1 − 0.9525 ≈ 0.048. The value 0.952 is the area below 70.",
        },
        {
          topic: "2.12 Sampling Distributions and the Central Limit Theorem",
          difficulty: "medium",
          question:
            "A right-skewed population has mean 50 and standard deviation 20. For random samples of size 64, which describes the sampling distribution of x̄?",
          choices: [
            "Right-skewed, with mean 50 and standard deviation 20",
            "Approximately normal, with mean 50 and standard deviation 2.5",
            "Approximately normal, with mean 50 and standard deviation 20",
            "Approximately normal, with mean 50 and standard deviation 0.3125",
          ],
          answerIndex: 1,
          explanation:
            "By the CLT with n = 64, x̄ is approximately normal with mean μ = 50 and standard deviation 20/√64 = 2.5.",
        },
        {
          topic: "2.4 Introduction to Probability",
          difficulty: "hard",
          question:
            "A game gives a player 3 independent attempts, each with success probability 0.2. What is the probability of at least one success?",
          choices: ["0.512", "0.600", "0.200", "0.488"],
          answerIndex: 3,
          explanation:
            "Use the complement: P(no successes) = 0.8³ = 0.512, so P(at least one) = 1 − 0.512 = 0.488. Adding 0.2 three times (0.6) double counts overlapping outcomes.",
        },
      ],
    },

    // ───────────────────────── UNIT 3 ─────────────────────────
    {
      number: 3,
      title: "Inference for Categorical Data: Proportions",
      examWeight: "15–25%",
      summary:
        "Use sample proportions to estimate and test claims about population proportions, compare two proportions, and run chi-square tests on categorical data, always checking conditions and writing conclusions in context.",
      topics: [
        "3.1 Estimators",
        "3.2 Sampling Distributions for Sample Proportions",
        "3.3 Constructing a Confidence Interval for a Population Proportion",
        "3.4 Justifying a Claim Based on a Confidence Interval for a Population Proportion",
        "3.5 Setting Up a Test for a Population Proportion",
        "3.6 p-Values",
        "3.7 Carrying Out a Test for a Population Proportion",
        "3.8 Potential Errors When Performing Tests",
        "3.9 Sampling Distributions for the Difference Between Sample Proportions",
        "3.10 Constructing a Confidence Interval for the Difference Between Two Population Proportions",
        "3.11 Justifying a Claim Based on a Confidence Interval for the Difference Between Two Population Proportions",
        "3.12 Setting Up a Test for the Difference Between Two Population Proportions",
        "3.13 Carrying Out a Test for the Difference Between Two Population Proportions",
        "3.14 Setting Up a Chi-Square Test for Homogeneity or Independence",
        "3.15 Carrying Out a Chi-Square Test for Homogeneity or Independence",
      ],
      slides: [
        {
          title: "Estimators and the sampling distribution of p̂",
          points: [
            "A parameter (p, μ) describes a population; a statistic (p̂, x̄) describes a sample and estimates it. Sample statistics vary from sample to sample.",
            "Sampling distribution of p̂: mean μp̂ = p and standard deviation σp̂ = √(p(1 − p)/n).",
            "Approximately normal when np ≥ 10 and n(1 − p) ≥ 10. Use the 10% condition (n < 10% of the population) for independence.",
          ],
          example: {
            prompt: "In a population p = 0.5, samples of n = 100 are taken. Find the mean and standard deviation of p̂ and check normality.",
            steps: [
              "Mean of p̂ is p = 0.5.",
              "σp̂ = √(0.5 × 0.5 / 100) = √0.0025 = 0.05.",
              "np = 50 and n(1 − p) = 50, both at least 10, so p̂ is approximately normal.",
            ],
            answer: "p̂ is approximately normal with mean 0.5 and standard deviation 0.05.",
          },
          check: {
            question: "If the sample size is quadrupled, what happens to the standard deviation of p̂ (with p unchanged)?",
            choices: ["It is cut in half", "It is cut to one-fourth", "It stays the same", "It doubles"],
            answerIndex: 0,
            explanation: "σp̂ has √n in the denominator; quadrupling n multiplies the denominator by 2.",
          },
        },
        {
          title: "Confidence intervals for a proportion",
          points: [
            "Interval: p̂ ± z*√(p̂(1 − p̂)/n). Common critical values: z* = 1.645 (90%), 1.96 (95%), 2.576 (99%).",
            "Conditions: random sample, n < 10% of population, and at least 10 successes and 10 failures in the sample (np̂ ≥ 10 and n(1 − p̂) ≥ 10).",
            "Higher confidence gives a wider interval; larger n gives a narrower interval.",
          ],
          example: {
            prompt: "In a random sample of 400 voters, 156 favor a measure. Construct a 95% confidence interval for the population proportion.",
            steps: [
              "Plan: random sample (stated), 400 < 10% of all voters, and 156 successes and 244 failures are both at least 10.",
              "p̂ = 156/400 = 0.39.",
              "SE = √(0.39 × 0.61 / 400) ≈ √0.0005948 ≈ 0.0244.",
              "Margin of error = 1.96 × 0.0244 ≈ 0.0478, so the interval is 0.39 ± 0.048.",
            ],
            answer: "(0.342, 0.438). We are 95% confident the true proportion of voters favoring the measure is in this interval.",
          },
          check: {
            question: "All else equal, which change makes a confidence interval for p wider?",
            choices: ["Increasing the sample size", "Decreasing the confidence level", "Increasing the confidence level", "Using a more random sampling method"],
            answerIndex: 2,
            explanation: "A larger z* is needed for greater confidence, which increases the margin of error. A larger n would narrow the interval.",
          },
        },
        {
          title: "Interpreting intervals and justifying claims",
          points: [
            "Confidence level: if we repeated the sampling process many times, about C% of the intervals constructed this way would capture the true parameter.",
            "Never say there is a 95% probability that p is in one calculated interval; p is fixed and the interval either contains it or not.",
            "To evaluate a claim that p equals some value, check whether it falls in the interval. Values inside are plausible; values outside are not supported.",
          ],
          check: {
            question: "A 95% confidence interval for p is (0.42, 0.48). A company claims p = 0.50. What is the best conclusion?",
            choices: [
              "The interval is consistent with the claim because 0.50 is close to 0.48",
              "The interval does not support the claim because 0.50 is not a plausible value",
              "There is a 95% probability that p = 0.50",
              "The claim is proven false for the sample",
            ],
            answerIndex: 1,
            explanation: "0.50 lies outside the interval, so it is not a plausible value for p at this confidence level. Closeness does not matter.",
          },
        },
        {
          title: "Significance test for one proportion",
          points: [
            "Hypotheses: H₀: p = p₀ versus Hₐ: p < p₀, p > p₀, or p ≠ p₀. Hypotheses use parameters, not statistics.",
            "Conditions use p₀: random sample, 10% condition, np₀ ≥ 10 and n(1 − p₀) ≥ 10.",
            "Test statistic: z = (p̂ − p₀)/√(p₀(1 − p₀)/n). The p-value is the probability, assuming H₀ is true, of a result at least as extreme as observed.",
            "If p-value ≤ α, reject H₀ and conclude there is convincing evidence for Hₐ; otherwise fail to reject (never 'accept H₀').",
          ],
          example: {
            prompt: "A shop claims 25% of customers make a return visit. A manager suspects it is higher and finds 66 of a random sample of 200 customers returned. Test at α = 0.05.",
            steps: [
              "State: H₀: p = 0.25, Hₐ: p > 0.25, where p is the proportion of all customers who return.",
              "Plan: one-proportion z-test. Random sample, 200 < 10% of customers, np₀ = 50 and n(1 − p₀) = 150, both at least 10.",
              "Do: p̂ = 66/200 = 0.33. z = (0.33 − 0.25)/√(0.25 × 0.75/200) = 0.08/0.0306 ≈ 2.61. p-value = P(Z > 2.61) ≈ 0.0045.",
              "Conclude: 0.0045 < 0.05, so reject H₀.",
            ],
            answer: "There is convincing evidence that the true proportion of returning customers is greater than 0.25.",
          },
          check: {
            question: "Which pair of hypotheses tests the claim 'more than 30% of students prefer online textbooks'?",
            choices: ["H₀: p̂ = 0.30, Hₐ: p̂ > 0.30", "H₀: p = 0.30, Hₐ: p > 0.30", "H₀: p > 0.30, Hₐ: p = 0.30", "H₀: p = 0.30, Hₐ: p ≠ 0.30"],
            answerIndex: 1,
            explanation: "Hypotheses are about the population parameter p, H₀ always has equality, and the claim of 'more than' is the alternative.",
          },
        },
        {
          title: "Errors and power",
          points: [
            "Type I error: rejecting H₀ when it is true. Its probability is α, the significance level.",
            "Type II error: failing to reject H₀ when Hₐ is true. Power = 1 − P(Type II error).",
            "Power rises with larger sample size, larger α, and a true parameter farther from the null value. Lowering α reduces Type I but raises Type II risk.",
          ],
          check: {
            question: "In a test where H₀ says a new drug is no better than the old one, a Type I error would mean",
            choices: [
              "Concluding the new drug is better when it actually is not",
              "Concluding the new drug is not better when it actually is",
              "Concluding the drug is better, and being right",
              "Failing to collect a random sample",
            ],
            answerIndex: 0,
            explanation: "A Type I error rejects a true null: we conclude the drug is better when H₀ (no improvement) is actually true.",
          },
        },
        {
          title: "Comparing two proportions",
          points: [
            "Parameter: p₁ − p₂, estimated by p̂₁ − p̂₂. Conditions: two independent random samples (or randomized experiment), each under 10% of its population, and all four counts of successes and failures at least 10.",
            "Confidence interval: (p̂₁ − p̂₂) ± z*√(p̂₁(1 − p̂₁)/n₁ + p̂₂(1 − p̂₂)/n₂).",
            "Test of H₀: p₁ = p₂ uses the pooled proportion p̂c = (x₁ + x₂)/(n₁ + n₂) in the standard error: z = (p̂₁ − p̂₂)/√(p̂c(1 − p̂c)(1/n₁ + 1/n₂)).",
            "If a confidence interval for p₁ − p₂ contains 0, there is no convincing evidence of a difference.",
          ],
          example: {
            prompt: "Group 1: 84 of 200 improved. Group 2: 60 of 200 improved (two independent random samples). Test H₀: p₁ = p₂ against Hₐ: p₁ ≠ p₂.",
            steps: [
              "p̂₁ = 0.42, p̂₂ = 0.30, difference = 0.12. Conditions: all counts (84, 116, 60, 140) are at least 10.",
              "Pooled p̂c = (84 + 60)/400 = 0.36.",
              "SE = √(0.36 × 0.64 × (1/200 + 1/200)) = √0.002304 = 0.048.",
              "z = 0.12/0.048 = 2.5, two-sided p-value ≈ 0.0124.",
            ],
            answer: "With p ≈ 0.012 < 0.05, there is convincing evidence that the true improvement proportions differ for the two groups.",
          },
          check: {
            question: "A 95% confidence interval for p₁ − p₂ is (−0.03, 0.11). What is the best conclusion?",
            choices: [
              "Group 1's proportion is definitely larger",
              "The proportions are exactly equal",
              "The interval contains 0, so there is not convincing evidence the proportions differ",
              "There is a 95% chance the difference is between −0.03 and 0.11",
            ],
            answerIndex: 2,
            explanation: "Zero is a plausible value for the difference, so the data do not provide convincing evidence of a difference. This does not prove they are equal.",
          },
        },
        {
          title: "Chi-square tests",
          points: [
            "Goodness of fit, homogeneity (several populations, one categorical variable), and independence (one sample, two categorical variables) all use χ² = Σ (O − E)²/E.",
            "For a two-way table, expected count = (row total)(column total)/(grand total). Degrees of freedom = (rows − 1)(columns − 1).",
            "Conditions: random sample(s) or randomized experiment, 10% condition, and all expected counts at least 5.",
            "The test is always right-tailed; large χ² means observed counts differ greatly from what H₀ predicts.",
          ],
          example: {
            prompt: "Group A: 30 yes, 70 no. Group B: 50 yes, 50 no. Test whether the response distribution is the same for both groups.",
            steps: [
              "Totals: 80 yes, 120 no, 100 in each group, grand total 200. Expected yes = 100(80)/200 = 40 and expected no = 100(120)/200 = 60 for each group.",
              "χ² = (30 − 40)²/40 + (70 − 60)²/60 + (50 − 40)²/40 + (50 − 60)²/60 = 2.5 + 1.667 + 2.5 + 1.667 ≈ 8.33.",
              "df = (2 − 1)(2 − 1) = 1, giving a p-value of about 0.004.",
            ],
            answer: "At α = 0.05, reject H₀: convincing evidence the proportions of yes responses differ between the groups.",
          },
          check: {
            question: "How many degrees of freedom does a chi-square test have for a two-way table with 3 rows and 4 columns?",
            choices: ["12", "7", "6", "11"],
            answerIndex: 2,
            explanation: "df = (3 − 1)(4 − 1) = 2 × 3 = 6.",
          },
        },
      ],
      practice: [
        {
          topic: "3.2 Sampling Distributions for Sample Proportions",
          difficulty: "easy",
          question:
            "In a large population, 60% support a policy (p = 0.6). For random samples of size 150, what is the standard deviation of the sampling distribution of p̂?",
          choices: ["0.0016", "0.04", "0.063", "0.40"],
          answerIndex: 1,
          explanation: "σp̂ = √(0.6 × 0.4/150) = √0.0016 = 0.04. The value 0.0016 is the variance.",
        },
        {
          topic: "3.5 Setting Up a Test for a Population Proportion",
          difficulty: "medium",
          question:
            "A random sample of 40 customers (far fewer than 10% of all customers) is used to test H₀: p = 0.10. Which condition for a one-proportion z-test is not met?",
          choices: [
            "The sample is random",
            "The sample is less than 10% of the population",
            "At least 10 expected successes: np₀ = 4 is less than 10",
            "The two samples are independent",
          ],
          answerIndex: 2,
          explanation: "Expected successes under H₀ are 40(0.10) = 4 < 10, so the sampling distribution of p̂ cannot be assumed approximately normal.",
        },
        {
          topic: "3.3 Constructing a Confidence Interval for a Population Proportion",
          difficulty: "medium",
          question: "In a random sample of 300 students, 120 own a bike. What is a 95% confidence interval for the population proportion who own a bike?",
          choices: ["(0.345, 0.455)", "(0.372, 0.428)", "(0.288, 0.512)", "(0.398, 0.402)"],
          answerIndex: 0,
          explanation:
            "p̂ = 0.4, SE = √(0.4 × 0.6/300) ≈ 0.0283, margin of error = 1.96 × 0.0283 ≈ 0.0555, giving (0.345, 0.455). Option 2 uses z* = 1.",
        },
        {
          topic: "3.4 Justifying a Claim Based on a Confidence Interval for a Population Proportion",
          difficulty: "easy",
          passage: "A 95% confidence interval for the proportion of students who walk to school is (0.31, 0.39).",
          question: "Which is the correct interpretation of the confidence level?",
          choices: [
            "There is a 95% probability that the true proportion is between 0.31 and 0.39",
            "95% of the students in the sample walk to school",
            "95% of all samples have a sample proportion between 0.31 and 0.39",
            "If we took many random samples and built an interval from each, about 95% of the intervals would contain the true proportion",
          ],
          answerIndex: 3,
          explanation: "Confidence refers to the long-run success rate of the method. The true proportion is fixed, so the probability statement in the first choice is incorrect.",
        },
        {
          topic: "3.6 p-Values",
          difficulty: "medium",
          question: "A significance test gives a p-value of 0.03. Which is the correct interpretation?",
          choices: [
            "The probability that H₀ is true is 0.03",
            "If H₀ is true, the probability of obtaining a sample result at least as extreme as the one observed is 0.03",
            "The probability that Hₐ is true is 0.97",
            "3% of the population has the characteristic being tested",
          ],
          answerIndex: 1,
          explanation: "A p-value is computed assuming H₀ is true and measures how surprising the data are; it is not the probability that either hypothesis is true.",
        },
        {
          topic: "3.7 Carrying Out a Test for a Population Proportion",
          difficulty: "medium",
          question: "A test of H₀: p = 0.50 uses a random sample of n = 100 with p̂ = 0.58. What is the value of the z test statistic?",
          choices: ["1.62", "0.08", "1.60", "3.20"],
          answerIndex: 2,
          explanation:
            "SE uses p₀: √(0.5 × 0.5/100) = 0.05, so z = 0.08/0.05 = 1.60. Using p̂ in the standard error gives 1.62, which is the common mistake.",
        },
        {
          topic: "3.8 Potential Errors When Performing Tests",
          difficulty: "hard",
          question: "All else being equal, which change would increase the power of a significance test?",
          choices: [
            "Increasing the sample size",
            "Decreasing the significance level α",
            "Decreasing the sample size",
            "Testing a case where the true parameter is closer to the null value",
          ],
          answerIndex: 0,
          explanation: "A larger sample reduces variability of the statistic, making it easier to detect a real difference. The other changes lower power.",
        },
        {
          topic: "3.13 Carrying Out a Test for the Difference Between Two Population Proportions",
          difficulty: "hard",
          passage: "Sample 1: 45 successes out of 100. Sample 2: 30 successes out of 100. The samples are independent and random.",
          question: "What is the test statistic for H₀: p₁ = p₂ using the pooled proportion?",
          choices: ["0.15", "3.10", "2.22", "2.19"],
          answerIndex: 3,
          explanation:
            "Pooled p̂c = 75/200 = 0.375, SE = √(0.375 × 0.625 × (1/100 + 1/100)) ≈ 0.0685, so z = 0.15/0.0685 ≈ 2.19. The unpooled SE gives 2.22, which is not used for a test of equality.",
        },
        {
          topic: "3.15 Carrying Out a Chi-Square Test for Homogeneity or Independence",
          difficulty: "medium",
          passage: "Two-way table totals: Group X row total 60, Group Y row total 140; Yes column total 80, No column total 120; grand total 200.",
          question: "What is the expected count for the Group X, Yes cell?",
          choices: ["12", "30", "24", "40"],
          answerIndex: 2,
          explanation: "Expected = (row total)(column total)/(grand total) = 60 × 80/200 = 24.",
        },
      ],
    },

    // ───────────────────────── UNIT 4 ─────────────────────────
    {
      number: 4,
      title: "Inference for Quantitative Data: Means",
      examWeight: "10–20%",
      summary:
        "Extend inference to population means using t procedures: sampling distributions of x̄, confidence intervals and tests for one mean or a mean difference, and comparisons of two independent means.",
      topics: [
        "4.1 Sampling Distributions for Sample Means",
        "4.2 Constructing a Confidence Interval for a Population Mean or Population Mean Difference",
        "4.3 Justifying a Claim Based on a Confidence Interval for a Population Mean or Population Mean Difference",
        "4.4 Setting Up a Test for a Population Mean or Population Mean Difference",
        "4.5 Carrying Out a Test for a Population Mean or Population Mean Difference",
        "4.6 Sampling Distributions for the Difference Between Two Sample Means",
        "4.7 Constructing a Confidence Interval for the Difference Between Two Population Means",
        "4.8 Justifying a Claim Based on a Confidence Interval for the Difference Between Two Population Means",
        "4.9 Setting Up a Test for the Difference Between Two Population Means",
        "4.10 Carrying Out a Test for the Difference Between Two Population Means",
      ],
      slides: [
        {
          title: "Sampling distribution of x̄ and the t distribution",
          points: [
            "x̄ has mean μ and standard deviation σ/√n; it is approximately normal if the population is normal or n is large.",
            "Since σ is usually unknown, estimate the standard error with s/√n and standardize to t = (x̄ − μ)/(s/√n).",
            "The t distribution is symmetric and bell-shaped but has heavier tails than the normal; it depends on df = n − 1 and approaches normal as df grows.",
          ],
          terms: [
            { term: "Standard error", definition: "The estimated standard deviation of a statistic, such as s/√n for x̄." },
            { term: "Degrees of freedom", definition: "A parameter of the t distribution; for one sample df = n − 1." },
          ],
          check: {
            question: "Compared with a standard normal distribution, a t distribution with few degrees of freedom has",
            choices: ["Lighter tails", "Heavier tails", "A different mean", "A skewed shape"],
            answerIndex: 1,
            explanation: "The extra uncertainty from estimating σ with s produces heavier tails, so critical values t* exceed z*.",
          },
        },
        {
          title: "One-sample t confidence interval",
          points: [
            "Interval: x̄ ± t*(s/√n) with df = n − 1.",
            "Conditions: random sample, n < 10% of population, and Normality: population approximately normal, or n ≥ 30, or sample data with no strong skew or outliers.",
            "For paired data (before/after, matched subjects), compute each difference and apply the one-sample procedure to the differences.",
          ],
          example: {
            prompt: "A random sample of n = 16 has x̄ = 20.5 and s = 3.2, and a dotplot is roughly symmetric with no outliers. Construct a 95% confidence interval for μ.",
            steps: [
              "Conditions: random sample, 16 < 10% of the population (assumed), and the data show no strong skew or outliers.",
              "SE = 3.2/√16 = 0.8, df = 15, and t* = 2.131.",
              "Margin of error = 2.131 × 0.8 ≈ 1.705, so the interval is 20.5 ± 1.705.",
            ],
            answer: "(18.8, 22.2). We are 95% confident that the population mean is between about 18.8 and 22.2.",
          },
          check: {
            question: "Twelve patients have blood pressure measured before and after a treatment. The appropriate procedure is",
            choices: [
              "A two-sample t procedure with df = 22",
              "A one-sample t procedure on the 12 differences, with df = 11",
              "A two-proportion z procedure",
              "A chi-square test of independence",
            ],
            answerIndex: 1,
            explanation: "The same subjects are measured twice, so the data are paired; analyze the 12 differences with a one-sample t procedure.",
          },
        },
        {
          title: "One-sample t test",
          points: [
            "Hypotheses: H₀: μ = μ₀ versus Hₐ: μ <, >, or ≠ μ₀ (for paired data μd = 0 is common).",
            "Test statistic: t = (x̄ − μ₀)/(s/√n) with df = n − 1. Get the p-value from the t distribution tail(s).",
            "Compare the p-value to α and state the conclusion in context. A confidence interval for μ supports two-sided tests: reject H₀ if μ₀ is outside the interval.",
          ],
          example: {
            prompt: "A battery maker claims a mean life of 10 hours. A random sample of 25 batteries gives x̄ = 9.4, s = 1.5 (no strong skew or outliers). Test whether the true mean is less than 10 at α = 0.05.",
            steps: [
              "State: H₀: μ = 10, Hₐ: μ < 10, where μ is the true mean battery life.",
              "Plan: one-sample t test. Random sample, 25 < 10% of batteries, no strong skew or outliers.",
              "Do: t = (9.4 − 10)/(1.5/√25) = −0.6/0.3 = −2.0, df = 24, p-value ≈ 0.028.",
              "Conclude: 0.028 < 0.05, so reject H₀.",
            ],
            answer: "There is convincing evidence that the mean battery life is less than 10 hours.",
          },
          check: {
            question: "For n = 36, x̄ = 52, s = 6, test H₀: μ = 50. What is the t statistic?",
            choices: ["12", "0.33", "2.0", "1.0"],
            answerIndex: 2,
            explanation: "SE = 6/√36 = 1, so t = (52 − 50)/1 = 2.0. Using s instead of s/√n gives 0.33.",
          },
        },
        {
          title: "Two-sample t procedures",
          points: [
            "For two independent groups: SE = √(s₁²/n₁ + s₂²/n₂). Do not add the standard errors; add the variances, then take the square root.",
            "Statistic: t = ((x̄₁ − x̄₂) − 0)/SE. Use technology for degrees of freedom; it is not simply n₁ + n₂ − 2 unless a pooled test is stated.",
            "Interval: (x̄₁ − x̄₂) ± t*·SE. If the interval contains 0, there is not convincing evidence of a difference in means.",
            "Conditions: independent random samples or randomized experiment, 10% condition, and Normality for each group (or both n ≥ 30).",
          ],
          example: {
            prompt: "Group 1: n = 30, x̄ = 75, s = 9. Group 2: n = 36, x̄ = 70, s = 12. Construct an approximate 95% confidence interval for μ₁ − μ₂ (t* ≈ 2.00).",
            steps: [
              "SE = √(81/30 + 144/36) = √(2.7 + 4) = √6.7 ≈ 2.59.",
              "Difference = 75 − 70 = 5. Margin of error ≈ 2.00 × 2.59 ≈ 5.18.",
              "Interval: 5 ± 5.18.",
            ],
            answer: "(−0.2, 10.2). Since 0 is in the interval, there is not convincing evidence the two population means differ.",
          },
          check: {
            question: "For groups with s₁ = 8, n₁ = 32 and s₂ = 6, n₂ = 18, what is the standard error of x̄₁ − x̄₂?",
            choices: ["1.00", "2.83", "4.00", "2.00"],
            answerIndex: 3,
            explanation: "√(64/32 + 36/18) = √(2 + 2) = 2. Adding the individual standard errors (1.41 + 1.41 = 2.83) is incorrect.",
          },
        },
        {
          title: "Testing the difference of two means",
          points: [
            "H₀: μ₁ − μ₂ = 0 versus Hₐ: μ₁ − μ₂ ≠, <, or > 0, defining each parameter in context.",
            "Choose the tail from the alternative; one-sided tests use one tail area, two-sided tests double it.",
            "A small p-value gives convincing evidence of a difference but says nothing about whether the difference is large or practically important.",
          ],
          example: {
            prompt: "In a randomized experiment, 40 students in a tutoring program had mean improvement 14.2 (s = 3.1), and 45 control students had 12.6 (s = 3.6). Test whether tutoring increases mean improvement (α = 0.05). Assume no strong skew or outliers.",
            steps: [
              "State: H₀: μT − μC = 0, Hₐ: μT − μC > 0.",
              "Plan: two-sample t test; randomized experiment, no strong skew or outliers in either group.",
              "Do: SE = √(3.1²/40 + 3.6²/45) = √(0.240 + 0.288) ≈ 0.727. t = 1.6/0.727 ≈ 2.20, p-value ≈ 0.015.",
              "Conclude: 0.015 < 0.05, so reject H₀.",
            ],
            answer: "There is convincing evidence that the tutoring program increases mean improvement compared with control.",
          },
          check: {
            question: "A two-sample t test gives p = 0.015 and α = 0.05. What is the correct conclusion?",
            choices: [
              "Fail to reject H₀; the means are equal",
              "Reject H₀; there is convincing evidence of a difference in means",
              "Accept H₀ with 98.5% confidence",
              "The p-value shows the difference is large",
            ],
            answerIndex: 1,
            explanation: "p < α, so reject H₀. A p-value measures strength of evidence, not the size of the effect.",
          },
        },
        {
          title: "Choosing the right procedure and checking conditions",
          points: [
            "Count the groups and the data type: one mean (t), paired differences (t), two independent means (two-sample t), proportions (z).",
            "Same subjects measured twice or matched pairs: paired. Two separate groups: two-sample.",
            "Small samples with strong skew or outliers make t procedures unreliable; n ≥ 30 relies on the CLT.",
            "Always conclude in context, referencing the population parameter, and avoid saying 'accept H₀'.",
          ],
          check: {
            question: "Which situation calls for a paired t procedure?",
            choices: [
              "Comparing mean heights of 25 randomly chosen boys and 25 randomly chosen girls",
              "Comparing each of 20 students' test scores before and after a course",
              "Comparing the proportions of two groups that passed an exam",
              "Estimating the mean height of one random sample of students",
            ],
            answerIndex: 1,
            explanation: "Each student contributes two related measurements, so the differences form one sample. The other scenarios use independent samples or proportions.",
          },
        },
      ],
      practice: [
        {
          topic: "4.2 Constructing a Confidence Interval for a Population Mean or Population Mean Difference",
          difficulty: "medium",
          question:
            "A random sample of 25 values (no strong skew or outliers) has x̄ = 48 and s = 10. Using t* = 2.064 for 95% confidence, what is the confidence interval for μ?",
          choices: ["(43.9, 52.1)", "(44.1, 51.9)", "(38.0, 58.0)", "(46.0, 50.0)"],
          answerIndex: 0,
          explanation:
            "SE = 10/√25 = 2, margin of error = 2.064 × 2 ≈ 4.13, giving (43.9, 52.1). The interval (44.1, 51.9) mistakenly uses z* = 1.96.",
        },
        {
          topic: "4.1 Sampling Distributions for Sample Means",
          difficulty: "easy",
          question: "If the sample size for a confidence interval for a mean is quadrupled (and everything else stays about the same), the margin of error is approximately",
          choices: ["Divided by 4", "Cut in half", "Multiplied by 0.707", "Doubled"],
          answerIndex: 1,
          explanation: "The margin of error is proportional to 1/√n, so quadrupling n divides it by √4 = 2.",
        },
        {
          topic: "4.4 Setting Up a Test for a Population Mean or Population Mean Difference",
          difficulty: "easy",
          question: "A researcher measures the blood pressure of 12 patients before and after a medication. The best inference procedure for the mean change is",
          choices: [
            "A two-sample t test with df = 22",
            "A two-sample z test for proportions",
            "A paired t test (one-sample t on the 12 differences) with df = 11",
            "A chi-square test of independence",
          ],
          answerIndex: 2,
          explanation: "Before and after measurements are on the same patients, so the data are paired and analyzed through differences.",
        },
        {
          topic: "4.5 Carrying Out a Test for a Population Mean or Population Mean Difference",
          difficulty: "medium",
          question: "A random sample of 36 gives x̄ = 52 and s = 6. What is the t statistic for testing H₀: μ = 50?",
          choices: ["12", "2.0", "0.33", "1.0"],
          answerIndex: 1,
          explanation: "t = (52 − 50)/(6/√36) = 2/1 = 2.0. The value 0.33 comes from dividing by s instead of s/√n.",
        },
        {
          topic: "4.6 Sampling Distributions for the Difference Between Two Sample Means",
          difficulty: "hard",
          passage: "Independent random samples: Group 1 has n₁ = 32 and s₁ = 8. Group 2 has n₂ = 18 and s₂ = 6.",
          question: "What is the standard error of x̄₁ − x̄₂?",
          choices: ["1.00", "2.83", "4.00", "2.00"],
          answerIndex: 3,
          explanation: "SE = √(8²/32 + 6²/18) = √(2 + 2) = 2. Adding the two separate standard errors (1.41 + 1.41) is a frequent error.",
        },
        {
          topic: "4.2 Constructing a Confidence Interval for a Population Mean or Population Mean Difference",
          difficulty: "medium",
          passage: "A random sample of n = 15 values has a dotplot that is strongly skewed right with one extreme high outlier.",
          question: "Why is a one-sample t procedure not appropriate for this sample?",
          choices: [
            "The sample is small and the data show strong skewness with an outlier, so the Normality condition is not reasonable",
            "The sample size is larger than 10% of the population",
            "The t procedure can only be used when the population standard deviation is known",
            "The t procedure requires at least 100 observations",
          ],
          answerIndex: 0,
          explanation: "With n < 30, the t procedure needs data that appear roughly normal; strong skew and an outlier violate that. The t procedure is meant for unknown σ.",
        },
        {
          topic: "4.8 Justifying a Claim Based on a Confidence Interval for the Difference Between Two Population Means",
          difficulty: "medium",
          passage: "A 95% confidence interval for μ₁ − μ₂ is (−1.2, 5.6).",
          question: "What conclusion is best supported?",
          choices: [
            "There is strong evidence that μ₁ is greater than μ₂",
            "The population means are exactly equal",
            "95% of individual differences lie between −1.2 and 5.6",
            "Zero is a plausible value for the difference, so there is not convincing evidence the means differ",
          ],
          answerIndex: 3,
          explanation: "The interval contains 0, so no difference is plausible. This is a statement about plausible values of the mean difference, not about individuals, and it does not prove equality.",
        },
        {
          topic: "4.5 Carrying Out a Test for a Population Mean or Population Mean Difference",
          difficulty: "hard",
          question: "A two-sided one-sample t test yields t = 2.1 with df = 15. Using a t table, the p-value is",
          choices: ["Less than 0.01", "Between 0.01 and 0.05", "Between 0.05 and 0.10", "Greater than 0.10"],
          answerIndex: 2,
          explanation: "For df = 15, t* = 1.753 has 0.05 in one tail and t* = 2.131 has 0.025 in one tail. Since 2.1 is just under 2.131, the one-tail area is a bit above 0.025, so the two-sided p-value is slightly above 0.05.",
        },
      ],
    },

    // ───────────────────────── UNIT 5 ─────────────────────────
    {
      number: 5,
      title: "Regression Analysis",
      examWeight: "10–20%",
      summary:
        "Describe the relationship between two quantitative variables with scatterplots, correlation, and least-squares lines, and use residuals to judge how well a linear model fits.",
      topics: [
        "5.1 Graphical Representations Between Two Quantitative Variables",
        "5.2 Correlation",
        "5.3 Linear Regression Models",
        "5.4 Residuals",
        "5.5 Least-Squares Regression",
      ],
      slides: [
        {
          title: "Scatterplots and correlation",
          points: [
            "A scatterplot shows how a response variable (y) changes with an explanatory variable (x). Describe direction, form, strength, and unusual points.",
            "The correlation r measures the strength and direction of a linear relationship only; −1 ≤ r ≤ 1.",
            "r has no units, is unchanged by changing units or swapping x and y, and is sensitive to outliers.",
            "Correlation does not imply causation, and a curved pattern can have r near 0 even when the relationship is strong.",
          ],
          check: {
            question: "Which correlation indicates the strongest linear relationship?",
            choices: ["0.7", "−0.9", "0.3", "−0.5"],
            answerIndex: 1,
            explanation: "Strength is the distance of r from 0, ignoring sign. The value −0.9 is closest to −1, indicating a strong negative linear relationship.",
          },
        },
        {
          title: "The least-squares regression line",
          points: [
            "Predicted values: ŷ = b₀ + b₁x, where b₁ = r(sy/sx) and b₀ = ȳ − b₁x̄.",
            "The line always passes through the point (x̄, ȳ), and it minimizes the sum of squared residuals.",
            "Slope: for each one-unit increase in x, the predicted y increases (or decreases) by b₁ on average. Intercept: the predicted y when x = 0, which may not be meaningful in context.",
          ],
          example: {
            prompt: "For a data set, r = 0.8, sx = 2, sy = 5, x̄ = 10, ȳ = 40. Find the least-squares line.",
            steps: [
              "b₁ = r(sy/sx) = 0.8 × (5/2) = 2.0.",
              "b₀ = ȳ − b₁x̄ = 40 − 2.0(10) = 20.",
            ],
            answer: "ŷ = 20 + 2.0x: each 1-unit increase in x is associated with a predicted 2.0-unit increase in y.",
          },
          check: {
            question: "In the model ŷ = 12 + 3.5x, where x is hours studied and ŷ is predicted test score, the slope means",
            choices: [
              "Each additional hour studied causes exactly a 3.5-point increase for every student",
              "A student who studies 0 hours scores 3.5",
              "For each additional hour studied, the predicted score increases by about 3.5 points",
              "3.5% of the variation in score is explained by hours",
            ],
            answerIndex: 2,
            explanation: "Slope is a rate of change in the predicted response. It describes association and averages, not an exact causal effect for each individual.",
          },
        },
        {
          title: "Residuals and residual plots",
          points: [
            "Residual = actual y − predicted ŷ. Positive residual: the model underpredicted; negative: it overpredicted.",
            "A residual plot (residuals vs x or ŷ) should show random scatter with no pattern if a linear model is appropriate.",
            "A curved pattern signals a nonlinear relationship; a fan shape signals changing variability.",
          ],
          example: {
            prompt: "The model is ŷ = 15 + 4x. At x = 6 the observed value is y = 35. Find the residual and interpret it.",
            steps: ["ŷ = 15 + 4(6) = 39.", "Residual = 35 − 39 = −4."],
            answer: "Residual = −4: the actual value is 4 units below the model's prediction (the model overpredicted).",
          },
          check: {
            question: "A residual plot shows a clear U-shaped curve. What does this indicate?",
            choices: [
              "A linear model is appropriate",
              "A linear model is not appropriate; a curved model may fit better",
              "The correlation must equal 1",
              "The data contain no outliers",
            ],
            answerIndex: 1,
            explanation: "A pattern in the residuals means the linear form does not capture the relationship.",
          },
        },
        {
          title: "Strength of fit: r², s, and the least-squares criterion",
          points: [
            "The coefficient of determination r² is the proportion of variation in y accounted for by the linear relationship with x.",
            "r has the same sign as the slope: if r² = 0.81 and the slope is negative, then r = −0.9.",
            "The standard deviation of the residuals s estimates the typical size of a prediction error in the units of y.",
          ],
          check: {
            question: "r² = 0.81 for a regression with a negative slope. What is r, and what does r² mean?",
            choices: [
              "r = 0.9; 81% of y values are predicted exactly",
              "r = −0.9; 81% of the variation in y is accounted for by the linear relationship with x",
              "r = −0.81; 81% of the variation in x is explained",
              "r = 0.81; 19% of the variation in y is accounted for",
            ],
            answerIndex: 1,
            explanation: "r = −√0.81 = −0.9, matching the negative slope, and r² describes the share of the variation in y accounted for by the line.",
          },
        },
        {
          title: "Outliers, influence, and extrapolation",
          points: [
            "An outlier has a large residual. A high-leverage point has an x-value far from the other x-values.",
            "An influential point substantially changes the slope, intercept, or r when removed; points far out in x that are off the pattern are often influential.",
            "Extrapolation (predicting outside the range of observed x) is unreliable because the pattern may not continue.",
            "Association is not causation unless the data come from a well-designed randomized experiment.",
          ],
          check: {
            question: "A line is fit to data with x-values from 10 to 40. Predicting y when x = 100 is an example of",
            choices: ["Interpolation", "Extrapolation, which may be unreliable", "Computing a residual", "Correlation"],
            answerIndex: 1,
            explanation: "100 lies far outside the observed range, so the prediction assumes the linear pattern continues without evidence.",
          },
        },
      ],
      practice: [
        {
          topic: "5.3 Linear Regression Models",
          difficulty: "easy",
          passage: "The least-squares line for predicting test score (y) from hours studied (x) is ŷ = 12 + 3.5x.",
          question: "Which is the best interpretation of the slope?",
          choices: [
            "Each additional hour of study causes a 3.5-point increase for every student",
            "On average, students study 3.5 hours",
            "For each additional hour studied, the predicted test score increases by about 3.5 points",
            "3.5% of the variation in test score is explained by hours studied",
          ],
          answerIndex: 2,
          explanation: "The slope is the predicted change in y per one-unit increase in x. Regression describes association, not causation, and not individuals exactly.",
        },
        {
          topic: "5.4 Residuals",
          difficulty: "easy",
          passage: "A regression line is ŷ = 20 + 2x. For an observation with x = 10, the actual value is y = 46.",
          question: "What is the residual?",
          choices: ["+6", "−6", "+26", "46"],
          answerIndex: 0,
          explanation: "ŷ = 20 + 2(10) = 40, so residual = 46 − 40 = +6. The model underpredicted. Subtracting in the other order gives the wrong sign.",
        },
        {
          topic: "5.2 Correlation",
          difficulty: "medium",
          question: "For a linear regression, r = −0.8. Which statement is correct?",
          choices: [
            "−64% of the data fall on the line",
            "80% of the variation in y is explained by the model",
            "The correlation coefficient of determination is −0.64",
            "About 64% of the variation in y is accounted for by the linear relationship with x",
          ],
          answerIndex: 3,
          explanation: "r² = (−0.8)² = 0.64. The coefficient of determination is never negative, and it describes variation in y, not percent of points on the line.",
        },
        {
          topic: "5.5 Least-Squares Regression",
          difficulty: "medium",
          passage: "r = 0.6, sx = 5, sy = 10.",
          question: "What is the slope of the least-squares regression line?",
          choices: ["0.30", "1.20", "2.00", "0.60"],
          answerIndex: 1,
          explanation: "b₁ = r(sy/sx) = 0.6 × (10/5) = 1.2. The value 0.30 results from inverting the ratio of standard deviations.",
        },
        {
          topic: "5.5 Least-Squares Regression",
          difficulty: "hard",
          passage: "The slope is b₁ = 1.2. The means are x̄ = 20 and ȳ = 50.",
          question: "What is the y-intercept of the least-squares line?",
          choices: ["24", "74", "26", "−26"],
          answerIndex: 2,
          explanation: "b₀ = ȳ − b₁x̄ = 50 − 1.2(20) = 50 − 24 = 26. The line must pass through (x̄, ȳ) = (20, 50).",
        },
        {
          topic: "5.4 Residuals",
          difficulty: "medium",
          passage: "A residual plot for a linear model shows residuals that are positive for small x, negative for middle x, and positive again for large x, forming a U shape.",
          question: "What is the best conclusion?",
          choices: [
            "A linear model is not appropriate for these data",
            "A linear model is appropriate because the residuals sum to zero",
            "The correlation must be exactly 0",
            "There are no outliers in the data",
          ],
          answerIndex: 0,
          explanation: "A systematic curved pattern in the residuals shows the relationship is not linear. Residuals from a least-squares line always sum to zero, so that does not confirm a good fit.",
        },
        {
          topic: "5.5 Least-Squares Regression",
          difficulty: "hard",
          passage:
            "A scatterplot of 20 points shows a strong positive linear pattern. One additional point is added far to the right of all other points, with a y-value much lower than the line would predict.",
          question: "How will this added point most likely affect the least-squares line?",
          choices: [
            "It will have almost no effect because it is only one point",
            "It will increase r because it extends the range of x",
            "It will change the intercept only",
            "It is influential: it will noticeably pull the slope down and weaken r",
          ],
          answerIndex: 3,
          explanation: "A point with extreme x that lies off the pattern has high leverage and pulls the line toward it, reducing the slope and the correlation.",
        },
        {
          topic: "5.2 Correlation",
          difficulty: "easy",
          question: "Heights and arm spans of students are measured in inches and the correlation is r = 0.9. If the same data are converted to centimeters, the correlation will be",
          choices: ["Multiplied by 2.54", "Unchanged at 0.9", "Divided by 2.54", "Changed to −0.9"],
          answerIndex: 1,
          explanation: "The correlation has no units and is not affected by linear changes of units for either variable.",
        },
        {
          topic: "5.3 Linear Regression Models",
          difficulty: "medium",
          passage: "A model is fit using data with x-values ranging from 10 to 40.",
          question: "Which prediction is most trustworthy?",
          choices: [
            "The predicted y for x = 100",
            "The predicted y for x = 25",
            "The predicted y for x = −20",
            "The predicted y for x = 70",
          ],
          answerIndex: 1,
          explanation: "Only x = 25 lies within the observed range (interpolation). The others are extrapolations beyond the data, where the linear pattern may not hold.",
        },
      ],
    },
  ],
};
