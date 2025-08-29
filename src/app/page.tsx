import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ContactForm } from "@/components/contact-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const features = [
  {
    title: "Tira-Dúvidas Inteligente",
    description: "Alunos podem enviar dúvidas a qualquer momento e receber respostas detalhadas dos professores.",
  },
  {
    title: "Gestão de Conteúdo",
    description: "Professores podem organizar matérias e tópicos, adicionando materiais de apoio e links úteis.",
  },
  {
    title: "Painéis Dedicados",
    description: "Interfaces separadas e otimizadas para alunos e professores, facilitando a navegação e o uso.",
  },
  {
    title: "Comunicação Direta",
    description: "Um canal de contato direto para pais e alunos se comunicarem com a administração do portal.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Aulas de Reforço Escolar com o Professor Diogo
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Nossa plataforma conecta alunos e professores para um aprendizado mais eficaz e personalizado. Tire dúvidas, acesse materiais e gerencie seu progresso.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/login">Acessar Portal</Link>
                  </Button>
                </div>
              </div>
              <Image
                src="https://png.pngtree.com/thumb_back/fw800/background/20230323/pngtree-education-classroom-background-image_2051857.jpg"
                width="800"
                height="533"
                alt="Sala de aula"
                data-ai-hint="classroom"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Recursos para o seu Sucesso</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Tudo o que você precisa para aprender e ensinar de forma mais eficiente.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-2 mt-12">
              {features.map((feature) => (
                <div key={feature.title} className="flex items-start gap-4">
                  <div className="bg-primary text-primary-foreground p-2 rounded-full">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div className="grid gap-1">
                    <h3 className="text-lg font-bold font-headline">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">Entre em Contato</h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Tem alguma dúvida ou sugestão? Envie uma mensagem para nós.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
              <Card>
                <CardContent className="pt-6">
                  <ContactForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
