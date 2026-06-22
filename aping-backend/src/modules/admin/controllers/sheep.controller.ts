import { Request, Response } from "express";
import { PrismaClient } from "../../../generated/prisma"; // sesuaikan relatif path


const prisma = new PrismaClient();

// GET all sheep
export const getAllSheep = async (req: Request, res: Response) => {
  try {
    const sheeps = await prisma.sheep.findMany({
      include: { images: true },
    });
    res.json({ success: true, data: sheeps });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching sheep", error: err });
  }
};

// CREATE sheep + images
export const createSheep = async (req: any, res: any) => {
  try {
    const { name, age_month, weight, price, quantity, deskripsi } = req.body;
    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({ success: false, message: "Image wajib diupload" });
    }

    if (files.length > 4) {
      return res.status(400).json({ success: false, message: "Max 4 images only" });
    }

    const sheep = await prisma.sheep.create({
      data: {
        name,
        age_month: Number(age_month),
        weight: weight ? Number(weight) : null,
        price: Number(price),
        quantity: quantity ? Number(quantity) : 1,
        deskripsi,
      },
    });

    await prisma.sheepImage.createMany({
      data: files.map((file: any) => ({
        sheepId: sheep.id,
        url: `/uploads/sheep_img/${file.filename}`,
      })),
    });

    const result = await prisma.sheep.findUnique({
      where: { id: sheep.id },
      include: { images: true },
    });

    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error creating sheep", error: err });
  }
};

// UPDATE sheep (detail + add images)
export const updateSheep = async (req: any, res: any) => {
  try {
    const { id } = req.params;
    const { name, age_month, weight, price, quantity, deskripsi } = req.body;
    const files = req.files;

    const updatedSheep = await prisma.sheep.update({
      where: { id: Number(id) },
      data: {
        name,
        age_month: age_month ? Number(age_month) : undefined,
        weight: weight ? Number(weight) : undefined,
        price: price ? Number(price) : undefined,
        quantity: quantity ? Number(quantity) : undefined,
        deskripsi,
      },
    });

    if (files && files.length > 0) {
      if (files.length > 4) {
        return res.status(400).json({ success: false, message: "Max 4 images only" });
      }

      await prisma.sheepImage.createMany({
        data: files.map((file: any) => ({
          sheepId: updatedSheep.id,
          url: `/uploads/sheep_img/${file.filename}`,
        })),
      });
    }

    const result = await prisma.sheep.findUnique({
      where: { id: updatedSheep.id },
      include: { images: true },
    });

    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error updating sheep", error: err });
  }
};

// DELETE sheep
export const deleteSheep = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.sheep.delete({ where: { id: Number(id) } });
    res.json({ success: true, message: "Sheep deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error deleting sheep", error: err });
  }
};