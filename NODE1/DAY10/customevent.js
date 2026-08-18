import events from 'events'

const em = new events. EventEmitter();

em.on("clickevent",()=>{
    console.log("clickevent called")
})
em.on("addnum",(num1,num2)=>console.log(`addition is ${num1+num2}`))

em.emit("clickevent")
em.emit("addnum",2,3)