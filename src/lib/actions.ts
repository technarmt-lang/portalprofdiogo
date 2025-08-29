"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

export async function submitContactForm(prevState: any, formData: FormData) {
  const schema = z.object({
    name: z.string().min(1, "Nome é obrigatório"),
    email: z.string().email("Email inválido"),
    message: z.string().min(1, "Mensagem é obrigatória"),
  });

  const parsed = schema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return { message: "Formulário inválido.", success: false };
  }
  
  console.log("Contact form submitted:", parsed.data);
  // Here you would typically save to a database (e.g., Supabase)
  
  return { message: "Sua mensagem foi enviada com sucesso!", success: true };
}

export async function loginUser(prevState: any, formData: FormData) {
    const email = formData.get("email") as string;
    
    // Mock user roles
    if (email.toLowerCase() === "professor@studyboost.com") {
        redirect("/professor/dashboard");
    }
    
    if (email.toLowerCase() === "aluno@studyboost.com") {
        redirect("/aluno/dashboard");
    }

    return { message: "Credenciais inválidas. Use 'professor@studyboost.com' ou 'aluno@studyboost.com' para testar.", success: false };
}
