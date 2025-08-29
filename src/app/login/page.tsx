import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LoginForm } from "@/components/login-form";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function LoginPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow flex items-center justify-center bg-secondary">
        <div className="w-full max-w-md p-4">
          <Link href="/" className="flex items-center justify-center mb-6" prefetch={false}>
            <GraduationCap className="h-8 w-8 text-primary" />
            <span className="ml-2 font-bold text-2xl font-headline">Portal Prof Diogo</span>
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
      </main>
      <Footer />
    </div>
  );
}
