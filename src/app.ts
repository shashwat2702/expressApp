import express, { Application } from 'express';
import helloRoutes from './routes/helloRoutes';

const app: Application = express();

app.use(express.json());
app.use('/api', helloRoutes);

export default app;
