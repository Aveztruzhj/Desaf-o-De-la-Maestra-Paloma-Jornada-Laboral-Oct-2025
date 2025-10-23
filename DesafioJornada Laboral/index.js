import express from 'express';
import bodyParser from 'body-parser';

const app = express();
const port = 3000;

const videogameJSON = `[
  {
    "type": "mario",
    "nombre": "Super Mario Odyssey",
    "version": "1.3.0",
    "descripcion": "Una aventura de plataformas en 3D trotamundos.",
    "etiquetas": ["Plataformas", "Aventura", "Exclusivo de Switch"],
    "Personajes": [
      {
        "Nombre personaje": "Mario",
        "Herramientas": ["Cappy", "Trajes de captura", "Champiñón"],
        "Habilidades": ["Salto", "Lanzamiento de gorra", "Captura"]
      },
      {
        "Nombre personaje": "Peach",
        "Herramientas": ["Sombrilla", "Tiara"],
        "Habilidades": ["Gobernar"] 
      }
    ]
  },
  {
    "type": "zelda",
    "nombre": "The Legend of Zelda: Breath of the Wild",
    "version": "1.6.0",
    "descripcion": "mundo abierto de aventuras y exploración.",
    "etiquetas": ["Aventura", "Mundo Abierto", "RPG"],
    "Personajes": [
      {
        "Nombre personaje": "Link",
        "Herramientas": ["Espada Maestra", "Arco", "Tableta Sheikah", "Paravela"],
        "Habilidades": ["Escalar", "Cocinar", "Combate", "Uso de runas"]
      },
      {
        "Nombre personaje": "Zelda",
        "Herramientas": ["Tableta Sheikah "], 
        "Habilidades": ["No se xd", "GATO"]
      }
    ]
  },
  {
    "type": "godofwar",
    "nombre": "God of War Ragnarök",
    "version": "5.01",
    "descripcion": "Viaje de Kratos y Atreus a través de los Nueve Reinos.",
    "etiquetas": ["Acción", "Aventura", "Hack and Slash"],
    "Personajes": [
      {
        "Nombre personaje": "Kratos",
        "Herramientas": ["Hacha Leviatán", "Espadas del Caos", "Escudo"],
        "Habilidades": ["Furia Espartana", "Combate brutal", "Resolver puzzles"]
      },
      {
        "Nombre personaje": "Atreus",
        "Herramientas": ["Arco Garra", "Dagas"],
        "Habilidades": ["Disparar flechas", "Habilidades rúnicas", "Lingüística"]
      }
    ]
  }
]`;

const Videogames = JSON.parse(videogameJSON);


app.use(express.static("public"));
app.use(bodyParser.json());


app.get('/videogame/:type', (req, res) => {
  const tipoJuego = req.params.type.toLowerCase();

  const elegirJuego = Videogames.find(v => v.type.toLowerCase() === tipoJuego);

  res.json(elegirJuego || { error: "Videojuego no encontrado" });
});

app.listen(port, () => {
  console.log(`OLA YA PRENDIO ESTA COSA EN EL GATOPUERTO ${port}`);
});