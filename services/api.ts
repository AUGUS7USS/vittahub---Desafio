import { Clinica } from "../types/clinica";

export async function getClinicas(): Promise<Clinica[]> {
  try {
    const response = await fetch("http://localhost:3001/clinicas", {
      cache: "no-store", 
    });
    if (!response.ok) throw new Error();
    return await response.json();
  } catch {
    return []; 
  }
}