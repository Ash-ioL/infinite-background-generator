import { BackgroundMode, ctx, getCtx, getParticleManager } from "./main.js";
import { ColorUtil, DrawUtil, MouseUtil, RandomUtil } from "./util.js";
import { getBackgroundColor, getColor, getPrimaryColor, getSecondaryColor } from "./input.js";
import Particle from "./components/Particle.js";
import ParticleManager from "./components/ParticleManager.js";
import { getPerlinGrid, drawMap, drawCaves, drawIslands, drawRawPerlinGrid } from "./algorithms/perlin.js";
import { RNG } from "./util.js";
import type { KeyboardEvents } from "./events.js";
import { setKeyboardEvents } from "./events.js";
import { requestFrame, type BrotVars } from "./algorithms/mandelbrot.js";
import { drawPoints, getPoints } from "./algorithms/poissonDiskSampling.js";
import { drawGrid, updateGridIfTime, initGrid } from "./algorithms/conways.js";
import { drawMaze, makeMaze, clearVisited, setMode, traverseIfTime, putInitPointer } from "./algorithms/maze.js";
import type { MazeBox } from "./components/MazeBox.js";
import { Icons } from "./components/Icons.js";

let numCircles: number = 50;

let backgroundManager = new ParticleManager(getCtx());

let perlinGrid: Array<Array<number>>;
let seed: number = Math.floor(Math.random() * 1000);
let mandelbrotVars: BrotVars = {
    center: [0, 0],
    stepSize: 0.05,
    zoom: 2.25,
    k: 50,
}
let bridsonPoints: Array<Array<number>> = [];
let maze: Array<Array<MazeBox>> = [];
let isTraversingMaze: boolean = false;

