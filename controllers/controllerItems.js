let items = [
    {id : 1, name: "phone", year: 2020},
    {id: 2, name: "laptop", year: 2002},
    {id:3, name: "computer", year: 3021}
];

//Get all items
export const getAllitems = (req, res) => {
    res.json(items);
}


//Get items by id 
export const getItemsId = (req, res) => {
    const item = items.find(i => i.id === parseInt(req.params.id));
    item ? res.json(item) : res.status(400).json({message: "Item not found"});
}

// Create new item
export const createNewItem = (req, res) => {
    const newItem = {
        id: items.length + 1,
        name : req.body.name
    }
    items.push(newItem);
    res.status(201).json(newItem);
    console.log("New item created ");
}

//Update item 
export const updateItem = (req, res) => {
    const item = items.find(i => i.id === parseInt(req.params.id));
    if (!item)
        return res.status(404).json({message: "item not found"});

    item.name = req.body.name || item.name
    item.year = req.body.year || item.year
    res.json(item)
    console.log("Item is updated")
}

//Delete item
export const deleteItem = (req, res) => {
    const item = items.find(i => i.id === parseInt(req.params.id));
    if(item === -1)
        return res.status(404).json({message:"Item not found"})

    const deleted = items.splice(item, 1);
    res.json(deleted[0]);
    console.log("Item is deleted")
}