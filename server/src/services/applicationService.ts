import { prisma } from "../lib/prisma.js"
import { z } from "zod"
import { updateStatusSchema } from "../validators/updateStatus.js"

type StatusValue = z.infer<typeof updateStatusSchema>["updStatus"]

export async function createApplication(userId: string, driveId: string) {
    const existing = await prisma.studentDriveApplication.findUnique({
        where: {
            userId_driveId: {
                userId,
                driveId
            }
        }
    })

    if (existing) return null

    return prisma.studentDriveApplication.create({
        data: {
            userId,
            driveId,
            status: "APPLIED"
        }
    })
}

export async function getMyApplications(userId: string) {
    return prisma.studentDriveApplication.findMany({
        where: {
            userId
        },
        include: {
            drive: {
                select: {
                    company: true,
                    offertype: true,
                    role: true
                }
            }
        }
    })
}

export async function updateStatus(applicationId: string, updStatus: StatusValue) {
    const existing = await prisma.studentDriveApplication.findUnique({
        where: {
            applicationId
        }
    })

    if (!existing) return null

    return prisma.studentDriveApplication.update({
        where: {
            applicationId
        },
        data: {
            status: updStatus
        }
    })
}

export async function deleteApplication(applicationId: string, userId: string) {
    const existing = await prisma.studentDriveApplication.findUnique({
        where: {
            applicationId
        }
    })

    if (!existing) return "NOT_FOUND"
    if (existing.userId !== userId) return "FORBIDDEN"

    await prisma.studentDriveApplication.delete({
        where: {
            applicationId
        }
    })

    return "DELETED"
}
