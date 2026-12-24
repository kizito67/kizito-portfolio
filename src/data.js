// Edit your details here.
export const contact = ['[YOUR EMAIL]', '[YOUR GITHUB]', '[YOUR LINKEDIN]'];

// Put screenshots in /public (btbs.png, queueless.png) and add your website links.
export const projects = [
  {
    name: 'Beyond The Bus Stop', tag: 'Real-time transit navigation app · Backend Developer', image: '/btbs.png', url: 'https://btbs.tomisin.site',
    text: 'Beyond The Bus Stop helps commuters find their way on informal and formal public transport, including danfo, BRT, keke and taxis. Users search routes by origin and destination and see fare ranges based on commuter confirmations, with confidence scores showing how reliable and recent the information is. Commuters keep it current by confirming fares, filing reports and leaving reviews. It also supports safer travel through trusted contacts, live trip sharing, public share links, emergency information and nearby hospitals and police stations. Businesses can list themselves, pay for subscriptions and sponsored placements, and track their views. I worked on the backend as part of a team of about 20 people. It uses Socket.IO for live location updates, with Redis support for caching, rate limiting and running across multiple instances. Accounts are protected with email OTP verification and password reset, while Paystack handles subscription payments and users receive web push and in-app notifications. An admin dashboard lets administrators manage users, routes and businesses, send announcements and view analytics and audit logs. Background jobs take care of expiring subscriptions, stale trips, confidence updates and announcements.',
    stack: ['Node.js', 'Typescript', 'Express', 'MongoDB', 'Socket.IO', 'Redis']
  },
  {
    name: 'QueueLess Nigeria', tag: 'Queue management and appointment booking platform · Full-Stack Developer', image: '/queueless.png', url: 'https://queueless-ng.vercel.app',
    text: 'QueueLess Nigeria is a web app I built to cut the time people spend waiting in long queues. It serves customers, business owners, staff and administrators, each with role-based access to their own tools. Customers can search verified organisations and services, book an appointment for a chosen date and time and receive a digital queue ticket. They can check in on arrival, follow the queue live, see how many people are ahead and their estimated waiting time, and view or cancel their bookings. Business owners can register their organisation for verification, choose a subscription plan, manage services, staff and billing, and view business statistics. Staff have a dedicated queue console where they call the next customer, mark people as served, skip, recall or cancel appointments, and pause or resume the queue. Administrators review and verify organisations, suspend accounts where needed and monitor service demand. I built the frontend with React, secured accounts with JWT authentication and used Socket.IO so queue updates appear instantly without refreshing the page.',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Socket.IO', 'Helmet',]
  },
  {
    name: 'Root Stone Holdings', tag: 'Cattle catalogue and enquiry platform · Full-Stack Developer, Diastral Web Solutions', image: '/rsh.png', url: 'https://rhs-client.onrender.com/',
    text: `Root Stone Holdings is a web platform that presents the company's cattle in an online catalogue and gives interested buyers a simple way to make enquiries. Visitors can browse featured and available listings, view the details of each one and send an enquiry or contact message.

Administrators sign in to a protected dashboard where they can manage listings, photos and enquiries. The UI designs came from the UI/UX team.

I worked on both the frontend and backend. The frontend uses React, Vite and Tailwind CSS, while the backend uses Node.js, Express and MongoDB with session-based login, Cloudinary for photos, request validation and rate limiting.`,
    stack: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB','Cloudinary', 'Helmet',]
  },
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
  projects: 'beyond-the-bus-stop/\nqueueless-nigeria/\nRoot-Stone-Holdings',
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
export const experience = [
  {
    company: 'Diastral Web Solutions',
    role: 'Software Engineering Intern (Backend & Full-Stack)',
    period: 'Nov 2026 – Dec 2026',
    location: 'Remote (via Afriment)',
    description: [
      'Built and deployed a cattle catalogue and buyer enquiry platform for a livestock business client, featuring a public catalogue, admin dashboard and enquiry workflow.',

      'Developed a REST API with 25 endpoints using Node.js, Express and MongoDB, including session-based admin authentication, listing management, photo uploads and enquiry handling.',

      'Integrated Cloudinary for image storage and Nodemailer for email notifications on new enquiries.',

      'Secured the API with input validation, security headers, rate limiting and protected admin routes.',

      'Wrote 32 automated tests using Jest and Supertest.',

      'Built a responsive React and Tailwind CSS frontend from supplied UI/UX designs.',

      'Documented the API using Swagger and Postman, deployed the application to Render and prepared handover documentation.',

      'Merged 3 pull requests through GitHub code review.'
    ],
    technologies: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'MongoDB',
      'Cloudinary',
      'Nodemailer',
      'Jest',
      'Supertest'
    ],
    initials: 'D'
  },
  {
    company: 'AfriGlobe Shipping Lines',
    role: 'Office Assistant',
    period: '2016 – 2018',
    location: 'Lagos, Nigeria',
    description: [
      'Handled document processing, customer communication and data entry.',

      'Managed 10+ documents daily and supported office record organization.',

      'Handled approximately 5 customer interactions daily.',

      'Used Microsoft Word and Excel for documentation and data entry.'
    ],
    technologies: [
      'Microsoft Word',
      'Microsoft Excel',
      'Documentation',
      'Data Entry',
      'Customer Communication'
    ],
    initials: 'A'
  }
];