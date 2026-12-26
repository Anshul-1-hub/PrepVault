import { Request, Response, NextFunction } from "express"
import { createExperienceSchema } from "../validators/experience.js"
import * as experienceService from "../services/experienceService.js"

export const createExperience = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const result = createExperienceSchema.safeParse(req.body)

        if (!result.success) {
            res.status(400).send("Missing/invalid input.")
            return
        }

        const experience = await experienceService.createExperience(req.user!.id, result.data)
        res.status(201).json(experience)
    }
    catch (error) {
        next(error)
    }
}

export const getExperiences = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const result = await experienceService.getExperiences()
        res.status(200).json(result)
    }
    catch (error) {
        next(error)
    }
}

export const getMyExperiences = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const result = await experienceService.getMyExperiences(req.user!.id)
        res.status(200).json(result)
    }
    catch (error) {
        next(error)
    }
}

export const getExperienceById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const result = await experienceService.getExperienceById(req.params.blogId as string)

        if (!result) {
            res.status(404).json({ message: "Experience not found!" })
            return
        }

        res.status(200).json(result)
    }
    catch (error) {
        next(error)
    }
}

export const deleteExperience = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const outcome = await experienceService.deleteExperience(
            req.params.blogId as string,
            req.user!.id,
            req.user!.role
        )

        if (outcome === "NOT_FOUND") {
            res.status(404).json({ message: "Experience not found!" })
            return
        }

        if (outcome === "FORBIDDEN") {
            res.status(403).json({ message: "You are not authorized to perform this action!" })
            return
        }

        res.status(200).json({ message: "Experience Blog deleted successfully!" })
    }
    catch (error) {
        next(error)
    }
}
