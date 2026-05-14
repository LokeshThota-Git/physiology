import { useState } from "react";

const chapters = [
  {
    id: "general",
    title: "General Physiology",
    icon: "🔬",
    color: "#00b4d8",
    sections: [
      {
        title: "Body Fluid Compartments",
        content: `
## Body Fluid Compartments

**Total Body Water (TBW):** 60% of body weight in males, 50% in females (less in females due to more fat)

### Compartments:
| Compartment | % Body Weight | Volume (70 kg) |
|---|---|---|
| Total Body Water | 60% | 42 L |
| Intracellular Fluid (ICF) | 40% | 28 L |
| Extracellular Fluid (ECF) | 20% | 14 L |
| Plasma | 5% | 3.5 L |
| Interstitial Fluid | 15% | 10.5 L |
| Transcellular | 1–2% | ~1 L |

### 🧠 Mnemonic: "60-40-20 Rule"
> **60** = TBW, **40** = ICF, **20** = ECF
> "**Sixty Forty Twenty** — Students Find Excellence"

### Measurement Methods:
- **TBW:** Deuterium oxide (D₂O) / Antipyrine / THO
- **ECF:** Inulin / Mannitol / Thiosulfate / Sucrose
- **Plasma volume:** Evans Blue (T-1824) / Radioiodinated albumin
- **ICF = TBW − ECF** (calculated, not measured directly)
- **Blood volume:** ~8% body weight = 5.6 L (70 kg man); measured by Cr⁵¹ labeled RBCs

### ⚡ Key Numbers:
- Normal serum osmolality: **280–295 mOsm/kg**
- ICF main cation: **K⁺** (150 mEq/L)
- ECF main cation: **Na⁺** (142 mEq/L)
- ICF main anion: **Phosphate** (PO₄³⁻)
- ECF main anion: **Cl⁻**

### Osmolality Formula:
> Osmolality = 2[Na⁺] + Glucose/18 + BUN/2.8
`,
        clinical: `**Dehydration:** Loss of water > solute → hypernatremia → ICF shrinks
**SIADH:** Water retention → hyponatremia → ICF swells → cerebral edema
**Edema:** Increased capillary pressure / decreased oncotic pressure / lymphatic obstruction
**Burns:** Massive fluid shifts from intravascular to interstitial (3rd spacing)`,
      },
      {
        title: "Cell Membrane & Transport",
        content: `
## Cell Membrane Structure & Transport

### Membrane Structure (Fluid Mosaic Model — Singer & Nicolson, 1972):
- **Phospholipid bilayer** — hydrophilic heads outward, hydrophobic tails inward
- **Cholesterol** — maintains fluidity at varying temperatures
- **Integral proteins** — span membrane (channels, transporters, receptors)
- **Peripheral proteins** — attached to inner/outer surface

### Transport Mechanisms:

| Type | Example | Energy | Direction |
|---|---|---|---|
| Simple diffusion | O₂, CO₂, lipids | None | High → Low |
| Facilitated diffusion | Glucose (GLUT), urea | None | High → Low |
| Primary active | Na⁺/K⁺ ATPase | ATP | Against gradient |
| Secondary active (cotransport) | SGLT (Na⁺-glucose) | Na⁺ gradient | Against glucose gradient |
| Endocytosis | LDL, antibodies | ATP | Into cell |
| Exocytosis | Neurotransmitters, hormones | ATP | Out of cell |

### Na⁺/K⁺ ATPase (Sodium Pump):
- **3 Na⁺ out : 2 K⁺ in** per cycle
- Electrogenic (net −1 charge movement outward)
- Inhibited by **Ouabain / Cardiac glycosides** (digoxin)
- Generates RMP, maintains cell volume

### 🧠 Mnemonic: "3 Na Out, 2 K In"
> "**3 Naughty Apes Out, 2 Kinds In**" — Na/K ATPase ratio

### Resting Membrane Potential (RMP):
- Most cells: **−70 to −90 mV** (neurons: −70 mV)
- Mainly determined by **K⁺ equilibrium potential** (Nernst equation)
- Calculated by **Goldman-Hodgkin-Katz (GHK) equation**
- Nernst Equation: E = (61/z) × log([ion]o/[ion]i)

### Ion Concentrations:
| Ion | Intracellular | Extracellular |
|---|---|---|
| Na⁺ | 14 mEq/L | 142 mEq/L |
| K⁺ | 140 mEq/L | 4 mEq/L |
| Ca²⁺ | 0.0001 mM | 2.4 mM |
| Cl⁻ | 4 mEq/L | 103 mEq/L |
`,
        clinical: `**Hyperkalemia:** Depolarizes membrane → arrhythmias
**Hypokalemia:** Hyperpolarizes membrane → muscle weakness, ileus
**Digitalis toxicity:** Inhibits Na/K ATPase → increased intracellular Na → Ca overload → arrhythmia
**Cystic fibrosis:** Defective CFTR (Cl⁻ channel) → thick mucus`,
      },
      {
        title: "Homeostasis & Feedback",
        content: `
## Homeostasis & Feedback Control

### Concept (Walter Cannon, 1932):
Maintenance of a relatively stable internal environment despite external changes.

### Feedback Loops:

**Negative Feedback** (most common):
- Response OPPOSES the stimulus
- Examples: Temperature regulation, BP control, blood glucose, hormone regulation
- Equation: Output = Set point − Error

**Positive Feedback** (amplifying):
- Response ENHANCES the stimulus
- Examples: Childbirth (oxytocin surges), blood clotting, LH surge during ovulation, action potential upstroke
- Can be destabilizing → pathological if uncontrolled

### 🧠 Mnemonic for Positive Feedback:
> "**CALO**" = **C**lotting, **A**ction potential, **L**H surge, **O**xytocin/labor

### Feed-Forward Control:
- Anticipatory response before error develops
- Example: Salivation before eating, increased heart rate before exercise

### Set Point Concept:
- Thermostat analogy — body temperature set at **37°C**
- During fever: Set point elevated by **pyrogens** (IL-1, IL-6, TNF → PGE₂ in hypothalamus)

### ⚡ Key Values:
- Normal body temperature: **37°C (98.6°F)**
- Normal blood glucose: **70–110 mg/dL** (fasting)
- Normal pH: **7.35–7.45**
- Normal BP: **120/80 mmHg**
`,
        clinical: `**Fever:** IL-1 (from macrophages) → Hypothalamus → PGE₂ → elevated set point → Aspirin/NSAIDs block PGE₂
**Diabetes:** Loss of glucose homeostasis — negative feedback of insulin fails
**Shock:** Positive feedback spiral — BP falls → ischemia → worsening BP → irreversible shock`,
      },
    ],
    summary: {
      keyPoints: [
        "TBW = 60% BW (42L); ICF = 40% (28L); ECF = 20% (14L); Plasma = 5% (3.5L)",
        "Normal osmolality: 280–295 mOsm/kg; Formula = 2[Na] + Glu/18 + BUN/2.8",
        "Na⁺/K⁺ ATPase: 3 Na out, 2 K in — electrogenic, inhibited by digoxin",
        "RMP = −70 mV in neurons, mainly K⁺ dependent",
        "Negative feedback = stability; Positive feedback = amplification",
        "TBW measured by D₂O; ECF by inulin; Plasma by Evans Blue",
      ],
      importantNumbers: [
        { label: "TBW", value: "42 L / 60% BW" },
        { label: "ICF", value: "28 L / 40% BW" },
        { label: "ECF", value: "14 L / 20% BW" },
        { label: "Plasma Volume", value: "3.5 L / 5% BW" },
        { label: "Blood Volume", value: "5.6 L / 8% BW" },
        { label: "Normal Osmolality", value: "280–295 mOsm/kg" },
        { label: "Na⁺/K⁺ ATPase ratio", value: "3 Na out : 2 K in" },
        { label: "RMP (neuron)", value: "−70 mV" },
        { label: "Normal Temp", value: "37°C / 98.6°F" },
      ],
    },
  },
  {
    id: "nerve-muscle",
    title: "Nerve & Muscle Physiology",
    icon: "⚡",
    color: "#f77f00",
    sections: [
      {
        title: "Action Potential",
        content: `
## Action Potential (AP)

### Phases of AP in Neuron:
| Phase | mV | Event |
|---|---|---|
| Resting | −70 mV | K⁺ channels open, Na⁺ channels closed |
| Threshold | −55 mV | Critical depolarization reached |
| Depolarization | −55 → +35 mV | Fast Na⁺ channels open (INa) |
| Repolarization | +35 → −70 mV | Na⁺ channels inactivate, K⁺ channels open |
| After-hyperpolarization | −80 mV | Slow K⁺ channels still open (undershoot) |

### ⚡ Key Values:
- Threshold: **−55 mV**
- Overshoot: **+35 mV**
- AP amplitude: **~105 mV**
- Duration: **~1 ms** in neuron; **200–300 ms** in cardiac muscle

### "All-or-None Law":
- AP is either full-sized or absent — no partial APs
- Stimulus below threshold → no AP (graded potential only)

### 🧠 Mnemonic for AP phases:
> "**Rest, Depolarize, Repolarize, Hyperpolarize**"
> "**R-D-R-H**" = "**Real Doctors Rarely Hesitate**"

### Refractory Periods:
| Type | Mechanism | Can AP fire? |
|---|---|---|
| Absolute Refractory Period (ARP) | Na⁺ channels inactivated | NO |
| Relative Refractory Period (RRP) | K⁺ channels open, need stronger stimulus | YES (with suprathreshold) |

### Ionic Basis:
- **Depolarization:** Voltage-gated Na⁺ channels open → Na⁺ rushes IN
- **Repolarization:** Na⁺ channels inactivate (h-gate closes); K⁺ channels open → K⁺ rushes OUT
- **Hyperpolarization:** K⁺ channels slowly close
- **Na⁺/K⁺ ATPase** restores gradients after AP

### Propagation:
- **Unmyelinated:** Continuous conduction, slower (~2 m/s)
- **Myelinated:** Saltatory conduction (node to node), faster (up to 120 m/s)
- **Conduction velocity ∝ diameter of fiber**
`,
        clinical: `**Local Anesthetics** (lidocaine, procaine): Block voltage-gated Na⁺ channels → no AP → no pain
**Tetrodotoxin (TTX):** Puffer fish toxin — specific Na⁺ channel blocker
**Guillain-Barré:** Demyelination → slowed/blocked conduction → ascending paralysis
**Multiple Sclerosis:** Demyelinating disease → saltatory conduction impaired`,
      },
      {
        title: "Nerve Fiber Classification",
        content: `
## Nerve Fiber Classification

### Erlanger-Gasser Classification (A, B, C):
| Fiber Type | Diameter | Velocity | Function |
|---|---|---|---|
| Aα | 12–20 μm | 70–120 m/s | Motor (alpha motor neurons), proprioception |
| Aβ | 5–12 μm | 30–70 m/s | Touch, pressure, vibration |
| Aγ | 3–6 μm | 15–30 m/s | Motor to muscle spindles |
| Aδ | 1–5 μm | 5–30 m/s | Pain (fast/sharp), cold, pressure |
| B | 1–3 μm | 3–15 m/s | Preganglionic autonomic |
| C | 0.2–1.5 μm | 0.5–2 m/s | Pain (slow/dull/burning), warmth, postganglionic |

### 🧠 Mnemonic (sensitivity to local anesthetics — most to least):
> **B > C > Aδ > Aγ > Aβ > Aα**
> "**Babies Cry After Giving Birth Actively**"

### Lloyd's Classification (sensory afferents):
| Group | = Erlanger | Function |
|---|---|---|
| Ia | Aα | Muscle spindle (primary endings) |
| Ib | Aα | Golgi tendon organ |
| II | Aβ | Muscle spindle (secondary), touch |
| III | Aδ | Pain, cold |
| IV | C | Pain, temperature |

### 🧠 Mnemonic (pain fibers):
> **Aδ = Fast, sharp, first pain** (like a needle prick)
> **C = Slow, burning, second pain** (the after-ache)
`,
        clinical: `**Diabetic neuropathy:** C and small A fibers affected first → loss of pain/temperature before touch
**Leprosy:** Selective destruction of unmyelinated C fibers → anesthesia in cooler areas (nose, earlobes)
**Tabes dorsalis (syphilis):** Posterior column damage → loss of vibration and proprioception (Aβ/Ia fibers)`,
      },
      {
        title: "Neuromuscular Junction & Muscle Contraction",
        content: `
## Neuromuscular Junction (NMJ)

### Structure:
- Motor nerve terminal (presynaptic) + Motor end plate (postsynaptic)
- Synaptic cleft: **~50 nm** wide
- Neurotransmitter: **Acetylcholine (ACh)**

### Steps in NMJ Transmission:
1. AP arrives at motor nerve terminal
2. Voltage-gated **Ca²⁺ channels** open → Ca²⁺ enters
3. ACh vesicles fuse with membrane → **Exocytosis of ACh** into synaptic cleft
4. ACh binds to **nicotinic ACh receptors** (nAChR) on end plate
5. **Na⁺/K⁺ channels** open → End Plate Potential (EPP)
6. EPP depolarizes adjacent sarcolemma → AP in muscle fiber
7. **Acetylcholinesterase (AChE)** hydrolyzes ACh → Choline + Acetate
8. Choline recycled back into terminal (80% recaptured)

### 🧠 Mnemonic (Steps of NMJ):
> **"AP Ca ACh EPP Muscle"** 
> "**A** **C**ute **A**nesthesiologist **E**njoys **M**uscle relaxants"

### ⚡ Key Values:
- Quantal content: ~200–300 quanta per AP
- Each quantum: ~5,000–10,000 ACh molecules
- MEPP (miniature end plate potential): ~0.5 mV (spontaneous quantal release)
- EPP: ~70 mV (must reach threshold for muscle AP)

### Excitation-Contraction Coupling (ECC):
1. Muscle AP travels down **T-tubules**
2. **Dihydropyridine receptors (DHPR)** on T-tubule sense voltage
3. **Ryanodine receptors (RyR)** on SR — Ca²⁺ released
4. **Ca²⁺** binds **troponin C** → troponin moves → **tropomyosin shifts**
5. **Actin binding sites exposed** → Myosin head (cross-bridge) attaches
6. **Power stroke** → filament sliding → muscle shortens
7. ATP hydrolysis → detachment → new cycle

### Cross-Bridge Cycle:
| Step | Event |
|---|---|
| 1 | Myosin-ADP-Pi attached to actin |
| 2 | Power stroke → ADP + Pi released → force generated |
| 3 | ATP binds → detachment |
| 4 | ATP hydrolysis → myosin "cocked" (high-energy state) |
| 5 | Return to step 1 |

### 🧠 Mnemonic: "ABCDE of Cross-Bridge":
> **A**ttach → **B**end (power stroke) → **C**ome off (ATP binds) → **D**etach → **E**xtend (recock)

### Rigor Mortis:
- After death → ATP depleted → Myosin stuck to Actin (can't detach)
- Onset: **2–6 hours** after death; Full: **12 hours**; Resolves: **48–72 hours** (proteolysis)

### Troponin Complex:
| Subunit | Function |
|---|---|
| Troponin T (TnT) | Binds to Tropomyosin |
| Troponin I (TnI) | Inhibits actin-myosin interaction |
| Troponin C (TnC) | Binds Ca²⁺ → activation |

### 🧠 Mnemonic: "TnT, TnI, TnC"
> "**T**ropomyosin, **I**nhibitor, **C**alcium" 
> "**T**rap **I** **C**alcium"
`,
        clinical: `**Myasthenia Gravis:** Autoantibodies vs nAChR → reduced EPP → fatigable weakness → Tx: anticholinesterases (neostigmine), thymectomy
**Lambert-Eaton Syndrome:** Autoantibodies vs presynaptic Ca²⁺ channels → reduced ACh release → proximal weakness (worse initially, improves with repeated stimulation)
**Organophosphate poisoning:** AChE inhibition → ACh accumulation → SLUDGE + nicotinic crisis → Tx: Atropine + Pralidoxime (2-PAM)
**Succinylcholine:** Depolarizing NMJ blocker — persistent depolarization (Phase I block)
**Tubocurarine/Rocuronium:** Non-depolarizing blockers — competitive antagonism at nAChR`,
      },
      {
        title: "Muscle Types & Properties",
        content: `
## Types of Muscle

### Comparison: Skeletal vs Cardiac vs Smooth

| Property | Skeletal | Cardiac | Smooth |
|---|---|---|---|
| Striations | Yes | Yes | No |
| Control | Voluntary | Involuntary | Involuntary |
| Nuclei | Multinucleate | 1–2 nuclei | 1 nucleus |
| T-tubules | Present | Present (wide) | Absent (caveolae) |
| SR | Abundant | Less | Very little |
| AP duration | 1–2 ms | 200–300 ms | Variable |
| Gap junctions | No | Yes (intercalated discs) | Yes |
| Self-excitation | No | Yes (SA node) | Some (pacemakers) |
| Ca²⁺ source | SR only | SR + ECF | ECF mainly |

### Skeletal Muscle Fiber Types:
| Type | Name | Color | Fatigue | Metabolism | Example |
|---|---|---|---|---|---|
| Type I | Slow-twitch oxidative | Red | Resistant | Aerobic | Postural muscles, marathon |
| Type IIa | Fast-twitch oxidative | Intermediate | Moderate | Mixed | Middle-distance |
| Type IIb | Fast-twitch glycolytic | White | Easily | Anaerobic | Sprinting, eye muscles |

### 🧠 Mnemonic (Type I vs II):
> **Type I = "Slow, Sustained, Stamina"** = Marathon runners, Red, Resistant
> **Type II = "Fast, Fatigable, Force"** = Sprinters, White, Weak endurance

### Length-Tension Relationship:
- Optimal sarcomere length: **2.0–2.2 μm** → Maximum tension
- At extremes (too short or too long) → less overlap → less force
- Basis of **Frank-Starling law** in cardiac muscle

### Force-Velocity Relationship:
- Greater load → slower shortening velocity
- Zero load → maximum velocity (Vmax)
- Zero velocity (isometric) → maximum force

### Summation & Tetanus:
- **Single twitch:** Single AP → brief contraction
- **Wave summation:** Rapid stimuli → twitches add up
- **Incomplete tetanus:** Partial relaxation between stimuli
- **Complete tetanus:** No relaxation → sustained maximal contraction
- Critical frequency for tetanus: **~50 Hz** for fast fibers, **~25 Hz** for slow
`,
        clinical: `**Duchenne Muscular Dystrophy (DMD):** Dystrophin gene (X-linked) mutation → no dystrophin → membrane fragility → progressive muscle destruction; Gowers' sign positive
**Malignant Hyperthermia:** Mutation in RyR1 → uncontrolled Ca²⁺ release with halothane/succinylcholine → fever, rigidity, rhabdomyolysis → Tx: Dantrolene (blocks RyR)
**Polymyositis/Dermatomyositis:** Inflammatory myopathy → proximal muscle weakness
**Hypokalemic Periodic Paralysis:** Sudden K⁺ shift into cells (after carbs/exercise) → hyperpolarization → muscle inexcitable`,
      },
    ],
    summary: {
      keyPoints: [
        "AP threshold: −55 mV; Overshoot: +35 mV; Duration: ~1 ms (neuron), 200–300 ms (cardiac)",
        "ARP = Na⁺ channels inactivated (no AP possible); RRP = K⁺ channels open (need stronger stim)",
        "Aα fibers: fastest (70–120 m/s); C fibers: slowest (0.5–2 m/s)",
        "NMJ: Ca²⁺ → ACh release → EPP → muscle AP; AChE destroys ACh",
        "ECC: T-tubule → DHPR → RyR → Ca²⁺ release → TnC activation → cross-bridge cycling",
        "Rigor mortis: ATP depletion → myosin locked to actin",
        "Type I = slow, red, resistant; Type IIb = fast, white, fatigable",
        "Myasthenia: anti-nAChR; Lambert-Eaton: anti-VGCC",
      ],
      importantNumbers: [
        { label: "Threshold potential", value: "−55 mV" },
        { label: "Resting potential (neuron)", value: "−70 mV" },
        { label: "AP overshoot", value: "+35 mV" },
        { label: "AP duration (neuron)", value: "~1 ms" },
        { label: "AP duration (cardiac)", value: "200–300 ms" },
        { label: "Synaptic cleft width", value: "~50 nm" },
        { label: "Aα conduction velocity", value: "70–120 m/s" },
        { label: "C fiber velocity", value: "0.5–2 m/s" },
        { label: "Optimal sarcomere length", value: "2.0–2.2 μm" },
        { label: "Rigor mortis onset", value: "2–6 hours" },
      ],
    },
  },
  {
    id: "git",
    title: "GIT Physiology",
    icon: "🫁",
    color: "#52b788",
    sections: [
      {
        title: "GI Motility & Smooth Muscle",
        content: `
## GI Motility

### Types of GI Movements:
| Type | Location | Function |
|---|---|---|
| Peristalsis | Esophagus to rectum | Propulsive — moves content forward |
| Segmentation | Small intestine | Mixing — churns content |
        | Haustral shuffling | Colon | Mixing in colon |
| Mass movements | Colon | 1–3/day, after meals (gastrocolic reflex) |
| Migrating Motor Complex (MMC) | Stomach/SI | Interdigestive housekeeping (every 90 min) |

### Interstitial Cells of Cajal (ICC):
- **Pacemaker cells** of the gut
- Set the **basic electrical rhythm (BER)** / slow waves
- Located in myenteric plexus

### Slow Wave Frequencies:
| Region | Frequency |
|---|---|
| Stomach | 3/min |
| Duodenum | 12/min |
| Ileum | 8–9/min |

### Enteric Nervous System (ENS) — "Second Brain":
- **Myenteric plexus (Auerbach's):** Between circular & longitudinal layers → controls MOTILITY
- **Submucosal plexus (Meissner's):** Between submucosa & circular layer → controls SECRETION & blood flow
- **~500 million neurons** (as many as spinal cord!)

### Peristaltic Reflex (Law of the Intestine):
> **Above bolus:** Ascending excitation → contraction (ACh, Substance P)
> **Below bolus:** Descending inhibition → relaxation (NO, VIP)

### 🧠 Mnemonic (Descending inhibitory transmitters):
> "**NO VIP relaxes below**" = Nitric Oxide + VIP = inhibitory below bolus

### Swallowing (Deglutition):
- **Oral phase:** Voluntary
- **Pharyngeal phase:** Involuntary — most complex (respiratory inhibition, UES opens)
- **Esophageal phase:** Involuntary — primary peristalsis (from UES to LES); ~8–10 seconds
- LES relaxes via **VIP and NO** to allow food entry
`,
        clinical: `**Achalasia:** Failure of LES to relax (loss of NO/VIP neurons) → dysphagia, bird-beak on barium swallow → Tx: pneumatic dilation or Heller myotomy
**Hirschsprung's Disease:** Absence of ganglia in sigmoid/rectum → no descending inhibition → functional obstruction; empty rectum on PR exam
**GERD:** LES incompetence → acid reflux → heartburn → Tx: PPI
**Gastroparesis:** Delayed gastric emptying (diabetic autonomic neuropathy) → nausea, vomiting → Tx: metoclopramide`,
      },
      {
        title: "Gastric Secretion",
        content: `
## Gastric Secretion

### Components of Gastric Juice:
| Component | Cell | Function |
|---|---|---|
| HCl | Parietal (Oxyntic) cells | Kills bacteria, activates pepsinogen, denaturing proteins |
| Pepsinogen | Chief (Zymogenic) cells | Activated to pepsin by HCl (pH <2) — proteolysis |
| Intrinsic Factor (IF) | Parietal cells | Binds B₁₂ → absorption in terminal ileum |
| Mucus | Mucous neck cells | Protection of gastric mucosa |
| Gastrin | G cells (antrum) | Stimulates HCl secretion |
| Somatostatin | D cells | Inhibits gastrin and HCl secretion |
| Histamine | ECL cells (enterochromaffin-like) | Stimulates HCl via H₂ receptors |
| Bicarbonate | Surface mucous cells | Mucosal protection (mucus-bicarbonate barrier) |

### HCl Secretion by Parietal Cell:
1. **H⁺/K⁺ ATPase** (proton pump) on apical membrane secretes H⁺ into lumen
2. **Cl⁻** enters lumen via CFTR-like channels
3. **HCO₃⁻** exits basolateral side ("alkaline tide" of blood after meals)
4. Stimulated by: Gastrin, Histamine (H₂), ACh (M₃ receptor) — all via different 2nd messengers

### Stimulation of Acid:
| Stimulant | Receptor | 2nd Messenger |
|---|---|---|
| Gastrin | CCK-B receptor | IP₃/Ca²⁺ |
| Histamine | H₂ receptor | cAMP ↑ |
| ACh | M₃ receptor | IP₃/Ca²⁺ |

### 🧠 Mnemonic (Stimulants of HCl):
> "**GAH**" = **G**astrin, **A**Ch, **H**istamine

### Phases of Gastric Secretion:
| Phase | Trigger | % of Total |
|---|---|---|
| Cephalic | Sight, smell, thought of food (vagus nerve) | 30% |
| Gastric | Food in stomach (distension, protein, gastrin) | 60% |
| Intestinal | Chyme entering duodenum | 10% |

### Inhibition of Gastric Acid:
- **Secretin** (from S cells): released by acid in duodenum → inhibits gastrin
- **CCK** (from I cells): inhibits gastric emptying and acid
- **GIP (Glucose-dependent Insulinotropic Peptide):** inhibits acid
- **Somatostatin:** local inhibition of G and ECL cells
- **Fat in duodenum:** Enterogastrone effect

### ⚡ Key Values:
- Gastric pH: **1–2** (fasting), rises to 5–7 with food
- Volume of gastric juice: **~2 L/day**
- Pepsin optimal pH: **1.8–3.5**
`,
        clinical: `**Peptic Ulcer Disease (PUD):** H. pylori infection (70% DU, 90% GU) or NSAIDs → disruption of mucosal barrier
**Zollinger-Ellison Syndrome:** Gastrinoma (usually pancreatic) → massive HCl → multiple recurrent ulcers, diarrhea → diagnosis: fasting gastrin >1000 pg/mL, secretin stimulation test
**Pernicious Anemia:** Anti-parietal cell / anti-IF antibodies → no IF → B₁₂ malabsorption → megaloblastic anemia
**PPI drugs** (omeprazole): Irreversibly block H⁺/K⁺ ATPase
**H₂ blockers** (ranitidine, famotidine): Block H₂ receptor → less cAMP → less acid`,
      },
      {
        title: "Intestinal Absorption & Digestion",
        content: `
## Digestion & Absorption

### Carbohydrate Digestion & Absorption:
| Step | Enzyme | Location | Product |
|---|---|---|---|
| Salivary amylase | Ptyalin | Mouth | Maltose, dextrins |
| Pancreatic amylase | Amylopsin | Duodenum | Maltose, isomaltose |
| Brush border enzymes | Maltase, sucrase, lactase | Jejunum | Monosaccharides |
| Absorption | SGLT1 (Na-glucose cotransport) | Jejunum | Glucose, galactose |
| Fructose | GLUT5 (facilitated) | Jejunum | Fructose |

### Protein Digestion & Absorption:
| Enzyme | Source | Activator | Substrates |
|---|---|---|---|
| Pepsin | Parietal (pro-pepsinogen) | HCl (autcatalysis) | Proteins |
| Trypsin | Pancreas (trypsinogen) | Enterokinase (duodenum) | Proteins, polypeptides |
| Chymotrypsin | Pancreas | Trypsin | Aromatic AA bonds |
| Elastase | Pancreas | Trypsin | Elastin |
| Carboxypeptidase A,B | Pancreas | Trypsin | C-terminal AA |

### 🧠 Mnemonic (pancreatic enzymes activated by trypsin):
> "**CATTLE**" = **C**hymotrypsin, **A**minopeptidase, **T**rypsin (activates others), **T**rypsinogen, **L**ipase, **E**lastase

### Fat Digestion & Absorption:
1. **Emulsification:** Bile salts (lecithin) break fat into droplets
2. **Lipase** (pancreatic + lingual) + **Colipase** → FFA + Monoglycerides
3. **Micelle formation** with bile salts → transport to brush border
4. **Absorption** across enterocyte membrane (simple diffusion)
5. **Re-esterification** in smooth ER → **Triglycerides**
6. **Chylomicron formation** (with ApoB-48) → Lymph → blood

### Bile:
- **Produced by:** Hepatocytes (~600–1000 mL/day)
- **Stored in:** Gallbladder (concentrated ~10x)
- **Released by:** CCK (from I cells when fat/protein in duodenum)
- **Primary bile acids:** Cholic acid, Chenodeoxycholic acid
- **Secondary bile acids:** Deoxycholic acid, Lithocholic acid (by gut bacteria)
- **Conjugation:** With glycine or taurine → bile salts
- **Enterohepatic circulation:** 95% reabsorbed from terminal ileum; ~5% lost in stool

### Vitamin Absorption:
| Vitamin | Absorption Site | Mechanism |
|---|---|---|
| B₁₂ (Cobalamin) | Terminal ileum | Requires IF from parietal cells |
| Folate | Proximal jejunum | Active transport |
| Fe²⁺ | Duodenum (mainly) | DMT-1 transporter |
| Ca²⁺ | Duodenum | Active (Vitamin D dependent) + passive |
| Fat-soluble (A,D,E,K) | Small intestine | Micellar solubilization needed |

### ⚡ Key Values:
- Small intestinal surface area: **~200–250 m²** (due to villi + microvilli)
- Length of SI: **~6 m** (jejunum ~40%, ileum ~60%)
- Transit time: SI = **3–5 hours**; Colon = **10–59 hours**
- Chylomicron ApoB-48 (intestinal); VLDL ApoB-100 (hepatic)
`,
        clinical: `**Celiac Disease:** Anti-tTG & anti-gliadin antibodies → villous atrophy → malabsorption (fat, B12, Ca, folate, iron) → diarrhea, steatorrhea, anemia
**Lactase deficiency:** Unabsorbed lactose → osmotic diarrhea + colonic fermentation → bloating, gas
**Cholestasis:** Bile duct obstruction → no bile → steatorrhea, fat-soluble vitamin deficiency (A,D,E,K) → coagulopathy (Vit K), night blindness (Vit A)
**Crohn's Disease (Terminal ileum):** B₁₂ malabsorption → megaloblastic anemia; Bile salt malabsorption → cholerheic diarrhea / gallstones`,
      },
      {
        title: "GI Hormones",
        content: `
## GI Hormones

### Major GI Hormones:
| Hormone | Source | Released by | Actions |
|---|---|---|---|
| **Gastrin** | G cells (antrum) | Protein, vagus, distension | ↑HCl, ↑IF, ↑gastric motility, ↑growth |
| **CCK** | I cells (duodenum/jejunum) | Fat + protein in duodenum | ↑Pancreatic enzymes, ↑bile, ↓gastric emptying, satiety |
| **Secretin** | S cells (duodenum) | Acid (pH<4.5) in duodenum | ↑Pancreatic HCO₃⁻, ↓HCl, ↓gastric motility |
| **GIP (GIP/Incretin)** | K cells (duodenum/jejunum) | Fat + glucose | ↑Insulin (glucose-dependent), ↓HCl |
| **VIP** | Enteric neurons | Nerve stimulation | Vasodilation, ↑intestinal secretion, relaxation |
| **Motilin** | M cells (SI) | Interdigestive period | Initiates MMC (every 90 min) |
| **Somatostatin** | D cells (pancreas, stomach) | Acidic pH, multiple | Inhibits gastrin, insulin, glucagon, secretin, CCK |

### 🧠 Mnemonic (CCK actions):
> "**CCK = Contracts gallbladder, Chills gastric emptying, Causes pancreatic enzyme secretion**"
> "**Constricts, Chills, Causes**"

### 🧠 Mnemonic (Secretin actions):
> "**Secretin Secretes bicarb, Stops acid**"

### Incretin Effect:
- Oral glucose causes MORE insulin release than IV glucose (same amount)
- Due to GIP and GLP-1 (Glucagon-Like Peptide-1) released from gut
- **GLP-1:** From L cells (ileum/colon), inhibits glucagon, delays gastric emptying, increases insulin
- **GLP-1 analogs:** Liraglutide, semaglutide (used in T2DM and obesity)

### Pancreatic Exocrine Secretion:
- **Volume:** ~1.5 L/day
- **pH:** 8.0–8.3 (alkaline, due to HCO₃⁻)
- **Enzyme types:** Amylase, lipase, proteases (zymogen form)
- **Trypsin inhibitor** present in acinar cells — prevents autodigestion
- **Enterokinase** (duodenal enzyme) activates trypsinogen → Trypsin
`,
        clinical: `**Carcinoid Tumor (5-HT secreting):** Flushing, diarrhea, bronchoconstriction, right heart valve disease; diagnosed by ↑urinary 5-HIAA
**VIPoma (Verner-Morrison):** VIP-secreting pancreatic tumor → watery diarrhea, hypokalemia, achlorhydria (WDHA syndrome)
**Pancreatitis (Acute):** Premature activation of trypsinogen → autodigestion; Serum amylase & lipase ↑ (lipase more specific); Cullen's sign (periumbilical), Grey-Turner's sign (flank)
**Glucagonoma:** ↑Glucagon → hyperglycemia, necrolytic migratory erythema, weight loss`,
      },
    ],
    summary: {
      keyPoints: [
        "Stomach: 3 slow waves/min; Duodenum: 12/min; Ileum: 8–9/min",
        "Phases of gastric secretion: Cephalic 30%, Gastric 60%, Intestinal 10%",
        "Parietal cells: HCl (via H⁺/K⁺ ATPase) + Intrinsic Factor",
        "Chief cells: Pepsinogen (activated by HCl to pepsin)",
        "CCK: from I cells, fat/protein → enzyme release + gallbladder contraction",
        "Secretin: from S cells, acid → HCO₃⁻ secretion",
        "B₁₂: absorbed at terminal ileum, needs IF",
        "Enterokinase (not trypsin!) is the key activator of trypsinogen",
        "Chylomicron uses ApoB-48; VLDL uses ApoB-100",
      ],
      importantNumbers: [
        { label: "Gastric juice volume/day", value: "~2 L" },
        { label: "Pancreatic juice/day", value: "~1.5 L" },
        { label: "Bile produced/day", value: "600–1000 mL" },
        { label: "SI surface area", value: "200–250 m²" },
        { label: "Gastric slow wave", value: "3/min" },
        { label: "Duodenal slow wave", value: "12/min" },
        { label: "MMC cycle", value: "Every 90 min" },
        { label: "Pepsin optimal pH", value: "1.8–3.5" },
        { label: "ZES diagnostic gastrin", value: ">1000 pg/mL" },
      ],
    },
  },
  {
    id: "cvs",
    title: "CVS Physiology",
    icon: "❤️",
    color: "#e63946",
    sections: [
      {
        title: "Cardiac Electrophysiology",
        content: `
## Cardiac Electrophysiology

### Cardiac AP (Ventricular Muscle):
| Phase | Ion Event | mV |
|---|---|---|
| Phase 0 | Fast Na⁺ influx (↑gNa) | −90 → +30 mV |
| Phase 1 | Transient K⁺ efflux (Ito) | +30 → ~0 mV |
| Phase 2 | Ca²⁺ influx = K⁺ efflux (PLATEAU) | ~0 mV |
| Phase 3 | K⁺ efflux (↑gK, IKr, IKs) | 0 → −90 mV |
| Phase 4 | K⁺ channels open, stable (−90 mV) | −90 mV |

### SA Node AP:
- **No stable resting potential** — pacemaker potential (funny current, If, via HCN channels)
- Phase 4 slow depolarization: If (Na⁺/K⁺ inward), ICa-T, ICa-L
- Phase 0: **L-type Ca²⁺ channels** (NOT fast Na⁺!) → slower, less negative threshold (−40 mV)
- No distinct plateau

### 🧠 Mnemonic (Ventricular AP phases):
> "**0-1-2-3-4**" = "**Naughty 1st Platoon Runs Fast**"
> Na⁺ in (0), transient K⁺ (1), Plateau Ca²⁺ (2), Repolarize K⁺ (3), 4 stable

### Pacemaker Hierarchy:
| Location | Rate |
|---|---|
| SA node | 60–100 bpm (dominant) |
| AV node | 40–60 bpm |
| Bundle of His / Purkinje | 20–40 bpm |

### Conduction System:
SA Node → Internodal pathways → AV Node → Bundle of His → L+R Bundle Branches → Purkinje Fibers → Ventricular muscle

### ⚡ Key Conduction Velocities:
| Structure | Velocity |
|---|---|
| SA node | 0.05 m/s |
| Atrial muscle | 1 m/s |
| **AV node** | **0.05 m/s** (slowest — delays conduction) |
| Bundle of His | 1–4 m/s |
| **Purkinje fibers** | **4 m/s** (fastest) |
| Ventricular muscle | 1 m/s |

### AV Nodal Delay (0.1 sec):
- Ensures atria contract BEFORE ventricles
- Increased by: ACh (vagus), adenosine
- Decreased by: Sympathetic stimulation

### ECG Basics:
| Wave | Represents | Duration |
|---|---|---|
| P wave | Atrial depolarization | 0.08–0.10 sec |
| PR interval | AV conduction time | 0.12–0.20 sec |
| QRS complex | Ventricular depolarization | 0.06–0.10 sec |
| ST segment | Ventricular plateau | Isoelectric |
| T wave | Ventricular repolarization | — |
| QT interval | Total ventricular activity | 0.35–0.45 sec |

### 🧠 ECG Mnemonic:
> "**PQRST** = **P**oor **Q**ualified **R**hythm **S**trikes **T**wice" — remember wave sequence
`,
        clinical: `**Atrial Fibrillation:** No distinct P waves, irregular rhythm; Risk of atrial thrombus → stroke; Tx: rate control (β-blockers, Ca-channel blockers), anticoagulation
**WPW Syndrome:** Accessory pathway (Bundle of Kent) → delta wave, short PR; Risk of SVT/VF
**Heart Block (1°):** PR >0.20 sec; **(2° Mobitz I/Wenckebach):** Progressive PR prolongation → dropped beat; **(2° Mobitz II):** Sudden dropped beats; **(3° Complete):** P and QRS independent → bradycardia
**Long QT Syndrome:** Risk of Torsades de Pointes → sudden death; Causes: congenital (LQTS), drugs (sotalol, amiodarone, macrolides), hypokalemia/hypomagnesemia`,
      },
      {
        title: "Cardiac Output & Starling's Law",
        content: `
## Cardiac Output

### Definitions:
- **Cardiac Output (CO) = HR × SV** (Stroke Volume)
- Normal CO: **5 L/min** (at rest)
- Cardiac Index (CI) = CO / BSA = **3.2 L/min/m²** (normal)

### Stroke Volume (SV):
- Normal: **70 mL/beat**
- Determined by: **Preload, Afterload, Contractility**

### Preload:
- = **End-Diastolic Volume (EDV)** (or end-diastolic pressure)
- Normal EDV: **120–130 mL**
- Increased by: ↑venous return, hypervolemia, bradycardia
- **Frank-Starling Law:** ↑Preload → ↑SV (up to a point)

### Frank-Starling Law of the Heart:
> "The heart pumps out what comes in"
> Increased ventricular filling → increased stretch of sarcomeres → greater force of contraction
> Optimal sarcomere length for cardiac: **2.2 μm**

### Afterload:
- = Resistance against which ventricle ejects blood
- = Aortic pressure / Systemic Vascular Resistance (SVR) for LV
- ↑Afterload → ↓SV (e.g., hypertension, aortic stenosis)

### Contractility (Inotropy):
- Intrinsic ability of muscle to contract at given preload/afterload
- ↑by: Sympathetic stimulation (β₁), Ca²⁺, digoxin, dobutamine
- ↓by: β-blockers, heart failure, hypoxia, acidosis

### ⚡ Key Values:
| Parameter | Normal Value |
|---|---|
| Heart Rate | 60–100 bpm |
| Stroke Volume | 70 mL/beat |
| Cardiac Output | 5 L/min |
| Cardiac Index | 3.2 L/min/m² |
| Ejection Fraction (EF) | 55–70% |
| EDV | 120–130 mL |
| ESV | 50–60 mL |
| SV = EDV − ESV | ~70 mV |

### Ejection Fraction:
> **EF = SV / EDV × 100**
> EF <40% = Systolic HF; EF >50% = Diastolic HF (HFpEF)

### Measurement of CO:
1. **Fick's Principle:** CO = O₂ consumption / (A-V O₂ difference)
2. **Thermodilution:** Cold saline bolus via Swan-Ganz catheter
3. **Echocardiography**

### Pressure-Volume Loop:
- **A → B:** Isovolumetric contraction (MV closed, AV closed)
- **B → C:** Ejection (AV opens, pressure ↑ → volume ↓)
- **C → D:** Isovolumetric relaxation (both valves closed)
- **D → A:** Ventricular filling (MV opens)
`,
        clinical: `**Heart Failure:** Compensatory mechanisms: Starling (↑preload), sympathetic activation (↑HR, contractility), RAAS (↑volume), cardiac hypertrophy
**Aortic Stenosis:** ↑Afterload → pressure overload → concentric hypertrophy → diastolic dysfunction
**Mitral Regurgitation:** ↑Preload → volume overload → eccentric hypertrophy
**Cardiogenic Shock:** ↓CO → ↓BP → ↑SVR (compensatory) → Tx: inotropes (dobutamine), IABP`,
      },
      {
        title: "Blood Pressure Regulation",
        content: `
## Blood Pressure Regulation

### Definitions:
- **BP = CO × SVR** (Total Peripheral Resistance)
- **MAP = CO × SVR = DBP + 1/3(PP)** where PP = pulse pressure (SBP − DBP)
- Normal: SBP/DBP = **120/80 mmHg**; MAP = **~93 mmHg**

### Short-term Regulation:
**Baroreceptor Reflex (Carotid sinus & Aortic arch):**
- ↑BP → ↑baroreceptor firing → NTS (nucleus tractus solitarius) → ↑vagal tone, ↓sympathetic → ↓HR, ↓contractility, vasodilation → ↓BP
- Resets during sustained hypertension

**Chemoreceptors:**
- **Peripheral:** Carotid & aortic bodies → respond to ↓PO₂, ↑PCO₂, ↓pH → ↑sympathetic
- **Central:** Medullary — respond to ↑CO₂/↓pH → ↑ventilation

### Medium-term Regulation:
- **RAAS:** ↓BP → ↑Renin (juxtaglomerular cells) → Angiotensin I → ACE → Angiotensin II → ↑Aldosterone → Na⁺/water retention → ↑BP
- **ADH/Vasopressin:** ↑osmolality or ↓BP → water retention + vasoconstriction
- **Atrial Natriuretic Peptide (ANP):** ↑atrial stretch → ↑ANP → ↑Na⁺ excretion → ↓BP

### Long-term Regulation (Guyton):
- **Kidneys** are primary long-term regulators
- Pressure natriuresis: ↑BP → ↑Na⁺ + water excretion → ↓blood volume → ↓BP

### 🧠 Mnemonic (RAAS cascade):
> "**Renin Activates Angiotensin, ACE Activates Too**"
> Renin → Angio I → ACE → Angio II → Aldosterone

### Vascular Resistance:
- **Poiseuille's Law:** R ∝ L × η / r⁴ (most important: radius!)
- Arterioles are the MAIN SITE of resistance (SVR)
- ↓radius by 50% → 16× increase in resistance

### Pulse Pressure:
- **PP = SBP − DBP** (normally ~40 mmHg)
- ↑PP: Aortic regurgitation, hyperthyroidism, atherosclerosis, anemia
- ↓PP: Aortic stenosis, cardiac tamponade, cardiogenic shock

### Venous Return:
- Venous pressure: **2–8 mmHg**
- Mean systemic filling pressure: **~7 mmHg**
- Factors increasing VR: Muscle pump, respiratory pump, venoconstriction, ↑blood volume
`,
        clinical: `**Hypertension (>130/80 by AHA 2017):** Essential (90–95%) vs Secondary; End-organ damage: LVH, retinopathy, nephropathy, stroke
**Orthostatic Hypotension:** ↓BP >20/10 mmHg on standing; Causes: dehydration, autonomic neuropathy (diabetes), Parkinson's, drugs
**Cushing's Reflex (Triad):** ↑ICP → Hypertension + Bradycardia + Irregular breathing — indicates brainstem compression
**Cardiac Tamponade:** Pulsus paradoxus (↓SBP >10 mmHg with inspiration); Beck's triad: ↓BP, ↑JVP, muffled heart sounds`,
      },
    ],
    summary: {
      keyPoints: [
        "CO = HR × SV = 5 L/min; CI = 3.2 L/min/m²; SV = 70 mL; EDV = 120 mL",
        "EF = SV/EDV × 100 = ~60%; EF <40% = systolic HF",
        "SA node: 60–100 bpm; AV node: 40–60 bpm; Purkinje: 20–40 bpm",
        "Purkinje fibers = fastest (4 m/s); AV node = slowest (0.05 m/s)",
        "PR interval normal: 0.12–0.20 sec; QRS: 0.06–0.10 sec",
        "Ventricular AP: Phase 2 = plateau (Ca²⁺) — unique to cardiac muscle",
        "MAP = DBP + 1/3(PP); BP = CO × SVR",
        "Baroreceptors in carotid sinus and aortic arch → short-term BP control",
        "Kidneys = primary long-term BP control (pressure natriuresis)",
      ],
      importantNumbers: [
        { label: "Normal CO", value: "5 L/min" },
        { label: "Stroke Volume", value: "70 mL" },
        { label: "EDV", value: "120–130 mL" },
        { label: "Ejection Fraction", value: "55–70%" },
        { label: "SA Node rate", value: "60–100 bpm" },
        { label: "AV Node rate", value: "40–60 bpm" },
        { label: "PR interval", value: "0.12–0.20 sec" },
        { label: "QRS duration", value: "0.06–0.10 sec" },
        { label: "Normal BP", value: "120/80 mmHg" },
        { label: "Purkinje velocity", value: "4 m/s (fastest)" },
      ],
    },
  },
  {
    id: "cns",
    title: "CNS Physiology",
    icon: "🧠",
    color: "#7b2d8b",
    sections: [
      {
        title: "Reflexes & Spinal Cord",
        content: `
## Spinal Reflexes

### Components of a Reflex Arc:
**Receptor → Afferent nerve → Integration center → Efferent nerve → Effector**

### Stretch Reflex (Myotatic Reflex):
- **Receptor:** Muscle spindle (Ia fibers)
- **Arc:** Monosynaptic (fastest reflex)
- **Function:** Opposes muscle stretch → maintains posture
- Example: **Knee jerk (L3, L4)**, Biceps (C5, C6), Triceps (C7, C8)
- **Fusimotor (γ) neurons:** Regulate muscle spindle sensitivity

### Golgi Tendon Reflex (Inverse Myotatic):
- **Receptor:** Golgi Tendon Organ (Ib fibers)
- **Arc:** Disynaptic (via interneuron)
- **Function:** Inhibits muscle contraction when tension is excessive → prevents tendon damage
- Opposite of stretch reflex — "**clasp-knife** phenomenon" in spasticity

### Withdrawal Reflex (Flexor Reflex):
- **Receptor:** Pain receptors (Aδ, C fibers)
- **Function:** Withdraws limb from painful stimulus
- **Crossed extensor reflex:** Opposite limb extends to maintain balance

### Upper vs Lower Motor Neuron Signs:
| Feature | UMN Lesion | LMN Lesion |
|---|---|---|
| Weakness | Yes (spastic) | Yes (flaccid) |
| Tone | ↑ (hypertonia) | ↓ (hypotonia) |
| Reflexes | ↑ (hyperreflexia) | ↓ or absent |
| Babinski | + (extensor plantar) | − |
| Atrophy | Disuse (late, mild) | Early, severe |
| Fasciculations | No | Yes |

### 🧠 Mnemonic (UMN vs LMN):
> **UMN = "ULTRA tense"** = ↑ tone, ↑ reflexes, ↑ Babinski
> **LMN = "LIMP and LOST"** = ↓ tone, ↓ reflexes, atrophy, fasciculations

### Spinal Cord Tracts:
| Tract | Side | Function |
|---|---|---|
| Dorsal columns (Fasciculus gracilis/cuneatus) | Ipsilateral | Vibration, proprioception, fine touch |
| Spinothalamic (anterior) | Contralateral | Crude touch, pressure |
| Spinothalamic (lateral) | Contralateral | Pain, temperature |
| Corticospinal (lateral) | Contralateral | Voluntary motor |
| Rubrospinal | Contralateral | Motor (flexors) |
`,
        clinical: `**Brown-Séquard Syndrome (hemisection):** Ipsilateral motor + vibration/proprioception loss; Contralateral pain/temperature loss
**Syringomyelia:** Cavity in central cord → bilateral loss of pain/temperature (cape distribution) with preserved dorsal columns
**Tabes Dorsalis (3° syphilis):** Dorsal column degeneration → loss of proprioception, vibration → Romberg positive, ataxia, lightning pains
**ALS (Amyotrophic Lateral Sclerosis):** Both UMN + LMN signs (unique) — no sensory involvement; UMN (spasticity) + LMN (fasciculations, atrophy)`,
      },
      {
        title: "Sleep Physiology",
        content: `
## Sleep Physiology

### EEG Waves:
| Wave | Frequency | State |
|---|---|---|
| Beta (β) | 13–30 Hz | Awake, alert, active |
| Alpha (α) | 8–13 Hz | Relaxed, eyes closed |
| Theta (θ) | 4–8 Hz | Drowsy, NREM Stage 1 |
| Delta (δ) | <4 Hz | Deep sleep (NREM 3) |

### 🧠 Mnemonic (wave frequencies):
> "**Beta Adults Think Different**" = Beta, Alpha, Theta, Delta (high → low frequency)

### Sleep Stages:
| Stage | EEG | Features |
|---|---|---|
| NREM 1 | Theta | Hypnic jerks, drowsy |
| NREM 2 | Sleep spindles + K-complexes | True sleep begins |
| NREM 3 (SWS) | Delta (>20%) | Slow wave sleep, most restorative |
| REM | Low amplitude, mixed (like awake) | Dreams, EEG desynchronized |

### Sleep Cycle:
- Each cycle: **~90 minutes**
- Pattern: NREM 1 → 2 → 3 → 2 → REM
- **Total sleep: 7–8 hours** → ~4–6 cycles/night
- Early night: more NREM; Late night: more REM
- **REM sleep:** Muscle atonia (brainstem mediated), rapid eye movements, vivid dreams, ↑BP, ↑HR variability, penile erection

### Brain Areas for Sleep:
- **Wakefulness:** Ascending Reticular Activating System (ARAS) — Norepinephrine (LC), Serotonin (raphe), ACh (basal forebrain), Histamine (tuberomammillary)
- **NREM sleep:** VLPO (ventrolateral preoptic area) — GABA + galanin → inhibits wakefulness centers
- **REM sleep:** Pedunculopontine nucleus (ACh) — in pons

### ⚡ Sleep-Related Values:
- Sleep latency: **<20 minutes** (normal)
- REM latency: **~90 minutes** (first REM after sleep onset)
- In depression: **shortened REM latency** (<60 min)
- Total REM: **~20–25%** of sleep
- Total SWS: **~20%** of sleep

### Melatonin:
- Produced by **pineal gland** from serotonin → melatonin
- Released in darkness; suppressed by light
- **Circadian rhythm:** ~24-hour cycle (SCN — suprachiasmatic nucleus of hypothalamus)
`,
        clinical: `**Narcolepsy:** Deficiency of Orexin/Hypocretin (hypothalamic peptide) → EDS, cataplexy, sleep paralysis, hypnagogic hallucinations; Tx: modafinil, sodium oxybate
**Obstructive Sleep Apnea:** Upper airway collapse during sleep → ↓SaO₂, EDS, loud snoring; Tx: CPAP; Risk: obesity, HTN
**REM Sleep Behavior Disorder:** Loss of muscle atonia during REM → acting out dreams; Associated with Parkinson's, MSA, DLB
**Fatal Familial Insomnia:** Prion disease → progressive insomnia → death`,
      },
      {
        title: "Hypothalamus & Autonomic NS",
        content: `
## Hypothalamus

### Functions ("4 Fs and more"):
> 🧠 **Mnemonic:** "**4F's + TRS**" = **F**ighting, **F**leeing, **F**eeding, **F**ornicating + **T**hermoregulation, **R**hythm (circadian), **S**leep

| Nucleus | Function |
|---|---|
| Anterior | Heat dissipation (sweating, vasodilation) |
| Posterior | Heat conservation (shivering, vasoconstriction) |
| Lateral | Hunger (lesion → anorexia, death) |
| Ventromedial (VMH) | Satiety (lesion → hyperphagia, obesity) |
| Paraventricular | ADH, oxytocin synthesis |
| Supraoptic | ADH, oxytocin synthesis |
| Suprachiasmatic (SCN) | Circadian rhythm |
| Preoptic | Temperature regulation (anterior hypothalamus) |

### 🧠 Mnemonic (Hypothalamic nuclei):
> "**Anterior hypothalamus: A for Air conditioning** (cooling)"
> "**Posterior: P for Preservation of heat**"
> "**Lateral: Longing for food** (hunger center)"
> "**VMH: Very Much Happy when full** (satiety)"

### Autonomic Nervous System:

| Feature | Sympathetic | Parasympathetic |
|---|---|---|
| Origin | T1–L2 (thoracolumbar) | CN III, VII, IX, X + S2–S4 |
| Ganglia | Paravertebral, prevertebral | Near/in target organ |
| Preganglionic NT | ACh (nicotinic) | ACh (nicotinic) |
| Postganglionic NT | NE (adrenergic) | ACh (muscarinic) |
| Exception | Sweat glands (ACh!) | — |
| Adrenal medulla | Direct ACh → Epi/NE (no postganglionic) | — |

### ANS Effects on Key Organs:
| Organ | Sympathetic | Parasympathetic |
|---|---|---|
| Heart rate | ↑ (β₁) | ↓ (M₂) |
| Contractility | ↑ (β₁) | ↓ |
| BP | ↑ (α₁ vasoconstriction) | ↓ |
| Bronchi | Dilate (β₂) | Constrict (M₃) |
| GI motility | ↓ (α₁, β₂) | ↑ (M₃) |
| Pupil | Dilate (α₁ — mydriasis) | Constrict (M₃ — miosis) |
| Bladder | Retention (β₂ relax detrusor) | Voiding (M₃ contract detrusor) |
| Salivary glands | Thick, scanty saliva | Copious, watery saliva |
| Sweat | ↑ (ACh/muscarinic) | No effect |

### 🧠 Mnemonic (Sympathetic = "Fight or Flight"):
> All sympathetic effects prepare you for danger: ↑HR, ↑BP, mydriasis, bronchodilation, ↓digestion
> "**Heart, BP, Eyes, Bronchi up; Digestion down**"
`,
        clinical: `**Horner's Syndrome:** Interruption of sympathetic pathway (anywhere from hypothalamus to eye) → Ptosis (mild), Miosis, Anhidrosis (ipsilateral), Enophthalmos; Causes: Pancoast tumor, carotid dissection, syringomyelia
**Pheochromocytoma:** NE/Epi-secreting adrenal medulla tumor → paroxysmal hypertension, sweating, palpitations; Dx: urinary metanephrines, VMA
**Cholinergic crisis (organophosphate):** SLUDGE = Salivation, Lacrimation, Urination, Defecation, GI distress, Emesis; + Bradycardia, bronchospasm; Tx: Atropine + Pralidoxime`,
      },
    ],
    summary: {
      keyPoints: [
        "Stretch reflex = monosynaptic; Golgi tendon reflex = disynaptic (inhibitory)",
        "UMN: ↑tone, ↑reflexes, Babinski+; LMN: ↓tone, ↓reflexes, fasciculations, atrophy",
        "Dorsal columns = ipsilateral vibration/proprioception; Spinothalamic = contralateral pain/temp",
        "Sleep cycles: 90 min; EEG: Beta > Alpha > Theta > Delta (frequency)",
        "REM: muscle atonia, vivid dreams, EEG desynchronized; shortened REM latency in depression",
        "Lateral hypothalamus = hunger; VMH = satiety; Anterior = cooling; Posterior = heat conservation",
        "Sympathetic = thoracolumbar; Parasympathetic = craniosacral",
        "Sweat glands: sympathetic but use ACh (muscarinic) — exception!",
      ],
      importantNumbers: [
        { label: "Beta waves", value: "13–30 Hz (alert)" },
        { label: "Alpha waves", value: "8–13 Hz (relaxed)" },
        { label: "Delta waves", value: "<4 Hz (deep sleep)" },
        { label: "Sleep cycle duration", value: "~90 min" },
        { label: "REM percentage of sleep", value: "20–25%" },
        { label: "Normal REM latency", value: "~90 min" },
        { label: "REM latency in depression", value: "<60 min (shortened)" },
        { label: "Sleep latency (normal)", value: "<20 min" },
      ],
    },
  },
  {
    id: "nephro",
    title: "Renal Physiology",
    icon: "🫘",
    color: "#2d6a4f",
    sections: [
      {
        title: "GFR & Renal Handling",
        content: `
## Glomerular Filtration Rate (GFR)

### Normal Values:
- **GFR:** ~125 mL/min (~180 L/day filtered)
- **Urine output:** ~1.5 L/day (99% reabsorbed!)
- **RPF (Renal Plasma Flow):** ~625 mL/min
- **RBF (Renal Blood Flow):** ~1200 mL/min = **25% of CO**
- **Filtration Fraction (FF):** GFR/RPF = 125/625 = **~0.2 (20%)**

### Starling Forces Across Glomerulus:
| Force | Direction | Value |
|---|---|---|
| Glomerular hydrostatic pressure | Favors filtration | 60 mmHg |
| Bowman's space pressure | Opposes filtration | 18 mmHg |
| Glomerular oncotic pressure | Opposes filtration | 32 mmHg |
| Net filtration pressure | — | 10 mmHg |

> **NFP = 60 − 18 − 32 = 10 mmHg**

### Filtration Coefficient (Kf):
- **GFR = Kf × NFP** = 12.5 × 10 = 125 mL/min
- Kf determined by glomerular surface area and hydraulic conductivity

### Measurement of GFR:
- **Inulin clearance** = Gold standard (freely filtered, not secreted or reabsorbed)
- **Creatinine clearance** = Clinical estimation (slight overestimation due to tubular secretion)
- **eGFR** (estimated) by CKD-EPI or MDRD equations

### Clearance Concept:
> **C = (U × V) / P** where U = urine concentration, V = urine flow rate, P = plasma concentration

### Tubular Maximum (Tm):
- **Glucose Tm = 375 mg/min** (males); 300 mg/min (females)
- **Splay:** Glycosuria begins before Tm is reached (due to nephron heterogeneity)
- **Renal threshold for glucose:** ~180 mg/dL plasma glucose

### 🧠 Mnemonic (Tm for glucose):
> "**3 for 3** — Tm ≈ 375 mg/min, Threshold ≈ 180 mg/dL (near 3 × 60)"

### Autoregulation of GFR:
- GFR maintained constant between MAP **80–180 mmHg**
- **Myogenic mechanism:** ↑MAP → afferent arteriole constricts → constant GFR
- **Tubuloglomerular Feedback (TGF):** ↑NaCl delivery to macula densa → adenosine → afferent constriction → ↓GFR
`,
        clinical: `**CKD:** ↓GFR (<60 mL/min/1.73m² for >3 months) → uremia, hyperkalemia, metabolic acidosis, anemia (↓EPO), renal osteodystrophy
**Nephrotic Syndrome:** ↓Oncotic pressure (protein loss) → edema, hyperlipidemia, thrombosis; Selective proteinuria (albumin)
**Contrast Nephropathy:** Iodinated contrast → vasoconstriction + direct tubular toxicity → AKI; Prevent with IV saline + minimize contrast
**Glycosuria without hyperglycemia:** Fanconi syndrome — defective proximal tubular reabsorption`,
      },
      {
        title: "Tubular Reabsorption & Secretion",
        content: `
## Tubular Function

### Summary of Tubular Handling:
| Segment | Na⁺ | Function |
|---|---|---|
| Proximal convoluted tubule (PCT) | 65–70% | Bulk reabsorption: Na⁺, K⁺, HCO₃⁻, glucose, AA, water (isosmotic) |
| Loop of Henle (Thin desc) | — | Water reabsorption only (ADH-independent, aquaporin-1) |
| Loop of Henle (Thick asc) | 25% | NaCl reabsorption only (NKCC2), water impermeant |
| Distal convoluted tubule (DCT) | 5% | NaCl (via NCC, thiazide-sensitive), Ca²⁺ reabsorption (PTH) |
| Collecting duct | 3% | ADH-sensitive water reabsorption; aldosterone-sensitive Na⁺; K⁺/H⁺ secretion |

### Countercurrent System:
- **Countercurrent Multiplier:** Loop of Henle — creates medullary hyperosmolality (up to 1200 mOsm/kg)
- **Countercurrent Exchanger:** Vasa recta — preserves the gradient
- Medullary interstitium gradient: Cortex ~300 → Inner medulla ~1200 mOsm/kg

### ADH (Vasopressin — AVP):
- Produced by: Supraoptic & paraventricular nuclei of hypothalamus
- Released by: ↑Plasma osmolality (primary), ↓blood volume/BP
- Action: V₂ receptors on collecting duct → Aquaporin-2 insertion → water reabsorption
- **Absence of ADH** → maximum dilute urine (~50 mOsm/kg)
- **Maximum ADH** → maximum concentrated urine (~1200 mOsm/kg)

### Aldosterone:
- Produced by: Adrenal cortex (zona glomerulosa)
- Released by: Angiotensin II, ↑K⁺, ↓Na⁺
- Action: Principal cells of collecting duct → ↑ENaC (Na⁺ reabsorption) + ↑K⁺ secretion
- **Results:** Na⁺ retention, K⁺ excretion, H⁺ excretion

### 🧠 Mnemonic (Diuretics and their sites):
| Diuretic | Site | Transporter Blocked |
|---|---|---|
| Acetazolamide | PCT | Carbonic anhydrase (↓HCO₃⁻ reabs) |
| Furosemide (Loop) | Thick asc limb | NKCC2 |
| Thiazides | DCT | NCC |
| Spironolactone | Collecting duct | Aldosterone receptor |
| Amiloride | Collecting duct | ENaC |

> 🧠 "**All Fools Take Small Amounts**" = Acetazolamide, Furosemide, Thiazide, Spironolactone, Amiloride (PCT → loop → DCT → CD)

### Substances Secreted by Tubules:
- **PCT:** Organic acids (urate, creatinine), drugs (penicillin, PAH)
- **DCT/CD:** K⁺, H⁺

### PAH Clearance:
- PAH completely cleared from plasma in one pass (at low concentrations)
- **PAH clearance = Effective RPF (eRPF)** = ~625 mL/min
- At high concentrations → Tm for PAH exceeded → used to measure Tm secretion
`,
        clinical: `**Bartter Syndrome:** Mutation in NKCC2 (loop of Henle) → like furosemide effect → hypokalemia, metabolic alkalosis, normal/low BP
**Gitelman Syndrome:** Mutation in NCC (DCT) → like thiazide effect → hypokalemia, hypomagnesemia, hypocalciuria, metabolic alkalosis
**SIADH:** ↑ADH → water retention → dilutional hyponatremia → cerebral edema; Tx: fluid restriction ± hypertonic saline
**Diabetes Insipidus:** No ADH (central) or no response (nephrogenic) → polyuria with dilute urine; Central DI: Tx desmopressin (DDAVP)`,
      },
      {
        title: "Acid-Base Balance",
        content: `
## Acid-Base Physiology

### Normal Values:
| Parameter | Normal |
|---|---|
| pH | 7.35–7.45 |
| PCO₂ | 35–45 mmHg |
| HCO₃⁻ | 22–26 mEq/L |
| BE (base excess) | ±2 mEq/L |

### Henderson-Hasselbalch Equation:
> **pH = 6.1 + log([HCO₃⁻] / 0.03 × PCO₂)**
> pH ∝ HCO₃⁻ / PCO₂ (lungs control CO₂; kidneys control HCO₃⁻)

### Four Acid-Base Disorders:
| Disorder | Primary Change | Compensation |
|---|---|---|
| Metabolic Acidosis | ↓HCO₃⁻ | ↓PCO₂ (hyperventilation): PCO₂ = 1.5[HCO₃⁻] + 8 ±2 (Winter's formula) |
| Metabolic Alkalosis | ↑HCO₃⁻ | ↑PCO₂ (hypoventilation): PCO₂ ↑ by 0.7 per 1 mEq/L ↑HCO₃⁻ |
| Respiratory Acidosis | ↑PCO₂ | ↑HCO₃⁻ (acute: +1/10; chronic: +3.5/10 mmHg↑PCO₂) |
| Respiratory Alkalosis | ↓PCO₂ | ↓HCO₃⁻ (acute: −2/10; chronic: −5/10 mmHg↓PCO₂) |

### Anion Gap (AG):
> **AG = Na⁺ − (Cl⁻ + HCO₃⁻)** = Normal: **8–12 mEq/L** (or 10–14 with albumin correction)

### High AG Metabolic Acidosis — "MUDPILES":
> **M**ethanol, **U**remia, **D**KA, **P**ropylene glycol, **I**NH/Iron, **L**actic acidosis, **E**thylene glycol, **S**alicylates

### Normal AG Metabolic Acidosis — "HARDUPS":
> **H**yperalimentation, **A**ddison's, **R**enal tubular acidosis, **D**iarrhea, **U**reteroenteric fistula, **P**ancreatic fistula, **S**aline infusion

### 🧠 Buffer Systems (in order of importance):
1. **Bicarbonate buffer** (most important in ECF): H⁺ + HCO₃⁻ ↔ H₂CO₃ ↔ H₂O + CO₂
2. **Phosphate buffer** (important in urine, ICF)
3. **Protein buffer** (hemoglobin in RBCs — most important intracellular)
4. **Ammonia** (renal — important in chronic acidosis)

### Renal Compensation:
- **Acidosis:** ↑H⁺ secretion, ↑NH₄⁺ production, ↑HCO₃⁻ reabsorption
- **Alkalosis:** ↓H⁺ secretion, ↑HCO₃⁻ excretion

### 🧠 Approach to ABG (Tic-Tac-Toe Method):
1. Check pH (acidosis or alkalosis?)
2. Check PCO₂ (respiratory cause?)
3. Check HCO₃⁻ (metabolic cause?)
4. Assess compensation (adequate?)
5. If metabolic acidosis → calculate AG
6. Delta-delta ratio if high AG + check for mixed disorder
`,
        clinical: `**DKA:** High AG metabolic acidosis (ketoacidosis) + hyperglycemia + ketonemia; Compensation: Kussmaul breathing
**Vomiting:** Metabolic alkalosis (loss of HCl); ↓Cl⁻, ↑HCO₃⁻; Contraction alkalosis
**Diarrhea:** Normal AG metabolic acidosis (loss of HCO₃⁻-rich fluid)
**COPD (chronic):** Chronic respiratory acidosis → renal compensation ↑HCO₃⁻ → may see pH 7.35 despite ↑PCO₂
**Pulmonary Embolism:** Acute respiratory alkalosis (hyperventilation from hypoxia/anxiety)`,
      },
    ],
    summary: {
      keyPoints: [
        "GFR = 125 mL/min; RPF = 625 mL/min; RBF = 1200 mL/min (25% CO); FF = 20%",
        "PCT reabsorbs 65–70% Na⁺; Loop 25%; DCT 5%; Collecting duct 3%",
        "Glucose Tm = 375 mg/min; Renal threshold = ~180 mg/dL",
        "ADH → Aquaporin-2 insertion → water reabsorption (collecting duct)",
        "Aldosterone → ↑ENaC → Na⁺ retention, K⁺ loss",
        "Normal AG = 8–12; High AG acidosis = MUDPILES",
        "Winter's formula: Expected PCO₂ = 1.5[HCO₃⁻] + 8 ±2",
        "Countercurrent multiplier: Loop of Henle creates medullary gradient up to 1200 mOsm",
      ],
      importantNumbers: [
        { label: "GFR", value: "125 mL/min (180 L/day)" },
        { label: "Renal Plasma Flow", value: "625 mL/min" },
        { label: "Renal Blood Flow", value: "1200 mL/min (25% CO)" },
        { label: "Filtration Fraction", value: "20% (0.2)" },
        { label: "Glucose Tm", value: "375 mg/min" },
        { label: "Renal glucose threshold", value: "~180 mg/dL" },
        { label: "Normal urine output", value: "1–2 L/day" },
        { label: "Max urine concentration", value: "1200 mOsm/kg" },
        { label: "Min urine concentration", value: "50 mOsm/kg" },
        { label: "Normal AG", value: "8–12 mEq/L" },
      ],
    },
  },
  {
    id: "respiratory",
    title: "Respiratory Physiology",
    icon: "🫁",
    color: "#457b9d",
    sections: [
      {
        title: "Lung Volumes & Capacities",
        content: `
## Lung Volumes & Capacities

### Static Lung Volumes:
| Volume/Capacity | Symbol | Value | Description |
|---|---|---|---|
| Tidal Volume | TV | **500 mL** | Resting breath in/out |
| Inspiratory Reserve Volume | IRV | **3000 mL** | Extra air above TV |
| Expiratory Reserve Volume | ERV | **1100 mL** | Extra air below TV |
| Residual Volume | RV | **1200 mL** | Air left after max exhalation |
| Inspiratory Capacity | IC | **3500 mL** | TV + IRV |
| Functional Residual Capacity | FRC | **2300 mL** | ERV + RV |
| Vital Capacity | VC | **4600 mL** | TV + IRV + ERV |
| Total Lung Capacity | TLC | **5800 mL** | All volumes |

### 🧠 Mnemonic (Lung Volumes):
> **"TIRE"** = **T**idal, **I**RV, **R**V, **E**RV (4 basic volumes)
> **"FLY"** = **F**RC, **t**L**C** (F + R + C), **Y**our VC (all capacities end in C)

### ⚡ Key Values: 
- Cannot be measured by spirometry: **RV, FRC, TLC** (contain residual volume)
- Measured by: **Helium dilution** or **Body plethysmography**

### Dead Space:
- **Anatomical dead space:** ~**150 mL** (upper airways, conducting zone)
- **Alveolar dead space:** Ventilated but not perfused alveoli
- **Physiological dead space** = Anatomical + Alveolar (Bohr equation)
- **Bohr equation:** Vd/Vt = (PaCO₂ − PECO₂) / PaCO₂

### Alveolar Ventilation:
> **VA = (Vt − Vd) × RR = (500 − 150) × 12 = 4200 mL/min**
> ↑VA → ↓PaCO₂; ↓VA → ↑PaCO₂ (inverse relationship)

### Spirometry Patterns:
| Pattern | FEV₁ | FVC | FEV₁/FVC | TLC | RV |
|---|---|---|---|---|---|
| Obstructive (asthma, COPD) | ↓↓ | Normal/↓ | ↓ (<0.7) | ↑ | ↑↑ |
| Restrictive (fibrosis, obesity) | ↓ | ↓↓ | Normal/↑ | ↓↓ | ↓ |

### 🧠 Mnemonic (Obstructive vs Restrictive):
> **Obstructive = "Can't blow OUT"** → ↓FEV₁/FVC, ↑TLC (air trapping)
> **Restrictive = "Can't breathe IN"** → ↓TLC, ↓FVC, normal FEV₁/FVC
`,
        clinical: `**Asthma:** Reversible airway obstruction; ↓FEV₁/FVC; ↑RV, ↑TLC; Tx: β₂ agonists, steroids
**COPD (Emphysema):** Irreversible; destruction of alveolar walls → ↓elastic recoil → ↑TLC, ↑RV, ↑FRC; "Pink puffer"
**COPD (Chronic Bronchitis):** Blue bloater; mucus gland hypertrophy; productive cough >3 months for 2 consecutive years
**Pulmonary Fibrosis (IPF):** Restrictive; ↓TLC, ↓FVC, ↓DLCO; honeycomb pattern on HRCT`,
      },
      {
        title: "Gas Exchange & Transport",
        content: `
## Gas Exchange

### Dalton's Law & Partial Pressures:
- Atmospheric pressure: **760 mmHg**
- PO₂ in atmosphere: **760 × 0.21 = 160 mmHg**
- In alveoli (after humidification): **PAO₂ ≈ 100 mmHg** (subtract water vapor 47 mmHg + CO₂ 40 mmHg)

### Alveolar Gas Equation:
> **PAO₂ = FiO₂ × (PB − PH₂O) − PaCO₂/RQ**
> At room air: PAO₂ = 0.21 × (760−47) − 40/0.8 ≈ **100 mmHg**

### A-a Gradient:
- **Normal:** <10 mmHg (young); <15–20 mmHg (elderly)
- **Increased A-a gradient:** V/Q mismatch, diffusion impairment, R→L shunt
- **Normal A-a gradient with hypoxemia:** Hypoventilation, high altitude

### Partial Pressures Summary:
| Gas | Atmosphere | Alveolus | Arterial | Venous |
|---|---|---|---|---|
| PO₂ | 160 | 100 | 95 | 40 |
| PCO₂ | 0.3 | 40 | 40 | 46 |

### Oxygen Transport:
- **Dissolved O₂:** 0.003 mL/dL per mmHg PO₂ → negligible
- **HbO₂:** 1.34 mL O₂ per gram Hb
- **Total O₂ content:** CaO₂ = (Hb × 1.34 × SaO₂) + (0.003 × PaO₂)
- Normal CaO₂: **~20 mL/dL**

### Oxyhemoglobin Dissociation Curve:
- **Sigmoidal** shape due to cooperativity
- **P50:** PO₂ at which Hb is 50% saturated = **26 mmHg** (normal)
- **Right shift** (↓Hb-O₂ affinity — O₂ released to tissues):
  - ↑PCO₂, ↑Temperature, ↑H⁺ (↓pH), ↑2,3-DPG (Bohr effect)
- **Left shift** (↑Hb-O₂ affinity — O₂ held by Hb):
  - ↓PCO₂, ↓Temperature, ↓H⁺ (↑pH), ↓2,3-DPG, Fetal Hb (HbF), CO

### 🧠 Mnemonic (Right shift of ODC):
> "**CADET, face RIGHT!**" = **C**O₂↑, **A**cid↑, **D**PG (2,3) ↑, **E**xercise, **T**emperature↑ → Right shift

### CO₂ Transport (3 forms):
| Form | % of CO₂ |
|---|---|
| Dissolved | 7% |
| Carbaminohemoglobin | 23% |
| Bicarbonate (HCO₃⁻) | **70%** (most important) |

### Chloride Shift (Hamburger Phenomenon):
- In tissues: CO₂ → RBC → CA → H₂CO₃ → H⁺ + HCO₃⁻
- HCO₃⁻ exits RBC, Cl⁻ enters (electroneutrality)
- In lungs: Reversed

### V/Q Ratio:
- Normal V/Q = **0.8** (overall)
- **Apex of lung:** V/Q > 1 (well ventilated, less perfused)
- **Base of lung:** V/Q < 1 (better perfused, less ventilated)
- V/Q = 0 (shunt — perfused but not ventilated, e.g., atelectasis)
- V/Q = ∞ (dead space — ventilated but not perfused, e.g., PE)
`,
        clinical: `**Pulmonary Embolism:** ↑Dead space, V/Q mismatch → hypoxemia + respiratory alkalosis; ↑A-a gradient
**Pneumonia/Atelectasis:** V/Q → 0 (intrapulmonary shunt); O₂ therapy less effective (unlike V/Q mismatch)
**High Altitude:** Low PO₂ → hypoxemia → hyperventilation → respiratory alkalosis → ↑2,3-DPG (chronic adaptation) → right shift of ODC → better O₂ delivery
**Carbon Monoxide Poisoning:** CO binds Hb with 240× affinity of O₂ → left shift + ↓O₂ capacity → tissue hypoxia despite normal PaO₂; Tx: 100% O₂`,
      },
      {
        title: "Control of Respiration",
        content: `
## Control of Breathing

### Respiratory Centers (Brainstem):
| Center | Location | Function |
|---|---|---|
| Pre-Bötzinger complex | Medulla | Primary rhythm generator (inspiratory) |
| Dorsal respiratory group (DRG) | Medulla | Inspiration (receives afferents) |
| Ventral respiratory group (VRG) | Medulla | Expiration + forced breathing |
| Pneumotaxic center | Pons (upper) | Limits inspiration, ↑RR |
| Apneustic center | Pons (lower) | Prolongs inspiration (inhibited by pneumotaxic) |

### 🧠 Mnemonic (Respiratory centers):
> "**Pneumotaxic Pons Stops; Apneustic Pons Starts**" — Pneumotaxic = brakes on inspiration; Apneustic = accelerator

### Chemical Control:

**Central Chemoreceptors:**
- Location: Ventral surface of medulla
- Stimulus: **↑PCO₂** (actually: ↑H⁺ from CO₂ crossing BBB → CSF pH changes)
- **Most powerful** respiratory drive under normal conditions
- CO₂ most potent respiratory stimulant

**Peripheral Chemoreceptors:**
- Location: Carotid bodies (main) + Aortic bodies
- Stimulus: **↓PaO₂** (<60 mmHg), ↑PCO₂, ↑H⁺
- PaO₂ must fall below **60 mmHg** to significantly stimulate breathing
- **Hypoxic ventilatory drive** (important in COPD patients!)

### 🧠 Mnemonic (Peripheral vs Central chemoreceptors):
> "**PO₂ goes to the Periphery** (carotid/aortic bodies)"
> "**CO₂ goes to the Center** (medulla)"

### Hering-Breuer Reflex:
- Pulmonary stretch receptors (slowly adapting) → vagus nerve → Pneumotaxic center
- Lung inflation → inhibits further inspiration (prevents over-inflation)
- Important at large tidal volumes; less important at normal TV in adults

### ⚡ Respiratory Variables (Normal Resting):
| Parameter | Value |
|---|---|
| Respiratory Rate (RR) | 12–20 breaths/min |
| Tidal Volume (TV) | 500 mL |
| Minute Ventilation | 6–8 L/min |
| Alveolar Ventilation | 4.2 L/min |
| PaO₂ | 95–100 mmHg |
| PaCO₂ | 35–45 mmHg |
| SaO₂ | 95–100% |
| PvO₂ (mixed venous) | 40 mmHg |
| SvO₂ | 75% |

### Compliance:
- **Lung compliance:** 200 mL/cmH₂O (normal); ↓in fibrosis, pneumonia; ↑in emphysema
- **Chest wall compliance:** 200 mL/cmH₂O
- **Total respiratory system:** 100 mL/cmH₂O (combined)
- **Surfactant** (dipalmitoyl phosphatidylcholine — DPPC): produced by Type II pneumocytes; ↓surface tension; prevents alveolar collapse

### Laplace's Law (alveoli):
> **P = 2T/r** (Pressure needed to keep alveolus open = 2 × surface tension / radius)
> Small alveoli at risk of collapse → Surfactant reduces T → equalizes pressure → prevents collapse into larger alveoli
`,
        clinical: `**Neonatal Respiratory Distress Syndrome (NRDS):** Surfactant deficiency (premature, <34 weeks) → alveolar collapse (atelectasis) → hypoxia; Tx: exogenous surfactant, antenatal steroids
**ARDS:** Diffuse alveolar damage → ↓compliance, ↓DLCO, refractory hypoxemia; Tx: lung-protective ventilation (low tidal volume 6 mL/kg)
**COPD Hypoxic Drive:** Chronic hypercapnia → central chemoreceptors reset → rely on hypoxic (peripheral) drive; Giving high FiO₂ removes hypoxic drive → ↑CO₂ retention (CO₂ narcosis) → give controlled O₂ (target SpO₂ 88–92%)
**Sleep Apnea:** ↓tone of pharyngeal muscles during sleep → upper airway collapse → apnea → arousal → disrupted sleep`,
      },
    ],
    summary: {
      keyPoints: [
        "Lung volumes: TV=500, IRV=3000, ERV=1100, RV=1200 mL; TLC=5800; VC=4600; FRC=2300",
        "FRC, RV, TLC cannot be measured by spirometry (need helium dilution/plethysmography)",
        "Obstructive: ↓FEV₁/FVC <0.7, ↑TLC, ↑RV; Restrictive: ↓TLC, ↓FVC, normal FEV₁/FVC",
        "Normal A-a gradient: <10 mmHg; increased in V/Q mismatch, shunt, diffusion block",
        "P50 of Hb = 26 mmHg; Right shift = O₂ release (CADET); Left shift = O₂ retention (HbF, CO)",
        "CO₂: 70% as HCO₃⁻, 23% carbamino, 7% dissolved",
        "Normal V/Q = 0.8; Apex >1; Base <1; Dead space = ∞; Shunt = 0",
        "Central chemoreceptors: CO₂/H⁺ (most important); Peripheral: PO₂ <60 mmHg",
        "Surfactant (DPPC) from Type II pneumocytes; prevents alveolar collapse",
      ],
      importantNumbers: [
        { label: "Tidal Volume", value: "500 mL" },
        { label: "Vital Capacity", value: "4600 mL" },
        { label: "TLC", value: "5800 mL" },
        { label: "FRC", value: "2300 mL" },
        { label: "Dead space (anatomical)", value: "150 mL" },
        { label: "Alveolar ventilation", value: "4200 mL/min" },
        { label: "P50 of Hb", value: "26 mmHg" },
        { label: "Normal PaO₂", value: "95–100 mmHg" },
        { label: "Normal PaCO₂", value: "35–45 mmHg" },
        { label: "Normal V/Q ratio", value: "0.8" },
        { label: "Normal A-a gradient", value: "<10 mmHg" },
      ],
    },
  },
];

