
import { placeholderDoubts, placeholderSubjects } from "@/lib/placeholder-data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function AlunoDashboardPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | undefined };
}) {
  const searchTerm = searchParams?.busca || "";
  let studentDoubts = placeholderDoubts;

  if (searchTerm) {
    studentDoubts = studentDoubts.filter(
      (doubt) =>
        doubt.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doubt.code.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  const sortedDoubts = studentDoubts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());


  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-headline">Painel do Aluno</h1>
        <p className="text-muted-foreground">
          Envie suas dúvidas e acompanhe as respostas dos professores.
        </p>
      </div>

      <Tabs defaultValue="view-doubts">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="view-doubts">Minhas Dúvidas</TabsTrigger>
          <TabsTrigger value="new-doubt">Enviar Dúvida</TabsTrigger>
        </TabsList>
        <TabsContent value="view-doubts">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <CardTitle>Suas Dúvidas</CardTitle>
                  <CardDescription>Aqui estão as dúvidas que você enviou.</CardDescription>
                </div>
                <form className="w-full sm:w-auto">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                        type="search"
                        name="busca"
                        placeholder="Buscar por texto ou código..."
                        className="pl-8 sm:w-[300px]"
                        defaultValue={searchTerm}
                        />
                    </div>
                </form>
              </div>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {sortedDoubts.length > 0 ? (
                  sortedDoubts.map((doubt, index) => (
                    <AccordionItem value={`item-${index}`} key={doubt.id}>
                      <AccordionTrigger>
                        <div className="flex items-center justify-between w-full pr-4">
                            <div className="flex items-center gap-4">
                                <span className="font-mono text-xs text-muted-foreground">{doubt.code}</span>
                                <span className="truncate max-w-xs md:max-w-md">{doubt.question}</span>
                            </div>
                          <Badge variant={doubt.status === 'respondida' ? 'default' : 'secondary'} className={doubt.status === "respondida" ? "bg-green-500" : ""}>
                            {doubt.status}
                          </Badge>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-4">
                        <p><strong>Matéria:</strong> {doubt.subject}</p>
                        <div className="p-4 bg-secondary rounded-md text-secondary-foreground space-y-2">
                          <p className="font-semibold">Sua Pergunta:</p>
                          <p>{doubt.question}</p>
                        </div>
                        {doubt.status === 'respondida' && doubt.answer && (
                          <div className="p-4 bg-primary/10 rounded-md text-primary-foreground space-y-2 border-l-4 border-primary">
                            <p className="font-semibold text-primary">Resposta do Professor:</p>
                            <p className="text-foreground">{doubt.answer}</p>
                          </div>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  ))
                ) : (
                  <p className="text-center text-muted-foreground py-8">Nenhuma dúvida encontrada.</p>
                )}
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="new-doubt">
          <Card>
            <CardHeader>
              <CardTitle>Nova Dúvida</CardTitle>
              <CardDescription>
                Tem alguma pergunta? Preencha o formulário abaixo e um professor responderá em breve.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Matéria</Label>
                <Select>
                  <SelectTrigger id="subject">
                    <SelectValue placeholder="Selecione a matéria" />
                  </SelectTrigger>
                  <SelectContent>
                    {placeholderSubjects.map(s => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="question">Sua Dúvida</Label>
                <Textarea id="question" placeholder="Escreva sua pergunta detalhadamente..." rows={8}/>
              </div>
            </CardContent>
            <CardFooter>
              <Button>Enviar Dúvida</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>

    </div>
  );
}
