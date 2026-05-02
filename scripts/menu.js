export const GetMenu = async () => {
    //all entrees
    //all desserts 

    const entreeResponse = await fetch(`http://localhost:8088/entrees`)
        .then(res => res.json())
    const dessertResponse = await fetch(`http://localhost:8088/desserts`)
        .then(res => res.json())
    
    let entreeHTML = "<h2>Entrees</h2><ul>"
    const entreeList = entreeResponse.map(
        (entree) => {
            return `<li>${entree.name}</li>`
        }
    ) 

    // entreeList = ["<li>cheesburger</li>", "<li>spicy dragon roll</li>", "<li>saag paneer</li>"]
    // "<li>cheesburger</li><li>spicy dragon roll</li><li>saag paneer</li>"

    entreeHTML += entreeList.join("")
    entreeHTML += "</ul>"

    let dessertHTML = "<h2>Desserts</h2><ul>"
    const dessertList = dessertResponse.map(
        (dessert) => {
            return `<li>${dessert.name}</li>`
        }
    ) 

    dessertHTML += dessertList.join("")
    dessertHTML += "</ul>"

    return `${entreeHTML}${dessertHTML}`
    

}