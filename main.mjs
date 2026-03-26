// Designed for 1.21.11
// total number of replacable blocks: 303 blocks

import {createCanvas, loadImage} from "canvas";
import * as fs from "node:fs/promises";

let puzzleWidthInBlocks = 14;
let puzzleHeightInBlocks = 14;

let replaceableBlocks = await fs.readFile("replaceableBlocks.json");
replaceableBlocks = JSON.parse(replaceableBlocks);
let colors = ["black", "blue", "brown", "cyan", "gray", "green", "light_blue", "light_gray", "lime", "magenta", "orange", "pink", "purple", "red", "white", "yellow"];
let coloredBlocks = ["concrete_powder", "concrete", "glazed_terracotta", "stained_glass", "terracotta", "wool"];
for (let i=0; i<colors.length; i++) {
    for (let j=0; j<coloredBlocks.length; j++) {
        replaceableBlocks.push([colors[i]+"_"+coloredBlocks[j]]);
    }
}

let fullPuzzle = await loadImage("puzzleImage2.png");
let mcan = createCanvas(puzzleWidthInBlocks*16, puzzleHeightInBlocks*16);
let mctx = mcan.getContext("2d");
mctx.drawImage(fullPuzzle, 0, 0, mcan.width, mcan.height);

let pcan = createCanvas(16, 16);
let pctx = pcan.getContext("2d");
let puzzlePieces = [];
for (let x=0; x<puzzleWidthInBlocks; x++) {
    for (let y=0; y<puzzleHeightInBlocks; y++) {
        let imgdt = mctx.getImageData(x*16, y*16, 16, 16);
        pctx.putImageData(imgdt, 0, 0);
        const buffer = pcan.toBuffer("image/png");
        let blockIndex = Math.floor(Math.random()*replaceableBlocks.length);
        let block = replaceableBlocks.splice(blockIndex, 1)[0];
        puzzlePieces.push({fileNames: block, buffer: buffer});
    }
}

console.log(puzzlePieces.length, replaceableBlocks.length);
for (let i=0; i<puzzlePieces.length; i++) {
    let puzzlePiece = puzzlePieces[i];
    for (let j=0; j<puzzlePiece.fileNames.length; j++) {
        let fileName = puzzlePiece.fileNames[j];
        await fs.writeFile("block/"+fileName+".png", puzzlePiece.buffer);
    }
}