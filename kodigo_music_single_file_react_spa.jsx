import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';

// Tailwind CSS classes are used throughout. This file is meant as a single-file demo for the SPA.
// To use:
// 1) Create a React app (Vite recommended) and install dependencies:
//    npm create vite@latest kodigo-music --template react
//    cd kodigo-music
//    npm install
//    npm install react-router-dom react-hook-form
// 2) Add Tailwind to the project (official Tailwind docs) or replace classes with your CSS.
// 3) Replace src/App.jsx with this file and run `npm run dev` (Vite) or `npm start` (CRA).

// ===== Mock Data =====
const sampleTracks = [
  { id: '1', title: 'Aurora Beats', artist: 'Luz M.', duration: '3:12', src: '' },
  { id: '2', title: 'Noche en San Salvador', artist: 'Torogoz Band', duration: '4:03', src: '' },
  { id: '3', title: 'Código y Café', artist: 'DJ Kodigo', duration: '2:48', src: '' },
];

// ===== Mini audio player component (uses HTML5 audio) =====
function Player({ track }) {
  const [playing, setPlaying] = useState(false);
  const audioRef = React.useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      if (playing) audioRef.current.play();
      else audioRef.current.pause();
    }
  }, [playing, track]);

  useEffect(() => {
    // pause when track changes
    setPlaying(false);
  }, [track]);

  if (!track) return null;

  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-11/12 md:w-2/3 bg-white/90 backdrop-blur rounded-2xl shadow-lg p-3 flex items-center gap-4 z-50">
      <div className="flex-1">
        <div className="font-semibold">{track.title}</div>
        <div className="text-sm text-gray-600">{track.artist} • {track.duration}</div>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => setPlaying(p => !p)}
          className="px-4 py-2 rounded-full border"
        >
          {playing ? 'Pausa' : 'Reproducir'}
        </button>
      </div>
      {/* Hidden audio tag for demo; src empty: replace with actual file or stream URL to enable playback */}
      <audio ref={audioRef} src={track.src} />
    </div>
  );
}

