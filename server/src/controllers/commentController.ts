import { Request, Response, NextFunction } from "express"
import { createCommentSchema } from "../validators/comment.js"
import * as commentService from "../services/commentService.js"

export const createComment = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const result = createCommentSchema.safeParse(req.body)

        if (!result.success) {
            res.status(400).send("Missing/invalid input")
            return
        }

        const comment = await commentService.createComment(
            req.user!.id,
            req.params.blogId as string,
            result.data.content
        )

        res.status(201).json(comment)
    }
    catch (error) {
        next(error)
    }
}

export const getComments = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const result = await commentService.getComments(req.params.blogId as string)
        res.status(200).json(result)
    }
    catch (error) {
        next(error)
    }
}

export const deleteComment = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { commentId } = req.params
        if (typeof commentId !== "string") {
            res.status(400).json({ message: "Invalid CommentId" })
            return
        }

        const outcome = await commentService.deleteComment(commentId, req.user!.id, req.user!.role)

        if (outcome === "NOT_FOUND") {
            res.status(404).json({ message: "Comment not found!" })
            return
        }

        if (outcome === "FORBIDDEN") {
            res.status(403).json({ message: "You are not authorized to preform this action!" })
            return
        }

        res.status(200).json({ message: "Comment deleted successfully!" })
    }
    catch (error) {
        next(error)
    }
}
