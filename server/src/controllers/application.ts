import { Request, Response, NextFunction } from "express"
import { updateStatusSchema } from "../validators/updateStatus.js"
import * as applicationService from "../services/applicationService.js"

export const createApplication = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const application = await applicationService.createApplication(req.user!.id, req.params.driveId as string)

        if (!application) {
            res.status(409).json({ message: "You have already applied!" })
            return
        }

        res.status(201).json(application)
    }
    catch (error) {
        next(error)
    }
}

export const getMyApplications = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const results = await applicationService.getMyApplications(req.user!.id)
        res.status(200).json(results)
    }
    catch (error) {
        next(error)
    }
}

export const updateStatus = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const result = updateStatusSchema.safeParse(req.body)
        if (!result.success) {
            res.status(400).json({ message: "Invalid status value." })
            return
        }

        const updated = await applicationService.updateStatus(
            req.params.applicationId as string,
            result.data.updStatus
        )

        if (!updated) {
            res.status(404).json({ message: "Application does not exist!" })
            return
        }

        res.status(200).json({ message: "Status updated successfully!" })
    }
    catch (error) {
        next(error)
    }
}

export const deleteApplication = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const outcome = await applicationService.deleteApplication(
            req.params.applicationId as string,
            req.user!.id
        )

        if (outcome === "NOT_FOUND") {
            res.status(404).json({ message: "Application not found!" })
            return
        }

        if (outcome === "FORBIDDEN") {
            res.status(403).json({ message: "This application does not belong to you." })
            return
        }

        res.status(200).json({ message: "Application deleted successfully!" })
    }
    catch (error) {
        next(error)
    }
}
