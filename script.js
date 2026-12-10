// *******************************************************
// ************* global variables/constants **************
// *******************************************************

//Maps



// first array contains the width of the map (eg. number of arrays),
// the height of the map (eg. number of items in each array),
// the default tile (for borders), the map name, and the map ID.
// second array is the key for the tile types.
// once the layout is sliced, the index of the outer array is x
// the indices of the inner arrays are y
// the elements in the inner arrays are tiles
// evens (incl 0) are impassible, odds are passable
// kind of visually parsable. north is to the right
const groundfloor = [
    [15, 15, "wall", "Ground Floor", 0],
    ["wall", "path", "water", "downarrow", "wall", "uparrow"],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 1, 0, 1, 0],
    [0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0],
    [0, 1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 0],
    [0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 1, 1, 0],
    [0, 1, 0, 1, 1, 1, 1, 0, 0, 1, 0, 1, 0, 0, 0],
    [0, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0],
    [0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0, 0, 0, 0, 0],
    [0, 1, 0, 0, 1, 0, 1, 1, 1, 1, 0, 0, 0, 3, 0],
    [0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 1, 1, 0],
    [0, 1, 0, 0, 1, 0, 1, 3, 0, 0, 0, 0, 0, 1, 0],
    [0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 0],
    [0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
];

const basement = [
    [15, 15, "wall", "Basement", 1],
    ["wall", "path", "water", "downarrow", "wall", "uparrow"],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 5, 0, 1, 0, 0],
    [0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0],
    [0, 1, 0, 1, 1, 3, 0, 1, 0, 0, 1, 0, 1, 1, 0],
    [0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0],
    [0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 0, 0, 1, 0],
    [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0],
    [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 5, 0],
    [0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0],
    [0, 1, 0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 1, 0, 0],
    [0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0],
    [0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 3, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
];

const cellar = [
    [15, 15, "wall", "Cellar", 2],
    ["wall", "path", "water", "downarrow", "wall", "uparrow"],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 0],
    [0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 0, 5, 0, 0, 1, 0, 0, 1, 1, 1, 0],
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 1, 0, 1, 0],
    [0, 0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1, 0],
    [0, 0, 1, 0, 0, 0, 3, 0, 1, 0, 0, 0, 0, 1, 0],
    [0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0],
    [0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 0],
    [0, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 0],
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 0, 0],
    [0, 1, 1, 0, 0, 3, 0, 0, 1, 1, 1, 1, 1, 5, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
];

const caves = [
    [15, 15, "wall", "Caves", 3],
    ["wall", "path", "water", "downarrow", "wall", "uparrow"],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 5, 0],
    [0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 0],
    [0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0, 1, 0],
    [0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 0],
    [0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0],
    [0, 1, 0, 3, 0, 0, 5, 1, 0, 1, 0, 1, 0, 1, 0],
    [0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0],
    [0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 3, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0],
    [0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0],
    [0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0, 1, 0],
    [0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 1, 0],
    [0, 1, 1, 1, 1, 5, 1, 1, 1, 1, 0, 1, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
]

