# Lattice

Lattice is a custom-built procedural generation and algorithm visualization playground. These include mazes, procedural generation, Mandelbrot traversal, and much more. Dive in and explore!

**Deployed at:** [ash-iol.github.io/lattice/](https://ash-iol.github.io/lattice/)

## Desc

Hi! This project stems from my interest to learn to use a modern rendering tool like HTML Canvas. I'm developing this as checkpoints of mini projects and eventually build up to an advanced stunning infinite background generator that can export backgrounds and implemented in other projects.

NOTE: **SOME OF THE ALGORITHMS LIKE PERLIN NOISE ARE COMPUTATIONALLY HEAVY SO IT'S NORMAL IF IT TAKES A COUPLE SECONDS TO INTIALIZE**

## How To Test

Scroll down to versions section for different instructions for different checkpoints/weeks. 

## Tech Stack

- HTML
- CSS
- TypeScript

## Credit

- https://juliocacko.itch.io/free-input-prompts - controls icons

## Versions
### W1: "HTML Canvas Whiteboard"

**Demo Link:** [ash-iol.github.io/lattice/versions/w1](https://ash-iol.github.io/lattice/versions/w1)

**How to test:**

Simply open the website and mess around with the settings panel to the right. Try different configurations of cursor settings and background settings!

**What works:**

- You can select backgrounds
- You can select cursors
- Special events for different cursors (like when click, when held down, when scroll)
- (Scrolling with the flashlight lets you control its size)

**Examples:**

<img width="1440" height="671" alt="image" src="https://github.com/user-attachments/assets/ac4373b6-a2a3-4e50-9b2f-ee46b5c86411" />

### W2: "HTML Canvas Generative Art Experiment"

**Demo Link:** [ash-iol.github.io/lattice/versions/w2](https://ash-iol.github.io/lattice/versions/w2)

**How to test:**

Simply open the website and mess around with the settings panel to the right. Try different configurations of cursor settings and background settings!

**What works:**

- You can select backgrounds
- You can select cursors
- Special events for different cursors (like when click, when held down, when scroll)
- (Scrolling with the flashlight lets you control its size)

**New changes from previous week:**

- "Sticky Particle Collision" Background
- Better flashlight
- Cleaner UI
- Constellation Effects
- Better color customization

**Examples:**

<img width="1470" height="956" alt="image" src="https://github.com/user-attachments/assets/adbacdaa-25ef-4392-a9dd-9fb1a395742e" />

### W3: "Perlin Noise"

**Demo Link:** [ash-iol.github.io/lattice/versions/w3](https://ash-iol.github.io/lattice/versions/w3)

**Update overview:**

This update focuses on random generation and implements a from-scratch perlin noise algorithm.

**How to test:**

Simply open the website and mess around with the settings panel to the right. Try different configurations of cursor settings and background settings!

**What works:**

- You can select backgrounds
- You can select cursors
- Special events for different cursors (like when click, when held down, when scroll)
- (Scrolling with the flashlight lets you control its size)

**New changes from previous week:**

- BFS Island (A BFS floodfill algorithm with randomness)
- Caves (Another BFS that carves caves)
- Perlin Noise (A image of randomly generated perlin noise of octave 4)
- Map (A randomly generated map created using perlin noise).

**Examples:**

<img width="1470" height="956" alt="image" src="https://github.com/user-attachments/assets/616c478d-3e17-4cd4-a7ae-bf88515b2d32" />

### W4: "Algorithmic Generation Playground"

**Demo Link:** [ash-iol.github.io/lattice/versions/w4](https://ash-iol.github.io/lattice/versions/w4)

**Update overview:**

This update adds 3 new algorithms: the Mandelbrot set, Bridson's algorithm, and one I invented: Bridcident Algorithm

**How to test:**

Simply open the website and mess around with the settings panel to the right. Try different configurations of cursor settings and background settings! To test what this specific update adds: try the Mandelbrot Fractal, Brison's Algorthm, and Bridcident Algorthm backgrounds.

**What works:**

- You can select backgrounds
- You can select cursors
- Special events for different cursors (like when click, when held down, when scroll)
- (Scrolling with the flashlight lets you control its size)
- Mandelbrot set allows pannigng and zooming with wasdqe

**New changes from previous week:**

- Mandelbrot Fractal
- Bridson's Algorithm
- Bridcident Algorithm

**Examples:**

<img width="1466" height="920" alt="image" src="https://github.com/user-attachments/assets/fb7370ef-1834-4c7e-8bdc-148b0fbef2db" />

### W5: "Algorithmic Generation Playground 2"

**Demo Link:** [ash-iol.github.io/lattice/versions/w5](https://ash-iol.github.io/lattice/versions/w5)

**Update overview:**

This update cleans up some design, adds random perfect mazes with bfs and dfs search animations, and adds a conway's game of life randomly generated infinite simulation.

**How to test:**

Simply open the website and mess around with the settings panel to the right. Try different configurations of cursor settings and background settings! To test what this specific update adds: try the new cleaned up control panel in the right, try the conways game of life background, and try the maze background and press b to run BFS and press d to run DFS.

**What works:**

- You can select backgrounds
- You can select cursors
- Special events for different cursors (like when click, when held down, when scroll)
- (Scrolling with the flashlight lets you control its size)
- Mandelbrot set allows pannigng and zooming with wasdqe
- Responsive and clean control panel
- Maze allows bfs and dfs animations with b and d.

**New changes from previous week:**

- Clean and responsive control panel with search feature
- Conway's Game of Life simulation (runs automatically and resets when it hits a dead end)
- DFS perfect maze generation
- DFS and BFS search algorthm animations for the maze

**Examples:**

<img width="1470" height="918" alt="image" src="https://github.com/user-attachments/assets/4fd35f3a-39b0-4169-88ec-810ee79da583" />

### W6: "Algorithmic Generation Playground 3"

**Demo Link:** [ash-iol.github.io/lattice/versions/w6](https://ash-iol.github.io/lattice/versions/w6)

**Update overview:**

This update revamps the cursor selection system and moves it to a bar that can be dragged around the screen rather than a "cursor modes" in the side panel. Additionally, it improves Conway's Game of Life by displaying a much more elaborate and larger scale grid. And it also introduces 1-0 BFS and A* algorithms to the maze background.

**How to test:**

Simply open the website and mess around with the settings panel to the right, and the cursor options panel in the top left corner. Try different configurations of cursor settings and background settings! To test what this specific update adds: try dragging around and messing with the cursor bar, try the new expanded conway's game of life background, and try the "Perfect Maze" background, here are the controls: a = A*, b = BFS, d = DFS, 1 = 1-0 VFS, and r = reset. Sorry I didn't get a chance to add a instructions or controls inside the app this week but next week I'll do my best to add it.

**What works:**

- You can select backgrounds
- You can select cursors
- Special events for different cursors (like when click, when held down, when scroll)
- (Scrolling with the flashlight lets you control its size)
- Mandelbrot set allows pannigng and zooming with wasdqe
- Responsive and clean control panel
- Maze allows A*, BFS, DFS, and 1-0 BFS with a, b, d, 1.

**New changes from previous week:**

- Conways Game of Life Grid now fills up the entire screen and can get much larger rather than being restricted to an 8by8 square, it still uses blazing fast bitmasks to simulate it
- Added my own implementation of a MaxHeap data structure
- Designed all the assets used in the cursor bar
- Added a A* algorithm and a 1-0 BFS algorithm as additions to the maze background
- Made sure the cursor options bar can be fluidly dragged around the screen while staying in bounds when expanding
- Added a modern and responsive cursor options bar
- Fixed minor bugs with the flashlight size restrictions

**Examples:**

<img width="1466" height="906" alt="image" src="https://github.com/user-attachments/assets/e9843268-5ea6-4c91-a3f7-9d6edf37bf43" />

### W7: "Lattice (WIP)"

**Demo Link:** [ash-iol.github.io/lattice/versions/w6](https://ash-iol.github.io/lattice/versions/w7)

**Update overview:**

This update introduces a lot of customizability. It allows the user to manually set the seed. There's also a lot of control's and metrics displayed for each of the specific backgrounds. Explore to find out.

**How to test:**

Simply open the website and mess around with the settings panel to the right, and the cursor options panel in the top left corner. Try different configurations of cursor settings and background settings! To test what this specific update adds: explore each of the backgrounds and their telemetry and bindings.

**What works:**

- You can select backgrounds
- You can select cursors
- You can do each of the controls associated with each of the backgrounds - but there isn't much customizability or metrics for cursors yet.

**New changes from previous week:**

- Added telemetry and bindings sections to the right panel
- Redraw and seed functionalities are available wherever useful
- Conways game of life:
  - Resize Rows
  - restart
  - Copy seed
  - control speed
  - pause
  - manually select cells
  - copy/paste grid
  - clear grid
  - toggle auto reset
- Dots/Constelltions/Particles/etc..
  - control size
  - restart
- Perlin Noise / Map
  - Control octaves
- Set/Copy seed

**Examples:**

<img width="1463" height="794" alt="image" src="https://github.com/user-attachments/assets/89a011e7-4672-4945-80aa-d1c76f9a5675" />

