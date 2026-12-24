// Everything the sample survey shows. Change the product here, not in the page.
export const product = 'toothpaste';

export const features = [
  { name: 'Anti-cavity', about: 'Some toothpastes contain natural ingredients or sodium fluoride to strengthen tooth enamel and prevent cavities.', levels: ['Regular with Natural Ingredients', 'Extra with Fluoride'] },
  { name: 'Tartar protection', about: 'Plaque that is not brushed away hardens into tartar, which is difficult to clean and can irritate the gums. Tartar control toothpaste contains a chemical that prevents it from forming.', levels: ['No', 'Yes'] },
  { name: 'Sensitive teeth', about: 'Toothpastes for sensitive teeth contain a chemical that makes teeth less sensitive to hot, cold, or sweets.', levels: ['No', 'Yes'] },
  { name: 'Whitening', about: 'Whitening toothpastes contain abrasive materials that scrub away surface stains. The strength may differ.', levels: ['Regular', 'Extra Strength'] },
  { name: 'Brand', about: 'There are many brands of toothpaste, such as Arm & Hammer, Colgate, Crest, and Sensodyne.', levels: ['Arm & Hammer', 'Colgate', 'Crest', 'Sensodyne'] },
  { name: 'Price', about: 'The price of a standard 6 oz tube.', levels: ['$2', '$3', '$4', '$5'] },
];

// The choice design. Each visitor gets one group, in random order.
// Each option lists its level of every feature, in the order above.
const R = 'Regular with Natural Ingredients', F = 'Extra with Fluoride', X = 'Extra Strength', G = 'Regular';
export const groups = [
  [
    [[R, 'No', 'Yes', X, 'Sensodyne', '$4'], [F, 'Yes', 'No', G, 'Arm & Hammer', '$2']],
    [[R, 'Yes', 'No', G, 'Crest', '$5'], [R, 'No', 'No', G, 'Crest', '$2']],
    [[R, 'Yes', 'Yes', X, 'Crest', '$2'], [R, 'No', 'No', X, 'Arm & Hammer', '$5']],
    [[F, 'Yes', 'No', X, 'Sensodyne', '$5'], [F, 'No', 'No', G, 'Arm & Hammer', '$3']],
    [[F, 'Yes', 'Yes', G, 'Crest', '$5'], [R, 'Yes', 'No', G, 'Sensodyne', '$5']],
  ],
  [
    [[R, 'No', 'Yes', G, 'Sensodyne', '$5'], [R, 'Yes', 'Yes', X, 'Arm & Hammer', '$2']],
    [[F, 'Yes', 'Yes', X, 'Crest', '$3'], [R, 'No', 'No', G, 'Arm & Hammer', '$4']],
    [[F, 'No', 'No', G, 'Sensodyne', '$2'], [F, 'Yes', 'Yes', G, 'Arm & Hammer', '$4']],
    [[R, 'No', 'Yes', G, 'Sensodyne', '$4'], [R, 'Yes', 'No', X, 'Crest', '$3']],
    [[R, 'No', 'Yes', X, 'Arm & Hammer', '$4'], [R, 'Yes', 'No', G, 'Crest', '$3']],
  ],
];
export const habits = ['Toothpaste', 'Mouthwash', 'Floss'];
