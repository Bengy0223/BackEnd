
const db={


    nextId:3,
    recipes: [
        {
            id:1,
            title: 'Spagheti Bolognese',
            ingridients: ['spaghetti', 'mince beef', 'tomato', 'onion', 'garlic'],
            instruction: ['Boil pasta. Cook, cook beef with onion and garlic Add sauce'],
        },

        {
            id:2,
            title: 'Grilled Cheese Sandwich',
            ingridients: ['bread', 'cheese', 'butter'],
            instruction: ['Butter bread, add cheese, grill till golden']
        }
    ]
}

module.exports = db; //Export module to be used by other classes