import { Request, Response } from "express";
import path from "path";

import {
  getLessons,
  getLessonInfo,
  getLessonContent,
  createLesson,
  updateLesson,
  publishLesson,
  unpublishLesson,
  enablePreview,
  disablePreview,
  deleteLesson,
} from "./lesson.service";

import {
  createLessonSchema,
  updateLessonSchema,
} from "./lesson.validation";

function buildPublicUrl(req: Request, fileName: string) {
  const relativePath = path.relative(path.resolve("uploads"), path.resolve("uploads", fileName)).replace(/\\/g, "/");
  return `${req.protocol}://${req.get("host")}/uploads/${relativePath}`;
}

export async function getAll(req: Request, res: Response) {
  try {
    const lessons = await getLessons(req.params.courseId);

    return res.json({
      success: true,
      data: lessons,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

export async function getOne(req: Request, res: Response) {
  try {

    const lesson = await getLessonInfo(req.params.id);

    return res.json({
      success: true,
      data: lesson,
    });

  } catch (error: any) {

    return res.status(404).json({
      success: false,
      message: error.message,
    });

  }
}

export async function view(req: Request, res: Response) {
  try {

    const lesson = await getLessonContent(req.params.id);

    return res.json({
      success: true,
      data: lesson,
    });

  } catch (error: any) {

    return res.status(404).json({
      success: false,
      message: error.message,
    });

  }
}

export async function create(req: Request, res: Response) {
  try {
    const body = createLessonSchema.parse(req.body);

    const lesson = await createLesson(
      req.params.courseId,
      body
    );

    return res.status(201).json({
      success: true,
      message: "Lección creada correctamente.",
      data: lesson,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

export async function update(req: Request, res: Response) {
  try {
    const body = updateLessonSchema.parse(req.body);

    const lesson = await updateLesson(
      req.params.id,
      body
    );

    return res.json({
      success: true,
      message: "Lección actualizada.",
      data: lesson,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

export async function publish(req: Request, res: Response) {
  try {
    const lesson = await publishLesson(req.params.id);

    return res.json({
      success: true,
      message: "Lección publicada.",
      data: lesson,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

export async function unpublish(req: Request, res: Response) {
  try {
    const lesson = await unpublishLesson(req.params.id);

    return res.json({
      success: true,
      message: "Lección ocultada.",
      data: lesson,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

export async function preview(req: Request, res: Response) {
  try {
    const lesson = await enablePreview(req.params.id);

    return res.json({
      success: true,
      message: "Vista previa activada.",
      data: lesson,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

export async function removePreview(req: Request, res: Response) {
  try {
    const lesson = await disablePreview(req.params.id);

    return res.json({
      success: true,
      message: "Vista previa desactivada.",
      data: lesson,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

export async function remove(req: Request, res: Response) {
  try {
    await deleteLesson(req.params.id);

    return res.json({
      success: true,
      message: "Lección eliminada.",
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

export async function uploadMedia(req: Request, res: Response) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No se recibió ningún archivo.",
      });
    }

    const isVideo = req.file.mimetype.startsWith("video/");
    const mediaUrl = buildPublicUrl(req, req.file.path.replace(path.resolve("uploads"), "").replace(/^\\/, ""));
    const lesson = await updateLesson(req.params.id, {
      [isVideo ? "videoUrl" : "pdfUrl"]: mediaUrl,
    } as any);

    return res.json({
      success: true,
      message: "Material actualizado.",
      data: lesson,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}