export default class VAOInstancedDraw{
    constructor(name,lineSize,attributeBuffer,vao){
        this.attributeBuffer = attributeBuffer
        this.data = attributeBuffer.data
        this.vao = vao
        this.lineSize = lineSize
        this.lineCount = 0
        this.linePosition = 0
        
    }

    bind(){
        this.vao.bind()
    }

    bufferData(){
        const buffer = this.attributeBuffer
        buffer.bufferData(this.data)
        this.setLine(0)
    }

    bufferSubData(offset,data){

    }

    nextLine(){
        this.lineCount += 1
        this.linePosition = this.lineCount*this.lineSize
    }

    setLine(i){
        this.lineCount = i
        this.linePosition = this.lineCount*this.lineSize
    }

    setValue(index,value){
        this.data[this.linePosition+index]=value
    }

    


}