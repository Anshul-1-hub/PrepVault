import { prisma } from "../lib/prisma.js"
import { z } from "zod"
import { createExperienceSchema } from "../validators/experience.js"

type CreateExperienceInput = z.infer<typeof createExperienceSchema>

export async function createExperience(userId: string, data: CreateExperienceInput) {
    return prisma.experience.create({
        data: {
            userId,
            ...data
        }
    })
}

export async function getExperiences() {
    return prisma.experience.findMany({
        select: {
            blogId: true,
            user: {
                select: {
                    name: true
                }
            },
            company: true,
            role: true,
            status: true,
            content: true
        }
    })
}

export async function getMyExperiences(userId: string) {
    return prisma.experience.findMany({
        where: {
            userId
        },
        select: {
            blogId: true,
            company: true,
            role: true,
            status: true,
            content: true,
            createdAt: true
        }
    })
}

export async function getExperienceById(blogId: string) {
    return prisma.experience.findUnique({
        where: {
            blogId
        },
        select: {
            blogId: true,
            user: {
                select: {
                    name: true
                }
            },
            company: true,
            role: true,
            status: true,
            content: true
        }
    })
}

export async function deleteExperience(blogId: string, userId: string, role: string) {
    const experience = await prisma.experience.findUnique({
        where: {
            blogId
        }
    })

    if (!experience) return "NOT_FOUND"
    if (role !== "ADMIN" && experience.userId !== userId) return "FORBIDDEN"

    await prisma.experience.delete({
        where: {
            blogId
        }
    })

    return "DELETED"
}
