
import Link from "next/link";
import { placeholderTopics, placeholderSubjects } from "@/lib/placeholder-data";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Search, X } from "lucide-react";

export default function AssuntosPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | undefined };
}) {
  const materiaId = searchParams?.materia;
  const searchTerm = searchParams?.busca || "";

  let filteredTopics = placeholderTopics;

  if (materiaId) {
    filteredTopics = filteredTopics.filter(
      (topic) => topic.subjectId === materiaId
    );
  }
  
  if (searchTerm) {
    filteredTopics = filteredTopics.filter(
      (topic) =>
        topic.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        topic.code.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  const sortedTopics = filteredTopics.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const subjectName = materiaId
    ? placeholderSubjects.find((s) => s.id === materiaId)?.name
    : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-headline">Assuntos</h1>
          <p className="text-muted-foreground">
            Explore os tópicos e materiais de estudo de cada matéria.
          </p>
        </div>
        <form className="w-full sm:w-auto">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              name="busca"
              placeholder="Buscar por nome ou código..."
              className="pl-8 sm:w-[300px]"
              defaultValue={searchTerm}
            />
          </div>
        </form>
      </div>
      {subjectName && (
        <div className="flex items-center gap-2 text-sm">
          <span className="font-semibold">Filtrando por:</span>
          <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded-md flex items-center gap-1">
            {subjectName}
            <Link href="/aluno/assuntos">
              <X className="h-4 w-4 cursor-pointer hover:text-destructive" />
            </Link>
          </span>
        </div>
      )}
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[120px]">Código</TableHead>
                <TableHead>Assunto</TableHead>
                <TableHead>Matéria</TableHead>
                <TableHead>Descrição</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedTopics.map((topic) => (
                <TableRow key={topic.id}>
                  <TableCell className="font-mono">{topic.code}</TableCell>
                  <TableCell className="font-medium">
                    <Link
                      href={`/aluno/assuntos/${topic.id}`}
                      className="hover:underline"
                    >
                      {topic.name}
                    </Link>
                  </TableCell>
                  <TableCell>{topic.subjectName}</TableCell>
                  <TableCell className="max-w-xs truncate">
                    {topic.description}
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
