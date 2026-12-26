import { prisma } from "../lib/prisma.js"
import { z } from "zod"
import { createPlacementdriveSchema } from "../validators/placementdrive.js"

type CreateDriveInput = z.infer<typeof createPlacementdriveSchema>

export async function createDrive(data: CreateDriveInput) {
    return prisma.placementDrive.create({ data })
}

export async function getDrives() {
    return prisma.placementDrive.findMany({
        select: {
            id: true,
            company: true,
            offertype: true,
            role: true,
            dateStart: true,
            dateEnd: true,
            criteria: true,
            stipend: true,
            salary: true
        }
    })
}

export async function getDriveById(driveId: string) {
    return prisma.placementDrive.findUnique({
        where: {
            id: driveId
        },

        select: {
            id: true,
            company: true,
            offertype: true,
            role: true,
            dateStart: true,
            dateEnd: true,
            criteria: true,
            stipend: true,
            salary: true,
            branch: true,
            location: true
        }
    })
}

export async function deleteDrive(driveId: string) {
    const drive = await prisma.placementDrive.findUnique({
        where: {
            id: driveId
        }
    })

    if (!drive) return null

    await prisma.placementDrive.delete({ where: { id: driveId } })
    return drive
}