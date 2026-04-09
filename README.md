# AudioFlow Premium 

![Premium Music Experience](https://imgs.search.brave.com/aVBoIT-8ZgMzKzkUDpI7-FwU7qbZjxUpxaltv33fdPM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLmVi/YXlpbWcuY29tL3Ro/dW1icy9pbWFnZXMv/Zy9xUThBQWVTd2JP/Tm8tcmFjL3MtbDQw/MC53ZWJw)

**AudioFlow** es un reproductor de música moderno diseñado con una estética de **Glassmorphism** de alta gama, ofreciendo una experiencia visual fluida y minimalista.

## ✨ Características Principales

-  **Diseño Premium**: Interfaz basada en Glassmorphism con efectos de desenfoque y gradientes dinámicos en tonos púrpura.
-  **Vinilo Animado**: La carátula del álbum gira suavemente como un disco de vinilo cuando la música está sonando.
-  **Sistema de Cola (Queue)**: Añade canciones dinámicamente a tu cola de reproducción con un solo clic.
-  **Totalmente Responsivo**: Optimizado para dispositivos móviles y escritorio.
-  **Tecnología Moderna**: Construido con Vite, TypeScript y CSS puro (Vanilla).

##  Instalación y Uso

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Lhansqw/music.git
   cd music
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Ejecutar en desarrollo:**
   ```bash
   npm run dev
   ```

4. **Construir para producción:**
   ```bash
   npm run build
   ```

## 🛠 Estructura del Proyecto

- `src/main.ts`: Lógica central del reproductor y gestión de la cola.
- `src/data/songs.ts`: Catálogo de música y metadatos.
- `src/style.css`: Sistema de diseño y animaciones.
- `src/DoublyLinkedList.ts`: Estructura de datos para la gestión de la lista de reproducción.

##  Personalización

Para añadir más música, simplemente edita el archivo `src/data/songs.ts` siguiendo la estructura de la interfaz `SongMetadata`.

---
Creado con ❤️ para amantes de la música y el buen diseño.