// ===== Home / Discover page =====
function Home({ onSelectTrack }) {
  const [query, setQuery] = useState('');
  const filtered = sampleTracks.filter(t =>
    t.title.toLowerCase().includes(query.toLowerCase()) ||
    t.artist.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Kodigo Music</h1>
          <p className="text-sm text-gray-600">SPA demo inspirado en Spotify / Deezer / Apple Music</p>
        </div>
        <div className="flex gap-2">
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Buscar artista o canción"
            className="px-3 py-2 border rounded-md w-64"
          />
          <Link to="/browse" className="px-3 py-2 border rounded-md">Explorar</Link>
        </div>
      </header>

      <section className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {filtered.map(track => (
          <article key={track.id} className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition">
            <div className="h-36 bg-gradient-to-br from-indigo-400 to-pink-300 rounded-lg flex items-end p-3 text-white">
              <div>
                <div className="font-semibold">{track.title}</div>
                <div className="text-sm">{track.artist}</div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="text-sm text-gray-600">{track.duration}</div>
              <div className="flex gap-2">
                <button
                  onClick={() => onSelectTrack(track)}
                  className="px-3 py-1 rounded-full border"
                >
                  Reproducir
                </button>
                <Link to={`/track/${track.id}`} className="px-3 py-1 rounded-full border">Ver</Link>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

// ===== Browse page (route 2) =====
function Browse() {
  return (
    <div className="p-4 max-w-5xl mx-auto">
      <h2 className="text-2xl font-semibold">Explorar</h2>
      <p className="mt-2 text-gray-600">Sección de listas, géneros y recomendaciones (mock).</p>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl shadow">Top 50</div>
        <div className="bg-white p-4 rounded-xl shadow">Nuevos lanzamientos</div>
        <div className="bg-white p-4 rounded-xl shadow">Playlists</div>
      </div>
    </div>
  );
}

// ===== Track detail page (uses route param) =====
function TrackDetail({ onSelectTrack }) {
  const { id } = useParams();
  const track = sampleTracks.find(t => t.id === id) || null;
  const navigate = useNavigate();

  if (!track) return (
    <div className="p-4">Canción no encontrada. <button onClick={() => navigate(-1)} className="underline">Volver</button></div>
  );

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <div className="mb-4">
        <button onClick={() => navigate(-1)} className="text-sm underline">← Volver</button>
      </div>
      <div className="bg-white rounded-xl p-6 shadow">
        <h2 className="text-2xl font-bold">{track.title}</h2>
        <div className="text-sm text-gray-600">{track.artist}</div>
        <div className="mt-4">Duración: {track.duration}</div>
        <div className="mt-6 flex gap-2">
          <button onClick={() => onSelectTrack(track)} className="px-4 py-2 rounded-full border">Reproducir</button>
          <button className="px-4 py-2 rounded-full border">Agregar a favoritos</button>
        </div>
      </div>
    </div>
  );
}

// ===== Simple profile / signup form (validated with react-hook-form) =====
function SignUp() {
  const { register, handleSubmit, formState: { errors } } = useForm({ mode: 'onBlur' });
  const onSubmit = data => {
    // form validated. For this assignment we don't need to actually submit.
    alert('Formulario válido — datos listos para enviar (demo).\n' + JSON.stringify(data, null, 2));
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h2 className="text-2xl font-semibold">Crear cuenta</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-4 bg-white p-6 rounded-xl shadow space-y-4">
        <div>
          <label className="block text-sm font-medium">Nombre</label>
          <input {...register('name', { required: 'El nombre es requerido', minLength: { value: 2, message: 'Ingresa al menos 2 caracteres' } })} className="w-full px-3 py-2 border rounded-md" />
          {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Correo</label>
          <input {...register('email', { required: 'El correo es requerido', pattern: { value: /^[^@\s]+@[^@\s]+\.[^@\s]+$/, message: 'Correo inválido' } })} className="w-full px-3 py-2 border rounded-md" />
          {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Contraseña</label>
          <input type="password" {...register('password', { required: 'La contraseña es requerida', minLength: { value: 6, message: 'Min 6 caracteres' } })} className="w-full px-3 py-2 border rounded-md" />
          {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password.message}</p>}
        </div>

        <div>
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" {...register('terms', { required: 'Debes aceptar términos' })} />
            <span className="text-sm">Acepto los términos y condiciones</span>
          </label>
          {errors.terms && <p className="text-xs text-red-600 mt-1">{errors.terms.message}</p>}
        </div>

        <div className="flex justify-end">
          <button type="submit" className="px-4 py-2 rounded-full border">Crear</button>
        </div>
      </form>
    </div>
  );
}

// ===== Main App component (routes, layout, state) =====
export default function App() {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [favorites, setFavorites] = useState(() => []);

  function handleSelectTrack(track) {
    setCurrentTrack(track);
  }

  function toggleFavorite(trackId) {
    setFavorites(prev => prev.includes(trackId) ? prev.filter(id => id !== trackId) : [...prev, trackId]);
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900 pb-32">
        <nav className="bg-white/60 backdrop-blur sticky top-0 z-40">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link to="/" className="font-bold text-lg">Kodigo Music</Link>
            <div className="flex items-center gap-3">
              <Link to="/" className="hidden md:inline-block px-3 py-2 rounded-md">Inicio</Link>
              <Link to="/browse" className="px-3 py-2 rounded-md">Explorar</Link>
              <Link to="/signup" className="px-3 py-2 rounded-md">Crear cuenta</Link>
            </div>
          </div>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<Home onSelectTrack={handleSelectTrack} />} />
            <Route path="/browse" element={<Browse />} />
            <Route path="/track/:id" element={<TrackDetail onSelectTrack={handleSelectTrack} />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="*" element={<div className="p-4">Página no encontrada. <Link to="/">Volver al inicio</Link></div>} />
          </Routes>
        </main>

        {/* Player (global) */}
        <Player track={currentTrack} />

      </div>
    </BrowserRouter>
  );
}
