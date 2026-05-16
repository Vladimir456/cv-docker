import { useEffect, useState } from 'react';

function App() {
  const [cv, setCv] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:4000/cv')
      .then(res => res.json())
      .then(data => setCv(data))
      .catch(err => setError('No se pudo cargar la información'));
  }, []);

  if (error) return <div style={styles.error}>{error}</div>;
  if (!cv) return <div style={styles.loading}>Cargando CV...</div>;

  const { persona, formacion } = cv;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <img
            src={persona.foto}
            alt="Foto de perfil"
            style={styles.foto}
            onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=Vladimir+Huanca&size=200&background=0f3460&color=fff&bold=true'; }}
          />
          <div style={styles.info}>
            <h1 style={styles.nombre}>{persona.nombre} {persona.apellido}</h1>
            <p style={styles.profesion}>Ingeniero de Sistemas Informáticos</p>
            <p style={styles.ciudad}>📍 {persona.ciudad}</p>
          </div>
        </div>

        <div style={styles.seccion}>
          <h2 style={styles.tituloSeccion}>📚 Formación Académica</h2>
          <ul style={styles.lista}>
            {formacion.map((f) => (
              <li key={f.id} style={styles.item}>
                <strong style={styles.titulo}>{f.titulo}</strong>
                <span style={styles.institucion}>🏛️ {f.institucion}</span>
                <span style={styles.anio}>📅 {f.anio}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Segoe UI', sans-serif",
    padding: '20px'
  },
  card: {
    background: 'white',
    borderRadius: '16px',
    padding: '40px',
    maxWidth: '750px',
    width: '100%',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '30px',
    marginBottom: '40px',
    paddingBottom: '30px',
    borderBottom: '3px solid #0f3460'
  },
  foto: {
    width: '130px',
    height: '130px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '4px solid #0f3460',
    boxShadow: '0 4px 15px rgba(15,52,96,0.3)'
  },
  info: { flex: 1 },
  nombre: {
    margin: '0 0 6px 0',
    fontSize: '30px',
    color: '#1a1a2e',
    fontWeight: 'bold'
  },
  profesion: {
    margin: '0 0 8px 0',
    fontSize: '16px',
    color: '#0f3460',
    fontWeight: '600'
  },
  ciudad: {
    margin: 0,
    fontSize: '15px',
    color: '#666'
  },
  seccion: {},
  tituloSeccion: {
    fontSize: '22px',
    color: '#0f3460',
    marginBottom: '20px',
    paddingBottom: '10px',
    borderBottom: '2px solid #0f3460'
  },
  lista: {
    listStyle: 'none',
    padding: 0,
    margin: 0
  },
  item: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
    padding: '16px',
    marginBottom: '12px',
    background: '#f8f9fa',
    borderRadius: '10px',
    borderLeft: '4px solid #0f3460',
    transition: 'transform 0.2s'
  },
  titulo: {
    fontSize: '15px',
    color: '#1a1a2e'
  },
  institucion: {
    color: '#555',
    fontSize: '14px'
  },
  anio: {
    color: '#0f3460',
    fontSize: '13px',
    fontWeight: 'bold'
  },
  loading: {
    color: 'white',
    fontSize: '20px',
    textAlign: 'center',
    padding: '40px'
  },
  error: {
    color: '#ff6b6b',
    fontSize: '18px',
    textAlign: 'center',
    padding: '40px'
  }
};

export default App;