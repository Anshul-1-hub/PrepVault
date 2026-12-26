import { Request, Response, NextFunction } from "express"
import { createResourceSchema } from "../validators/resource.js"
import * as resourceService from "../services/resourceService.js"

export const createResource = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const result = createResourceSchema.safeParse(req.body)

        if (!result.success) {
            res.status(400).send("Missing/invalid input.")
            return
        }

        const resource = await resourceService.createResource(req.user!.id, result.data)
        res.status(201).json(resource)
    }
    catch (error) {
        next(error)
    }
}

export const getResource = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const resources = await resourceService.getResources(req.query.domain as string | undefined)
        res.status(200).json(resources)
    }
    catch (error) {
        next(error)
    }
}

export const deleteResource = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { resourceId } = req.params
        if (typeof resourceId !== "string") {
            res.status(400).json({ message: "Invalid ResourceId" })
            return
        }

        const outcome = await resourceService.deleteResource(resourceId, req.user!.id, req.user!.role)

        if (outcome === "NOT_FOUND") {
            res.status(404).json({ message: "Resource not found!" })
            return
        }

        if (outcome === "FORBIDDEN") {
            res.status(403).json({ message: "You are not authorized to perform this action!" })
            return
        }

        res.status(200).json({ message: "Resource deleted successfully!" })
    }
    catch (error) {
        next(error)
    }
}