const catacombs = [
    [15, 15, "wall", "Catacombs", 4],
    ["wall", "path", "water", "downarrow", "wall", "uparrow"],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0],
    [0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0],
    [0, 1, 0, 0, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0],
    [0, 1, 1, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0],
    [0, 0, 1, 1, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0],
    [0, 0, 1, 5, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0],
    [0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 0],
    [0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 5, 0],
    [0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 1, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 0, 0, 0],
    [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
    [0, 1, 1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0],
    [0, 0, 1, 1, 1, 1, 1, 0, 1, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
]

const maps = [groundfloor, basement, cellar, caves, catacombs];

// Maze objects

//table of objects in maze. index is map id
let objectcoords = [
    [ [1, 10], [10, 7], [8, 13] ],
    [ [1, 10], [10, 7], [8, 13], [3, 5], [13, 13] ],
    [ [3, 5], [13, 13], [1, 13], [6, 6], [13, 5] ],
    [ [1, 13], [6, 6], [13, 5], [6, 3], [8, 13] ],
    [ [6, 3], [8, 13] ]
];

//object type. main index is map id, inner indices same as in objects array
//this is currently useless and stupid because they're all exits.
//but i'll probably reuse this code for a different kind of game with different kinds of objects so
let objecttypes = [
    [ "exit", "exit", "exit" ],
    [ "exit", "exit", "exit", "exit", "exit" ],
    [ "exit", "exit", "exit", "exit", "exit" ],
    [ "exit", "exit", "exit", "exit", "exit"],
    [ "exit", "exit"]
];

//needed extra info for each object
let objectinfos = [
    [ [basement, 1, 10], [basement, 10, 7], [basement, 8, 13] ],
    [ [groundfloor, 1, 10], [groundfloor, 10, 7], [groundfloor, 8, 13], [cellar, 3, 5], [cellar, 13, 13] ],
    [ [basement, 3, 5], [basement, 13, 13], [caves, 1, 13], [caves, 6, 6], [caves, 13, 5] ],
    [ [cellar, 1, 13], [cellar, 6, 6], [cellar, 13, 5], [catacombs, 6, 3], [catacombs, 8, 13] ],
    [ [caves, 6, 3], [caves, 8, 13] ]
];

//see the note above about the objecttypes array.
let objectsprites = [
    [ null, null, null ],
    [ null, null, null, null, null ],
    [ null, null, null, null, null ],
    [ null, null, null, null, null ],
    [ null, null]
];

const keysneededtowin = 5;
const totalkeys = 8;

//lorem ipsum words
const loremipsum = ["lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit", "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "magna", "aliqua"];



//creating constants for document elements

//directional buttons
const ButtonNorth = document.querySelector("#ButtonNorth");
const ButtonSouth = document.querySelector("#ButtonSouth");
const ButtonEast = document.querySelector("#ButtonEast");
const ButtonWest = document.querySelector("#ButtonWest");

//arrow keys toggle button
const ButtonToggleArrowKeys = document.querySelector("#toggle-arrow-keys");

//map size toggle button
const ButtonToggleMapSize = document.querySelector("#toggle-map-size");

//use torch button
const ButtonUseTorch = document.querySelector("#use-torch");

//continue button
const ButtonContinue = document.querySelector("#continue");

//use torch on ghost button
const ButtonUseTorchGhost = document.querySelector("#use-torch-ghost");

//Spellwords buttons
const ButtonSpellWord0 = document.querySelector("#spell-0");
const ButtonSpellWord1 = document.querySelector("#spell-1");
const ButtonSpellWord2 = document.querySelector("#spell-2");
const ButtonSpellWord3 = document.querySelector("#spell-3");
const ButtonSpellWord4 = document.querySelector("#spell-4");

//sprite sheet
const sheet = document.getElementById("source");

//temp person sprite
const character = document.getElementById("character");

//wall and stairs spritesheets
const wallsstairssheet = document.getElementById("wallsstairssheet");

//path sprite
const path = document.getElementById("path");

//ghost image
const ghost = document.getElementById("ghost");

//hint image
const hint = document.getElementById("note");

//right images
const img_key = document.getElementById("key");
const img_chest00 = document.getElementById("chest00");
const img_chest01 = document.getElementById("chest01");
const img_chest02 = document.getElementById("chest02");
const img_chest03 = document.getElementById("chest03");
const img_chest04 = document.getElementById("chest04");
const img_chestopen = document.getElementById("chestopen");

//canvas 
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const rightcanvas = document.getElementById("right-canvas");
const rightctx = rightcanvas.getContext("2d");


//text
const locationdisplay = document.querySelector("#location");
const text = document.querySelector("#text");
const keysText = document.querySelector("#arrow-keys-status");
const torchText = document.querySelector("#torch-count");
const sizeText = document.querySelector("#map-size-status");

let testing = false;
let arrowKeys = false;
let resizedmap = false;
let dark = true;
let lessDark = false;
let torches = 20;
let torchSteps = 0;
let gameover = false;
let y = 0;
let x = 0;
let numberOfKeys = 0;
let boxKeys = 0;
let keyFlags = [];
let squaresCoords = [];
let tiles = [];
let mapname = "default";
let mapwidth = 0;
let mapheight = 0;
let defaulttile = "wall";
let locked = false;
let mapid = -1;
let tileClassNames = [];
let keylocations = [];
let chestlocation = [];
let justghosted = 0;
let ghosts = true;
let loremipsumpool = [];
let loremipsumspell = [];
let hintlocations = [];
let loremipsumspellorder = [];
let spellattempt = [];
let spellwordbuttonspressed = 0;
let ghostsdefeated = 0;


// *******************************************************
// ********************* functions  **********************
// *******************************************************

function loadMap(map, startx, starty) {
    //slice layout
    tiles = [];
    tiles = map.slice(-1 * (map[0][0]));
    //console.log(tiles);

    //map width, height, name
    mapwidth = map[0][0];
    mapheight = map[0][1];
    mapname = map[0][3];
    mapid = map[0][4];
    defaulttile = map[0][2];
    //console.log(mapwidth);
    //console.log(mapheight);
    //console.log(defaulttile);
    //console.log(mapname);

    //set starting position
    x = startx;
    y = starty;

    //display location
    displayLocation();

    tileClassNames = [];
    tileClassNames = map[1];
    /*
    //slice object arrays
    objectcoords = map[1];
    objecttypes = map[2];
    objectinfos = map[3];
    objectsprites = map[4];
    console.log(objectcoords);
    console.log(objecttypes);
    console.log(objectinfos);
    console.log(objectsprites);*/
}

function generateKeyLocations() {

    function getRandomHeight(height) {
        return Math.floor(Math.random() * height);
    }
    function getRandomWidth(width) {
        return Math.floor(Math.random() * width);
    }

    mapnumber = maps.length;

    function getRandomMap() {
        return maps[Math.floor(Math.random() * mapnumber)];
    }

    let keysplaced = 0;
    let maptallies = Array(mapnumber).fill(0);

    while ( keysplaced < totalkeys) {
        
        let tempmap = getRandomMap();

        let badcoords = true;
        let temptiles = [];
        let temptileclassnames = [];
        let tempmapid = tempmap[0][4];

        if (maptallies[tempmapid] < 3) {

            temptiles = tempmap.slice(-1 * (tempmap[0][0]));
            temptileclassnames = tempmap[1];

            while (badcoords == true) {
                let tempx = getRandomWidth(tempmap[0][0]);
                let tempy = getRandomHeight(tempmap[0][1]);
                if (temptileclassnames[temptiles[tempx][tempy]] == "path") {
                    badcoords = false;
                    keylocations.push([tempmapid, tempx, tempy]);
                    maptallies[tempmapid]++;
                    keysplaced++;
                }
            }
        }
        
    }
    //console.log(`keysplaced ` + keysplaced);

    let badcoords = true;
    let chestmap = getRandomMap();
    let temptiles = [];
    temptiles = chestmap.slice(-1 * (chestmap[0][0]));
    let temptileclassnames = [];
    temptileclassnames = chestmap[1];
    while (badcoords == true) {
        let tempx = getRandomWidth(chestmap[0][0]);
        let tempy = getRandomHeight(chestmap[0][1]);
        if (temptileclassnames[temptiles[tempx][tempy]] == "path" || temptileclassnames[temptiles[tempx][tempy]] == "mossyfloor") {
            let tempkeyindex = keylocations.findIndex(target => target[0] === chestmap[0][4] && target[1] === tempx && target[tempy] === y);
            if (tempkeyindex == -1){
                badcoords = false;
                chestlocation = [chestmap[0][4], tempx, tempy];
            }
        }
    }

    //console.log(keylocations);

    //finding location for spell hints

    maps.forEach((map) => {

        let badcoords = true;
        let temptiles = map.slice(-1 * (map[0][0]));
        let temptileclassnames = map[1];

        while (badcoords == true) {
            let tempx = getRandomWidth(map[0][0]);
            let tempy = getRandomHeight(map[0][1]);
            if (temptileclassnames[temptiles[tempx][tempy]] == "path") {
                let tempkeyindex = keylocations.findIndex(target => target[0] === chestmap[0][4] && target[1] === tempx && target[tempy] === y);
                if (tempkeyindex == -1){
                    if (tempx != chestlocation[1] && tempy != chestlocation[2]) {
                        badcoords = false;
                        hintlocations.push([tempx, tempy]);
                    }
                }
            }
        }

    })

}

//get lorem ipsum pool

function getLoremIpsumPool() {
    let loremipsumcopy = loremipsum.map(x => x);

    for (let i = 0; i < 13; i++) {
        let remove = Math.floor(Math.random() * loremipsumcopy.length);
        loremipsumcopy.splice(remove, 1);     
    }
    loremipsumpool = loremipsumcopy;
    
    
}

function getLoremIpsumSpell() {
    let loremipsumpoolcopy = loremipsumpool.map(x => x);
    let wordschosen = 0;
    while (wordschosen < 5) {
        let selection = Math.floor(Math.random() * loremipsumpoolcopy.length);
        if (loremipsumpoolcopy[selection]){
            loremipsumspell.push(loremipsumpoolcopy[selection]);
            loremipsumspellorder.push(selection);
            delete loremipsumpoolcopy[selection];
            wordschosen++;
        }    
    }
}

function handleLoremIpsum() {
    getLoremIpsumPool();
    getLoremIpsumSpell();
}

// removing pickup objects from objecttypes array
// so they can't be picked up more than once
//currently unused bc only keys are picked up
/*
function pickup(objectindex) {
    switch (objecttypes[mapid][objectindex]){
        case "key":
            //eventLock();
            drawRightImage(img_key);
            numberOfKeys++;
            text.innerHTML = "<p>You found a key!<p>";
            text.innerHTML += `<p>You now have ${numberOfKeys} key(s).`;
            break;
        default:
            alert("error: picked up item type without switch case in pickup()");
            break;
    }
    objecttypes[mapid].splice(objectindex, 1, null);
    objectcoords[mapid].splice(objectindex, 1, [100, 100]); //has to be coordinates or findIndex doesn't work later
}*/

function pickupkey(keyindex) {
    drawRightImage(img_key);
    numberOfKeys++;
    text.innerHTML = "<p>You found a key!</p>";
    text.innerHTML += `<p>You now have ${numberOfKeys} key(s).`;
    keylocations.splice(keyindex, 1, [100, 100]);
}

//function to set up squaresCoords
function applySquaresCoords() {
    squaresCoords = [];
    for (j = 3; j > -4; j--) {
        for (k = -3; k < 4; k++) {
            squaresCoords.push([x+k, y+j]);
        }
    }
}

//locks the directional keys and the torch button until click continue
function eventLock() {
    locked = true;
    disableButtons();
}


//function for clearing right canvas
function clearRightCanvas() {
    rightctx.clearRect(0, 0, 210, 210);
}

//function for drawing image to right canvas
function drawRightImage(imageName) {
    clearRightCanvas();
    rightctx.drawImage(imageName, 0, 0, 210, 210);
}

//function for drawing sprites to canvas
function drawTile (type, canvasx, canvasy) {
   switch (type) {
    case "wall":
        ctx.drawImage(wallsstairssheet, 0, (mapid * 30), 30, 30, canvasx, canvasy, 30, 30);
        break;
    case "path":
        ctx.drawImage(path, canvasx, canvasy);
        break;
    case "mossyfloor":
        ctx.drawImage(sheet, 60, 0, 30, 30, canvasx, canvasy, 30, 30);
        break;
    case "water":
        ctx.drawImage(sheet, 90, 0, 30, 30, canvasx, canvasy, 30, 30);
        break;
    case "warp":
        ctx.drawImage(sheet, 0, 30, 30, 30, canvasx, canvasy, 30, 30);
        break;
    case "person":
        ctx.drawImage(character, canvasx, canvasy);
        break;
    case "key":
        ctx.drawImage(sheet, 60, 30, 30, 30, canvasx, canvasy, 30, 30);
        break;
    case "box":
        ctx.drawImage(sheet, 90, 30, 30, 30, canvasx, canvasy, 30, 30);
        break;
    case "dark":
        ctx.fillRect(canvasx, canvasy, 30, 30);
        break;
    case "uparrow":
        ctx.drawImage(wallsstairssheet, 30, (mapid * 30), 30, 30, canvasx, canvasy, 30, 30);
        break;
    case "downarrow":
        ctx.drawImage(wallsstairssheet, 60, (mapid * 30), 30, 30, canvasx, canvasy, 30, 30);
        break;
    case "ghost":
        ctx.drawImage(ghost, canvasx, canvasy);
        break;
    case "hint":
        ctx.drawImage(hint, canvasx, canvasy);
        break;
    default:
      ctx.drawImage(sheet, 0, 0, 20, 20, canvasx, canvasy, 30, 30);
      break;
   }
  }

//functions for drawing darkness
function drawFrame() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, 210, 30);
    ctx.fillRect(0, 0, 30, 210);
    ctx.fillRect(180, 0, 30, 210);
    ctx.fillRect(0, 180, 210, 30);
}

