// Centrala typer för applikationen.

export interface Car {
  id: number;
  make: string;
  model: string;
  year: number;
  pi: number; // Performance Index (Forza-stil)
  topSpeed: number; // km/h
  drivetrain: Drivetrain;
  image: string; // URL till uppladdad bild, kan vara tom
}

export type Drivetrain = "RWD" | "AWD" | "FWD";

// Data vi skickar när vi skapar/uppdaterar (utan id).
export type CarInput = Omit<Car, "id">;
