import { getCollection } from '../config/db.js';
import { NotFoundError } from '../utils/errors.js';
import { parseNumericId, parsePaginationParams } from '../utils/pagination.js';

/**
 * Creates standard paginated list and single-item lookup handlers for a MongoDB collection.
 */
export function createResourceController({ collectionName, responseKey, singularName }) {
  async function getAll(req, res, next) {
    try {
      const { limit, skip } = parsePaginationParams(req.query);
      const collection = await getCollection(collectionName);

      const [items, total] = await Promise.all([
        collection.find({}).sort({ id: 1 }).skip(skip).limit(limit).toArray(),
        collection.countDocuments(),
      ]);

      res.status(200).json({
        [responseKey]: items,
        total,
        skip,
        limit,
      });
    } catch (error) {
      next(error);
    }
  }

  async function getById(req, res, next) {
    try {
      const id = parseNumericId(req.params.id, singularName);
      const collection = await getCollection(collectionName);

      const item = await collection.findOne({ id });
      if (!item) {
        throw new NotFoundError(`${singularName} with ID ${id} not found`);
      }

      res.status(200).json(item);
    } catch (error) {
      next(error);
    }
  }

  return { getAll, getById };
}