function drawLessDark() {
    ctx.fillStyle  = "black";
    ctx.fillRect(0, 0, 210, 60);
    ctx.fillRect(0, 0, 60, 210);
    ctx.fillRect(150, 0, 60, 210);
    ctx.fillRect(0, 150, 210, 60);
}

function drawDark() {
    ctx.fillStyle  = "black";
    ctx.fillRect(0, 0, 210, 90);
    ctx.fillRect(0, 0, 90, 210);
    ctx.fillRect(120, 0, 90, 210);
    ctx.fillRect(0, 120, 210, 90);
}


//draw background
function drawBackground(xoffset, yoffset) {
    let j = 0;
    //let light = true;
    for (let i = 0; i < 7; i++) {
        for (let k = 0; k < 7; k++) {
            //check if off border of map
            if (squaresCoords[j][0] > mapwidth - 1 || squaresCoords[j][0] < 0 || squaresCoords[j][1] > mapheight - 1 || squaresCoords[j][1] < 0) {
                //console.log(`off map i:${i} k:${k} squarescoords[j][0]: ${squaresCoords[j][0]} squarescoords[j][1]: ${squaresCoords[j][1]}`);
                drawTile(defaulttile, (30 * k) + xoffset, (30 * i) + yoffset);
            } else {

                //apply map tiles
                //console.log(tileClassNames[tiles[squaresCoords[j][0]][squaresCoords[j][1]]]);
                drawTile(tileClassNames[tiles[squaresCoords[j][0]][squaresCoords[j][1]]], (30 * k)  + xoffset, (30 * i)  + yoffset );
                
                //apply object sprites if applicable
                let objectindex = objectcoords[mapid].findIndex(target => target[0] === squaresCoords[j][0] && target[1] === squaresCoords[j][1]);
                if (objectindex != -1) {
                    if (objectsprites[mapid][objectindex]) {
                        drawTile(objectsprites[mapid][objectindex], (30 * k)  + xoffset, (30 * i)  + yoffset);
                    }
                }
                //apply key sprites if applicable
                let keyindex = keylocations.findIndex(target => target[0] === mapid && target[1] === squaresCoords[j][0] && target[2] === squaresCoords[j][1]);
                if (keyindex != -1) {
                    drawTile("key", (30 * k) + xoffset, (30 * i) + yoffset);
                }
                //apply chest sprite if applicable
                if (chestlocation[0] == mapid && chestlocation[1] == squaresCoords[j][0] && chestlocation[2] == squaresCoords[j][1]) {
                    drawTile("box", (30 * k) + xoffset, (30 * i) + yoffset);
                }
                //apply hint sprite if applicable
                if (hintlocations[mapid][0] == squaresCoords[j][0] && hintlocations[mapid][1] == squaresCoords[j][1]) {
                    drawTile("hint", (30 * k) + xoffset, (30 * i) + yoffset);
                }

            }

            //apply darkness
            if (dark && !lessDark) {
                drawDark();
            } else if (lessDark) {
                drawLessDark();
            } else {
                drawFrame();
            }
            j++;
        }
    }       
}
    
