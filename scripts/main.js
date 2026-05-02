import { OrderFood } from "./orders.js"
import { GetMenu } from "./menu.js";

const container = document.querySelector("#container")

const render = async () => {
    const whichEntreeId = Math.ceil(Math.random()*6);
    const whichDessertId = Math.ceil(Math.random()*6);

    const orderHTML = await OrderFood(whichEntreeId, whichDessertId)
    const menuHTML = await GetMenu()
    
    
    container.innerHTML = `
        ${orderHTML}
        ${menuHTML}
    `

}


render()