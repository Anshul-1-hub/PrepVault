import { prisma } from "../lib/prisma.js"

export async function createComment(userId: string, blogId: string, content: string) {
    return prisma.comment.create({
        data: {
            userId,
            blogId,
            content
        }
    })
}

export async function getComments(blogId: string) {
    return prisma.comment.findMany({
        where: {
            blogId
        },
        select: {
            commentId: true,
            createdAt: true,
            user: {
                select: {
                    name: true
                }
            },
            content: true
        }
    })
}

export async function deleteComment(commentId: string, userId: string, role: string) {
    const comment = await prisma.comment.findUnique({
        where: {
            commentId
        }
    })

    if (!comment) return "NOT_FOUND"
    if (role !== "ADMIN" && comment.userId !== userId) return "FORBIDDEN"

    await prisma.comment.delete({
        where: {
            commentId
        }
    })

    return "DELETED"
}
