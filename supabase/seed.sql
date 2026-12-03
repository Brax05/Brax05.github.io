-- Datos iniciales (mantener en sincronía con frontend/src/data/projects.ts)
-- Al hacer click en una viñeta se abre demo_url si existe; si no, repo_url.
delete from public.projects where slug in ('cotizapro', 'gas-sec', 'stars-remaining', 'naufragos');

insert into public.projects (slug, title, description, description_en, stack, repo_url, demo_url, sort_order) values
  ('gasify66', 'Gasify66',
   'Cálculo hidráulico y trazado a escala de redes interiores de gas en baja presión según el DS 66 (Chile): memoria de cálculo por tramo para GN y GLP, diagrama 2D interactivo, verificación de recintos, chat IA, informes con hash de integridad y pagos con Mercado Pago.',
   'Hydraulic sizing and to-scale layout of low-pressure indoor gas networks under Chile’s DS 66: per-section calculation for NG and LPG, interactive 2D diagram, room checks, AI chat, integrity-hashed reports and Mercado Pago payments.',
   array['Next.js','TypeScript','Supabase','Mercado Pago','LLM','Playwright'],
   null, 'https://gasify66.com', 1),  -- repo privado: sólo demo
  ('swarm-simulator', 'Simulador Multi-Agente',
   'Dinámicas de opinión con 15–30 agentes LLM autónomos, 100 % local en una GPU de 6 GB. Eventos, rumores y agentes títere en vivo, corrida gemela para medir el efecto causal e informe final.',
   'Opinion dynamics with 15–30 autonomous LLM agents, fully local on a 6 GB GPU. Live events, rumours and puppet agents, a twin run to measure causal effect, and a final report.',
   array['Python','FastAPI','React','TypeScript','Ollama'],
   'https://github.com/Brax05/swarm-simulator', null, 5),
  ('microverse', 'Microverse',
   'App educativa en Unity para explorar modelos biológicos en 3D y realidad aumentada, con modo offline y catálogo administrado desde un panel web en React + Supabase.',
   'Educational Unity app to explore biological models in 3D and AR, with offline mode and a catalogue managed from a React + Supabase web panel.',
   array['Unity','C#','AR','Supabase','React'],
   'https://github.com/Brax05/App-Microverse', 'https://play.google.com/store/apps/details?id=com.microverse.app', 2),
  ('cloe', 'Cloe',
   'Asistente de escritorio para Linux con personalidad: mascota flotante con chat en streaming, modo llamada por voz, visión de pantalla y una terminal segura con filtro de 3 niveles.',
   'Linux desktop assistant with a personality: a floating pet with streaming chat, real-time voice calls, screen vision and a 3-level filtered safe terminal.',
   array['Python','PyQt6','Ollama','Gemini','Whisper'],
   'https://github.com/Brax05/Cloe---Asistente-Personal-con-IA', null, 3),
  ('robot-x3', 'Robot ROSMASTER X3 Plus',
   'Pasantía: un LLM local (Llama 3.2 en Ollama) corriendo en una NVIDIA Jetson para el control e interacción del robot, con cámara de profundidad y panel web.',
   'Internship: a local LLM (Llama 3.2 on Ollama) running on an NVIDIA Jetson to control and interact with the robot, with a depth camera and a web panel.',
   array['ROS','Python','C++','Ollama','Jetson'],
   'https://github.com/Brax05/Pasantia-Robot-masterX3-plus', null, 6),
  ('carrera-uls', 'Web Ing. en Computación ULS',
   'Propuesta de sitio para la Escuela de Ingeniería en Computación de la Universidad de La Serena: noticias, estudiantes, malla curricular y contacto.',
   'Proposed site for the Computer Engineering school at Universidad de La Serena: news, students, curriculum and contact.',
   array['React','TypeScript','Tailwind','Supabase'],
   'https://github.com/Brax05/Propuesta-P-gina-Web-Carrera-Computaci-n', 'https://propuesta-de-pagina-web-carrera-de-eight.vercel.app/', 4),
  ('namisok', 'Namisok (AAC)',
   'App Android de comunicación aumentativa para personas con dificultades de habla: tablero de pictogramas, texto a voz y frases rápidas, 100 % offline.',
   'Android augmentative-communication app for people with speech difficulties: pictogram board, text-to-speech and quick phrases, fully offline.',
   array['Java','Android','TTS'],
   'https://github.com/Brax05/Aplicacion-de-Asistencia-Comunicativa-AAC-TTS-', null, 7)
on conflict (slug) do update set
  title = excluded.title, description = excluded.description, description_en = excluded.description_en,
  stack = excluded.stack, repo_url = excluded.repo_url, demo_url = excluded.demo_url, sort_order = excluded.sort_order;
