import { collectionQueue } from "@education/ingestion";

export const POST = (): Response => Response.json(collectionQueue.runCollection());