//draw character
function drawChara() {
    drawTile("person", 90, 90);
}

//for testing
function displayLocation() {

    locationdisplay.innerHTML = `<p>${mapname}</p>`;     
   
}

function checkObjects() {
    //see if there is an object at x, y by trying to assign the index for it. 
    let objectindex = objectcoords[mapid].findIndex(target => target[0] === x && target[1] === y);
    //findIndex returns -1 if target not in array
    if (objectindex != -1){
        //console.log(objecttypes[mapid][objectindex]);
        switch(objecttypes[mapid][objectindex]) {
            case "key":
                pickup(objectindex);
                return true;
                break;
            case "box":
                foundChest(objectindex);
                return true;
                break;
            case "warp":
                x = objectinfos[mapid][objectindex][0];
                y = objectinfos[mapid][objectindex][1];
                applySquaresCoords();
                drawBackground(0,0);
                return true;
                break;
            case "exit":
                /*disableButtons();
                const messagefadeout = await fadeout();
                //console.log(messagefadeout);
                loadMap(objectinfos[mapid][objectindex][0], objectinfos[mapid][objectindex][1], objectinfos[mapid][objectindex][2]);
                applySquaresCoords();
                const messagefadein = await fadein();
                //console.log(messagefadein);
                manageButtons();*/
                teleport(objectinfos[mapid][objectindex][0], objectinfos[mapid][objectindex][1], objectinfos[mapid][objectindex][2]);
                return true;
                break;
            default:
                //console.log("error: no case for this type of object in checkObjects switch");
                return true;
                break;
        }
        
    } else {
        return false;
    }
}

