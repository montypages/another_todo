import { pgTable, serial, integer, text } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export async function load() {
    // Fetch all categories to show in the dropdown
    const allCategories = await db.select().from(categories);
    return {
        categories: allCategories
    };
}

// Categories table
export const categories = pgTable('categories', {
	id: serial('id').primaryKey(),
	name: text('name').notNull(),
});


// Task table
export const tasks = pgTable('tasks', {
	id: serial('id').primaryKey(),
	title: text('title').notNull(),
	categoryId: integer('category_id').references(() => categories.id),
});


// Define relationships
export const taskRelations = relations(tasks, ({ one }) => ({
	category: one(categories, {
		fields: [tasks.categoryId],
		references: [categories.id],
	})
}));