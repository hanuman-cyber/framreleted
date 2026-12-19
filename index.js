import express from 'express';
import mongoose from 'mongoose';
import crops from './routes/crops.js';

const app = express();
app.use(express.json());
app.use('/api/crops', crops);
app.use('/api', (req, res) => res.status(404).json({ error: 'Route not found' }));

// One place that turns errors into JSON: bad input = 400, anything else = 500
app.use((err, req, res, next) => {
  if (['ValidationError', 'CastError'].includes(err.name) || err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: err.message });
  }
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server' });
});

try {
  await mongoose.connect(process.env.MONGO_URI);
  app.listen(process.env.PORT || 5000, () => console.log('API running'));
} catch (err) {
  console.error('Could not connect to MongoDB:', err.message);
  process.exit(1);
}