async function teleport(destinationmap, destinationx, destinationy) {
    disableButtons();
    const messagefadeout = await fadeout();
    loadMap(destinationmap, destinationx, destinationy);
    applySquaresCoords();
    const messagefadein = await fadein();
    manageButtons();
}

function checkKeys(){
    let keyindex = keylocations.findIndex(target => target[0] === mapid && target[1] === x && target[2] === y);
    if (keyindex != -1) {
        pickupkey(keyindex);
        return true;
    } else {
        return false;
    }
}

function checkChest() {
    if (chestlocation[0] == mapid && chestlocation[1] == x && chestlocation[2] == y) {
        foundChest();
        return true;
    } else {
        return false;
    }
}

function lookAtHint() {
    text.innerHTML = `<p>You found a spell hint! It says:</p><p class="hint">${mapid + 1}: ${loremipsumspell[mapid]}</p>`;
}

function checkHint(){
    if (hintlocations[mapid][0] == x && hintlocations[mapid][1] == y) {
        lookAtHint();
        return true;
    } else {
        return false;
    }
}

//turns buttons on or off depending on what tile types
//lie to the north/south/east/west
function manageButtons() {
    ButtonContinue.setAttribute("disabled", "disabled");
    ButtonContinue.classList.add("hidden");
    ButtonToggleArrowKeys.removeAttribute("disabled");
    if (torches > 0) {
        ButtonUseTorch.removeAttribute("disabled");
    }
    if (tiles[x][y+1] % 2) {
        ButtonNorth.removeAttribute("disabled");
    } else {
        ButtonNorth.setAttribute("disabled", "disabled");
    }
    if (tiles[x][y-1] % 2) {
        ButtonSouth.removeAttribute("disabled");
    } else {
        ButtonSouth.setAttribute("disabled", "disabled");
    }
    if (tiles[x+1][y] % 2) {
        ButtonEast.removeAttribute("disabled");
    } else {
        ButtonEast.setAttribute("disabled", "disabled");
    }
    if(tiles[x-1][y] % 2) {
        ButtonWest.removeAttribute("disabled");
    } else {
        ButtonWest.setAttribute("disabled", "disabled");
    }
}

function foundChest(objectindex) {
    text.innerHTML = "<p>You found the treasure chest!</p>";
    switch(numberOfKeys) {
        case 0:
            drawRightImage(img_chest00);
            break;
        case 1:
            drawRightImage(img_chest01);
            break;
        case 2:
            drawRightImage(img_chest02);
            break;
        case 3:
            drawRightImage(img_chest03);
            break;
        case 4:
            drawRightImage(img_chest04);
            break;
        case 5:
            drawRightImage(img_chestopen);
            break;
        default:
            drawRightImage(img_chestopen);
            break;
    }
    if (numberOfKeys < keysneededtowin) {
        //eventLock();
        text.innerHTML += `<p>Unfortunately, you have ${numberOfKeys} key(s), but need ${keysneededtowin} keys to open the box.</p>`;
    } else {
        let extrakeys = numberOfKeys - keysneededtowin;
        let score = (2 * torches) + (6 * extrakeys);
        text.innerHTML += `<p>Using ${keysneededtowin} keys, you opened the box and found a great treasure! You won the game with ${torches} refills remaining and collected ${extrakeys} extra keys.</p><p>Score: ${score}</p><p>To play again, refresh the page. The keys and chest are in a different spot every time!`;
        gameover = true;
        disableButtons();
    }
}

function disableButtons() {
    ButtonNorth.setAttribute("disabled", "disabled");
    ButtonSouth.setAttribute("disabled", "disabled");
    ButtonEast.setAttribute("disabled", "disabled");
    ButtonWest.setAttribute("disabled", "disabled");
    ButtonUseTorch.setAttribute("disabled", "disabled");
    //console.log("buttons disabled");
}

function useTorch(){
    torches--;
    torchSteps = 0;
    torchText.innerHTML = `<p>Refills left: ${torches}</p>`;
    if (torches < 1) {
        ButtonUseTorch.setAttribute("disabled", "disabled");
    };
    dark = false;
    lessDark = false;
    drawBackground(0, 0);
    drawChara();
}

function scrollBackground (xoffset , yoffset) {

    let lasttime;
    let frameduration = 15;

    return new Promise((resolve) => {
        
        function loop(timestamp) {
            drawBackground(xoffset, yoffset);
            drawChara();

            if (!lasttime) {
                lasttime = timestamp;
            }

            let elapsed = timestamp - lasttime;

            let istime = (elapsed > frameduration);
            //console.log(`istime: ${istime}`);

            if (istime) {
                if (xoffset > 0) {
                    xoffset--;
                    xoffset--;
                } else if (xoffset < 0) {
                    xoffset++;
                    xoffset++;
                }
                if (yoffset > 0) {
                    yoffset--;
                    yoffset--;
                } else if (yoffset < 0) {
                    yoffset++;
                    yoffset++;
                }
                lasttime = timestamp;
            }

            

            if (xoffset != 0 || yoffset != 0) {
                /*setTimeout(() => {
                    requestAnimationFrame(loop);
                }, 1000/60); //1000/x where x is targeted fps*/
                requestAnimationFrame(loop);
                
            } else {
                resolve("scrolling done");
            }
        }       
        requestAnimationFrame(loop);
    });
}

