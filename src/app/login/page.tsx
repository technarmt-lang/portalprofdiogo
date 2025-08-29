import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-secondary">
      <div className="w-full max-w-md p-4">
        <Link href="/" className="flex items-center justify-center mb-6" prefetch={false}>
          <GraduationCap className="h-8 w-8 text-primary" />
          <span className="ml-2 font-bold text-2xl font-headline">StudyBoost</span>
        </Link>
        <Card>
          <CardHeader className="text-center">
            <CardTitle>Acessar Plataforma</CardTitle>
            <CardDescription>Use seu email para entrar.</CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
