import StructOfArrays from "./structOfArrays.js"

export default class Messenger{
	constructor(){
		this.events = new Map()
		this.queue = new StructOfArrays(100,{name:"",data:undefined,callback:undefined})
	}

	receiveMessage(name, callback){
		if(this.events.has(name) !== true){
			this.events.set(name, new Array())	
		}
		const callbacks = this.events.get(name)
		callbacks.push(callback)
	}
	
	postMessage(name, data){
		if(this.events.has(name) === true){
			const callbacks = this.events.get(name)
			for(let i = 0; i < callbacks.length; i++){
				callbacks[i](data)
			}
		}
	}

	queueMessage(name,data,callback = undefined){
		const row = this.queue.getNextRow()
		row.name = name
		row.data = data
		row.callback = callback
	}

	flushMessages(){
		for(let i = 0; i < this.queue.next; i++){
			const message = this.queue.getRow(i)
			this.postMessage(message.name,message.data)
			if(message.callback !== undefined)
				message.callback(message.data)
		}
		this.queue.reset()
	}

	

	static events = {}
	static recieveMessage(name, callback){
		if(typeof Messenger.events[name] === "undefined"){
			Messenger.events[name] = new Array()	
		}
		Messenger.events[name].push(callback)
		
	}
	
	static postMessage(name, data){
		if(typeof Messenger.events[name] !== "undefined"){
			Messenger.events[name].forEach((value, index, array)=>{
				value(data)
			})
		}
	}
}