export function initBackground(ctx: CanvasRenderingContext2D, currentBackgroundMode: BackgroundMode) {
    backgroundManager.clearAll();
    Icons.clearControls();
    Icons.clearMetrics();

    if (currentBackgroundMode === BackgroundMode.RandomDots) {
        for (let i: number = 0; i < numCircles; i++) {
            for (let i: number = 0; i < numCircles; i++) {
                const coords = RandomUtil.windowPosition();
                let particle: Particle = new Particle(
                    ctx,
                    coords[0]!,
                    coords[1]!,
                    0,
                    0,
                    Math.floor(Math.random() * 10 + 5),
                    0,
                    false
                );
                backgroundManager.add(particle);
            }
        }
        Icons.addMetric("# Circles", () => backgroundManager.particleArray.length + "");
    } else if (currentBackgroundMode === BackgroundMode.Particles) {
        for (let i: number = 0; i < numCircles; i++) {
            const coords = RandomUtil.windowPosition();
            let particle: Particle = new Particle(
                ctx,
                coords[0]!,
                coords[1]!,
                RandomUtil.randInt(-10, 10),
                RandomUtil.randInt(-10, 10),
                Math.floor(Math.random() * 10 + 5),
                0,
                true
            );
            backgroundManager.add(particle);
            Icons.addMetric("# Circles", () => backgroundManager.particleArray.length + "");
        }
    } else if (currentBackgroundMode === BackgroundMode.RandomConstellations) {
        for (let i: number = 0; i < numCircles; i++) {
            const coords = RandomUtil.windowPosition();
            let particle: Particle = new Particle(
                ctx,
                coords[0]!,
                coords[1]!,
                RandomUtil.randInt(-10, 10),
                RandomUtil.randInt(-10, 10),
                Math.floor(Math.random() * 10 + 5),
                0,
                true
            );
            backgroundManager.add(particle);
        }
        Icons.addMetric("# Circles", () => backgroundManager.particleArray.length + "");
    } else if (currentBackgroundMode === BackgroundMode.ShimmeringStars) {
        for (let i: number = 0; i < numCircles; i++) {
            const coords = RandomUtil.windowPosition();
            let particle: Particle = new Particle(
                ctx,
                coords[0]!,
                coords[1]!,
                RandomUtil.randInt(-0.1, 0.1),
                RandomUtil.randInt(-0.1, 0.1),
                Math.floor(Math.random() * 3 + 2),
                0,
                true,
                RandomUtil.randInt(1, 5) / 100,
                Math.random() * Math.PI * 2
            );
            backgroundManager.add(particle);
        }
        Icons.addMetric("# Circles", () => backgroundManager.particleArray.length + "");
    } else if (currentBackgroundMode === BackgroundMode.ParticleCollisions) {
        for (let i: number = 0; i < numCircles; i++) {
            const coords = RandomUtil.windowPosition();
            let particle: Particle = new Particle(
                ctx, coords[0]!, coords[1]!, RandomUtil.randInt(-25, 25), RandomUtil.randInt(-25, 25), Math.floor(Math.random() * 5 + 15), 0, true
            );
            backgroundManager.add(particle);
        }
        Icons.addMetric("# Circles", () => backgroundManager.particleArray.length + "");
    } else if (currentBackgroundMode === BackgroundMode.BFSIslands) {
        seed = Math.floor(Math.random() * 1000);
        Icons.addMetric("Seed", () => seed + "");
    } else if (currentBackgroundMode === BackgroundMode.PerlinNoise) {
        seed = Math.floor(Math.random() * 1000);
        RNG.setSeed(seed);
        perlinGrid = getPerlinGrid(4);
        Icons.addMetric("Seed", () => seed + "");
        Icons.addMetric("Octaves", () => 4 + "");
        Icons.addControl(
            Icons.getControl(
                Icons.getR(),
                "Redraw"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getE(),
                "Increase Octaves"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getQ(),
                "Decrease Octaves"
            )
        )
        const newKeyboardEvents: KeyboardEvents = {
            keyHold(keys: Record<string, boolean | undefined>) {
            },
            keyDown(key) {
                if (key === "r") {
                    seed = Math.floor(Math.random() * 1000);
                    bridsonPoints = getPerlinGrid(4);
                }
            },
            keyUp(key) {
            }
        }
        setKeyboardEvents(newKeyboardEvents);
    } else if (currentBackgroundMode === BackgroundMode.CaveCarving) {
        seed = Math.floor(Math.random() * 1000);
        Icons.addMetric("Seed", () => seed + "");
        Icons.addControl(
            Icons.getControl(
                Icons.getR(),
                "Redraw"
            )
        )
        const newKeyboardEvents: KeyboardEvents = {
            keyHold(keys: Record<string, boolean | undefined>) {
            },
            keyDown(key) {
                if (key === "r") {
                    seed = Math.floor(Math.random() * 1000);
                }
            },
            keyUp(key) {
            }
        }
        setKeyboardEvents(newKeyboardEvents);
    } else if (currentBackgroundMode === BackgroundMode.Map) {
        seed = Math.floor(Math.random() * 1000);
        RNG.setSeed(seed);
        perlinGrid = getPerlinGrid(4);
        Icons.addMetric("Seed", () => seed + "");
        Icons.addControl(
            Icons.getControl(
                Icons.getR(),
                "Redraw"
            )
        )
        const newKeyboardEvents: KeyboardEvents = {
            keyHold(keys: Record<string, boolean | undefined>) {
            },
            keyDown(key) {
                if (key === "r") {
                    seed = Math.floor(Math.random() * 1000);
                    perlinGrid = getPerlinGrid(4);
                }
            },
            keyUp(key) {
            }
        }
        setKeyboardEvents(newKeyboardEvents);
    } else if (currentBackgroundMode === BackgroundMode.Mandelbrot) {
        const newKeyboardEvents: KeyboardEvents = {
            keyHold(keys: Record<string, boolean>) {
                if (keys["w"]) mandelbrotVars.center[1]! -= mandelbrotVars.stepSize * mandelbrotVars.zoom;
                if (keys["a"]) mandelbrotVars.center[0]! -= mandelbrotVars.stepSize * mandelbrotVars.zoom;
                if (keys["s"]) mandelbrotVars.center[1]! += mandelbrotVars.stepSize * mandelbrotVars.zoom;
                if (keys["d"]) mandelbrotVars.center[0]! += mandelbrotVars.stepSize * mandelbrotVars.zoom;
                if (keys["e"]) mandelbrotVars.zoom *= 0.97;
                if (keys["q"]) mandelbrotVars.zoom *= 1.03;
            },
            keyDown(key: string) {
                if (key === "r") {
                    mandelbrotVars.center[0] = 0;
                    mandelbrotVars.center[1] = 0;
                    mandelbrotVars.zoom = 1;
                }
            },
            keyUp(key: string) {
            }
        }
        setKeyboardEvents(
            newKeyboardEvents
        );
        Icons.addMetric("Zoom", () => mandelbrotVars.zoom + "");
        Icons.addMetric("X", () => mandelbrotVars.center[0] + "");
        Icons.addMetric("Y", () => mandelbrotVars.center[1] + "");
        Icons.addControl(
            Icons.getControl(
                Icons.getR(),
                "Redraw"
            )
        )
    } else if (currentBackgroundMode === BackgroundMode.Bridson) {
        seed = Math.floor(Math.random() * 1000);
        bridsonPoints = getPoints();
        Icons.addMetric("Seed", () => seed + "");
        Icons.addControl(
            Icons.getControl(
                Icons.getR(),
                "Redraw"
            )
        )
        const newKeyboardEvents: KeyboardEvents = {
            keyHold(keys: Record<string, boolean | undefined>) {
            },
            keyDown(key) {
                if (key === "r") {
                    seed = Math.floor(Math.random() * 1000);
                    bridsonPoints = getPoints();
                }
            },
            keyUp(key) {
            }
        }
        setKeyboardEvents(newKeyboardEvents);
    } else if (currentBackgroundMode === BackgroundMode.Conways) {
        seed = Math.floor(Math.random() * 1000);
        Icons.addMetric("Seed", () => seed + "");
        Icons.addControl(
            Icons.getControl(
                Icons.getR(),
                "Redraw"
            )
        )
        const newKeyboardEvents: KeyboardEvents = {
            keyHold(keys: Record<string, boolean | undefined>) {
            },
            keyDown(key) {
                if (key === "r") {
                    seed = Math.floor(Math.random() * 1000);
                    initGrid();
                }
            },
            keyUp(key) {
            }
        }
        setKeyboardEvents(newKeyboardEvents);
    } else if (currentBackgroundMode === BackgroundMode.Maze) {
        seed = Math.floor(Math.random() * 1000);
        makeMaze();
        const newKeyboardEvents: KeyboardEvents = {
            keyHold(keys: Record<string, boolean | undefined>) {
            },
            keyDown(key: string) {
                if (key === "b") {
                    clearVisited();
                    putInitPointer();
                    isTraversingMaze = true;
                    setMode("BFS");
                    console.log("BFS");
                } else if (key === "d") {
                    clearVisited();
                    putInitPointer();
                    isTraversingMaze = true;
                    setMode("DFS");
                    console.log("DFS");
                } else if (key === "1") {
                    clearVisited();
                    putInitPointer();
                    isTraversingMaze = true;
                    setMode("1-0");
                    console.log("1-0");
                } else if (key === "a") {
                    clearVisited();
                    putInitPointer();
                    isTraversingMaze = true;
                    setMode("A*");
                    console.log("A*");
                } else if (key === "r"){
                    if (isTraversingMaze === false) {
                        seed = Math.floor(Math.random() * 1000);
                        makeMaze();
                    }
                    isTraversingMaze = false;
                    console.log("Reset Pointers");
                }
            },
            keyUp(key: string) {
            },
        }
        setKeyboardEvents(
            newKeyboardEvents
        );
        Icons.addMetric("Seed", () => seed + "");
        Icons.addControl(
            Icons.getControl(
                Icons.getB(),
                "Sim BFS"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getD(),
                "Sim DFS"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.get1(),
                "Sim 1-0 BFS"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getA(),
                "Sim A*"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getR(),
                "Reset Sim (1) / Redraw (2)"
            )
        )
    }
}

