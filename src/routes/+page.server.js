import { db } from "$lib/server/db";
import { tasks, categories } from "$lib/server/db/schema";
import { eq } from "drizzle-orm";

export async function load() {
    // Fetch all categories and tasks
    const allCategories = await db.select().from(categories);
    const allTasks = await db.select().from(tasks);
    return {
        categories: allCategories,
        tasks: allTasks,
    };
}

export const actions = {
    addTask: async ({ request }) => {
        const data = await request.formData();
        const title = data.get('title');
        const categoryId = data.get('category_id');

        if (!title || !categoryId) {
            return { success: false, message: 'You missed something. Try again!'}
        }

        await db.insert(tasks).values({
            title: title,
            categoryId: parseInt(categoryId),
        })

        return { success: true }
    },

    updateTask: async ({ request }) => {},

    deleteTask: async ({ request }) => {
        const data = await request.formData();
  
    },

    addCategory: async ({ request }) => {
        const data = await request.formData();
        const newCat = data.get('new_category');

        await db.insert(categories).values({
            name: newCat,
        });

        return { success: true }
    },

    updateCategory: async ({ request }) => {},

    deleteCategory: async ({ request }) => {
        const data = await request.formData();
        const catId = data.get('category_id');

        await db.delete(categories).where(eq(categories.id, Number(catId)));

        return { success: true }
    },
}