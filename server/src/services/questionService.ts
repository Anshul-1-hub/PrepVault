import { prisma } from "../lib/prisma.js"
import { z } from "zod"
import { createQuestionSchema } from "../validators/question.js"

type CreateQuestionInput = z.infer<typeof createQuestionSchema>

type QuestionFilters = {
    company?: string
    difficulty?: "EASY" | "MODERATE" | "HARD"
    topic?: string
}

export async function createQuestion(userId: string, data: CreateQuestionInput) {
    return prisma.question.create({
        data: {
            userId,
            ...data
        }
    })
}

export async function getQuestions(filters: QuestionFilters) {
    return prisma.question.findMany({
        where: {
            ...(filters.company && { company: filters.company }),
            ...(filters.difficulty && { difficulty: filters.difficulty }),
            ...(filters.topic && { topic: filters.topic })
        },
        select: {
            user: {
                select: {
                    name: true
                }
            },
            questionId: true,
            company: true,
            role: true,
            difficulty: true,
            topic: true,
            question: true,
            round: true
        }
    })
}

export async function deleteQuestion(questionId: string, userId: string, role: string) {
    const question = await prisma.question.findUnique({
        where: {
            questionId
        }
    })

    if (!question) return "NOT_FOUND"
    if (role !== "ADMIN" && question.userId !== userId) return "FORBIDDEN"

    await prisma.question.delete({
        where: {
            questionId
        }
    })

    return "DELETED"
}
