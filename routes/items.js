import { Router } from "express";
import { getAllitems,
         getItemsId,
         createNewItem,
         updateItem,
         deleteItem
        } from "../controllers/controllerItems.js";

const router = Router();

router.get('/', getAllitems);
router.get('/:id', getItemsId);
router.post('/', createNewItem);
router.put('/:id', updateItem);
router.delete('/:id', deleteItem);


export default router;