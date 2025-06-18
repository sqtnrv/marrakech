import { users, cafeReservations, apartmentBookings, type User, type InsertUser, type CafeReservation, type InsertCafeReservation, type ApartmentBooking, type InsertApartmentBooking } from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createCafeReservation(reservation: InsertCafeReservation): Promise<CafeReservation>;
  createApartmentBooking(booking: InsertApartmentBooking): Promise<ApartmentBooking>;
  getCafeReservations(): Promise<CafeReservation[]>;
  getApartmentBookings(): Promise<ApartmentBooking[]>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private cafeReservations: Map<number, CafeReservation>;
  private apartmentBookings: Map<number, ApartmentBooking>;
  private currentUserId: number;
  private currentReservationId: number;
  private currentBookingId: number;

  constructor() {
    this.users = new Map();
    this.cafeReservations = new Map();
    this.apartmentBookings = new Map();
    this.currentUserId = 1;
    this.currentReservationId = 1;
    this.currentBookingId = 1;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createCafeReservation(insertReservation: InsertCafeReservation): Promise<CafeReservation> {
    const id = this.currentReservationId++;
    const reservation: CafeReservation = { 
      ...insertReservation, 
      id,
      createdAt: new Date()
    };
    this.cafeReservations.set(id, reservation);
    return reservation;
  }

  async createApartmentBooking(insertBooking: InsertApartmentBooking): Promise<ApartmentBooking> {
    const id = this.currentBookingId++;
    const booking: ApartmentBooking = { 
      ...insertBooking, 
      id,
      createdAt: new Date()
    };
    this.apartmentBookings.set(id, booking);
    return booking;
  }

  async getCafeReservations(): Promise<CafeReservation[]> {
    return Array.from(this.cafeReservations.values());
  }

  async getApartmentBookings(): Promise<ApartmentBooking[]> {
    return Array.from(this.apartmentBookings.values());
  }
}

export const storage = new MemStorage();
