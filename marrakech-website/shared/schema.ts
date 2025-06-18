import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const cafeReservations = pgTable("cafe_reservations", {
  id: serial("id").primaryKey(),
  date: text("date").notNull(),
  time: text("time").notNull(),
  partySize: integer("party_size").notNull(),
  specialRequests: text("special_requests"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const apartmentBookings = pgTable("apartment_bookings", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  checkIn: text("check_in").notNull(),
  checkOut: text("check_out").notNull(),
  apartment: text("apartment").notNull(),
  guests: integer("guests").notNull(),
  specialRequirements: text("special_requirements"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertCafeReservationSchema = createInsertSchema(cafeReservations).omit({
  id: true,
  createdAt: true,
});

export const insertApartmentBookingSchema = createInsertSchema(apartmentBookings).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type CafeReservation = typeof cafeReservations.$inferSelect;
export type InsertCafeReservation = z.infer<typeof insertCafeReservationSchema>;
export type ApartmentBooking = typeof apartmentBookings.$inferSelect;
export type InsertApartmentBooking = z.infer<typeof insertApartmentBookingSchema>;
