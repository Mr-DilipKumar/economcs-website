// Snapshot existing practice questions into decks aligned to the supplied third edition.
// Run with: node scripts/build-flashcard-seeds.cjs
const fs = require('node:fs');
const ts = require('typescript');
const syllabus = JSON.parse(fs.readFileSync('src/data/flashcards/syllabus.json', 'utf8').replace(/^\uFEFF/, ''));
const topics = fs.readdirSync('src/data/topics').flatMap(file => {
  const module = { exports: {} };
  const code = ts.transpileModule(fs.readFileSync(`src/data/topics/${file}`, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  new Function('exports', 'require', 'module', code)(module.exports, require, module);
  return Object.values(module.exports).flat();
});
// Older chapter numbers differ from the user's third edition. Map by identity.
const mapping = {
  '1': ['consumer-theory-behaviour','consumer-theory-slutsky-decomposition',null,'choice-under-uncertainty','expenditure-function-duality','production-costs-returns','isoquants-mrts-producer-equilibrium','market-structures-monopoly-dwl','game-theory-nash-equilibrium','general-equilibrium-welfare','market-failure-asymmetric-information','coase-theorem-pigouvian-taxes'],
  '4': ['sets-relations-functions',null,null,null,null,null,'single-variable-calculus','constrained-optimization-lagrange','integration-economics','difference-equations','differential-equations','matrix-algebra-linear-programming','system-of-linear-equations','linear-programming','permutations-and-combinations','mathematical-probability'],
  '5': ['overview-colonial-economy','colonial-macro-trends','colonial-agriculture-famines','colonial-railways-industry-deindustrialisation','imperial-context-drain-fiscal-policy',null,'reforms-1991-agriculture-industry','indian-economy-planning-overview','industrial-policy-mrtp-competition-ibc','agriculture-since-independence-green-revolution-msp','land-reforms-farm-size-credit-kcc','poverty-rural-development-mgnrega','population-demographics-dividend','government-schemes-upi-pli-gst','financial-regulatory-institutions-committees',null],
  '6': ['public-goods-taxation','club-goods-common-pool-resources','taxation-incidence-dwl-optimal-tax','frbm-act-fiscal-deficit-targets','finance-commissions-tax-devolution',null],
};
const additions = {
  '1.1': [
    ['What does the marginal rate of substitution (MRS) measure?', 'The amount of good $Y$ a consumer is willing to give up for one more unit of $X$ while holding utility constant. For differentiable utility with positive marginal utilities, $MRS_{XY}=MU_X/MU_Y$. The indifference-curve slope is $-MRS_{XY}$.'],
    ['What does the Weak Axiom of Revealed Preference (WARP) rule out?', 'If bundle $A$ is chosen when $B$ is affordable, a later choice of $B$ must not occur when $A$ is strictly cheaper than $B$. Such a reversal contradicts consistent revealed preference.'],
  ],
  '1.3': [
    ['How is point price elasticity of demand calculated?', '$E_d=(dQ/dP)(P/Q)$. Use its absolute value to classify demand: above 1 is elastic, below 1 is inelastic, and 1 is unit elastic.'],
    ['What happens to total revenue after a price rise along an elastic demand curve?', 'Total revenue falls: the percentage fall in quantity exceeds the percentage rise in price. With inelastic demand, total revenue rises.'],
  ],
  '4.2': [
    ['What is the difference between a necessary and a sufficient condition?', 'If $A$ implies $B$, then $A$ is sufficient for $B$, and $B$ is necessary for $A$. Neither implication automatically runs in reverse.'],
    ['How does the discriminant classify roots of a real quadratic?', 'For $ax^2+bx+c=0$ with $a\\ne0$, $D=b^2-4ac$. If $D>0$, two distinct real roots; if $D=0$, a repeated real root; if $D<0$, two nonreal complex conjugate roots.'],
  ],
  '4.3': [
    ['When does a function have an inverse on its image?', 'When it is one-to-one: distinct inputs give distinct outputs. Strict monotonicity on an interval is a sufficient condition.'],
    ['State the product and power rules for logarithms.', 'For $x,y>0$, $\\ln(xy)=\\ln x+\\ln y$ and $\\ln(x^a)=a\\ln x$. The domain of the real logarithm contains only positive arguments.'],
  ],
  '4.4': [
    ['What is the second-order Taylor approximation of f near a?', '$f(x)\\approx f(a)+f\'(a)(x-a)+\\frac{1}{2}f\'\'(a)(x-a)^2$. The error depends on higher derivatives and the distance from $a$.'],
    ['State the binomial theorem for a nonnegative integer n.', '$(x+y)^n=\\sum_{k=0}^{n}\\binom{n}{k}x^{n-k}y^k$, where $\\binom{n}{k}=n!/[k!(n-k)!]$.'],
  ],
  '4.5': [
    ['What makes a set convex?', 'Every line segment between any two points of the set remains inside it: $\\lambda x+(1-\\lambda)y$ belongs to the set for all $\\lambda\\in[0,1]$.'],
    ['What is the difference between concavity and quasiconcavity?', 'Concavity requires $f(\\lambda x+(1-\\lambda)y)\\ge\\lambda f(x)+(1-\\lambda)f(y)$. Quasiconcavity only requires this value to be at least $\\min\\{f(x),f(y)\\}$. Concavity implies quasiconcavity.'],
  ],
  '4.6': [
    ['What is a homogeneous function of degree k?', 'A function satisfying $f(tx)=t^k f(x)$ for positive $t$. For a production function, $k=1$ gives constant returns to scale, $k>1$ increasing, and $k<1$ decreasing.'],
    ['State Euler\'s theorem for a differentiable homogeneous function.', 'If $f$ is homogeneous of degree $k$, then $\\sum_i x_i\\partial f/\\partial x_i=kf(x)$. With degree one and marginal-product factor payments, total output is exhausted.'],
  ],
  '5.6': [
    ['Which Indian thinker is associated with the drain of wealth theory?', 'Dadabhai Naoroji argued that transfers such as Home Charges and remittances drained income from colonial India without an equivalent return.'],
    ['Which economic issue connected the Dandi March to colonial policy?', 'The 1930 Dandi March challenged the colonial salt monopoly and salt tax. Gandhi used a widely consumed necessity to mobilise resistance.'],
  ],
  '5.16': [
    ['How should Budget Estimates, Revised Estimates and Actuals be compared?', 'BE are initial plans; RE update expectations during the financial year; Actuals record realised outcomes. Keep the financial year, units and estimate category explicit when comparing figures.'],
    ['How do you calculate an expenditure-to-GDP ratio and its change?', 'Divide expenditure by nominal GDP for the same period and multiply by 100. A rise from 3% to 4% is 1 percentage point, but a 33.3% proportional increase.'],
  ],
  '6.6': [
    ['What are Musgrave\'s three functions of public finance?', 'Allocation: address public goods and market failures. Distribution: adjust income and wealth distribution. Stabilisation: support employment and price stability.'],
    ['How do automatic stabilisers differ from discretionary fiscal policy?', 'Automatic stabilisers change taxes or transfers as income and employment change without a new policy decision. Discretionary policy requires an active decision to alter spending, taxes or transfers.'],
  ],
};
const cards = syllabus.flatMap(topic => {
  const [subject, number] = topic.code.split('.');
  if (additions[topic.code]) return additions[topic.code].map(([front,back], i) => ({ id:`seed-${topic.code}-${i+1}`, topicCode:topic.code, front, back }));
  const source = mapping[subject] ? topics.find(t => t.id === mapping[subject][Number(number)-1]) : topics.find(t => t.syllabusCode === topic.code);
  if (!source) throw Error(`Missing topic ${topic.code}`);
  const questions = [...source.quiz.filter(q=>q.questionType==='mcq'), ...source.quiz.filter(q=>q.questionType!=='mcq' && q.questionType!=='match-following')].slice(0,2);
  if (questions.length<2) throw Error(`Too few cards ${topic.code}`);
  return questions.map((q,i) => ({
    id:`seed-${topic.code}-${i+1}`, topicCode:topic.code,
    front:[q.prompt, q.assertion && `Assertion: ${q.assertion}`, q.reason && `Reason: ${q.reason}`, q.statement1 && `Statement I: ${q.statement1}`, q.statement2 && `Statement II: ${q.statement2}`, q.options.map((o,j)=>`${String.fromCharCode(65+j)}. ${o}`).join('\n\n')].filter(Boolean).join('\n\n'),
    back:`**${String.fromCharCode(65+q.correctIndex)}. ${q.options[q.correctIndex]}**\n\n${q.explanation}`,
  }));
});
fs.writeFileSync('src/data/flashcards/seeds.json',JSON.stringify(cards,null,2)+'\n');
console.log(`${cards.length} starter cards across ${syllabus.length} topics.`);
