import { MouseUtil } from "./util.js";

let cursorContainer: HTMLDivElement = document.getElementById("cursor-options") as HTMLDivElement;
let icon: HTMLElement = document.getElementById("pencil-icon") as HTMLElement;
let isHeld: boolean = false;
let offset: number[] = [0, 0];


icon.addEventListener("pointerdown", () => {
    let rect = icon.getBoundingClientRect();
    isHeld = true;
    offset[0] = rect.left - MouseUtil.x()!;
    offset[1] = rect.top - MouseUtil.y()!;
});

window.addEventListener("pointerup", () => {
    isHeld = false;
});
window.addEventListener("pointerleave", () => {
    isHeld = false;
});
window.addEventListener("pointercancel", () => {
    isHeld = false;
});

function adjustPosition(x?: number, y?: number): [number, number] {
    let rect = cursorContainer.getBoundingClientRect();
    let width = rect.width;
    let height = rect.height;

    if (x === null || y === null) {
        x = rect.left;
        y = rect.top;
    }

    if (x! < 0) x = 0;
    if (x! > window.innerWidth - width) {
        x! = window.innerWidth - width;
    }
    if (y! < 0) y = 0;
    if (y! > window.innerHeight - height) {
        y = window.innerHeight - height;
    }

    return [x!, y!];
}

export function cursorMover() {
    if (isHeld) {
        let newX = MouseUtil.x()! + offset[0]!;
        let newY = MouseUtil.y()! + offset[1]!;
        [newX, newY] = adjustPosition(newX, newY);
        cursorContainer.style.left = `${newX}px`;
        cursorContainer.style.top = `${newY}px`;
    } else {
        let newX, newY;
        [newX, newY] = adjustPosition();
        cursorContainer.style.left = `${newX}px`;
        cursorContainer.style.top = `${newY}px`
    }
    console.log(isHeld);
}
