import { prisma } from "../lib/prisma.js"
import { redis } from "../lib/redis.js"
import { z } from "zod"
import { createResourceSchema } from "../validators/resource.js"

type CreateResourceInput = z.infer<typeof createResourceSchema>

export async function createResource(userId: string, data: CreateResourceInput) {
    const resource = await prisma.resource.create({
        data: {
            userId,
            ...data
        }
    })

    await redis.del("resources", `resources:${data.domain}`)

    return resource
}

export async function getResources(domain?: string) {
    const cacheKey = domain ? `resources:${domain}` : "resources"

    const cached = await redis.get(cacheKey)
    if (cached) return cached

    const resources = await prisma.resource.findMany({
        where: {
            ...(domain && { domain })
        }
    })

    await redis.set(cacheKey, JSON.stringify(resources), { ex: 3600 })

    return resources
}

export async function deleteResource(resourceId: string, userId: string, role: string) {
    const resource = await prisma.resource.findUnique({
        where: {
            resourceId
        }
    })

    if (!resource) return "NOT_FOUND"
    if (role !== "ADMIN" && resource.userId !== userId) return "FORBIDDEN"

    await prisma.resource.delete({
        where: {
            resourceId
        }
    })

    await redis.del("resources", `resources:${resource.domain}`)

    return "DELETED"
}
