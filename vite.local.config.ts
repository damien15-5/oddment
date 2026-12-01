import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({plugins:[react()],root:'src/client',server:{host:'0.0.0.0',port:5173,proxy:{'/api':'http://localhost:3001'}},define:{'import.meta.env.VITE_LOCAL':JSON.stringify('true')}});
