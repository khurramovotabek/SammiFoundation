// GLoabal Variables
const canvas = document.querySelector("canvas"),
    toolBtns = document.querySelectorAll(".tool");
fillColor = document.querySelector("#fill-color");
sizeSlider = document.querySelector("#size-slider");
colorBtns = document.querySelectorAll(".colors .option");
colorPicker = document.querySelector("#color-picker");
clearCanvasBtn = document.querySelector(".clear-canvas");
saveImageBtn = document.querySelector(".save-image");

// variable with default value
let ctx = canvas.getContext("2d"),
    isDrawing = false,
    brushWidth = 5,
    selectedTool = "brush",
    selectedColor = "#000",
    prevMauseX,
    prevMauseY,
    snapshot;

// set canvas background
const setCanvasBackground = () => {
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = selectedColor;
};
// set canvas width and height
window.addEventListener("load", () => {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    setCanvasBackground();
});

// start drawing
const startDraw = (e) => {
    isDrawing = true;
    prevMauseX = e.offsetX;
    prevMauseY = e.offsetY;
    ctx.beginPath();
    ctx.lineWidth = brushWidth;
    ctx.strokeStyle = selectedColor;
    ctx.fillStyle = selectedColor;
    snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
    console.log(snapshot);
};

// draw rectangle
const drawRectangle = (e) => {
    fillColor.checked
        ? ctx.fillRect(
              e.offsetX,
              e.offsetY,
              prevMauseX - e.offsetX,
              prevMauseY - e.offsetY,
          )
        : ctx.strokeRect(
              e.offsetX,
              e.offsetY,
              prevMauseX - e.offsetX,
              prevMauseY - e.offsetY,
          );
    // if (!fillColor.checked) {
    //     returnctx.strokeRect(
    //         e.offsetX,
    //         e.offsetY,
    //         prevMauseX - e.offsetX,
    //         prevMauseY - e.offsetY,
    //     );
    // }
    // ctx.fillRect(
    //     e.offsetX,
    //     e.offsetY,
    //     prevMauseX - e.offsetX,
    //     prevMauseY - e.offsetY,
    // );
};

// Draw Circle
const drawCircle = (e) => {
    ctx.beginPath();
    const radius = Math.sqrt(
        Math.pow(prevMauseX - e.offsetX, 2) +
            Math.pow(prevMauseY - e.offsetY, 2),
    );
    ctx.arc(prevMauseX, prevMauseY, radius, 0, 2 * Math.PI);
    fillColor.checked ? ctx.fill() : ctx.stroke();
};

// Draw Triangle

const drawTriangle = (e) => {
    ctx.beginPath();
    ctx.moveTo(prevMauseX, prevMauseY);
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.lineTo(prevMauseX * 2 - e.offsetX, e.offsetY);
    ctx.closePath();
    fillColor.checked ? ctx.fill() : ctx.stroke();
};
// drawingDraw circle
const drawing = (e) => {
    if (!isDrawing) return;
    ctx.putImageData(snapshot, 0, 0);

    switch (selectedTool) {
        case "brush":
            ctx.lineTo(e.offsetX, e.offsetY);
            ctx.stroke();
            break;
        case "rectangle":
            drawRectangle(e);
            break;
        case "circle":
            drawCircle(e);
            break;
        case "triangle":
            drawTriangle(e);
            break;
        case "eraser":
            ctx.strokeStyle = "#fff";
            ctx.lineTo(e.offsetX, e.offsetY);
            ctx.stroke();
            break;
        default:
            break;
    }
};

// tools btn and set to variables selected tool
toolBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        document.querySelector(".options .active").classList.remove("active");
        btn.classList.add("active");
        selectedTool = btn.id;
    });
});

// change font size

sizeSlider.addEventListener("change", () => (brushWidth = sizeSlider.value));

// set color to shapes
colorBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        document
            .querySelector(".options .selected")
            .classList.remove("selected");
        btn.classList.add("selected");

        const bgColor = window
            .getComputedStyle(btn)
            .getPropertyValue("background-color");
        selectedColor = bgColor;
    });
});

// set color from color picker
colorPicker.addEventListener("change", () => {
    colorPicker.parentElement.style.background = colorPicker.value;
    colorPicker.parentElement.click();
});

// clear canvas button
clearCanvasBtn.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setCanvasBackground;
});

// save like image our paint
saveImageBtn.addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = `welicodev-paint${Date.now()}.jpg`;
    link.href = canvas.toDataURL();
    link.click();
});
// stop drawing
const stopDraw = () => {
    isDrawing = false;
};

canvas.addEventListener("mousedown", startDraw);
canvas.addEventListener("mousemove", drawing);
canvas.addEventListener("mouseup", stopDraw);
