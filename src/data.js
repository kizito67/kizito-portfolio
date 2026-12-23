// Edit your details here.
export const contact = ['[YOUR EMAIL]', '[YOUR GITHUB]', '[YOUR LINKEDIN]'];

// Put screenshots in /public (btbs.png, queueless.png) and add your website links.
export const projects = [
  { name: 'Beyond The Bus Stop', tag: 'Sole backend developer', image: '/btbs.png', url: '',
    text: 'Real-time transit navigation. I built the whole backend, within a team of about 20 people.' },
  { name: 'QueueLess Nigeria', tag: 'Web app', image: '/queueless.png', url: '',
    text: 'Queue management and booking.' },
];

export const skills = [
  ['React', 'Building reusable interfaces.'], ['Tailwind', 'Styling with utility classes.'],
  ['Node.js', 'Running JavaScript on the server.'], ['Express', 'Building APIs and routes.'],
  ['MongoDB', 'Storing document data.'], ['PostgreSQL', 'Storing relational data.'],
  ['Socket.IO', 'Sending live updates.'],
];

export const commands = {
  whoami: 'Chiagoziem Kizito, full-stack web developer\nPort Harcourt, Nigeria',
  projects: 'beyond-the-bus-stop/\nqueueless-nigeria/',
  education: 'B.Agric Tech, Soil Science Technology\nFUT Owerri, 2018-2025',
  contact: contact.join('\n'),
};

export const steps = [
  ['Client', 'The interface sends the action', "await fetch('/api/bookings', {\n  method: 'POST',\n  body: JSON.stringify(booking)\n});"],
  ['API', 'Express handles it', "app.post('/api/bookings', async (req, res) => {\n  const data = validate(req.body);\n});"],
  ['Database', 'The record is saved', 'const saved = await Booking.create(data);'],
  ['Real-time', 'Everyone sees the update', "io.emit('booking:new', saved);\nres.status(201).json(saved);"],
];
