
import { placeholderDoubts } from "@/lib/placeholder-data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Search } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

export default function DuvidasPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | undefined };
}) {

  const searchTerm = searchParams?.busca || "";
  let filteredDoubts = placeholderDoubts;

  if (searchTerm) {
    filteredDoubts = filteredDoubts.filter(
      (doubt) =>
        doubt.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doubt.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doubt.studentName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  const sortedDoubts = filteredDoubts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());


  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
            <h1 className="text-2xl font-bold font-headline">Gerenciamento de Dúvidas</h1>
            <p className="text-muted-foreground">
            Visualize, responda e gerencie as dúvidas enviadas pelos alunos.
            </p>
        </div>
         <form className="w-full sm:w-auto">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              name="busca"
              placeholder="Buscar por aluno, texto ou código..."
              className="pl-8 sm:w-[300px]"
              defaultValue={searchTerm}
            />
          </div>
        </form>
      </div>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[120px]">Código</TableHead>
                <TableHead>Aluno</TableHead>
                <TableHead>Dúvida</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Data</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedDoubts.map((doubt) => (
                <TableRow key={doubt.id}>
                  <TableCell className="font-mono">{doubt.code}</TableCell>
                  <TableCell className="font-medium">{doubt.studentName}</TableCell>
                  <TableCell className="max-w-xs truncate">{doubt.question}</TableCell>
                  <TableCell>
                    <Badge variant={doubt.status === "respondida" ? "default" : "secondary"} className={doubt.status === "respondida" ? "bg-green-500" : ""}>
                      {doubt.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{new Date(doubt.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell className="text-right">
                     <Dialog>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Abrir menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                           <DialogTrigger asChild>
                            <DropdownMenuItem>Responder</DropdownMenuItem>
                           </DialogTrigger>
                          <DropdownMenuItem>Marcar como Respondida</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Excluir</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                       <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Responder Dúvida ({doubt.code})</DialogTitle>
                            <DialogDescription>De: {doubt.studentName} - {doubt.subject}</DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 py-4">
                            <p className="text-sm text-muted-foreground p-4 bg-secondary rounded-md">{doubt.question}</p>
                            <Textarea placeholder="Digite sua resposta aqui..." rows={6} defaultValue={doubt.answer} />
                          </div>
                          <DialogFooter>
                            <Button type="submit">Enviar Resposta</Button>
                          </DialogFooter>
                        </DialogContent>
                     </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
           {sortedDoubts.length === 0 && (
            <p className="text-center text-muted-foreground py-8">
              Nenhuma dúvida encontrada.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
