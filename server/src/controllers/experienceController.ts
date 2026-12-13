import {prisma} from "../lib/prisma.js";
import { Request, Response, NextFunction } from "express";
import { createExperienceSchema } from "../validators/experience.js";
import { triggerAsyncId } from "node:async_hooks";

export const createExperience = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try{
        const result = createExperienceSchema.safeParse(req.body);
        
        if(!result.success){
            res.status(400).send("Missing/invalid input.");
            return;
        }

        const {company, role, status, content} = result.data;

        const experience = await prisma.experience.create({
            data:{
                userId: req.user?.id,
                company,
                role,
                status,
                content
            }
        });

        res.status(201).json(experience);
    }

    catch(error){
        next(error);
    }
}

export const getExperiences = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try{
        const result = await prisma.experience.findMany({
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

        res.json(result)
    }

    catch(error){
        next(error)
    }
}

export const getMyExperiences = async(req: Request, res: Response, next: NextFunction):Promise<void> => {
    try{
        const result = await prisma.experience.findMany({
            where: {
                userId: req.user?.id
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

        res.json(result)
    }
    catch(error){
        next(error)
    }
}

export const getExperienceById = async(req: Request, res:Response, next: NextFunction): Promise<void> => {
    try{
        const {blogId} = req.params

        const result = await prisma.experience.findUnique({
            where: {
                blogId: blogId as string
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

        if(!result){
            res.status(404).json({message:"Experience not found!"});
            return;
        }
        res.json(result);
    }

    catch(error){
        next(error);
    }
}

export const deleteExperience = async(req: Request, res:Response, next: NextFunction):Promise<void> => {
    try{
        const {blogId} = req.params;

        const experience = await prisma.experience.findUnique({
            where: {
                blogId: blogId as string
            }
        })

        if(!experience){
            res.status(404).json({message: "Experience not found!"});
            return;
        }

        if(req.user?.role !== "ADMIN" && experience.userId !== req.user?.id){
            res.status(403).json({message: "You are not authorized to perform this action!"});
            return;
        }

        const result = await prisma.experience.delete({
            where: {
                blogId: blogId as string
            }
        })

        res.json({message: "Experience Blog deleted successfully!"});
    }

    catch(error){
        next(error);
    }
}