function fadeout() {

    let transparency = 1;
    let lasttime;
    let frameduration = 15;

    return new Promise((resolve) => {
        function loop(timestamp) {
            ctx.globalAlpha = transparency;
            ctx.clearRect(0, 0, 210, 210);
            drawBackground(0, 0);
            ctx.globalAlpha = 1;
            drawChara();
            ctx.globalAlpha = transparency;
            
            if (!lasttime) {
                lasttime = timestamp;
            }

            let elapsed = timestamp - lasttime;

            let istime = (elapsed > frameduration);
            //console.log(`istime: ${istime}`);
            
            if (istime) {
                if (transparency > .5) {
                    transparency = transparency - .03;

                } else {
                    transparency = transparency - .06;

                }
                //console.log(transparency);
                lasttime = timestamp;
            }
                
            if (transparency > 0) {
                requestAnimationFrame(loop);
            } else {
                ctx.globalAlpha = 1;
                drawChara();
                resolve("fadeoutdone");
            }
        }
        requestAnimationFrame(loop)
    });

    
}

function fadein() {

    let transparency = 0;
    let lasttime;
    let frameduration = 15;

    return new Promise((resolve) => {
        function loop(timestamp) {
            ctx.globalAlpha = transparency;
            ctx.clearRect(0, 0, 210, 210);
            drawBackground(0, 0);
            ctx.globalAlpha = 1;
            drawChara();
            ctx.globalAlpha = transparency;

            if (!lasttime) {
                lasttime = timestamp;
            }

            let elapsed = timestamp - lasttime;

            let istime = (elapsed > frameduration);

            if (istime) {
                if (transparency > .5) {
                    transparency = transparency + .03;
    
                } else {
                    transparency = transparency + .06;

                }
                lasttime = timestamp;
            }
                
            if (transparency < 1) {

                requestAnimationFrame(loop);

            } else {
                ctx.globalAlpha = 1;

                resolve("fadeindone");
            }
        }
        requestAnimationFrame(loop)
    });
}

function encountertiling() {

    //let lasttime = performance.now;
    let lasttime;
    let frameduration = 30;
    let i = 0;
    if (lessDark) {
        i = 16;
    } else if (dark) {
        i = 24;
    }

    return new Promise((resolve) => {
        
        function loop(timestamp) {

            if (!lasttime) {
                lasttime = timestamp;
            }
            let elapsed = timestamp - lasttime;
            //console.log(elapsed)

            let istime = (elapsed > frameduration);
            //console.log(`istime: ${istime}`);

            if (istime) {
                //console.log(i);
                switch (i) {
                    case 0:
                        drawTile("dark", 30, 30);
                        break;
                    case 1:
                        drawTile("dark", 60, 30);
                        break;
                    case 2:
                        drawTile("dark", 90, 30);
                        break;
                    case 3:
                        drawTile("dark", 120, 30);
                        break;
                    case 4:
                        drawTile("dark", 150, 30);
                        break;
                    case 5:
                        drawTile("dark", 150, 60);
                        break;
                    case 6:
                        drawTile("dark", 150, 90);
                        break;
                    case 7:
                        drawTile("dark", 150, 120);
                        break;
                    case 8:
                        drawTile("dark", 150, 150);
                        break;
                    case 9:
                        drawTile("dark", 120, 150);
                        break;
                    case 10:
                        drawTile("dark", 90, 150);
                        break;
                    case 11:
                        drawTile("dark", 60, 150);
                        break;
                    case 12:
                        drawTile("dark", 30, 150);
                        break;
                    case 13:
                        drawTile("dark", 30, 120);
                        break;
                    case 14:
                        drawTile("dark", 30, 90);
                        break;
                    case 15:
                        drawTile("dark", 30, 60);
                        break;
                    case 16:
                        drawTile("dark", 60, 60);
                        break;
                    case 17:
                        drawTile("dark", 90, 60);
                        break;
                    case 18:
                        drawTile("dark", 120, 60);
                        break;
                    case 19:
                        drawTile("dark", 120, 90);
                        break;
                    case 20:
                        drawTile("dark", 120, 120);
                        break;
                    case 21:
                        drawTile("dark", 90, 120);
                        break;
                    case 22:
                        drawTile("dark", 60, 120);
                        break;
                    case 23:
                        drawTile("dark", 60, 90);
                        break;
                    case 24:
                        drawTile("dark", 90, 90);
                        break;
                    default:
                        console.log("holding a few frames");
                        break;
                }
                i++;
                lasttime = timestamp;
            }
            
            if (i < 35) {
                
                /*setTimeout(() => {
                    requestAnimationFrame(loop);
                }, 1000/60); //1000/x where x is targeted fps*/
                requestAnimationFrame(loop);
                
                
            } else {
                resolve("tiling done");
            }
        }       
        requestAnimationFrame(loop);
    });

}

function checkGhost() {
    let ghostchance = mapid + 3;
    let ghostroll = Math.floor(Math.random() * 100);
    //console.log(ghostroll);
    if (ghostroll <= ghostchance) {
        ghostAttack();
    }
}

function revealGhostButtons() {
    ButtonUseTorchGhost.classList.remove("hidden");
    ButtonSpellWord0.classList.remove("hidden");
    ButtonSpellWord1.classList.remove("hidden");
    ButtonSpellWord2.classList.remove("hidden");
    ButtonSpellWord3.classList.remove("hidden");
    ButtonSpellWord4.classList.remove("hidden");
}

