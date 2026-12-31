import cfg from '../site.config.mjs';
export const updated = '2026-12-31';
export default [
  {
    path: '/guides/kitchen-cost/', crumb: 'Kitchen costs', img: 'kitchen-oxblood', alt: 'Illustration of an oxblood red kitchen with butter yellow walls',
    title: 'How Much Does a New Kitchen Cost in the UK?', h1: 'How much does a new kitchen cost?',
    desc: 'What UK kitchens cost to buy and fit, with published 2026 figures, where the money goes and the five choices that change the price most.',
    body: `<p class="lead">The units are only part of the bill. Fitting, worktops, appliances and the work behind the walls often add up to more than the cupboards themselves.</p>
<h2>What fitting costs</h2>
<p><a href="https://www.checkatrade.com/blog/cost-guides/kitchen-fitting-cost">Checkatrade’s 2026 guide</a> puts labour for an average family kitchen at £2,000 to £6,000, with £3,500 as the average. By size, it gives these mid-range labour figures:</p>
<div class="bars">${[['8 units', 2000], ['12 units', 3500], ['16 units', 5000]].map(([l, v]) => `<div><span>${l}</span><i style="width:${v / 50}%"></i><b>£${v.toLocaleString('en-GB')}</b></div>`).join('')}</div>
<h2>What units cost</h2>
<p><a href="https://www.which.co.uk/reviews/fitted-kitchens/article/kitchen-costs">Which? priced a 12-unit kitchen</a> at seven retailers in May 2025. The cabinets ranged from about £1,500 to £9,000, before worktops, appliances or fitting. It also found some retailers advertising discounts of 50% or more, so compare the final price and ignore the percentage.</p>
<h2>Five choices that move the price</h2>
<ol><li><b>Moving the sink or cooker.</b> New pipe and cable runs mean opening walls and floors.</li><li><b>The worktop.</b> Quartz costs several times more than laminate, and needs a separate visit to measure.</li><li><b>Drawers.</b> They cost more than cupboards but hold more that you can reach.</li><li><b>Appliances.</b> This is the easiest place to overspend and the easiest to upgrade later.</li><li><b>The state of the walls and floor.</b> Old tiles often bring the plaster off with them.</li></ol>
<h2>How to compare quotes</h2>
<p>Ask each company to list the same things: removal and skip, plumbing, electrics, plastering, tiling, flooring, decorating and VAT. A cheap quote is often a quote with something left out. Keep some money back for surprises behind the old units.</p>
<p>To see how these choices add up for your room, use the <a href="/cost-calculator/">cost calculator</a>.</p>`,
  },
  {
    path: '/guides/building-regulations/', crumb: 'Building regulations', img: 'bathroom-bottle', alt: 'Illustration of a bathroom with a bottle green bath and pink walls',
    title: 'Building Regulations for Kitchens & Bathrooms', h1: 'Do you need building regulations approval for a new kitchen or bathroom?',
    desc: 'When a new kitchen or bathroom in England needs building regulations approval: electrics, drainage, gas, structural walls and ventilation explained.',
    body: `<p class="lead">Swapping an old kitchen or bathroom for a new one in the same places usually needs no approval. Changing the drains, circuits or walls often does.</p>
<h2>Work that usually needs approval in England</h2>
<ul><li><b>New circuits.</b> Any complete new circuit counts, such as one for a cooker or an electric shower. So does a new consumer unit.</li><li><b>Changes to circuits near a bath or shower.</b> The space around them is classed as a special location.</li><li><b>New drain connections.</b> Moving a sink, shower or toilet can need approval if it means a new connection to the stack or an underground drain.</li><li><b>Gas.</b> New gas appliances and moved boilers are controlled, and the engineer must be Gas Safe registered.</li><li><b>Removing a load-bearing wall.</b> The new beam has to be designed and inspected.</li></ul>
<h2>Work that usually does not</h2>
<ul><li>Replacing units, worktops or a suite in the same positions.</li><li>Adding a socket to an existing kitchen circuit in England. It must still be done safely and tested. The rule is stricter in Wales.</li></ul>
<h2>Do not make ventilation worse</h2>
<p>New work must not leave the room less well ventilated than before. If an old extractor fan comes out, a suitable one needs to go back in, venting outside where possible.</p>
<h2>Who deals with it</h2>
<p>An electrician or gas engineer who belongs to a registered scheme can certify their own work and send you the certificate. Other work goes through building control. In ${cfg.town} that is run by Northumberland County Council, and private approvers can do it too. Keep every certificate, because a buyer’s solicitor will ask for them.</p>
<h2>Listed buildings and flats</h2>
<p>If your home is listed, you may need consent even for work inside. If you own a leasehold flat, check your lease before moving pipes or walls.</p>
<p class="small">Sources: <a href="https://www.labc.co.uk/news/when-does-replacement-kitchen-or-bathroom-need-building-regulations-approval">LABC</a> and the <a href="https://www.planningportal.co.uk/permission/common-projects/electrics/building-regulations/">Planning Portal</a>. This is general guidance. Your local building control team can confirm what applies to you.</p>`,
  },
  {
    path: '/guides/bath-shower-or-wet-room/', crumb: 'Bath, shower or wet room', img: 'wetroom-graphite', alt: 'Illustration of a walk-in shower with a glass screen and aqua tiles',
    title: 'Bath, Walk-in Shower or Wet Room: Which to Choose', h1: 'Bath, walk-in shower or wet room: which should you choose?',
    desc: 'Compare a bath, a walk-in shower and a wet room on space, cost, access and resale, with quick recommendations for families, en suites and later life.',
    body: `<p class="lead">Keep one bath if it is your only bathroom and you have young children. Choose a walk-in shower for most en suites. Choose a wet room when level access matters or the room is an awkward shape.</p>
<h2>How they compare</h2>
<div class="scroll" tabindex="0" role="region" aria-label="Comparison table"><table><thead><tr><td></td><th scope="col">Bath</th><th scope="col">Walk-in shower</th><th scope="col">Wet room</th></tr></thead><tbody>
<tr><th scope="row">Space</th><td>Usually 1.7 m by 0.7 m</td><td>From about 1.2 m by 0.8 m</td><td>Fits most shapes</td></tr>
<tr><th scope="row">Getting in</th><td>High step</td><td>Low step or none</td><td>Level</td></tr>
<tr><th scope="row">Waterproofing</th><td>Around the bath</td><td>Shower area</td><td>Whole floor and wet walls</td></tr>
<tr><th scope="row">Relative cost</th><td>Lowest</td><td>Middle</td><td>Highest</td></tr>
<tr><th scope="row">Suits</th><td>Families</td><td>En suites</td><td>Access and small rooms</td></tr></tbody></table></div>
<h2>What a wet room costs</h2>
<p><a href="https://www.myjobquote.co.uk/costs/wet-room-cost">MyJobQuote’s November 2026 guide</a> gives a typical range of £4,000 to £7,000, with work taking four to seven days. Changing the drains or strengthening the floor adds to that.</p>
<h2>Check the floor first</h2>
<p>Water has to run downhill to the drain. On a timber floor, the direction and depth of the joists decide where the drain can go. On concrete, someone may have to cut into the slab. Get this checked before you buy anything.</p>
<h2>Check the pressure too</h2>
<p>A large rain shower needs good flow. If your home has a hot water tank in the loft or an older combi boiler, ask what it can deliver before you choose the shower head.</p>
<p>See <a href="/wet-rooms/">how we build wet rooms</a>, or try a shower in place of the bath in the <a href="/colour-studio/">colour studio</a>.</p>`,
  },
];