function parseMarkdown(text) {
  const lines = text.trim().split("\n");
  const elements = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith("### ")) {
      elements.push({ type: "h3", content: line.slice(4) });
    } else if (line.startsWith("## ")) {
      elements.push({ type: "h2", content: line.slice(3) });
    } else if (line.startsWith("| ")) {
      const tableLines = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        tableLines.push(lines[i]);
        i++;
      }
      elements.push({ type: "table", lines: tableLines });
      continue;
    } else if (line.startsWith("- ")) {
      const items = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2));
        i++;
      }
      elements.push({ type: "ul", items });
      continue;
    } else if (line.startsWith("> ")) {
      elements.push({ type: "blockquote", content: line.slice(2) });
    } else if (line.trim() === "") {
      // skip
    } else {
      elements.push({ type: "p", content: line });
    }
    i++;
  }
  return elements;
}

function renderInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} style={{ color: "#ffd166" }}>
          {part.slice(2, -2)}
        </strong>
      );
    } else if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          style={{
            background: "rgba(255,255,255,0.1)",
            padding: "1px 5px",
            borderRadius: 3,
            fontSize: "0.9em",
            color: "#a8dadc",
          }}
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function MarkdownRenderer({ text }) {
  const elements = parseMarkdown(text);
  return (
    <div>
      {elements.map((el, idx) => {
        if (el.type === "h2")
          return (
            <h2
              key={idx}
              style={{
                color: "#a8dadc",
                fontSize: "1.3rem",
                marginTop: "1.5rem",
                marginBottom: "0.5rem",
                borderBottom: "1px solid rgba(168,218,220,0.3)",
                paddingBottom: 4,
              }}
            >
              {el.content}
            </h2>
          );
        if (el.type === "h3")
          return (
            <h3
              key={idx}
              style={{
                color: "#ffd166",
                fontSize: "1.1rem",
                marginTop: "1.2rem",
                marginBottom: "0.3rem",
              }}
            >
              {el.content}
            </h3>
          );
        if (el.type === "p")
          return (
            <p
              key={idx}
              style={{ margin: "0.4rem 0", lineHeight: 1.7, color: "#e0e0e0" }}
            >
              {renderInline(el.content)}
            </p>
          );
        if (el.type === "blockquote")
          return (
            <div
              key={idx}
              style={{
                borderLeft: "3px solid #ffd166",
                background: "rgba(255,209,102,0.08)",
                padding: "8px 14px",
                margin: "0.6rem 0",
                borderRadius: "0 6px 6px 0",
              }}
            >
              <p style={{ margin: 0, color: "#ffd166", fontStyle: "italic" }}>
                {renderInline(el.content)}
              </p>
            </div>
          );
        if (el.type === "ul")
          return (
            <ul key={idx} style={{ margin: "0.4rem 0", paddingLeft: 20 }}>
              {el.items.map((item, i) => (
                <li
                  key={i}
                  style={{
                    color: "#e0e0e0",
                    margin: "0.2rem 0",
                    lineHeight: 1.6,
                  }}
                >
                  {renderInline(item)}
                </li>
              ))}
            </ul>
          );
        if (el.type === "table") {
          const rows = el.lines.filter((l) => !l.match(/^\|[-\s|]+\|$/));
          const headers = rows[0]
            ?.split("|")
            .filter((c) => c.trim())
            .map((c) => c.trim());
          const body = rows.slice(1).map((r) =>
            r
              .split("|")
              .filter((c) => c.trim())
              .map((c) => c.trim()),
          );
          return (
            <div key={idx} style={{ overflowX: "auto", margin: "0.8rem 0" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: "0.88rem",
                }}
              >
                <thead>
                  <tr>
                    {headers?.map((h, i) => (
                      <th
                        key={i}
                        style={{
                          background: "rgba(168,218,220,0.15)",
                          color: "#a8dadc",
                          padding: "6px 10px",
                          textAlign: "left",
                          borderBottom: "1px solid rgba(168,218,220,0.3)",
                        }}
                      >
                        {renderInline(h)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {body.map((row, ri) => (
                    <tr
                      key={ri}
                      style={{
                        background:
                          ri % 2 === 0
                            ? "rgba(255,255,255,0.03)"
                            : "transparent",
                      }}
                    >
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          style={{
                            padding: "5px 10px",
                            borderBottom: "1px solid rgba(255,255,255,0.05)",
                            color: "#e0e0e0",
                          }}
                        >
                          {renderInline(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : null;
}

export default function PhysiologyApp() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [activeSection, setActiveSection] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedChapters, setExpandedChapters] = useState([0]); // array of expanded chapter indices

  const chapter = chapters[activeChapter];
  const section = chapter.sections[activeSection];

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        fontFamily: "'Georgia', serif",
        background: "#0d1117",
        color: "#e0e0e0",
        overflow: "hidden",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: sidebarOpen ? 260 : 0,
          minWidth: sidebarOpen ? 260 : 0,
          background: "#161b22",
          borderRight: "1px solid rgba(255,255,255,0.07)",
          overflowY: "auto",
          overflowX: "hidden",
          transition: "all 0.3s ease",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            padding: "16px 12px 8px",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <div
            style={{
              fontSize: "0.65rem",
              letterSpacing: 3,
              color: "#666",
              textTransform: "uppercase",
              marginBottom: 4,
            }}
          >
            MBBS Physiology
          </div>
          <div
            style={{ fontSize: "1rem", fontWeight: "bold", color: "#a8dadc" }}
          >
            Complete Guide
          </div>
        </div>
        {chapters.map((ch, ci) => (
          <div
            key={ch.id}
            style={{ marginBottom: expandedChapters.includes(ci) ? 0 : 0 }}
          >
            <div
              onClick={() => {
                setActiveChapter(ci);
                setActiveSection(0);
                setShowSummary(false);
                if (expandedChapters.includes(ci)) {
                  setExpandedChapters(expandedChapters.filter((i) => i !== ci));
                } else {
                  setExpandedChapters([...expandedChapters, ci]);
                }
              }}
              style={{
                padding: "10px 14px",
                cursor: "pointer",
                background:
                  activeChapter === ci
                    ? `linear-gradient(90deg, ${ch.color}22, transparent)`
                    : "transparent",
                borderLeft:
                  activeChapter === ci
                    ? `3px solid ${ch.color}`
                    : "3px solid transparent",
                transition: "all 0.2s",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", alignItems: "center" }}>
                <span style={{ fontSize: "0.85rem", marginRight: 8 }}>
                  {ch.icon}
                </span>
                <span
                  style={{
                    fontSize: "0.82rem",
                    color: activeChapter === ci ? ch.color : "#999",
                    fontWeight: activeChapter === ci ? "bold" : "normal",
                  }}
                >
                  {ch.title}
                </span>
              </div>
              <span
                style={{
                  fontSize: "0.7rem",
                  color: "#666",
                  transform: expandedChapters.includes(ci)
                    ? "rotate(90deg)"
                    : "rotate(0deg)",
                  transition: "transform 0.2s",
                }}
              >
                ▶
              </span>
            </div>
            {expandedChapters.includes(ci) && (
              <div
                style={{
                  background: "rgba(255,255,255,0.02)",
                  borderLeft: `1px solid ${ch.color}44`,
                  marginLeft: 14,
                  paddingLeft: 10,
                  transition: "all 0.3s ease-out",
                  maxHeight: expandedChapters.includes(ci) ? "500px" : "0",
                  overflow: "hidden",
                }}
              >
                {ch.sections.map((s, si) => (
                  <div
                    key={si}
                    onClick={() => {
                      setActiveSection(si);
                      setShowSummary(false);
                      if (!expandedChapters.includes(ci)) {
                        setExpandedChapters([...expandedChapters, ci]);
                      }
                    }}
                    style={{
                      padding: "6px 10px",
                      cursor: "pointer",
                      fontSize: "0.76rem",
                      color:
                        activeSection === si && !showSummary ? "#fff" : "#888",
                      background:
                        activeSection === si && !showSummary
                          ? `rgba(${hexToRgb(ch.color)}, 0.1)`
                          : "transparent",
                      borderRadius: 4,
                      margin: "2px 0",
                      borderLeft:
                        activeSection === si && !showSummary
                          ? `2px solid ${ch.color}`
                          : "2px solid transparent",
                      transition: "all 0.2s",
                    }}
                  >
                    {s.title}
                  </div>
                ))}
                <div
                  onClick={() => {
                    setShowSummary(true);
                    if (!expandedChapters.includes(ci)) {
                      setExpandedChapters([...expandedChapters, ci]);
                    }
                  }}
                  style={{
                    padding: "6px 10px",
                    cursor: "pointer",
                    fontSize: "0.76rem",
                    color: showSummary ? "#ffd166" : "#888",
                    background: showSummary
                      ? "rgba(255,209,102,0.08)"
                      : "transparent",
                    borderRadius: 4,
                    margin: "2px 0",
                    borderLeft: showSummary
                      ? "2px solid #ffd166"
                      : "2px solid transparent",
                    transition: "all 0.2s",
                  }}
                >
                  📋 Chapter Summary
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "12px 20px",
            background: "#161b22",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              background: "none",
              border: "none",
              color: "#666",
              cursor: "pointer",
              fontSize: "1.1rem",
              padding: 0,
            }}
          >
            ☰
          </button>
          <span style={{ fontSize: "1.4rem" }}>{chapter.icon}</span>
          <div>
            <div
              style={{
                fontSize: "0.65rem",
                color: "#666",
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              {chapter.title}
            </div>
            <div
              style={{
                fontSize: "1rem",
                fontWeight: "bold",
                color: chapter.color,
              }}
            >
              {showSummary ? "Chapter Summary" : section.title}
            </div>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
            {activeSection > 0 && !showSummary && (
              <button
                onClick={() => setActiveSection((s) => s - 1)}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#999",
                  padding: "5px 12px",
                  borderRadius: 6,
                  cursor: "pointer",
                  fontSize: "0.8rem",
                }}
              >
                ← Prev
              </button>
            )}
            {!showSummary && activeSection < chapter.sections.length - 1 && (
              <button
                onClick={() => setActiveSection((s) => s + 1)}
                style={{
                  background: chapter.color + "22",
                  border: `1px solid ${chapter.color}44`,
                  color: chapter.color,
                  padding: "5px 12px",
                  borderRadius: 6,
                  cursor: "pointer",
                  fontSize: "0.8rem",
                }}
              >
                Next →
              </button>
            )}
          </div>
        </div>

        {/* Content Area */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px" }}>
          {showSummary ? (
            <div>
              <div style={{ marginBottom: 20 }}>
                <div
                  style={{
                    fontSize: "1.1rem",
                    color: "#ffd166",
                    fontWeight: "bold",
                    marginBottom: 12,
                  }}
                >
                  ⭐ Key Points
                </div>
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 8 }}
                >
                  {chapter.summary.keyPoints.map((pt, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        gap: 10,
                        background: "rgba(255,255,255,0.03)",
                        padding: "8px 12px",
                        borderRadius: 6,
                        borderLeft: `3px solid ${chapter.color}`,
                      }}
                    >
                      <span
                        style={{
                          color: chapter.color,
                          fontWeight: "bold",
                          minWidth: 20,
                        }}
                      >
                        {i + 1}.
                      </span>
                      <span
                        style={{
                          color: "#e0e0e0",
                          fontSize: "0.88rem",
                          lineHeight: 1.6,
                        }}
                      >
                        {pt}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: "1.1rem",
                    color: "#ffd166",
                    fontWeight: "bold",
                    marginBottom: 12,
                  }}
                >
                  🔢 Important Numbers
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fill, minmax(200px, 1fr))",
                    gap: 10,
                  }}
                >
                  {chapter.summary.importantNumbers.map((num, i) => (
                    <div
                      key={i}
                      style={{
                        background: `${chapter.color}11`,
                        border: `1px solid ${chapter.color}33`,
                        borderRadius: 8,
                        padding: "10px 12px",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "0.72rem",
                          color: "#888",
                          marginBottom: 4,
                        }}
                      >
                        {num.label}
                      </div>
                      <div
                        style={{
                          fontSize: "1rem",
                          fontWeight: "bold",
                          color: chapter.color,
                        }}
                      >
                        {num.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div
                style={{
                  background: "#161b22",
                  borderRadius: 10,
                  padding: "16px 20px",
                  marginBottom: 16,
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <MarkdownRenderer text={section.content} />
              </div>
              {section.clinical && (
                <div
                  style={{
                    background: "rgba(230,57,70,0.08)",
                    border: "1px solid rgba(230,57,70,0.25)",
                    borderRadius: 10,
                    padding: "14px 18px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: "bold",
                      color: "#e63946",
                      marginBottom: 8,
                    }}
                  >
                    🏥 Clinical Correlations & Applied Aspects
                  </div>
                  <div
                    style={{
                      fontSize: "0.88rem",
                      lineHeight: 1.8,
                      color: "#e0e0e0",
                    }}
                  >
                    {section.clinical.split("\n").map((line, i) =>
                      line.trim() ? (
                        <p key={i} style={{ margin: "0.3rem 0" }}>
                          {renderInline(line)}
                        </p>
                      ) : null,
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Section Navigator */}
        {!showSummary && (
          <div
            style={{
              padding: "10px 20px",
              borderTop: "1px solid rgba(255,255,255,0.07)",
              display: "flex",
              gap: 6,
              overflowX: "auto",
            }}
          >
            {chapter.sections.map((s, si) => (
              <button
                key={si}
                onClick={() => {
                  setActiveSection(si);
                  setShowSummary(false);
                }}
                style={{
                  padding: "4px 10px",
                  borderRadius: 20,
                  border: "none",
                  cursor: "pointer",
                  fontSize: "0.72rem",
                  background:
                    activeSection === si
                      ? chapter.color
                      : "rgba(255,255,255,0.06)",
                  color: activeSection === si ? "#000" : "#666",
                  whiteSpace: "nowrap",
                  fontWeight: activeSection === si ? "bold" : "normal",
                }}
              >
                {s.title}
              </button>
            ))}
            <button
              onClick={() => setShowSummary(true)}
              style={{
                padding: "4px 10px",
                borderRadius: 20,
                border: "none",
                cursor: "pointer",
                fontSize: "0.72rem",
                background: showSummary ? "#ffd166" : "rgba(255,255,255,0.06)",
                color: showSummary ? "#000" : "#666",
                whiteSpace: "nowrap",
              }}
            >
              📋 Summary
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