function hideGhostButtons(){
    ButtonUseTorchGhost.classList.add("hidden");
    ButtonSpellWord0.classList.add("hidden");
    ButtonSpellWord1.classList.add("hidden");
    ButtonSpellWord2.classList.add("hidden");
    ButtonSpellWord3.classList.add("hidden");
    ButtonSpellWord4.classList.add("hidden");
    ButtonUseTorchGhost.setAttribute("disabled", "disabled");
    ButtonSpellWord0.setAttribute("disabled", "disabled");
    ButtonSpellWord1.setAttribute("disabled", "disabled");
    ButtonSpellWord2.setAttribute("disabled", "disabled");
    ButtonSpellWord3.setAttribute("disabled", "disabled");
    ButtonSpellWord4.setAttribute("disabled", "disabled");
}

function enableGhostButtons() {
    if (torches > 0){
        ButtonUseTorchGhost.removeAttribute("disabled");
    }
    ButtonSpellWord0.removeAttribute("disabled");
    ButtonSpellWord1.removeAttribute("disabled");
    ButtonSpellWord2.removeAttribute("disabled");
    ButtonSpellWord3.removeAttribute("disabled");
    ButtonSpellWord4.removeAttribute("disabled");
}

function setGhostText() {
    text.innerHTML = '<p>Uh oh! A ghost!</p><p>Use light to scare it away, or attempt to say the spell of banishing!</p>';
    ButtonSpellWord0.innerHTML= `${loremipsumpool[0]}`;
    ButtonSpellWord1.innerHTML= `${loremipsumpool[1]}`;
    ButtonSpellWord2.innerHTML= `${loremipsumpool[2]}`;
    ButtonSpellWord3.innerHTML= `${loremipsumpool[3]}`;
    ButtonSpellWord4.innerHTML= `${loremipsumpool[4]}`;
}

function ghostAttack() {
    eventLock();
    justghosted = 15;
    setGhostText();
    revealGhostButtons();
    displayGhostEncounter();
}

async function displayGhostEncounter() {
    const message = await encountertiling();
    drawTile("ghost", 60, 60);
    enableGhostButtons();
}

function useTorchOnGhost() {
    torches--;
    torchText.innerHTML = `<p>Refills left: ${torches}</p>`;
    if (torches < 1) {
        ButtonUseTorch.setAttribute("disabled", "disabled");
    };
    ghostsdefeated++;
    if (ghostsdefeated == 15) {
        ghosts = false;
    }
    text.innerHTML = "";
    hideGhostButtons();
    drawBackground(0, 0);
    drawChara();
    locked = false;
    manageButtons();
}

function checkSpellAttempt() {
    for (let i = 0; i < 5; i++) {
        if (spellattempt[i] !== loremipsumspellorder[i]) {
            return false;
        }
    }
    return true;
}

function ghostFightWin() {
    spellattempt = [];
    spellwordbuttonspressed = 0;
    eventLock();
    text.innerHTML = "That's the right spell! You gained more lamp oil.";
    torches++;
    torchText.innerHTML = `<p>Refills left: ${torches}</p>`;
    ghostsdefeated++;
    if (ghostsdefeated == 15) {
        ghosts = false;
    }
    hideGhostButtons();
    ButtonContinue.classList.remove("hidden");
    ButtonContinue.removeAttribute("disabled");
    drawBackground(0, 0);
    drawChara();
}

function ghostFightLoss() {
    spellattempt = [];
    spellwordbuttonspressed = 0;
    eventLock();
    text.innerHTML = "<p>That spell was incorrect! You lost extra oil.</p>";
    hideGhostButtons();
    if (torches > 1) {
        torches = torches - 2;
        torchText.innerHTML = `<p>Refills left: ${torches}</p>`;
        if (torches < 1) {
            ButtonUseTorch.setAttribute("disabled", "disabled");
        };    
        ButtonContinue.classList.remove("hidden");
        ButtonContinue.removeAttribute("disabled");
    } else {
        text.innerHTML += "<p>You are out of light! Game over. Refresh to try again!</p>";
    }
    drawBackground(0, 0);
    drawChara();
}

function clickSpellWord(button, spellwordnumber) {
    button.setAttribute("disabled", "disabled");
    spellattempt.push(spellwordnumber);
    spellwordbuttonspressed++;
    if (spellwordbuttonspressed == 5) {
        if (checkSpellAttempt()) {
            ghostFightWin();
        } else {
            ghostFightLoss();
        }
    }
}

//handles movement, updating the pictures, refreshing the
//object picture to default, managing buttons, clearing
//the text box, and checking for keys or box on new tile
//basically the main function of the puzzle
async function updatePosition(direction) {
    disableButtons();
    let yoffset = 0;
    let xoffset = 0;
    switch(direction) {
        case "n":
            y++;
            yoffset = -30;
            break;
        case "s":
            y--;
            yoffset = +30;
            break;
        case "e":
            x++;
            xoffset = +30;
            break;
        case "w":
            x--;
            xoffset = -30;
            break;
    }
    //currentTyleType = tiles[x][y];
     
    if (!dark) {
        torchSteps++;
    }
    if (torchSteps > 35 && torchSteps < 70) {
        lessDark = true;
    }
    if (torchSteps > 70) {
        lessDark = false;
        dark = true;
        torchSteps = 0;
    }
    applySquaresCoords();
    const message = await scrollBackground(xoffset, yoffset);
    //console.log(message);
    //clear textbox and right canvas
    clearRightCanvas();
    text.innerHTML = "";
    drawChara();
    if (!gameover && !locked) {
        manageButtons();
    }
    //console.log(mapid);
    //console.log(x);
    //console.log(y);
    let iskey = checkKeys();
    //console.log(`iskey ${iskey}`);
    let ischest = checkChest();
    //console.log(`ischest ${ischest}`);
    let isobject = checkObjects();
    //console.log(`isobject ${isobject}`);
    let ishint = checkHint();
    if (ghosts) {
        if (!justghosted && !iskey && !ischest && !isobject && !ishint) {
            checkGhost();
        } else if (justghosted > 0) {
            justghosted--;
        }
    }   
}

