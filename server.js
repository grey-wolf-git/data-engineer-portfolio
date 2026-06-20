import express from 'express';
import path from 'path';
import fs from 'fs';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Enable JSON body parsing for saving data
app.use(express.json());

// Resolve __dirname since we are in ES Module scope
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Nodemailer Transporter (Gmail)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// --- API: Save Resume Data back to the source file ---
app.post('/api/save-resume', (req, res) => {
  const data = req.body;
  const filePath = path.join(__dirname, 'src', 'data', 'resumeData.ts');

  // Format the data as a TypeScript export
  const fileContent = `export const resumeData = ${JSON.stringify(data, null, 2)};\n`;

  fs.writeFile(filePath, fileContent, (err) => {
    if (err) {
      console.error('Error writing resume file:', err);
      return res.status(500).json({ error: 'Failed to save resume data' });
    }
    console.log('[DE.PIPE Server] Resume data committed to disk.');
    res.json({ success: true });
  });
});

// --- API: Save Contact Messages & Send Emails ---
app.post('/api/contact', (req, res) => {
  const message = {
    id: Date.now(),
    timestamp: new Date().toISOString(),
    ...req.body
  };

  const filePath = path.join(__dirname, 'messages.json');

  // Read existing messages or start with empty array
  let messages = [];
  if (fs.existsSync(filePath)) {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      messages = JSON.parse(content || '[]');
    } catch (e) {
      messages = [];
    }
  }

  messages.push(message);

  fs.writeFile(filePath, JSON.stringify(messages, null, 2), (err) => {
    if (err) {
      console.error('Error saving message:', err);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
    console.log(`[DE.PIPE Server] New message received from: ${message.email}`);

    // Send actual email (If credentials exist in .env)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: 'abhinavraj.scoe.eandtc@gmail.com', // Always sent to your inbox
        subject: `[DE.PIPE] New Lead: ${message.name} - ${message.topic}`,
        text: `
You received a new message from your portfolio contact form:

Name: ${message.name}
Email: ${message.email}
Topic: ${message.topic}

Message:
----------------------------------------
${message.message}
----------------------------------------
        `
      };

      transporter.sendMail(mailOptions, (mailErr, info) => {
        if (mailErr) {
          console.error('[Nodemailer Error] Failed to send email:', mailErr);
        } else {
          console.log('[DE.PIPE Server] Email transmitted successfully:', info.response);
        }
      });
    } else {
      console.log('[DE.PIPE Server] Email credentials not configured. Saved to messages.json fallback only.');
    }

    res.json({ success: true });
  });
});

// Serve compiled static files from the Vite "dist" build directory
app.use(express.static(path.join(__dirname, 'dist')));

// SPA Routing fallback - route any request to index.html to let React Router handle history state
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Bind port and listen
app.listen(PORT, () => {
  console.log(`[DE.PIPE Server] Operational and running on port ${PORT}`);
  console.log(`[DE.PIPE Server] Serving static files from: ${path.join(__dirname, 'dist')}`);
});
export default app;
