import { Question } from '../types';

export const QUESTIONS: Question[] = [
  {
    id: "q1",
    course: "Network Analysis & Synthesis",
    topic: "Basic Circuit Concepts & Theorems",
    question: "Superposition theorem is applicable only to circuits that are:",
    options: ["Non-linear", "Passive only", "Linear bilateral", "Time-varying"],
    answerIndex: 2,
    explanation: "Superposition requires linearity (response proportional to excitation) and bilateral elements (work in both directions). Non-linear elements like diodes violate superposition because their response is not proportional to input."
  },
  {
    id: "q2",
    topic: "Basic Circuit Concepts & Theorems",
    question: "In an open circuit, the resistance is _____, and in a short circuit it is _____.",
    options: ["0 and ∞", "∞ and 0", "1 and 0", "0 and 1"],
    answerIndex: 1,
    explanation: "An open circuit has no current path → resistance is infinite (∞). A short circuit is a perfect conductor → resistance is 0 Ω. Remember: open = broken wire; short = direct wire connection."
  },
  {
    id: "q3",
    topic: "Basic Circuit Concepts & Theorems",
    question: "A voltmeter is connected in _____ and has _____ resistance.",
    options: ["Series; low", "Parallel; high", "Series; high", "Parallel; low"],
    answerIndex: 1,
    explanation: "A voltmeter measures voltage difference and must be placed in parallel with the element. It must have high resistance so it draws negligible current and does not disturb the circuit."
  },
  {
    id: "q4",
    topic: "Basic Circuit Concepts & Theorems",
    question: "Thevenin's equivalent circuit consists of:",
    options: ["Series combination of RTh and RL", "Series combination of RTh and VTh", "Parallel combination of RTh and VTh", "Parallel combination of RTh, VTh and RL"],
    answerIndex: 1,
    explanation: "Thevenin's theorem replaces a complex network with a voltage source VTh in series with resistance RTh. The load RL is then connected to this equivalent."
  },
  {
    id: "q5",
    topic: "Basic Circuit Concepts & Theorems",
    question: "If VTH = 10 V and RTH = 20 Ω, the current through a branch (including load resistance) is:",
    options: ["Always 0.5 A", "Always less than 0.5 A", "Always ≤ 0.5 A", "May be 0.5 A or more or less"],
    answerIndex: 2,
    explanation: "When no load is connected: I = VTH/RTH = 10/20 = 0.5 A. With any load RL added in series, total resistance increases, so current ≤ 0.5 A. Current equals exactly 0.5 A only when RL = 0."
  },
  {
    id: "q6",
    topic: "Basic Circuit Concepts & Theorems",
    question: "For maximum power transfer to a resistive load from a source with internal impedance Z = R + jX, the load resistance should be:",
    options: ["R", "X", "√(R²+X²) = |Z|", "R - jX"],
    answerIndex: 2,
    explanation: "For a purely resistive load RL, maximum power is transferred when RL = |Z| = √(R²+X²). If the load can also be reactive (complex conjugate matching), then ZL = R - jX."
  },
  {
    id: "q7",
    topic: "Basic Circuit Concepts & Theorems",
    question: "Norton's theorem replaces a network at two terminals with:",
    options: ["A voltage source in series with resistance", "A current source in parallel with resistance", "A voltage source in parallel with resistance", "A current source in series with resistance"],
    answerIndex: 1,
    explanation: "Norton's theorem replaces any linear network with a current source IN in parallel with Norton resistance RN. Note: RN = RTh, and VTh = IN × RN. Norton and Thevenin are dual equivalents."
  },
  {
    id: "q8",
    topic: "Basic Circuit Concepts & Theorems",
    question: "Kirchhoff's Voltage Law (KVL) states that the algebraic sum of all voltages around a closed loop is:",
    options: ["Equal to the source voltage", "Zero", "Equal to the total IR drop", "Maximum at resonance"],
    answerIndex: 1,
    explanation: "KVL: The sum of all voltage rises and drops around any closed loop = 0. This is based on conservation of energy."
  },
  {
    id: "q9",
    topic: "Basic Circuit Concepts & Theorems",
    question: "Kirchhoff's Current Law (KCL) states that at any node:",
    options: ["Sum of all voltages = 0", "Sum of currents entering = sum leaving", "Total power is conserved", "Impedance equals admittance"],
    answerIndex: 1,
    explanation: "KCL: The algebraic sum of currents at any node = 0, or equivalently: current flowing in = current flowing out. This is based on conservation of charge."
  },
  {
    id: "q10",
    topic: "Basic Circuit Concepts & Theorems",
    question: "A capacitor is generally characterized as:",
    options: ["Bilateral and active", "Active, linear and non-linear", "Linear and bilateral", "Non-linear and active"],
    answerIndex: 2,
    explanation: "A capacitor is: Linear (Q = CV, linear relationship), Bilateral (works the same in both current directions), Passive (stores but does not generate energy). Therefore: linear and bilateral."
  },
  {
    id: "q11",
    topic: "Basic Circuit Concepts & Theorems",
    question: "Energy per unit charge is called:",
    options: ["Current", "Capacitance", "Voltage", "Power"],
    answerIndex: 2,
    explanation: "Voltage (electric potential difference) is defined as energy (work) per unit charge: V = W/Q (volts = joules/coulomb). Current is charge per unit time. Power is energy per unit time."
  },
  {
    id: "q12",
    topic: "Basic Circuit Concepts & Theorems",
    question: "Which of the following elements CANNOT be analyzed using Ohm's Law?",
    options: ["Capacitors", "Inductors", "Transistors", "Resistors"],
    answerIndex: 2,
    explanation: "Transistors are non-linear devices; their voltage-current relationship is exponential, not linear. Ohm's Law (V = IR) applies only to linear, passive elements like resistors."
  },
  {
    id: "q13",
    topic: "AC Circuit Analysis & Phasors",
    question: "For impedance Z = 3 + j4 Ω, the admittance Y is:",
    options: ["0.12 + j0.16", "3 + j4", "0.12 − j0.16", "0.18 + j2.6"],
    answerIndex: 2,
    explanation: "Y = 1/Z. Rationalize: Y = 1/(3+j4) × (3-j4)/(3-j4) = (3-j4)/(9+16) = (3-j4)/25 = 0.12 − j0.16 S."
  },
  {
    id: "q14",
    topic: "AC Circuit Analysis & Phasors",
    question: "In an AC circuit, purely inductive load absorbs _____ average power.",
    options: ["Maximum", "Minimum", "Zero", "Equal to reactive power"],
    answerIndex: 2,
    explanation: "In a purely inductive circuit, current lags voltage by 90°. Average power P = VI·cos(90°) = 0 W. Energy is alternately stored and returned to the source."
  },
  {
    id: "q15",
    topic: "AC Circuit Analysis & Phasors",
    question: "If v1 = 30sin(ωt + 10°) and v2 = 20sin(ωt + 50°), then:",
    options: ["v1 lags v2", "v2 lags v1", "v1 leads v2", "They are in phase"],
    answerIndex: 0,
    explanation: "Phase of v1 = +10°, phase of v2 = +50°. Since v2 has a larger phase angle, v2 leads v1 by 40°. Equivalently, v1 lags v2 by 40°."
  },
  {
    id: "q16",
    topic: "AC Circuit Analysis & Phasors",
    question: "In a purely capacitive AC circuit, reactive power is:",
    options: ["Positive", "Negative", "Zero", "Equal to apparent power"],
    answerIndex: 1,
    explanation: "By convention: Inductors absorb positive reactive power (Q > 0), and capacitors supply reactive power (Q < 0, negative). Capacitor current leads voltage by 90°."
  },
  {
    id: "q17",
    topic: "AC Circuit Analysis & Phasors",
    question: "The RMS value of a sinusoidal current with peak value Im is:",
    options: ["Im", "Im/2", "Im/√2", "2Im/π"],
    answerIndex: 2,
    explanation: "For a sinusoid: Irms = Im/√2 ≈ 0.707·Im. This is the equivalent DC value that delivers the same power."
  },
  {
    id: "q18",
    topic: "AC Circuit Analysis & Phasors",
    question: "Adding resistance to a series AC circuit will result in:",
    options: ["Total resistance decreasing", "The same current flowing", "More current flowing", "Less current flowing"],
    answerIndex: 3,
    explanation: "Adding resistance increases total impedance which decreases current. (Note: Original user file had a placeholder error here, corrected to 'Less current flowing')."
  },
  {
    id: "q19",
    topic: "AC Circuit Analysis & Phasors",
    question: "A wire carries 20A DC and superimposed 20A peak AC. The RMS of the resultant current is:",
    options: ["40 A", "24.5 A", "28.3 A", "20 A"],
    answerIndex: 1,
    explanation: "I_rms = √(IDC² + (Ipeak/√2)²) = √(20² + (20/√2)²) = √(400 + 200) = √600 ≈ 24.5 A. DC contributes its full value; AC contributes its RMS value."
  },
  {
    id: "q20",
    topic: "AC Circuit Analysis & Phasors",
    question: "Apparent power in a purely inductive circuit equals:",
    options: ["Active power", "Zero", "Reactive power", "Product of V and I·cosθ"],
    answerIndex: 2,
    explanation: "Apparent power S = VI. For a purely inductive circuit, θ = 90°, so active power P = VI·cos90° = 0, and reactive power Q = VI·sin90° = VI = S."
  },
  {
    id: "q21",
    topic: "AC Circuit Analysis & Phasors",
    question: "The power factor of a purely resistive circuit is:",
    options: ["0", "0.5", "1", "Lagging"],
    answerIndex: 2,
    explanation: "Power factor = cos(θ). For a purely resistive circuit, voltage and current are in phase: θ = 0°, so PF = cos(0°) = 1."
  },
  {
    id: "q22",
    topic: "AC Circuit Analysis & Phasors",
    question: "In AC circuit analysis, which statement is INCORRECT?",
    options: ["Purely inductive circuit absorbs zero average power", "Purely resistive load absorbs non-zero reactive power", "Reactive power in purely capacitive circuit is negative", "Apparent power in purely inductive circuit equals reactive power"],
    answerIndex: 1,
    explanation: "Statement (b) is incorrect. A purely resistive load has θ = 0°, so reactive power Q = VI·sin(0°) = 0, not non-zero."
  },
  {
    id: "q23",
    topic: "RLC Circuits & Resonance",
    question: "An RLC series circuit is underdamped. To make it overdamped:",
    options: ["Increase R", "Decrease R", "Increase R to ∞", "Reduce R to zero"],
    answerIndex: 0,
    explanation: "The damping ratio ζ = R/(2)·√(C/L). For overdamped: ζ > 1. To transition from underdamped (ζ < 1) to overdamped, we must increase R."
  },
  {
    id: "q24",
    topic: "RLC Circuits & Resonance",
    question: "In a series RLC circuit, resonance occurs when:",
    options: ["XL > XC", "XC > XL", "XL = XC", "R = 0"],
    answerIndex: 2,
    explanation: "At resonance: XL = XC → ωL = 1/(ωC) → ω₀ = 1/√(LC). The impedance is purely resistive (Z = R)."
  },
  {
    id: "q25",
    topic: "RLC Circuits & Resonance",
    question: "The quality factor Q of a series resonant circuit is defined as:",
    options: ["R/ωL", "ωL/R", "ω₀/BW", "Both b and c"],
    answerIndex: 3,
    explanation: "Q-factor can be expressed as: Q = ω₀L/R = 1/(ω₀CR) = ω₀/BW. It represents the ratio of energy stored to energy dissipated per cycle."
  },
  {
    id: "q26",
    topic: "RLC Circuits & Resonance",
    question: "A series RLC circuit has BW = 300 rad/s, ω₀ = 3000 rad/s, L = 0.1 H. Find R:",
    options: ["10 Ω", "30 Ω", "100 Ω", "300 Ω"],
    answerIndex: 1,
    explanation: "BW = R/L → R = BW × L = 300 × 0.1 = 30 Ω. The bandwidth of a series RLC circuit is BW = R/L."
  },
  {
    id: "q27",
    topic: "RLC Circuits & Resonance",
    question: "In simple series RLC, with V = 100V source and Q=10, the voltage across C at resonance is:",
    options: ["100 V", "1000 V", "300 V", "3000 V"],
    answerIndex: 1,
    explanation: "VC = Q × V_source = 10 × 100 = 1000 V. This magnification is called resonant rise of voltage."
  },
  {
    id: "q28",
    topic: "RLC Circuits & Resonance",
    question: "In a parallel RLC circuit at resonance, the total admittance is:",
    options: ["Maximum", "Minimum (= 1/R)", "Zero", "Equal to ωC"],
    answerIndex: 1,
    explanation: "In parallel resonance, at resonance: Y = 1/R (minimum admittance → maximum impedance). Current is minimum."
  },
  {
    id: "q29",
    topic: "RLC Circuits & Resonance",
    question: "The half-power frequencies of a resonant circuit are the frequencies at which the power is:",
    options: ["Double the resonant power", "Half the resonant power", "Equal to Q×P₀", "Zero"],
    answerIndex: 1,
    explanation: "At half-power frequencies, the power is half the resonant power (P₀/2). At these points, current equals peak current divided by √2."
  },
  {
    id: "q30",
    topic: "RLC Circuits & Resonance",
    question: "For a series RLC circuit, the natural frequency ω₀ is:",
    options: ["R/2L", "1/√(LC)", "√(1/LC - R²/4L²)", "R/L"],
    answerIndex: 1,
    explanation: "Resonant frequency: ω₀ = 1/√(LC) rad/s. The natural frequency (undamped) equals the resonant frequency."
  },
  {
    id: "q31",
    topic: "RLC Circuits & Resonance",
    question: "Given Z(s) = 0.2s/(s² + 0.1s + 2) for a parallel RLC network. The values are:",
    options: ["L=5H, R=0.5Ω, C=0.1F", "L=0.1H, R=0.5Ω, C=5F", "L=5H, R=2Ω, C=0.1F", "L=0.1H, R=2Ω, C=5F"],
    answerIndex: 3,
    explanation: "For parallel RLC: Z(s) = (s/C)/(s² + s/RC + 1/LC). Compare with 0.2s/(s²+0.1s+2): 1/C = 0.2 → C = 5F; 1/RC = 0.1 → R = 2Ω; 1/LC = 2 → L = 0.1H."
  },
  {
    id: "q32",
    topic: "RLC Circuits & Resonance",
    question: "The bandwidth of a series RLC circuit increases when:",
    options: ["R increases", "L increases", "C increases", "ω₀ increases"],
    answerIndex: 0,
    explanation: "BW = R/L. Therefore bandwidth increases when R increases or L decreases."
  },
  {
    id: "q33",
    topic: "RLC Circuits & Resonance",
    question: "At frequencies below resonance in a series RLC circuit, the circuit behaves as:",
    options: ["Purely resistive", "Capacitive", "Inductive", "Open circuit"],
    answerIndex: 1,
    explanation: "Below resonance (ω < ω₀): XC > XL, so the net reactance is capacitive. The current leads the voltage."
  },
  {
    id: "q34",
    topic: "RLC Circuits & Resonance",
    question: "In a series RLC circuit, if R = 0, what is the condition at resonance?",
    options: ["Finite current at resonance", "Zero current", "Infinite current (theoretically)", "No resonance possible"],
    answerIndex: 2,
    explanation: "At resonance with R = 0: Z = 0 + j(0) = 0. I = V/Z = V/0 → ∞. Theoretically current becomes infinite."
  },
  {
    id: "q35",
    topic: "RLC Circuits & Resonance",
    question: "For an underdamped second-order system, the poles are located:",
    options: ["On the positive real axis", "On the negative real axis", "As complex conjugate pairs in the left half-plane", "On the imaginary axis"],
    answerIndex: 2,
    explanation: "For an underdamped system (ζ < 1), poles are complex conjugate pairs in the left-half s-plane."
  },
  // Adding a few from the screenshots
  {
    id: "q36",
    topic: "Network Functions & Hurwitz Polynomials",
    question: "What is the significance of continued fraction expansion?",
    options: ["To determine values of components in Foster-II", "To identify stability behavior of a network", "To determine values of components in Foster-I", "To determine values of components in Cauer form realizations"],
    answerIndex: 3,
    explanation: "Continued fraction expansion is the primary method used to synthesize passive networks in Cauer ladder forms. Quotients of the expansion represent the values of series and shunt elements (L, C, or R)."
  },
  {
    id: "q37",
    topic: "Network Analysis & Theorems",
    question: "A pair of terminals on input and output of an electrical component where current flows in to and out of is?",
    options: ["Mesh", "Node", "Branch", "Port"],
    answerIndex: 3,
    explanation: "A port is a pair of terminals such that the current entering one terminal is equal to the current leaving the other. A one-port network has one such pair, and a two-port network has two."
  },
  {
    id: "q38",
    topic: "Network Synthesis",
    question: "In network synthesis, knowing the impedance Z = 4 + 3j, what is the value of the admittance of the network?",
    options: ["0.16 + 0.12j", "0.12 - 0.16j", "0.16 - 0.12j", "0.12 + 0.16j"],
    answerIndex: 2,
    explanation: "Y = 1/Z = 1/(4+3j) = (4-3j)/(4²+3²) = (4-3j)/25 = 0.16 - 0.12j Siemens."
  },
  {
    id: "q39",
    topic: "Two-Port Network Parameters",
    question: "What is the function of the h-parameter in two-port networks?",
    options: ["It describes voltage/current relationships at both ports", "It defines impedance characteristics of the network", "It indicates power loss in transmission lines", "It is used for high-frequency analysis only"],
    answerIndex: 0,
    explanation: "Hybrid parameters (h-parameters) express the voltage at the input port and the current at the output port in terms of the input current and output voltage. They effectively describe the linear relationship between voltages and currents at the ports."
  },
  {
    id: "q40",
    topic: "Network Synthesis",
    question: "Which form of network synthesis is characterized by resistors in series arm and capacitors in shunt/parallel arm?",
    options: ["Foster-I form", "Foster-II form", "Cauer-II form", "Cauer-I form"],
    answerIndex: 3,
    explanation: "Cauer-I form synthesis results in a ladder structure. For an RC driving-point impedance, Cauer-I realization results in series resistors and shunt capacitors (removing poles at infinity)."
  },
  {
    id: "q41",
    topic: "Network Functions & Hurwitz Polynomials",
    question: "A Hurwitz polynomial has all its roots:",
    options: ["In the right-half s-plane", "On the imaginary axis", "In the left-half s-plane", "On the real axis only"],
    answerIndex: 2,
    explanation: "A Hurwitz polynomial P(s) has all roots with negative real parts (left-half s-plane). This is a fundamental requirement for system stability."
  },
  {
    id: "q42",
    topic: "Network Functions & Hurwitz Polynomials",
    question: "The network function Z(s) has a pole at infinity when:",
    options: ["Degrees of numerator and denominator are equal", "Numerator degree is one higher than denominator", "Denominator degree is one higher", "Degrees differ by more than one"],
    answerIndex: 1,
    explanation: "A pole at infinity means Z(s) → ∞ as s → ∞. This occurs when degree(numerator) > degree(denominator). For a pole of order 1 at infinity, the numerator is exactly one degree higher, corresponding to an inductor."
  },
  {
    id: "q43",
    topic: "Network Functions & Hurwitz Polynomials",
    question: "For an LC (lossless) driving point impedance, the poles and zeros:",
    options: ["Are all on the negative real axis", "Alternate on the imaginary axis", "Are all in the left-half plane", "Occur in complex conjugate pairs only"],
    answerIndex: 1,
    explanation: "For an LC (Foster) network, all poles and zeros lie on the imaginary axis and they must alternate. This results in a monotonically increasing reactance function."
  },
  {
    id: "q44",
    topic: "Two-Port Network Parameters",
    question: "In a 2-port network, Y₂₁ represents:",
    options: ["Short-circuit forward transfer admittance", "Open-circuit voltage transfer ratio", "Short-circuit reverse current transfer ratio", "Short-circuit reverse voltage transfer ratio"],
    answerIndex: 0,
    explanation: "Y₂₁ = I₂/V₁ with V₂=0. It represents the short-circuit forward transfer admittance, defining how input voltage affects output current."
  },
  {
    id: "q45",
    topic: "Two-Port Network Parameters",
    question: "For a reciprocal 2-port network, which condition holds?",
    options: ["Z₁₁ = Z₂₂", "Z₁₂ = Z₂₁", "Y₁₁ = Y₂₂", "AD - BC = 0"],
    answerIndex: 1,
    explanation: "A reciprocal network (passive, no controlled sources) satisfies Z₁₂ = Z₂₁ or Y₁₂ = Y₂₁. For ABCD parameters, the condition is AD - BC = 1."
  },
  {
    id: "q46",
    topic: "Filter Networks",
    question: "An L-C ladder network with series inductors and shunt capacitors is a:",
    options: ["High-pass filter", "Low-pass filter", "Band-pass filter", "All-pass filter"],
    answerIndex: 1,
    explanation: "Series inductors block high frequencies and shunt capacitors short high frequencies to ground, making this a Low-pass filter (LPF) topology."
  },
  {
    id: "q47",
    topic: "Filter Networks",
    question: "A Butterworth filter is characterized by:",
    options: ["Equiripple in passband", "Maximally flat magnitude in passband", "Equiripple in stopband", "Linear phase response"],
    answerIndex: 1,
    explanation: "The Butterworth filter is designed to have a frequency response that is as flat as mathematically possible in the passband."
  },
  {
    id: "q48",
    topic: "Transmission Lines",
    question: "The characteristic impedance of a lossless transmission line is:",
    options: ["R+jωL", "√(LC)", "√(L/C)", "1/√(LC)"],
    answerIndex: 2,
    explanation: "For a lossless line (R=0, G=0), Z₀ = √(L/C). This is a purely resistive real value."
  },
  {
    id: "q49",
    topic: "Transmission Lines",
    question: "Reflection occurs on a transmission line when:",
    options: ["Source impedance = Z₀", "Load impedance = Z₀", "Load impedance ≠ Z₀", "Line is lossless"],
    answerIndex: 2,
    explanation: "Reflection occurs whenever the load impedance (ZL) is not matched to the characteristic impedance (Z₀). The reflection coefficient Γ = (ZL-Z₀)/(ZL+Z₀)."
  },
  {
    id: "q50",
    topic: "Laplace Transform & s-Domain Analysis",
    question: "The Laplace transform of a unit step function u(t) is:",
    options: ["1", "1/s", "s", "1/s²"],
    answerIndex: 1,
    explanation: "L{u(t)} = ∫[0 to ∞] 1 · e^(-st) dt = 1/s for Re(s) > 0."
  },
  {
    id: "q51",
    topic: "Two-Port Network Parameters",
    question: "The Z-parameters of a network are also known as:",
    options: ["Short-circuit parameters", "Open-circuit parameters", "Hybrid parameters", "Transmission parameters"],
    answerIndex: 1,
    explanation: "Z-parameters are defined by keeping the ports open-circuited (I=0) to measure voltages, hence 'open-circuit parameters'."
  },
  {
    id: "q52",
    topic: "Two-Port Network Parameters",
    question: "The Y-parameters are defined as:",
    options: ["I = YV", "V = YI", "V1, I2 = f(I1, V2)", "I1, V1 = f(V2, I2)"],
    answerIndex: 0,
    explanation: "Admittance parameters (Y) relate currents to voltages: [I] = [Y][V]. They are measured under short-circuit conditions."
  },
  {
    id: "q53",
    topic: "Network Synthesis",
    question: "A Positive Real (PR) function is a characteristic of:",
    options: ["Active networks", "Passive networks", "Non-linear networks", "Unstable networks"],
    answerIndex: 1,
    explanation: "A driving point function is physically realizable as a passive network if and only if it is a Positive Real (PR) function."
  },
  {
    id: "q54",
    topic: "Network Topology & Graph Theory",
    question: "A tree of a graph with 'n' nodes has how many branches?",
    options: ["n", "n + 1", "n - 1", "2n"],
    answerIndex: 2,
    explanation: "A tree is a connected subgraph containing all nodes but no loops. It always has exactly n-1 branches."
  },
  {
    id: "q55",
    topic: "Network Topology & Graph Theory",
    question: "The number of fundamental cut-sets for a graph is equal to:",
    options: ["n - 1", "b - n + 1", "b", "n"],
    answerIndex: 0,
    explanation: "The number of fundamental cut-sets is equal to the number of tree branches, which is n-1."
  },
  {
    id: "q56",
    topic: "Network Topology & Graph Theory",
    question: "The number of fundamental loops (tie-sets) is given by:",
    options: ["n - 1", "b - (n - 1)", "b + n", "n + 1"],
    answerIndex: 1,
    explanation: "Each link (branch not in the tree) forms one fundamental loop. Since there are b branches and n-1 tree branches, there are b - (n-1) links."
  },
  {
    id: "q57",
    topic: "Filter Networks",
    question: "For a constant-k low-pass filter, the cut-off frequency is:",
    options: ["1/(π√LC)", "1/(2π√LC)", "√(L/C)", "π√LC"],
    answerIndex: 0,
    explanation: "For the standard T or Pi section prototype, fc = 1/(π√LC). Note the factor of π rather than 2π due to the half-section derivation."
  },
  {
    id: "q58",
    topic: "Filter Networks",
    question: "Inductors in a high-pass filter are placed in:",
    options: ["Series", "Shunt (Parallel)", "Both", "Neither"],
    answerIndex: 1,
    explanation: "Inductors block high frequencies in series, so to create a HPF, they are placed in shunt to ground (shorting low frequencies)."
  },
  {
    id: "q59",
    topic: "Two-Port Network Parameters",
    question: "The condition for a 2-port network to be symmetrical in terms of ABCD parameters is:",
    options: ["AD - BC = 1", "A = D", "B = C", "A = B"],
    answerIndex: 1,
    explanation: "Symmetry (the network looks the same from both ports) requires A = D. Reciprocity requires AD - BC = 1."
  },
  {
    id: "q60",
    topic: "Two-Port Network Parameters",
    question: "In ABCDs parameters, the units of 'B' are:",
    options: ["Ohms", "Siemens", "Dimensionless", "Volts"],
    answerIndex: 0,
    explanation: "V1 = AV2 - BI2. Since V1 and I2 are involved, B = -V1/I2 (when V2=0), which has units of Impedance (Ohms)."
  },
  {
    id: "q61",
    topic: "Network Synthesis",
    question: "Foster-I realization uses:",
    options: ["Series connection of parallel LC tanks", "Parallel connection of series LC tanks", "Ladder structure", "Single Inductor only"],
    answerIndex: 0,
    explanation: "Foster-I uses a series combination of simpler sections (poles). For LC, it's series L, C, and parallel LC tanks in series."
  },
  {
    id: "q62",
    topic: "AC Circuit Analysis",
    question: "The power factor of an RC circuit is always:",
    options: ["Zero", "Unity", "Lagging", "Leading"],
    answerIndex: 3,
    explanation: "In capacitive circuits, current leads voltage. Therefore, the power factor is 'leading'."
  },
  {
    id: "q63",
    topic: "AC Circuit Analysis",
    question: "A choke coil has:",
    options: ["High L, Low R", "Low L, High R", "Low L, Low R", "High L, High R"],
    answerIndex: 0,
    explanation: "A choke is an inductor designed to offer high reactance to AC while having very low resistance to minimize power loss."
  },
  {
    id: "q64",
    topic: "Laplace Transform",
    question: "The Laplace transform of e^(-at) is:",
    options: ["1/s", "1/(s+a)", "1/(s-a)", "a/s"],
    answerIndex: 1,
    explanation: "L{e^(-at)} = 1/(s+a). This is used for exponential decay analysis."
  },
  {
    id: "q65",
    topic: "Basic Concepts",
    question: "Power consumed by a 50 Ω resistor connected to 100 V DC is:",
    options: ["2 W", "5000 W", "200 W", "50 W"],
    answerIndex: 2,
    explanation: "P = V²/R = 100²/50 = 10000/50 = 200 W."
  },
  {
    id: "q66",
    topic: "Graph Theory",
    question: "The rank of a graph with n nodes and c connected components is:",
    options: ["n", "n - c", "n + c", "b - n + c"],
    answerIndex: 1,
    explanation: "Rank of graph G = n - c. For a single connected graph (c=1), rank = n - 1."
  },
  {
    id: "q67",
    topic: "State Variable Analysis",
    question: "The number of state variables in a circuit is usually equal to:",
    options: ["Number of nodes", "Number of loops", "Number of independent energy storage elements", "Number of resistors"],
    answerIndex: 2,
    explanation: "States represent the memory of the system, stored in Inductors (current) and Capacitors (voltage)."
  },
  {
    id: "q68",
    topic: "Two-Port Network Parameters",
    question: "The inverse of the transmission matrix [A B; C D] is used for:",
    options: ["Y-parameters", "h-parameters", "Inverse transmission parameters (a'b'c'd')", "Z-parameters"],
    answerIndex: 2,
    explanation: "Inverse transmission parameters relate the output port variables to input port variables."
  },
  {
    id: "q69",
    topic: "Network Synthesis",
    question: "For a function to be Hurwitz, all coefficients of the polynomial must be:",
    options: ["Positive", "Negative", "Alternating", "Zero"],
    answerIndex: 0,
    explanation: "A necessary (but not sufficient) condition for a polynomial to be Hurwitz is that all its coefficients must be positive."
  },
  {
    id: "q70",
    topic: "Filter Networks",
    question: "The stop-band of a low-pass filter starts when:",
    options: ["|X/R| = 1", "Reactance exceeds resistance", "Attenuation becomes non-zero", "Phase shift is zero"],
    answerIndex: 2,
    explanation: "In an ideal filter, attenuation is zero in the pass-band and rises in the stop-band."
  },
  {
    id: "q71",
    topic: "Basic Concepts",
    question: "Unit of conductivity is:",
    options: ["Ohm-meter", "Mho/meter", "Ohm", "Mho"],
    answerIndex: 1,
    explanation: "Resistivity ρ is in Ω·m. Conductivity σ = 1/ρ is in 1/(Ω·m) = mho/m or S/m."
  },
  {
    id: "q72",
    topic: "AC Analysis",
    question: "In a series RL circuit, the voltage across L _____ the current by 90 degrees.",
    options: ["Leads", "Lags", "Is in phase with", "Opposes"],
    answerIndex: 0,
    explanation: "In an inductor, V = L(di/dt). For AC, V_L = jωLI, so voltage leads current by 90°."
  },
  {
    id: "q73",
    topic: "Graph Theory",
    question: "Which of the following is NOT a property of a tree?",
    options: ["It is connected", "It contains no loops", "It contains all nodes", "It must contain all branches"],
    answerIndex: 3,
    explanation: "A tree cannot contain all branches if the graph has loops. A tree is a spanning subgraph with no cycles."
  },
  {
    id: "q74",
    topic: "Network Synthesis",
    question: "The driving point impedance of an RL network has:",
    options: ["Interlaced poles and zeros on the negative real axis", "Poles at origin", "Zeros at infinity", "Complex poles"],
    answerIndex: 0,
    explanation: "RL and RC networks have poles and zeros alternating on the negative real axis. For RL, the pole closest to the origin is further than the zero (or at origin)."
  },
  {
    id: "get75",
    topic: "Two-Port Network Parameters",
    question: "Which parameters are most useful for cascading networks?",
    options: ["Z", "Y", "ABCD", "h"],
    answerIndex: 2,
    explanation: "ABCD parameters are designed such that the matrix of cascaded networks is simply the product of their individual ABCD matrices."
  },
  {
    id: "q76",
    topic: "Transmission Lines",
    question: "A quarter-wave transformer is used for:",
    options: ["Impedance matching", "Voltage step-up", "Current amplification", "Phase reversal"],
    answerIndex: 0,
    explanation: "A line of length λ/4 matches ZL to Zin = Z₀²/ZL. It is a fundamental tool for impedance matching."
  },
  {
    id: "q77",
    topic: "AC Analysis",
    question: "The power factor of a purely inductive load is:",
    options: ["0 lagging", "0 leading", "1", "0.5 lagging"],
    answerIndex: 0,
    explanation: "In a pure inductor, current lags voltage by 90°. PF = cos(90°) = 0. Since it's inductive, it's lagging."
  },
  {
    id: "q78",
    topic: "RLC Circuits",
    question: "In a series RLC circuit, at frequencies above resonance, the circuit is:",
    options: ["Resistive", "Capacitive", "Inductive", "Non-linear"],
    answerIndex: 2,
    explanation: "Above resonance (ω > ω₀), XL > XC. The net reactance is inductive, so the current lags the voltage."
  },
  {
    id: "q79",
    topic: "Filter Networks",
    question: "An m-derived filter is used to improve:",
    options: ["Pass-band flatness", "Cut-off sharpness and impedance matching", "Power factor", "Direct current"],
    answerIndex: 1,
    explanation: "m-derived sections provide a sharper cut-off (infinite attenuation near fc) and better impedance matching in the pass-band."
  },
  {
    id: "q80",
    topic: "Network Theorems",
    question: "Tellegen's theorem is based on:",
    options: ["Linearity", "KCL and KVL only", "Ohm's Law", "Energy conservation in AC only"],
    answerIndex: 1,
    explanation: "Tellegen's theorem is valid for any network (linear or non-linear, time-variant or invariant) because it depends solely on topology (KCL/KVL)."
  },
  {
    id: "q81",
    topic: "Network Topology",
    question: "The incidence matrix of a graph relates:",
    options: ["Nodes to branches", "Loops to branches", "Cut-sets to branches", "Nodes to loops"],
    answerIndex: 0,
    explanation: "The incidence matrix [A] describes which branches are connected to which nodes."
  },
  {
    id: "q82",
    topic: "Basic Concepts",
    question: "One kilowatt-hour (kWh) is equal to how many Joules?",
    options: ["3.6 x 10³", "3.6 x 10⁶", "1000", "3600"],
    answerIndex: 1,
    explanation: "1 kWh = 1000 W * 3600 s = 3,600,000 J = 3.6 MJ."
  },
  {
    id: "q83",
    topic: "AC Analysis",
    question: "Complex power S is given by:",
    options: ["VI", "V·I*", "V*/I", "P + Q"],
    answerIndex: 1,
    explanation: "S = V·I* (where I* is the complex conjugate of current). This results in S = P + jQ."
  },
  {
    id: "q84",
    topic: "Network Synthesis",
    question: "A driving point impedance Z(s) = (s+1)/(s+2) represents an:",
    options: ["RC network", "RL network", "LC network", "Active network"],
    answerIndex: 0,
    explanation: "For Z_RC(s), the pole-zero interlacing starts with a zero (or constant) closest to the origin. Here zero is at -1, pole at -2. Correct for RC."
  },
  {
    id: "q85",
    topic: "Two-Port Network Parameters",
    question: "The g-parameters are also known as:",
    options: ["Hybrid parameters", "Inverse hybrid parameters", "Transmission parameters", "Admittance parameters"],
    answerIndex: 1,
    explanation: "g-parameters are the inverse of h-parameters (Hybrid), hence 'Inverse Hybrid'."
  },
  {
    id: "q86",
    topic: "Transmission Lines",
    question: "A transmission line is 'distortionless' if:",
    options: ["R=0, G=0", "LG = RC", "L/C = R/G", "R=G"],
    answerIndex: 1,
    explanation: "The condition for a distortionless line is Heaviside's condition: R/L = G/C or LG = RC. Velocity and attenuation become frequency independent."
  },
  {
    id: "q87",
    topic: "Laplace Transform",
    question: "The Laplace transform of t^n is:",
    options: ["n!/s^(n+1)", "1/s^n", "n/s", "s^n/n!"],
    answerIndex: 0,
    explanation: "L{t^n} = n! / s^(n+1). For n=1 (ramp), it's 1/s²."
  },
  {
    id: "q88",
    topic: "Basic Concepts",
    question: "Which of the following describes a 'passive' element?",
    options: ["It generates energy", "It consumes or stores energy", "It amplifies signals", "It controls current flow"],
    answerIndex: 1,
    explanation: "Passive elements (R, L, C) cannot generate net energy; they either dissipate it or store and release it."
  },
  {
    id: "q89",
    topic: "AC Analysis",
    question: "Resonant frequency of a parallel LC circuit (ideal) is:",
    options: ["1/√(LC)", "1/(2π√LC)", "2π/√(LC)", "√(L/C)"],
    answerIndex: 1,
    explanation: "f₀ = 1/(2π√LC) Hz. This is where inductive and capacitive susceptances cancel out."
  },
  {
    id: "q90",
    topic: "Network Theorems",
    question: "The Reciprocity theorem is applicable to:",
    options: ["All linear networks", "Linear bilateral networks with single source", "Non-linear networks", "Time-varying networks"],
    answerIndex: 1,
    explanation: "Reciprocity applies to linear passive bilateral networks. It states the ratio of excitation to response is constant when positions are swapped."
  },
  {
    id: "q91",
    topic: "Filter Networks",
    question: "The attenuation of a filter in the passband is idealistically:",
    options: ["Infinite", "Zero", "1 dB", "Negative"],
    answerIndex: 1,
    explanation: "Passband = frequencies that are 'passed' with zero attenuation (ideal)."
  },
  {
    id: "q92",
    topic: "Two-Port Network Parameters",
    question: "Parallel connection of two 2-port networks is easily handled by adding their:",
    options: ["Z-matrices", "Y-matrices", "ABCD-matrices", "h-matrices"],
    answerIndex: 1,
    explanation: "For parallel connection, voltages are same and currents add, so [Y_total] = [Y1] + [Y2]."
  },
  {
    id: "q93",
    topic: "Network Synthesis",
    question: "Cauer-II form uses continued fraction expansion of Z(s) or Y(s) around:",
    options: ["s = ∞", "s = 0", "s = 1", "Real axis"],
    answerIndex: 1,
    explanation: "Cauer-I expands around s=∞ (high freq). Cauer-II expands around s=0 (low freq), removing poles at origin."
  },
  {
    id: "q94",
    topic: "AC Analysis",
    question: "A balanced three-phase system has a phase difference of:",
    options: ["90°", "180°", "120°", "60°"],
    answerIndex: 2,
    explanation: "In a 3-phase system, the three voltages are equal in magnitude and displaced by 120° in time."
  },
  {
    id: "q95",
    topic: "Basic Concepts",
    question: "Ideal current source has _____ internal resistance.",
    options: ["Zero", "Infinite", "1 Ohm", "Variable"],
    answerIndex: 1,
    explanation: "An ideal current source delivers a constant current regardless of load; this requires infinite internal parallel resistance."
  },
  {
    id: "q96",
    topic: "Network Topology",
    question: "A planar graph is one that:",
    options: ["Can be drawn in a plane without branches crossing", "Has all nodes in a line", "Is 3-dimensional", "Has only resistors"],
    answerIndex: 0,
    explanation: "Planar graphs can be mapped on a 2D surface with no overlaps. KVL mesh analysis only works correctly for planar graphs."
  },
  {
    id: "q97",
    topic: "RLC Circuits",
    question: "The 'Transient response' of a circuit depends on:",
    options: ["Forcing function only", "Network elements and initial conditions", "Driving frequency only", "Resistance only"],
    answerIndex: 1,
    explanation: "Transients are the natural response (eigen-modes) of the system, determined by L, C, R values and energy stored at t=0."
  },
  {
    id: "q98",
    topic: "Two-Port Network Parameters",
    question: "Symmetrical lattice networks are always:",
    options: ["Reciprocal", "Non-reciprocal", "Active", "Unstable"],
    answerIndex: 0,
    explanation: "Lattice networks built from passive components are reciprocal."
  },
  {
    id: "q99",
    topic: "Network Synthesis",
    question: "In a Foster-I form of LC network, the first element (from left) can be:",
    options: ["Series L or Series C", "Shunt L or Shunt C", "Resistor", "Diode"],
    answerIndex: 0,
    explanation: "Foster-I uses series components. Driving point impedance Z(s) for LC might have a pole at origin (series C) or infinity (series L)."
  },
  {
    id: "q100",
    topic: "Final Review",
    question: "Network Analysis primarily involves finding:",
    options: ["Component values to meet specs", "Currents and voltages given a network", "New materials for semiconductors", "Power plant locations"],
    answerIndex: 1,
    explanation: "Analysis = Find response given network and input. Synthesis = Find network given desired response."
  },
  {
    id: "q101",
    course: "Network Analysis & Synthesis",
    topic: "Mutual Inductance",
    question: "The dot convention is used to determine the _____ of induced voltage.",
    options: ["Magnitude", "Phase", "Polarity", "Frequency"],
    answerIndex: 2,
    explanation: "Dot convention indicates whether the induced voltage in one coil due to current in another coil is positive or negative at a specific terminal."
  },
  {
    id: "q102",
    topic: "Mutual Inductance",
    question: "The coefficient of coupling 'k' is defined as:",
    options: ["M / √(L₁L₂)", "M / (L₁L₂)", "√(L₁L₂) / M", "M² / (L₁L₂)"],
    answerIndex: 0,
    explanation: "k = M / √(L₁L₂), where 0 ≤ k ≤ 1. k=1 means perfect coupling; k=0 means no magnetic coupling."
  },
  {
    id: "q103",
    topic: "Three-Phase Systems",
    question: "In a balanced star (Y) connection, the line voltage VL is _____ times the phase voltage VPh.",
    options: ["1", "√3", "3", "1/√3"],
    answerIndex: 1,
    explanation: "For star connection: VL = √3 VPh. Line current equals phase current (IL = IPh)."
  },
  {
    id: "q104",
    topic: "Three-Phase Systems",
    question: "In a balanced delta (Δ) connection, the line current IL is _____ times the phase current IPh.",
    options: ["1", "√3", "3", "1/√3"],
    answerIndex: 1,
    explanation: "For delta connection: IL = √3 IPh. Line voltage equals phase voltage (VL = VPh)."
  },
  {
    id: "q105",
    topic: "Polyphase Circuits",
    question: "Total power in a balanced 3-phase circuit is given by:",
    options: ["3 VL IL cosφ", "√3 VL IL cosφ", "VL IL cosφ", "3 VPh IPh sinφ"],
    answerIndex: 1,
    explanation: "P = √3 VL IL cosφ. Alternatively, P = 3 VPh IPh cosφ. Both are valid for balanced systems."
  },
  {
    id: "q106",
    topic: "Network Theorems",
    question: "Millman's theorem is used to find voltage at a node where several _____ are connected in parallel.",
    options: ["Resistors", "Voltage sources with series impedance", "Current sources", "Capacitors only"],
    answerIndex: 1,
    explanation: "Millman's theorem simplifies a network of multiple voltage sources in parallel by calculating a single equivalent voltage source."
  },
  {
    id: "q107",
    topic: "Two-Port Network Parameters",
    question: "Two networks are connected in series if their _____ add up.",
    options: ["Y-matrices", "Z-matrices", "ABCD-matrices", "h-matrices"],
    answerIndex: 1,
    explanation: "In series connection, currents are same and voltages add: [Z_total] = [Z1] + [Z2]."
  },
  {
    id: "q108",
    topic: "Resonance",
    question: "In a parallel resonant circuit, the impedance at resonance is:",
    options: ["Zero", "Minimum", "Maximum", "Infinite (ideal)"],
    answerIndex: 2,
    explanation: "Parallel resonance is 'anti-resonance'. Admittance is minimum, so impedance is maximum. Current is minimum."
  },
  {
    id: "q109",
    topic: "Basic Concepts",
    question: "A practical voltage source is represented as an ideal source in:",
    options: ["Series with resistance", "Parallel with resistance", "Series with capacitance", "Parallel with inductance"],
    answerIndex: 0,
    explanation: "Real voltage sources have internal resistance that causes voltage drop as current increases, modeled as series resistance."
  },
  {
    id: "q110",
    topic: "Network Synthesis",
    question: "The poles of a driving point impedance function Z(s) must lie in the:",
    options: ["Right half of s-plane", "Left half of s-plane including imaginary axis", "Positive real axis", "Imaginary axis only"],
    answerIndex: 1,
    explanation: "For stability and causality (PR requirement), poles of Z(s) cannot be in the Right Half Plane. They must be in the Left Half Plane or on the Imaginary axis (simple)."
  },
  {
    id: "q111",
    topic: "Graph Theory",
    question: "The incidence matrix of a graph has a rank of:",
    options: ["n", "n - 1", "b", "b - n + 1"],
    answerIndex: 1,
    explanation: "A graph with n nodes has an incidence matrix of rank n-1. One row is usually redundant and removed (reduced incidence matrix)."
  },
  {
    id: "q112",
    topic: "Transmission Lines",
    question: "Standing Wave Ratio (SWR) is 1 when:",
    options: ["Load is short circuited", "Load is open circuited", "Load is matched to Z₀", "Load is purely reactive"],
    answerIndex: 2,
    explanation: "SWR = (1+|Γ|)/(1-|Γ|). If ZL = Z₀, Γ = 0, so SWR = 1. This means no power is reflected."
  },
  {
    id: "q113",
    topic: "AC Analysis",
    question: "Effective value of a periodic wave is its _____ value.",
    options: ["Average", "Peak", "RMS", "DC"],
    answerIndex: 2,
    explanation: "Effective value is the RMS (Root Mean Square) value, representing the DC equivalent for power delivery."
  },
  {
    id: "q114",
    topic: "Network Theorems",
    question: "Substitution theorem is used to replace a branch with:",
    options: ["A resistor", "A known voltage or current source", "Any component", "Nothing"],
    answerIndex: 1,
    explanation: "A branch with known voltage V and current I can be replaced by an independent voltage source V or current source I without changing external circuit variables."
  },
  {
    id: "q115",
    topic: "Coupled Circuits",
    question: "If two coils are wound on the same core, the coupling is:",
    options: ["Loose", "Tight", "Zero", "Negative"],
    answerIndex: 1,
    explanation: "A shared magnetic core ensures high flux linkage, resulting in high 'k' (tight coupling)."
  },
  {
    id: "q116",
    topic: "Three-Phase Systems",
    question: "Phase sequence typically used in 3-phase systems is:",
    options: ["ABC or ACB", "RYB", "Both a and b", "Neither"],
    answerIndex: 2,
    explanation: "Phase sequence refers to the order voltages reach peaks (e.g., A-B-C or R-Y-B in different standards)."
  },
  {
    id: "q117",
    topic: "Filter Networks",
    question: "The bandwidth of a band-pass filter is:",
    options: ["f₂ + f₁", "f₂ - f₁", "√(f₁f₂)", "f₁ / f₂"],
    answerIndex: 1,
    explanation: "Bandwidth is defined as the range between upper (f₂) and lower (f₁) cut-off frequencies."
  },
  {
    id: "q118",
    topic: "Two-Port Network Parameters",
    question: "For a symmetric network, Z₁₁ equals:",
    options: ["Z₁₂", "Z₂₂", "Z₂₁", "0"],
    answerIndex: 1,
    explanation: "Symmetry means the network 'looks' the same from Port 1 as Port 2, so input impedances Z₁₁ and Z₂₂ must be equal."
  },
  {
    id: "q119",
    topic: "Network Synthesis",
    question: "Foster-II realization involves parallel connection of:",
    options: ["Series RC sections", "Series LC sections", "Parallel LC tanks", "Resistors only"],
    answerIndex: 1,
    explanation: "Foster-II expands the admittance Y(s) into a sum of terms, resulting in parallel branches consisting of series resonant circuits."
  },
  {
    id: "q120",
    topic: "Basic Concepts",
    question: "Potential of a ground node is always considered to be:",
    options: ["Negative", "Variable", "Zero", "Positive"],
    answerIndex: 2,
    explanation: "Ground is the reference point (datum) defined as 0 V."
  },
  {
    id: "q121",
    topic: "Network Theorems",
    question: "Maximum power transfer theorem for AC circuits with variable load impedance ZL results in matching _____ to Zs*.",
    options: ["Re(ZL)", "ZL", "Im(ZL)", "Magnitude only"],
    answerIndex: 1,
    explanation: "Maximum power transfer occurs when ZL = Zs* (conjugate matching), where Zs is the source impedance."
  },
  {
    id: "q122",
    topic: "LC Networks",
    question: "Reactance function of LC networks always _____ with frequency.",
    options: ["Increases", "Decreases", "Remains constant", "Oscillates"],
    answerIndex: 0,
    explanation: "The slope dX(ω)/dω is always positive for lossless (LC) driving point reactance functions (Foster's Reactance Theorem)."
  },
  {
    id: "q123",
    topic: "Two-Port Network Parameters",
    question: "Inverse hybrid parameters are denoted as:",
    options: ["h", "g", "y", "z"],
    answerIndex: 1,
    explanation: "g-parameters relate I1, V2 to V1, I2 (inverse of h-parameters)."
  },
  {
    id: "q124",
    topic: "AC Analysis",
    question: "For a three-phase delta system, neutral wire is:",
    options: ["Necessary", "Optional", "Not available", "Ground only"],
    answerIndex: 2,
    explanation: "A Delta connection uses only 3 wires; a neutral point is not naturally available (unlike Star/Y connection)."
  },
  {
    id: "q125",
    topic: "Filter Networks",
    question: "A band-stop filter is also known as a:",
    options: ["Notch filter", "LPF", "HPF", "Integrator"],
    answerIndex: 0,
    explanation: "A notch filter is a band-stop filter with a very narrow stop-band, usually used to filter out 50/60 Hz hum."
  },
  {
    id: "q126",
    topic: "Graph Theory",
    question: "Minimum number of branches required to connect all n nodes without loops is:",
    options: ["n", "n-1", "n+1", "b"],
    answerIndex: 1,
    explanation: "This defines a tree (spanning tree), which always has exactly n-1 branches."
  },
  {
    id: "q127",
    topic: "Network Functions",
    question: "The degree of a driving point impedance function numerator and denominator can differ by at most:",
    options: ["0", "1", "2", "Unlimited"],
    answerIndex: 1,
    explanation: "For PR functions (passive networks), the difference in degree cannot exceed 1 to ensure stability at zero and infinity."
  },
  {
    id: "q128",
    topic: "Transmission Lines",
    question: "If a line is terminated in its characteristic impedance Z₀, reflection coefficient is:",
    options: ["1", "0", "-1", "Infinite"],
    answerIndex: 1,
    explanation: "Γ = (ZL - Z₀)/(ZL + Z₀). If ZL = Z₀, Γ = 0/2Z₀ = 0."
  },
  {
    id: "q129",
    topic: "Network Synthesis",
    question: "Cauer-I form realization of an LC network uses:",
    options: ["Capacitors only", "Inductors only", "Ladder of Inductors and Capacitors", "Active filters"],
    answerIndex: 2,
    explanation: "Cauer-I uses continued fraction expansion to create a ladder structure of series L and shunt C (or vice versa)."
  },
  {
    id: "q130",
    topic: "State Variable Analysis",
    question: "State variables for a capacitor is its _____ and for an inductor is its _____.",
    options: ["Voltage; Current", "Current; Voltage", "Energy; Power", "Charge; Flux"],
    answerIndex: 0,
    explanation: "Vc and Il are standard state variables because they define the energy state of the system."
  },
  {
    id: "q131",
    topic: "Basic Concepts",
    question: "Supernode analysis is used when a _____ is connected between two non-reference nodes.",
    options: ["Resistor", "Current source", "Voltage source", "Ground"],
    answerIndex: 2,
    explanation: "A supernode is formed when a voltage source (dependent or independent) is between two nodes, as the current through the source is not immediately known."
  },
  {
    id: "q132",
    topic: "AC Analysis",
    question: "The power factor of a purely capacitive circuit is:",
    options: ["0 lagging", "0 leading", "1", "0.5 leading"],
    answerIndex: 1,
    explanation: "Current leads voltage by 90° in a capacitor. PF = cos(90°) = 0, leading."
  },
  {
    id: "q133",
    topic: "Coupled Circuits",
    question: "Total inductance of two coils L₁ and L₂ in series 'aiding' is:",
    options: ["L₁ + L₂", "L₁ + L₂ - 2M", "L₁ + L₂ + 2M", "L₁ + L₂ + M"],
    answerIndex: 2,
    explanation: "L_eq = L₁ + L₂ + 2M when magnetic fluxes reinforce each other (dots match)."
  },
  {
    id: "q134",
    topic: "Resonance",
    question: "Bandwidth (BW) of a resonant circuit is inversely proportional to its:",
    options: ["Resonant frequency", "Power", "Quality Factor (Q)", "Resistance"],
    answerIndex: 2,
    explanation: "Q = f₀ / BW → BW = f₀ / Q. High Q means narrow (sharp) bandwidth."
  },
  {
    id: "q135",
    topic: "Two-Port Network Parameters",
    question: "The condition for reciprocity in transmission parameters is:",
    options: ["A = D", "B = C", "AD - BC = 1", "AD - BC = 0"],
    answerIndex: 2,
    explanation: "For ABCD parameters, a reciprocal network satisfies the determinant condition AD - BC = 1."
  },
  {
    id: "q136",
    topic: "Network Synthesis",
    question: "Driving point impedance of an LC network must have poles and zeros on _____.",
    options: ["Real axis", "Imaginary axis", "Right-half plane", "Negative real axis"],
    answerIndex: 1,
    explanation: "Lossless (LC) networks have poles and zeros only on the jω axis, alternating."
  },
  {
    id: "q137",
    topic: "Filter Networks",
    question: "In a low-pass filter, the 'passband' goes from:",
    options: ["0 to fc", "fc to ∞", "f₁ to f₂", "0 to ∞"],
    answerIndex: 0,
    explanation: "Low-pass means frequencies from DC (0) up to cut-off (fc) are passed."
  },
  {
    id: "q138",
    topic: "Graph Theory",
    question: "The maximum number of trees for a complete graph with 'n' nodes is:",
    options: ["n!", "n^(n-2)", "2^n", "n^n"],
    answerIndex: 1,
    explanation: "Cayley's formula states that for a complete graph (all nodes connected to each other), the number of spanning trees is n^(n-2)."
  },
  {
    id: "q139",
    topic: "Transient Analysis",
    question: "In a series RC circuit, the time constant τ is:",
    options: ["L/R", "R/L", "RC", "1/RC"],
    answerIndex: 2,
    explanation: "τ = RC is the time taken for capacitor voltage to reach 63.2% of its final value during charging."
  },
  {
    id: "q140",
    topic: "Three-Phase Systems",
    question: "Neutral current in a balanced 3-phase star system is:",
    options: ["3 x IPh", "IPh", "Zero", "√3 x IPh"],
    answerIndex: 2,
    explanation: "The sum of three equal phasors displaced by 120° is zero. In a balanced system, In = Ia + Ib + Ic = 0."
  },
  {
    id: "q141",
    topic: "Two-Port Network Parameters",
    question: "Parameter 'h₁₁' of hybrid parameters is:",
    options: ["Input Impedance with output short", "Output Admittance with input open", "Voltage gain", "Current gain"],
    answerIndex: 0,
    explanation: "h₁₁ = V1/I1 with V2=0. It represents input impedance (Ohms) under short-circuit output conditions."
  },
  {
    id: "q142",
    topic: "Network Theorems",
    question: "The power delivered to the load is maximum when load resistance equals:",
    options: ["Source resistance", "Twice source resistance", "Zero", "Infinity"],
    answerIndex: 0,
    explanation: "For purely resistive DC circuits, maximum power transfer occurs when RL = Rs."
  },
  {
    id: "q143",
    topic: "Basic Concepts",
    question: "KCL is the manifestation of conservation of _____.",
    options: ["Energy", "Momentum", "Charge", "Voltage"],
    answerIndex: 2,
    explanation: "Charge cannot be created or destroyed at a node; total charge in equals total charge out per unit time."
  },
  {
    id: "q144",
    topic: "Network Synthesis",
    question: "Driving point impedance of RC network has poles and zeros alternating on _____ axis.",
    options: ["Positive real", "Negative real", "Imaginary", "Complex"],
    answerIndex: 1,
    explanation: "RC networks have real, simple, negative poles and zeros that alternate."
  },
  {
    id: "q145",
    topic: "Coupled Circuits",
    question: "Two coils L₁=4H and L₂=9H have M=3H. The coupling coefficient k is:",
    options: ["0.33", "0.5", "0.25", "0.75"],
    answerIndex: 1,
    explanation: "k = M / √(L₁L₂) = 3 / √(4*9) = 3 / √36 = 3/6 = 0.5."
  },
  {
    id: "q146",
    topic: "Two-Port Network Parameters",
    question: "The parameter 'h₂₁' represents:",
    options: ["Forward current gain", "Reverse voltage gain", "Input impedance", "Output admittance"],
    answerIndex: 0,
    explanation: "h₂₁ = I2/I1 with V2=0. This defines forward current gain, useful in transistor modeling."
  },
  {
    id: "q147",
    topic: "Transmission Lines",
    question: "Characteristic impedance of coaxial cable is typically between:",
    options: ["10-20 Ω", "50-75 Ω", "100-200 Ω", "300-600 Ω"],
    answerIndex: 1,
    explanation: "Most RF coaxial cables have Z₀ of 50 Ω (power) or 75 Ω (low loss)."
  },
  {
    id: "q148",
    topic: "Filter Networks",
    question: "The image impedance Zi of a symmetric filter section is constant at:",
    options: ["Passband", "Stopband", "Cut-off frequency only", "None"],
    answerIndex: 3,
    explanation: "Image impedance typically varies with frequency within the passband, which is why m-derived sections are used to flatten it."
  },
  {
    id: "q149",
    topic: "Network Functions",
    question: "A network function H(s) is stable if:",
    options: ["All its roots are real", "All its poles are in LHP", "It has no zeros", "It is linear"],
    answerIndex: 1,
    explanation: "Stability implies the natural response decays; this requires all poles to have strictly negative real parts."
  },
  {
    id: "q150",
    topic: "Mid-Term Review",
    question: "Phasor analysis is valid for circuits with _____ excitation.",
    options: ["DC", "Sinusoidal steady-state", "Square wave", "Impulse"],
    answerIndex: 1,
    explanation: "Phasors replace time-domain sinusoids with complex constants, valid only for single-frequency steady-state sinusoidal signals."
  },
  {
    id: "q151",
    topic: "Fourier Series",
    question: "A periodic function f(t) symmetric about origin (f(t) = -f(-t)) is called _____ and contains only _____ terms.",
    options: ["Even; Cosine", "Odd; Sine", "Odd; Cosine", "Even; Sine"],
    answerIndex: 1,
    explanation: "Odd functions have sine symmetry. Fourier series of an odd function contains only b_n (sine) terms; all a_n terms are zero."
  },
  {
    id: "q152",
    topic: "Fourier Series",
    question: "The 'Gibbs Phenomenon' describes the overshoot of Fourier series near:",
    options: ["Poles", "Zeros", "Points of discontinuity", "Resonance"],
    answerIndex: 2,
    explanation: "Near a jump discontinuity, the partial sums of a Fourier series exhibit a 9% overshoot, regardless of how many terms are added."
  },
  {
    id: "q153",
    topic: "Fourier Series",
    question: "The power of a periodic signal is equal to the sum of powers of its Fourier components. This is:",
    options: ["Tellegen's theorem", "Parseval's theorem", "Superposition", "Millman's theorem"],
    answerIndex: 1,
    explanation: "Parseval's theorem relates the total energy/power in the time domain to the total energy/power in the frequency domain."
  },
  {
    id: "q154",
    topic: "Interconnection of Two-Ports",
    question: "Series-Parallel connection of two-ports is handled by adding their _____.",
    options: ["Z-matrices", "Y-matrices", "h-matrices", "ABCD-matrices"],
    answerIndex: 2,
    explanation: "In series-parallel, input ports are in series (current same, voltage adds) and output ports in parallel (voltage same, current adds). This corresponds to h-parameters."
  },
  {
    id: "q155",
    topic: "Interconnection of Two-Ports",
    question: "Parallel-Series connection of two-ports is handled by adding their _____.",
    options: ["Z-matrices", "Y-matrices", "g-matrices", "ABCD-matrices"],
    answerIndex: 2,
    explanation: "Parallel-Series connection corresponds to g-parameters (inverse hybrid)."
  },
  {
    id: "q156",
    topic: "Network Topology",
    question: "The dimension of the Tie-set matrix [B] is:",
    options: ["(n-1) x b", "(b-n+1) x b", "n x b", "b x b"],
    answerIndex: 1,
    explanation: "The Tie-set matrix has rows equal to the number of fundamental loops (b-n+c) and columns equal to the number of branches (b)."
  },
  {
    id: "q157",
    topic: "Network Topology",
    question: "The fundamental cut-set matrix [Q] relates:",
    options: ["Branch currents to link currents", "Branch voltages to tree-branch voltages", "Node voltages to branch voltages", "Loops to nodes"],
    answerIndex: 1,
    explanation: "The Q matrix defines branch voltages in terms of the spanning tree branch voltages."
  },
  {
    id: "q158",
    topic: "Transient Analysis",
    question: "The 'natural' response of a circuit is determined by its:",
    options: ["Input source", "Network topology and values", "Initial energy", "Both b and c"],
    answerIndex: 3,
    explanation: "The natural response depends on the system's own properties (L, C, R) and the stored energy (Initial conditions) that 'excites' these modes."
  },
  {
    id: "q159",
    topic: "AC Analysis",
    question: "The impedance of an ideal transformer with turns ratio n=N2/N1 and load ZL is:",
    options: ["n² ZL", "ZL / n²", "n ZL", "ZL / n"],
    answerIndex: 1,
    explanation: "Impedance looking into the primary is Z_in = (N1/N2)² ZL = ZL/n². Note: If reflected to secondary, it depends on viewpoint."
  },
  {
    id: "q160",
    topic: "Filter Networks",
    question: "The characteristic impedance of a π-section filter is given by:",
    options: ["√(Z1 Z2)", "√(Z1 Z2 / (1 + Z1/4Z2))", "Z1 + Z2", "√(Z1/Z2)"],
    answerIndex: 1,
    explanation: "Z_0π = √(Z1 Z2 / (1 + Z1/4Z2)). For a T-section, it is √(Z1 Z2 (1 + Z1/4Z2))."
  },
  {
    id: "q161",
    topic: "Network Theorems",
    question: "Compensation theorem is used to calculate change in current when a _____ is changed.",
    options: ["Source", "Resistance", "Branch impedance", "Node"],
    answerIndex: 2,
    explanation: "If an impedance Z changes by ΔZ, the current change is calculated by injecting a voltage source V = I·ΔZ in series."
  },
  {
    id: "q162",
    topic: "S-Domain Analysis",
    question: "The s-domain equivalent of an inductor L with initial current I₀ is a complex impedance sL in series with a voltage source of value:",
    options: ["LI₀", "I₀ / s", "L / I₀", "sI₀"],
    answerIndex: 0,
    explanation: "V(s) = sLI(s) - LI₀. The initial condition acts as an impulsive voltage/step pulse in the s-domain."
  },
  {
    id: "q163",
    topic: "S-Domain Analysis",
    question: "The s-domain equivalent of a capacitor C with initial voltage V₀ is an impedance 1/sC in series with a voltage source of value:",
    options: ["CV₀", "V₀ / s", "V₀", "sV₀"],
    answerIndex: 1,
    explanation: "V(s) = (1/sC)I(s) + V₀/s. The initial voltage acts as a step source of magnitude V₀."
  },
  {
    id: "q164",
    topic: "Two-Port Network Parameters",
    question: "Wait, h-parameters are most commonly used for modeling:",
    options: ["Diodes", "BJTs (Bipolar Junction Transistors)", "Op-Amps", "Transformers"],
    answerIndex: 1,
    explanation: "h-parameters (h_fe, h_ie, etc.) are the standard way small-signal characteristics of BJTs are provided in datasheets."
  },
  {
    id: "q165",
    topic: "Transmission Lines",
    question: "The velocity of propagation v for a lossless transmission line is:",
    options: ["1 / √(LC)", "√(LC)", "L / C", "C / L"],
    answerIndex: 0,
    explanation: "v = 1 / √(LC) meters/second. In vacuum, it equals the speed of light."
  },
  {
    id: "q166",
    topic: "Fourier Transform",
    question: "The Fourier transform of a unit impulse δ(t) is:",
    options: ["1/jω", "1", "2πδ(ω)", "e^(-jω)"],
    answerIndex: 1,
    explanation: "The impulse contains all frequencies with equal weight (magnitude 1, phase 0)."
  },
  {
    id: "q167",
    topic: "Polyphase Systems",
    question: "In two-wattmeter method of power measurement, if one wattmeter reads zero, the load power factor is:",
    options: ["1", "0", "0.5", "0.866"],
    answerIndex: 2,
    explanation: "W1=VL·IL·cos(30-φ), W2=VL·IL·cos(30+φ). If W2=0, cos(30+φ)=0 → 30+φ=90 → φ=60. PF = cos(60°) = 0.5."
  },
  {
    id: "q168",
    topic: "Network Synthesis",
    question: "A lossless network containing only L and C can only have poles on the _____.",
    options: ["Negative real axis", "Imaginary axis", "Right half plane", "Origin only"],
    answerIndex: 1,
    explanation: "Lossless means no dissipation (R=0). Real parts of poles must be 0, placing them strictly on the jω axis."
  },
  {
    id: "q169",
    topic: "Filter Networks",
    question: "For a low-pass filter, the 'Stopband' region is where attenuation is _____.",
    options: ["Zero", "Very high", "Negative", "Constant"],
    answerIndex: 1,
    explanation: "Stopband frequencies are rejected/attenuated significantly."
  },
  {
    id: "q170",
    topic: "Graph Theory",
    question: "Two graphs are isomorphic if they have the same:",
    options: ["Number of branches", "Structure (Incidence relationship)", "Colors", "Components"],
    answerIndex: 1,
    explanation: "Isomorphism means the connectivity is identical even if the visual drawing looks different."
  },
  {
    id: "q171",
    topic: "Resonance",
    question: "Quality factor Q can be viewed as the ratio of _____ power to _____ power.",
    options: ["Active; Reactive", "Reactive; Active", "Apparent; Real", "Input; Output"],
    answerIndex: 1,
    explanation: "Q = 2π * (Peak Energy Stored) / (Energy Dissipated per cycle) = Q_Reactive / P_Active."
  },
  {
    id: "q172",
    topic: "Two-Port Network Parameters",
    question: "If Z₁₂ = 0 for a 2-port network, the network is:",
    options: ["Reciprocal", "Unilateral", "Bilateral", "Passive"],
    answerIndex: 1,
    explanation: "Unilateral means signal flows in one direction only (no reverse transfer). This is typical of active devices like amplifiers."
  },
  {
    id: "q173",
    topic: "Network Theorems",
    question: "The maximum power transfer efficiency for η = P_load / P_total during maximum power condition is:",
    options: ["100%", "75%", "50%", "25%"],
    answerIndex: 2,
    explanation: "When RL = Rs, power is split equally between source resistance and load resistance, leading to 50% efficiency."
  },
  {
    id: "q174",
    topic: "Network Synthesis",
    question: "The driving point impedance of an LC network Z(s) = (s² + 1) / (s(s² + 4)) represents:",
    options: ["Foster-I LC", "Foster-II LC", "Both", "Active Filter"],
    answerIndex: 2,
    explanation: "It is a valid LC driving point function (alternating poles/zeros on jω axis). Can be realized in any LC form."
  },
  {
    id: "q175",
    topic: "AC Analysis",
    question: "In an AC circuit, the product of Reactive Power and Active Power is related to _____.",
    options: ["Power factor", "Apparent power square", "Admittance", "Nothing specific"],
    answerIndex: 3,
    explanation: "There is no widely useful law for the 'product'. The sum of their squares equals S²."
  },
  {
    id: "q176",
    topic: "Basic Concepts",
    question: "The power consumed by a pure capacitor is:",
    options: ["Infinite", "Zero", "VI", "I²R"],
    answerIndex: 1,
    explanation: "Ideal capacitors store energy in electric fields but do not consume (dissipate) net energy."
  },
  {
    id: "q177",
    topic: "Filter Networks",
    question: "A high-pass filter section has a series capacitor C and shunt inductor L. The cut-off frequency is:",
    options: ["1/(4π√LC)", "1/(2π√LC)", "1/(π√LC)", "Zero"],
    answerIndex: 0,
    explanation: "For the constant-k HPF sections, fc = 1/(4π√LC)."
  },
  {
    id: "q178",
    topic: "Fourier Series",
    question: "The 'effective' value of a signal with harmonics is √[A₀² + ½Σ(An² + Bn²)]. This is an application of:",
    options: ["Maximum power", "Superposition of power", "Kirchhoff's laws", "Transformation"],
    answerIndex: 1,
    explanation: "Total RMS power is the sum of DC and harmonic RMS powers (Superposition holds for average power of orthogonal signals)."
  },
  {
    id: "q179",
    topic: "Two-Port Network Parameters",
    question: "ABCD parameters are defined as [V1; I1] = [A B; C D] [V2; -I2]. Why is -I2 used?",
    options: ["Arbitrary convention", "To treat output current as leaving the network", "To make cascading easy", "Mathematics"],
    answerIndex: 2,
    explanation: "This convention makes the input current of the second stage equal to the 'output' current used in the matrix for the first stage."
  },
  {
    id: "q180",
    topic: "Network Topology",
    question: "The number of links (L) in terms of branches (b) and nodes (n) is:",
    options: ["b - n + 1", "n - 1", "b - n", "b + n"],
    answerIndex: 0,
    explanation: "Links are branches not part of the tree. Since tree has n-1 branches, L = b - (n-1) = b - n + 1."
  },
  {
    id: "q181",
    topic: "Laplace Transform",
    question: "The Laplace transform of δ'(t) (unit doublet) is:",
    options: ["s", "1/s", "1", "s²"],
    answerIndex: 0,
    explanation: "L{f'(t)} = sF(s) - f(0). Since L{δ(t)} = 1, L{δ'(t)} = s."
  },
  {
    id: "q182",
    topic: "Transmission Lines",
    question: "A lossless line has L=250 nH/m and C=100 pF/m. Z₀ is:",
    options: ["50 Ω", "75 Ω", "25 Ω", "10 Ω"],
    answerIndex: 0,
    explanation: "Z₀ = √(L/C) = √(250e-9 / 100e-12) = √2500 = 50 Ω."
  },
  {
    id: "q183",
    topic: "Graph Theory",
    question: "If a graph has 5 nodes and 7 branches, how many fundamental loops does it have?",
    options: ["2", "3", "5", "7"],
    answerIndex: 1,
    explanation: "L = b - n + 1 = 7 - 5 + 1 = 3 loops."
  },
  {
    id: "q184",
    topic: "Filter Networks",
    question: "A band-pass filter has cut-off frequencies 1kHz and 4kHz. Centered frequency (geometric) is:",
    options: ["2.5 kHz", "2 kHz", "3 kHz", "5 kHz"],
    answerIndex: 1,
    explanation: "f₀ = √(f1*f2) = √(1000 * 4000) = √4,000,000 = 2000 Hz = 2 kHz."
  },
  {
    id: "q185",
    topic: "Fourier Series",
    question: "Which waveform contains only odd harmonics?",
    options: ["Pure Sine wave", "Square wave with 50% duty cycle", "Sawtooth wave", "Half-wave rectified sine"],
    answerIndex: 1,
    explanation: "Square waves have half-wave symmetry, meaning f(t-T/2) = -f(t). This symmetry removes all even harmonics."
  },
  {
    id: "q186",
    topic: "Transient Analysis",
    question: "Initial current in an inductor at t=0- is Io. At t=0+, the current must be:",
    options: ["Zero", "Infinite", "Io", "Variable"],
    answerIndex: 2,
    explanation: "Current through an inductor cannot change instantaneously because of the relation v = L di/dt (would require infinite voltage)."
  },
  {
    id: "q187",
    topic: "Two-Port Network Parameters",
    question: "Parameter 'C' in ABCD parameters is:",
    options: ["Short circuit input admittance", "Open circuit transfer admittance", "Voltage ratio", "Current ratio"],
    answerIndex: 1,
    explanation: "I1 = CV2 - DI2. If I2=0 (open output), C = I1/V2, which is transfer admittance."
  },
  {
    id: "q188",
    topic: "Network Synthesis",
    question: "Which network is completely characterized by its reactance function?",
    options: ["RL", "RC", "LC", "RLC"],
    answerIndex: 2,
    explanation: "For lossless LC networks, the driving point function is purely reactive (Z=jX)."
  },
  {
    id: "q189",
    topic: "AC Analysis",
    question: "The power factor of a circuit can be improved by connecting a _____ in parallel.",
    options: ["Resistor", "Inductor", "Capacitor", "Transistor"],
    answerIndex: 2,
    explanation: "Most industrial loads are inductive. Capacitors supply leading reactive power to cancel lagging reactive power, bringing PF closer to 1."
  },
  {
    id: "q190",
    topic: "Basic Concepts",
    question: "Number of meshes in a planar graph is equal to:",
    options: ["b - n + 1", "n - 1", "b", "n"],
    answerIndex: 0,
    explanation: "For planar graphs, the number of independent loops (meshes) is b - n + 1."
  },
  {
    id: "q191",
    topic: "State Variable Analysis",
    question: "The state equation is written as:",
    options: ["x = Ax + Bu", "y = Cx + Du", "Both", "None"],
    answerIndex: 2,
    explanation: "State-space representation consists of the state equation (a) and output equation (b)."
  },
  {
    id: "q192",
    topic: "Polyphase Systems",
    question: "Power measurement by two wattmeters gives W1 and W2. Phase angle φ is:",
    options: ["tan(φ) = √3 (W1-W2)/(W1+W2)", "cos(φ) = W1+W2", "tan(φ) = (W1-W2)", "sin(φ) = W1/W2"],
    answerIndex: 0,
    explanation: "This is a standard formula for calculating load phase from two wattmeter readings."
  },
  {
    id: "q193",
    topic: "Transmission Lines",
    question: "Infinite line impedance is equal to:",
    options: ["Zero", "Infinity", "Characteristic impedance Z₀", "Load impedance"],
    answerIndex: 2,
    explanation: "An infinitely long line (or one terminated correctly) prevents reflections, so the input impedance is exactly Z₀."
  },
  {
    id: "q194",
    topic: "Network Theorems",
    question: "In Thevenin's theorem, Rth is calculated by:",
    options: ["Shorting voltage sources, opening current sources", "Opening all sources", "Shorting all sources", "Connecting a test source to output"],
    answerIndex: 0,
    explanation: "To find equivalent resistance, independent sources are 'zeroed' (V=0 is short, I=0 is open)."
  },
  {
    id: "q195",
    topic: "Filter Networks",
    question: "Cut-off frequency of a constant-k filter section is the frequency at which _____ impedance becomes zero or infinite.",
    options: ["Input", "Characteristic", "Load", "Source"],
    answerIndex: 1,
    explanation: "At the transition between passband and stopband, Z₀ changes from real to imaginary."
  },
  {
    id: "q196",
    topic: "Two-Port Network Parameters",
    question: "Condition for symmetry in y-parameters is:",
    options: ["y11 = y12", "y11 = y22", "y12 = y21", "y11 y22 = 1"],
    answerIndex: 1,
    explanation: "Like Z-parameters, symmetry requires y11 = y22."
  },
  {
    id: "q197",
    topic: "AC Analysis",
    question: "Phase difference between line and phase voltage in a star connection is:",
    options: ["0°", "120°", "30°", "90°"],
    answerIndex: 2,
    explanation: "The line voltage VL leads the corresponding phase voltage VPh by 30°."
  },
  {
    id: "q198",
    topic: "Fourier Series",
    question: "The area under one cycle of a pure sine wave is:",
    options: ["1", "π", "Zero", "2"],
    answerIndex: 2,
    explanation: "The positive half-cycle cancels the negative half-cycle exactly."
  },
  {
    id: "q199",
    topic: "Mid-Term Review",
    question: "Which element stores energy in a magnetic field?",
    options: ["Resistor", "Capacitor", "Inductor", "Battery"],
    answerIndex: 2,
    explanation: "Inductors store energy in magnetic flux linkage when current flows through them."
  },
  {
    id: "q200",
    topic: "Final Conceptual Review",
    question: "Network Synthesis is generally _____ than Network Analysis.",
    options: ["Easier", "More difficult", "Same complexity", "Calculated the same"],
    answerIndex: 1,
    explanation: "Analysis usually has a unique solution. Synthesis is often open-ended (design) with many possible physical realizations (Foster, Cauer, etc.)."
  },
  {
    id: "ae1",
    course: "Applied Electronics I",
    topic: "BJT & Diode Applications",
    question: "If a BJT is to be used as a switch, it must operate in:",
    options: ["Cut-off mode or active mode", "Active Mode or saturation mode", "Cut-off mode or saturation mode", "Cut-off mode or saturation mode or active mode"],
    answerIndex: 2,
    explanation: "For switching applications, a BJT operates in Cut-off (OFF) and Saturation (ON) regions. The active region is used for amplification."
  },
  {
    id: "ae2",
    course: "Applied Electronics I",
    topic: "Rectifiers",
    question: "The peak inverse voltage (PIV) across a non-conducting diode in a bridge rectifier equals approximately:",
    options: ["Half the peak secondary voltage", "Twice the peak secondary voltage", "The peak value of the secondary voltage", "Four times the peak value of the secondary voltage"],
    answerIndex: 2,
    explanation: "In a bridge rectifier, the PIV for each diode is the peak value of the secondary voltage (Vm)."
  },
  {
    id: "ae3",
    course: "Applied Electronics I",
    topic: "Semiconductor Physics",
    question: "An extrinsic semiconductor is:",
    options: ["Pure semiconductor", "Doped semiconductor", "Good conductor", "Good insulator"],
    answerIndex: 1,
    explanation: "Extrinsic semiconductors are created by adding impurities (doping) to intrinsic (pure) semiconductors to change their electrical properties."
  },
  {
    id: "ae4",
    course: "Applied Electronics I",
    topic: "Diode Applications",
    question: "Which of the following is not a common application of a diode?",
    options: ["Power rectification", "Voltage regulation", "Signal amplification", "Light emitting"],
    answerIndex: 2,
    explanation: "Diodes are used for rectification, regulation (Zener), and emission (LED), but they cannot amplify signals. Amplification requires a three-terminal device like a BJT or FET."
  },
  {
    id: "ae5",
    course: "Applied Electronics I",
    topic: "Semiconductor Physics",
    question: "When a pentavalent impurity is added to a pure semiconductor, it becomes:",
    options: ["An insulator", "An intrinsic semiconductor", "p-type semiconductor", "n-type semiconductor"],
    answerIndex: 3,
    explanation: "Pentavalent atoms (5 valence electrons) provide extra electrons, making the material n-type (negative charge carriers predominate)."
  },
  {
    id: "ae6",
    course: "Applied Electronics I",
    topic: "FET Fundamentals",
    question: "Which of the following statement is true about FET?",
    options: ["It has high output impedance", "It has high input impedance", "It has low input impedance", "It does not offer any resistance"],
    answerIndex: 1,
    explanation: "Field Effect Transistors (FETs) are voltage-controlled devices with very high input impedance, which is a major advantage over BJTs."
  },
  {
    id: "ae7",
    course: "Applied Electronics I",
    topic: "PN Junction",
    question: "The leakage current across a pn junction is due to:",
    options: ["Minority carriers", "Majority carriers", "Junction capacitance", "None of the above"],
    answerIndex: 0,
    explanation: "Reverse saturation current (leakage) is caused by the flow of minority carriers across the junction."
  },
  {
    id: "ae8",
    course: "Applied Electronics I",
    topic: "PN Junction",
    question: "What happens to the width of the depletion region in forward bias?",
    options: ["It becomes wider", "It becomes narrower", "It stays the same", "It disappears completely"],
    answerIndex: 1,
    explanation: "Forward bias pushes carriers toward the junction, reducing the width of the depletion region and allowing current to flow."
  },
  {
    id: "ae9",
    course: "Applied Electronics I",
    topic: "Clamper Circuits",
    question: "What is the purpose of a capacitor in a clamper circuit?",
    options: ["To remove the DC component of the signal", "To store energy", "To shift the DC level of the signal", "To provide resistance"],
    answerIndex: 2,
    explanation: "A clamper uses a capacitor and diode to shift the entire signal to a different DC level without changing its shape."
  },
  {
    id: "ae10",
    course: "Applied Electronics I",
    topic: "PN Junction",
    question: "A PN junction allows current flow when:",
    options: ["the p-type material is more positive than the n-type material", "the n-type material is more positive than the p-type material", "both materials have the same potential", "there is no potential"],
    answerIndex: 0,
    explanation: "Current flows in forward bias, which occurs when the anode (p) is positive relative to the cathode (n)."
  },
  {
    id: "ssa1",
    course: "Signal and System Analysis",
    topic: "Signal Classification",
    question: "From the following statement which one is a FALSE statement:",
    options: [
      "A periodic signal is a power signal if its energy content per period is finite",
      "The Sum of two continuous-time periodic signals may not be periodic",
      "If the signal is a random signal whose values are specified for any given time",
      "the product of an even signal and an odd signal is an odd signal"
    ],
    answerIndex: 2,
    explanation: "Random signals cannot be specified exactly for any given time; they are described probabilistically. A deterministic signal is one whose values are specified for any given time."
  },
  {
    id: "ssa2",
    course: "Signal and System Analysis",
    topic: "LTI Systems",
    question: "The impulse response h(t) of an LTI system is given by e^{-2t} u(t). What is the step response?",
    options: ["y(t) = 1/2 (1 - e^{-2t}) u(t)", "y(t) = 1/2 (1 - e^{-2t})", "y(t) = (1 - e^{-2t}) u(t)", "y(t) = 1/2 (e^{-2t}) u(t)"],
    answerIndex: 0,
    explanation: "Step response is the integral of the impulse response: ∫[0 to t] e^{-2τ} dτ = [-1/2 e^{-2τ}] from 0 to t = 1/2(1 - e^{-2t})."
  },
  {
    id: "ssa3",
    course: "Signal and System Analysis",
    topic: "LTI Systems",
    question: "Which of the following are the property of the time-invariant system?",
    options: [
      "The total response of any LTI system is the sum of its zero-input and zero-state responses",
      "In a time-invariant system, an arbitrary input signal x(t) must cause a response y(t)",
      "If a time shift (delay or advance) in the input signal causes the same time shift in the output signal",
      "All of the above"
    ],
    answerIndex: 2,
    explanation: "Time-invariance specifically refers to the property where a shift in the input time results in an identical shift in the output time."
  },
  {
    id: "ssa4",
    course: "Signal and System Analysis",
    topic: "Signal Transformations",
    question: "If a signal x(t)u(t) is shifted to left side by t0, then the function can be expressed as:",
    options: ["x(t - t0) u(t)", "x(t) u(t - t0)", "x(t - t0) u(t - t0)", "x(t + t0) u(t + t0)"],
    answerIndex: 3,
    explanation: "A shift to the left by t0 is mathematically represented by replacing t with (t + t0)."
  },
  {
    id: "ssa5",
    course: "Signal and System Analysis",
    topic: "Signal Energy & Power",
    question: "Energy of a power signal is:",
    options: ["Finite", "Zero", "Infinite", "None"],
    answerIndex: 2,
    explanation: "Power signals have finite average power but infinite total energy (since they exist for all time)."
  },
  {
    id: "ssa6",
    course: "Signal and System Analysis",
    topic: "Signal Transformations",
    question: "Given the signal x(t), which of the following is true for signal x(2t + 8)?",
    options: [
      "x(t) shifted to the left by eight units",
      "x(t) is compressed by a factor of 2 and then shifted left by four units",
      "x(t) is expanded by a factor of 2 and then shifted right by four units",
      "x(t) is reflected about the vertical axis and then shifted"
    ],
    answerIndex: 1,
    explanation: "x(2t + 8) = x(2(t + 4)). This represents a compression by factor of 2 and a left shift by 4 units."
  },
  {
    id: "fec1",
    course: "Fundamental of Electrical Circuit",
    topic: "Basic Concepts",
    question: "In an open circuit and short circuit the value of resistance respectively will be:",
    options: ["1 and 0", "Infinity and 0", "-1 and Infinity", "0 and Infinity"],
    answerIndex: 1,
    explanation: "Open circuit = Infinite resistance (break in path); Short circuit = Zero resistance (direct path)."
  },
  {
    id: "fec5",
    course: "Fundamental of Electrical Circuit",
    topic: "Circuit Theorems",
    question: "Which of the following elements of electrical engineering cannot be analyzed using Ohm's law?",
    options: ["Capacitors", "Inductors", "Transistors", "Resistance"],
    answerIndex: 2,
    explanation: "Ohm's law applies to linear elements. Transistors are non-linear active devices."
  },
  {
    id: "cpp1",
    course: "Introduction to Programming (C++)",
    topic: "Basic Syntax",
    question: "Which of the following is a statement in C++?",
    options: ["int x = 10;", "while (x > 0) { x--; }", "if (x == 10) { cout << 'x is 10'; }", "All of the above"],
    answerIndex: 3,
    explanation: "In C++, declarations, loops, and conditional structures are all valid statements."
  },
  {
    id: "cpp2",
    course: "Introduction to Programming (C++)",
    topic: "Memory Management",
    question: "Where does the execution of the program starts?",
    options: ["User-defined function", "Main function", "Void function", "None of the above"],
    answerIndex: 1,
    explanation: "Every C++ program begins its execution from the main() function."
  },
  {
    id: "cpp4",
    course: "Introduction to Programming (C++)",
    topic: "Basic Syntax",
    question: "Which of the following is NOT a comment in C++?",
    options: ["// This is a comment", "/* This is a multi-line comment */", "# This is a comment", "None of the above"],
    answerIndex: 2,
    explanation: "# is used for preprocessor directives in C++. Comments use // or /* */. # is used for comments in Python or shell scripts."
  },
  {
    id: "dld1",
    course: "Digital Logic Design",
    topic: "Number Systems",
    question: "The maximum number of bits sufficient to represent an octal number in binary is:",
    options: ["4", "3", "7", "8"],
    answerIndex: 1,
    explanation: "Octal uses digits 0-7. The highest digit 7 is represented as 111 in binary, which needs 3 bits."
  },
  {
    id: "dld11",
    course: "Digital Logic Design",
    topic: "Logic Gates",
    question: "Which of the following are known as universal gates?",
    options: ["NAND & NOR", "AND & OR", "XOR & OR", "EX-NOR & XOR"],
    answerIndex: 0,
    explanation: "NAND and NOR gates are universal because any logical function can be implemented using only these types of gates."
  },
  {
    id: "fec2",
    course: "Fundamental of Electrical Circuit",
    topic: "Basic Laws",
    question: "According to KCL, the sum of currents entering a node is equal to:",
    options: ["Zero", "The sum of currents leaving the node", "The supply voltage", "The total resistance"],
    answerIndex: 1,
    explanation: "Kirchhoff's Current Law (KCL) states that mass and charge are conserved; thus, current in equals current out."
  },
  {
    id: "fec3",
    course: "Fundamental of Electrical Circuit",
    topic: "Ideal Sources",
    question: "The internal resistance of an ideal voltage source is:",
    options: ["Infinite", "Zero", "1 Ohm", "100 Ohms"],
    answerIndex: 1,
    explanation: "An ideal voltage source maintains its voltage regardless of current; this requires zero internal series resistance."
  },
  {
    id: "cpp3",
    course: "Introduction to Programming (C++)",
    topic: "Pointers",
    question: "Which operator is used to get the address of a variable in C++?",
    options: ["*", "&", "->", "."],
    answerIndex: 1,
    explanation: "The address-of operator (&) returns the memory address where a variable is stored."
  },
  {
    id: "cpp5",
    course: "Introduction to Programming (C++)",
    topic: "Logic",
    question: "Which of the following is the logical AND operator in C++?",
    options: ["&", "||", "&&", "!"],
    answerIndex: 2,
    explanation: "&& is the logical AND; & is the bitwise AND; || is logical OR."
  },
  {
    id: "dld2",
    course: "Digital Logic Design",
    topic: "Coding",
    question: "Gray code is also known as:",
    options: ["Weighted code", "Reflected code", "Excess-3 code", "BCD code"],
    answerIndex: 1,
    explanation: "Gray code is called a reflected binary code where only one bit changes between successive values."
  },
  {
    id: "dld3",
    course: "Digital Logic Design",
    topic: "Combinational Circuits",
    question: "A multiplexer is also known as a:",
    options: ["Data distributor", "Data selector", "Encoder", "Decoder"],
    answerIndex: 1,
    explanation: "A multiplexer (MUX) selects one of several input signals and forwards it to a single output line."
  },
  {
    id: "ae11",
    course: "Applied Electronics I",
    topic: "Rectifiers",
    question: "The ripple factor of a full-wave rectifier is:",
    options: ["1.21", "0.48", "0.81", "1.11"],
    answerIndex: 1,
    explanation: "Full-wave rectifiers have a ripple factor of 0.48, making them much more efficient than half-wave rectifiers (1.21)."
  },
  {
    id: "ae12",
    course: "Applied Electronics I",
    topic: "Zener Diodes",
    question: "A Zener diode is always connected in _____ bias.",
    options: ["Forward", "Reverse", "Direct", "Saturation"],
    answerIndex: 1,
    explanation: "Zener diodes are designed to operate in the reverse breakdown region for voltage regulation."
  },
  {
    id: "ae13",
    course: "Applied Electronics I",
    topic: "BJT Configurations",
    question: "Which BJT configuration provides high voltage gain and high current gain?",
    options: ["Common Base", "Common Collector", "Common Emitter", "Emitter Follower"],
    answerIndex: 2,
    explanation: "Common Emitter (CE) is the most widely used configuration because it provides both voltage and current gain."
  },
  {
    id: "ssa7",
    course: "Signal and System Analysis",
    topic: "System Properties",
    question: "A system is stable if its impulse response h(t) is:",
    options: ["Always positive", "Linearly increasing", "Absolutely integrable", "A unit step"],
    answerIndex: 2,
    explanation: "BIBO stability requires that the integral of |h(t)| from -∞ to ∞ is finite (absolutely integrable)."
  },
  {
    id: "ssa8",
    course: "Signal and System Analysis",
    topic: "Fourier Series",
    question: "The Fourier series represents a periodic signal as a sum of:",
    options: ["Polynomials", "Step functions", "Complex exponentials or sinusoids", "Impulses"],
    answerIndex: 2,
    explanation: "Fourier series decomposes periodic signals into fundamental and harmonic frequency components using sines and cosines."
  },
  {
    id: "cpp6",
    course: "Introduction to Programming (C++)",
    topic: "Data Types",
    question: "Which of the following has the highest precision in C++?",
    options: ["float", "int", "double", "long double"],
    answerIndex: 3,
    explanation: "long double typically provides 80 or 128 bits of precision, more than double (64 bits)."
  },
  {
    id: "dld4",
    course: "Digital Logic Design",
    topic: "Boolean Algebra",
    question: "According to De Morgan's Theorem, (A + B)' is equal to:",
    options: ["A' + B'", "A'B'", "AB", "A + B"],
    answerIndex: 1,
    explanation: "The complement of a sum is the product of the complements: (A+B)' = A'B'."
  },
  {
    id: "ae14",
    course: "Applied Electronics I",
    topic: "Rectifiers",
    question: "The maximum efficiency of a half-wave rectifier is:",
    options: ["40.6%", "81.2%", "50%", "100%"],
    answerIndex: 0,
    explanation: "Half-wave rectifiers have a theoretical efficiency limit of 40.6%. Full-wave rectifiers reach 81.2%."
  },
  {
    id: "ae15",
    course: "Applied Electronics I",
    topic: "BJT Fundamentals",
    question: "The relation between alpha and beta is given by:",
    options: ["beta = alpha / (1 - alpha)", "beta = alpha / (1 + alpha)", "alpha = beta / (1 - beta)", "alpha = 1 / beta"],
    answerIndex: 0,
    explanation: "Beta (common-emitter gain) is significantly higher than alpha (common-base gain), related by beta = alpha/(1-alpha)."
  },
  {
    id: "ssa9",
    course: "Signal and System Analysis",
    topic: "Unit Step",
    question: "The discrete-time unit step function u[n] is defined as 1 for:",
    options: ["n > 0", "n >= 0", "n = 0 only", "All n"],
    answerIndex: 1,
    explanation: "The unit step function u[n] is 1 for all indices n greater than or equal to zero, and 0 for negative n."
  },
  {
    id: "fec6",
    course: "Fundamental of Electrical Circuit",
    topic: "Circuit Topology",
    question: "A branch in a circuit represents:",
    options: ["A single element", "A node", "A closed loop", "A connection point"],
    answerIndex: 0,
    explanation: "In circuit topology, a branch represents a single element such as a resistor, capacitor, or source."
  },
  {
    id: "cpp7",
    course: "Introduction to Programming (C++)",
    topic: "Syntax",
    question: "Which of the following is used to include a header file in C++?",
    options: ["#include", "import", "using", "package"],
    answerIndex: 0,
    explanation: "The #include preprocessor directive is used to insert the contents of another file into the source code."
  },
  {
    id: "dld5",
    course: "Digital Logic Design",
    topic: "Gate Logic",
    question: "Which gate gives a HIGH output only when both inputs are HIGH?",
    options: ["OR", "AND", "XOR", "NAND"],
    answerIndex: 1,
    explanation: "The AND gate performs logical multiplication; the output is 1 (True) only if all inputs are 1."
  },
  {
    id: "dld6",
    course: "Digital Logic Design",
    topic: "Number Systems",
    question: "The hexadecimal equivalent of binary 1010 is:",
    options: ["A", "B", "C", "D"],
    answerIndex: 0,
    explanation: "1010 in binary is 10 in decimal, which is represented by 'A' in the Hexadecimal system."
  },
  {
    id: "cpp8",
    course: "Introduction to Programming (C++)",
    topic: "Loops",
    question: "What is the output of: for(int i=0; i<3; i++) { cout << i; }",
    options: ["012", "123", "0123", "333"],
    answerIndex: 0,
    explanation: "The loop starts at 0, continues while i is less than 3 (0, 1, 2), and increments after each iteration."
  },
  {
    id: "cpp9",
    course: "Introduction to Programming (C++)",
    topic: "Pointers",
    question: "A pointer stores:",
    options: ["The value of a variable", "The memory address of a variable", "A constant number", "A character string"],
    answerIndex: 1,
    explanation: "Pointers are specialized variables that hold the memory address of another location in memory."
  },
  {
    id: "dld7",
    course: "Digital Logic Design",
    topic: "Flip-Flops",
    question: "Which flip-flop is known as a delay flip-flop?",
    options: ["JK", "SR", "D", "T"],
    answerIndex: 2,
    explanation: "The D flip-flop (Data or Delay) captures the value of the D-input at a specific portion of the clock cycle."
  },
  {
    id: "dld8",
    course: "Digital Logic Design",
    topic: "K-Maps",
    question: "A Karnaugh map with 4 variables has _____ cells.",
    options: ["4", "8", "16", "32"],
    answerIndex: 2,
    explanation: "The number of cells in a K-map is 2^n, where n is the number of variables. 2^4 = 16."
  }
];
