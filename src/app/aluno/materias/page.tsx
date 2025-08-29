import Link from "next/link";
import { placeholderSubjects } from "@/lib/placeholder-data";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function MateriasPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-headline">Matérias</h1>
          <p className="text-muted-foreground">
            Veja as matérias disponíveis e seus assuntos.
          </p>
        </div>
      </div>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome da Matéria</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {placeholderSubjects.map((subject) => (
                <TableRow key={subject.id}>
                  <TableCell className="font-medium">
                    <Link href={`/aluno/assuntos?materia=${subject.id}`} className="hover:underline">
                      {subject.name}
                    </Link>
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
