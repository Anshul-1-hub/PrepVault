import { Request, Response, NextFunction } from "express"
import { createPlacementdriveSchema } from "../validators/placementdrive.js"
import * as driveService from "../services/driveService.js"

export const createDrive = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const result = createPlacementdriveSchema.safeParse(req.body)

        if (!result.success) {
            res.status(400).send("Missing/invalid input.")
            return
        }

        const drive = await driveService.createDrive(result.data)
        res.status(201).json(drive)
    }
    catch (error) {
        next(error)
    }
}

export const getDrives = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const drives = await driveService.getDrives()
        res.status(200).json(drives)
    }
    catch (error) {
        next(error)
    }
}

export const getDriveById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const drive = await driveService.getDriveById(req.params.driveId as string)

        if (!drive) {
            res.status(404).json({ message: "Drive not found!" })
            return
        }

        res.json(drive)
    }

    catch (error) {
        next(error)
    }
}

export const deleteDrive = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const drive = await driveService.deleteDrive(req.params.driveId as string)

        if (!drive) {
            res.status(404).json({ message: "Drive not found!" })
            return
        }

        res.json({ message: "Drive deleted successfully!" })
    }
    catch (error) {
        next(error)
    }
}