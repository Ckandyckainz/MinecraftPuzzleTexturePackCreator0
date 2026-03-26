// GitHub version
// Designed for Minecraft version 1.21.11
// total number of replacable blocks: 303 blocks
// maximum number of puzzle pieces: 303 pieces

// Instructions
// How to make your puzzle texture/resource pack:
// 1. Set these three variables:
let puzzleWidthInBlocks = 14;
let puzzleHeightInBlocks = 14;
let puzzleImage = "puzzleImage1.png";
// 2. Make sure the texture output folder is empty
// 3. Run the code by typing "node main.mjs" into the terminal
// 4. Create or download a minecraft resource pack*
// 5. Replace the "block" folder inside the "textures" folder
//    with the new block folder this program filled
// 6. Play Minecraft using the resource pack

// *To create an empty resource pack, create these folders/files:
//  - An outer folder for the resource pack (it can be named anything)
//  - Inside the pack folder, make a pack.mcmeta file for the correct
//    Minecraft version (you can google search how to do that)
//  - Inside the pack folder, make a folder called "assets"
//  - Inside "assets", make a folder called "minecraft"
//  - Inside "minecraft", make a folder called "textures"
// Next, you just have to copy the "block" folder
// this program filled and paste it into "textures"

// Enjoy the puzzle!




// If you want to, you can change the output folder here:
let textureOutputFolder = "block";


// code
import {createCanvas, loadImage} from "canvas";
import * as fs from "node:fs/promises";

let replaceableBlocks = await fs.readFile("replaceableBlocks.json");
replaceableBlocks = JSON.parse(replaceableBlocks);
let colors = ["black", "blue", "brown", "cyan", "gray", "green", "light_blue", "light_gray", "lime", "magenta", "orange", "pink", "purple", "red", "white", "yellow"];
let coloredBlocks = ["concrete_powder", "concrete", "glazed_terracotta", "stained_glass", "terracotta", "wool"];
for (let i=0; i<colors.length; i++) {
    for (let j=0; j<coloredBlocks.length; j++) {
        replaceableBlocks.push([colors[i]+"_"+coloredBlocks[j]]);
    }
}

let fullPuzzle = await loadImage(puzzleImage);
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
        await fs.writeFile(textureOutputFolder+"/"+fileName+".png", puzzlePiece.buffer);
    }
}