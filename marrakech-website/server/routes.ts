import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCafeReservationSchema, insertApartmentBookingSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Cafe reservation endpoint
  app.post("/api/cafe-reservations", async (req, res) => {
    try {
      const validatedData = insertCafeReservationSchema.parse(req.body);
      const reservation = await storage.createCafeReservation(validatedData);
      res.json(reservation);
    } catch (error) {
      res.status(400).json({ message: "Invalid reservation data", error });
    }
  });

  // Apartment booking endpoint
  app.post("/api/apartment-bookings", async (req, res) => {
    try {
      const validatedData = insertApartmentBookingSchema.parse(req.body);
      const booking = await storage.createApartmentBooking(validatedData);
      res.json(booking);
    } catch (error) {
      res.status(400).json({ message: "Invalid booking data", error });
    }
  });

  // Get all cafe reservations
  app.get("/api/cafe-reservations", async (req, res) => {
    try {
      const reservations = await storage.getCafeReservations();
      res.json(reservations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reservations", error });
    }
  });

  // Get all apartment bookings
  app.get("/api/apartment-bookings", async (req, res) => {
    try {
      const bookings = await storage.getApartmentBookings();
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch bookings", error });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
