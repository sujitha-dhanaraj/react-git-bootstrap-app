const { createRoot } = require('react-dom/client');
const { App } = require('./app');

const root = createRoot(document.getElementById('root'));
root.render(<App />);
