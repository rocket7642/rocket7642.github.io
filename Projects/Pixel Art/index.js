var canvas = document.getElementById('pixelCanvas');
var ctx = canvas.getContext('2d');

canvas.width = window.innerWidth/2;
canvas.height = window.innerHeight/2;

canvas.width = 800;
canvas.height = 800;

// var pixels = []; // [x*y]
// var pixels = [[]]; // [x][y]

var pixels = [
    [1, 1, 1, 1, 3, 1, 3, 1, 3, 2, 1, 1, 1, 1, 3, 1],
    [1, 2, 4, 2, 2, 6, 1, 1, 3, 5, 5, 3, 2, 1, 1, 1],
    [4, 6, 5, 3, 3, 6, 1, 6, 4, 4, 5, 5, 6, 3, 2, 6],
    [6,10, 6, 6, 2, 6, 6, 6, 1, 6, 2, 6, 7, 6, 6, 7],
    [8, 7, 8, 9, 6, 8, 7, 7, 6, 6, 6,10, 7, 8, 6, 7],
    [7, 6, 8, 8, 7, 8, 6, 6, 6, 7, 7, 6, 7, 7, 7, 9],
    [9, 7, 7, 7,10, 7, 7, 9, 9, 7, 9, 9, 7, 8, 7, 8],
    [7, 7, 9, 9, 8, 8, 7, 7, 8, 6, 8, 8, 7, 7, 8, 8],
    [8, 7, 7, 8, 7, 8, 7, 6, 7, 8, 8, 7, 7, 7, 6, 7],
    [7, 8, 6, 7, 7, 6, 6, 7, 7, 7, 7, 7, 9, 9, 7, 8],
    [7, 8, 7, 9, 9, 7, 9, 8, 6, 9, 9, 6, 8, 8,10, 7],
    [8, 7, 7, 8, 8, 9, 7, 8,10, 8, 8, 7, 6, 8, 7, 6],
    [7, 6, 8, 7, 8, 8, 9, 7, 7, 7, 7, 7, 7, 7, 9, 9],
    [7, 8, 7, 7, 6, 7, 8, 8, 7, 6, 9, 6, 7, 9, 8, 8],
    [8, 7, 6, 9, 7, 6, 7, 6, 9, 9, 7, 8, 7, 7, 8, 8],
    [8, 7, 9, 8, 8, 7,10, 7, 8, 8, 7, 7, 8, 8, 7, 6],
]

// 0 = white
// 1 = #73b549
// 2 = #65a73b
// 3 = #5ea034
// 4 = #90c261
// 5 = #9acc6b
// 6 = #593f28
// 7 = #79563a
// 8 = #956d4a
// 9 = #b7865d
// 10 = #878787
// 11 = 
// 12 = 
// 13 = 
// 14 = 
// 15 = 
// 16 = 
// 17 = 
// 18 = 
// 19 = 

// var pixels = [
//     0, 1, 0 , 1, 0,
//     0, 1, 0 , 1, 0,
//     0, 1, 0 , 1, 0,
//     0, 1, 0 , 1, 0,
//     0, 1, 0 , 1, 0
// ]

size = 20;

function drawPixel(x, y, color) {
    ctx.beginPath();
    ctx.rect(x, y, size, size);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.closePath();
}

function drawRectangle(x, y, width, height, color) {
    ctx.beginPath();
    ctx.rect(x, y, width, height);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.closePath();
}

function drawParalleogram(x, y, width, height, color, direction) {
    ctx.beginPath();
    if (direction == "R"){
        ctx.moveTo(x, y);
        ctx.lineTo(x + width, y + height/2);
        ctx.lineTo(x + width, y + height);
        ctx.lineTo(x, y + height/2);
    }
    else{
        ctx.moveTo(x, y);
        ctx.lineTo(x - width, y + height/2);
        ctx.lineTo(x - width, y + height);
        ctx.lineTo(x, y + height/2);
    }
    ctx.fillStyle = color;
    ctx.fill();
    ctx.closePath();
}

for (var x = 0; x < pixels.length; x++) {
    for (var y = 0; y < pixels[0].length; y++) {
        if (pixels[y][x] >= 1) { // pixels[x * y]

            switch (pixels[y][x]) {
                case 1:
                    color = '#73b549';
                    break;
                case 2:
                    color = '#65a73b';
                    break;
                case 3:
                    color = '#5ea034';
                    break;
                case 4:
                    color = '#90c261';
                    break;
                case 5:
                    color = '#9acc6b';
                    break;
                case 6:
                    color = '#593f28';
                    break;
                case 7:
                    color = '#79563a';
                    break;
                case 8:
                    color = '#956d4a';
                    break;
                case 9:
                    color = '#b7865d';
                    break;
                case 10:
                    color = '#878787';
                    break;
            }
            
            drawParalleogram(x * size, y * size + x * size, 20, 40, color, "R");
            drawParalleogram(size * (pixels.length+1) + x * size, size * (pixels.length-1) + y * size - x * size, 20, 40, color, "L");
            //drawPixel(x * size, y * size, color);
        }
    }
}

