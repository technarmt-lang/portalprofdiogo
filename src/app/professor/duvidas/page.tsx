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
import { MoreHorizontal } from "lucide-react";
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

export default function DuvidasPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-headline">Gerenciamento de Dúvidas</h1>
        <p className="text-muted-foreground">
          Visualize, responda e gerencie as dúvidas enviadas pelos alunos.
        </p>
      </div>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Aluno</TableHead>
                <TableHead>Dúvida</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Data</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {placeholderDoubts.map((doubt) => (
                <TableRow key={doubt.id}>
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
                            <DialogTitle>Responder Dúvida</DialogTitle>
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
        </CardContent>
      </Card>
    </div>
  );
}
