/* Method hints for every MCQ. They give steps and formulas, never the question's own answer.
   A hint is { f: [formulas], s: [steps] }. Matching is by topic, then by question wording. */
(function (G) {
'use strict';
const H = (f, s) => ({ f, s });

const FACT = H([], ['Read the question and note the exact thing asked (year, place, full form, number).',
  'Think of the answer before looking at the options.', 'Cross out options that belong to a different category or period.',
  'With −0.25 marking, guess only if you can rule out at least two options.']);

const BY_TOPIC = {
  'Seating arrangement': H(['"A sits k-th to the right of B": position of A = position of B + k'], ['Draw 7 blanks and number them from left to right.', 'Start with the clue that fixes a place (an extreme end) or links the most people.', 'Join linked clues into blocks, then slide each block into the blanks.', 'Reject any layout that breaks a "not a neighbour" clue.']),
  'Circular arrangement': H(['Facing the centre: left = clockwise, right = anticlockwise', 'Opposite seat = 4 places away (8 people)'], ['Draw a circle with 8 seats.', 'Fix one person anywhere; rotation does not matter.', 'Place clues that chain to that person first.', 'Use "not a neighbour" clues to remove the remaining cases.']),
  'Floor puzzle': H(['"Exactly n floors between" means the floor numbers differ by n + 1'], ['Make a table: floors 5 to 1, with columns for person and city.', 'Turn "immediately above" clues into fixed two-floor blocks.', 'Try each block position and apply the other clues.', 'Fill city exclusions last.']),
  'Number series': H(['Check: differences → second differences → ×n + k → squares or cubes'], ['Write the differences between neighbouring terms.', 'If they show no pattern, take the differences again.', 'If terms grow very fast, test multiplication plus a constant.', 'If differences jump up and down, look for two alternating rules.']),
  'Wrong number series': H(['Compare each term with the one before using one rule'], ['Write all the differences.', 'Find the rule that most neighbouring pairs follow.', 'The term where two neighbouring differences both break the rule is the suspect.']),
  'Coding-decoding': H(['Positions: A=1 … Z=26 (EJOTY = 5, 10, 15, 20, 25)', 'Opposite letter position = 27 − position'], ['Write the word and its code one below the other, with positions.', 'Find the shift for each letter; check odd and even places separately.', 'If there is no fixed shift, check whether the word is reversed.', 'Apply the rule and compare letter by letter.']),
  'Syllogism': H(['All A are B: A circle inside B', 'No A is B: circles apart', 'Some A are B: circles overlap'], ['Draw the smallest diagram that satisfies all statements.', 'A conclusion follows only if it holds in every possible diagram.', 'Try to draw a diagram that makes the conclusion false.', 'Never assume a link that no statement gives.']),
  'Inequality': H(['A > B ≥ C gives A > C', 'A ≥ B = C gives A ≥ C', 'A > B < C gives no relation between A and C'], ['Find the letter common to the two statements.', 'Trace the path between the two letters in the conclusion.', 'All signs on the path must point the same way.', 'One strict sign (> or <) on the path makes the result strict.']),
  'Coded blood relations': H(['Draw: male □, female ○, generations on separate levels'], ['Decode one symbol at a time from left to right.', 'Draw each link in a family tree.', 'Check the gender of the first person before naming the relation.']),
  'Direction sense': H(['Distance = √(east² + north²)', 'Right turn: N → E → S → W → N'], ['Start at a dot and note the direction after every turn.', 'Add north and subtract south.', 'Add east and subtract west.', 'Use the two net values to answer.']),
  'Data sufficiency': H([], ['Test statement I alone: does it leave exactly one value?', 'Forget I, then test statement II alone.', 'Combine them only if neither works alone.', 'List the possible values instead of guessing.']),
  'Quadratic comparison': H(['x² + bx + c = 0: find two factors of c that add to b, then reverse their signs', 'x = [−b ± √(b² − 4ac)] / 2a'], ['Solve for both roots of x.', 'Solve for both roots of y.', 'Compare every x with every y.', 'If some pairs give > and others <, no relationship can be established.']),
  'Ratio': H(['a : b means a = ax and b = bx for some x'], ['Write both quantities using x.', 'Apply the change (addition or removal).', 'Set up the new ratio and cross-multiply to find x.', 'Return the quantity the question asks for.']),
  'Ages': H(['After n years, every age increases by n'], ['Let the younger present age be x.', 'Write the other age in terms of x.', 'Form the equation for the future year.', 'Check whether the question wants present or future ages.']),
  'Average': H(['Average = total / count', 'Correct value = wrong value + change in average × count'], ['Find the change in the average.', 'Multiply it by the number of items to get the change in the total.', 'Apply that change to the old value.']),
  'Average and alligation': H(['Men : Women = (average − women\'s) : (men\'s − average)'], ['Note both group averages and the overall average.', 'Take the two differences crosswise to get the ratio.', 'Scale the ratio using the known count.']),
  'Time and work': H(['1 day\'s work = 1 / days', 'Time = remaining work / combined rate'], ['Take total work = LCM of the days.', 'Find each person\'s units per day.', 'Subtract the work already done.', 'Divide the rest by the rate of those still working.']),
  'Work and manpower': H(['M1 × D1 = M2 × D2'], ['Convert women into equivalent men using the "or" statement.', 'Add up the combined workforce.', 'Use M1D1 = M2D2.']),
  'Pipes and cisterns': H(['Part filled per minute = 1 / time', 'Left to fill = 1 − (part already filled)'], ['Find the part filled while both pipes are open.', 'Subtract it from 1.', 'Divide by the rate of the pipe still open.']),
  'Speed and distance': H(['Distance = speed × time', 'd = (S1 × S2 / (S1 − S2)) × time difference'], ['Convert minutes to hours.', 'Put both speeds into the formula.', 'Keep units in km and hours.']),
  'Trains': H(['Opposite directions: relative speed = S1 + S2', 'm/s × 18/5 = km/h', 'Time = total length of both trains / relative speed'], ['Add the two lengths.', 'Divide by the time to get relative speed in m/s.', 'Convert to km/h.', 'Subtract the known speed.']),
  'Boats and streams': H(['Downstream = b + s; upstream = b − s', 'Total time = d/(b+s) + d/(b−s)'], ['Find downstream and upstream speeds.', 'Form the time equation with distance d.', 'Solve for d.']),
  'Mixture': H(['Pure liquid left = V × (1 − x/V)ⁿ'], ['V is the volume, x the amount replaced, n the number of times.', 'Find 1 − x/V.', 'Raise it to the power n and multiply by V.']),
  'Mixture and alligation': H(['Cheaper : Dearer = (dearer price − mean) : (mean − cheaper price)'], ['Write the two prices and the mean price.', 'Subtract crosswise.', 'Reduce the ratio and keep the order the question asks.']),
  'Partnership': H(['Profit share ∝ capital × months'], ['Multiply each capital by the months it was invested.', 'Reduce to a ratio.', 'Divide the profit in that ratio.']),
  'Probability': H(['P = favourable / total', 'nC2 = n(n − 1) / 2'], ['Count all ways of drawing two.', 'Count favourable ways: one colour × the other.', 'Divide and simplify.']),
  'Permutation and combination': H(['n! arrangements of n different items', 'Items together: (units)! × (inside arrangements)!'], ['Tie the items that must stay together into one unit.', 'Arrange the units.', 'Multiply by the arrangements inside the unit.']),
  'Synonyms': H([], ['Decide whether the word is positive or negative.', 'Use it in a short sentence of your own.', 'Replace it with each option and keep the closest meaning.']),
  'Antonyms': H([], ['Recall the meaning first.', 'Watch out: one option is often a synonym.', 'Check prefixes such as un-, in-, dis-.']),
  'Idioms and phrases': H([], ['Do not read the idiom word for word.', 'Imagine a situation where people say it.', 'Reject options that are only the literal meaning.']),
  'One-word substitution': H(['Roots: omni = all, phil = love, mis = hate, -cide = killing, -logy = study'], ['Underline the key idea in the phrase.', 'Match it with a root, prefix or suffix.', 'Eliminate words with a different root meaning.']),
  'Spelling': H(['i before e, except after c (with exceptions)'], ['Say the word slowly in syllables.', 'Check double consonants.', 'Check endings such as -ance / -ence and -able / -ible.']),
  'Fill in the blanks': H([], ['Look at the word just before the blank; it may fix the preposition.', 'Check the tense from time words (since, by, before).', 'Check paired words: hardly … when, no sooner … than.']),
  'Error spotting': H([], ['Check subject–verb agreement first.', 'Check tense against time words.', 'Check prepositions, articles and uncountable nouns.', 'Check for repeated meaning and double comparatives.', '"No error" is possible.']),
  'Reading comprehension': H([], ['Read the question before rereading the passage.', 'Find the sentence that contains the key word.', 'Choose what the passage says, not what you believe.', 'For vocabulary, fit each option back into the sentence.'])
};

/* topics that need a different formula for different question wording: [pattern, hint] */
const BY_WORDING = {
  'Percentage': [
    [/before April/, H(['Original = final / [(1 + up%) × (1 − down%)]'], ['Write each change as a multiplier.', 'Multiply the two.', 'Divide the final stock by that product.'])],
    [/women/, H(['Men qualified = total qualified − women qualified'], ['Find total qualifiers.', 'Find the number of women, then the women who qualify.', 'Subtract.'])]],
  'Profit and loss': [
    [/marked price/, H(['SP = CP × (100 + profit%) / 100', 'MP = SP × 100 / (100 − discount%)'], ['Find the selling price from cost and profit.', 'Work back from selling price to marked price.'])],
    [/half/, H(['Net = profit on one half − loss on the other'], ['Find the cost of each half.', 'Work out profit on one and loss on the other.', 'Subtract.'])]],
  'Compound interest': [
    [/difference/, H(['CI − SI (2 years) = P × (r/100)²'], ['Put the difference and rate into the formula.', 'Solve for P.'])],
    [/./, H(['A = P(1 + r/100)ⁿ', 'CI = A − P'], ['Multiply by (1 + r/100) once for each year.', 'Subtract the principal.'])]],
  'Simple interest': [[/./, H(['SI = P × R × T / 100', 'Alligation: part1 : part2 = (r2 − average) : (average − r1)'], ['Find the average rate from total interest.', 'Take the rate differences crosswise.', 'Split the sum in that ratio.'])]],
  'Mensuration': [
    [/cylind/, H(['Curved surface area = 2πrh'], ['Use π = 22/7.', 'Substitute radius and height.'])],
    [/path/, H(['Path area = (l + 2w)(b + 2w) − l × b'], ['Find the outer length and breadth.', 'Subtract the inner area from the outer area.'])]],
  'Data interpretation': [
    [/ratio/i, H(['Amount = total × % / 100', 'Amount not = total − amount'], ['Calculate the two amounts asked, from the correct columns.', 'Keep the order as in the question.', 'Divide both by their HCF.'])],
    [/Overall/, H(['Overall % = (sum of amounts / sum of totals) × 100'], ['Find each amount from its percentage.', 'Add amounts and totals separately.', 'Do not average the percentages.'])],
    [/is what percent/, H(['Percent = (part / whole) × 100'], ['Find the "not" amount = total × (100 − %) / 100.', 'Divide by the total of the second item.', 'Multiply by 100.'])],
    [/average/i, H(['Average = sum / 5'], ['For each column find total × (100 − %) / 100.', 'Add the five values.', 'Divide by 5.'])],
    [/./, H(['Amount = total × % / 100'], ['Read the two columns asked.', 'Apply each percentage to its own total.', 'Add the results.'])]]
};

const FACT_TOPICS = ['Computer aptitude', 'Warehousing and food storage', 'Agriculture', 'Economy', 'Static GK', 'Current affairs'];
G.hintFor = q => {
  if (BY_WORDING[q.topic]) { const m = BY_WORDING[q.topic].find(([re]) => re.test(q.q)); if (m) return m[1]; }
  return BY_TOPIC[q.topic] || (FACT_TOPICS.includes(q.topic) ? FACT : null);
};
G.hintHtml = q => {
  const h = hintFor(q) || FACT;
  return `${h.f.length ? `<p><b>Formula / rule</b></p>${h.f.map(f => `<div class="formula">${esc(f)}</div>`).join('')}` : ''}<p><b>Steps</b></p><ol>${h.s.map(s => `<li>${esc(s)}</li>`).join('')}</ol>`;
};
})(globalThis);
