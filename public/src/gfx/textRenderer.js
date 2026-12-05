import assetLoader from "../utils/assetLoader.js"

export default class TextRenderer{

    constructor(gl,graphicsPipeline,texturedRecRenderer){

        this.graphicsPipeline = graphicsPipeline
        this.gl = gl
        this.texturedRecRenderer = texturedRecRenderer
        this.digitMap = new Map([
            ["0",{textureX:0,textureY:8}],
            ["1",{textureX:1,textureY:8}],
            ["2",{textureX:2,textureY:8}],
            ["3",{textureX:3,textureY:8}],
            ["4",{textureX:4,textureY:8}],
            ["5",{textureX:0,textureY:7}],
            ["6",{textureX:1,textureY:7}],
            ["7",{textureX:2,textureY:7}],
            ["8",{textureX:3,textureY:7}],
            ["9",{textureX:4,textureY:7}],
            [".",{textureX:0,textureY:6}],
            ["-",{textureX:1,textureY:6}],
            ["+",{textureX:2,textureY:6}],
            ["$",{textureX:3,textureY:6}],
            ["/",{textureX:4,textureY:6}],
            ["A",{textureX:0,textureY:5}],
            ["B",{textureX:1,textureY:5}],
            ["C",{textureX:2,textureY:5}],
            ["D",{textureX:3,textureY:5}],
            ["E",{textureX:4,textureY:5}],
            ["F",{textureX:0,textureY:4}],
            ["G",{textureX:1,textureY:4}],
            ["H",{textureX:2,textureY:4}],
            ["I",{textureX:3,textureY:4}],
            ["J",{textureX:4,textureY:4}],
            ["K",{textureX:0,textureY:3}],
            ["L",{textureX:1,textureY:3}],
            ["M",{textureX:2,textureY:3}],
            ["N",{textureX:3,textureY:3}],
            ["O",{textureX:4,textureY:3}],
            ["P",{textureX:0,textureY:2}],
            ["Q",{textureX:1,textureY:2}],
            ["R",{textureX:2,textureY:2}],
            ["S",{textureX:3,textureY:2}],
            ["T",{textureX:4,textureY:2}],
            ["U",{textureX:0,textureY:1}],
            ["V",{textureX:1,textureY:1}],
            ["W",{textureX:2,textureY:1}],
            ["X",{textureX:3,textureY:1}],
            ["Y",{textureX:4,textureY:1}],
            ["Z",{textureX:0,textureY:0}],
            [" ",{textureX:1,textureY:0}],
            

        ])

        graphicsPipeline.createTexture("numberAtlas",assetLoader.getImage("charSheet"),gl.TEXTURE_2D, 1, [  {name:gl.TEXTURE_WRAP_S, value:gl.CLAMP_TO_EDGE},
                                                                                        {name:gl.TEXTURE_WRAP_T, value:gl.CLAMP_TO_EDGE},
                                                                                        {name:gl.TEXTURE_MIN_FILTER, value:gl.NEAREST},
                                                                                        {name:gl.TEXTURE_MAG_FILTER, value:gl.NEAREST},
        ])

    }

    setDrawText(){
        this.texturedRecRenderer.setTextureUnit(1)
        this.texturedRecRenderer.setAtlasScale(1/5,1/9)
    }

    drawNumber(number,spacing,xCoord,yCoord,zCoord,scaleX,scaleY,angle,wr=1,wg=1,wb=1,br=0,bg=0,bb=0){
        const renderer = this.renderer
        if(typeof number !== "number")
            throw new Error(`cannot render digits as ${number} is not a number`)
        const string = number.toString()
        this.drawText(string,spacing,xCoord,yCoord,zCoord,scaleX,scaleY,angle,wr,wg,wb,br,bg,bb)
    }

    drawText(text,spacing,xCoord,yCoord,zCoord,scaleX,scaleY,angle,wr=1,wg=1,wb=1,br=0,bg=0,bb=0){
        for(let i = 0; i < text.length; i++){
            const character = text[i]
            const digitData=this.digitMap.get(character)
            if(digitData === undefined)
                throw new Error(`cannot render digit as ${character} is not in map`)
            this.texturedRecRenderer.drawTexturedRec(xCoord+((i+i*spacing)*scaleX),yCoord,zCoord,scaleX,scaleY,angle,digitData.textureX,digitData.textureY,wr,wg,wb,1,br,bg,bb,1)
        }
    }

}