export function drawBackground(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, currentBackgroundMode: BackgroundMode) {
    Icons.updateMetrics();
    if (currentBackgroundMode === BackgroundMode.Primary) {
        canvas.style.background = getPrimaryColor();
    } else if (currentBackgroundMode === BackgroundMode.Secondary) {
        canvas.style.background = getSecondaryColor();
    } else if (currentBackgroundMode == BackgroundMode.Checkerboard) {
        const size: number = 100;
        const width: number = window.innerWidth;
        const height: number = window.innerHeight;
        let outerToggle: boolean = false;
        for (let i: number = 0; i < height; i+=size) {
            let innerToggle: boolean = outerToggle ? false : true;
            for (let j: number = 0; j < width; j+=size) {
                if (innerToggle) ctx.fillStyle = getPrimaryColor();
                else ctx.fillStyle = getSecondaryColor();
                innerToggle = !innerToggle;
                ctx.fillRect(j, i, size, size);
            }
            outerToggle = !outerToggle;
        }
    } else if (currentBackgroundMode === BackgroundMode.RandomDots) {
        backgroundManager.drawAll(getPrimaryColor(), getSecondaryColor());
    } else if (currentBackgroundMode === BackgroundMode.Particles) {
        backgroundManager.drawAll(getPrimaryColor(), getSecondaryColor());
    } else if (currentBackgroundMode === BackgroundMode.RandomConstellations) {
        backgroundManager.drawAllLines(getSecondaryColor());
        backgroundManager.drawAll(getPrimaryColor());
    } else if (currentBackgroundMode === BackgroundMode.ShimmeringStars) {
        backgroundManager.drawAll(getPrimaryColor(), getSecondaryColor());
    } else if (currentBackgroundMode === BackgroundMode.ParticleCollisions) {
        backgroundManager.drawAll(getPrimaryColor(), getSecondaryColor(), true);
    } else if (currentBackgroundMode === BackgroundMode.BFSIslands) {
        RNG.setSeed(seed);
        drawIslands();
    } else if (currentBackgroundMode === BackgroundMode.PerlinNoise) {
        RNG.setSeed(seed);
        drawRawPerlinGrid(perlinGrid);
    } else if (currentBackgroundMode === BackgroundMode.CaveCarving) {
        RNG.setSeed(seed);
        drawCaves();
    } else if (currentBackgroundMode === BackgroundMode.Map) {
        drawMap(perlinGrid);
    } else if (currentBackgroundMode === BackgroundMode.Mandelbrot) {
        ctx.putImageData(requestFrame(mandelbrotVars), 0, 0);
    } else if (currentBackgroundMode === BackgroundMode.Bridson) {
        drawPoints(bridsonPoints, 1, getPrimaryColor());
    } else if (currentBackgroundMode === BackgroundMode.Conways) {
        updateGridIfTime();
        drawGrid(canvas, ctx, getPrimaryColor(), getSecondaryColor());
    } else if (currentBackgroundMode === BackgroundMode.Maze) {
        RNG.setSeed(seed);
        drawMaze(canvas, ctx, getPrimaryColor(), getSecondaryColor());
        if (isTraversingMaze) {
            if (traverseIfTime()) {
                isTraversingMaze = false;
            }
        }
        console.log(isTraversingMaze);
    }
}