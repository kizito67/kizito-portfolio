// Edit your details here.
export const contact = ['[YOUR EMAIL]', '[YOUR GITHUB]', '[YOUR LINKEDIN]'];

// Put screenshots in /public (btbs.png, queueless.png) and add your website links.
export const projects = [
  { name: 'Beyond The Bus Stop', tag: 'Sole backend developer', image: '/btbs.png', url: '',
    text: 'Beyond The Bus Stop helps commuters find their way on informal and formal public transport, including danfo, BRT, keke and taxis. Users search routes by origin and destination and see fare ranges based on commuter confirmations, with confidence scores showing how reliable and recent the information is. Commuters keep it current by confirming fares, filing reports and leaving reviews. It also supports safer travel through trusted contacts, live trip sharing, public share links, emergency information and nearby hospitals and police stations. Businesses can list themselves, pay for subscriptions and sponsored placements, and track their views.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Socket.IO'] },
  { name: 'QueueLess Nigeria', tag: 'Web app', image: '/queueless.png', url: '',
    text: 'Queue management and booking.',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB'] },
];

export const skills = [
  ['React', 'Building reusable interfaces.'], ['Tailwind', 'Styling with utility classes.'],
  ['Node.js', 'Running JavaScript on the server.'], ['Express', 'Building APIs and routes.'],
  ['MongoDB', 'Storing document data.'], ['PostgreSQL', 'Storing relational data.'],
  ['Socket.IO', 'Sending live updates.'],
];

export const commands = {
  whoami: `I'm a Full-Stack Web Developer. I turn rough ideas into working web apps, and I care about what happens after the first click as much as how the screen looks. A slow page, a confusing form or a silent error is a problem I want to solve before a user ever meets it.

On the frontend, I build responsive, component-driven interfaces with React and Tailwind CSS. On the backend, I design APIs with Node.js and Express, model data in MongoDB and PostgreSQL, and power real-time features with Socket.IO. Working across the whole stack means I don't stop at "it works on my side." I follow a feature from the button to the database and back again.

I like clean, readable code that the next developer can understand without guessing. I ask questions early, break big problems into small ones and keep going until the root cause is clear.

That habit started before software. My degree in Agricultural Science (Soil Science Technology) trained me to dig beneath the surface, test my assumptions and let the evidence lead. The soil became a database, but the curiosity stayed.

When I'm not coding, you'll find me exploring new tools, sharpening my skills and looking for the next problem worth solving.

I'm based in Port Harcourt, Nigeria, and open to remote roles, freelance work and collaborations. Have something to build? Let's talk.`,
  projects: 'beyond-the-bus-stop/\nqueueless-nigeria/',
  experience: 'Add your job title — Company\nAdd your dates\nDescribe your responsibilities and impact',
  education: 'B.Agric Tech, Soil Science Technology\nFUT Owerri, 2018-2025',
  contact: contact.join('\n'),
};

export const steps = [
  ['Client', 'The interface sends the action', "await fetch('/api/bookings', {\n  method: 'POST',\n  body: JSON.stringify(booking)\n});"],
  ['API', 'Express handles it', "app.post('/api/bookings', async (req, res) => {\n  const data = validate(req.body);\n});"],
  ['Database', 'The record is saved', 'const saved = await Booking.create(data);'],
  ['Real-time', 'Everyone sees the update', "io.emit('booking:new', saved);\nres.status(201).json(saved);"],
];
