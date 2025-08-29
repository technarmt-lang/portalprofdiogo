"use client";

import { useFormState } from "react-dom";
import { loginUser } from "@/lib/actions";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";
import { useEffect, useState } from "react";


const initialState = {
  message: "",
  success: false,
};

export function LoginForm() {
  const [state, formAction] = useFormState(loginUser, initialState);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <form action={formAction} className="space-y-4">
       {isClient && (
         <Alert>
            <Terminal className="h-4 w-4" />
            <AlertTitle>Ambiente de Teste</AlertTitle>
            <AlertDescription>
              Use <b>aluno@studyboost.com</b> ou <b>professor@studyboost.com</b> para acessar os painéis. Qualquer senha funciona.
            </AlertDescription>
          </Alert>
       )}
      
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="seu@email.com"
          required
          defaultValue="aluno@studyboost.com"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Senha</Label>
        <Input id="password" name="password" type="password" required defaultValue="123456" />
      </div>
      {state?.message && (
        <p className="text-sm text-destructive">{state.message}</p>
      )}
      <Button type="submit" className="w-full">
        Entrar
      </Button>
    </form>
  );
}
