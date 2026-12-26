import { Request, Response, NextFunction } from "express"
import { createQuestionSchema } from "../validators/question.js"
import * as questionService from "../services/questionService.js"

export const createQuestion = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const result = createQuestionSchema.safeParse(req.body)

        if (!result.success) {
            res.status(400).json({ message: "Missing/invalid input." })
            return
        }

        const question = await questionService.createQuestion(req.user!.id, result.data)
        res.status(201).json(question)
    }
    catch (error) {
        next(error)
    }
}

export const getQuestions = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const result = await questionService.getQuestions({
            company: req.query.company as string | undefined,
            difficulty: req.query.difficulty as "EASY" | "MODERATE" | "HARD" | undefined,
            topic: req.query.topic as string | undefined
        })

        res.status(200).json(result)
    }
    catch (error) {
        next(error)
    }
}

export const deleteQuestion = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { questionId } = req.params
        if (typeof questionId !== "string") {
            res.status(400).json({ message: "Invalid QuestionId" })
            return
        }

        const outcome = await questionService.deleteQuestion(questionId, req.user!.id, req.user!.role)

        if (outcome === "NOT_FOUND") {
            res.status(404).json({ message: "Question not found!" })
            return
        }

        if (outcome === "FORBIDDEN") {
            res.status(403).json({ message: "You are not authorized to perform this action!" })
            return
        }

        res.status(200).json({ message: "Question deleted successfully!" })
    }
    catch (error) {
        next(error)
    }
}
