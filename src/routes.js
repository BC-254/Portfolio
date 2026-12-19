import { index, route } from '@react-router/dev/routes';

export default [
  index('routes/home.jsx'),
  route('about', 'routes/about.jsx'),
  route('sherialens', 'routes/sherialens.jsx'),
  route('actuarial', 'routes/actuarial.jsx'),
  route('api/groq', 'routes/api.groq.js'),
];