// *******************************************************
// ************* actual program execution ****************
// *******************************************************

//start up sequence

generateKeyLocations();
handleLoremIpsum();
console.log(`loremipsum pool: ${loremipsumpool}`);
console.log(`loremipsum spell: ${loremipsumspell}`);
console.log(`loremipsum spell order: ${loremipsumspellorder}`);
console.log(`hint locations: ${hintlocations}`);

//load the first map
loadMap(groundfloor, 7, 1);

//run squarescoords function the first time to set up starting coords
applySquaresCoords();

keysText.innerHTML = "<p>Keyboard input disabled</p>";
sizeText.innerHTML = "<p>Current: real size</p>";
torchText.innerHTML = `<p>Refills left: ${torches}</p>`;

//draw starting position after spritesheet loads
window.onload = (event) => {
    //console.log(canvas.width);
    //console.log(canvas.height);
    // apply starting data
    drawBackground(0, 0);
    drawChara();
    eventLock();
    ButtonContinue.classList.remove("hidden");
    ButtonContinue.removeAttribute("disabled");
    text.innerHTML = "<p>Find the treasure chest and at least 5 keys. Collect extra keys and use as little light as possible for a higher score!</p><p>If you meet a ghost, you can choose to either use up one light refill to scare it away, or you can attempt to say the magic words in the correct order for the banishing spell. You can find a hint for the banishing spell on each floor of the maze. Correctly say the spell, and you'll get an extra refill. Incorrectly say the spell, and you'll lose two light refills.</p><p>Keyboard controls: arrow keys to move, enter to \"continue\", and L to refill your lamp.</p>";
}

//button listeners

//listen for button presses to trigger updatePosition
ButtonNorth.addEventListener("click", () => {
    updatePosition("n");
})
ButtonSouth.addEventListener("click", () => {
    updatePosition("s");
})
ButtonEast.addEventListener("click", () => {
    updatePosition("e");
})
ButtonWest.addEventListener("click", () => {
    updatePosition("w");
})

//listen for torch button
ButtonUseTorch.addEventListener("click", () => {
    useTorch();
})

//listen for arrow keys toggle button
ButtonToggleArrowKeys.addEventListener("click", () => {
    if (arrowKeys) {
        arrowKeys = false;
        keysText.innerHTML = "<p>Keyboard input disabled</p>";
    } else {
        arrowKeys = true;
        keysText.innerHTML = "<p>Keyboard input enabled</p>";
    }
})

//listen for map size button
ButtonToggleMapSize.addEventListener("click", () => {
    if (resizedmap) {
        resizedmap = false;
        canvas.style.width = "210px";
        drawBackground();
        drawChara();
        sizeText.innerHTML = "<p>Current: real size</p>";
    } else {
        resizedmap = true;
        canvas.style.width = "100%";
        drawBackground();
        drawChara();
        sizeText.innerHTML = "<p>Current: scaled</p>"
    }
})

//listen for continue button
ButtonContinue.addEventListener("click", () => {
    locked = false;
    drawBackground(0, 0);
    drawChara();
    manageButtons();
    text.innerHTML = "";
})

//listen for keyboard keys if toggled

document.addEventListener("keydown", function(event)  {
    if (arrowKeys) {
        switch (event.key) {
            case "ArrowLeft":
                event.preventDefault();
                ButtonWest.click();
                break;
            case "ArrowUp":
                event.preventDefault();
                ButtonNorth.click();
                break;
            case "ArrowRight":
                event.preventDefault();
                ButtonEast.click();
                break;
            case "ArrowDown":
                event.preventDefault();
                ButtonSouth.click();
                break;
            case "Enter":
                event.preventDefault();
                ButtonContinue.click();
                break;
            case "l":
                event.preventDefault();
                ButtonUseTorch.click();
                break;
            case "L":
                event.preventDefault();
                ButtonUseTorch.click();
                break;
        }
    }
});

//listen for ghost buttons
ButtonUseTorchGhost.addEventListener("click", () => {
    useTorchOnGhost();
});
ButtonSpellWord0.addEventListener("click", () => {
    clickSpellWord(ButtonSpellWord0, 0);
});
ButtonSpellWord1.addEventListener("click", () => {
    clickSpellWord(ButtonSpellWord1, 1);
});
ButtonSpellWord2.addEventListener("click", () => {
    clickSpellWord(ButtonSpellWord2, 2);
});
ButtonSpellWord3.addEventListener("click", () => {
    clickSpellWord(ButtonSpellWord3, 3);
});
ButtonSpellWord4.addEventListener("click", () => {
    clickSpellWord(ButtonSpellWord4, 4);
});
