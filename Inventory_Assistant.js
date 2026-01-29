//Create and Initialize Variables 
let itemName = "USB Cable" 
let unitCost = 100 
let currentStock = 1600 
let reorderLevel = 1000 
let targetStock = 2000 
let weeklyDemand = 1000 
const SUPPLIERLEADTIMEWEEKS = 1 

//Calculate Inventory Metrics 
weeksOfCover = weeklyDemand > 0 ? currentStock / weeklyDemand : Infinity 
stockDeficit = Math.max(0, targetStock - currentStock) 
reorderQuantity = (currentStock <= reorderLevel || weeksOfCover < SUPPLIERLEADTIMEWEEKS) ? Math.ceil(stockDeficit) : 0 
estimatedReorderCost = reorderQuantity * unitCost  
reorderNow = currentStock <= reorderLevel || weeksOfCover < SUPPLIERLEADTIMEWEEKS 

//Print to Console 
console.log(`Item Name: ${itemName}`) 
console.log(`Weeks of Cover: ${weeksOfCover.toFixed(2)}`) 
console.log(`Reorder now: ${reorderNow}`) 
console.log(`Recommended Reorder Quantity: ${reorderQuantity}`)
console.log(`Estimated Reorder Cost: $${estimatedReorderCost.toFixed(2)}`) 
