
// export const OrderFood = (entreeId, dessertId) => {
//     console.log("started order")
//     return fetch(`http://localhost:8088/entrees/${entreeId}`)
//         .then(res => {
//             console.log(res)
//             return res.json()
//         })
//         .then(entree => {
//             return fetch(`http://localhost:8088/desserts/${dessertId}`)
//             .then( res => {
//                 return res.json()
//             })
//             .then(dessert => {
//                 return `
//                         <div class="customOrders">
//                             <h2>Order Up!</h2>
//                             <div>Customer has ordered ${entree.name} with ${dessert.name} for dessert.</div>
//                         </div>
//                     `;
//             })

//         })
    
// };

export const OrderFood = async (entreeId, dessertId) => {
    const entreeResponse = await fetch(`http://localhost:8088/entrees/${entreeId}`)
        // .then(res => res.json())
    const dessertResponse = await fetch(`http://localhost:8088/desserts/${dessertId}`)
        // .then(res => res.json())

    const entree = await entreeResponse.json();
    const dessert = await dessertResponse.json();


    return `
        <div class="customOrders">
            <h2>Order Up!</h2>
            <div>Customer has ordered ${entree.name} with ${dessert.name} for dessert.</div>
        </div>
    `;
}



